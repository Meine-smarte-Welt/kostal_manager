# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 2aec2fcd8998c77047bc6a78f9c80d1e409d8a874855c5cd255ab304768a274a
"""Einrichtung (Kostal-Konfiguration wählen, Strings festlegen) und Optionen."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)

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
    DEFAULT_FORECAST_SOURCE,
    DEFAULT_KSEM_INTERVAL,
    DEFAULT_KSEM_PORT,
    DEFAULT_KSEM_UNIT,
    DEFAULT_STRINGS,
    DOMAIN,
    FORECAST_NONE,
    FORECAST_SOURCES,
    KOSTAL_DOMAIN,
    LINK_PLACEHOLDERS,
    MIN_KSEM_INTERVAL,
    VERSION,
)
from .discovery import map_kostal


def _strings_schema(strings: list[int], battery_input: int) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_STRINGS, default=[str(s) for s in strings]): SelectSelector(
                SelectSelectorConfig(
                    options=["1", "2", "3"],
                    multiple=True,
                    mode=SelectSelectorMode.LIST,
                    translation_key="string_select",
                )
            ),
            vol.Required(CONF_BATTERY_INPUT, default=str(battery_input)): SelectSelector(
                SelectSelectorConfig(
                    options=["0", "1", "2", "3"],
                    mode=SelectSelectorMode.DROPDOWN,
                    translation_key="battery_input_select",
                )
            ),
        }
    )


def _clean_strings(user_input: dict[str, Any]) -> dict[str, Any]:
    battery = int(user_input[CONF_BATTERY_INPUT])
    strings = sorted({int(s) for s in user_input[CONF_STRINGS]} - {battery})
    return {CONF_STRINGS: strings, CONF_BATTERY_INPUT: battery}


def _ksem_schema(get: Any) -> vol.Schema:
    """Felder für den KSEM (Adresse leer = kein KSEM)."""
    return vol.Schema(
        {
            vol.Optional(CONF_KSEM_HOST, description={"suggested_value": get(CONF_KSEM_HOST)}): str,
            vol.Required(CONF_KSEM_PORT, default=int(get(CONF_KSEM_PORT, DEFAULT_KSEM_PORT))): NumberSelector(
                NumberSelectorConfig(min=1, max=65535, mode=NumberSelectorMode.BOX)
            ),
            vol.Required(CONF_KSEM_UNIT, default=int(get(CONF_KSEM_UNIT, DEFAULT_KSEM_UNIT))): NumberSelector(
                NumberSelectorConfig(min=0, max=255, mode=NumberSelectorMode.BOX)
            ),
            vol.Required(CONF_KSEM_INTERVAL, default=int(get(CONF_KSEM_INTERVAL, DEFAULT_KSEM_INTERVAL))): NumberSelector(
                NumberSelectorConfig(min=MIN_KSEM_INTERVAL, max=300, unit_of_measurement="s", mode=NumberSelectorMode.BOX)
            ),
        }
    )


def _clean_ksem(user_input: dict[str, Any]) -> dict[str, Any]:
    """Leere Adresse entfernt den KSEM, Zahlen werden zu int."""
    out: dict[str, Any] = {}
    host = str(user_input.get(CONF_KSEM_HOST) or "").strip()
    if host:
        out[CONF_KSEM_HOST] = host
    for key, low, high in (
        (CONF_KSEM_PORT, 1, 65535),
        (CONF_KSEM_UNIT, 0, 255),
        (CONF_KSEM_INTERVAL, MIN_KSEM_INTERVAL, 300),
    ):
        if key in user_input:
            out[key] = min(high, max(low, int(user_input[key])))
    return out


def _forecast_schema(get: Any) -> vol.Schema:
    """Quelle der Prognose (Solcast, Forecast.Solar, automatisch, aus)."""
    return vol.Schema(
        {
            vol.Required(CONF_FORECAST_SOURCE, default=str(get(CONF_FORECAST_SOURCE, DEFAULT_FORECAST_SOURCE))): SelectSelector(
                SelectSelectorConfig(
                    options=list(FORECAST_SOURCES),
                    mode=SelectSelectorMode.DROPDOWN,
                    translation_key="forecast_source_select",
                )
            ),
            vol.Required(CONF_FORECAST_UNDAMPENED, default=bool(get(CONF_FORECAST_UNDAMPENED, False))): bool,
        }
    )


def _site_label(site: dict[str, Any]) -> str:
    """Name des Dachs, dazu Ausrichtung und Leistung, soweit die Quelle sie kennt."""
    extra = [str(site["compass"])] if site.get("compass") else []
    if site.get("azimuth") is not None and not extra:
        extra.append(f"{int(site['azimuth'])}°")
    if site.get("kwp"):
        extra.append(f"{site['kwp']:g} kWp")
    return f"{site['name']} ({', '.join(extra)})" if extra else str(site["name"])


def _sites_schema(strings: list[int], sites: list[dict[str, Any]], get: Any) -> vol.Schema:
    options = [{"value": FORECAST_NONE, "label": "–"}] + [{"value": s["id"], "label": _site_label(s)} for s in sites]
    known = {s["id"] for s in sites}
    fields: dict[Any, Any] = {}
    for n in strings:
        current = str(get(f"{CONF_FORECAST_SITE_PREFIX}{n}", FORECAST_NONE) or FORECAST_NONE)
        fields[vol.Required(f"{CONF_FORECAST_SITE_PREFIX}{n}", default=current if current in known else FORECAST_NONE)] = SelectSelector(
            SelectSelectorConfig(options=options, mode=SelectSelectorMode.DROPDOWN)
        )
    return vol.Schema(fields)


class PlentiConfigFlow(ConfigFlow, domain=DOMAIN):
    """Einrichtung."""

    VERSION = 1

    def __init__(self) -> None:
        self._kostal_entry_id: str | None = None
        self._data: dict[str, Any] = {}

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        entries = self.hass.config_entries.async_entries(KOSTAL_DOMAIN)
        if not entries:
            return self.async_abort(reason="no_kostal")
        if user_input is None and len(entries) > 1:
            return self.async_show_form(
                step_id="user",
                data_schema=vol.Schema(
                    {
                        vol.Required(CONF_KOSTAL_ENTRY): SelectSelector(
                            SelectSelectorConfig(
                                options=[{"value": e.entry_id, "label": e.title} for e in entries],
                                mode=SelectSelectorMode.DROPDOWN,
                            )
                        )
                    }
                ),
                description_placeholders=dict(LINK_PLACEHOLDERS),
            )
        self._kostal_entry_id = user_input[CONF_KOSTAL_ENTRY] if user_input else entries[0].entry_id
        await self.async_set_unique_id(self._kostal_entry_id)
        self._abort_if_unique_id_configured()
        return await self.async_step_strings()

    async def async_step_strings(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        assert self._kostal_entry_id is not None
        if user_input is not None:
            self._data = {CONF_KOSTAL_ENTRY: self._kostal_entry_id, **_clean_strings(user_input)}
            return await self.async_step_ksem()
        mapping = map_kostal(self.hass, self._kostal_entry_id)
        present = [n for n in (1, 2, 3) if f"dc{n}_power" in mapping]
        preselect = [n for n in present if n != DEFAULT_BATTERY_INPUT] or list(DEFAULT_STRINGS)
        return self.async_show_form(
            step_id="strings",
            data_schema=_strings_schema(preselect, DEFAULT_BATTERY_INPUT),
            description_placeholders={"found": str(len(mapping)), **LINK_PLACEHOLDERS},
        )

    async def async_step_ksem(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Optional: KSEM (hat eine eigene Adresse, nicht die des Wechselrichters)."""
        assert self._kostal_entry_id is not None
        if user_input is not None:
            data = {**self._data, **_clean_ksem(user_input)}
            title = self.hass.config_entries.async_get_entry(self._kostal_entry_id)
            return self.async_create_entry(title=f"Kostal Manager ({title.title})" if title else "Kostal Manager", data=data)
        return self.async_show_form(step_id="ksem", data_schema=_ksem_schema(lambda k, d=None: d))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return PlentiOptionsFlow()


