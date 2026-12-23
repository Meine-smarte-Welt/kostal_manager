# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 169fcbe403176020986522ea3a96be9d0118d9ecd4b0f0bff7437102d6354886
"""Prognose von Solcast oder Forecast.Solar, Abgleich mit der Erzeugung und Lernen (experimentell).

Der Kostal Manager ruft nichts im Netz ab. Er liest nur, was die beiden Integrationen schon geladen haben
(Aktion ``solcast_solar.query_forecast_data`` bzw. die Energie-Plattform von Forecast.Solar). Dadurch
verbraucht er kein Abfragekontingent.

Ablauf:
  * Alle 10 Minuten wird die Prognose gelesen. Der Stand von heute und morgen wird gespeichert und bleibt bis
    zum ersten Sonnenlicht des Tages änderbar. Danach gilt er als „Prognose vom Morgen“ (eingefroren).
  * Jede Minute wird die Erzeugung je String aufgezeichnet (Tageszähler der Kostal-Integration, ersatzweise
    aus der Leistung berechnet).
  * Nach Mitternacht zählt der Tag zum Lernen. Aus den Tagen entstehen Faktoren je String und für die Summe
    (siehe learning.py). Damit wird die Prognose des nächsten Tages angepasst.
"""
from __future__ import annotations

import logging
import time
from collections.abc import Callable
from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from . import learning as lrn
from .const import (
    CONF_FORECAST_LOW_RATIO,
    CONF_FORECAST_SITE_PREFIX,
    CONF_FORECAST_SOURCE,
    CONF_FORECAST_UNDAMPENED,
    DEFAULT_FORECAST_LOW_RATIO,
    DEFAULT_FORECAST_SOURCE,
    DOMAIN,
    FORECAST_BASE_DAYS,
    FORECAST_BASE_MIN_DAYS,
    FORECAST_HIGH_RATIO,
    FORECAST_KEEP_DAYS,
    FORECAST_NIGHT_SKIP_HOURS,
    FORECAST_NONE,
    FORECAST_REFRESH_SECONDS,
    FORECAST_SAVE_DELAY,
    FORECAST_SOLAR_DOMAIN,
    FORECAST_SOURCES,
    FORECAST_TICK_SECONDS,
    SOLCAST_DOMAIN,
)

_LOGGER = logging.getLogger(__name__)
STORE_VERSION = 1
SITES_TTL = 6 * 3600
HISTORY_DAYS = 14
_SKIP_SLOTS = FORECAST_NIGHT_SKIP_HOURS * 2


def _slot_of(t: datetime) -> int:
    return t.hour * 2 + (1 if t.minute >= 30 else 0)


def _r(values: list[float | None], digits: int = 4) -> list[float | None]:
    return [None if v is None else round(float(v), digits) for v in values]


