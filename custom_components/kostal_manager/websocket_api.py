# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): b18904fd3c13baa5f67258b98c7ab679c3af23e23f1afdd6b9a7353127f4afed
"""WebSocket-API: subscribe (alle), action (nur Admin)."""
from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import ACTIONS, DOMAIN

_LOGGER = logging.getLogger(__name__)


def _manager(hass: HomeAssistant, entry_id: str | None):
    entries = [e for e in hass.config_entries.async_entries(DOMAIN) if hasattr(e, "runtime_data")]
    if entry_id:
        entries = [e for e in entries if e.entry_id == entry_id]
    return entries[0].runtime_data if entries else None


@callback
def async_register(hass: HomeAssistant) -> None:
    if hass.data.get(f"{DOMAIN}_ws"):
        return
    hass.data[f"{DOMAIN}_ws"] = True
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_action)
    websocket_api.async_register_command(hass, ws_forecast)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/subscribe", vol.Optional("entry_id"): str}
)
@callback
def ws_subscribe(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    manager = _manager(hass, msg.get("entry_id"))
    if manager is None:
        connection.send_error(msg["id"], "not_found", "Kostal Manager nicht eingerichtet")
        return

    @callback
    def _push() -> None:
        if manager.closing:
            # Die Integration lädt neu: die Karte soll sich neu verbinden.
            connection.send_message(websocket_api.event_message(msg["id"], {"event": "closed"}))
            return
        connection.send_message(
            websocket_api.event_message(msg["id"], {"event": "snapshot", "data": manager.snapshot()})
        )

    remove = manager.add_listener(_push)
    connection.subscriptions[msg["id"]] = remove
    connection.send_result(msg["id"])
    _push()


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/action",
        vol.Optional("entry_id"): str,
        vol.Required("action"): vol.In(ACTIONS),
        vol.Optional("setting"): str,
        vol.Optional("value"): vol.Any(bool, int, float),
        vol.Optional("source"): str,
        vol.Optional("undampened"): bool,
        vol.Optional("low_ratio"): vol.All(int, vol.Range(min=10, max=100)),
        vol.Optional("mapping"): {vol.Match(r"^[123]$"): vol.Any(str, None)},
    }
)
@websocket_api.async_response
async def ws_action(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    manager = _manager(hass, msg.get("entry_id"))
    if manager is None:
        connection.send_error(msg["id"], "not_found", "Kostal Manager nicht eingerichtet")
        return
    try:
        result = await manager.async_action(
            msg["action"], {k: msg[k] for k in ("setting", "value", "source", "undampened", "mapping", "low_ratio") if k in msg}
        )
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    except Exception:  # noqa: BLE001
        _LOGGER.exception("Aktion %s fehlgeschlagen", msg["action"])
        connection.send_error(msg["id"], "failed", "action failed")
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/forecast", vol.Optional("entry_id"): str})
@callback
def ws_forecast(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    """Prognose, angepasste Prognose und Genauigkeit für den Reiter „Prognose“ (lesen darf jeder)."""
    manager = _manager(hass, msg.get("entry_id"))
    if manager is None:
        connection.send_error(msg["id"], "not_found", "Kostal Manager nicht eingerichtet")
        return
    try:
        connection.send_result(msg["id"], manager.forecast.data())
    except Exception:  # noqa: BLE001
        _LOGGER.exception("Prognose konnte nicht ausgegeben werden")
        connection.send_error(msg["id"], "failed", "forecast failed")
