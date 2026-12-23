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

## New in 1.4.0

**Correction from the current hour (experimental).** The manager compares what was generated in the running hour with what the adjusted forecast expected so far. The card shows the difference, and today's graph gets an "Updated" line for the rest of the day.

- At most 80 % of the deviation is applied; half of that two hours ahead.
- In the first 15 minutes of an hour the previous hour still counts, with less weight.
- No correction if the forecast is too small, values are missing or curtailment is detected.
- *Forecast* and *Adjusted*, learning and the overview tile stay unchanged.
- Two new sensors: deviation of the current hour and today's updated forecast.

Whether this makes the forecast more accurate has not been measured yet.

## New in 1.3.1

- **Fixed:** In the *Electricity* chart the solar bar showed the total generation while battery charging was also drawn below. It now shows only solar power used directly in the house; the tooltip lists the generation.
- **Fixed:** Axis labels of the forecast chart were rounded wrongly (e.g. "1" instead of "1.25").
- **Fixed:** The energy flow line ran through the "Solar" label.
- **Improved:** Feed-in and battery charge have light legend dots, matching the bars.

## New in 1.3.0

- **Months and years (experimental):** The *Statistics* tab shows generation, consumption, grid import, feed-in and battery charge and discharge per month and per year.
- **Previous year:** If values from the previous year exist, they are shown next to it with the difference in percent. Only days with values in both years are compared, excluding today.
- The values come from Home Assistant long-term statistics and reach back as far as they were recorded there.

## New in 1.2.0

