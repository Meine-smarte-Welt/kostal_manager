# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 24cf3b4c0d981486ed4586235ba12a0b5f350ca106bcae88397a4a9fec693e3b
"""Anonymisierter Diagnose-Download (keine Adressen, keine Entity-IDs)."""
from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import VERSION


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: ConfigEntry) -> dict[str, Any]:
    m = entry.runtime_data
    snap = m.snapshot()
    return {
        "version": VERSION,
        "strings": snap["config"],
        "kostal_entities_found": snap["found"],
        "kostal_entities_disabled": len(snap["disabled"]),
        "values_with_data": sorted(k for k, v in snap["values"].items() if v["ok"]),
        "experimental": {k: v["enabled"] for k, v in snap["experimental"]["features"].items()},
        "ksem": None
        if snap["ksem"] is None
        else {"configured": snap["ksem"]["configured"], "available": snap["ksem"]["available"], "error": snap["ksem"]["error"]},
        "forecast": snap["forecast"],
        "update": {k: snap["app"].get(k) for k in ("latest", "update_available", "check_failed")},
    }