class PlentiOptionsFlow(OptionsFlow):
    """Optionen: Strings, dann KSEM.

    Den früheren Schritt „Experimentelle Funktionen“ gibt es seit 1.1.0 nicht mehr:
    Experimentelles ist immer aktiv (Regelwerk 0.5).
    """

    def __init__(self) -> None:
        self._pending: dict[str, Any] = {}

    def _get(self, key: str, default: Any = None) -> Any:
        if key in self.config_entry.options:
            return self.config_entry.options[key]
        return self.config_entry.data.get(key, default)

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._pending.update(_clean_strings(user_input))
            return await self.async_step_ksem()
        update = None
        manager = getattr(self.config_entry, "runtime_data", None)
        if manager is not None:
            update = manager.update.result
        info = "–"
        if update and update.get("update_available"):
            info = f"⚠ {update['latest']} verfügbar"
        elif update and update.get("latest"):
            info = "aktuell"
        elif update and update.get("check_failed"):
            info = "Prüfung nicht möglich"
        return self.async_show_form(
            step_id="init",
            data_schema=_strings_schema(
                list(self._get(CONF_STRINGS, DEFAULT_STRINGS)),
                int(self._get(CONF_BATTERY_INPUT, DEFAULT_BATTERY_INPUT)),
            ),
            description_placeholders={"version": VERSION, "update_info": info, **LINK_PLACEHOLDERS},
        )

    async def async_step_ksem(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._pending.update(_clean_ksem(user_input))
            if CONF_KSEM_HOST not in self._pending:
                self._pending[CONF_KSEM_HOST] = ""
            return await self.async_step_forecast()
        return self.async_show_form(step_id="ksem", data_schema=_ksem_schema(self._get))

    def _forecast_manager(self) -> Any:
        manager = getattr(self.config_entry, "runtime_data", None)
        return manager.forecast if manager is not None else None

    async def async_step_forecast(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Prognose: Quelle wählen (seit 1.2.0, experimentell)."""
        if user_input is not None:
            self._pending.update(
                {
                    CONF_FORECAST_SOURCE: user_input[CONF_FORECAST_SOURCE],
                    CONF_FORECAST_UNDAMPENED: bool(user_input[CONF_FORECAST_UNDAMPENED]),
                }
            )
            return await self.async_step_forecast_sites()
        return self.async_show_form(step_id="forecast", data_schema=_forecast_schema(self._get))

    def _keep_forecast_extras(self) -> None:
        """Einstellungen, die nur die Karte setzt (Schwelle für „wenig Ertrag morgen“), gehen nicht verloren."""
        if CONF_FORECAST_LOW_RATIO not in self._pending and self._get(CONF_FORECAST_LOW_RATIO) is not None:
            self._pending[CONF_FORECAST_LOW_RATIO] = self._get(CONF_FORECAST_LOW_RATIO)

    async def async_step_forecast_sites(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Prognose: Strings den Dächern (Solcast) bzw. Einträgen (Forecast.Solar) zuordnen."""
        fm = self._forecast_manager()
        strings = [n for n in self._pending.get(CONF_STRINGS, []) if n != self._pending.get(CONF_BATTERY_INPUT, 0)]
        choices = fm.choices() if fm is not None else {"available": {}, "sites": {}}
        source = self._pending.get(CONF_FORECAST_SOURCE, DEFAULT_FORECAST_SOURCE)
        kind = source if source in ("solcast", "forecast_solar") else ("solcast" if choices["available"].get("solcast") else "forecast_solar")
        sites = choices["sites"].get(kind, []) if source != "off" else []
        if user_input is not None:
            for n in strings:
                key = f"{CONF_FORECAST_SITE_PREFIX}{n}"
                value = user_input.get(key, FORECAST_NONE)
                if value and value != FORECAST_NONE:
                    self._pending[key] = value
            # Alte Schalter (experimental_enabled, exp_*) werden nicht übernommen; sie hatten
            # seit 1.1.0 keine Wirkung mehr.
            self._keep_forecast_extras()
            return self.async_create_entry(title="", data=dict(self._pending))
        if not sites or not strings:
            # Nichts zuzuordnen (Quelle fehlt oder aus): bisherige Zuordnung nicht stillschweigend verlieren.
            for n in (1, 2, 3):
                key = f"{CONF_FORECAST_SITE_PREFIX}{n}"
                old = self._get(key)
                if old and key not in self._pending and source != "off":
                    self._pending[key] = old
            self._keep_forecast_extras()
            return self.async_create_entry(title="", data=dict(self._pending))
        return self.async_show_form(step_id="forecast_sites", data_schema=_sites_schema(strings, sites, self._get))