def _put(out: dict[date, dict[str, list[float]]], start: datetime, minutes: int, kwh: float, field: str) -> None:
    """Energie einer Periode auf 30-Minuten-Fenster verteilen (in Schritten zu 5 Minuten, lokale Uhrzeit)."""
    start_utc = dt_util.as_utc(start)
    steps = max(1, minutes // 5)
    piece = kwh / steps
    for k in range(steps):
        t = dt_util.as_local(start_utc + timedelta(minutes=5 * k))
        day = out.setdefault(t.date(), {})
        arr = day.setdefault(field, [0.0] * lrn.SLOTS)
        arr[_slot_of(t)] += piece


def _num(value: Any) -> float | None:
    try:
        v = float(value)
    except (TypeError, ValueError):
        return None
    return v if v == v else None


def _first_last(values: list[float] | None) -> tuple[int | None, int | None]:
    if not values:
        return None, None
    idx = [i for i, v in enumerate(values) if v and v > 0.001]
    return (idx[0], idx[-1]) if idx else (None, None)


def _cum_to_slots(cum: list[float | None]) -> tuple[list[float] | None, int]:
    """Zählerstände je Fenster in Energie je Fenster umrechnen. Lücken werden gleichmäßig aufgefüllt."""
    known = [(i, v) for i, v in enumerate(cum) if v is not None]
    gaps = sum(1 for v in cum[_SKIP_SLOTS:] if v is None)
    if not known:
        return None, lrn.SLOTS
    full = [0.0] * lrn.SLOTS
    prev_i, prev_v = -1, 0.0
    for i, v in known + [(lrn.SLOTS, known[-1][1])]:
        for j in range(prev_i + 1, min(i, lrn.SLOTS)):
            full[j] = prev_v + (v - prev_v) * (j - prev_i) / (i - prev_i)
        if i < lrn.SLOTS:
            full[i] = v
        prev_i, prev_v = i, v
    slots = [full[0]] + [max(0.0, full[i] - full[i - 1]) for i in range(1, lrn.SLOTS)]
    return slots, gaps


class ForecastManager:
    """Gehört zum Manager eines Config Entry."""

    def __init__(self, hass: HomeAssistant, manager: Any) -> None:
        self.hass = hass
        self.m = manager
        self._store: Store = Store(hass, STORE_VERSION, f"{DOMAIN}.forecast_{manager.entry.entry_id}")
        self._days: dict[str, dict[str, Any]] = {}
        self._integ: dict[str, float] = {}
        self._integ_day: str | None = None
        self._unsubs: list[Callable[[], None]] = []
        self._sites: dict[str, tuple[float, list[dict[str, Any]]]] = {}
        self._curves: dict[str, dict[date, dict[str, list[float]]]] = {}
        self._detected: dict[str, list[ConfigEntry]] = {"solcast": [], "forecast_solar": []}
        self._kind: str | None = None
        self._last_tick: datetime | None = None
        self._learn_cache: dict[str, tuple[lrn.Learned, lrn.Accuracy]] = {}
        self._learn_day: date | None = None
        self.status = "init"
        self.error: str | None = None
        self.updated: datetime | None = None
        self.rev = 0

    # --- Optionen ------------------------------------------------------
    @property
    def preference(self) -> str:
        value = str(self.m.opt(CONF_FORECAST_SOURCE, DEFAULT_FORECAST_SOURCE) or DEFAULT_FORECAST_SOURCE)
        return value if value in FORECAST_SOURCES else DEFAULT_FORECAST_SOURCE

    @property
    def undampened(self) -> bool:
        return bool(self.m.opt(CONF_FORECAST_UNDAMPENED, False))

    @property
    def low_ratio(self) -> int:
        try:
            return max(10, min(100, int(self.m.opt(CONF_FORECAST_LOW_RATIO, DEFAULT_FORECAST_LOW_RATIO))))
        except (TypeError, ValueError):
            return DEFAULT_FORECAST_LOW_RATIO

    @property
    def pv_strings(self) -> list[int]:
        """Gewählte PV-Strings (der Batterie-Eingang zählt nie)."""
        return [n for n in self.m.strings if n != self.m.battery_input]

    def site_for(self, n: int) -> str | None:
        value = self.m.opt(f"{CONF_FORECAST_SITE_PREFIX}{n}", None)
        if not value or value == FORECAST_NONE:
            return None
        return str(value).replace("_", "-")

    @property
    def active(self) -> bool:
        """Es gibt eine Quelle, die gelesen wird (für Sensoren und Karte)."""
        return self._kind is not None

    # --- Lebenszyklus --------------------------------------------------
    async def async_setup(self) -> None:
        try:
            stored = await self._store.async_load()
        except Exception:  # noqa: BLE001 - beschädigte Datei darf den Start nicht verhindern
            _LOGGER.warning("Prognose-Speicher nicht lesbar, beginne neu", exc_info=True)
            stored = None
        if isinstance(stored, dict):
            self._days = stored.get("days") if isinstance(stored.get("days"), dict) else {}
            self._integ = stored.get("integ") if isinstance(stored.get("integ"), dict) else {}
            self._integ_day = stored.get("integ_day")
        self._trim()
        await self.async_refresh()
        self._unsubs.append(async_track_time_interval(self.hass, self._on_tick, timedelta(seconds=FORECAST_TICK_SECONDS)))
        self._unsubs.append(async_track_time_interval(self.hass, self._on_refresh, timedelta(seconds=FORECAST_REFRESH_SECONDS)))

    async def async_shutdown(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        try:
            await self._store.async_save(self._payload())
        except Exception:  # noqa: BLE001
            _LOGGER.debug("Prognose-Speicher konnte nicht geschrieben werden", exc_info=True)

    async def async_reconfigure(self) -> None:
        """Quelle oder Zuordnung wurde geändert: neu erkennen und lesen, ohne die Integration neu zu laden."""
        self._learn_cache.clear()
        self._curves.clear()
        await self.async_refresh()
        self.m.notify()

    def _payload(self) -> dict[str, Any]:
        return {"days": self._days, "integ": self._integ, "integ_day": self._integ_day}

    def _save(self) -> None:
        self._store.async_delay_save(self._payload, FORECAST_SAVE_DELAY)

    def _trim(self) -> None:
        limit = (dt_util.now().date() - timedelta(days=FORECAST_KEEP_DAYS)).isoformat()
        for key in [k for k in self._days if k < limit]:
            del self._days[key]

    # --- Quellen -------------------------------------------------------
    def _detect(self) -> None:
        for kind, domain in (("solcast", SOLCAST_DOMAIN), ("forecast_solar", FORECAST_SOLAR_DOMAIN)):
            self._detected[kind] = [
                e for e in self.hass.config_entries.async_entries(domain) if e.state is ConfigEntryState.LOADED
            ]

    def _choose(self) -> str | None:
        pref = self.preference
        if pref == "off":
            return None
        if pref in ("solcast", "forecast_solar"):
            return pref if self._detected[pref] else None
        if self._detected["solcast"]:
            return "solcast"
        return "forecast_solar" if self._detected["forecast_solar"] else None

    async def _solcast_sites(self, entry: ConfigEntry) -> list[dict[str, Any]]:
        cached = self._sites.get(entry.entry_id)
        if cached and time.monotonic() - cached[0] < SITES_TTL:
            return cached[1]
        sites = self._solcast_sites_from_registry(entry)
        if not sites:
            sites = await self._solcast_sites_from_diagnostic()
        if sites:
            self._sites[entry.entry_id] = (time.monotonic(), sites)
        return sites

    def _solcast_sites_from_registry(self, entry: ConfigEntry) -> list[dict[str, Any]]:
        """Dach-Sensoren von Solcast (Diagnose): Name, Kennung, Ausrichtung stehen in den Attributen."""
        reg = er.async_get(self.hass)
        sites: list[dict[str, Any]] = []
        for ent in er.async_entries_for_config_entry(reg, entry.entry_id):
            if "solcast_api_" not in (ent.unique_id or ""):
                continue
            state = self.hass.states.get(ent.entity_id)
            attrs = state.attributes if state else {}
            rid = attrs.get("resource_id")
            if not rid:
                continue
            sites.append(self._site(rid, attrs.get("name") or ent.original_name, attrs))
        return sorted(sites, key=lambda s: s["name"].casefold())

    async def _solcast_sites_from_diagnostic(self) -> list[dict[str, Any]]:
        try:
            resp = await self.hass.services.async_call(SOLCAST_DOMAIN, "diagnostic", {}, blocking=True, return_response=True)
        except Exception:  # noqa: BLE001 - ältere Solcast-Versionen kennen die Aktion nicht
            _LOGGER.debug("Solcast-Diagnose nicht verfügbar", exc_info=True)
            return []
        items = []
        if isinstance(resp, dict):
            items = resp.get("sites") or (resp.get("data") or {}).get("sites") or []
        sites = [self._site(i.get("resource_id"), i.get("name"), i) for i in items if isinstance(i, dict) and i.get("resource_id")]
        return sorted(sites, key=lambda s: s["name"].casefold())

    @staticmethod
    def _site(rid: Any, name: Any, attrs: Any) -> dict[str, Any]:
        kwp = _num(attrs.get("capacity_dc")) or _num(attrs.get("capacity"))
        return {
            "id": str(rid).replace("_", "-"),
            "name": str(name or rid),
            "azimuth": _num(attrs.get("azimuth")),
            "compass": attrs.get("compass_direction"),
            "kwp": kwp,
        }

    async def _all_sites(self) -> dict[str, list[dict[str, Any]]]:
        out: dict[str, list[dict[str, Any]]] = {"solcast": [], "forecast_solar": []}
        if self._detected["solcast"]:
            out["solcast"] = await self._solcast_sites(self._detected["solcast"][0])
        out["forecast_solar"] = [
            {"id": e.entry_id, "name": e.title, "azimuth": None, "compass": None, "kwp": None}
            for e in self._detected["forecast_solar"]
        ]
        return out

    # --- Prognose lesen ------------------------------------------------
    async def _solcast_curve(self, site: str, start: datetime, end: datetime) -> dict[date, dict[str, list[float]]]:
        data: dict[str, Any] = {"start_date_time": start, "end_date_time": end, "undampened": self.undampened}
        if site != "all":
            data["site"] = site
        resp = await self.hass.services.async_call(
            SOLCAST_DOMAIN, "query_forecast_data", data, blocking=True, return_response=True
        )
        out: dict[date, dict[str, list[float]]] = {}
        for item in (resp or {}).get("data") or []:
            ts = item.get("period_start")
            if isinstance(ts, str):
                ts = dt_util.parse_datetime(ts)
            if not isinstance(ts, datetime):
                continue
            for field, key in (("fc", "pv_estimate"), ("p10", "pv_estimate10"), ("p90", "pv_estimate90")):
                kw = _num(item.get(key))
                if kw is not None:
                    _put(out, ts, 30, max(0.0, kw) * 0.5, field)  # kW im Mittel über 30 Minuten
        return out

    async def _forecast_solar_curve(self, entry: ConfigEntry) -> dict[date, dict[str, list[float]]]:
        integration = await async_get_integration(self.hass, FORECAST_SOLAR_DOMAIN)
        platform = await integration.async_get_platform("energy")
        result = await platform.async_get_solar_forecast(self.hass, entry.entry_id)
        wh = (result or {}).get("wh_hours") or {}
        points = sorted(
            (t, float(v)) for k, v in wh.items() if (t := dt_util.parse_datetime(str(k))) is not None and _num(v) is not None
        )
        if len(points) < 2:
            return {}
        diffs = [int((b[0] - a[0]).total_seconds() // 60) for a, b in zip(points, points[1:])]
        diffs = [d for d in diffs if d > 0]
        period = min(diffs) if diffs else 60
        period = period if period in (5, 10, 15, 20, 30, 60) else 60
        out: dict[date, dict[str, list[float]]] = {}
        for t, v in points:
            _put(out, t, period, max(0.0, v) / 1000.0, "fc")
        return out

    @staticmethod
    def _merge_sum(parts: list[dict[date, dict[str, list[float]]]]) -> dict[date, dict[str, list[float]]]:
        out: dict[date, dict[str, list[float]]] = {}
        for curve in parts:
            for day, fields in curve.items():
                tgt = out.setdefault(day, {})
                for field, arr in fields.items():
                    cur = tgt.setdefault(field, [0.0] * lrn.SLOTS)
                    for i, v in enumerate(arr):
                        cur[i] += v
        return out

    def _series_keys(self) -> list[str]:
        keys = ["sum"]
        for n in self.pv_strings:
            if self.site_for(n):
                keys.append(str(n))
        return keys

    async def async_refresh(self) -> None:
        """Prognose lesen, speichern und den Zustand setzen. Wirft nie."""
        try:
            await self._refresh()
        except Exception as err:  # noqa: BLE001 - die Prognose darf nie die Integration stören
            self.status = "error"
            self.error = str(err)[:200]
            _LOGGER.warning("Prognose nicht lesbar: %s", err)
        self.rev += 1

    async def _refresh(self) -> None:
        self._detect()
        self._kind = self._choose()
        if self.preference == "off":
            self.status, self.error = "off", None
            return
        if self._kind is None:
            self.status, self.error = "no_source", None
            return
        now = dt_util.now()
        today = now.date()
        start = dt_util.start_of_local_day(today)
        end = dt_util.start_of_local_day(today + timedelta(days=3))
        sites = (await self._all_sites())[self._kind]
        known = {s["id"] for s in sites}
        curves: dict[str, dict[date, dict[str, list[float]]]] = {}
        mapped = {n: self.site_for(n) for n in self.pv_strings}
        mapped = {n: s for n, s in mapped.items() if s and s in known}
        if self._kind == "solcast":
            for n, site in mapped.items():
                curves[str(n)] = await self._solcast_curve(site, start, end)
            curves["total"] = await self._solcast_curve("all", start, end)
        else:
            entries = {e.entry_id: e for e in self._detected["forecast_solar"]}
            per_entry: dict[str, dict[date, dict[str, list[float]]]] = {}
            for eid, entry in entries.items():
                per_entry[eid] = await self._forecast_solar_curve(entry)
            for n, site in mapped.items():
                if site in per_entry:
                    curves[str(n)] = per_entry[site]
            curves["total"] = self._merge_sum(list(per_entry.values()))
        # Summe: alle gewählten PV-Strings zugeordnet -> Summe der Strings, sonst Gesamtwert der Quelle
        if self.pv_strings and len(mapped) == len(self.pv_strings) and all(str(n) in curves for n in mapped):
            curves["sum"] = self._merge_sum([curves[str(n)] for n in mapped])
        else:
            curves["sum"] = curves.get("total", {})
        curves.pop("total", None)
        self._curves = curves
        self._store_forecast(now, curves)
        self.status, self.error, self.updated = "ok", None, now
        self._learn_cache.clear()
        self._save()

    def _day(self, d: date) -> dict[str, Any]:
        rec = self._days.setdefault(d.isoformat(), {"fc": {}, "act": {}, "meta": {}})
        rec.setdefault("fc", {})
        rec.setdefault("act", {})
        meta = rec.setdefault("meta", {})
        if "dst" not in meta:
            length = dt_util.start_of_local_day(d + timedelta(days=1)) - dt_util.start_of_local_day(d)
            meta["dst"] = length != timedelta(hours=24)
        return rec

    def _store_forecast(self, now: datetime, curves: dict[str, dict[date, dict[str, list[float]]]]) -> None:
        """Prognose von heute und morgen speichern. Bis zum ersten Sonnenlicht darf sie sich noch ändern."""
        today = now.date()
        slot_now = _slot_of(now)
        for key, per_day in curves.items():
            for d in (today, today + timedelta(days=1)):
                fields = per_day.get(d)
                if not fields or "fc" not in fields:
                    continue
                ser = self._day(d)["fc"].setdefault(key, {})
                first_new, _ = _first_last(fields["fc"])
                first_old, _ = _first_last(ser.get("fc"))
                if ser.get("frozen"):
                    continue
                if d == today and first_new is not None and slot_now >= (first_old if first_old is not None else first_new):
                    if ser.get("fc"):
                        ser["frozen"] = True       # Stand vom Morgen bleibt
                        continue
                    ser["late"] = True              # erst nach Sonnenaufgang gesehen: zählt nicht zum Lernen
                    ser["frozen"] = True
                ser["fc"] = _r(fields["fc"])
                for f in ("p10", "p90"):
                    if f in fields:
                        ser[f] = _r(fields[f])

    # --- Erzeugung aufzeichnen ------------------------------------------
    @callback
    def _on_refresh(self, _now: datetime) -> None:
        self.hass.async_create_task(self._refresh_and_notify())

    async def _refresh_and_notify(self) -> None:
        await self.async_refresh()
        self.m.notify()

    @callback
    def _on_tick(self, now: datetime) -> None:
        self.tick(dt_util.as_local(now))

    def tick(self, now: datetime) -> None:
        d = now.date()
        iso = d.isoformat()
        if self._integ_day != iso:
            self._integ, self._integ_day = {}, iso
        rolled = self._last_tick is not None and self._last_tick.date() != d
        dt_s = (now - self._last_tick).total_seconds() if self._last_tick else 0.0
        self._last_tick = now
        if rolled:
            self._trim()
            self._learn_cache.clear()
            self.rev += 1
            self._save()
            self.hass.async_create_task(self._refresh_and_notify())  # „morgen“ ist jetzt „heute“
        if now.hour < FORECAST_NIGHT_SKIP_HOURS:
            return
        rec = self._day(d)
        slot = _slot_of(now)
        totals: list[float] = []
        for n in self.pv_strings:
            key = str(n)
            cum = self.m.num(f"energy_pv{n}_day")
            src = "counter"
            if cum is None:
                power = self.m.num(f"dc{n}_power")
                if power is not None and 0 < dt_s <= 600:
                    self._integ[key] = self._integ.get(key, 0.0) + max(0.0, power) / 1000.0 * min(dt_s, 120.0) / 3600.0
                if key in self._integ:
                    cum, src = self._integ[key], "integrated"
            if cum is None:
                continue
            ser = rec["act"].setdefault(key, {})
            arr = ser.setdefault("cum", [None] * lrn.SLOTS)
            known = [v for v in arr[: slot + 1] if v is not None]
            cum = max(cum, known[-1]) if known else cum   # innerhalb eines Tages nur steigend
            arr[slot] = round(cum, 4)
            ser["final"], ser["src"] = arr[slot], src
            totals.append(cum)
        if self.pv_strings and len(totals) == len(self.pv_strings):
            ser = rec["act"].setdefault("sum", {})
            arr = ser.setdefault("cum", [None] * lrn.SLOTS)
            arr[slot] = round(sum(totals), 4)
            ser["final"] = arr[slot]
            soc = self.m.num("battery_soc")
            if soc is not None and soc >= 97:   # Hinweis für die Abregelungserkennung: die Batterie nimmt nichts mehr auf
                ser.setdefault("ev", [0] * lrn.SLOTS)[slot] = 1
        self.rev += 1
        self._save()

    # --- Lernen ---------------------------------------------------------
    def _samples(self, key: str, today: date) -> list[lrn.Sample]:
        out: list[lrn.Sample] = []
        for iso, rec in self._days.items():
            try:
                d = date.fromisoformat(iso)
            except ValueError:
                continue
            if d >= today or (today - d).days > lrn.DEFAULT_WINDOW + HISTORY_DAYS:
                continue
            if rec.get("meta", {}).get("dst"):
                continue
            fc = rec.get("fc", {}).get(key)
            act = rec.get("act", {}).get(key)
            if not fc or not fc.get("fc") or fc.get("late") or not act or act.get("final") is None:
                continue
            _, last_fc = _first_last(fc["fc"])
            known_slots = [i for i, v in enumerate(act.get("cum") or []) if v is not None]
            if last_fc is None or not known_slots or known_slots[-1] < last_fc:
                continue  # die Aufzeichnung endete vor dem Ende der Sonne: Tag unvollständig
            slots, gaps = _cum_to_slots(act["cum"])
            fc_slots = list(fc["fc"])
            act_slots = slots if gaps <= 2 else None
            fc_total, act_total, lim_n, lim_kwh = float(sum(fc_slots)), float(act["final"]), 0, 0.0
            mask = self._limit_mask(rec) if act_slots else None
            if mask and any(mask):
                # Abgeregelte Fenster zählen nicht: weder Prognose noch Erzeugung (sonst lernt der Faktor die Grenze mit)
                lim_n = sum(mask)
                lim_kwh = sum(v for v, m in zip(fc_slots, mask) if m)
                act_total = max(0.0, act_total - sum(v for v, m in zip(act_slots, mask) if m))
                fc_slots = [0.0 if m else v for v, m in zip(fc_slots, mask)]
                act_slots = [0.0 if m else v for v, m in zip(act_slots, mask)]
                fc_total = float(sum(fc_slots))
            out.append(lrn.Sample(d, fc_total, act_total, fc_slots, act_slots, lim_n, lim_kwh))
        return sorted(out, key=lambda s: s.day)

    def _limit_mask(self, rec: dict[str, Any]) -> list[bool] | None:
        """Abgeregelte Fenster eines Tages, erkannt an der Summe aller Strings (gilt dann für jede Reihe)."""
        if not self.m.feature_active("forecast_curtailment"):
            return None
        act = rec.get("act", {}).get("sum")
        fc = rec.get("fc", {}).get("sum")
        if not act or not fc or not fc.get("fc") or not act.get("cum"):
            return None
        slots, gaps = _cum_to_slots(act["cum"])
        if slots is None or gaps > 2:
            return None
        return lrn.limited_slots(fc["fc"], slots, act.get("ev"))

    def _baseline(self, today: date) -> float | None:
        """Mittlere Erzeugung der letzten vollständigen Tage (Summe), Bezug für „wenig Ertrag morgen“."""
        vals: list[float] = []
        for iso in sorted(self._days, reverse=True):
            try:
                d = date.fromisoformat(iso)
            except ValueError:
                continue
            if d >= today or (today - d).days > FORECAST_BASE_DAYS + 5:
                continue
            rec = self._days[iso]
            if rec.get("meta", {}).get("dst"):
                continue
            act = rec.get("act", {}).get("sum")
            if not act or act.get("final") is None:
                continue
            known = [i for i, v in enumerate(act.get("cum") or []) if v is not None]
            if not known or known[-1] < 40:   # Aufzeichnung reichte nicht bis in den Abend
                continue
            vals.append(float(act["final"]))
            if len(vals) >= FORECAST_BASE_DAYS:
                break
        return sum(vals) / len(vals) if len(vals) >= FORECAST_BASE_MIN_DAYS else None

    def rating(self, now: datetime, adj_tomorrow: float | None) -> dict[str, Any] | None:
        """Wie ist der morgige Ertrag im Vergleich zu den letzten Tagen? low / normal / high."""
        base = self._baseline(now.date())
        if base is None or base < 0.5 or adj_tomorrow is None:
            return None
        ratio = 100.0 * adj_tomorrow / base
        level = "low" if ratio < self.low_ratio else "high" if ratio > FORECAST_HIGH_RATIO else "normal"
        return {"level": level, "ratio": round(ratio, 1), "base_kwh": round(base, 2), "tomorrow_kwh": round(adj_tomorrow, 2), "limit": self.low_ratio}

    def _learned(self, key: str, today: date) -> tuple[lrn.Learned, lrn.Accuracy]:
        if self._learn_day != today:
            self._learn_cache.clear()
            self._learn_day = today
        cached = self._learn_cache.get(key)
        if cached:
            return cached
        samples = self._samples(key, today)
        window = [s for s in samples if (today - s.day).days <= lrn.DEFAULT_WINDOW]
        result = (lrn.learn(window, today), lrn.accuracy(samples, today, HISTORY_DAYS))
        self._learn_cache[key] = result
        return result

    def _forecast_slots(self, key: str, d: date) -> dict[str, list[float]] | None:
        ser = self._days.get(d.isoformat(), {}).get("fc", {}).get(key)
        if not ser or not ser.get("fc"):
            return None
        return {f: ser[f] for f in ("fc", "p10", "p90") if ser.get(f)}

    def reset(self) -> None:
        """Gelerntes vergessen: alle Tage vor heute löschen. Aufgezeichnetes von heute bleibt."""
        today = dt_util.now().date().isoformat()
        for key in [k for k in self._days if k < today]:
            del self._days[key]
        self._learn_cache.clear()
        self.rev += 1
        self._save()

    # --- Ausgabe --------------------------------------------------------
    def _add_intraday(self, day: dict[str, Any], adj: list[float], act: dict[str, Any] | None,
                      mask: list[bool] | None, now: datetime) -> None:
        """Nachgeführte Prognose aus der Abweichung der aktuellen Stunde (ergänzt, ändert nichts an ``adj``)."""
        if not act or not act.get("cum"):
            return
        res = lrn.intraday(adj, act["cum"], now.hour * 60 + now.minute + now.second / 60, mask)
        if res is None:
            return
        day["live"] = [None if v is None else round(v * 2, 3) for v in res.values]
        day["live_cum"] = _r(res.cum, 3)
        day["live_kwh"] = round(res.total, 2)
        day["live_rest_kwh"] = round(res.remaining, 2)
        day["hour"] = {
            "from": res.hour, "minutes": res.minutes,
            "act_kwh": round(res.actual, 2), "exp_kwh": round(res.expected, 2),
            "diff_kwh": round(res.actual - res.expected, 2),
            "diff_pct": round(100.0 * (res.actual / res.expected - 1.0), 1),
        }

    def _series_data(self, key: str, now: datetime) -> dict[str, Any]:
        today, tomorrow = now.date(), now.date() + timedelta(days=1)
        learned, acc = self._learned(key, today)
        out: dict[str, Any] = {"key": key}
        if key != "sum":
            out["n"] = int(key)
        for name, d in (("today", today), ("tomorrow", tomorrow)):
            curve = self._forecast_slots(key, d)
            if curve is None:
                out[name] = None
                continue
            adj = lrn.apply_slots(learned, curve["fc"])
            day = {
                "fc": [round(v * 2, 3) for v in curve["fc"]],
                "adj": [round(v * 2, 3) for v in adj],
                "fc_kwh": round(sum(curve["fc"]), 2),
                "adj_kwh": round(sum(adj), 2),
                "class": lrn.day_class(learned, sum(curve["fc"])),
            }
            for f in ("p10", "p90"):
                if f in curve:
                    day[f] = [round(v * 2, 3) for v in curve[f]]
            if d == today:
                act = self._days.get(d.isoformat(), {}).get("act", {}).get(key)
                if act and act.get("cum"):
                    slots, _ = _cum_to_slots(act["cum"])
                    last = max((i for i, v in enumerate(act["cum"]) if v is not None), default=None)
                    day["act"] = [round(v * 2, 3) if (slots and last is not None and i <= last) else None for i, v in enumerate(slots or [])]
                    day["act_kwh"] = round(float(act.get("final") or 0.0), 2)
                    day["act_src"] = act.get("src")
                mask = self._limit_mask(self._days.get(d.isoformat(), {}))
                if mask and any(mask):
                    day["lim"] = [i for i, m in enumerate(mask) if m]
                frac = 1.0 - ((now.minute % 30) + now.second / 60) / 30
                slot = _slot_of(now)
                day["remaining_kwh"] = round(sum(adj[slot + 1 :]) + adj[slot] * frac, 2)
                self._add_intraday(day, adj, act, mask, now)
            out[name] = day
        out["learn"] = {
            "n": learned.n,
            "n_used": learned.n_used,
            "ramp_days": lrn.RAMP_DAYS,
            "factor": round(learned.factor, 3),
            "eff": round(learned.eff, 3),
            "sunny": None if learned.sunny is None else round(learned.sunny, 3),
            "mixed": None if learned.mixed is None else round(learned.mixed, 3),
            "cloudy": None if learned.cloudy is None else round(learned.cloudy, 3),
            "ref": None if learned.ref is None else round(learned.ref, 2),
            "shape": {k: round(v, 3) for k, v in learned.shape.items()},
            "shape_n": learned.shape_n,
        }
        out["accuracy"] = {
            "n": acc.n,
            "wape_raw": None if acc.wape_raw is None else round(acc.wape_raw, 4),
            "bias_raw": None if acc.bias_raw is None else round(acc.bias_raw, 4),
            "wape_adj": None if acc.wape_adj is None else round(acc.wape_adj, 4),
            "bias_adj": None if acc.bias_adj is None else round(acc.bias_adj, 4),
            "n_adj": acc.n_adj,
        }
        out["lim"] = {"days": sum(1 for x in acc.days if x.get("lim_n")), "on": bool(self.m.feature_active("forecast_curtailment"))}
        out["history"] = [
            {"d": x["day"].isoformat(), "fc": round(x["fc"], 2), "act": round(x["act"], 2),
             "adj": None if x["adj"] is None else round(x["adj"], 2), "lim": x.get("lim_n", 0)}
            for x in acc.days
        ]
        return out

    def _site_label(self, n: int) -> str | None:
        site = self.site_for(n)
        if not site or self._kind is None:
            return None
        cached = self._sites.get(self._detected["solcast"][0].entry_id) if self._kind == "solcast" and self._detected["solcast"] else None
        if cached:
            for s in cached[1]:
                if s["id"] == site:
                    return s["name"]
        for e in self._detected["forecast_solar"]:
            if e.entry_id == site:
                return e.title
        return None

    def choices(self) -> dict[str, Any]:
        """Für die Einstellungen in der Karte: Quelle, Zuordnung und die wählbaren Dächer."""
        sites_solcast = self._sites[self._detected["solcast"][0].entry_id][1] if self._detected["solcast"] and self._detected["solcast"][0].entry_id in self._sites else []
        return {
            "source": self.preference,
            "undampened": self.undampened,
            "low_ratio": self.low_ratio,
            "strings": self.pv_strings,
            "mapping": {str(n): (self.site_for(n) or FORECAST_NONE) for n in self.pv_strings},
            "available": {
                "solcast": bool(self._detected["solcast"]),
                "forecast_solar": bool(self._detected["forecast_solar"]),
            },
            "sites": {
                "solcast": sites_solcast,
                "forecast_solar": [
                    {"id": e.entry_id, "name": e.title, "azimuth": None, "compass": None, "kwp": None}
                    for e in self._detected["forecast_solar"]
                ],
            },
        }

    def data(self) -> dict[str, Any]:
        """Alles für den Reiter „Prognose“ (eigener WebSocket-Befehl, nicht im ständigen Schnappschuss)."""
        now = dt_util.now()
        series = [self._series_data(k, now) for k in self._series_keys()] if self._kind else []
        for s in series:
            if "n" in s:
                s["site"] = self._site_label(s["n"])
        # Sichtbarer Bereich: erstes bis letztes Fenster mit Prognose, mit etwas Rand
        firsts, lasts = [], []
        for s in series:
            for name in ("today", "tomorrow"):
                day = s.get(name)
                if day:
                    f, l = _first_last(day["fc"])
                    if f is not None:
                        firsts.append(f)
                        lasts.append(l)
        lo = max(0, (min(firsts) if firsts else 10) - 2)
        hi = min(lrn.SLOTS, (max(lasts) if lasts else 38) + 3)
        for s in series:
            for name in ("today", "tomorrow"):
                day = s.get(name)
                if day:
                    for f in ("fc", "adj", "p10", "p90", "act", "live", "live_cum"):
                        if f in day and day[f] is not None:
                            day[f] = day[f][lo:hi]
                    if "lim" in day:
                        day["lim"] = [i - lo for i in day["lim"] if lo <= i < hi]
        return {
            "status": self.status,
            "error": self.error,
            "kind": self._kind,
            "title": {"solcast": "Solcast", "forecast_solar": "Forecast.Solar"}.get(self._kind or ""),
            "updated": self.updated.isoformat() if self.updated else None,
            "now": now.isoformat(),
            "slot_lo": lo,
            "slot_hi": hi,
            "dates": {"today": now.date().isoformat(), "tomorrow": (now.date() + timedelta(days=1)).isoformat()},
            "choices": self.choices(),
            "series": series,
            "rev": self.rev,
        }

    def meta(self) -> dict[str, Any]:
        """Kleiner Teil für den Schnappschuss."""
        return {
            "status": self.status,
            "kind": self._kind,
            "preference": self.preference,
            "updated": self.updated.isoformat() if self.updated else None,
            "rev": self.rev,
            "tile": self._tile(),
        }

    def _tile(self) -> dict[str, Any] | None:
        """Tageswerte der Summe für die Kachel in der Übersicht und den Hinweis zur Batterie."""
        if self._kind is None or self.status not in ("ok", "error"):
            return None
        try:
            now = dt_util.now()
            data = self._series_data("sum", now)
        except Exception:  # noqa: BLE001
            _LOGGER.debug("Kachel nicht berechenbar", exc_info=True)
            return None
        today, tomorrow = data.get("today"), data.get("tomorrow")
        if not today and not tomorrow:
            return None
        out: dict[str, Any] = {
            "today": None if not today else {k: today.get(k) for k in ("fc_kwh", "adj_kwh", "act_kwh", "remaining_kwh")},
            "tomorrow": None if not tomorrow else {k: tomorrow.get(k) for k in ("fc_kwh", "adj_kwh")},
        }
        out["rating"] = self.rating(now, (tomorrow or {}).get("adj_kwh")) if self.m.feature_active("forecast_advice") else None
        return out

    # --- Sensoren -------------------------------------------------------
    def sensor_value(self, key: str) -> float | None:
        """Werte für die Sensoren. Schlüssel ``<reihe>_<was>``, z. B. ``sum_today``, ``sum_adj_tomorrow``, ``1_factor``."""
        if self._kind is None or self.status not in ("ok", "error"):
            return None
        now = dt_util.now()
        series_key, _, what = key.partition("_")
        if series_key not in self._series_keys():
            return None
        data = self._series_data(series_key, now)
        if what in ("rest_today", "rating", "rating_ratio"):
            if what == "rest_today":
                return (data.get("today") or {}).get("remaining_kwh")
            rate = self.rating(now, (data.get("tomorrow") or {}).get("adj_kwh")) if series_key == "sum" else None
            if rate is None:
                return None
            return rate["level"] if what == "rating" else rate["ratio"]
        if what == "today":
            return (data.get("today") or {}).get("fc_kwh")
        if what == "tomorrow":
            return (data.get("tomorrow") or {}).get("fc_kwh")
        if what == "adj_today":
            return (data.get("today") or {}).get("adj_kwh")
        if what == "adj_tomorrow":
            return (data.get("tomorrow") or {}).get("adj_kwh")
        if what == "now_today":
            return (data.get("today") or {}).get("live_kwh")
        if what == "hour_diff":
            return ((data.get("today") or {}).get("hour") or {}).get("diff_kwh")
        if what == "factor":
            tm = data.get("tomorrow")
            learned, _ = self._learned(series_key, now.date())
            if not learned.n:
                return None
            return round(lrn.factor_for(learned, tm["fc_kwh"]) if tm else learned.eff, 3)
        if what in ("accuracy", "accuracy_adj"):
            acc = data["accuracy"]
            wape = acc["wape_raw"] if what == "accuracy" else acc["wape_adj"]
            return None if wape is None else round(max(0.0, 100.0 * (1.0 - wape)), 1)
        return None
