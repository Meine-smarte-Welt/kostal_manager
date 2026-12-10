| [🇩🇪<br>**Deutsch**](README.md) | 🇬🇧<br>**English** | [🇳🇱<br>**Nederlands**](README.nl.md) |
|:-:|:-:|:-:|

[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Follow-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Follow-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Follow-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Read-3b6642)](https://meinesmartewelt.de)
[![Support](https://img.shields.io/badge/Support-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Kostal Manager](docs/images/kostal-manager.webp)

# Kostal Manager

📖 Blog post: link follows once it is published.

Card and sensors for the Kostal PLENTICORE plus, built on top of the **official** Home Assistant integration "Kostal Plenticore Solar Inverter". The manager does not open a second connection to the inverter. It reads the entities of the official integration, shows only sensors that deliver values, calculates solar production from the strings you choose, and adds a visual statistics category. Optionally it reads a KOSTAL Smart Energy Meter (KSEM) via Modbus TCP.

> **Version 1.1.0 (first regular release).** So far everything was only tested against test data and simulated interfaces, nothing on a real plant. See [Known limitations](#known-limitations) and [EXPERIMENTELL.md](EXPERIMENTELL.md) (German).

This English README is a full translation of the German one (not checked by native speakers).

## Features

- **No prefix needed:** the entities of the Kostal config entry are found through the entity registry.
- **Only sensors with values:** a missing value or a disabled entity is not shown. A missing value is never shown as 0.
- **Choose strings:** in the setup dialog and in the options you decide which of the three DC inputs are PV strings and which one is the battery (default: strings 1 and 2 are PV, input 3 is the battery). The battery input never counts as PV.
- **New sensors:** solar power of the selected strings, solar production (today, month, year, total), PV share of home consumption, grid balance.
- **Categories (tabs):** overview with energy flow, strings, battery, statistics, KSEM, settings. Each category can be switched on and off in the editor. When space is tight the tab bar shows icons only, with no scrollbar.
- **Visual statistics:** period today, month, year or total; donut "Where does the power come from?", gauges for autarky, self-consumption and PV share, bars for energy balance, production per string and battery energy.
- **Plant settings:** minimum state of charge, minimum home consumption for discharge and battery strategy can be changed (administrators only, not in `read_only` mode).
- **KSEM:** The KOSTAL Smart Energy Meter is read via Modbus TCP (read-only, its own address, not the inverter's). One address in the setup or options is enough and the *KSEM* category and the `ksem_*` sensors appear by themselves. This feature is **not** experimental, but it has not yet been verified on a real installation.
- **Experimental (active and marked):** 7-day bar chart in the statistics, own "Kostal Manager" page in the sidebar and an estimated battery efficiency. They are always on and carry the orange "Experimental" badge. Hover over it (tap on a phone) and report with ✓ that it works or with ✕ a problem.
- **Feedback and "Meine smarte Welt":** the *Settings* tab contains "Give feedback", "Request a feature", the list of all experimental features and the links to YouTube, Facebook, Instagram, TikTok, GitHub, blog, ticket system and "Support".
- Multilingual (German, English, Dutch) in setup, entities and card.

## New in 1.1.0

- Experimental features are now **always active** and only marked. The master switch "Show experimental features", the individual switches in the options and the card key `show_experimental` are gone. Values you saved before do no harm; they are ignored.
- "Experimental" badge with a green check mark (works) and a red cross (report a problem) wherever an experimental feature is shown, including the header bar of the sidebar page. After your feedback the badge disappears there until the next version. In the list in the settings the feature stays, marked "Feedback given".
- *Settings* tab: new sections "Display" (which categories the card shows) and "Feedback and requests" (feedback, feature request, all experimental features, "Meine smarte Welt").
- Setup and options show a short note with the subscribe link, "Support" and feedback.

## Included since 1.0.0b1

First release (pre-release). Everything is new.

## Images

The images show **test data**, not a real plant. Version shown: 1.0.0b2 (without the badges and the "Feedback and requests" section of 1.1.0).

| | |
|---|---|
| ![Overview with energy flow (test data)](docs/images/karte-uebersicht.webp) | ![Statistics (test data)](docs/images/karte-statistik.webp) |
| ![Strings (test data)](docs/images/karte-strings.webp) | ![Battery (test data)](docs/images/karte-batterie.webp) |
| ![KSEM (test data)](docs/images/karte-ksem.webp) | ![Settings (test data)](docs/images/karte-einstellungen.webp) |
| ![7-day chart, experimental (test data)](docs/images/karte-7tage.webp) | ![Narrow card with icon tabs (test data)](docs/images/karte-schmal.webp) |

## Requirements

- Home Assistant 2025.6 or newer (tested only with 2026.2.3).
- The official **Kostal Plenticore Solar Inverter** integration is set up.
- The sensors you want to see are enabled. The official integration leaves most sensors disabled. The manager can enable them with one button (Settings tab, administrators only).
- Optional for KSEM: Modbus TCP enabled on the KSEM (port 502, unencrypted). The KSEM has its own IP address.

## Installation

**HACS:** HACS → Custom repositories → `https://github.com/Meine-smarte-Welt/kostal_manager` → category *Integration* → install → restart Home Assistant. HACS only shows pre-releases when "Show beta versions" is on.

**Manual:** copy the folder `custom_components/kostal_manager` to `config/custom_components/` and restart Home Assistant.

Then reload the browser (Ctrl+F5). The card resource is registered automatically (in Lovelace YAML mode you have to add it yourself: `/kostal_manager_files/kostal-manager-card.js`, type *JavaScript module*).

## Setup

1. Settings → Devices & services → Add integration → **Kostal Manager**.
2. If there are several Kostal entries, pick the right one.
3. Choose the PV strings and the battery input.
4. Optional: enter the address of your KSEM (leave empty if you have none). Port, unit ID and interval can be changed later in the options.
5. Add the card: edit dashboard → add card → **Kostal Manager**.
6. If the card says "No values yet", open the *Settings* tab and enable the disabled sensors.

Options (gear of the integration): change strings, then KSEM (address, port, unit ID, interval). Since 1.1.0 there is no dialog for experimental features any more; they are always active.

## The card

```yaml
type: custom:kostal-manager-card
title: Photovoltaics
default_tab: overview
stats_period: day
show_strings: true
```

More examples are in `examples/`. All keys:

| Key | Default | Meaning |
|---|---|---|
| `title` / `show_title` | `Kostal Manager` / `true` | Heading (empty = none) |
| `entry_id` | – | Only with several manager entries |
| `show_overview`, `show_strings`, `show_battery`, `show_stats`, `show_ksem`, `show_settings` | `true` | Show/hide categories (at least one stays visible) |
| `default_tab` | `overview` | Start tab |
| `stats_period` | `day` | `day`, `month`, `year`, `total` |
| `zoom` | `100` | 50 to 150 percent |
| `read_only` | `false` | Hides all controls |
| `show_experimental` | – | Removed in 1.1.0. A saved value is ignored; experimental features are always visible. |

The *KSEM* tab is always visible. Without a KSEM address it explains what to enter. The 7-day chart (experimental) is always shown at the bottom of the statistics. It reads the Home Assistant long-term statistics (recorder) and needs enabled energy counters of the Kostal integration.

## Colors

All colors can be set per card (editor section "Colors" or YAML). Allowed: hex, `rgb()`, `hsl()` and `var(--…)`. Invalid values are discarded.

| Key | Effect |
|---|---|
| `color_tab_active` | Active tab, primary buttons |
| `color_success`, `color_warning`, `color_error`, `color_info` | Status colors |
| `color_row_icon`, `color_live_banner` | Icons, banner |
| `color_solar`, `color_battery`, `color_grid`, `color_home` | Energy flow and statistics |
| `color_icon_<category>` | Icon color per tab (`overview`, `strings`, `battery`, `stats`, `ksem`, `settings`) |

## Services

The manager has no services of its own. Actions run through the card (administrators only).

## Events

No Home Assistant events are fired. The Settings tab keeps a log of actions since the card was loaded.

## Sensors

| Sensor | Unit | Note |
|---|---|---|
| Solar power (selected strings) | W | Sum of the selected PV strings |
| Solar production today / month / year / total | kWh | Sum of the yield counters of the selected strings |
| PV share of home consumption today / total | % | Consumption from solar divided by home consumption |
| Grid balance today (feed-in minus import) | kWh | |
| Battery efficiency (estimated) | % | experimental |
| `ksem_*`: grid power, frequency, per phase voltage, current, power, import and export counter (only with a KSEM address) | W, Hz, V, A, kWh | unverified |

If an input value is missing, the sensor is "unavailable" instead of 0. The value called "Energy Yield" in the official integration is **not** solar production; the manager therefore calculates it from the strings.

## Version display and update notice

The version is shown in the *Settings* tab (accordion "App version"), at the top of the card editor and in the options dialog. At startup and every 12 hours the manager asks GitHub for the latest version. A new version is highlighted in orange, as are different versions of card and integration (browser cache). If GitHub is unreachable it says "Check not possible"; the card keeps working.

## Settings

The *Settings* tab (gear) contains: app version, connection (found and disabled sensors, selected strings, button to enable them with two-click confirmation), plant settings, events, display (which categories this card shows; changed in the card editor) and "Feedback and requests" with the list of all experimental features and the "Meine smarte Welt" section.

## Security

- Write actions (enable sensors, change plant settings) are for administrators only. The backend only allows entities the manager itself assigned to the Kostal integration and checks value ranges.
- All texts in the card are escaped, color values go through an allowlist.
- The manager itself sends nothing to the internet except the version query to `api.github.com`. Feedback from the card only goes to `feedback.meinesmartewelt.de` after your click (see privacy).
- The KSEM is only read (Modbus function 0x03).

## Feedback and privacy

- Feedback goes to `https://feedback.meinesmartewelt.de/`. Something is sent **only after you click** "Send" or "Submit".
- The green check mark sends project, version, feature key and the Home Assistant version. The window shows exactly these details first.
- The red cross, "Give feedback" and "Request a feature" open the page in a window. **The popup only loads the page on feedback.meinesmartewelt.de after a click.** There you can add text and images.
- No names, entity IDs, addresses or logs are sent automatically.
- Whether you already gave feedback on a feature is stored by Home Assistant in your user data (`frontend/user_data`, key `kostal_manager_feedback`), for the current version only.
- Individual help is available via the ticket system: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).
- All features stay usable without subscribing, following or donating.

## Known limitations

- **Not tested on real hardware.** Tested against test data, a simulated Modbus server and Home Assistant test fixtures (HA 2026.2.3); the card in Chromium with sample data.
- The assignment of Kostal entities uses normalized names (e.g. `dc1_power`, `battery_soc`). Whether this hits every sensor on your installation and language is untested. If the manager does not find a sensor, it is not shown.
- The official integration reads settings only about every 5 minutes.
- Whether enabling disabled sensors reloads the Kostal integration by itself is untested. Otherwise reload it from its menu.
- The sidebar page (experimental) shows the same card as a full page. Since 1.1.0 it is always registered, visible to all users and appears after the integration restarts or reloads; changes stay reserved for administrators.
- KSEM: port 502 without TLS only, the unit ID is unclear (default 1), only documented registers are read.
- The feedback path (check mark, cross, marker) was only tested against a simulated feedback page and fake Home Assistant user data in the browser, not against the real feedback.meinesmartewelt.de.
- The translations (German, English, Dutch) were not checked by native speakers.
- The screenshots show test data.

## Troubleshooting

- **"No values yet":** sensors of the Kostal integration are disabled. *Settings* tab → "Enable disabled sensors", then wait a few seconds.
- **Unknown card:** clear the browser cache (Ctrl+F5); in YAML mode add the resource by hand.
- **KSEM asks for an address:** enter the KSEM address in the integration options (Modbus TCP must be enabled on the KSEM).
- **7-day chart empty:** it needs enabled energy counters of the Kostal integration and the Home Assistant long-term statistics.
- **KSEM "modbus_exception_…":** try another unit ID in the options.
- **Diagnostics:** Settings → Devices & services → Kostal Manager → download diagnostics (without addresses and entity IDs).

## Version history

| Version | Change |
|---|---|
| **1.1.0** | Experimental features always active and marked (switches `experimental_enabled`, `exp_*`, `show_experimental` removed); badge with green check mark and red cross at every place of use and in the header bar of the sidebar page, hidden after feedback; *Settings* tab with "Display" and "Feedback and requests" (list of all experimental features, "Meine smarte Welt"); subscribe and support note in setup, options and README. |
| **1.0.0b2** | New icon for integration (`brand/`), card and sidebar page. No functional change. |
| **1.0.0b1** | First release (pre-release): assignment of Kostal entities, string selection, card with overview, strings, battery, statistics, settings; KSEM via Modbus (not experimental, unverified), tab bar without scrollbar; experimental: 7-day bar chart, sidebar page, estimated battery efficiency. |

## File integrity

The `.py`, `.js` and `.yaml` files carry their SHA-256 checksum in line 1 (content from line 2). Check: `tail -n +2 file.py | sha256sum`. For JSON files (no comments possible) this table applies (SHA-256 of the complete file):

| Datei | SHA-256 |
|---|---|
| `hacs.json` | `d448c6dd7a98d8741a9fdcf500def761d4824c3b18c4a269246616f0c4f27a79` |
| `custom_components/kostal_manager/manifest.json` | `702535dc1bb4891ac6c1bd571b9476c73c778a0aeccaa9d492d513a72b8af451` |
| `custom_components/kostal_manager/strings.json` | `813e68edb65fb1121baded32f049f046aba87f9dbf494ec414694a2f3d78a312` |
| `custom_components/kostal_manager/icons.json` | `ec9720e4d2be322a2f1a8cd5485d2360bc97dce15ef0f896686b679507b9427e` |
| `custom_components/kostal_manager/translations/de.json` | `813e68edb65fb1121baded32f049f046aba87f9dbf494ec414694a2f3d78a312` |
| `custom_components/kostal_manager/translations/en.json` | `3e49e136e57208c64695033a78c59306c7346181a0bca4092f600e069ef1cfca` |
| `custom_components/kostal_manager/translations/nl.json` | `3e0a05507a9505bce7ddd7454edc1d80ffc2568fc89a838acf955471b04f5a55` |

## License

MIT, see [LICENSE](LICENSE).
