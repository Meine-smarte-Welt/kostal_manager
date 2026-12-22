# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 8f2d896c552c7265efca98dd3a6262db9bfaecbd0a49e467b58e78b95d5103bc
"""Zentrale Datenhaltung: Zuordnung, Zustände, abgeleitete Werte, KSEM."""
from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_call_later, async_track_state_change_event

from .const import (
    CONF_BATTERY_INPUT,
    CONF_FORECAST_LOW_RATIO,
    CONF_FORECAST_SITE_PREFIX,
    CONF_FORECAST_SOURCE,
    CONF_FORECAST_UNDAMPENED,
    CONF_KOSTAL_ENTRY,
    CONF_KSEM_HOST,
    CONF_KSEM_INTERVAL,
    CONF_KSEM_PORT,
    CONF_KSEM_UNIT,
    CONF_STRINGS,
    DEFAULT_BATTERY_INPUT,
    DEFAULT_KSEM_INTERVAL,
    DEFAULT_KSEM_PORT,
    DEFAULT_KSEM_UNIT,
    DEFAULT_STRINGS,
    DOMAIN,
    EXPERIMENTAL_FEATURES,
    FLUSH_DELAY,
    FORECAST_NONE,
    FORECAST_SOURCES,
    KEY_UNITS,
    MIN_KSEM_INTERVAL,
    PERIODS,
    SETTING_KEYS,
    VERSION,
)
from .discovery import Mapped, map_kostal
from .forecast import ForecastManager
from .ksem import KsemClient, KsemError
from .update_check import UpdateChecker

_LOGGER = logging.getLogger(__name__)


def _num(state: Any) -> float | None:
    """Zustand als Zahl, sonst None."""
    if state is None or state.state in (STATE_UNKNOWN, STATE_UNAVAILABLE, "", None):
        return None
    try:
        return float(state.state)
    except (TypeError, ValueError):
        return None