- **Solar forecast (experimental):** new *Forecast* tab. If **Solcast** ([ha-solcast-solar](https://github.com/BJReplay/ha-solcast-solar)) or **Forecast.Solar** ([Home Assistant](https://www.home-assistant.io/integrations/forecast_solar)) is set up, the card graphs the forecast for today and tomorrow in half-hour steps, with a 10–90 % range (Solcast only), the adjusted forecast, power generated so far and a "now" line. Hover or tap for the values per half hour.
- **Strings individually and in total:** for plants facing two directions you assign each PV string to its roof (Settings › Forecast or the options). The tab then shows "Total" and every string on its own.
- **Daily comparison and learning (experimental):** at the end of the day the manager compares the morning forecast with the actual generation (per string and in total). It learns a correction factor for your location and applies it to the next day's forecast, plus separate factors for clear, changeable and overcast days and for morning, midday and afternoon. Accuracy (raw vs adjusted deviation, back-tested over the last 14 days) is in "Accuracy and learning". The manager changes **nothing** in Solcast or Forecast.Solar.
- **Selectable source:** Settings › Forecast: Automatic (Solcast first), Solcast, Forecast.Solar or Off.
- **New sensors** (only with a forecast): forecast today/tomorrow (raw and adjusted), correction factor and accuracy, per string the adjusted forecast and factor.
- **Forecast tile (experimental):** in the overview at a glance: daily forecast, generated so far and rest of the day, plus the adjusted value for tomorrow.
- **Battery hint (experimental):** if the adjusted yield for tomorrow falls below a threshold (default 50 % of the average of the last up to 7 days, adjustable in Settings › Forecast), the card suggests a higher minimum charge. **Nothing is changed automatically.** For your own automations there are the sensors "Forecast tomorrow (rating)" (low/normal/high), "Forecast tomorrow (ratio)" in % and "Forecast rest of today".
- **Curtailment detection (experimental):** time slots where generation sticks to an upper limit while the forecast keeps rising (export limit, full battery) are not used for learning and are shaded in the graph. This is an approximation (see "Forecast in detail").
- **Weather classes:** instead of "sunny/cloudy" there are now clear, changeable and overcast days, each with its own factor.
- **"Total (kWh)" toggle** in the forecast graph: power or cumulative energy.
- **Statistics tab (experimental):** forecast vs generation as a weekly view (7 days), "Electricity" chart (energy per hour like the Energy dashboard, with daily consumption) and "Power profile" (solar, home, grid, battery over the day, 5-minute means). Days can be paged back, legend chips hide series. Both charts read Home Assistant's long-term statistics via the enabled Kostal sensors.
- **Fixed:** the page jumped to the top when the card refreshed. The *Settings* tab could be missing on narrow cards after opening *Statistics*.
- **Improved:** open cards reconnect by themselves when the integration reloads.

## Forecast in detail

- **No requests of its own.** The manager reads what Solcast or Forecast.Solar have already loaded (Solcast: action `solcast_solar.query_forecast_data`; Forecast.Solar: the energy interface). Your API quota is untouched.
- **Grid:** 48 half hours per day in local time. Forecast.Solar without an API key only delivers hourly values; they are spread over half hours.
- **Morning forecast:** it is refreshed until the first productive half hour, then frozen. Only that state is later compared with generation. A day first seen after sunrise (e.g. after a restart) does not count for learning.
- **Generation:** from the per-string daily counter (`energy_pv<n>_day`), otherwise integrated DC power. Nothing is recorded before 03:00; days with a clock change do not count.
- **Learning:** energy-weighted, older days count less (0.94 per day). The factor is limited to 0.4–1.6 and ramps to full effect over 10 valid days. Outliers are only dropped from 7 days on and for very large deviations. First learned values appear after two days at the earliest.
- **Total:** if all selected PV strings are assigned to a roof, the total is the sum of the strings; otherwise it is the source's total. With Forecast.Solar, strings can only be shown separately if each roof is its own Forecast.Solar entry (the integration merges several planes into one entry and only delivers the total).
- **Solcast dampening:** Solcast can dampen itself (manual or automatic). The manager then learns on the dampened values. "Use undampened Solcast values" reads the raw values.
- **Curtailment:** a slot is detected when generation sticks to its daily maximum (±5 %) for at least 3 slots, the forecast is more than 12 % above it and the gap keeps growing ("battery full" helps). This is an approximation, tested only on simulated curves. A uniformly too-high forecast (clouds) is deliberately not treated as curtailment. Detected slots are marked in the graph and not used for learning.
- **Weather classes:** without a cloud-cover sensor, days are classified by the ratio of the forecast to the clearest recent days (clear ≥ 70 %, overcast < 35 %, otherwise changeable).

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
- Optional for the forecast: **Solcast** (ha-solcast-solar, checked against the source code of version 4.7.0) or the Home Assistant **Forecast.Solar** integration. If it is installed after the manager, reload the integration once so the forecast sensors are created.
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
| `color_forecast`, `color_forecast_adj`, `color_forecast_live` | Raw forecast, adjusted forecast, updated forecast |
| `color_icon_<category>` | Icon color per tab (`overview`, `strings`, `battery`, `stats`, `forecast`, `ksem`, `settings`) |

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
| Solar forecast today / tomorrow, raw and adjusted; correction factor; accuracy (14 days), raw and adjusted | kWh, %, – | experimental, only with a forecast source; per selected string also adjusted forecast and factor |
| Deviation of the current hour; today's updated solar forecast | kWh | experimental, only with a forecast source |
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
| **1.4.0** | New (experimental): forecast correction from the deviation of the current hour, with graph line and two sensors. |
| **1.3.1** | Fixed: electricity chart showed battery charging twice; axis labels and energy flow line. |
| **1.3.0** | New (experimental): monthly and yearly values compared with the previous year in the *Statistics* tab. |
| **1.2.0** | New (experimental): *Forecast* tab with Solcast and Forecast.Solar as a graph, per string and in total; daily comparison and learned adjustment for the next day; accuracy; source selectable in Settings; forecast sensors. Fixed: page jumped to the top; *Settings* tab could be missing. Improved: cards reconnect after the integration reloads. |
| **1.1.0** | Experimental features always active and marked (switches `experimental_enabled`, `exp_*`, `show_experimental` removed); badge with green check mark and red cross at every place of use and in the header bar of the sidebar page, hidden after feedback; *Settings* tab with "Display" and "Feedback and requests" (list of all experimental features, "Meine smarte Welt"); subscribe and support note in setup, options and README. |
| **1.0.0b2** | New icon for integration (`brand/`), card and sidebar page. No functional change. |
| **1.0.0b1** | First release (pre-release): assignment of Kostal entities, string selection, card with overview, strings, battery, statistics, settings; KSEM via Modbus (not experimental, unverified), tab bar without scrollbar; experimental: 7-day bar chart, sidebar page, estimated battery efficiency. |

## File integrity

The `.py`, `.js` and `.yaml` files carry their SHA-256 checksum in line 1 (content from line 2). Check: `tail -n +2 file.py | sha256sum`. For JSON files (no comments possible) this table applies (SHA-256 of the complete file):

| Datei | SHA-256 |
|---|---|
| `hacs.json` | `d448c6dd7a98d8741a9fdcf500def761d4824c3b18c4a269246616f0c4f27a79` |
| `custom_components/kostal_manager/manifest.json` | `23c643c4d636a3407032d3bcac81f855c1f303672acd3d10b6b8d24d07ffc8ab` |
| `custom_components/kostal_manager/strings.json` | `e71cf68f238f97b2fda366e1fc326ce54d3c797a4a829fd8cfe1d808b6aedcae` |
| `custom_components/kostal_manager/icons.json` | `ec9720e4d2be322a2f1a8cd5485d2360bc97dce15ef0f896686b679507b9427e` |
| `custom_components/kostal_manager/translations/de.json` | `e71cf68f238f97b2fda366e1fc326ce54d3c797a4a829fd8cfe1d808b6aedcae` |
| `custom_components/kostal_manager/translations/en.json` | `bac63b7c0fa435fd55c143dce5c204b61eefbf1aac7cdf276ca8cd83fef01453` |
| `custom_components/kostal_manager/translations/nl.json` | `574135413f50638ec8a14e553fc60093cfc016babdb4b0db2286867a6b007022` |

## License

MIT, see [LICENSE](LICENSE).