class Manager:
    """Ein Manager je Config Entry."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.kostal: dict[str, Mapped] = {}
        self.ksem_values: dict[str, Any] = {}
        self.ksem_available = False
        self.ksem_error: str | None = None
        self._ksem: KsemClient | None = None
        self._listeners: list[Callable[[], None]] = []
        self._flush_handle: Callable[[], None] | None = None
        self._unsub_states: Callable[[], None] | None = None
        self.update = UpdateChecker(hass, self._notify_now)
        self.closing = False
        self.forecast = ForecastManager(hass, self)
        self.applied_core = self.core_options()

    # --- Optionen ------------------------------------------------------
    def opt(self, key: str, default: Any = None) -> Any:
        if key in self.entry.options:
            return self.entry.options[key]
        return self.entry.data.get(key, default)

    def core_options(self) -> dict[str, Any]:
        """Alle Optionen außer der Prognose. Ändert sich nur die Prognose, wird nicht neu geladen."""
        merged = {**self.entry.data, **self.entry.options}
        return {k: v for k, v in merged.items() if not k.startswith("forecast_")}

    @property
    def kostal_entry_id(self) -> str:
        return self.entry.data[CONF_KOSTAL_ENTRY]

    @property
    def strings(self) -> list[int]:
        return sorted({int(s) for s in self.opt(CONF_STRINGS, DEFAULT_STRINGS) if int(s) in (1, 2, 3)})

    @property
    def battery_input(self) -> int:
        return int(self.opt(CONF_BATTERY_INPUT, DEFAULT_BATTERY_INPUT))

    @property
    def ksem_configured(self) -> bool:
        """KSEM ist eine normale Funktion: aktiv, sobald eine Adresse eingetragen ist."""
        return bool(str(self.opt(CONF_KSEM_HOST, "") or "").strip())

    def feature_active(self, feature: str) -> bool:
        """Experimentelle Funktionen sind seit 1.1.0 immer aktiv (Regelwerk 0.5).

        Alte Schalter (experimental_enabled, exp_*) werden ignoriert.
        """
        return feature in EXPERIMENTAL_FEATURES

    # --- Lebenszyklus --------------------------------------------------
    async def async_setup(self) -> None:
        self.remap()
        self.update.async_start(self.entry)
        if self.ksem_configured:
            self._start_ksem()
        await self.forecast.async_setup()

    def remap(self) -> None:
        """Zuordnung neu aufbauen und Zustandsüberwachung anpassen."""
        self.kostal = map_kostal(self.hass, self.kostal_entry_id)
        ids = [m.entity_id for m in self.kostal.values()]
        if self._unsub_states:
            self._unsub_states()
        self._unsub_states = (
            async_track_state_change_event(self.hass, ids, self._on_state) if ids else None
        )
        self.entry.async_on_unload(self._cleanup_states)

    @callback
    def _cleanup_states(self) -> None:
        if self._unsub_states:
            self._unsub_states()
            self._unsub_states = None

    async def async_shutdown(self) -> None:
        # Offene Karten erfahren, dass die Integration neu lädt, und verbinden sich neu.
        self.closing = True
        self._notify_now()
        await self.forecast.async_shutdown()
        if self._flush_handle:
            self._flush_handle()
            self._flush_handle = None
        self._cleanup_states()
        if self._ksem:
            await self._ksem.close()

    # --- KSEM ----------------------------------------------------------
    def _start_ksem(self) -> None:
        host = str(self.opt(CONF_KSEM_HOST, "") or "").strip()
        self._ksem = KsemClient(
            host,
            int(self.opt(CONF_KSEM_PORT, DEFAULT_KSEM_PORT)),
            int(self.opt(CONF_KSEM_UNIT, DEFAULT_KSEM_UNIT)),
        )
        interval = max(MIN_KSEM_INTERVAL, int(self.opt(CONF_KSEM_INTERVAL, DEFAULT_KSEM_INTERVAL)))
        self.entry.async_create_background_task(
            self.hass, self._ksem_loop(interval), f"{self.entry.entry_id}_ksem"
        )

    async def _ksem_loop(self, interval: int) -> None:
        assert self._ksem is not None
        failed_before = False
        while True:
            try:
                self.ksem_values = await self._ksem.read_all()
                self.ksem_available = True
                self.ksem_error = None
                failed_before = False
            except KsemError as err:
                self.ksem_available = False
                self.ksem_error = str(err)
                if not failed_before:
                    _LOGGER.warning("KSEM nicht lesbar (%s)", err)
                failed_before = True
            self._notify_now()
            await asyncio.sleep(interval)

    # --- Listener ------------------------------------------------------
    def add_listener(self, cb: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(cb)

        def _remove() -> None:
            if cb in self._listeners:
                self._listeners.remove(cb)

        return _remove

    @callback
    def _on_state(self, _event: Event) -> None:
        if self._flush_handle is not None:
            return

        @callback
        def _flush(_now: Any) -> None:
            self._flush_handle = None
            self._notify_now()

        self._flush_handle = async_call_later(self.hass, FLUSH_DELAY, _flush)

    @callback
    def notify(self) -> None:
        self._notify_now()

    @callback
    def _notify_now(self) -> None:
        for cb in list(self._listeners):
            try:
                cb()
            except Exception:  # noqa: BLE001
                _LOGGER.exception("Listener-Fehler")

    # --- Werte ---------------------------------------------------------
    def _raw(self, key: str) -> Any:
        m = self.kostal.get(key)
        return self.hass.states.get(m.entity_id) if m and not m.disabled else None

    def num(self, key: str) -> float | None:
        return _num(self._raw(key))

    def value(self, key: str) -> dict[str, Any]:
        st = self._raw(key)
        unit = KEY_UNITS.get(key, "")
        if st is None or st.state in (STATE_UNKNOWN, STATE_UNAVAILABLE, "", None):
            return {"v": None, "u": unit, "ok": False}
        number = _num(st)
        return {"v": number if number is not None else st.state, "u": unit, "ok": True}

    def derived(self) -> dict[str, Any]:
        """Abgeleitete Werte. Fehlende Eingangswerte ergeben None (nicht 0)."""
        out: dict[str, Any] = {}
        sel = self.strings
        powers = [self.num(f"dc{n}_power") for n in sel]
        out["solar_power_strings"] = (
            sum(p for p in powers if p is not None) if any(p is not None for p in powers) else None
        )
        for p in PERIODS:
            vals = [self.num(f"energy_pv{n}_{p}") for n in sel]
            solar = sum(v for v in vals if v is not None) if any(v is not None for v in vals) else None
            out[f"solar_energy_{p}"] = solar
            home = self.num(f"home_consumption_{p}")
            from_pv = self.num(f"home_consumption_from_pv_{p}")
            out[f"pv_share_{p}"] = (
                round(from_pv / home * 100, 1) if home and from_pv is not None and home > 0 else None
            )
            to_grid = self.num(f"energy_to_grid_{p}")
            from_grid = self.num(f"home_consumption_from_grid_{p}")
            out[f"grid_balance_{p}"] = (
                round(to_grid - from_grid, 3) if to_grid is not None and from_grid is not None else None
            )
        if self.feature_active("efficiency"):
            dis = self.num("battery_discharge_total")
            cpv = self.num("battery_charge_from_pv_total")
            cgr = self.num("battery_charge_from_grid_total") or 0.0
            chg = (cpv or 0.0) + cgr
            out["battery_efficiency_estimated"] = (
                round(dis / chg * 100, 1) if dis is not None and cpv is not None and chg > 0 else None
            )
        return out

    def _strings_info(self) -> list[dict[str, Any]]:
        info = []
        for n in (1, 2, 3):
            role = "battery" if n == self.battery_input else "pv"
            present = f"dc{n}_power" in self.kostal
            entry: dict[str, Any] = {
                "n": n,
                "role": role,
                "selected": n in self.strings,
                "present": present,
                "power": self.value(f"dc{n}_power"),
                "voltage": self.value(f"dc{n}_voltage"),
                "current": self.value(f"dc{n}_current"),
            }
            for p in PERIODS:
                entry[p] = self.value(f"energy_pv{n}_{p}")
            info.append(entry)
        return info

    def _settings(self) -> dict[str, Any]:
        out: dict[str, Any] = {}
        for key, domain in SETTING_KEYS.items():
            m = self.kostal.get(key)
            if not m or m.disabled:
                continue
            st = self.hass.states.get(m.entity_id)
            if st is None or st.state in (STATE_UNKNOWN, STATE_UNAVAILABLE):
                continue
            item: dict[str, Any] = {"entity_id": m.entity_id, "domain": domain}
            if domain == "number":
                item.update(
                    value=_num(st),
                    min=st.attributes.get("min"),
                    max=st.attributes.get("max"),
                    step=st.attributes.get("step", 1),
                    unit=st.attributes.get("unit_of_measurement", ""),
                )
            else:
                item["value"] = st.state == "on"
            out[key] = item
        return out

    def history_sources(self) -> dict[str, str] | None:
        """Entitäten, aus deren Langzeitstatistik das 7-Tage-Diagramm gelesen wird (experimentell)."""
        if not self.feature_active("history7"):
            return None
        ent_reg = er.async_get(self.hass)
        out: dict[str, str] = {}
        derived = ent_reg.async_get_entity_id("sensor", DOMAIN, f"{self.entry.entry_id}_derived_solar_energy_total")
        if derived:
            out["solar"] = derived
        for metric, key in (
            ("home", "home_consumption_total"),
            ("grid_in", "home_consumption_from_grid_total"),
            ("grid_out", "energy_to_grid_total"),
        ):
            mapped = self.kostal.get(key)
            if mapped and not mapped.disabled:
                out[metric] = mapped.entity_id
        if self.ksem_configured:
            for metric, key in (("ksem_in", "energy_import"), ("ksem_out", "energy_export")):
                eid = ent_reg.async_get_entity_id("sensor", DOMAIN, f"{self.entry.entry_id}_ksem_{key}")
                if eid:
                    out[metric] = eid
        return out

    def chart_sources(self) -> dict[str, dict[str, str]] | None:
        """Entitäten für Stromdiagramm (Stunden-Energie) und Leistungsprofil (Leistung), gelesen aus der Langzeitstatistik."""
        want_energy = self.feature_active("energy_chart")
        want_power = self.feature_active("power_profile")
        if not (want_energy or want_power):
            return None
        ent_reg = er.async_get(self.hass)
        derived = lambda key: ent_reg.async_get_entity_id("sensor", DOMAIN, f"{self.entry.entry_id}_derived_{key}")  # noqa: E731
        out: dict[str, dict[str, str]] = {"energy": {}, "power": {}}
        if want_energy:
            solar = derived("solar_energy_total")
            if solar:
                out["energy"]["solar"] = solar
            for metric, key in (
                ("home", "home_consumption_total"),
                ("grid_in", "home_consumption_from_grid_total"),
                ("grid_out", "energy_to_grid_total"),
                ("home_pv", "home_consumption_from_pv_total"),
                ("bat_charge_pv", "battery_charge_from_pv_total"),
                ("bat_charge_grid", "battery_charge_from_grid_total"),
                ("bat_discharge", "battery_discharge_total"),
            ):
                mapped = self.kostal.get(key)
                if mapped and not mapped.disabled:
                    out["energy"][metric] = mapped.entity_id
            if self.ksem_configured:
                for metric, key in (("ksem_in", "energy_import"), ("ksem_out", "energy_export")):
                    eid = ent_reg.async_get_entity_id("sensor", DOMAIN, f"{self.entry.entry_id}_ksem_{key}")
                    if eid:
                        out["energy"][metric] = eid
        if want_power:
            solar_p = derived("solar_power_strings")
            if solar_p:
                out["power"]["solar"] = solar_p
            for metric, key in (("home", "home_power"), ("grid", "grid_power"), ("battery", "battery_power")):
                mapped = self.kostal.get(key)
                if mapped and not mapped.disabled:
                    out["power"][metric] = mapped.entity_id
        return out

    def year_sources(self) -> dict[str, list[str]] | None:
        """Energiezähler für Monats- und Jahreswerte, gelesen aus der Langzeitstatistik (experimentell).

        Je Wert eine Liste von Entitäten, die die Karte je Tag addiert. Vorrang haben die Zähler der
        Kostal-Integration: Sie reichen meist weiter zurück als eigene Sensoren und der KSEM.
        """
        if not self.feature_active("year_compare"):
            return None
        ent_reg = er.async_get(self.hass)

        def mapped(*keys: str) -> list[str]:
            return [m.entity_id for m in (self.kostal.get(k) for k in keys) if m and not m.disabled]

        def own(key: str) -> list[str]:
            eid = ent_reg.async_get_entity_id("sensor", DOMAIN, f"{self.entry.entry_id}_{key}")
            return [eid] if eid else []

        solar = mapped(*(f"energy_pv{n}_total" for n in self.strings))
        if len(solar) != len(self.strings):
            solar = own("derived_solar_energy_total")
        grid_in = mapped("home_consumption_from_grid_total", "battery_charge_from_grid_total")
        if not mapped("home_consumption_from_grid_total"):
            grid_in = own("ksem_energy_import") if self.ksem_configured else []
        grid_out = mapped("energy_to_grid_total") or (own("ksem_energy_export") if self.ksem_configured else [])
        out = {
            "solar": solar,
            "home": mapped("home_consumption_total"),
            "grid_in": grid_in,
            "grid_out": grid_out,
            "bat_chg": mapped("battery_charge_from_pv_total", "battery_charge_from_grid_total"),
            "bat_dis": mapped("battery_discharge_total"),
        }
        return {k: v for k, v in out.items() if v}

    def _ksem_snapshot(self) -> dict[str, Any]:
        return {
            "configured": self.ksem_configured,
            "available": self.ksem_available,
            "error": self.ksem_error,
            "values": dict(self.ksem_values) if self.ksem_available else {},
        }

    def snapshot(self) -> dict[str, Any]:
        values = {k: self.value(k) for k in KEY_UNITS if k in self.kostal and not self.kostal[k].disabled}
        disabled = sorted(k for k, m in self.kostal.items() if m.disabled and k in KEY_UNITS)
        present = sorted(k for k in KEY_UNITS if k in self.kostal)
        return {
            "version": VERSION,
            "app": dict(self.update.result),
            "config": {
                "strings": self.strings,
                "battery_input": self.battery_input,
            },
            "found": len(present),
            "disabled": disabled,
            "values": values,
            "derived": self.derived(),
            "strings": self._strings_info(),
            "settings": self._settings(),
            "ksem": self._ksem_snapshot(),
            "history": self.history_sources(),
            "charts": self.chart_sources(),
            "years": self.year_sources(),
            "forecast": self.forecast.meta(),
            "experimental": {
                "enabled": True,
                "count": len(EXPERIMENTAL_FEATURES),
                "features": {
                    k: {**v, "enabled": self.feature_active(k)}
                    for k, v in EXPERIMENTAL_FEATURES.items()
                },
            },
        }

    # --- Aktionen ------------------------------------------------------
    async def async_action(self, action: str, data: dict[str, Any]) -> dict[str, Any]:
        """Admin-Aktionen. Nur Entitäten der Zuordnung sind erlaubt."""
        if action == "refresh":
            await self.update.async_check()
            self.remap()
            self._notify_now()
            return {}
        if action == "enable_sensors":
            ent_reg = er.async_get(self.hass)
            enabled = 0
            for key, m in self.kostal.items():
                if m.disabled and key in KEY_UNITS:
                    ent_reg.async_update_entity(m.entity_id, disabled_by=None)
                    enabled += 1
            return {"enabled": enabled}
        if action in ("set_number", "set_switch"):
            key = data.get("setting")
            item = self._settings().get(key) if isinstance(key, str) else None
            if item is None:
                raise ValueError("unknown_setting")
            if action == "set_number":
                if item["domain"] != "number":
                    raise ValueError("wrong_domain")
                value = float(data["value"])
                lo, hi = item.get("min"), item.get("max")
                if (lo is not None and value < lo) or (hi is not None and value > hi):
                    raise ValueError("out_of_range")
                await self.hass.services.async_call(
                    "number", "set_value", {"entity_id": item["entity_id"], "value": value}, blocking=True
                )
            else:
                if item["domain"] != "switch":
                    raise ValueError("wrong_domain")
                await self.hass.services.async_call(
                    "switch",
                    "turn_on" if bool(data["value"]) else "turn_off",
                    {"entity_id": item["entity_id"]},
                    blocking=True,
                )
            return {}
        if action == "refresh_forecast":
            await self.forecast.async_refresh()
            self._notify_now()
            return {}
        if action == "reset_forecast":
            self.forecast.reset()
            self._notify_now()
            return {}
        if action == "set_forecast":
            return await self._set_forecast(data)
        raise ValueError("unknown_action")

    async def _set_forecast(self, data: dict[str, Any]) -> dict[str, Any]:
        """Quelle und Zuordnung speichern. Wirkt sofort, ohne die Integration neu zu laden."""
        source = data.get("source", self.forecast.preference)
        if source not in FORECAST_SOURCES:
            raise ValueError("unknown_source")
        mapping = data.get("mapping") or {}
        if not isinstance(mapping, dict):
            raise ValueError("invalid_mapping")
        choices = self.forecast.choices()
        kind = source if source in ("solcast", "forecast_solar") else (
            "solcast" if choices["available"]["solcast"] else "forecast_solar"
        )
        valid = {s["id"] for s in choices["sites"].get(kind, [])}
        options = dict(self.entry.options)
        options[CONF_FORECAST_SOURCE] = source
        options[CONF_FORECAST_UNDAMPENED] = bool(data.get("undampened", self.forecast.undampened))
        if "low_ratio" in data:
            try:
                options[CONF_FORECAST_LOW_RATIO] = max(10, min(100, int(data["low_ratio"])))
            except (TypeError, ValueError) as err:
                raise ValueError("invalid_low_ratio") from err
        for n in (1, 2, 3):
            key = f"{CONF_FORECAST_SITE_PREFIX}{n}"
            if str(n) not in mapping:
                continue
            raw = mapping[str(n)]
            value = FORECAST_NONE if not raw or raw == FORECAST_NONE else str(raw).replace("_", "-")
            if value != FORECAST_NONE and value not in valid:
                raise ValueError("unknown_site")
            if value == FORECAST_NONE:
                options.pop(key, None)
            else:
                options[key] = value
        self.hass.config_entries.async_update_entry(self.entry, options=options)
        return {}
