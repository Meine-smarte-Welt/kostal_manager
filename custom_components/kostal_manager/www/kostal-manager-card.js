// SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 2dcd29abd3c13b732c733e50397288a2b14b6b4f062645de649da1ee67c79548
/* Kostal Manager Card – Meine smarte Welt */
const CARD_VERSION = "1.4.0";
/* Symbol wird wie die Karte aus dem Ordner /kostal_manager_files/ ausgeliefert (const.py: URL_BASE) */
const ICON_URL = "/kostal_manager_files/kostal-manager-icon.png";
const CARD_TAG = "kostal-manager-card";
const EDITOR_TAG = "kostal-manager-card-editor";
const WS = "kostal_manager";
const RELEASES_URL = "https://github.com/Meine-smarte-Welt/kostal_manager/releases";
const PROJEKT = "kostal_manager";

/* ---------- Registry: Kategorien (an einer Stelle) ---------- */
const TAB_ORDER = ["overview", "strings", "battery", "stats", "forecast", "ksem", "settings"];
const TAB_META = {
  overview: { icon: "mdi:solar-power-variant", label: "tab_overview" },
  strings: { icon: "mdi:solar-panel-large", label: "tab_strings" },
  battery: { icon: "mdi:battery-70", label: "tab_battery" },
  stats: { icon: "mdi:chart-donut", label: "tab_stats" },
  forecast: { icon: "mdi:chart-areaspline", label: "tab_forecast" },
  ksem: { icon: "mdi:meter-electric", label: "tab_ksem" },
  settings: { icon: "mdi:cog", label: "tab_settings" },
};
/* Experimentelle Funktionen – schlüsselgleich zu const.py (EXPERIMENTAL_FEATURES) und EXPERIMENTELL.md.
   Alle sind immer aktiv (Regelwerk 0.5) und stehen vollständig in der Kategorie „Einstellungen“ (0.10). */
const EXPERIMENTAL = [
  { key: "efficiency", since: "1.0.0b1", icon: "mdi:percent-circle",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "Batteriewirkungsgrad (geschätzt, auch als Sensor)", en: "Battery efficiency (estimated, also as a sensor)", nl: "Batterijrendement (geschat, ook als sensor)" } },
  { key: "history7", since: "1.0.0b1", icon: "mdi:chart-bar",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "7-Tage-Balkendiagramm", en: "7-day bar chart", nl: "Staafdiagram van 7 dagen" } },
  { key: "panel", since: "1.0.0b1", icon: "mdi:view-dashboard",
    gruppe: { de: "Darstellung", en: "Display", nl: "Weergave" },
    label: { de: "Eigene Seite „Kostal Manager“ in der Seitenleiste", en: "Own “Kostal Manager” page in the sidebar", nl: "Eigen pagina „Kostal Manager” in de zijbalk" } },
  { key: "forecast", since: "1.2.0", icon: "mdi:chart-areaspline",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Solarprognose (Solcast oder Forecast.Solar) als Graph, je String und in Summe", en: "Solar forecast (Solcast or Forecast.Solar) as a graph, per string and in total", nl: "Zonnevoorspelling (Solcast of Forecast.Solar) als grafiek, per string en totaal" } },
  { key: "forecast_learning", since: "1.2.0", icon: "mdi:school-outline",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Tagesabgleich und gelernte Anpassung der Prognose für den nächsten Tag", en: "Daily comparison and learned adjustment of the forecast for the next day", nl: "Dagelijkse vergelijking en geleerde aanpassing van de voorspelling voor de volgende dag" } },
  { key: "forecast_tile", since: "1.2.0", icon: "mdi:solar-power",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Prognose-Kachel in der Übersicht (heute, Rest des Tages, morgen)", en: "Forecast tile in the overview (today, rest of the day, tomorrow)", nl: "Voorspellingstegel in het overzicht (vandaag, rest van de dag, morgen)" } },
  { key: "forecast_advice", since: "1.2.0", icon: "mdi:battery-alert-variant-outline",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Hinweis zur Batterie bei wenig Ertrag morgen, Bewertungs-Sensoren für Automationen", en: "Battery hint when little yield is expected tomorrow, rating sensors for automations", nl: "Batterijtip bij weinig opbrengst morgen, beoordelingssensoren voor automatiseringen" } },
  { key: "forecast_curtailment", since: "1.2.0", icon: "mdi:speedometer-slow",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Erkennung von Abregelung (abgeregelte Zeitfenster zählen nicht beim Lernen)", en: "Curtailment detection (curtailed time slots are not used for learning)", nl: "Herkenning van afregeling (afgeregelde tijdvakken tellen niet mee bij het leren)" } },
  { key: "forecast_intraday", since: "1.4.0", icon: "mdi:clock-fast",
    gruppe: { de: "Prognose", en: "Forecast", nl: "Voorspelling" },
    label: { de: "Nachführung der Prognose aus der Abweichung der aktuellen Stunde", en: "Forecast correction from the deviation of the current hour", nl: "Bijsturen van de voorspelling met de afwijking van het huidige uur" } },
  { key: "forecast_week", since: "1.2.0", icon: "mdi:calendar-week",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "Prognose gegen Erzeugung als Wochenansicht", en: "Forecast vs generation as a weekly view", nl: "Voorspelling tegenover opbrengst als weekoverzicht" } },
  { key: "power_profile", since: "1.2.0", icon: "mdi:chart-line",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "Leistungsprofil des Tages (Solar, Haus, Netz, Batterie)", en: "Power profile of the day (solar, home, grid, battery)", nl: "Vermogensprofiel van de dag (zon, huis, net, batterij)" } },
  { key: "energy_chart", since: "1.2.0", icon: "mdi:chart-bar-stacked",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "Stromdiagramm je Stunde wie im Energie-Dashboard", en: "Hourly electricity chart like the Energy dashboard", nl: "Stroomdiagram per uur zoals in het Energie-dashboard" } },
  { key: "year_compare", since: "1.3.0", icon: "mdi:calendar-month",
    gruppe: { de: "Statistik", en: "Statistics", nl: "Statistiek" },
    label: { de: "Monats- und Jahreswerte mit Vorjahresvergleich", en: "Monthly and yearly values compared with the previous year", nl: "Maand- en jaarwaarden vergeleken met het vorige jaar" } },
];
const CATEGORY_ICON_COLOR_KEYS = Object.fromEntries(TAB_ORDER.map((k) => [k, `color_icon_${k}`]));

/* ---------- Farben ---------- */
const COLOR_CONFIG_KEYS = {
  tab_active: { cssVar: "--plm-color-tab-active", fallback: "var(--primary-color, #03a9f4)" },
  success: { cssVar: "--plm-color-success", fallback: "var(--success-color, #43a047)" },
  warning: { cssVar: "--plm-color-warning", fallback: "var(--warning-color, #ff9800)" },
  error: { cssVar: "--plm-color-error", fallback: "var(--error-color, #db4437)" },
  info: { cssVar: "--plm-color-info", fallback: "var(--info-color, #039be5)" },
  row_icon: { cssVar: "--plm-color-row-icon", fallback: "var(--secondary-text-color, #727272)" },
  live_banner: { cssVar: "--plm-color-live-banner", fallback: "var(--state-icon-active-color, #03a9f4)" },
  solar: { cssVar: "--plm-color-solar", fallback: "#f5a623" },
  battery: { cssVar: "--plm-color-battery", fallback: "#43a047" },
  grid: { cssVar: "--plm-color-grid", fallback: "#7e57c2" },
  home: { cssVar: "--plm-color-home", fallback: "#039be5" },
  forecast: { cssVar: "--plm-color-forecast", fallback: "#8d99a6" },
  forecast_adj: { cssVar: "--plm-color-forecast-adj", fallback: "#00acc1" },
  forecast_live: { cssVar: "--plm-color-forecast-live", fallback: "#8e24aa" },
};
/* ---------- Monats- und Jahreswerte: reine Rechenfunktionen ---------- */
const YC_METRICS = ["solar", "home", "grid_in", "grid_out", "bat_chg", "bat_dis"];
const ycPad = (n) => String(n).padStart(2, "0");
const ycKey = (d) => `${d.getFullYear()}-${ycPad(d.getMonth() + 1)}-${ycPad(d.getDate())}`;
/* Tageswerte je Messwert. Ein Tag zählt nur, wenn alle Zähler des Werts an diesem Tag etwas liefern. */
function ycBuild(res, src) {
  const out = {};
  for (const [metric, ids] of Object.entries(src)) {
    const maps = ids.map((id) => {
      const m = new Map();
      for (const r of (res && res[id]) || []) {
        if (typeof r.change === "number" && Number.isFinite(r.change)) m.set(ycKey(new Date(r.start)), Math.max(0, r.change));
      }
      return m;
    });
    const days = new Map();
    for (const [k, v] of maps[0] || []) {
      if (maps.every((m) => m.has(k))) days.set(k, maps.length > 1 ? maps.reduce((a, m) => a + m.get(k), 0) : v);
    }
    out[metric] = days;
  }
  return out;
}
function ycYears(days) { return [...new Set([...days.keys()].map((k) => Number(k.slice(0, 4))))].sort((a, b) => a - b); }
/* Zeitraum: ganzes Jahr (month = null) oder ein Monat (1 bis 12).
   sum/prev: alle vorhandenen Tage; cur/old: nur Tage, die in beiden Jahren vorliegen (ohne heute). */
function ycPeriod(days, year, month, today) {
  const head = month ? `${year}-${ycPad(month)}-` : `${year}-`;
  const prevHead = month ? `${year - 1}-${ycPad(month)}-` : `${year - 1}-`;
  const todayKey = ycKey(today);
  const r = { sum: 0, n: 0, prev: 0, prevN: 0, cur: 0, old: 0, matched: 0, expected: 0, complete: false };
  for (const [k, v] of days) {
    if (k.startsWith(prevHead)) { r.prev += v; r.prevN++; }
    if (!k.startsWith(head)) continue;
    r.sum += v; r.n++;
    const before = `${year - 1}${k.slice(4)}`;
    if (k !== todayKey && days.has(before)) { r.cur += v; r.old += days.get(before); r.matched++; }
  }
  const from = new Date(year, month ? month - 1 : 0, 1, 12), to = new Date(year, month || 12, 0, 12);
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 12);
  const end = to < yesterday ? to : yesterday;
  r.expected = end < from ? 0 : Math.round((end - from) / 86400000) + 1;
  let have = 0;
  for (const k of days.keys()) if (k.startsWith(head) && k !== todayKey) have++;
  r.complete = have >= r.expected;
  r.running = to >= new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  r.delta = r.matched && r.old > 0 ? ((r.cur - r.old) / r.old) * 100 : null;
  return r;
}

const SAFE_COLOR_RE = /^[a-zA-Z0-9#(),.%\-\s]+$/;
function sanitizeColor(v) {
  const t = String(v || "").trim();
  return t && SAFE_COLOR_RE.test(t) ? t : "";
}

/* ---------- Sprachen ---------- */
const I18N = {
  de: {
    yc_title: "Monate und Jahre", yc_months: "Monate", yc_years: "Jahre", yc_solar: "Erzeugung", yc_home: "Verbrauch", yc_grid_in: "Netzbezug", yc_grid_out: "Einspeisung", yc_bat_chg: "Batterie geladen", yc_bat_dis: "Batterie entladen", yc_month: "Monat", yc_year: "Jahr", yc_total: "Summe {y}", yc_delta: "Δ Vorjahr", yc_same: "Gleiche Tage {y} / {p}", yc_hint: "Δ vergleicht nur Tage, die in beiden Jahren Werte haben, ohne den heutigen Tag. * = unvollständig oder noch nicht zu Ende.", yc_noprev: "Für {p} liegen noch keine Werte vor. Der Vergleich erscheint, sobald es Vorjahreswerte gibt.", yc_days: "{n} Tage verglichen", yc_since: "Werte ab {d}", yc_none: "Dafür fehlen Energiezähler. Aktiviere die Kostal-Sensoren (Einstellungen).", yc_empty: "Noch keine Werte in der Langzeitstatistik.", yc_loading: "Lade Statistik …", yc_error: "Die Statistik konnte nicht geladen werden.", yc_prev: "Früheres Jahr", yc_next: "Späteres Jahr",
    tab_overview: "Übersicht", tab_strings: "Strings", tab_battery: "Batterie", tab_stats: "Statistik",
    tab_ksem: "KSEM", tab_settings: "Einstellungen",
    h7_title: "Letzte 7 Tage", h7_none: "Für das Diagramm fehlen Energiezähler. Aktiviere die Kostal-Sensoren (Einstellungen).", h7_empty: "Noch keine Verlaufsdaten für diesen Wert.", h7_loading: "Lade Verlauf …", h7_error: "Verlauf konnte nicht geladen werden.",
    h7_solar: "Solar", h7_home: "Verbrauch", h7_grid_in: "Netzbezug", h7_grid_out: "Einspeisung", h7_ksem_in: "KSEM Bezug", h7_ksem_out: "KSEM Einspeisung", h7_sum: "Summe", h7_avg: "Ø pro Tag",
    loading: "Lade Daten …", err_not_found: "Kostal Manager ist nicht eingerichtet.", err_conn: "Keine Verbindung zum Backend.",
    no_data: "Noch keine Werte. Die Sensoren der Kostal-Integration sind meist deaktiviert.",
    enable_sensors: "Deaktivierte Sensoren aktivieren", enable_confirm: "Wirklich aktivieren?", enabled_n: "{n} Sensoren aktiviert. Die Werte erscheinen nach dem nächsten Abruf.",
    solar: "Solar", grid: "Netz", home: "Haus", battery: "Batterie", grid_import: "Bezug", grid_export: "Einspeisung",
    charging: "Laden", discharging: "Entladen", idle: "Bereit", soc: "Ladestand", cycles: "Ladezyklen",
    ac_power: "AC-Leistung", inverter_state: "Zustand Wechselrichter", em_state: "Energiemanager", errors: "Aktive Fehler",
    home_from: "Hausverbrauch aus", from_pv: "Solar", from_battery: "Batterie", from_grid: "Netz",
    autarky: "Autarkie", own_rate: "Eigenverbrauch", pv_share: "PV-Anteil",
    power: "Leistung", voltage: "Spannung", current: "Strom",
    string_n: "String {n}", string_battery: "Batterie-Eingang", string_not_selected: "nicht gewählt", string_sum: "Summe gewählter Strings",
    string_battery_hint: "Dieser Eingang gehört zur Batterie und zählt nicht als PV-String.",
    strings_change: "Strings wählst Du in Home Assistant unter Einstellungen → Geräte & Dienste → Kostal Manager → Konfigurieren.",
    no_value: "kein Wert", info: "Informationen", energy: "Energie", role: "Rolle", role_pv: "PV-String", selected: "In Summen enthalten", yes: "Ja", no: "Nein",
    p_day: "Heute", p_month: "Monat", p_year: "Jahr", p_total: "Gesamt",
    st_source: "Woher kommt der Strom?", st_ratios: "Kennzahlen", st_energy: "Energiebilanz", st_strings: "Erzeugung je String", st_battery: "Batterie-Energie",
    st_solar: "Solarproduktion", st_feedin: "Einspeisung", st_import: "Netzbezug", st_balance: "Netzbilanz", st_consumption: "Hausverbrauch",
    st_chg_pv: "Geladen aus Solar", st_chg_grid: "Geladen aus Netz", st_discharge: "Entladen",
    st_efficiency: "Wirkungsgrad (geschätzt)", st_efficiency_hint: "Entladen geteilt durch Geladen seit Beginn. Näherungswert.",
    bat_power: "Batterieleistung",
    ksem_title: "KSEM Zähler", ksem_need_host: "Trage in den Optionen der Integration die Adresse des KSEM ein und aktiviere Modbus TCP am Gerät.",
    ksem_error: "Verbindung zum KSEM fehlgeschlagen", ksem_power: "Netzleistung", ksem_freq: "Netzfrequenz", ksem_phase: "Phase {n}",
    ksem_import: "Zähler Bezug", ksem_export: "Zähler Einspeisung", ksem_wait: "Warte auf erste Messung …",
    app_version: "App-Version", integration: "Integration", card: "Karte", latest: "Neueste Version", checked: "Zuletzt geprüft",
    check_now: "Jetzt prüfen", view_release: "Release ansehen", up_to_date: "Aktuell", update_available: "Neue Version verfügbar",
    update_hint: "Aktualisiere über HACS und starte Home Assistant neu. Danach Browser neu laden (Strg+F5).",
    mismatch_hint: "Karte und Integration haben unterschiedliche Versionen. Browser-Cache leeren (Strg+F5).",
    check_failed: "Prüfung nicht möglich", never: "noch nie",
    connection: "Verbindung", found: "Gefundene Kostal-Sensoren", disabled_n: "davon deaktiviert",
    plant_settings: "Anlageneinstellungen", plant_hint: "Diese Werte liefert die Kostal-Integration nur etwa alle 5 Minuten.",
    battery_min_soc: "Minimaler Ladestand", battery_min_home_consumption: "Min. Hausverbrauch für Entladung", battery_strategy: "Automatische Batteriestrategie",
    save: "Speichern", saved: "Gespeichert", failed: "Fehlgeschlagen", settings_none: "Keine Anlageneinstellungen verfügbar.",
    display: "Darstellung", display_hint: "Ändern: Dashboard bearbeiten → Karte bearbeiten (Kategorien, Darstellung). Gilt nur für diese Karte.", shown: "angezeigt", hidden: "ausgeblendet", zoom: "Zoom", stats_period: "Standardzeitraum Statistik", start_tab: "Starttab", feedback: "Rückmeldung und Wunsch",
    events: "Ereignisse", events_none: "Keine Ereignisse seit dem Laden.", close: "Schließen", read_only: "Nur Lesen",
    admin_only: "Nur Administratoren können das ändern.",
    tab_forecast: "Prognose",
    fc_live: "Nachgeführt", fc_live_rest: "noch {kwh} erwartet", fc_t_live: "Heute nachgeführt", fc_t_diff: "Differenz {from}–{to}", fc_diff_sub: "{act} erzeugt, {exp} erwartet", fc_live_none: "Keine Nachführung: für die aktuelle Stunde fehlen Werte oder die Prognose ist zu klein.",
    fc_title: "Solarprognose", fc_today: "Heute", fc_tomorrow: "Morgen", fc_sum: "Summe", fc_string: "String {n}",
    fc_raw: "Prognose", fc_adj: "Angepasst", fc_act: "Erzeugt", fc_band: "Spanne 10–90 %", fc_now: "Jetzt",
    fc_t_raw: "Prognose roh", fc_t_adj: "Angepasst (gelernt)", fc_t_act: "Bisher erzeugt", fc_t_rest: "Rest erwartet", fc_t_peak: "Spitze",
    fc_loading: "Prognose wird geladen …", fc_err: "Die Prognose konnte nicht geladen werden.", fc_off: "Die Prognose ist ausgeschaltet (Einstellungen › Prognose).",
    fc_nosrc: "Keine Prognose-Quelle gefunden. Installiere Solcast oder Forecast.Solar und lade danach die Integration neu.",
    fc_srcerr: "Die Quelle liefert gerade keine Werte", fc_old: "Die Prognose braucht die Integration 1.2.0 oder neuer.", fc_none: "Für diese Auswahl liegt noch keine Prognose vor.",
    fc_source: "Quelle", fc_updated: "Stand", fc_acc: "Genauigkeit und Lernen", fc_factor: "Korrekturfaktor", fc_days: "Gültige Lerntage",
    fc_sunny: "Faktor klare Tage", fc_mixed: "Faktor wechselhafte Tage", fc_cloudy: "Faktor bedeckte Tage", fc_shape: "Tagesverlauf", fc_part_morning: "Morgen", fc_part_midday: "Mittag", fc_part_afternoon: "Nachmittag",
    fc_wape_raw: "Abweichung roh", fc_wape_adj: "Abweichung angepasst (Rückrechnung)", fc_bias: "Tendenz roh", fc_hist: "Letzte Tage",
    fc_h_fc: "Prognose", fc_h_adj: "Angepasst", fc_h_act: "Erzeugt",
    fc_learn_none: "Noch nichts gelernt. Das Lernen beginnt, sobald ein Tag mit Prognose vom Morgen und vollständiger Aufzeichnung abgeschlossen ist. Die volle Wirkung folgt nach {n} gültigen Tagen.",
    fc_reset: "Lernen zurücksetzen", fc_reset_ask: "Wirklich alles Gelernte löschen? Zum Bestätigen nochmal klicken.",
    fc_limit_hint: "Hinweis: Regelt die Anlage ab (Einspeisegrenze, volle Batterie), liegt die Erzeugung unter der Prognose. Das senkt den Faktor.",
    fc_settings: "Prognose", fc_src_auto: "Automatisch", fc_src_solcast: "Solcast", fc_src_forecast_solar: "Forecast.Solar", fc_src_off: "Aus",
    fc_undamp: "Ungedämpfte Solcast-Werte verwenden", fc_undamp_hint: "Nur sinnvoll, wenn Solcast selbst dämpft (Auto-Dämpfung). Sonst lernt Kostal Manager auf Basis der gedämpften Werte.",
    fc_map: "Zuordnung der Strings", fc_unmapped: "Nicht zugeordnet", fc_save: "Speichern", fc_refresh_now: "Jetzt aktualisieren", fc_map_hint: "Ordne jedem String sein Dach zu, damit Strings einzeln und in Summe betrachtet werden. Die Zuordnung gilt nur für die Prognose.",
    fc_not_avail: "nicht gefunden",
    fc_tile_title: "Solarprognose", fc_tile_today: "Heute", fc_tile_tomorrow: "Morgen", fc_tile_done: "erzeugt", fc_tile_rest: "noch erwartet", fc_tile_more: "Details",
    fc_adv_low: "Morgen wird wenig Ertrag erwartet: {kwh} kWh, nur {ratio} % des Durchschnitts der letzten Tage ({base} kWh). Erwäge, den Mindestladestand der Batterie heute höher zu stellen.",
    fc_adv_high: "Morgen wird viel Ertrag erwartet: {kwh} kWh, {ratio} % des Durchschnitts der letzten Tage.", fc_adv_goto: "Mindestladestand ansehen",
    fc_lowratio: "Schwelle „wenig Ertrag morgen“ (% der letzten Tage)", fc_lowratio_hint: "Liegt die angepasste Prognose für morgen darunter, erscheint der Hinweis zur Batterie und der Sensor „Prognose morgen (Bewertung)“ steht auf „wenig“. Es wird nichts automatisch verstellt.",
    fc_pow: "Leistung", fc_cumul: "Summe (kWh)", fc_lim: "Abgeregelt (nicht gewertet)", fc_lim_info: "Abregelung erkannt", fc_lim_days: "{n} Tage mit nicht gewerteten Fenstern", fc_lim_none: "keine erkannt",
    fc_week_title: "Prognose gegen Erzeugung (7 Tage)", fc_week_dev: "Abweichung", fc_week_none: "Noch keine abgeschlossenen Tage.",
    ch_energy: "Strom", ch_power: "Leistungsprofil", ch_today: "Heute", ch_prev: "Vorheriger Tag", ch_next: "Nächster Tag", ch_total: "Verbrauch", ch_pv_total: "Solar erzeugt",
    ch_loading: "Verlauf wird geladen …", ch_error: "Der Verlauf konnte nicht geladen werden.", ch_none: "Für dieses Diagramm fehlen Sensoren mit Langzeitstatistik. Aktiviere die Kostal-Sensoren (Einstellungen).", ch_empty: "Für diesen Tag liegen keine Werte vor.",
    ch_grid_in: "Netzbezug", ch_grid_out: "Einspeisung", ch_bat_chg: "Batterie laden", ch_bat_dis: "Batterie entladen", ch_home: "Haus", ch_grid: "Netz", ch_battery: "Batterie",
    ch_power_hint: "Mittelwert je 5 Minuten. Netz: positiv = Bezug, negativ = Einspeisung. Batterie: positiv = Entladen, negativ = Laden.",
  },
  en: {
    yc_title: "Months and years", yc_months: "Months", yc_years: "Years", yc_solar: "Generation", yc_home: "Consumption", yc_grid_in: "Grid import", yc_grid_out: "Feed-in", yc_bat_chg: "Battery charged", yc_bat_dis: "Battery discharged", yc_month: "Month", yc_year: "Year", yc_total: "Total {y}", yc_delta: "Δ prev. year", yc_same: "Same days {y} / {p}", yc_hint: "Δ only compares days that have values in both years, excluding today. * = incomplete or still running.", yc_noprev: "There are no values for {p} yet. The comparison appears once previous-year values exist.", yc_days: "{n} days compared", yc_since: "Values from {d}", yc_none: "Energy counters are missing. Enable the Kostal sensors (Settings).", yc_empty: "No values in long-term statistics yet.", yc_loading: "Loading statistics …", yc_error: "The statistics could not be loaded.", yc_prev: "Earlier year", yc_next: "Later year",
    tab_overview: "Overview", tab_strings: "Strings", tab_battery: "Battery", tab_stats: "Statistics",
    tab_ksem: "KSEM", tab_settings: "Settings",
    h7_title: "Last 7 days", h7_none: "The chart needs energy counters. Enable the Kostal sensors (Settings).", h7_empty: "No history yet for this value.", h7_loading: "Loading history …", h7_error: "History could not be loaded.",
    h7_solar: "Solar", h7_home: "Consumption", h7_grid_in: "Grid import", h7_grid_out: "Feed-in", h7_ksem_in: "KSEM import", h7_ksem_out: "KSEM feed-in", h7_sum: "Total", h7_avg: "Avg. per day",
    loading: "Loading data …", err_not_found: "Kostal Manager is not set up.", err_conn: "No connection to the backend.",
    no_data: "No values yet. The sensors of the Kostal integration are usually disabled.",
    enable_sensors: "Enable disabled sensors", enable_confirm: "Really enable?", enabled_n: "{n} sensors enabled. Values appear after the next poll.",
    solar: "Solar", grid: "Grid", home: "Home", battery: "Battery", grid_import: "Import", grid_export: "Feed-in",
    charging: "Charging", discharging: "Discharging", idle: "Idle", soc: "State of charge", cycles: "Charge cycles",
    ac_power: "AC power", inverter_state: "Inverter state", em_state: "Energy manager", errors: "Active errors",
    home_from: "Home consumption from", from_pv: "Solar", from_battery: "Battery", from_grid: "Grid",
    autarky: "Autarky", own_rate: "Self-consumption", pv_share: "PV share",
    power: "Power", voltage: "Voltage", current: "Current",
    string_n: "String {n}", string_battery: "Battery input", string_not_selected: "not selected", string_sum: "Sum of selected strings",
    string_battery_hint: "This input belongs to the battery and does not count as a PV string.",
    strings_change: "Choose strings in Home Assistant under Settings → Devices & services → Kostal Manager → Configure.",
    no_value: "no value", info: "Information", energy: "Energy", role: "Role", role_pv: "PV string", selected: "Included in sums", yes: "Yes", no: "No",
    p_day: "Today", p_month: "Month", p_year: "Year", p_total: "Total",
    st_source: "Where does the power come from?", st_ratios: "Key figures", st_energy: "Energy balance", st_strings: "Production per string", st_battery: "Battery energy",
    st_solar: "Solar production", st_feedin: "Feed-in", st_import: "Grid import", st_balance: "Grid balance", st_consumption: "Home consumption",
    st_chg_pv: "Charged from solar", st_chg_grid: "Charged from grid", st_discharge: "Discharged",
    st_efficiency: "Efficiency (estimated)", st_efficiency_hint: "Discharged divided by charged since the start. Approximation.",
    bat_power: "Battery power",
    ksem_title: "KSEM meter", ksem_need_host: "Enter the KSEM address in the integration options and enable Modbus TCP on the device.",
    ksem_error: "Connection to the KSEM failed", ksem_power: "Grid power", ksem_freq: "Grid frequency", ksem_phase: "Phase {n}",
    ksem_import: "Import counter", ksem_export: "Export counter", ksem_wait: "Waiting for first reading …",
    app_version: "App version", integration: "Integration", card: "Card", latest: "Latest version", checked: "Last checked",
    check_now: "Check now", view_release: "View release", up_to_date: "Up to date", update_available: "New version available",
    update_hint: "Update via HACS and restart Home Assistant. Then reload the browser (Ctrl+F5).",
    mismatch_hint: "Card and integration have different versions. Clear the browser cache (Ctrl+F5).",
    check_failed: "Check not possible", never: "never",
    connection: "Connection", found: "Kostal sensors found", disabled_n: "of them disabled",
    plant_settings: "Plant settings", plant_hint: "The Kostal integration only updates these values about every 5 minutes.",
    battery_min_soc: "Minimum state of charge", battery_min_home_consumption: "Min. home consumption for discharge", battery_strategy: "Automatic battery strategy",
    save: "Save", saved: "Saved", failed: "Failed", settings_none: "No plant settings available.",
    display: "Display", display_hint: "Change: edit dashboard → edit card (categories, display). Applies to this card only.", shown: "shown", hidden: "hidden", zoom: "Zoom", stats_period: "Default statistics period", start_tab: "Start tab", feedback: "Feedback and requests",
    events: "Events", events_none: "No events since loading.", close: "Close", read_only: "Read only",
    admin_only: "Only administrators can change this.",
    tab_forecast: "Forecast",
    fc_live: "Updated", fc_live_rest: "{kwh} still expected", fc_t_live: "Today, updated", fc_t_diff: "Difference {from}–{to}", fc_diff_sub: "{act} generated, {exp} expected", fc_live_none: "No update: values for the current hour are missing or the forecast is too small.",
    fc_title: "Solar forecast", fc_today: "Today", fc_tomorrow: "Tomorrow", fc_sum: "Total", fc_string: "String {n}",
    fc_raw: "Forecast", fc_adj: "Adjusted", fc_act: "Generated", fc_band: "Range 10–90 %", fc_now: "Now",
    fc_t_raw: "Raw forecast", fc_t_adj: "Adjusted (learned)", fc_t_act: "Generated so far", fc_t_rest: "Remaining", fc_t_peak: "Peak",
    fc_loading: "Loading forecast …", fc_err: "The forecast could not be loaded.", fc_off: "The forecast is switched off (Settings › Forecast).",
    fc_nosrc: "No forecast source found. Install Solcast or Forecast.Solar, then reload the integration.",
    fc_srcerr: "The source is not delivering values right now", fc_old: "The forecast needs integration 1.2.0 or newer.", fc_none: "There is no forecast for this selection yet.",
    fc_source: "Source", fc_updated: "Updated", fc_acc: "Accuracy and learning", fc_factor: "Correction factor", fc_days: "Valid learning days",
    fc_sunny: "Factor clear days", fc_mixed: "Factor changeable days", fc_cloudy: "Factor overcast days", fc_shape: "Day profile", fc_part_morning: "Morning", fc_part_midday: "Midday", fc_part_afternoon: "Afternoon",
    fc_wape_raw: "Deviation raw", fc_wape_adj: "Deviation adjusted (back-test)", fc_bias: "Raw tendency", fc_hist: "Last days",
    fc_h_fc: "Forecast", fc_h_adj: "Adjusted", fc_h_act: "Generated",
    fc_learn_none: "Nothing learned yet. Learning starts once a day with a morning forecast and complete recording has finished. Full effect after {n} valid days.",
    fc_reset: "Reset learning", fc_reset_ask: "Really delete everything learned? Click again to confirm.",
    fc_limit_hint: "Note: if the plant is curtailed (export limit, full battery), generation stays below the forecast. This lowers the factor.",
    fc_settings: "Forecast", fc_src_auto: "Automatic", fc_src_solcast: "Solcast", fc_src_forecast_solar: "Forecast.Solar", fc_src_off: "Off",
    fc_undamp: "Use undampened Solcast values", fc_undamp_hint: "Only useful if Solcast dampens itself (auto-dampening). Otherwise Kostal Manager learns from the dampened values.",
    fc_map: "String assignment", fc_unmapped: "Not assigned", fc_save: "Save", fc_refresh_now: "Refresh now", fc_map_hint: "Assign each string to its roof so strings can be viewed individually and in total. The assignment only affects the forecast.",
    fc_not_avail: "not found",
    fc_tile_title: "Solar forecast", fc_tile_today: "Today", fc_tile_tomorrow: "Tomorrow", fc_tile_done: "generated", fc_tile_rest: "still expected", fc_tile_more: "Details",
    fc_adv_low: "Little yield is expected tomorrow: {kwh} kWh, only {ratio} % of the average of the last days ({base} kWh). Consider raising the battery's minimum charge today.",
    fc_adv_high: "A lot of yield is expected tomorrow: {kwh} kWh, {ratio} % of the average of the last days.", fc_adv_goto: "Show minimum charge",
    fc_lowratio: "Threshold \u201clittle yield tomorrow\u201d (% of recent days)", fc_lowratio_hint: "If the adjusted forecast for tomorrow is below this, the battery hint appears and the sensor \u201cForecast tomorrow (rating)\u201d reads \u201clow\u201d. Nothing is changed automatically.",
    fc_pow: "Power", fc_cumul: "Total (kWh)", fc_lim: "Curtailed (not used)", fc_lim_info: "Curtailment detected", fc_lim_days: "{n} days with excluded slots", fc_lim_none: "none detected",
    fc_week_title: "Forecast vs generation (7 days)", fc_week_dev: "Deviation", fc_week_none: "No completed days yet.",
    ch_energy: "Electricity", ch_power: "Power profile", ch_today: "Today", ch_prev: "Previous day", ch_next: "Next day", ch_total: "Consumption", ch_pv_total: "Solar generated",
    ch_loading: "Loading history …", ch_error: "The history could not be loaded.", ch_none: "This chart needs sensors with long-term statistics. Enable the Kostal sensors (Settings).", ch_empty: "No values for this day.",
    ch_grid_in: "Grid import", ch_grid_out: "Feed-in", ch_bat_chg: "Battery charge", ch_bat_dis: "Battery discharge", ch_home: "Home", ch_grid: "Grid", ch_battery: "Battery",
    ch_power_hint: "Mean per 5 minutes. Grid: positive = import, negative = feed-in. Battery: positive = discharging, negative = charging.",
  },
  nl: {
    yc_title: "Maanden en jaren", yc_months: "Maanden", yc_years: "Jaren", yc_solar: "Opwek", yc_home: "Verbruik", yc_grid_in: "Netafname", yc_grid_out: "Teruglevering", yc_bat_chg: "Batterij geladen", yc_bat_dis: "Batterij ontladen", yc_month: "Maand", yc_year: "Jaar", yc_total: "Totaal {y}", yc_delta: "Δ vorig jaar", yc_same: "Zelfde dagen {y} / {p}", yc_hint: "Δ vergelijkt alleen dagen met waarden in beide jaren, zonder vandaag. * = onvolledig of nog niet afgelopen.", yc_noprev: "Voor {p} zijn er nog geen waarden. De vergelijking verschijnt zodra er waarden van het vorige jaar zijn.", yc_days: "{n} dagen vergeleken", yc_since: "Waarden vanaf {d}", yc_none: "Er ontbreken energietellers. Schakel de Kostal-sensoren in (Instellingen).", yc_empty: "Nog geen waarden in de langetermijnstatistiek.", yc_loading: "Statistiek laden …", yc_error: "De statistiek kon niet worden geladen.", yc_prev: "Eerder jaar", yc_next: "Later jaar",
    tab_overview: "Overzicht", tab_strings: "Strings", tab_battery: "Batterij", tab_stats: "Statistiek",
    tab_ksem: "KSEM", tab_settings: "Instellingen",
    h7_title: "Laatste 7 dagen", h7_none: "Voor het diagram ontbreken energietellers. Schakel de Kostal-sensoren in (Instellingen).", h7_empty: "Nog geen verloop voor deze waarde.", h7_loading: "Verloop laden …", h7_error: "Verloop kon niet worden geladen.",
    h7_solar: "Zon", h7_home: "Verbruik", h7_grid_in: "Netafname", h7_grid_out: "Teruglevering", h7_ksem_in: "KSEM afname", h7_ksem_out: "KSEM teruglevering", h7_sum: "Totaal", h7_avg: "Gem. per dag",
    loading: "Gegevens laden …", err_not_found: "Kostal Manager is niet ingesteld.", err_conn: "Geen verbinding met de backend.",
    no_data: "Nog geen waarden. De sensoren van de Kostal-integratie zijn meestal uitgeschakeld.",
    enable_sensors: "Uitgeschakelde sensoren inschakelen", enable_confirm: "Echt inschakelen?", enabled_n: "{n} sensoren ingeschakeld. Waarden verschijnen na de volgende poll.",
    solar: "Zon", grid: "Net", home: "Huis", battery: "Batterij", grid_import: "Afname", grid_export: "Teruglevering",
    charging: "Laden", discharging: "Ontladen", idle: "Gereed", soc: "Laadtoestand", cycles: "Laadcycli",
    ac_power: "AC-vermogen", inverter_state: "Status omvormer", em_state: "Energiemanager", errors: "Actieve fouten",
    home_from: "Huisverbruik uit", from_pv: "Zon", from_battery: "Batterij", from_grid: "Net",
    autarky: "Autarkie", own_rate: "Eigenverbruik", pv_share: "PV-aandeel",
    power: "Vermogen", voltage: "Spanning", current: "Stroom",
    string_n: "String {n}", string_battery: "Batterij-ingang", string_not_selected: "niet gekozen", string_sum: "Som gekozen strings",
    string_battery_hint: "Deze ingang hoort bij de batterij en telt niet als PV-string.",
    strings_change: "Kies strings in Home Assistant onder Instellingen → Apparaten & services → Kostal Manager → Configureren.",
    no_value: "geen waarde", info: "Informatie", energy: "Energie", role: "Rol", role_pv: "PV-string", selected: "Opgenomen in sommen", yes: "Ja", no: "Nee",
    p_day: "Vandaag", p_month: "Maand", p_year: "Jaar", p_total: "Totaal",
    st_source: "Waar komt de stroom vandaan?", st_ratios: "Kengetallen", st_energy: "Energiebalans", st_strings: "Opwek per string", st_battery: "Batterij-energie",
    st_solar: "Zonneproductie", st_feedin: "Teruglevering", st_import: "Netafname", st_balance: "Netsaldo", st_consumption: "Huisverbruik",
    st_chg_pv: "Geladen uit zon", st_chg_grid: "Geladen uit net", st_discharge: "Ontladen",
    st_efficiency: "Rendement (geschat)", st_efficiency_hint: "Ontladen gedeeld door geladen sinds het begin. Benadering.",
    bat_power: "Batterijvermogen",
    ksem_title: "KSEM-meter", ksem_need_host: "Voer in de opties van de integratie het KSEM-adres in en schakel Modbus TCP op het apparaat in.",
    ksem_error: "Verbinding met de KSEM mislukt", ksem_power: "Netvermogen", ksem_freq: "Netfrequentie", ksem_phase: "Fase {n}",
    ksem_import: "Teller afname", ksem_export: "Teller teruglevering", ksem_wait: "Wachten op eerste meting …",
    app_version: "App-versie", integration: "Integratie", card: "Kaart", latest: "Nieuwste versie", checked: "Laatst gecontroleerd",
    check_now: "Nu controleren", view_release: "Release bekijken", up_to_date: "Actueel", update_available: "Nieuwe versie beschikbaar",
    update_hint: "Werk bij via HACS en herstart Home Assistant. Laad daarna de browser opnieuw (Ctrl+F5).",
    mismatch_hint: "Kaart en integratie hebben verschillende versies. Wis de browsercache (Ctrl+F5).",
    check_failed: "Controle niet mogelijk", never: "nooit",
    connection: "Verbinding", found: "Gevonden Kostal-sensoren", disabled_n: "waarvan uitgeschakeld",
    plant_settings: "Installatie-instellingen", plant_hint: "De Kostal-integratie ververst deze waarden slechts ongeveer elke 5 minuten.",
    battery_min_soc: "Minimale laadtoestand", battery_min_home_consumption: "Min. huisverbruik voor ontladen", battery_strategy: "Automatische batterijstrategie",
    save: "Opslaan", saved: "Opgeslagen", failed: "Mislukt", settings_none: "Geen installatie-instellingen beschikbaar.",
    display: "Weergave", display_hint: "Wijzigen: dashboard bewerken → kaart bewerken (categorieën, weergave). Geldt alleen voor deze kaart.", shown: "getoond", hidden: "verborgen", zoom: "Zoom", stats_period: "Standaardperiode statistiek", start_tab: "Starttabblad", feedback: "Feedback en wensen",
    events: "Gebeurtenissen", events_none: "Geen gebeurtenissen sinds laden.", close: "Sluiten", read_only: "Alleen lezen",
    admin_only: "Alleen beheerders kunnen dit wijzigen.",
    tab_forecast: "Voorspelling",
    fc_live: "Bijgestuurd", fc_live_rest: "nog {kwh} verwacht", fc_t_live: "Vandaag bijgestuurd", fc_t_diff: "Verschil {from}–{to}", fc_diff_sub: "{act} opgewekt, {exp} verwacht", fc_live_none: "Niet bijgestuurd: waarden voor het huidige uur ontbreken of de voorspelling is te klein.",
    fc_title: "Zonnevoorspelling", fc_today: "Vandaag", fc_tomorrow: "Morgen", fc_sum: "Totaal", fc_string: "String {n}",
    fc_raw: "Voorspelling", fc_adj: "Aangepast", fc_act: "Opgewekt", fc_band: "Bereik 10–90 %", fc_now: "Nu",
    fc_t_raw: "Voorspelling ruw", fc_t_adj: "Aangepast (geleerd)", fc_t_act: "Tot nu opgewekt", fc_t_rest: "Nog verwacht", fc_t_peak: "Piek",
    fc_loading: "Voorspelling wordt geladen …", fc_err: "De voorspelling kon niet worden geladen.", fc_off: "De voorspelling staat uit (Instellingen › Voorspelling).",
    fc_nosrc: "Geen voorspellingsbron gevonden. Installeer Solcast of Forecast.Solar en laad daarna de integratie opnieuw.",
    fc_srcerr: "De bron levert nu geen waarden", fc_old: "De voorspelling vereist integratie 1.2.0 of nieuwer.", fc_none: "Voor deze keuze is er nog geen voorspelling.",
    fc_source: "Bron", fc_updated: "Bijgewerkt", fc_acc: "Nauwkeurigheid en leren", fc_factor: "Correctiefactor", fc_days: "Geldige leerdagen",
    fc_sunny: "Factor heldere dagen", fc_mixed: "Factor wisselvallige dagen", fc_cloudy: "Factor bedekte dagen", fc_shape: "Dagverloop", fc_part_morning: "Ochtend", fc_part_midday: "Middag", fc_part_afternoon: "Namiddag",
    fc_wape_raw: "Afwijking ruw", fc_wape_adj: "Afwijking aangepast (terugrekening)", fc_bias: "Tendens ruw", fc_hist: "Laatste dagen",
    fc_h_fc: "Voorspelling", fc_h_adj: "Aangepast", fc_h_act: "Opgewekt",
    fc_learn_none: "Nog niets geleerd. Leren begint zodra een dag met ochtendvoorspelling en volledige registratie is afgesloten. Volledig effect na {n} geldige dagen.",
    fc_reset: "Leren resetten", fc_reset_ask: "Echt alles wat is geleerd wissen? Klik nogmaals om te bevestigen.",
    fc_limit_hint: "Let op: wordt de installatie afgeregeld (terugleverlimiet, volle batterij), dan blijft de opbrengst onder de voorspelling. Dat verlaagt de factor.",
    fc_settings: "Voorspelling", fc_src_auto: "Automatisch", fc_src_solcast: "Solcast", fc_src_forecast_solar: "Forecast.Solar", fc_src_off: "Uit",
    fc_undamp: "Ongedempte Solcast-waarden gebruiken", fc_undamp_hint: "Alleen zinvol als Solcast zelf dempt (auto-demping). Anders leert Kostal Manager van de gedempte waarden.",
    fc_map: "Toewijzing van strings", fc_unmapped: "Niet toegewezen", fc_save: "Opslaan", fc_refresh_now: "Nu vernieuwen", fc_map_hint: "Wijs elke string aan zijn dak toe, zodat strings apart en samen worden bekeken. De toewijzing geldt alleen voor de voorspelling.",
    fc_not_avail: "niet gevonden",
    fc_tile_title: "Zonnevoorspelling", fc_tile_today: "Vandaag", fc_tile_tomorrow: "Morgen", fc_tile_done: "opgewekt", fc_tile_rest: "nog verwacht", fc_tile_more: "Details",
    fc_adv_low: "Morgen wordt weinig opbrengst verwacht: {kwh} kWh, slechts {ratio} % van het gemiddelde van de laatste dagen ({base} kWh). Overweeg het minimale laadniveau van de batterij vandaag te verhogen.",
    fc_adv_high: "Morgen wordt veel opbrengst verwacht: {kwh} kWh, {ratio} % van het gemiddelde van de laatste dagen.", fc_adv_goto: "Minimaal laadniveau bekijken",
    fc_lowratio: "Drempel \u201cweinig opbrengst morgen\u201d (% van recente dagen)", fc_lowratio_hint: "Ligt de aangepaste voorspelling voor morgen hieronder, dan verschijnt de batterijtip en staat de sensor \u201cVoorspelling morgen (beoordeling)\u201d op \u201claag\u201d. Er wordt niets automatisch aangepast.",
    fc_pow: "Vermogen", fc_cumul: "Totaal (kWh)", fc_lim: "Afgeregeld (niet gebruikt)", fc_lim_info: "Afregeling herkend", fc_lim_days: "{n} dagen met uitgesloten tijdvakken", fc_lim_none: "niet herkend",
    fc_week_title: "Voorspelling tegenover opbrengst (7 dagen)", fc_week_dev: "Afwijking", fc_week_none: "Nog geen afgesloten dagen.",
    ch_energy: "Stroom", ch_power: "Vermogensprofiel", ch_today: "Vandaag", ch_prev: "Vorige dag", ch_next: "Volgende dag", ch_total: "Verbruik", ch_pv_total: "Zon opgewekt",
    ch_loading: "Verloop wordt geladen …", ch_error: "Het verloop kon niet worden geladen.", ch_none: "Voor dit diagram ontbreken sensoren met langetermijnstatistieken. Schakel de Kostal-sensoren in (Instellingen).", ch_empty: "Geen waarden voor deze dag.",
    ch_grid_in: "Afname", ch_grid_out: "Teruglevering", ch_bat_chg: "Batterij laden", ch_bat_dis: "Batterij ontladen", ch_home: "Huis", ch_grid: "Net", ch_battery: "Batterij",
    ch_power_hint: "Gemiddelde per 5 minuten. Net: positief = afname, negatief = teruglevering. Batterij: positief = ontladen, negatief = laden.",
  },
};

/* Sprach-Tag nie blind kürzen (Schriftvarianten wie sr-Latn bleiben erhalten) */
function normLang(tag) {
  const t = String(tag || "en").replace("_", "-");
  if (/^[a-z]{2,3}-(Latn|Cyrl|Hans|Hant)$/i.test(t)) {
    const [l, s] = t.split("-");
    return `${l.toLowerCase()}-${s[0].toUpperCase()}${s.slice(1).toLowerCase()}`;
  }
  return t.split("-")[0].toLowerCase();
}
function tr(lang, key, vars) {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function num(o) {
  return o && o.ok !== false && typeof o.v === "number" && Number.isFinite(o.v) ? o.v : null;
}

/* ---------- Rückmeldung und „Meine smarte Welt“ ----------
   Aus 14_Vorlage-Rueckmeldung-Karte.md (4.6.0) übernommen. Ergänzt bzw. angepasst sind nur:
   - niederländische Texte und Sprachwahl de/nl/en (Design-Master Abschnitt 9),
   - YouTube-Link mit Abo-Bestätigung und „Unterstützen“ (Linktree) im Bereich „Meine smarte Welt“ (Regelwerk 0.13),
   - Rückmelde-Haken onSent/onClosed und Vermerk „Rückmeldung gegeben“ in der Liste (Regelwerk 0.11),
   - kein „export“, weil der Code in der Karte steht.
   mswMarke({art: 'experimentell'|'neu', projekt, version, funktion, hass}) liefert das Badge. Beim Darüberfahren
   (am Handy beim Antippen, mit der Tastatur beim Fokus) werden daraus grüner Haken und rotes Kreuz.
   mswEinstellungen({projekt, version, hass, funktionen}) liefert „Rückmeldung“, „Wunsch“, die Liste aller experimentellen
   Funktionen und den Bereich „Meine smarte Welt“. Kreuz, Rückmeldung und Wunsch öffnen feedback.meinesmartewelt.de in
   einem Fenster. Die Seite wird erst nach einem Klick geladen, gesendet wird erst mit „Absenden“. */
const MSW_ZIEL = 'https://feedback.meinesmartewelt.de/';
const MSW_TICKETS = 'https://meinesmartewelt.de/meine-tickets';
const MSW_UNTERSTUETZEN = 'https://meinesmartewelt.de/linktree';
// Symbole aus Home Assistant (Material Design Icons). Für TikTok gibt es dort keines, deshalb die Note.
const MSW_KANAELE = [
  ['YouTube', 'mdi:youtube', 'https://www.youtube.com/@meinesmartewelt?sub_confirmation=1'],
  ['Facebook', 'mdi:facebook', 'https://www.facebook.com/meinesmartewelt'],
  ['Instagram', 'mdi:instagram', 'https://www.instagram.com/meinesmartewelt'],
  ['TikTok', 'mdi:music-note', 'https://www.tiktok.com/@meinesmartewelt'],
  ['GitHub', 'mdi:github', 'https://github.com/meine-smarte-welt'],
  ['Blog', 'mdi:web', 'https://meinesmartewelt.de']];
const MSW_TEXTE = {
  de: {neu: 'Neu', experimentell: 'Experimentell', ok: 'Funktioniert bei mir', fehler: 'Fehler melden',
    okTitel: 'Funktion als getestet melden?', fehlerTitel: 'Fehler melden', wunschTitel: 'Dein Wunsch', meldungTitel: 'Deine Rückmeldung',
    gesendet: 'Das wird an meinesmartewelt.de gesendet:',
    senden: 'Senden', abbrechen: 'Abbrechen', schliessen: 'Schließen', danke: 'Danke, angekommen.',
    weg: 'Senden nicht möglich.', formular: 'Im Browser öffnen', rueck: 'Rückmeldung geben', wunsch: 'Wunsch vorschlagen',
    hilfe: 'Individuelle Hilfe: meine Tickets', folgen: 'Folgen unterstützt meine Arbeit.', unterstuetzen: 'Unterstützen',
    liste: 'Experimentelle Funktionen', bitte: 'Mit der Maus über „Experimentell“ fahren (am Handy antippen): ✓ funktioniert, ✕ Fehler.',
    keine: 'Aktuell gibt es keine experimentellen Funktionen.', gegeben: 'Rückmeldung gegeben'},
  en: {neu: 'New', experimentell: 'Experimental', ok: 'Works for me', fehler: 'Report a problem',
    okTitel: 'Report this feature as tested?', fehlerTitel: 'What happened?', wunschTitel: 'Your wish', meldungTitel: 'Your feedback',
    gesendet: 'This will be sent to meinesmartewelt.de:',
    senden: 'Send', abbrechen: 'Cancel', schliessen: 'Close', danke: 'Thank you, received.',
    weg: 'Could not send.', formular: 'Open in browser', rueck: 'Give feedback', wunsch: 'Request a feature',
    hilfe: 'Individual help: my tickets', folgen: 'Following supports my work.', unterstuetzen: 'Support',
    liste: 'Experimental features', bitte: 'Hover over “Experimental” (tap on a phone): ✓ works, ✕ problem.',
    keine: 'There are no experimental features at the moment.', gegeben: 'Feedback given'},
  nl: {neu: 'Nieuw', experimentell: 'Experimenteel', ok: 'Werkt bij mij', fehler: 'Probleem melden',
    okTitel: 'Functie als getest melden?', fehlerTitel: 'Probleem melden', wunschTitel: 'Jouw wens', meldungTitel: 'Jouw feedback',
    gesendet: 'Dit wordt naar meinesmartewelt.de gestuurd:',
    senden: 'Versturen', abbrechen: 'Annuleren', schliessen: 'Sluiten', danke: 'Bedankt, ontvangen.',
    weg: 'Versturen niet mogelijk.', formular: 'In browser openen', rueck: 'Feedback geven', wunsch: 'Wens voorstellen',
    hilfe: 'Persoonlijke hulp: mijn tickets', folgen: 'Volgen steunt mijn werk.', unterstuetzen: 'Steunen',
    liste: 'Experimentele functies', bitte: 'Beweeg over „Experimenteel” (tik op de telefoon): ✓ werkt, ✕ probleem.',
    keine: 'Er zijn op dit moment geen experimentele functies.', gegeben: 'Feedback gegeven'}};
const mswSprache = hass => ['de', 'nl'].find(l => String(hass?.language || '').startsWith(l)) || 'en';
const mswText = hass => MSW_TEXTE[mswSprache(hass)];

const MSW_STIL = `
.msw-marke{display:inline-flex;position:relative;align-items:center;justify-content:center;min-width:96px;min-height:24px;white-space:nowrap}
.msw-badge{font-size:11px;font-weight:700;border-radius:99px;padding:1px 8px;background:#ed8c2a;color:#1a231c}
.msw-badge.neu{background:#3b6642;color:#fff}
.msw-knopf{width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:transparent;cursor:pointer;font-weight:700;line-height:1;padding:0}
.msw-knopf.ja{color:var(--success-color,#2e7d32);left:calc(50% - 28px)}.msw-knopf.nein{color:var(--error-color,#c62828);left:calc(50% + 4px)}
.msw-marke>.msw-badge{cursor:pointer}
.msw-marke>.msw-knopf{position:absolute;top:0;visibility:hidden}
.msw-marke.offen>.msw-knopf,.msw-marke:has(>:focus-visible)>.msw-knopf{visibility:visible}
.msw-marke.offen>.msw-badge,.msw-marke:has(>.msw-knopf:focus-visible)>.msw-badge{opacity:0}
@media (hover:hover) and (pointer:fine){.msw-marke:hover>.msw-knopf{visibility:visible}.msw-marke:hover>.msw-badge{opacity:0;pointer-events:none}}
.msw-liste{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-liste summary{cursor:pointer;font-weight:700}
.msw-liste h4{margin:12px 0 2px}
.msw-zeile{display:flex;align-items:center;gap:8px;padding:4px 0}
.msw-zeile>span:first-child{flex:1 1 0;min-width:0;overflow-wrap:anywhere}
.msw-zeile small{opacity:.6}
.msw-dialog{border:0;border-radius:12px;padding:20px;width:min(420px,92vw);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);white-space:normal;font-weight:400}
.msw-dialog::backdrop{background:rgba(0,0,0,.5)}
.msw-fenster{box-sizing:border-box;width:min(660px,96vw);max-width:96vw;padding:12px}
.msw-fenster iframe{display:block;width:100%;height:min(72vh,820px);border:1px solid var(--divider-color,#ccc);border-radius:8px;background:#fff}
.msw-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-weight:700}
.msw-welt{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-welt summary{cursor:pointer;font-weight:700}
.msw-welt p{margin:8px 0 0}
.msw-welt a{display:inline-flex;align-items:center;gap:6px}
.msw-welt ha-icon{--mdc-icon-size:20px}
.msw-dialog pre{white-space:pre-wrap;font-size:12px;opacity:.8}
.msw-reihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.msw-reihe>button,.msw-reihe>a{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:transparent;color:inherit;cursor:pointer;text-decoration:none}
.msw-reihe>button.haupt{background:#3b6642;border-color:#3b6642;color:#fff}`;

function mswEl(tag, attrs, ...kinder) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : el.setAttribute(k, v);
  el.append(...kinder.filter(x => x !== null && x !== undefined && x !== false));
  return el;
}

const mswUmgebung = hass => hass?.config?.version ? 'Home Assistant ' + hass.config.version : '';
const mswLink = (ziel, ...inhalt) => mswEl('a', {href: ziel, target: '_blank', rel: 'noopener noreferrer'}, ...inhalt);
const mswSymbol = name => mswEl('ha-icon', {icon: name, 'aria-hidden': 'true'});

function mswZeigen(huelle, dialog, info) {
  dialog.addEventListener('cancel', () => setTimeout(() => dialog.remove()));
  // 0.11: Die Karte zeichnet erst nach dem Schließen neu, damit ein offenes Fenster nicht verschwindet.
  dialog.addEventListener('close', () => info?.onClosed?.());
  // Klicks und Tasten bleiben im Fenster, damit Akkordeons darunter nicht umschalten.
  for (const name of ['click', 'keydown']) dialog.addEventListener(name, e => e.stopPropagation());
  huelle.append(dialog);
  dialog.showModal();
}

/* Adresse der Feedback-Seite mit vorausgefüllten Feldern. */
function mswAdresse(info, art) {
  const de = String(info.hass?.language || '').startsWith('de');
  return MSW_ZIEL + '?' + new URLSearchParams({popup: '1', lang: de ? 'de' : 'en', art, projekt: info.projekt,
    version: info.version || '', funktion: info.funktion || '', umgebung: mswUmgebung(info.hass), quelle: 'karte'});
}

/* Rotes Kreuz, Rückmeldung und Wunsch: die Seite selbst in einem Fenster. */
function mswFenster(huelle, info, art) {
  const t = mswText(info.hass), adresse = mswAdresse(info, art);
  const dialog = mswEl('dialog', {class: 'msw-dialog msw-fenster', 'aria-label': t[art + 'Titel']});
  const zu = () => { dialog.close(); dialog.remove(); };
  dialog.append(
    mswEl('div', {class: 'msw-kopf'}, mswEl('span', {}, t[art + 'Titel']),
      mswEl('div', {class: 'msw-reihe', style: 'margin:0'}, mswEl('button', {type: 'button', onclick: zu}, t.schliessen))),
    mswEl('iframe', {src: adresse, title: t[art + 'Titel'], referrerpolicy: 'no-referrer',
      sandbox: 'allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox'}),
    mswEl('div', {class: 'msw-reihe'}, mswLink(adresse, t.formular), mswLink(MSW_TICKETS, t.hilfe)));
  // 0.11 (wie FRITZ!Box Netzwerk 2.3.x): Erst das Absenden lädt den Rahmen ein zweites Mal.
  // Schließen ohne Absenden zählt nicht als Rückmeldung.
  let ladungen = 0;
  dialog.querySelector('iframe').addEventListener('load', () => {
    if (art === 'fehler' && ++ladungen === 2) info.onSent?.(info.funktion);
  });
  mswZeigen(huelle, dialog, info);
}

/* Grüner Haken: kurze Rückfrage, was gesendet wird. */
function mswBestaetigen(huelle, info) {
  const t = mswText(info.hass);
  const daten = {art: 'ok', projekt: info.projekt, version: info.version || '', funktion: info.funktion || '',
    umgebung: mswUmgebung(info.hass), quelle: 'karte'};
  const meldung = mswEl('p', {role: 'status'});
  const dialog = mswEl('dialog', {class: 'msw-dialog'});
  const zu = () => { dialog.close(); dialog.remove(); };
  const senden = mswEl('button', {type: 'button', class: 'haupt', onclick: async () => {
    senden.disabled = true;
    try {
      const r = await fetch(MSW_ZIEL, {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...daten, text: ''}), credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!r.ok) throw new Error(String(r.status));
      info.onSent?.(info.funktion);
      meldung.textContent = t.danke; senden.remove(); setTimeout(zu, 1500);
    } catch (e) {
      senden.disabled = false;
      meldung.replaceChildren(t.weg + ' ', mswLink(mswAdresse(info, 'ok'), t.formular));
    }
  }}, t.senden);
  const angaben = [daten.projekt, daten.version, daten.funktion, daten.umgebung].filter(Boolean).join('\n');
  dialog.append(mswEl('h3', {}, t.okTitel), mswEl('p', {}, t.gesendet), mswEl('pre', {}, angaben), meldung,
    mswEl('div', {class: 'msw-reihe'}, senden, mswEl('button', {type: 'button', onclick: zu}, t.abbrechen)));
  mswZeigen(huelle, dialog, info);
}

function mswKnopf(huelle, info, art, klasse, zeichen, titel) {
  return mswEl('button', {type: 'button', class: klasse, title: titel, 'aria-label': titel,
    onclick: e => { e.stopPropagation(); e.preventDefault(); (art === 'ok' ? mswBestaetigen : mswFenster)(huelle, info, art); }}, zeichen);
}

function mswMarke(info) {
  const t = mswText(info.hass), art = info.art === 'neu' ? 'neu' : 'experimentell';
  const huelle = mswEl('span', {class: 'msw-marke'}, mswEl('style', {}, MSW_STIL), mswEl('span', {class: 'msw-badge ' + art}, t[art]));
  huelle.append(mswKnopf(huelle, info, 'ok', 'msw-knopf ja', '✓', t.ok), mswKnopf(huelle, info, 'fehler', 'msw-knopf nein', '✕', t.fehler));
  mswAufklappen(huelle);
  return huelle;
}

/* Antippen und Tastatur: Aus dem Badge werden Haken und Kreuz. Gelauscht wird am ganzen Zeichen, weil manche
   Handys „hover“ melden und der Klick dann neben dem Badge landet. */
function mswAufklappen(huelle) {
  const badge = huelle.querySelector('.msw-badge');
  badge.setAttribute('role', 'button');
  badge.setAttribute('tabindex', '0');
  const auf = e => {
    if (e.target.closest('.msw-knopf, dialog')) return;
    e.preventDefault();
    e.stopPropagation();
    huelle.getRootNode().querySelectorAll('.msw-marke.offen').forEach(x => x.classList.remove('offen'));
    huelle.classList.add('offen');
  };
  huelle.addEventListener('click', auf);
  huelle.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') auf(e); });
  // Nur die Maus schließt beim Verlassen; nach dem Antippen bleiben Haken und Kreuz stehen.
  huelle.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') huelle.classList.remove('offen'); });
}

/* Alle experimentellen Funktionen, nach Gruppen, für den Einstellungsbereich. Aufgeklappt.
   0.11: Jede Zeile trägt data-msw-key; die Karte setzt dort den Vermerk „Rückmeldung gegeben“. */
function mswExperimentell(info) {
  const t = mswText(info.hass), sprache = mswSprache(info.hass);
  const wort = x => typeof x === 'string' ? x : x ? (x[sprache] || x.en || x.de) : '';
  const alle = info.funktionen || [];
  const bereich = mswEl('details', {class: 'msw-liste', open: ''},
    mswEl('summary', {}, t.liste + ' (' + alle.length + ')'), mswEl('p', {}, alle.length ? t.bitte : t.keine));
  const gruppen = new Map();
  for (const f of alle) gruppen.set(wort(f.gruppe), [...(gruppen.get(wort(f.gruppe)) || []), f]);
  for (const [name, liste] of gruppen) {
    if (name) bereich.append(mswEl('h4', {}, name));
    for (const f of liste) bereich.append(mswEl('div', {class: 'msw-zeile', 'data-msw-key': f.key},
      mswEl('span', {}, wort(f.label) || f.key, f.since ? mswEl('small', {}, ' ' + f.since) : null),
      mswMarke({...info, art: 'experimentell', funktion: f.key})));
  }
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

/* Bereich „Meine smarte Welt“ für den Einstellungsbereich. */
function mswKanal(info) {
  const t = mswText(info.hass);
  const bereich = mswEl('details', {class: 'msw-welt', open: ''}, mswEl('summary', {}, 'Meine smarte Welt'),
    mswEl('p', {}, t.folgen),
    mswEl('div', {class: 'msw-reihe'}, ...MSW_KANAELE.map(([name, symbol, ziel]) => mswLink(ziel, mswSymbol(symbol), name))),
    mswEl('div', {class: 'msw-reihe'}, mswLink(MSW_TICKETS, mswSymbol('mdi:lifebuoy'), t.hilfe),
      mswLink(MSW_UNTERSTUETZEN, mswSymbol('mdi:heart-outline'), t.unterstuetzen)));
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

function mswEinstellungen(info) {
  const t = mswText(info.hass);
  const huelle = mswEl('div', {class: 'msw-reihe'}, mswEl('style', {}, MSW_STIL));
  huelle.append(mswKnopf(huelle, info, 'meldung', '', t.rueck, t.rueck), mswKnopf(huelle, info, 'wunsch', '', t.wunsch, t.wunsch));
  if (info.funktionen) huelle.append(mswExperimentell(info));
  huelle.append(mswKanal(info));
  return huelle;
}

/* 0.11: Merker „Rückmeldung gegeben“ je Home-Assistant-Benutzer (frontend/user_data, auf allen Geräten),
   gültig nur für diese Version. Wird von Karte und Seitenleisten-Seite gemeinsam genutzt. */
const MSW_MERKER_KEY = "kostal_manager_feedback";
const MswMerker = {
  _keys: null,
  _laden: null,
  _hoerer: new Set(),
  laden(hass) {
    if (this._laden) return this._laden;
    if (!hass || typeof hass.callWS !== "function") return Promise.resolve(new Set());
    this._laden = this._lesen(hass).then((keys) => { this._keys = keys; this._melden(); return keys; });
    return this._laden;
  },
  _lesen(hass) {
    return hass.callWS({ type: "frontend/get_user_data", key: MSW_MERKER_KEY })
      .then((r) => {
        const v = r && r.value;
        return new Set(v && v.version === CARD_VERSION && Array.isArray(v.keys) ? v.keys : []);
      })
      .catch(() => new Set());
  },
  hat(key) { return !!(this._keys && this._keys.has(key)); },
  alle() { return new Set(this._keys || []); },
  setzen(hass, key) {
    if (!key) return;
    this._keys = this._keys || new Set();
    this._keys.add(key);
    this._melden();
    if (!hass || typeof hass.callWS !== "function") return;
    // Vor dem Schreiben neu lesen, damit Rückmeldungen von einem zweiten Gerät erhalten bleiben.
    this._lesen(hass)
      .then((gelesen) => {
        gelesen.forEach((k) => this._keys.add(k));
        return hass.callWS({ type: "frontend/set_user_data", key: MSW_MERKER_KEY, value: { version: CARD_VERSION, keys: [...this._keys] } });
      })
      .catch(() => { /* Merker ist Komfort; Fehler ändern nichts an der Rückmeldung selbst */ });
  },
  hoeren(fn) { this._hoerer.add(fn); return () => this._hoerer.delete(fn); },
  _melden() { this._hoerer.forEach((fn) => { try { fn(); } catch (e) { /* ignorieren */ } }); },
};

const DEFAULTS = {
  title: "Kostal Manager",
  show_title: true,
  default_tab: "overview",
  zoom: 100,
  read_only: false,
  stats_period: "day",
  ...Object.fromEntries(TAB_ORDER.map((k) => [`show_${k}`, true])),
};

const STYLE = `
:host { display:block; container-type:inline-size; container-name:plm; --plm-radius:8px; }
* { box-sizing:border-box; }
ha-card { padding:12px; overflow:hidden; }
.title { font-size:1.2em; font-weight:500; margin:0 0 8px; display:flex; align-items:center; gap:8px; }
.title img { width:1.6em; height:1.6em; flex:none; }
.zoomwrap { transform-origin:top left; }
.tabs { display:flex; gap:2px; border-bottom:1px solid var(--divider-color); margin-bottom:12px; overflow:hidden; }
.tab { flex:0 1 auto; display:flex; align-items:center; gap:6px; padding:8px 10px; cursor:pointer; border:0; background:none; color:var(--secondary-text-color); font:inherit; border-bottom:2px solid transparent; white-space:nowrap; position:relative; }
.tab ha-icon { --mdc-icon-size:20px; color:var(--plm-icon, var(--plm-color-row-icon, var(--secondary-text-color))); }
.tab.active { color:var(--primary-text-color); border-bottom-color:var(--plm-color-tab-active, var(--primary-color, #03a9f4)); }
.tab .badge { position:absolute; top:2px; right:0; min-width:14px; height:14px; border-radius:7px; font-size:10px; line-height:14px; text-align:center; color:#fff; background:var(--plm-color-warning, var(--warning-color,#ff9800)); padding:0 3px; }
@container plm (max-width: 480px) { .tab span.lbl { display:none; } .tab { flex:1 1 0; min-width:0; justify-content:center; padding:8px 4px; } }
.tabs.compact { overflow-x:auto; scrollbar-width:none; }
.tabs.compact::-webkit-scrollbar { display:none; }
.tabs.compact .tab span.lbl { display:none; }
.tabs.compact .tab { flex:1 1 0; min-width:0; justify-content:center; padding:8px 4px; }
.seg.wrap { display:flex; flex-wrap:wrap; }
.ycbars { display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:4px; height:140px; margin:4px 0 8px; }
.yccol { display:flex; flex-direction:column; min-width:0; }
.ycpair { flex:1; display:flex; align-items:flex-end; justify-content:center; gap:2px; }
.ycpair i { flex:1; max-width:12px; background:var(--c); border-radius:3px 3px 0 0; }
.ycpair i.old, .legend span.ycold::before { opacity:.4; }
.yctab { width:100%; border-collapse:collapse; font-size:.9em; margin:8px 0; }
.yctab th { font-weight:400; color:var(--secondary-text-color); text-align:right; padding:3px 2px; }
.yctab td { text-align:right; padding:4px 2px; border-top:1px dashed var(--divider-color); white-space:nowrap; }
.yctab th:first-child, .yctab td:first-child { text-align:left; }
.yctab td.ycwide { width:100%; padding:4px 8px; text-align:left; }
.yctab td.ycwide i { display:block; height:10px; background:var(--c); border-radius:5px; }
.ycd { font-weight:600; }
.ychint { font-size:.8em; color:var(--secondary-text-color); margin-top:8px; }
.h7 { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:6px; height:160px; margin-bottom:8px; }
.h7col { display:flex; flex-direction:column; min-width:0; }
.h7val { font-size:.75em; color:var(--secondary-text-color); height:1.3em; text-align:center; white-space:nowrap; }
.h7bar { position:relative; flex:1; }
.h7bar i { position:absolute; bottom:0; left:12%; right:12%; background:var(--c); opacity:.55; border-radius:6px 6px 0 0; min-height:2px; }
.h7col.today .h7bar i { opacity:1; }
.h7day { font-size:.75em; margin-top:4px; text-align:center; color:var(--secondary-text-color); }
.h7col.today .h7day { color:var(--primary-text-color); font-weight:500; }
@container plm (max-width: 360px) { .h7val { font-size:.65em; } }
.banner { padding:8px 10px; border-radius:var(--plm-radius); margin-bottom:10px; color:#fff; font-size:.9em; }
.banner.error { background:var(--plm-color-error, var(--error-color,#db4437)); }
.banner.warning { background:var(--plm-color-warning, var(--warning-color,#ff9800)); }
.banner.info { background:var(--plm-color-live-banner, var(--state-icon-active-color,#03a9f4)); }
.hint { color:var(--secondary-text-color); font-size:.9em; padding:6px 0; }
.section-title { font-weight:500; margin:14px 0 6px; display:flex; align-items:center; gap:8px; }
.section-title.small { font-size:.9em; margin:10px 0 4px; color:var(--secondary-text-color); }
.inp.wide { width:auto; max-width:60vw; min-width:120px; }
.fcwrap { position:relative; padding:8px 6px 8px 6px; }
.fcunit { position:absolute; left:8px; top:2px; }
.fcbox { position:relative; width:100%; overflow:hidden; touch-action:pan-y; }
.fcsvg { display:block; width:100%; height:auto; }
.fcsvg .gl { stroke:var(--divider-color); stroke-width:1; }
.fcsvg .ax { fill:var(--secondary-text-color); font-size:10px; }
.fcsvg .band { fill:var(--plm-color-forecast, #8d99a6); opacity:.22; }
.fcsvg .fcline { fill:none; stroke:var(--plm-color-forecast, #8d99a6); stroke-width:2; }
.fcsvg .adjline { fill:none; stroke:var(--plm-color-forecast-adj, #00acc1); stroke-width:2.2; stroke-dasharray:6 3; }
.fcsvg .liveline { fill:none; stroke:var(--plm-color-forecast-live, #8e24aa); stroke-width:2.6; }
.tile .fcsub { font-weight:400; }
.fcsvg .actarea { fill:var(--plm-color-solar, #f5a623); opacity:.28; }
.fcsvg .actline { fill:none; stroke:var(--plm-color-solar, #f5a623); stroke-width:2; }
.fcsvg .nowl { stroke:var(--primary-text-color); stroke-width:1; stroke-dasharray:2 3; opacity:.6; }
.fcsvg .hovl { stroke:var(--primary-text-color); stroke-width:1; opacity:.7; }
.fctip { position:absolute; top:4px; background:var(--card-background-color,#fff); color:var(--primary-text-color); border:1px solid var(--divider-color); border-radius:6px; padding:4px 8px; font-size:.8em; line-height:1.35; pointer-events:none; box-shadow:0 1px 4px rgba(0,0,0,.2); }
.fctip[hidden] { display:none; }
.fclegend span.bandkey::before { border-radius:2px; opacity:.35; background:var(--plm-color-forecast, #8d99a6); }
.fclegend span:nth-child(1) { --c:var(--plm-color-forecast, #8d99a6); }
.fclegend span:nth-child(2) { --c:var(--plm-color-forecast-adj, #00acc1); }
.fclegend span.livekey { --c:var(--plm-color-forecast-live, #8e24aa) !important; }
.fchist { display:grid; grid-template-columns:repeat(auto-fit,minmax(36px,1fr)); gap:6px; height:110px; margin-bottom:4px; }
.fchcol { display:flex; flex-direction:column; min-width:0; }
.fchbars { flex:1; display:flex; align-items:flex-end; gap:2px; }
.fchbars i { flex:1; background:var(--c); border-radius:2px 2px 0 0; min-height:2px; }
.fcaccin:empty { display:none; }
.fcsvg .limr { fill:var(--plm-color-warning, #ff9800); opacity:.16; }
.fclegend span.limkey::before { background:var(--plm-color-warning, #ff9800); opacity:.5; border-radius:2px; }
.fcsvg .gl.zero { stroke:var(--secondary-text-color); opacity:.6; }
.fcsvg .hlr { fill:var(--primary-text-color); opacity:.08; }
.fcbar { display:flex; flex-wrap:wrap; gap:0 12px; }
.fchist.wk { height:130px; }
.fctile h4 { margin-bottom:6px; }
.fctiles { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; }
.fct .k { color:var(--secondary-text-color); font-size:.85em; }
.fct .v { font-size:1.2em; font-weight:600; }
.fcadv { display:flex; align-items:center; gap:10px; justify-content:space-between; margin-bottom:10px; }
.chnav { display:flex; align-items:center; gap:8px; margin:4px 0; }
.chnav .grow { text-align:center; font-weight:500; }
.chlegend { margin-top:6px; }
.chk { border:1px solid var(--divider-color); background:none; color:var(--primary-text-color); border-radius:14px; padding:2px 10px; font:inherit; font-size:.85em; cursor:pointer; display:inline-flex; gap:6px; align-items:center; }
.chk::before { content:""; width:10px; height:10px; border-radius:50%; background:var(--c); opacity:var(--a, 1); }
.chk.off { opacity:.45; text-decoration:line-through; }
.msw-slot { display:inline-flex; align-items:center; }
.msw-slot:empty, .msw-slot[hidden] { display:none; }
.flow { position:relative; width:100%; max-width:480px; margin:0 auto 8px; aspect-ratio:5/2.7; }
.flow svg { position:absolute; inset:0; width:100%; height:100%; }
.flow .line { stroke:var(--divider-color); stroke-width:3; fill:none; vector-effect:non-scaling-stroke; }
.flow .live { stroke:var(--c, var(--primary-color)); stroke-width:3; fill:none; stroke-dasharray:6 8; vector-effect:non-scaling-stroke; animation:dash 1s linear infinite; }
@keyframes dash { to { stroke-dashoffset:-14; } }
@media (prefers-reduced-motion: reduce) { .flow .live { animation:none; } }
.node { position:absolute; transform:translate(-50%,-32px); display:flex; flex-direction:column; align-items:center; gap:2px; text-align:center; }
.node .circle { width:64px; height:64px; border-radius:50%; border:3px solid var(--c, var(--divider-color)); display:flex; flex-direction:column; align-items:center; justify-content:center; background:var(--card-background-color, #fff); }
.node ha-icon { --mdc-icon-size:22px; color:var(--c, var(--secondary-text-color)); }
.node .val { font-weight:600; font-size:.85em; line-height:1.1; }
.node .sub { font-size:.75em; color:var(--secondary-text-color); white-space:nowrap; background:var(--card-background-color, #fff); padding:0 6px; }
.tiles { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:8px; margin:8px 0; }
.tile { border:1px solid var(--divider-color); border-radius:var(--plm-radius); padding:8px 10px; }
.tile .k { color:var(--secondary-text-color); font-size:.8em; }
.tile .v { font-size:1.15em; font-weight:600; margin-top:2px; }
.bar { height:8px; background:var(--divider-color); border-radius:4px; overflow:hidden; margin-top:6px; }
.bar > i { display:block; height:100%; background:var(--c, var(--primary-color)); border-radius:4px; }
.stack { display:flex; height:14px; border-radius:7px; overflow:hidden; background:var(--divider-color); margin:6px 0; }
.stack > i { display:block; height:100%; background:var(--c); }
.legend { display:flex; flex-wrap:wrap; gap:4px 12px; font-size:.85em; }
.legend span::before { content:""; display:inline-block; width:10px; height:10px; border-radius:50%; background:var(--c); margin-right:5px; }
.row { display:flex; align-items:center; gap:10px; padding:10px 4px; border-bottom:1px solid var(--divider-color); cursor:pointer; }
.row.dim { opacity:.55; }
.row .ico { position:relative; width:36px; height:36px; display:flex; align-items:center; justify-content:center; color:var(--plm-icon, var(--plm-color-row-icon, var(--secondary-text-color))); }
.row .dot { position:absolute; right:0; bottom:2px; width:9px; height:9px; border-radius:50%; background:var(--c, var(--divider-color)); border:2px solid var(--card-background-color,#fff); }
.row .main { flex:1; min-width:0; }
.row .name { font-weight:500; display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
.row .sub { color:var(--secondary-text-color); font-size:.85em; }
.pill { border:1px solid var(--c, var(--divider-color)); color:var(--c, var(--primary-text-color)); border-radius:12px; padding:2px 9px; font-size:.85em; font-weight:600; white-space:nowrap; }
.seg { display:inline-flex; border:1px solid var(--divider-color); border-radius:var(--plm-radius); overflow:hidden; margin-bottom:8px; }
.seg button { border:0; background:none; padding:6px 12px; font:inherit; color:var(--secondary-text-color); cursor:pointer; }
.seg button.on { background:var(--plm-color-tab-active, var(--primary-color)); color:#fff; }
.card2 { border:1px solid var(--divider-color); border-radius:var(--plm-radius); padding:10px 12px; margin-bottom:10px; }
.card2 h4 { margin:0 0 8px; font-weight:500; display:flex; align-items:center; gap:8px; }
.donutwrap { display:flex; gap:14px; align-items:center; flex-wrap:wrap; }
.donut { width:120px; height:120px; flex:none; }
.donut text { fill:var(--primary-text-color); font-size:14px; font-weight:600; text-anchor:middle; }
.donut text.s { font-size:8px; font-weight:400; fill:var(--secondary-text-color); }
.gauges { display:grid; grid-template-columns:repeat(auto-fit,minmax(110px,1fr)); gap:8px; }
.gauge { text-align:center; }
.gauge svg { width:100%; max-width:110px; }
.gauge text { fill:var(--primary-text-color); font-size:15px; font-weight:600; text-anchor:middle; }
.gauge .lbl { font-size:.8em; color:var(--secondary-text-color); }
.hbar { display:grid; grid-template-columns:minmax(90px,30%) 1fr auto; align-items:center; gap:8px; margin:6px 0; font-size:.9em; }
.hbar .bar { margin:0; height:10px; }
.settings-accordion { border:1px solid var(--divider-color); border-radius:8px; margin-bottom:8px; }
.settings-accordion.update { border-color:var(--plm-color-warning, var(--warning-color,#ff9800)); }
.settings-accordion.danger { border-color:var(--plm-color-error, var(--error-color,#db4437)); }
.settings-accordion-summary { display:flex; align-items:center; gap:10px; padding:10px 12px; cursor:pointer; list-style:none; }
.settings-accordion-summary::-webkit-details-marker { display:none; }
.settings-accordion-summary::after { content:""; width:7px; height:7px; border-right:2px solid var(--secondary-text-color); border-bottom:2px solid var(--secondary-text-color); transform:rotate(45deg); transition:transform .15s; margin-left:4px; }
details[open] > .settings-accordion-summary::after { transform:rotate(-135deg); }
.grow { flex:1; }
.meta { color:var(--secondary-text-color); font-size:.85em; }
.settings-accordion-body { padding:4px 12px 12px; }
.settings-line { display:flex; justify-content:space-between; gap:12px; padding:5px 0; border-bottom:1px dashed var(--divider-color); }
.settings-line:last-child { border-bottom:0; }
.settings-line .l { color:var(--secondary-text-color); }
.settings-line .r { font-weight:600; text-align:right; }
.btn { border:1px solid var(--divider-color); background:none; color:var(--primary-text-color); border-radius:6px; padding:6px 12px; font:inherit; cursor:pointer; margin:4px 6px 4px 0; }
.btn.primary { background:var(--plm-color-tab-active, var(--primary-color)); border-color:transparent; color:#fff; }
.btn.danger { background:var(--plm-color-error, var(--error-color,#db4437)); border-color:transparent; color:#fff; }
.btn.small { padding:3px 8px; font-size:.85em; }
.btn:disabled { opacity:.5; cursor:default; }
.inp { font:inherit; padding:5px 8px; border-radius:6px; border:1px solid var(--divider-color); background:var(--card-background-color); color:var(--primary-text-color); width:90px; }
.ok { color:var(--plm-color-success, var(--success-color,#43a047)); }
.warn { color:var(--plm-color-warning, var(--warning-color,#ff9800)); }
.err { color:var(--plm-color-error, var(--error-color,#db4437)); }
.backdrop { position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:9; display:flex; align-items:center; justify-content:center; }
.popup { width:min(440px, 94vw); max-height:86vh; overflow:auto; background:var(--card-background-color,#fff); color:var(--primary-text-color); border-radius:12px; padding:14px; }
.popup .head { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.popup .head .t { flex:1; font-size:1.1em; font-weight:500; }
.toast { position:fixed; left:50%; bottom:24px; transform:translateX(-50%); z-index:10; background:var(--primary-text-color); color:var(--card-background-color); padding:8px 16px; border-radius:8px; }
.toast.error { background:var(--plm-color-error, var(--error-color,#db4437)); color:#fff; }
`;

class PlenticoreManagerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULTS };
    this._snap = null;
    this._err = null;
    this._acc = {};
    this._tab = null;
    this._popup = null;
    this._confirm = null;
    this._events = [];
    this._toast = null;
    this._unsub = null;
    this._sig = "";
    this._period = null;
    this._fc = null;
    this._fcV = 0;
    this._fcDay = "today";
    this._fcSeries = "sum";
    this._fcDraft = null;
    this._fcHover = null;
    this._cw = 0;
    this._fcCum = false;
    this._ch = null;
    this._chV = 0;
    this._chDay = 0;
    this._chHide = new Set();
    this._chHoverIdx = {};
    this._yc = null;
    this._ycV = 0;
    this._ycMetric = "solar";
    this._ycView = "months";
    this._ycSel = null;
  }

  static getConfigElement() { return document.createElement(EDITOR_TAG); }
  static getStubConfig() { return { type: `custom:${CARD_TAG}` }; }
  getCardSize() { return 8; }

  setConfig(config) {
    this._config = { ...DEFAULTS, ...config };
    if (this._config.title === undefined) this._config.title = DEFAULTS.title;
    this._period = this._period || this._config.stats_period;
    this._applyColors();
    this._sig = "";
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      this._connect();
      MswMerker.laden(hass);
      if (!this._mswAbmelden) this._mswAbmelden = MswMerker.hoeren(() => this._fillMsw());
    }
    const lang = normLang(hass.language);
    if (lang !== this._lang) { this._lang = lang; this._sig = ""; this._render(); }
  }

  connectedCallback() {
    if (this._hass && !this._unsub) this._connect();
    if (this._hass && !this._mswAbmelden) this._mswAbmelden = MswMerker.hoeren(() => this._fillMsw());
    if (typeof ResizeObserver !== "undefined" && !this._ro) {
      this._ro = new ResizeObserver(() => {
        this._fitTabs();
        const w = Math.round(this.clientWidth);
        if (w && Math.abs(w - this._cw) > 8 && this.shadowRoot.querySelector("[data-fcbox],[data-chbox]")) { this._cw = w; this._sig = ""; this._render(); }
      });
      this._ro.observe(this);
    }
  }
  disconnectedCallback() {
    this._disconnect();
    if (this._mswAbmelden) { this._mswAbmelden(); this._mswAbmelden = null; }
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
    clearTimeout(this._reconnect);
  }

  /* Tab-Leiste ohne Scrollbalken: passen die Beschriftungen nicht, bleiben nur die Symbole */
  _fitTabs() {
    const t = this.shadowRoot && this.shadowRoot.querySelector(".tabs");
    if (!t) return;
    t.classList.remove("compact");
    if (t.scrollWidth > t.clientWidth + 1) t.classList.add("compact");
    // Symbole (ha-icon) und Schrift sind oft erst nach dem Zeichnen fertig: danach noch einmal messen
    if (!this._fitLater) {
      this._fitLater = true;
      const again = () => { this._fitLater = false; const tt = this.shadowRoot && this.shadowRoot.querySelector(".tabs"); if (!tt) return; tt.classList.remove("compact"); if (tt.scrollWidth > tt.clientWidth + 1) tt.classList.add("compact"); };
      requestAnimationFrame(() => requestAnimationFrame(again));
      setTimeout(again, 400);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(again).catch(() => {});
    }
  }

  _disconnect() {
    if (this._unsub) { try { this._unsub(); } catch (e) { /* ignorieren */ } this._unsub = null; }
  }

  async _connect() {
    if (!this._hass || this._unsub || this._connecting) return;
    this._connecting = true;
    try {
      const msg = { type: `${WS}/subscribe` };
      if (this._config.entry_id) msg.entry_id = this._config.entry_id;
      this._unsub = await this._hass.connection.subscribeMessage((ev) => {
        if (ev && ev.event === "snapshot") { this._snap = ev.data; this._err = null; this._render(); }
        else if (ev && ev.event === "closed") {
          // Die Integration wurde neu geladen: nach kurzer Pause neu abonnieren
          this._disconnect();
          clearTimeout(this._reconnect);
          this._reconnect = setTimeout(() => this._connect(), 1500);
        }
      }, msg);
    } catch (e) {
      this._err = e && e.code === "not_found" ? "err_not_found" : "err_conn";
      this._render();
    } finally { this._connecting = false; }
  }

  _applyColors() {
    for (const [name, def] of Object.entries(COLOR_CONFIG_KEYS)) {
      const v = sanitizeColor(this._config[`color_${name}`]);
      if (v) this.style.setProperty(def.cssVar, v); else this.style.removeProperty(def.cssVar);
    }
    for (const [tab, key] of Object.entries(CATEGORY_ICON_COLOR_KEYS)) {
      const v = sanitizeColor(this._config[key]);
      if (v) this.style.setProperty(`--plm-icon-${tab}`, v); else this.style.removeProperty(`--plm-icon-${tab}`);
    }
  }

  _t(key, vars) { return tr(this._lang || "en", key, vars); }

  /* ---------- Formatierung ---------- */
  _n(v, d = 1) {
    return new Intl.NumberFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"),
      { maximumFractionDigits: d, minimumFractionDigits: 0 }).format(v);
  }
  _fmt(o, unit) {
    const v = typeof o === "number" ? o : num(o);
    if (v === null) return "–";
    const u = unit ?? (o && o.u) ?? "";
    if (u === "W") return Math.abs(v) >= 1000 ? `${this._n(v / 1000, 2)} kW` : `${this._n(v, 0)} W`;
    if (u === "kWh") return Math.abs(v) >= 1000 ? `${this._n(v, 0)} kWh` : `${this._n(v, 1)} kWh`;
    if (u === "%") return `${this._n(v, 1)} %`;
    return `${this._n(v, 2)}${u ? " " + u : ""}`;
  }

  /* ---------- Sichtbarkeit ---------- */
  /* Experimentelles ist immer aktiv (Regelwerk 0.5). Eine ältere Integration ohne die Funktion blendet sie aus. */
  _expOn(feature) {
    const e = this._snap && this._snap.experimental;
    return !!(e && e.features && e.features[feature]);
  }
  _visibleTabs() {
    let tabs = TAB_ORDER.filter((k) => this._config[`show_${k}`] !== false);
    tabs = tabs.filter((k) => !TAB_META[k].experimental || this._expOn(TAB_META[k].experimental));
    if (!tabs.length) tabs = ["overview"];
    return tabs;
  }
  _currentTab(tabs) {
    if (this._tab && tabs.includes(this._tab)) return this._tab;
    return tabs.includes(this._config.default_tab) ? this._config.default_tab : tabs[0];
  }

  /* ---------- Rendern ---------- */
  _render() {
    if (!this.shadowRoot) return;
    // Ein offenes Rückmeldefenster hängt im Badge: erst nach dem Schließen neu zeichnen.
    if (this._mswOffen()) { this._mswWartet = true; return; }
    const tabs = this._visibleTabs();
    const tab = this._currentTab(tabs);
    const sig = JSON.stringify([this._snap, this._err, tab, this._popup, this._confirm, this._period, this._lang, this._toast, this._events.length, this._config, this._hist, this._histMetric, this._fcV, this._fcDay, this._fcSeries, this._fcDraft, this._fcCum, this._chV, this._chDay, [...this._chHide].join(","), this._ycV, this._ycMetric, this._ycView, this._ycSel]);
    if (sig === this._sig) return;
    this._sig = sig;
    const keep = this._captureUi();
    // Beim Neuzeichnen wird die Karte kurz leer: Höhe halten, sonst springt die Seite nach oben
    const holdH = this.offsetHeight;
    if (holdH) this.style.minHeight = `${holdH}px`;
    clearTimeout(this._holdTimer);
    const s = this._snap;
    let body = "";
    if (this._err) body = `<div class="banner error">${esc(this._t(this._err))}</div>`;
    else if (!s) body = `<div class="hint">${esc(this._t("loading"))}</div>`;
    else body = this._renderBody(tab);
    const upd = s && s.app && (s.app.update_available || s.version !== CARD_VERSION);
    const tabsHtml = tabs.length > 1 ? `<div class="tabs" role="tablist">${tabs.map((k) => {
      const m = TAB_META[k];
      const badge = k === "settings" && upd ? `<span class="badge">↑</span>` : "";
      return `<button class="tab ${k === tab ? "active" : ""}" data-tab="${k}" title="${esc(this._t(m.label))}" style="${this._config[CATEGORY_ICON_COLOR_KEYS[k]] ? "" : ""}--plm-icon:var(--plm-icon-${k}, var(--plm-color-row-icon, var(--secondary-text-color)))"><ha-icon icon="${m.icon}"></ha-icon><span class="lbl">${esc(this._t(m.label))}</span>${badge}</button>`;
    }).join("")}</div>` : "";
    const title = this._config.show_title !== false && this._config.title ? `<div class="title"><img src="${ICON_URL}" alt="">${esc(this._config.title)}</div>` : "";
    const zoom = Math.min(150, Math.max(50, Number(this._config.zoom) || 100));
    const zs = zoom !== 100 ? `style="transform:scale(${zoom / 100});width:${10000 / zoom}%"` : "";
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="zoomwrap" ${zs}>${title}${tabsHtml}<div class="content">${body}</div></div></ha-card>${this._popupHtml()}${this._toast ? `<div class="toast ${this._toast.error ? "error" : ""}">${esc(this._toast.text)}</div>` : ""}`;
    this._bind();
    this._fillMsw();
    this._fitTabs();
    this._restoreUi(keep);
    this._fcAfterRender();
    this._chAfterRender();
    this._holdTimer = setTimeout(() => { this.style.minHeight = ""; }, 600);
  }

  /* ---------- Rückmeldung (Regelwerk 0.4 bis 0.13) ---------- */
  _mswOffen() { return !!(this.shadowRoot && this.shadowRoot.querySelector("dialog[open]")); }
  _mswInfo(extra) {
    return {
      projekt: PROJEKT, version: CARD_VERSION, hass: this._hass, ...extra,
      onSent: (key) => MswMerker.setzen(this._hass, key),
      onClosed: () => { if (this._mswWartet) { this._mswWartet = false; this._sig = ""; this._render(); } else this._fillMsw(); },
    };
  }
  /* Badges an den Bedienstellen und den Einstellungsbereich einsetzen. Die Elemente werden einmal erzeugt
     und wiederverwendet (Vorlage 14, Einbau 3). Nach einer Rückmeldung verschwindet das Badge an der
     Bedienstelle (0.11); in der Liste bleibt die Funktion mit dem Vermerk „Rückmeldung gegeben“. */
  _fillMsw() {
    const root = this.shadowRoot;
    if (!root || !this._hass) return;
    const lang = this._lang || "en";
    if (this._mswLang !== lang) { this._mswLang = lang; this._mswMarken = {}; this._mswBereich = null; }
    root.querySelectorAll(".msw-slot[data-msw]").forEach((slot) => {
      const key = slot.dataset.msw;
      if (MswMerker.hat(key)) {
        // Ein offenes Fenster hängt im Badge: erst nach dem Schließen ausblenden (onClosed ruft erneut auf).
        if (slot.querySelector("dialog[open]")) return;
        slot.hidden = true; slot.replaceChildren(); return;
      }
      slot.hidden = false;
      const marke = this._mswMarken[key] || (this._mswMarken[key] = mswMarke(this._mswInfo({ art: "experimentell", funktion: key })));
      if (marke.parentNode !== slot) slot.replaceChildren(marke);
    });
    const ziel = root.querySelector("[data-msw-settings]");
    if (ziel) {
      if (!this._mswBereich) this._mswBereich = mswEinstellungen(this._mswInfo({ funktionen: EXPERIMENTAL }));
      if (this._mswBereich.parentNode !== ziel) ziel.replaceChildren(this._mswBereich);
      const t = mswText(this._hass);
      this._mswBereich.querySelectorAll(".msw-zeile[data-msw-key]").forEach((zeile) => {
        const vermerk = zeile.querySelector(".msw-gegeben");
        if (MswMerker.hat(zeile.dataset.mswKey) && !vermerk) {
          zeile.firstChild.append(mswEl("small", { class: "msw-gegeben" }, " · " + t.gegeben));
        } else if (!MswMerker.hat(zeile.dataset.mswKey) && vermerk) vermerk.remove();
      });
    }
  }

  _captureUi() {
    const root = this.shadowRoot;
    const out = { scroll: {}, focus: null };
    root.querySelectorAll("[data-scroll]").forEach((el) => { out.scroll[el.dataset.scroll] = el.scrollTop; });
    const a = root.activeElement;
    if (a && a.dataset && a.dataset.fk) out.focus = { fk: a.dataset.fk, start: a.selectionStart, end: a.selectionEnd };
    return out;
  }
  _restoreUi(k) {
    const root = this.shadowRoot;
    for (const [key, top] of Object.entries(k.scroll)) { const el = root.querySelector(`[data-scroll="${key}"]`); if (el) el.scrollTop = top; }
    if (k.focus) {
      const el = root.querySelector(`[data-fk="${k.focus.fk}"]`);
      if (el) { el.focus(); try { el.setSelectionRange(k.focus.start, k.focus.end); } catch (e) { /* kein Textfeld */ } }
    }
  }

  _renderBody(tab) {
    const s = this._snap;
    const fn = { overview: "_tabOverview", strings: "_tabStrings", battery: "_tabBattery", stats: "_tabStats", forecast: "_tabForecast", ksem: "_tabKsem", settings: "_tabSettings" }[tab];
    const notice = tab !== "settings" && s.found === 0 ? `<div class="banner warning">${esc(this._t("no_data"))}</div>` : "";
    return notice + this[fn]();
  }

  /* ---------- Hilfen ---------- */
  _acd(k, icon, title, meta, inner, open, cls = "") {
    const isOpen = this._acc[k] !== undefined ? this._acc[k] : !!open;
    return `<details class="settings-accordion ${cls}" data-k="${esc(k)}" ${isOpen ? "open" : ""}><summary class="settings-accordion-summary"><ha-icon icon="${esc(icon)}"></ha-icon><span class="grow">${esc(title)}</span>${meta ? `<span class="meta">${meta}</span>` : ""}</summary><div class="settings-accordion-body">${inner}</div></details>`;
  }
  _line(l, r) { return `<div class="settings-line"><span class="l">${esc(l)}</span><span class="r">${r}</span></div>`; }
  /* Platzhalter für das Badge „Experimentell“ an der Bedienstelle; gefüllt in _fillMsw() */
  _mswSlot(key) { return `<span class="msw-slot" data-msw="${esc(key)}"></span>`; }
  _tile(k, v, color) { return `<div class="tile"${color ? ` style="--c:${color}"` : ""}><div class="k">${esc(k)}</div><div class="v">${v}</div></div>`; }
  _col(name) { const d = COLOR_CONFIG_KEYS[name]; return `var(${d.cssVar}, ${d.fallback})`; }

  /* ---------- Übersicht ---------- */
  _tabOverview() {
    const s = this._snap, v = s.values || {};
    const solar = s.derived.solar_power_strings ?? num(v.solar_power);
    const grid = num(v.grid_power), bat = num(v.battery_power), home = num(v.home_power), soc = num(v.battery_soc);
    const nodes = [];
    const cSolar = this._col("solar"), cBat = this._col("battery"), cGrid = this._col("grid"), cHome = this._col("home");
    const node = (x, y, icon, c, val, sub) => `<div class="node" style="left:${x}%;top:${y}%;--c:${c}"><div class="circle"><ha-icon icon="${icon}"></ha-icon><span class="val">${val}</span></div><span class="sub">${esc(sub)}</span></div>`;
    const lines = [];
    const flow = (x1, y1, x2, y2, active, c) => {
      lines.push(`<line class="line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
      if (active) lines.push(`<line class="live" style="--c:${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
    };
    if (home !== null || solar !== null || grid !== null || bat !== null) {
      nodes.push(node(50, 68, "mdi:home", cHome, home !== null ? this._fmt(home, "W") : "–", this._t("home")));
    }
    if (solar !== null) {
      nodes.push(node(50, 17, "mdi:solar-power-variant", cSolar, this._fmt(solar, "W"), this._t("solar")));
      flow(50, 32, 50, 53, solar > 5, cSolar);
    }
    if (grid !== null) {
      nodes.push(node(12, 68, "mdi:transmission-tower", cGrid, this._fmt(Math.abs(grid), "W"), grid > 5 ? this._t("grid_import") : grid < -5 ? this._t("grid_export") : this._t("grid")));
      grid > 5 ? flow(22, 68, 41, 68, true, cGrid) : grid < -5 ? flow(41, 68, 22, 68, true, cGrid) : flow(22, 68, 41, 68, false, cGrid);
    }
    if (bat !== null) {
      const sub = soc !== null ? `${this._n(soc, 0)} % · ${bat > 5 ? this._t("discharging") : bat < -5 ? this._t("charging") : this._t("idle")}` : this._t("battery");
      nodes.push(node(88, 68, soc !== null && soc < 20 ? "mdi:battery-20" : "mdi:battery-70", cBat, this._fmt(Math.abs(bat), "W"), sub));
      bat > 5 ? flow(79, 68, 59, 68, true, cBat) : bat < -5 ? flow(59, 68, 79, 68, true, cBat) : flow(59, 68, 79, 68, false, cBat);
    }
    const diagram = nodes.length ? `<div class="flow"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines.join("")}</svg>${nodes.join("")}</div>` : "";
    // Hausverbrauch aus
    const hp = num(v.home_power_from_pv), hb = num(v.home_power_from_battery), hg = num(v.home_power_from_grid);
    const parts = [[this._t("from_pv"), hp, cSolar], [this._t("from_battery"), hb, cBat], [this._t("from_grid"), hg, cGrid]].filter((p) => p[1] !== null && p[1] > 0);
    const total = parts.reduce((a, p) => a + p[1], 0);
    const stack = total > 0 ? `<div class="card2"><h4>${esc(this._t("home_from"))}</h4><div class="stack">${parts.map((p) => `<i style="--c:${p[2]};width:${(p[1] / total) * 100}%"></i>`).join("")}</div><div class="legend">${parts.map((p) => `<span style="--c:${p[2]}">${esc(p[0])} ${esc(this._fmt(p[1], "W"))}</span>`).join("")}</div></div>` : "";
    const tiles = [];
    const ac = num(v.ac_power); if (ac !== null) tiles.push(this._tile(this._t("ac_power"), this._fmt(ac, "W")));
    const au = num(v.autarky_day); if (au !== null) tiles.push(this._tile(`${this._t("autarky")} · ${this._t("p_day")}`, this._fmt(au, "%")));
    const oc = num(v.own_consumption_rate_day); if (oc !== null) tiles.push(this._tile(`${this._t("own_rate")} · ${this._t("p_day")}`, this._fmt(oc, "%")));
    const st = v.inverter_state; if (st && st.ok) tiles.push(this._tile(this._t("inverter_state"), esc(st.v)));
    const em = v.energy_manager_state; if (em && em.ok) tiles.push(this._tile(this._t("em_state"), esc(em.v)));
    const er = v.active_errors; if (er && er.ok && Number(er.v) > 0) tiles.push(this._tile(this._t("errors"), `<span class="err">${esc(er.v)}</span>`));
    return `${diagram}${this._fcTile()}${stack}<div class="tiles">${tiles.join("")}</div>`;
  }

  /* ---------- Strings ---------- */
  _tabStrings() {
    const s = this._snap;
    const rows = [];
    const sum = s.derived.solar_power_strings;
    for (const st of s.strings) {
      const has = st.present && [st.power, st.voltage, st.current].some((o) => num(o) !== null);
      if (!has) continue;
      const bat = st.role === "battery";
      const dim = !bat && !st.selected;
      const color = bat ? this._col("battery") : this._col("solar");
      const sub = [num(st.voltage) !== null ? this._fmt(st.voltage, "V") : "", num(st.current) !== null ? this._fmt(st.current, "A") : ""].filter(Boolean).join(" · ");
      rows.push(`<div class="row ${dim ? "dim" : ""}" data-pop="string:${st.n}" role="button" tabindex="0"><div class="ico" style="--c:${color}"><ha-icon icon="${bat ? "mdi:battery-charging" : "mdi:solar-panel-large"}"></ha-icon><span class="dot" style="--c:${num(st.power) > 0 ? color : "var(--divider-color)"}"></span></div><div class="main"><div class="name">${esc(this._t("string_n", { n: st.n }))}${bat ? `<span class="pill" style="--c:${color}">${esc(this._t("string_battery"))}</span>` : ""}${dim ? `<span class="pill">${esc(this._t("string_not_selected"))}</span>` : ""}</div><div class="sub">${esc(sub)}</div></div><span class="pill" style="--c:${color}">${esc(num(st.power) !== null ? this._fmt(st.power, "W") : this._t("no_value"))}</span></div>`);
    }
    if (!rows.length) return `<div class="hint">${esc(this._t("no_data"))}</div>${this._enableBtn()}`;
    const head = sum !== null && sum !== undefined ? `<div class="tiles">${this._tile(this._t("string_sum"), this._fmt(sum, "W"), this._col("solar"))}</div>` : "";
    return `${head}${rows.join("")}<div class="hint">${esc(this._t("strings_change"))}</div>`;
  }

  /* ---------- Batterie ---------- */
  _tabBattery() {
    const s = this._snap, v = s.values;
    const soc = num(v.battery_soc), pw = num(v.battery_power), cyc = num(v.battery_cycles);
    const cBat = this._col("battery");
    const tiles = [];
    if (soc !== null) tiles.push(`<div class="tile" style="--c:${soc < 15 ? this._col("error") : soc < 30 ? this._col("warning") : cBat}"><div class="k">${esc(this._t("soc"))}</div><div class="v">${esc(this._fmt(soc, "%"))}</div><div class="bar"><i style="width:${Math.min(100, Math.max(0, soc))}%"></i></div></div>`);
    if (pw !== null) tiles.push(this._tile(this._t("bat_power"), `${esc(this._fmt(Math.abs(pw), "W"))} <span class="meta">${esc(pw > 5 ? this._t("discharging") : pw < -5 ? this._t("charging") : this._t("idle"))}</span>`, cBat));
    if (cyc !== null) tiles.push(this._tile(this._t("cycles"), esc(this._n(cyc, 0))));
    let out = tiles.length ? `<div class="tiles">${tiles.join("")}</div>` : `<div class="hint">${esc(this._t("no_data"))}</div>`;
    return out;
  }

  /* ---------- Statistik ---------- */
  _donut(parts, centerText, centerSub) {
    const total = parts.reduce((a, p) => a + p.v, 0);
    if (total <= 0) return "";
    const R = 42, C = 2 * Math.PI * R;
    let off = 0;
    const segs = parts.map((p) => {
      const len = (p.v / total) * C;
      const seg = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${p.c}" stroke-width="16" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;
      off += len; return seg;
    }).join("");
    return `<svg class="donut" viewBox="0 0 120 120" role="img" aria-label="${esc(centerText)}"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--divider-color)" stroke-width="16"/>${segs}<text x="60" y="62">${esc(centerText)}</text><text class="s" x="60" y="76">${esc(centerSub)}</text></svg>`;
  }
  _gauge(label, value, color) {
    const R = 36, C = Math.PI * R, v = Math.min(100, Math.max(0, value));
    return `<div class="gauge"><svg viewBox="0 0 100 62"><path d="M14 52 A36 36 0 0 1 86 52" fill="none" stroke="var(--divider-color)" stroke-width="10" stroke-linecap="round"/><path d="M14 52 A36 36 0 0 1 86 52" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(v / 100) * C} ${C}"/><text x="50" y="50">${esc(this._n(value, 0))} %</text></svg><div class="lbl">${esc(label)}</div></div>`;
  }
  _hbar(label, value, max, color, unit = "kWh") {
    return `<div class="hbar"><span>${esc(label)}</span><div class="bar" style="--c:${color}"><i style="width:${max > 0 ? Math.min(100, (Math.abs(value) / max) * 100) : 0}%"></i></div><b>${esc(this._fmt(value, unit))}</b></div>`;
  }
  _tabStats() {
    const s = this._snap, v = s.values, d = s.derived;
    const p = this._period || "day";
    const seg = `<div class="seg">${["day", "month", "year", "total"].map((k) => `<button data-period="${k}" class="${k === p ? "on" : ""}">${esc(this._t("p_" + k))}</button>`).join("")}</div>`;
    const cS = this._col("solar"), cB = this._col("battery"), cG = this._col("grid"), cH = this._col("home");
    const g = (k) => num(v[`${k}_${p}`]);
    const cards = [];
    // 1 Herkunft
    const fp = g("home_consumption_from_pv"), fb = g("home_consumption_from_battery"), fg = g("home_consumption_from_grid"), hc = g("home_consumption");
    const src = [[this._t("from_pv"), fp, cS], [this._t("from_battery"), fb, cB], [this._t("from_grid"), fg, cG]].filter((x) => x[1] !== null && x[1] > 0);
    if (src.length) {
      const tot = src.reduce((a, x) => a + x[1], 0);
      cards.push(`<div class="card2"><h4><ha-icon icon="mdi:chart-donut"></ha-icon>${esc(this._t("st_source"))}</h4><div class="donutwrap">${this._donut(src.map((x) => ({ v: x[1], c: x[2] })), this._fmt(hc ?? tot, "kWh"), this._t("st_consumption"))}<div class="legend" style="flex-direction:column">${src.map((x) => `<span style="--c:${x[2]}">${esc(x[0])}: <b>${esc(this._fmt(x[1], "kWh"))}</b> (${esc(this._n((x[1] / tot) * 100, 0))} %)</span>`).join("")}</div></div></div>`);
    }
    // 2 Kennzahlen
    const gauges = [];
    const au = g("autarky"), oc = g("own_consumption_rate"), share = d[`pv_share_${p}`];
    if (au !== null) gauges.push(this._gauge(this._t("autarky"), au, cB));
    if (oc !== null) gauges.push(this._gauge(this._t("own_rate"), oc, cS));
    if (share !== null && share !== undefined) gauges.push(this._gauge(this._t("pv_share"), share, cH));
    if (gauges.length) cards.push(`<div class="card2"><h4><ha-icon icon="mdi:speedometer"></ha-icon>${esc(this._t("st_ratios"))}</h4><div class="gauges">${gauges.join("")}</div></div>`);
    // 3 Energiebilanz
    const solar = d[`solar_energy_${p}`], feed = g("energy_to_grid"), bal = d[`grid_balance_${p}`];
    const eb = [[this._t("st_solar"), solar, cS], [this._t("st_consumption"), hc, cH], [this._t("st_import"), fg, cG], [this._t("st_feedin"), feed, cG]].filter((x) => x[1] !== null && x[1] !== undefined);
    if (eb.length) {
      const mx = Math.max(...eb.map((x) => x[1]));
      cards.push(`<div class="card2"><h4><ha-icon icon="mdi:scale-balance"></ha-icon>${esc(this._t("st_energy"))}</h4>${eb.map((x) => this._hbar(x[0], x[1], mx, x[2])).join("")}${bal !== null && bal !== undefined ? this._line(this._t("st_balance"), `<span class="${bal >= 0 ? "ok" : "warn"}">${esc((bal > 0 ? "+" : "") + this._fmt(bal, "kWh"))}</span>`) : ""}</div>`);
    }
    // 4 je String
    const per = s.strings.filter((x) => x.role === "pv" && x.selected && num(x[p]) !== null);
    if (per.length) {
      const mx = Math.max(...per.map((x) => num(x[p])));
      cards.push(`<div class="card2"><h4><ha-icon icon="mdi:solar-panel-large"></ha-icon>${esc(this._t("st_strings"))}</h4>${per.map((x) => this._hbar(this._t("string_n", { n: x.n }), num(x[p]), mx, cS)).join("")}</div>`);
    }
    // 5 Batterie
    const cpv = g("battery_charge_from_pv"), cgr = g("battery_charge_from_grid"), dis = g("battery_discharge");
    const bb = [[this._t("st_chg_pv"), cpv, cS], [this._t("st_chg_grid"), cgr, cG], [this._t("st_discharge"), dis, cB]].filter((x) => x[1] !== null);
    const eff = this._expOn("efficiency") ? d.battery_efficiency_estimated : null;
    if (bb.length || (eff !== null && eff !== undefined)) {
      const mx = Math.max(...bb.map((x) => x[1]), 0);
      cards.push(`<div class="card2"><h4><ha-icon icon="mdi:battery-charging"></ha-icon>${esc(this._t("st_battery"))}</h4>${bb.map((x) => this._hbar(x[0], x[1], mx, x[2])).join("")}${eff !== null && eff !== undefined ? `<div class="section-title" style="margin-top:8px">${esc(this._t("st_efficiency"))}${this._mswSlot("efficiency")}</div><div class="settings-line"><span class="l">${esc(this._t("st_efficiency_hint"))}</span><span class="r">${esc(this._fmt(eff, "%"))}</span></div>` : ""}</div>`);
    }
    const chart = (this._expOn("history7") ? this._histChart() : "") + (this._expOn("forecast_week") ? this._fcWeek() : "");
    const years = this._expOn("year_compare") ? this._yearBlock() : "";
    return `${this._chartBlock()}${seg}${cards.length ? cards.join("") : `<div class="hint">${esc(this._t("no_data"))}</div>${this._enableBtn()}`}${chart}${years}`;
  }


  /* ---------- Wochenvergleich Prognose gegen Erzeugung (experimentell) ---------- */
  _fcWeek() {
    const head = `<div class="section-title"><ha-icon icon="mdi:calendar-week"></ha-icon>${esc(this._t("fc_week_title"))}${this._mswSlot("forecast_week")}</div>`;
    if (!this._snap.forecast) return "";
    const st = this._fcState();
    if (!st.d || !st.d.series || !st.d.series.length) return `${head}<div class="hint">${esc(st.note || this._t("fc_week_none"))}</div>`;
    const sum = st.d.series.find((x) => x.key === "sum") || st.d.series[0];
    const hist = (sum.history || []).slice(-7);
    if (!hist.length) return `${head}<div class="hint">${esc(this._t("fc_week_none"))}</div>`;
    const mx = Math.max(0.1, ...hist.map((h) => Math.max(h.fc, h.act, h.adj || 0)));
    let dayFmt; try { dayFmt = new Intl.DateTimeFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"), { weekday: "short" }); } catch (e) { dayFmt = new Intl.DateTimeFormat("en", { weekday: "short" }); }
    const bar = (v, c) => (v === null || v === undefined ? "" : `<i style="height:${Math.max(2, (v / mx) * 100)}%;--c:${c}"></i>`);
    const cols = hist.map((h) => {
      const dev = h.fc > 0 ? ((h.act - h.fc) / h.fc) * 100 : null;
      return `<div class="fchcol" title="${esc(`${this._t("fc_h_fc")} ${this._fmt(h.fc, "kWh")} · ${this._t("fc_h_adj")} ${h.adj === null || h.adj === undefined ? "–" : this._fmt(h.adj, "kWh")} · ${this._t("fc_h_act")} ${this._fmt(h.act, "kWh")}${h.lim ? " · " + this._t("fc_lim") : ""}`)}"><div class="h7val">${dev === null ? "" : esc(`${dev > 0 ? "+" : ""}${this._n(dev, 0)} %`)}</div><div class="fchbars">${bar(h.fc, this._fcColor("raw"))}${bar(h.adj, this._fcColor("adj"))}${bar(h.act, this._col("solar"))}</div><div class="h7day">${esc(dayFmt.format(new Date(h.d + "T12:00:00")))}</div></div>`;
    }).join("");
    const legend = `<div class="legend"><span style="--c:${this._fcColor("raw")}">${esc(this._t("fc_h_fc"))}</span><span style="--c:${this._fcColor("adj")}">${esc(this._t("fc_h_adj"))}</span><span style="--c:${this._col("solar")}">${esc(this._t("fc_h_act"))}</span></div>`;
    const sf = hist.reduce((a, h) => a + h.fc, 0), sa = hist.reduce((a, h) => a + h.act, 0);
    return `${head}<div class="card2"><div class="fchist wk">${cols}</div>${legend}${this._line(this._t("fc_week_dev"), esc(sf > 0 ? `${sa - sf > 0 ? "+" : ""}${this._n(((sa - sf) / sf) * 100, 1)} %` : "–"))}</div>`;
  }

  /* ---------- Verlaufsdiagramme: Strom je Stunde und Leistungsprofil (experimentell) ---------- */
  _chDate() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + this._chDay); return d; }
  _chFetch() {
    const src = this._snap.charts;
    if (!src || !this._hass || typeof this._hass.callWS !== "function") return;
    const start = this._chDate(), end = new Date(start); end.setDate(end.getDate() + 1);
    const key = `${start.getTime()}|${JSON.stringify(src)}`;
    const c = this._ch;
    if (c && c.key === key && (c.loading || Date.now() - c.ts < (this._chDay === 0 ? 120000 : 3600000))) return;
    this._ch = { key, loading: true, ts: Date.now(), data: c && c.key === key ? c.data : null, error: false };
    const q = (ids, period, types, units) => (ids.length ? this._hass.callWS({ type: "recorder/statistics_during_period", start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: ids, period, types, units }) : Promise.resolve({}));
    Promise.all([q(Object.values(src.energy || {}), "hour", ["change"], { energy: "kWh" }), q(Object.values(src.power || {}), "5minute", ["mean"], { power: "W" })])
      .then(([e, p]) => { this._ch = { key, loading: false, ts: Date.now(), data: this._chBuild(e, p, src, start), error: false }; this._chV++; this._render(); })
      .catch(() => { this._ch = { key, loading: false, ts: Date.now(), data: null, error: true }; this._chV++; this._render(); });
  }
  _chBuild(e, p, src, start) {
    const t0 = start.getTime();
    const fill = (res, id, field, unitMs, len) => {
      const out = new Array(len).fill(null);
      for (const r of (res && res[id]) || []) {
        const t = typeof r.start === "number" ? r.start : Date.parse(r.start);
        const i = Math.round((t - t0) / unitMs);
        const v = r[field];
        if (i >= 0 && i < len && typeof v === "number" && Number.isFinite(v)) out[i] = v;
      }
      return out;
    };
    const energy = {}, power = {};
    for (const [m, id] of Object.entries(src.energy || {})) energy[m] = fill(e, id, "change", 3600000, 24);
    for (const [m, id] of Object.entries(src.power || {})) power[m] = fill(p, id, "mean", 300000, 289);
    return { energy, power };
  }
  _chState() {
    this._chFetch();
    const c = this._ch;
    if (!c || (c.loading && !c.data)) return { note: this._t("ch_loading") };
    if (c.error || !c.data) return { note: this._t("ch_error") };
    return { data: c.data };
  }
  _chartBlock() {
    const en = this._expOn("energy_chart"), pw = this._expOn("power_profile");
    if (!en && !pw) return "";
    let dayFmt; try { dayFmt = new Intl.DateTimeFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"), { weekday: "short", day: "numeric", month: "short" }); } catch (e) { dayFmt = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short" }); }
    const nav = `<div class="chnav"><button class="btn small" data-chnav="-1" title="${esc(this._t("ch_prev"))}">‹</button><span class="grow">${esc(this._chDay === 0 ? this._t("ch_today") : dayFmt.format(this._chDate()))}</span><button class="btn small" data-chnav="1" ${this._chDay >= 0 ? "disabled" : ""} title="${esc(this._t("ch_next"))}">›</button>${this._chDay !== 0 ? `<button class="btn small" data-chnav="0">${esc(this._t("ch_today"))}</button>` : ""}</div>`;
    return `${nav}${en ? this._energyChart() : ""}${pw ? this._powerChart() : ""}`;
  }
  _niceTicks(min, max, count = 4) {
    const span = Math.max(max - min, 1e-9), raw = span / count, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag;
    const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
    const lo = Math.floor(min / step - 1e-9) * step, hi = Math.ceil(max / step - 1e-9) * step;
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v / step) * step);
    return { lo, hi, ticks, step };
  }
  _tickDec(step) {
    let d = 0;
    while (d < 3 && Math.abs(step * 10 ** d - Math.round(step * 10 ** d)) > 1e-6) d++;
    return d;
  }
  /* Solar im Stromdiagramm: nur der direkt im Haus verbrauchte Anteil (wie im Energie-Dashboard).
     Ladung der Batterie und Einspeisung stehen schon unter der Nulllinie. */
  _chDirect(e) {
    if (!e.home_pv && !e.solar) return null;
    const out = e.ksem_out || e.grid_out;
    const num0 = (a, i) => (a && a[i]) || 0;
    return Array.from({ length: 24 }, (_, i) => {
      if (e.home_pv && e.home_pv[i] !== null) return e.home_pv[i];
      if (!e.solar || e.solar[i] === null) return null;
      return Math.max(0, e.solar[i] - num0(e.bat_charge_pv, i) - num0(out, i));
    });
  }
  _chToggle(prefix, defs) {
    return `<div class="legend chlegend">${defs.map((d) => `<button class="chk ${this._chHide.has(prefix + d.k) ? "off" : ""}" data-chk="${prefix}${d.k}" style="--c:${d.c};--a:${d.alpha || 1}">${esc(d.label)}</button>`).join("")}</div>`;
  }
  _energyChart() {
    const title = (chip) => `<div class="section-title"><ha-icon icon="mdi:chart-bar-stacked"></ha-icon><span class="grow">${esc(this._t("ch_energy"))}</span>${this._mswSlot("energy_chart")}${chip || ""}</div>`;
    const src = this._snap.charts;
    if (!src || !Object.keys(src.energy || {}).length) return `${title()}<div class="hint">${esc(this._t("ch_none"))}</div>`;
    const st = this._chState();
    if (st.note) return `${title()}<div class="hint">${esc(st.note)}</div>`;
    const e = st.data.energy;
    const add = (...arrs) => { const a = arrs.filter(Boolean); if (!a.length) return null; return Array.from({ length: 24 }, (_, i) => (a.some((x) => x[i] !== null) ? a.reduce((t, x) => t + (x[i] || 0), 0) : null)); };
    const defs = [
      { k: "solar", arr: this._chDirect(e), c: this._col("solar"), sign: 1, label: this._t("solar") },
      { k: "grid_in", arr: e.ksem_in || add(e.grid_in, e.bat_charge_grid), c: this._col("grid"), sign: 1, label: this._t("ch_grid_in") },
      { k: "bat_dis", arr: e.bat_discharge, c: this._col("battery"), sign: 1, label: this._t("ch_bat_dis") },
      { k: "grid_out", arr: e.ksem_out || e.grid_out, c: this._col("grid"), sign: -1, label: this._t("ch_grid_out"), alpha: 0.45 },
      { k: "bat_chg", arr: add(e.bat_charge_pv, e.bat_charge_grid), c: this._col("battery"), sign: -1, label: this._t("ch_bat_chg"), alpha: 0.45 },
    ].filter((d) => d.arr);
    const home = e.home ? e.home.reduce((a, v) => a + (v || 0), 0) : null;
    const chip = home !== null ? `<span class="pill" title="${esc(this._t("ch_total"))}">${esc(this._fmt(home, "kWh"))}</span>` : "";
    if (!defs.some((d) => d.arr.some((v) => v !== null))) return `${title(chip)}<div class="hint">${esc(this._t("ch_empty"))}</div>`;
    const vis = defs.filter((d) => !this._chHide.has("e:" + d.k));
    const W = Math.max(260, this._cw || Math.round(this.clientWidth) || 360), H = 220, L = 34, R = 8, T = 10, B = 24;
    const pos = Array.from({ length: 24 }, (_, h) => vis.filter((d) => d.sign > 0).reduce((a, d) => a + Math.max(0, d.arr[h] || 0), 0));
    const neg = Array.from({ length: 24 }, (_, h) => vis.filter((d) => d.sign < 0).reduce((a, d) => a + Math.max(0, d.arr[h] || 0), 0));
    const tk = this._niceTicks(-Math.max(0, ...neg), Math.max(0.5, ...pos));
    const y = (v) => T + (1 - (v - tk.lo) / (tk.hi - tk.lo)) * (H - T - B);
    const bw = (W - L - R) / 24;
    const dec = this._tickDec(tk.step);
    const grid = tk.ticks.map((v) => `<line class="gl${Math.abs(v) < 1e-9 ? " zero" : ""}" x1="${L}" y1="${y(v).toFixed(1)}" x2="${W - R}" y2="${y(v).toFixed(1)}"/><text class="ax" x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${esc(this._n(v, dec))}</text>`).join("")
      + Array.from({ length: 24 }, (_, h) => (h % 4 === 0 ? `<text class="ax" x="${(L + h * bw).toFixed(1)}" y="${H - 8}" text-anchor="middle">${h}:00</text>` : "")).join("");
    const bars = [];
    for (let h = 0; h < 24; h++) {
      let up = 0, dn = 0;
      for (const d of vis) {
        const v = Math.max(0, d.arr[h] || 0);
        if (!v) continue;
        const x0 = L + h * bw + bw * 0.12, w = bw * 0.76;
        if (d.sign > 0) { bars.push(`<rect x="${x0.toFixed(1)}" y="${y(up + v).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0.5, y(up) - y(up + v)).toFixed(1)}" fill="${d.c}" fill-opacity="${d.alpha || 0.85}" rx="1.5"/>`); up += v; }
        else { bars.push(`<rect x="${x0.toFixed(1)}" y="${y(dn).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0.5, y(dn - v) - y(dn)).toFixed(1)}" fill="${d.c}" fill-opacity="${d.alpha || 0.85}" rx="1.5"/>`); dn -= v; }
      }
    }
    const svg = `<svg class="fcsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(this._t("ch_energy"))}">${grid}${bars.join("")}<rect data-chhl x="0" y="${T}" width="${bw.toFixed(1)}" height="${H - T - B}" class="hlr" style="display:none"/></svg>`;
    return `${title(chip)}<div class="card2 fcwrap"><div class="meta fcunit">kWh</div><div class="fcbox" data-chbox="energy" data-mode="bar" data-n="24" data-l="${L}" data-r="${R}" data-w="${W}">${svg}<div class="fctip" data-chtip hidden></div></div>${this._chToggle("e:", defs)}</div>`;
  }
  _powerChart() {
    const title = `<div class="section-title"><ha-icon icon="mdi:chart-line"></ha-icon><span class="grow">${esc(this._t("ch_power"))}</span>${this._mswSlot("power_profile")}</div>`;
    const src = this._snap.charts;
    if (!src || !Object.keys(src.power || {}).length) return `${title}<div class="hint">${esc(this._t("ch_none"))}</div>`;
    const st = this._chState();
    if (st.note) return `${title}<div class="hint">${esc(st.note)}</div>`;
    const p = st.data.power;
    const defs = [
      { k: "solar", arr: p.solar, c: this._col("solar"), label: this._t("solar"), area: true },
      { k: "home", arr: p.home, c: this._col("home"), label: this._t("ch_home") },
      { k: "grid", arr: p.grid, c: this._col("grid"), label: this._t("ch_grid") },
      { k: "battery", arr: p.battery, c: this._col("battery"), label: this._t("ch_battery") },
    ].filter((d) => d.arr);
    if (!defs.some((d) => d.arr.some((v) => v !== null))) return `${title}<div class="hint">${esc(this._t("ch_empty"))}</div>`;
    const vis = defs.filter((d) => !this._chHide.has("p:" + d.k));
    const W = Math.max(260, this._cw || Math.round(this.clientWidth) || 360), H = 230, L = 38, R = 8, T = 10, B = 24;
    const vals = vis.flatMap((d) => d.arr.filter((v) => v !== null));
    const tk = this._niceTicks(Math.min(0, ...(vals.length ? vals : [0])) / 1000, Math.max(0.5, ...(vals.length ? vals : [0])) / 1000);
    const y = (w) => T + (1 - (w / 1000 - tk.lo) / (tk.hi - tk.lo)) * (H - T - B);
    const x = (i) => L + (i / 288) * (W - L - R);
    const dec = this._tickDec(tk.step);
    const grid = tk.ticks.map((v) => `<line class="gl${Math.abs(v) < 1e-9 ? " zero" : ""}" x1="${L}" y1="${y(v * 1000).toFixed(1)}" x2="${W - R}" y2="${y(v * 1000).toFixed(1)}"/><text class="ax" x="${L - 4}" y="${(y(v * 1000) + 3).toFixed(1)}" text-anchor="end">${esc(this._n(v, dec))}</text>`).join("")
      + Array.from({ length: 6 }, (_, k) => `<text class="ax" x="${x(k * 48).toFixed(1)}" y="${H - 8}" text-anchor="middle">${k * 4}:00</text>`).join("");
    const paths = vis.map((d) => {
      let line = "", pen = false;
      d.arr.forEach((v, i) => { if (v === null) { pen = false; return; } line += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`; pen = true; });
      let area = "";
      if (d.area) {
        let seg = [];
        const flush = () => { if (seg.length > 1) area += `M${x(seg[0]).toFixed(1)},${y(0).toFixed(1)}${seg.map((i) => `L${x(i).toFixed(1)},${y(d.arr[i]).toFixed(1)}`).join("")}L${x(seg[seg.length - 1]).toFixed(1)},${y(0).toFixed(1)}Z`; seg = []; };
        d.arr.forEach((v, i) => { if (v === null) flush(); else seg.push(i); });
        flush();
      }
      return `${area ? `<path d="${area}" fill="${d.c}" fill-opacity=".25"/>` : ""}<path d="${line}" fill="none" stroke="${d.c}" stroke-width="1.8" stroke-linejoin="round"/>`;
    }).join("");
    const nowIdx = this._chDay === 0 ? Math.round(((new Date().getHours() * 60 + new Date().getMinutes()) / 1440) * 288) : null;
    const nowl = nowIdx !== null ? `<line class="nowl" x1="${x(nowIdx).toFixed(1)}" y1="${T}" x2="${x(nowIdx).toFixed(1)}" y2="${H - B}"/>` : "";
    const svg = `<svg class="fcsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(this._t("ch_power"))}">${grid}${paths}${nowl}<line data-chhl class="hovl" x1="0" y1="${T}" x2="0" y2="${H - B}" style="display:none"/></svg>`;
    return `${title}<div class="card2 fcwrap"><div class="meta fcunit">kW</div><div class="fcbox" data-chbox="power" data-mode="line" data-n="289" data-l="${L}" data-r="${R}" data-w="${W}">${svg}<div class="fctip" data-chtip hidden></div></div>${this._chToggle("p:", defs)}<div class="meta">${esc(this._t("ch_power_hint"))}</div></div>`;
  }
  _chAfterRender() {
    this.shadowRoot.querySelectorAll("[data-chbox]").forEach((box) => {
      const kind = box.dataset.chbox, svg = box.querySelector("svg");
      const set = (cx) => {
        const r = svg.getBoundingClientRect(), W = Number(box.dataset.w), L = Number(box.dataset.l), R = Number(box.dataset.r), n = Number(box.dataset.n);
        const px = ((cx - r.left) / r.width) * W;
        const i = box.dataset.mode === "bar" ? Math.floor((px - L) / ((W - L - R) / n)) : Math.round(((px - L) / (W - L - R)) * (n - 1));
        if (i < 0 || i >= n) { this._chHoverIdx[kind] = null; this._chShow(box, null); return; }
        this._chHoverIdx[kind] = i;
        this._chShow(box, i);
      };
      svg.addEventListener("pointermove", (e) => set(e.clientX));
      svg.addEventListener("pointerdown", (e) => set(e.clientX));
      svg.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { this._chHoverIdx[kind] = null; this._chShow(box, null); } });
      if (this._chHoverIdx[kind] !== null && this._chHoverIdx[kind] !== undefined) this._chShow(box, this._chHoverIdx[kind]);
    });
  }
  _chShow(box, i) {
    const hl = box.querySelector("[data-chhl]"), tip = box.querySelector("[data-chtip]");
    if (i === null) { hl.style.display = "none"; tip.hidden = true; return; }
    const data = this._ch && this._ch.data;
    if (!data) return;
    const W = Number(box.dataset.w), L = Number(box.dataset.l), R = Number(box.dataset.r), n = Number(box.dataset.n);
    const kind = box.dataset.chbox;
    let rows = [], xx;
    if (kind === "energy") {
      const bw = (W - L - R) / n;
      hl.setAttribute("x", L + i * bw); hl.style.display = "";
      xx = L + (i + 0.5) * bw;
      const e = data.energy;
      const sum = (...a) => { const v = a.filter(Boolean).map((x) => x[i]).filter((x) => x !== null && x !== undefined); return v.length ? v.reduce((t, x) => t + x, 0) : null; };
      const direct = this._chDirect(e);
      const items = [[this._t("solar"), direct && direct[i]], [this._t("ch_grid_in"), e.ksem_in ? e.ksem_in[i] : sum(e.grid_in, e.bat_charge_grid)], [this._t("ch_bat_dis"), e.bat_discharge && e.bat_discharge[i]], [this._t("ch_grid_out"), e.ksem_out ? e.ksem_out[i] : e.grid_out && e.grid_out[i]], [this._t("ch_bat_chg"), sum(e.bat_charge_pv, e.bat_charge_grid)], [this._t("ch_total"), e.home && e.home[i]], [this._t("ch_pv_total"), e.solar && e.solar[i]]];
      rows = [`<b>${String(i).padStart(2, "0")}:00–${String(i + 1).padStart(2, "0")}:00</b>`, ...items.filter((x) => x[1] !== null && x[1] !== undefined).map((x) => `${esc(x[0])}: ${esc(this._fmt(x[1], "kWh"))}`)];
    } else {
      xx = L + (i / (n - 1)) * (W - L - R);
      hl.setAttribute("x1", xx); hl.setAttribute("x2", xx); hl.style.display = "";
      const mins = i * 5, p = data.power;
      const items = [[this._t("solar"), p.solar], [this._t("ch_home"), p.home], [this._t("ch_grid"), p.grid], [this._t("ch_battery"), p.battery]];
      rows = [`<b>${String(Math.floor(mins / 60) % 24).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}</b>`, ...items.filter((x) => x[1] && x[1][i] !== null).map((x) => `${esc(x[0])}: ${esc(this._fmt(x[1][i], "W"))}`)];
    }
    tip.innerHTML = rows.join("<br>");
    tip.hidden = false;
    const pct = (xx / W) * 100;
    tip.style.left = pct > 60 ? "auto" : `${pct}%`;
    tip.style.right = pct > 60 ? `${100 - pct}%` : "auto";
  }

  /* ---------- 7-Tage-Diagramm (experimentell) ---------- */
  _histFetch() {
    const src = this._snap && this._snap.history;
    const ids = src ? Object.values(src) : [];
    if (!ids.length || !this._hass || typeof this._hass.callWS !== "function") return;
    const key = ids.join(",");
    const h = this._hist;
    if (h && h.key === key && (h.loading || Date.now() - h.ts < 300000)) return;
    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 6);
    this._hist = { key, loading: true, ts: Date.now(), data: h && h.key === key ? h.data : null, error: false };
    this._hass.callWS({ type: "recorder/statistics_during_period", start_time: start.toISOString(), statistic_ids: ids, period: "day", types: ["change"], units: { energy: "kWh" } })
      .then((res) => { this._hist = { key, loading: false, ts: Date.now(), data: this._histBuild(res, src, start), error: false }; this._render(); })
      .catch(() => { this._hist = { key, loading: false, ts: Date.now(), data: null, error: true }; this._render(); });
  }
  _histBuild(res, src, start) {
    const days = [];
    for (let i = 0; i < 7; i++) { const d = new Date(start); d.setDate(start.getDate() + i); days.push(d.getTime()); }
    const series = {};
    for (const [metric, id] of Object.entries(src)) {
      const perDay = new Map();
      for (const r of (res && res[id]) || []) {
        const d = new Date(r.start); d.setHours(0, 0, 0, 0);
        if (typeof r.change === "number" && Number.isFinite(r.change)) perDay.set(d.getTime(), r.change);
      }
      series[metric] = days.map((t) => (perDay.has(t) ? perDay.get(t) : null));
    }
    return { days, series };
  }
  _histChart() {
    const src = this._snap.history, h = this._hist;
    const head = `<div class="section-title"><ha-icon icon="mdi:chart-bar"></ha-icon>${esc(this._t("h7_title"))}${this._mswSlot("history7")}</div>`;
    const order = ["solar", "home", "grid_in", "grid_out", "ksem_in", "ksem_out"];
    const avail = order.filter((m) => src && src[m]);
    if (!avail.length) return `${head}<div class="hint">${esc(this._t("h7_none"))}</div>`;
    this._histFetch();
    const metric = avail.includes(this._histMetric) ? this._histMetric : avail[0];
    const chips = avail.length > 1 ? `<div class="seg wrap">${avail.map((m) => `<button data-hmetric="${m}" class="${m === metric ? "on" : ""}">${esc(this._t("h7_" + m))}</button>`).join("")}</div>` : "";
    const cur = this._hist;
    if (!cur || (cur.loading && !cur.data)) return `${head}${chips}<div class="hint">${esc(this._t("h7_loading"))}</div>`;
    if (cur.error || !cur.data) return `${head}${chips}<div class="hint">${esc(this._t("h7_error"))}</div>`;
    const vals = cur.data.series[metric] || [];
    const real = vals.filter((v) => v !== null);
    if (!real.length) return `${head}${chips}<div class="hint">${esc(this._t("h7_empty"))}</div>`;
    const mx = Math.max(...real, 0.001);
    const col = { solar: this._col("solar"), home: this._col("home"), grid_in: this._col("grid"), grid_out: this._col("success"), ksem_in: this._col("grid"), ksem_out: this._col("success") }[metric];
    let dayFmt;
    try { dayFmt = new Intl.DateTimeFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"), { weekday: "short" }); } catch (e) { dayFmt = new Intl.DateTimeFormat("en", { weekday: "short" }); }
    const bars = vals.map((v, i) => {
      const wd = dayFmt.format(new Date(cur.data.days[i]));
      const pct = v === null ? 0 : Math.max(2, (v / mx) * 100);
      const label = v === null ? "–" : this._n(v, Math.abs(v) >= 100 ? 0 : 1);
      return `<div class="h7col ${i === 6 ? "today" : ""}" title="${esc(wd)}: ${esc(v === null ? "–" : this._fmt(v, "kWh"))}"><div class="h7val">${esc(label)}</div><div class="h7bar">${v === null ? "" : `<i style="height:${pct}%;--c:${col}"></i>`}</div><div class="h7day">${esc(wd)}</div></div>`;
    }).join("");
    const sum = real.reduce((a, b) => a + b, 0);
    return `${head}${chips}<div class="card2"><div class="h7">${bars}</div>${this._line(this._t("h7_sum"), esc(this._fmt(sum, "kWh")))}${this._line(this._t("h7_avg"), esc(this._fmt(sum / real.length, "kWh")))}</div>`;
  }


  /* ---------- Prognose-Kachel und Hinweis zur Batterie (experimentell) ---------- */
  _fcTile() {
    const f = this._snap.forecast, t = f && f.tile;
    if (!t || !this._expOn("forecast_tile")) return "";
    const td = t.today, tm = t.tomorrow;
    const kwh = (v) => (v === null || v === undefined ? "–" : this._fmt(v, "kWh"));
    const cAdj = this._fcColor("adj");
    let today = "";
    if (td) {
      const goal = td.adj_kwh ?? td.fc_kwh;
      const act = td.act_kwh;
      const pct = goal > 0 && act !== undefined && act !== null ? Math.min(100, (act / goal) * 100) : null;
      today = `<div class="fct"><div class="k">${esc(this._t("fc_tile_today"))}</div><div class="v">${esc(kwh(goal))}</div>
        ${pct !== null ? `<div class="bar"><i style="width:${pct}%;--c:${this._col("solar")}"></i></div>` : ""}
        <div class="meta">${act !== undefined && act !== null ? `${esc(kwh(act))} ${esc(this._t("fc_tile_done"))}` : ""}${td.remaining_kwh !== undefined && td.remaining_kwh !== null ? ` · ${esc(kwh(td.remaining_kwh))} ${esc(this._t("fc_tile_rest"))}` : ""}</div></div>`;
    }
    const tomorrow = tm ? `<div class="fct"><div class="k">${esc(this._t("fc_tile_tomorrow"))}</div><div class="v" style="color:${cAdj}">${esc(kwh(tm.adj_kwh ?? tm.fc_kwh))}</div><div class="meta">${esc(this._t("fc_raw"))} ${esc(kwh(tm.fc_kwh))}</div></div>` : "";
    return `<div class="card2 fctile"><h4><ha-icon icon="mdi:solar-power"></ha-icon><span class="grow">${esc(this._t("fc_tile_title"))}</span>${this._mswSlot("forecast_tile")}<button class="btn small" data-tab="forecast">${esc(this._t("fc_tile_more"))}</button></h4><div class="fctiles">${today}${tomorrow}</div></div>${this._fcAdvice()}`;
  }
  _fcAdvice() {
    const f = this._snap.forecast, r = f && f.tile && f.tile.rating;
    if (!r || !this._expOn("forecast_advice") || r.level === "normal") return "";
    const vars = { kwh: this._n(r.tomorrow_kwh, 1), ratio: this._n(r.ratio, 0), base: this._n(r.base_kwh, 1) };
    if (r.level === "high") return `<div class="banner info fcadv">${esc(this._t("fc_adv_high", vars))} ${this._mswSlot("forecast_advice")}</div>`;
    return `<div class="banner warning fcadv"><div>${esc(this._t("fc_adv_low", vars))} ${this._mswSlot("forecast_advice")}</div>${this._config.read_only ? "" : `<button class="btn small" data-gotoplant="1">${esc(this._t("fc_adv_goto"))}</button>`}</div>`;
  }

  /* ---------- Prognose (experimentell) ---------- */
  _fcFetch(force) {
    if (!this._hass || typeof this._hass.callWS !== "function") return;
    const rev = this._snap && this._snap.forecast ? this._snap.forecast.rev : null;
    const f = this._fc;
    const stale = !f || force || (f.rev !== rev) || (Date.now() - f.ts > 60000);
    if (!stale || (f && f.loading)) return;
    this._fc = { ...(f || {}), loading: true, ts: f ? f.ts : 0 };
    const msg = { type: `${WS}/forecast` };
    if (this._config.entry_id) msg.entry_id = this._config.entry_id;
    this._hass.callWS(msg)
      .then((d) => { this._fc = { data: d, rev: d.rev, ts: Date.now(), loading: false, error: false }; this._fcV++; this._render(); })
      .catch(() => { this._fc = { data: f ? f.data : null, rev, ts: Date.now(), loading: false, error: true }; this._fcV++; this._render(); });
  }
  _fcState() {
    const s = this._snap;
    if (!s.forecast) return { note: this._t("fc_old") };
    this._fcFetch(false);
    const f = this._fc;
    if (!f || (f.loading && !f.data)) return { note: this._t("fc_loading") };
    if (f.error && !f.data) return { note: this._t("fc_err") };
    const d = f.data;
    if (d.status === "off") return { note: this._t("fc_off"), d };
    if (d.status === "no_source") return { note: this._t("fc_nosrc"), d };
    if (d.status === "error") return { note: `${this._t("fc_srcerr")}${d.error ? ": " + d.error : ""}`, d };
    return { d };
  }
  _fcTime(slot) { const h = Math.floor(slot / 2), m = slot % 2 ? "30" : "00"; return `${String(h).padStart(2, "0")}:${m}`; }
  _tabForecast() {
    const st = this._fcState();
    const head = `<div class="section-title"><ha-icon icon="mdi:chart-areaspline"></ha-icon>${esc(this._t("fc_title"))}${this._mswSlot("forecast")}</div>`;
    if (!st.d || !st.d.series || !st.d.series.length) return `${head}<div class="hint">${esc(st.note || this._t("fc_none"))}</div>`;
    const d = st.d;
    const series = d.series;
    const cur = series.find((x) => x.key === this._fcSeries) || series[0];
    const day = this._fcDay === "tomorrow" ? "tomorrow" : "today";
    const sChips = series.length > 1 ? `<div class="seg wrap">${series.map((x) => `<button data-fcseries="${x.key}" class="${x.key === cur.key ? "on" : ""}">${esc(x.key === "sum" ? this._t("fc_sum") : this._t("fc_string", { n: x.n }) + (x.site ? " · " + x.site : ""))}</button>`).join("")}</div>` : "";
    const cumChips = `<div class="seg"><button data-fccum="0" class="${this._fcCum ? "" : "on"}">${esc(this._t("fc_pow"))}</button><button data-fccum="1" class="${this._fcCum ? "on" : ""}">${esc(this._t("fc_cumul"))}</button></div>`;
    const dChips = `<div class="seg"><button data-fcday="today" class="${day === "today" ? "on" : ""}">${esc(this._t("fc_today"))}</button><button data-fcday="tomorrow" class="${day === "tomorrow" ? "on" : ""}">${esc(this._t("fc_tomorrow"))}</button></div>`;
    const dd = cur[day];
    let body = "";
    if (!dd) body = `<div class="hint">${esc(this._t("fc_none"))}</div>`;
    else {
      body = this._fcChart(d, cur, dd, day);
      const tiles = [this._tile(this._t("fc_t_raw"), esc(this._fmt(dd.fc_kwh, "kWh")), this._fcColor("raw"))];
      tiles.push(this._tile(this._t("fc_t_adj"), esc(this._fmt(dd.adj_kwh, "kWh")), this._fcColor("adj")));
      if (day === "today" && dd.act_kwh !== undefined) tiles.push(this._tile(this._t("fc_t_act"), esc(this._fmt(dd.act_kwh, "kWh")), this._col("solar")));
      if (day === "today" && dd.remaining_kwh !== undefined) tiles.push(this._tile(this._t("fc_t_rest"), esc(this._fmt(dd.remaining_kwh, "kWh"))));
      if (day === "today") {
        const h = dd.hour;
        if (h) {
          const sign = h.diff_kwh > 0 ? "+" : "";
          const hh = (v) => `${String(v).padStart(2, "0")}:00`;
          tiles.push(this._tile(this._t("fc_t_diff", { from: hh(h.from), to: hh(h.from + 1) }), `${esc(sign + this._fmt(h.diff_kwh, "kWh"))} <span class="meta">${esc(sign + this._n(h.diff_pct, 0))} %</span><div class="meta fcsub">${esc(this._t("fc_diff_sub", { act: this._fmt(h.act_kwh, "kWh"), exp: this._fmt(h.exp_kwh, "kWh") }))}</div>`));
          tiles.push(this._tile(this._t("fc_t_live"), `${esc(this._fmt(dd.live_kwh, "kWh"))} ${this._mswSlot("forecast_intraday")}<div class="meta fcsub">${esc(this._t("fc_live_rest", { kwh: this._fmt(dd.live_rest_kwh, "kWh") }))}</div>`, this._col("forecast_live")));
        }
      }
      const pk = dd.adj.reduce((m, v, i) => (v > m.v ? { v, i } : m), { v: 0, i: 0 });
      if (pk.v > 0) tiles.push(this._tile(this._t("fc_t_peak"), `${esc(this._fmt(pk.v * 1000, "W"))} <span class="meta">${esc(this._fcTime(d.slot_lo + pk.i))}</span>`));
      body += `<div class="tiles">${tiles.join("")}</div>`;
      if (day === "today" && !dd.hour) body += `<div class="meta">${esc(this._t("fc_live_none"))} ${this._mswSlot("forecast_intraday")}</div>`;
    }
    const upd = d.updated ? new Date(d.updated).toLocaleTimeString(this._lang, { hour: "2-digit", minute: "2-digit" }) : "–";
    const src = `<div class="meta">${esc(this._t("fc_source"))}: ${esc(d.title || "–")} · ${esc(this._t("fc_updated"))}: ${esc(upd)}</div>`;
    const acc = this._fcAccuracy(cur);
    return `${head}${this._fcAdvice()}<div class="fcbar">${dChips}${cumChips}</div>${sChips}${body}${src}${acc}`;
  }
  _fcColor(k) { return k === "adj" ? this._col("forecast_adj") : this._col("forecast"); }
  _fcChart(d, ser, dd, day) {
    const W = Math.max(260, this._cw || Math.round(this.clientWidth) || 360), H = 210;
    const L = 38, R = 8, T = 10, B = 24;
    const n = dd.fc.length, lo = d.slot_lo;
    const cum = !!this._fcCum;
    const cumf = (a) => { let t = 0; return a.map((v) => (v === null || v === undefined ? null : (t += v * 0.5))); };
    const dd0 = dd;
    if (cum) dd = { ...dd, fc: cumf(dd.fc), adj: cumf(dd.adj), p10: dd.p10 ? cumf(dd.p10) : undefined, p90: dd.p90 ? cumf(dd.p90) : undefined, act: dd.act ? cumf(dd.act) : undefined, live: dd.live_cum };
    const arrs = [dd.fc, dd.adj, dd.p90, dd.act, dd.live].filter(Boolean);
    const mx = Math.max(0.1, ...arrs.map((a) => Math.max(...a.map((v) => (v === null ? 0 : v)))));
    const nice = (() => { const e = Math.pow(10, Math.floor(Math.log10(mx))); const f = mx / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e; })();
    const x = (i) => L + (n <= 1 ? 0 : (i / (n - 1)) * (W - L - R));
    const y = (v) => T + (1 - Math.min(v, nice) / nice) * (H - T - B);
    const line = (a) => { let p = "", pen = false; a.forEach((v, i) => { if (v === null || v === undefined) { pen = false; return; } p += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`; pen = true; }); return p; };
    const area = (a) => { const pts = []; a.forEach((v, i) => { if (v !== null && v !== undefined) pts.push([x(i), y(v)]); }); if (pts.length < 2) return ""; return `M${pts[0][0].toFixed(1)},${(H - B)}${pts.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("")}L${pts[pts.length - 1][0].toFixed(1)},${H - B}Z`; };
    const grid = [];
    for (let k = 0; k <= 4; k++) {
      const v = (nice / 4) * k, yy = y(v);
      grid.push(`<line class="gl" x1="${L}" y1="${yy.toFixed(1)}" x2="${W - R}" y2="${yy.toFixed(1)}"/><text class="ax" x="${L - 4}" y="${(yy + 3).toFixed(1)}" text-anchor="end">${esc(this._n(v, this._tickDec(nice / 4)))}</text>`);
    }
    for (let i = 0; i < n; i++) {
      const slot = lo + i;
      if (slot % 4 === 0) grid.push(`<text class="ax" x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${String(slot / 2).padStart(2, "0")}</text>`);
    }
    const layers = [];
    if (dd0.lim && dd0.lim.length) {
      const sw = (W - L - R) / Math.max(1, n - 1);
      layers.push(dd0.lim.map((i) => `<rect class="limr" x="${(x(i) - sw / 2).toFixed(1)}" y="${T}" width="${sw.toFixed(1)}" height="${H - T - B}"/>`).join(""));
    }
    if (dd.p10 && dd.p90) {
      const up = dd.p90.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
      const down = dd.p10.map((v, i) => `L${x(n - 1 - i).toFixed(1)},${y(dd.p10[n - 1 - i]).toFixed(1)}`).join("");
      layers.push(`<path class="band" d="${up}${down}Z"/>`);
    }
    if (day === "today" && dd.act) layers.push(`<path class="actarea" d="${area(dd.act)}"/><path class="actline" d="${line(dd.act)}"/>`);
    layers.push(`<path class="fcline" d="${line(dd.fc)}"/>`);
    layers.push(`<path class="adjline" d="${line(dd.adj)}"/>`);
    if (day === "today" && dd.live) layers.push(`<path class="liveline" d="${line(dd.live)}"/>`);
    if (day === "today" && d.now) {
      const hh = Number(d.now.slice(11, 13)), mm = Number(d.now.slice(14, 16));
      const sl = hh * 2 + mm / 30 - lo;
      if (sl >= 0 && sl <= n - 1) layers.push(`<line class="nowl" x1="${x(sl).toFixed(1)}" y1="${T}" x2="${x(sl).toFixed(1)}" y2="${H - B}"/>`);
    }
    const hov = `<line class="hovl" data-fchl x1="0" y1="${T}" x2="0" y2="${H - B}" style="display:none"/>`;
    const legend = `<div class="legend fclegend"><span style="--c:${this._fcColor("raw")}">${esc(this._t("fc_raw"))}</span><span style="--c:${this._fcColor("adj")}">${esc(this._t("fc_adj"))}</span>${day === "today" && dd.live ? `<span class="livekey">${esc(this._t("fc_live"))}</span>` : ""}${day === "today" && dd.act ? `<span style="--c:${this._col("solar")}">${esc(this._t("fc_act"))}</span>` : ""}${dd.p10 ? `<span class="bandkey">${esc(this._t("fc_band"))}</span>` : ""}${dd0.lim && dd0.lim.length ? `<span class="limkey">${esc(this._t("fc_lim"))}</span>` : ""}</div>`;
    const unit = `<div class="meta fcunit">${cum ? "kWh" : "kW"}</div>`;
    return `<div class="card2 fcwrap">${unit}<div class="fcbox" data-fcbox data-cum="${cum ? 1 : 0}" data-lo="${lo}" data-n="${n}" data-l="${L}" data-r="${R}" data-w="${W}"><svg class="fcsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(this._t("fc_title"))}">${grid.join("")}${layers.join("")}${hov}</svg><div class="fctip" data-fctip hidden></div></div>${legend}</div>`;
  }
  _fcAccuracy(cur) {
    if (!this._expOn("forecast_learning")) return "";
    const ln = cur.learn, ac = cur.accuracy;
    if (!ln) return "";
    const pct = (v) => (v === null || v === undefined ? "–" : `${this._n(v * 100, 1)} %`);
    const fac = (v) => (v === null || v === undefined ? "–" : `× ${this._n(v, 2)}`);
    let inner = "";
    if (!ln.n_used) inner += `<div class="hint">${esc(this._t("fc_learn_none", { n: ln.ramp_days }))}</div>`;
    inner += this._line(this._t("fc_factor"), esc(fac(ln.factor))) + this._line(this._t("fc_days"), esc(`${ln.n_used} / ${ln.ramp_days}`));
    if (ln.sunny !== null || ln.mixed !== null || ln.cloudy !== null) inner += this._line(this._t("fc_sunny"), esc(fac(ln.sunny))) + this._line(this._t("fc_mixed"), esc(fac(ln.mixed))) + this._line(this._t("fc_cloudy"), esc(fac(ln.cloudy)));
    if (cur.lim) inner += this._line(`${this._t("fc_lim_info")} ${this._mswSlot("forecast_curtailment")}`, esc(cur.lim.days ? this._t("fc_lim_days", { n: cur.lim.days }) : this._t("fc_lim_none")));
    const sh = ln.shape || {};
    if (ln.shape_n && Object.keys(sh).length) inner += this._line(this._t("fc_shape"), esc(["morning", "midday", "afternoon"].map((k) => `${this._t("fc_part_" + k)} ${fac(sh[k])}`).join(" · ")));
    inner += this._line(this._t("fc_wape_raw"), esc(pct(ac.wape_raw))) + this._line(this._t("fc_wape_adj"), esc(pct(ac.wape_adj))) + this._line(this._t("fc_bias"), esc(ac.bias_raw === null || ac.bias_raw === undefined ? "–" : `${ac.bias_raw > 0 ? "+" : ""}${this._n(ac.bias_raw * 100, 1)} %`));
    const hist = (cur.history || []).slice(-7);
    if (hist.length) {
      const mx = Math.max(0.1, ...hist.map((h) => Math.max(h.fc, h.act, h.adj || 0)));
      let dayFmt; try { dayFmt = new Intl.DateTimeFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"), { weekday: "short", day: "numeric" }); } catch (e) { dayFmt = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric" }); }
      inner += `<div class="section-title small">${esc(this._t("fc_hist"))}</div><div class="fchist">${hist.map((h) => {
        const b = (v, c) => (v === null || v === undefined ? "" : `<i style="height:${Math.max(2, (v / mx) * 100)}%;--c:${c}" title="${esc(this._fmt(v, "kWh"))}"></i>`);
        return `<div class="fchcol" title="${esc(`${this._t("fc_h_fc")} ${this._fmt(h.fc, "kWh")} · ${this._t("fc_h_adj")} ${h.adj === null ? "–" : this._fmt(h.adj, "kWh")} · ${this._t("fc_h_act")} ${this._fmt(h.act, "kWh")}`)}"><div class="fchbars">${b(h.fc, this._fcColor("raw"))}${b(h.adj, this._fcColor("adj"))}${b(h.act, this._col("solar"))}</div><div class="h7day">${esc(dayFmt.format(new Date(h.d + "T12:00:00")))}</div></div>`;
      }).join("")}</div>`;
    }
    inner += `<div class="hint">${esc(this._t("fc_limit_hint"))}</div>`;
    if (!this._config.read_only) {
      const ask = this._confirm === "fc_reset";
      inner += `<div><button class="btn ${ask ? "danger" : ""}" data-act="reset_forecast">${esc(ask ? this._t("fc_reset_ask") : this._t("fc_reset"))}</button></div>`;
    }
    return this._acd("fcacc", "mdi:school-outline", this._t("fc_acc"), pct(ac.wape_adj !== null && ac.wape_adj !== undefined ? ac.wape_adj : ac.wape_raw) === "–" ? "" : esc(pct(ac.wape_adj !== null && ac.wape_adj !== undefined ? ac.wape_adj : ac.wape_raw)), `<div class="fcaccin">${this._mswSlot("forecast_learning")}</div>${inner}`, false);
  }
  /* Hover/Tipp im Graphen: ohne Neuzeichnen, der Stand bleibt beim nächsten Zeichnen erhalten */
  _fcAfterRender() {
    const box = this.shadowRoot.querySelector("[data-fcbox]");
    if (!box) return;
    const set = (clientX) => {
      const svg = box.querySelector("svg"), r = svg.getBoundingClientRect();
      const n = Number(box.dataset.n), lo = Number(box.dataset.lo), L = Number(box.dataset.l), R = Number(box.dataset.r), W = Number(box.dataset.w);
      const px = ((clientX - r.left) / r.width) * W;
      const i = Math.max(0, Math.min(n - 1, Math.round(((px - L) / (W - L - R)) * (n - 1))));
      this._fcHoverIdx = i;
      this._fcShow(box, i);
    };
    const svg = box.querySelector("svg");
    svg.addEventListener("pointermove", (e) => set(e.clientX));
    svg.addEventListener("pointerdown", (e) => set(e.clientX));
    svg.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { this._fcHoverIdx = null; this._fcShow(box, null); } });
    if (this._fcHoverIdx !== null && this._fcHoverIdx !== undefined) this._fcShow(box, this._fcHoverIdx);
  }
  _fcShow(box, i) {
    const hl = box.querySelector("[data-fchl]"), tip = box.querySelector("[data-fctip]");
    if (i === null) { hl.style.display = "none"; tip.hidden = true; return; }
    const st = this._fc && this._fc.data;
    if (!st) return;
    const cur = st.series.find((x) => x.key === this._fcSeries) || st.series[0];
    const dd = cur && cur[this._fcDay === "tomorrow" ? "tomorrow" : "today"];
    if (!dd) return;
    const n = Number(box.dataset.n), lo = Number(box.dataset.lo), L = Number(box.dataset.l), R = Number(box.dataset.r), W = Number(box.dataset.w);
    const xx = L + (n <= 1 ? 0 : (i / (n - 1)) * (W - L - R));
    hl.setAttribute("x1", xx); hl.setAttribute("x2", xx); hl.style.display = "";
    const cum = box.dataset.cum === "1";
    const cumf = (a) => { let t = 0; return a.map((v) => (v === null || v === undefined ? null : (t += v * 0.5))); };
    const A = cum ? { fc: cumf(dd.fc), adj: cumf(dd.adj), p10: dd.p10 && cumf(dd.p10), p90: dd.p90 && cumf(dd.p90), act: dd.act && cumf(dd.act), live: dd.live_cum } : dd;
    const kw = (v) => (v === null || v === undefined ? "–" : cum ? this._fmt(v, "kWh") : this._fmt(v * 1000, "W"));
    const rows = [`<b>${esc(this._fcTime(lo + i))}</b>`, `${esc(this._t("fc_raw"))}: ${esc(kw(A.fc[i]))}`, `${esc(this._t("fc_adj"))}: ${esc(kw(A.adj[i]))}`];
    if (A.live && A.live[i] !== null && A.live[i] !== undefined) rows.push(`${esc(this._t("fc_live"))}: ${esc(kw(A.live[i]))}`);
    if (A.p10) rows.push(`${esc(this._t("fc_band"))}: ${esc(kw(A.p10[i]))} – ${esc(kw(A.p90[i]))}`);
    if (A.act && A.act[i] !== null && A.act[i] !== undefined) rows.push(`${esc(this._t("fc_act"))}: ${esc(kw(A.act[i]))}`);
    if (dd.lim && dd.lim.includes(i)) rows.push(`<i>${esc(this._t("fc_lim"))}</i>`);
    tip.innerHTML = rows.join("<br>");
    tip.hidden = false;
    const pct = (xx / W) * 100;
    tip.style.left = pct > 60 ? "auto" : `${pct}%`;
    tip.style.right = pct > 60 ? `${100 - pct}%` : "auto";
  }

  /* Einstellungen › Prognose */
  _fcSettings() {
    const s = this._snap;
    if (!s.forecast) return `<div class="hint">${esc(this._t("fc_old"))}</div>`;
    this._fcFetch(false);
    const f = this._fc;
    if (!f || !f.data) return `<div class="hint">${esc(f && f.error ? this._t("fc_err") : this._t("fc_loading"))}</div>`;
    const ch = f.data.choices;
    if (!this._fcDraft) this._fcDraft = { source: ch.source, undampened: !!ch.undampened, low_ratio: ch.low_ratio, mapping: { ...ch.mapping } };
    const dr = this._fcDraft;
    const ro = !!this._config.read_only;
    const opts = ["auto", "solcast", "forecast_solar", "off"];
    const label = (o) => this._t("fc_src_" + o) + (o === "solcast" && !ch.available.solcast ? ` (${this._t("fc_not_avail")})` : o === "forecast_solar" && !ch.available.forecast_solar ? ` (${this._t("fc_not_avail")})` : "");
    let h = `<div class="settings-line"><span class="l">${esc(this._t("fc_source"))}</span><span class="r"><select class="inp wide" data-fk="fc:source" data-fcset="source" ${ro ? "disabled" : ""}>${opts.map((o) => `<option value="${o}" ${dr.source === o ? "selected" : ""}>${esc(label(o))}</option>`).join("")}</select></span></div>`;
    const kind = dr.source === "auto" ? f.data.kind : dr.source;
    if (kind === "solcast") h += `<label class="settings-line"><span class="l">${esc(this._t("fc_undamp"))}</span><span class="r"><input type="checkbox" data-fk="fc:undamp" data-fcset="undampened" ${dr.undampened ? "checked" : ""} ${ro ? "disabled" : ""}></span></label><div class="hint">${esc(this._t("fc_undamp_hint"))}</div>`;
    const sites = kind === "solcast" ? ch.sites.solcast : kind === "forecast_solar" ? ch.sites.forecast_solar : [];
    if (dr.source !== "off" && ch.strings.length && sites.length) {
      h += `<div class="section-title small">${esc(this._t("fc_map"))}</div>`;
      for (const n of ch.strings) {
        const cur = dr.mapping[String(n)] || "none";
        h += `<div class="settings-line"><span class="l">${esc(this._t("fc_string", { n }))}</span><span class="r"><select class="inp wide" data-fk="fc:map${n}" data-fcmap="${n}" ${ro ? "disabled" : ""}><option value="none">${esc(this._t("fc_unmapped"))}</option>${sites.map((x) => `<option value="${esc(x.id)}" ${cur === x.id ? "selected" : ""}>${esc(x.name + (x.compass ? ` (${x.compass})` : ""))}</option>`).join("")}</select></span></div>`;
      }
      h += `<div class="hint">${esc(this._t("fc_map_hint"))}</div>`;
    }
    h += `<div class="settings-line"><span class="l">${esc(this._t("fc_lowratio"))}</span><span class="r"><input class="inp" type="number" min="10" max="100" step="5" data-fk="fc:low" data-fcset="low_ratio" value="${esc(dr.low_ratio ?? 50)}" ${ro ? "disabled" : ""}></span></div><div class="hint">${esc(this._t("fc_lowratio_hint"))}</div>`;
    if (!ro) h += `<div><button class="btn primary" data-fcsave="1">${esc(this._t("fc_save"))}</button><button class="btn" data-act="refresh_forecast">${esc(this._t("fc_refresh_now"))}</button></div>`;
    return h;
  }

  /* ---------- KSEM (experimentell) ---------- */
  _tabKsem() {
    const k = this._snap.ksem;
    const head = `<div class="section-title"><ha-icon icon="mdi:meter-electric"></ha-icon>${esc(this._t("ksem_title"))}</div>`;
    if (!k || !k.configured) return `${head}<div class="hint">${esc(this._t("ksem_need_host"))}</div>`;
    if (k.error && !k.available) return `${head}<div class="banner error">${esc(this._t("ksem_error"))}: ${esc(k.error)}</div>`;
    const val = k.values || {};
    if (!k.available || !Object.keys(val).length) return `${head}<div class="hint">${esc(this._t("ksem_wait"))}</div>`;
    const tiles = [];
    if (val.power !== undefined) tiles.push(this._tile(this._t("ksem_power"), `${esc(this._fmt(Math.abs(val.power), "W"))} <span class="meta">${esc(val.power > 5 ? this._t("grid_import") : val.power < -5 ? this._t("grid_export") : "")}</span>`, this._col("grid")));
    if (val.frequency !== undefined) tiles.push(this._tile(this._t("ksem_freq"), esc(`${this._n(val.frequency, 3)} Hz`)));
    const phases = [1, 2, 3].filter((n) => ["voltage", "current", "power"].some((x) => val[`${x}_l${n}`] !== undefined)).map((n) => {
      const l = [];
      if (val[`power_l${n}`] !== undefined) l.push(this._line(this._t("power"), esc(this._fmt(val[`power_l${n}`], "W"))));
      if (val[`voltage_l${n}`] !== undefined) l.push(this._line(this._t("voltage"), esc(this._fmt(val[`voltage_l${n}`], "V"))));
      if (val[`current_l${n}`] !== undefined) l.push(this._line(this._t("current"), esc(this._fmt(val[`current_l${n}`], "A"))));
      return `<div class="card2"><h4>${esc(this._t("ksem_phase", { n }))}</h4>${l.join("")}</div>`;
    });
    const cnt = [];
    if (val.energy_import !== undefined) cnt.push(this._line(this._t("ksem_import"), esc(this._fmt(val.energy_import, "kWh"))));
    if (val.energy_export !== undefined) cnt.push(this._line(this._t("ksem_export"), esc(this._fmt(val.energy_export, "kWh"))));
    return `${head}<div class="tiles">${tiles.join("")}</div>${phases.join("")}${cnt.length ? `<div class="card2">${cnt.join("")}</div>` : ""}`;
  }

  /* ---------- Einstellungen ---------- */
  _enableBtn() {
    const s = this._snap;
    if (this._config.read_only || !s || !s.disabled || !s.disabled.length) return "";
    const armed = this._confirm === "enable";
    return `<button class="btn ${armed ? "danger" : "primary"}" data-act="enable_sensors">${esc(armed ? this._t("enable_confirm") : `${this._t("enable_sensors")} (${s.disabled.length})`)}</button>`;
  }
  _tabSettings() {
    const s = this._snap, app = s.app || {};
    const upd = app.update_available, mismatch = s.version !== CARD_VERSION;
    const rel = app.release_url && String(app.release_url).startsWith("https://github.com/") ? app.release_url : RELEASES_URL;
    let status = `<span class="ok">${esc(this._t("up_to_date"))}</span>`;
    if (app.check_failed) status = `<span class="err">${esc(this._t("check_failed"))}</span>`;
    else if (upd) status = `<span class="warn">${esc(this._t("update_available"))}</span>`;
    const checked = app.checked_at ? new Date(app.checked_at).toLocaleString(this._lang) : this._t("never");
    const ver = this._line(this._t("integration"), esc(s.version)) + this._line(this._t("card"), esc(CARD_VERSION)) + this._line(this._t("latest"), esc(app.latest || "–")) + this._line(this._t("checked"), esc(checked)) +
      (upd ? `<div class="hint warn">${esc(this._t("update_hint"))}</div>` : "") + (mismatch ? `<div class="hint warn">${esc(this._t("mismatch_hint"))}</div>` : "") +
      `<div>${this._config.read_only ? "" : `<button class="btn" data-act="refresh">${esc(this._t("check_now"))}</button>`}<a class="btn" style="text-decoration:none;display:inline-block" href="${esc(rel)}" target="_blank" rel="noopener noreferrer">${esc(this._t("view_release"))}</a></div>`;
    const out = [this._acd("version", "mdi:information-outline", this._t("app_version"), status, ver, true, upd || mismatch ? "update" : "")];
    // Verbindung
    const conn = this._line(this._t("found"), esc(s.found)) + this._line(this._t("disabled_n"), esc(s.disabled.length)) +
      this._line(this._t("tab_strings"), esc(s.config.strings.map((n) => this._t("string_n", { n })).join(", "))) + this._line(this._t("string_battery"), esc(s.config.battery_input ? this._t("string_n", { n: s.config.battery_input }) : "–")) + this._enableBtn();
    out.push(this._acd("conn", "mdi:lan-connect", this._t("connection"), "", conn, true));
    // Anlageneinstellungen
    const keys = Object.keys(s.settings || {});
    let ps = `<div class="hint">${esc(this._t("plant_hint"))}</div>`;
    if (!keys.length) ps += `<div class="hint">${esc(this._t("settings_none"))}</div>`;
    for (const key of keys) {
      const it = s.settings[key];
      const label = this._t(key);
      if (it.domain === "number") {
        ps += `<div class="settings-line"><span class="l">${esc(label)}</span><span class="r">${this._config.read_only ? esc(`${it.value ?? "–"} ${it.unit || ""}`) : `<input class="inp" type="number" data-fk="num:${esc(key)}" data-num="${esc(key)}" value="${esc(it.value ?? "")}" min="${esc(it.min ?? "")}" max="${esc(it.max ?? "")}" step="${esc(it.step ?? 1)}"> ${esc(it.unit || "")} <button class="btn small" data-save="${esc(key)}">${esc(this._t("save"))}</button>`}</span></div>`;
      } else {
        ps += `<div class="settings-line"><span class="l">${esc(label)}</span><span class="r">${this._config.read_only ? esc(it.value ? this._t("yes") : this._t("no")) : `<button class="btn small ${it.value ? "primary" : ""}" data-switch="${esc(key)}">${esc(it.value ? this._t("yes") : this._t("no"))}</button>`}</span></div>`;
      }
    }
    out.push(this._acd("plant", "mdi:tune", this._t("plant_settings"), keys.length ? String(keys.length) : "", ps, false));
    // Prognose (experimentell)
    out.push(this._acd("fcset", "mdi:chart-areaspline", this._t("fc_settings"), this._mswSlot("forecast"), this._fcSettings(), false));
    // Ereignisse
    out.push(this._acd("events", "mdi:history", this._t("events"), String(this._events.length), this._events.length ? this._events.map((e) => this._line(e.t, esc(e.text))).join("") : `<div class="hint">${esc(this._t("events_none"))}</div>`, false));
    // Darstellung: Kategorien ein/aus und Anzeige (Regelwerk 0.7); geändert wird im Karteneditor
    const c = this._config;
    const disp = TAB_ORDER.map((k) => this._line(this._t(TAB_META[k].label), c[`show_${k}`] !== false ? `<span class="ok">${esc(this._t("shown"))}</span>` : `<span class="meta">${esc(this._t("hidden"))}</span>`)).join("") +
      this._line(this._t("start_tab"), esc(this._t(TAB_META[TAB_ORDER.includes(c.default_tab) ? c.default_tab : "overview"].label))) +
      this._line(this._t("stats_period"), esc(this._t("p_" + (c.stats_period || "day")))) +
      this._line(this._t("zoom"), esc(`${Math.min(150, Math.max(50, Number(c.zoom) || 100))} %`)) +
      this._line(this._t("read_only"), esc(c.read_only ? this._t("yes") : this._t("no"))) +
      `<div class="hint">${esc(this._t("display_hint"))}</div>`;
    out.push(this._acd("display", "mdi:palette-outline", this._t("display"), "", disp, false));
    // Rückmeldung und Wunsch, alle experimentellen Funktionen, „Meine smarte Welt“ (Regelwerk 0.6, 0.9, 0.10, 0.13)
    out.push(this._acd("feedback", "mdi:message-reply-text-outline", this._t("feedback"), String(EXPERIMENTAL.length), `<div data-msw-settings></div>`, true));
    return out.join("");
  }

  /* ---------- Popup ---------- */
  /* ---------- Monats- und Jahreswerte mit Vorjahresvergleich (experimentell) ---------- */
  _ycFetch() {
    const src = this._snap.years;
    if (!src || !Object.keys(src).length || !this._hass || typeof this._hass.callWS !== "function") return;
    const key = JSON.stringify(src);
    const c = this._yc;
    if (c && c.key === key && (c.loading || Date.now() - c.ts < 600000)) return;
    const start = new Date(new Date().getFullYear() - 10, 0, 1);
    this._yc = { key, loading: true, ts: Date.now(), data: c && c.key === key ? c.data : null, error: false };
    this._hass.callWS({ type: "recorder/statistics_during_period", start_time: start.toISOString(), statistic_ids: [...new Set(Object.values(src).flat())], period: "day", types: ["change"], units: { energy: "kWh" } })
      .then((res) => { this._yc = { key, loading: false, ts: Date.now(), data: ycBuild(res, src), error: false }; this._ycV++; this._render(); })
      .catch(() => { this._yc = { key, loading: false, ts: Date.now(), data: null, error: true }; this._ycV++; this._render(); });
  }
  _ycDateFmt(opts, date) {
    let f; try { f = new Intl.DateTimeFormat(this._lang && this._lang.startsWith("sr") ? "en" : (this._lang || "en"), opts); } catch (e) { f = new Intl.DateTimeFormat("en", opts); }
    return f.format(date);
  }
  _ycDelta(r, metric) {
    if (r.delta === null) return `<span class="ycd">–</span>`;
    const up = r.delta > 0.5, down = r.delta < -0.5;
    let cls = "";
    if (metric === "solar") cls = up ? "ok" : down ? "warn" : "";
    if (metric === "grid_in") cls = up ? "warn" : down ? "ok" : "";
    const part = r.matched < r.expected;
    return `<span class="ycd ${cls}" title="${esc(this._t("yc_days", { n: r.matched }))}">${esc(`${r.delta > 0 ? "+" : ""}${this._n(r.delta, 0)} %`)}${part ? "*" : ""}</span>`;
  }
  _ycVal(sum, n, complete) {
    return n ? `${esc(this._n(sum, sum >= 100 ? 0 : 1))}${complete ? "" : "*"}` : "–";
  }
  _yearBlock() {
    const head = `<div class="section-title"><ha-icon icon="mdi:calendar-month"></ha-icon><span class="grow">${esc(this._t("yc_title"))}</span>${this._mswSlot("year_compare")}</div>`;
    const src = this._snap.years;
    const avail = YC_METRICS.filter((m) => src && src[m]);
    if (!avail.length) return `${head}<div class="hint">${esc(this._t("yc_none"))}</div>`;
    this._ycFetch();
    const c = this._yc;
    if (!c || (c.loading && !c.data)) return `${head}<div class="hint">${esc(this._t("yc_loading"))}</div>`;
    if (c.error || !c.data) return `${head}<div class="hint">${esc(this._t("yc_error"))}</div>`;
    const metric = avail.includes(this._ycMetric) ? this._ycMetric : avail[0];
    const chips = `<div class="seg wrap">${avail.map((m) => `<button data-ycmetric="${m}" class="${m === metric ? "on" : ""}">${esc(this._t("yc_" + m))}</button>`).join("")}</div>`;
    const view = this._ycView === "years" ? "years" : "months";
    const seg = `<div class="seg">${["months", "years"].map((v) => `<button data-ycview="${v}" class="${v === view ? "on" : ""}">${esc(this._t("yc_" + v))}</button>`).join("")}</div>`;
    const days = c.data[metric] || new Map();
    const years = ycYears(days);
    if (!years.length) return `${head}${chips}<div class="hint">${esc(this._t("yc_empty"))}</div>`;
    const first = [...days.keys()].sort()[0];
    const since = esc(this._t("yc_since", { d: this._ycDateFmt({ day: "numeric", month: "short", year: "numeric" }, new Date(first + "T12:00:00")) }));
    const col = this._col({ solar: "solar", home: "home", grid_in: "grid", grid_out: "success", bat_chg: "battery", bat_dis: "battery" }[metric]);
    const today = new Date();
    const body = view === "years" ? this._ycYearRows(days, years, metric, col, today) : this._ycMonthRows(days, years, metric, col, today);
    return `${head}${chips}<div>${seg}</div><div class="card2 yc">${body}<div class="ychint">${esc(this._t("yc_hint"))} ${since}.</div></div>`;
  }
  _ycMonthRows(days, years, metric, col, today) {
    const year = years.includes(this._ycSel) ? this._ycSel : years[years.length - 1];
    const i = years.indexOf(year);
    const nav = `<div class="chnav"><button class="btn small" data-ycyear="${years[i - 1] ?? ""}" ${i > 0 ? "" : "disabled"} title="${esc(this._t("yc_prev"))}">‹</button><span class="grow">${year}</span><button class="btn small" data-ycyear="${years[i + 1] ?? ""}" ${i < years.length - 1 ? "" : "disabled"} title="${esc(this._t("yc_next"))}">›</button></div>`;
    const months = Array.from({ length: 12 }, (_, m) => ({ m: m + 1, r: ycPeriod(days, year, m + 1, today) }));
    const hasPrev = months.some((x) => x.r.prevN);
    const mx = Math.max(0.001, ...months.map((x) => Math.max(x.r.sum, x.r.prev)));
    const bar = (v, n, cls) => (n ? `<i class="${cls}" style="height:${Math.max(2, (v / mx) * 100)}%;--c:${col}"></i>` : "");
    const chart = `<div class="ycbars">${months.map((x) => {
      const d = new Date(year, x.m - 1, 15);
      return `<div class="yccol" title="${esc(`${this._ycDateFmt({ month: "long" }, d)}: ${x.r.n ? this._fmt(x.r.sum, "kWh") : "–"}${x.r.prevN ? ` · ${year - 1}: ${this._fmt(x.r.prev, "kWh")}` : ""}`)}"><div class="ycpair">${hasPrev ? bar(x.r.prev, x.r.prevN, "old") : ""}${bar(x.r.sum, x.r.n, "")}</div><div class="h7day">${esc(this._ycDateFmt({ month: "narrow" }, d))}</div></div>`;
    }).join("")}</div>`;
    const legend = hasPrev ? `<div class="legend"><span class="ycold" style="--c:${col}">${year - 1}</span><span style="--c:${col}">${year}</span></div>` : "";
    const rows = months.filter((x) => x.r.n || x.r.prevN).map((x) => `<tr><td>${esc(this._ycDateFmt({ month: "short" }, new Date(year, x.m - 1, 15)))}</td><td><b>${this._ycVal(x.r.sum, x.r.n, x.r.complete && !x.r.running)}</b></td>${hasPrev ? `<td>${this._ycVal(x.r.prev, x.r.prevN, x.r.prevN >= new Date(year - 1, x.m, 0).getDate())}</td><td>${this._ycDelta(x.r, metric)}</td>` : ""}</tr>`).join("");
    const table = `<table class="yctab"><thead><tr><th>${esc(this._t("yc_month"))} (kWh)</th><th>${year}</th>${hasPrev ? `<th>${year - 1}</th><th>${esc(this._t("yc_delta"))}</th>` : ""}</tr></thead><tbody>${rows}</tbody></table>`;
    const y = ycPeriod(days, year, null, today);
    let sum = this._line(this._t("yc_total", { y: year }), `${esc(this._fmt(y.sum, "kWh"))}${y.complete && !y.running ? "" : "*"}`);
    if (y.matched) sum += this._line(this._t("yc_same", { y: year, p: year - 1 }), `${esc(this._fmt(y.cur, "kWh"))} / ${esc(this._fmt(y.old, "kWh"))} ${this._ycDelta(y, metric)}`);
    const none = hasPrev ? "" : `<div class="hint">${esc(this._t("yc_noprev", { p: year - 1 }))}</div>`;
    return `${nav}${chart}${legend}${table}${sum}${none}`;
  }
  _ycYearRows(days, years, metric, col, today) {
    const list = years.map((y) => ({ y, r: ycPeriod(days, y, null, today) }));
    const mx = Math.max(0.001, ...list.map((x) => x.r.sum));
    const rows = list.slice().reverse().map((x) => `<tr><td>${x.y}</td><td class="ycwide"><i style="width:${Math.max(2, (x.r.sum / mx) * 100)}%;--c:${col}"></i></td><td><b>${this._ycVal(x.r.sum, x.r.n, x.r.complete && !x.r.running)}</b></td><td>${this._ycDelta(x.r, metric)}</td></tr>`).join("");
    return `<table class="yctab"><thead><tr><th>${esc(this._t("yc_year"))}</th><th></th><th>kWh</th><th>${esc(this._t("yc_delta"))}</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  _popupHtml() {
    if (!this._popup || !this._snap) return "";
    const [kind, id] = this._popup.split(":");
    if (kind !== "string") return "";
    const st = this._snap.strings.find((x) => x.n === Number(id));
    if (!st) return "";
    const bat = st.role === "battery";
    const info = this._line(this._t("role"), esc(bat ? this._t("string_battery") : this._t("role_pv"))) +
      (!bat ? this._line(this._t("selected"), esc(st.selected ? this._t("yes") : this._t("no"))) : "") +
      this._line(this._t("power"), esc(this._fmt(st.power))) + this._line(this._t("voltage"), esc(this._fmt(st.voltage))) + this._line(this._t("current"), esc(this._fmt(st.current))) +
      (bat ? `<div class="hint">${esc(this._t("string_battery_hint"))}</div>` : "");
    const en = ["day", "month", "year", "total"].map((p) => num(st[p]) !== null ? this._line(this._t("p_" + p), esc(this._fmt(st[p]))) : "").join("");
    return `<div class="backdrop" data-close="1"><div class="popup" role="dialog" aria-modal="true" data-scroll="popup"><div class="head"><ha-icon icon="${bat ? "mdi:battery-charging" : "mdi:solar-panel-large"}"></ha-icon><span class="t">${esc(this._t("string_n", { n: st.n }))}</span><button class="btn small" data-close-btn="1" aria-label="${esc(this._t("close"))}">✕</button></div>${this._acd("p-info", "mdi:information-outline", this._t("info"), "", info, true)}${en ? this._acd("p-energy", "mdi:lightning-bolt", this._t("energy"), "", en, !bat) : ""}</div></div>`;
  }

  /* ---------- Ereignisse ---------- */
  _bind() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-tab]").forEach((el) => el.addEventListener("click", () => { this._tab = el.dataset.tab; this._confirm = null; this._render(); }));
    root.querySelectorAll("[data-hmetric]").forEach((el) => el.addEventListener("click", () => { this._histMetric = el.dataset.hmetric; this._render(); }));
    root.querySelectorAll("[data-ycmetric]").forEach((el) => el.addEventListener("click", () => { this._ycMetric = el.dataset.ycmetric; this._render(); }));
    root.querySelectorAll("[data-ycview]").forEach((el) => el.addEventListener("click", () => { this._ycView = el.dataset.ycview; this._render(); }));
    root.querySelectorAll("[data-ycyear]").forEach((el) => el.addEventListener("click", () => { if (el.dataset.ycyear) { this._ycSel = Number(el.dataset.ycyear); this._render(); } }));
    root.querySelectorAll("[data-period]").forEach((el) => el.addEventListener("click", () => { this._period = el.dataset.period; this._render(); }));
    root.querySelectorAll("details[data-k]").forEach((el) => el.addEventListener("toggle", () => { this._acc[el.dataset.k] = el.open; }));
    root.querySelectorAll("[data-pop]").forEach((el) => {
      el.addEventListener("click", () => { this._popup = el.dataset.pop; this._render(); });
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._popup = el.dataset.pop; this._render(); } });
    });
    const bd = root.querySelector(".backdrop");
    if (bd) {
      bd.addEventListener("click", (e) => { if (e.target === bd) { this._popup = null; this._render(); } });
      root.querySelector("[data-close-btn]").addEventListener("click", () => { this._popup = null; this._render(); });
      if (!this._escBound) {
        this._escBound = (e) => { if (e.key === "Escape" && this._popup) { this._popup = null; this._render(); } };
        window.addEventListener("keydown", this._escBound);
      }
    }
    root.querySelectorAll("[data-fccum]").forEach((el) => el.addEventListener("click", () => { this._fcCum = el.dataset.fccum === "1"; this._fcHoverIdx = null; this._render(); }));
    root.querySelectorAll("[data-gotoplant]").forEach((el) => el.addEventListener("click", () => { this._tab = "settings"; this._acc.plant = true; this._render(); }));
    root.querySelectorAll("[data-chnav]").forEach((el) => el.addEventListener("click", () => {
      const v = Number(el.dataset.chnav);
      this._chDay = v === 0 ? 0 : Math.max(-13, Math.min(0, this._chDay + v));
      this._chHoverIdx = {};
      this._render();
    }));
    root.querySelectorAll("[data-chk]").forEach((el) => el.addEventListener("click", () => {
      const k = el.dataset.chk;
      if (this._chHide.has(k)) this._chHide.delete(k); else this._chHide.add(k);
      this._render();
    }));
    root.querySelectorAll("[data-fcday]").forEach((el) => el.addEventListener("click", () => { this._fcDay = el.dataset.fcday; this._fcHoverIdx = null; this._render(); }));
    root.querySelectorAll("[data-fcseries]").forEach((el) => el.addEventListener("click", () => { this._fcSeries = el.dataset.fcseries; this._fcHoverIdx = null; this._render(); }));
    root.querySelectorAll("[data-fcset]").forEach((el) => el.addEventListener("change", () => {
      const k = el.dataset.fcset;
      this._fcDraft = { ...this._fcDraft, [k]: k === "undampened" ? el.checked : k === "low_ratio" ? Math.max(10, Math.min(100, Number(el.value) || 50)) : el.value };
      this._render();
    }));
    root.querySelectorAll("[data-fcmap]").forEach((el) => el.addEventListener("change", () => {
      this._fcDraft = { ...this._fcDraft, mapping: { ...this._fcDraft.mapping, [el.dataset.fcmap]: el.value } };
      this._render();
    }));
    root.querySelectorAll("[data-fcsave]").forEach((el) => el.addEventListener("click", async () => {
      const d = this._fcDraft;
      if (!d) return;
      await this._call("set_forecast", { source: d.source, undampened: !!d.undampened, low_ratio: Number(d.low_ratio) || 50, mapping: d.mapping });
      this._fcDraft = null;
      this._fcFetch(true);
    }));
    root.querySelectorAll("[data-act]").forEach((el) => el.addEventListener("click", () => this._act(el.dataset.act)));
    root.querySelectorAll("[data-save]").forEach((el) => el.addEventListener("click", () => {
      const key = el.dataset.save, inp = root.querySelector(`[data-num="${key}"]`);
      this._call("set_number", { setting: key, value: Number(inp.value) });
    }));
    root.querySelectorAll("[data-switch]").forEach((el) => el.addEventListener("click", () => {
      const key = el.dataset.switch, it = this._snap.settings[key];
      this._call("set_switch", { setting: key, value: !it.value });
    }));
  }

  _act(name) {
    if (name === "enable_sensors") {
      if (this._confirm !== "enable") { this._confirm = "enable"; this._render(); return; }
      this._confirm = null;
    }
    if (name === "reset_forecast") {
      if (this._confirm !== "fc_reset") { this._confirm = "fc_reset"; this._render(); return; }
      this._confirm = null;
      this._call(name, {}).then(() => this._fcFetch(true));
      return;
    }
    if (name === "refresh_forecast") { this._call(name, {}).then(() => setTimeout(() => this._fcFetch(true), 1500)); return; }
    this._call(name, {});
  }

  async _call(action, extra) {
    if (this._config.read_only) return;
    const msg = { type: `${WS}/action`, action, ...extra };
    if (this._config.entry_id) msg.entry_id = this._config.entry_id;
    try {
      const res = await this._hass.callWS(msg);
      const text = action === "enable_sensors" ? this._t("enabled_n", { n: res && res.enabled != null ? res.enabled : 0 }) : this._t("saved");
      this._notify(text, false);
    } catch (e) {
      this._notify(e && e.code === "unauthorized" ? this._t("admin_only") : `${this._t("failed")}${e && e.message ? ": " + e.message : ""}`, true);
    }
  }
  _notify(text, error) {
    this._events.unshift({ t: new Date().toLocaleTimeString(this._lang), text });
    this._events = this._events.slice(0, 30);
    this._toast = { text, error };
    this._render();
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this._toast = null; this._render(); }, 5000);
  }
}

/* ---------- Editor ---------- */
class PlenticoreManagerCardEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this._config = { ...DEFAULTS }; this._snap = null; this._unsub = null; }
  setConfig(c) { this._config = { ...DEFAULTS, ...c }; this._render(); }
  set hass(h) { const f = !this._hass; this._hass = h; if (f) { this._sub(); this._render(); } else if (this._form) this._form.hass = h; }
  disconnectedCallback() { if (this._unsub) { try { this._unsub(); } catch (e) { /* ignorieren */ } this._unsub = null; } }
  async _sub() {
    try {
      this._unsub = await this._hass.connection.subscribeMessage((ev) => {
        if (ev && ev.event === "snapshot") { this._snap = ev.data; this._renderInfo(); }
      }, { type: `${WS}/subscribe` });
    } catch (e) { /* Info bleibt leer */ }
  }
  _schema() {
    const bool = (name) => ({ name, selector: { boolean: {} } });
    const groups = [
      { name: "", type: "expandable", title: "Kategorien", expanded: true, flatten: true, schema: [
        ...TAB_ORDER.map((k) => bool(`show_${k}`)),
        { name: "default_tab", selector: { select: { mode: "dropdown", options: TAB_ORDER.map((k) => ({ value: k, label: I18N.de[TAB_META[k].label] })) } } },
      ] },
      { name: "", type: "expandable", title: "Darstellung", flatten: true, schema: [
        { name: "title", selector: { text: {} } }, bool("show_title"),
        { name: "stats_period", selector: { select: { mode: "dropdown", options: ["day", "month", "year", "total"].map((p) => ({ value: p, label: I18N.de["p_" + p] })) } } },
        { name: "zoom", selector: { number: { min: 50, max: 150, step: 5, mode: "box", unit_of_measurement: "%" } } },
      ] },
      { name: "", type: "expandable", title: "Bearbeiten", flatten: true, schema: [bool("read_only")] },
    ];
    return groups;
  }
  _label(s) {
    const L = {
      title: "Titel", show_title: "Titel anzeigen", default_tab: "Starttab", zoom: "Zoom", read_only: "Nur Lesen (keine Bedienelemente)",
      stats_period: "Standardzeitraum der Statistik",
    };
    if (s.name.startsWith("show_") && TAB_META[s.name.slice(5)]) return `Kategorie „${I18N.de[TAB_META[s.name.slice(5)].label]}“ anzeigen`;
    return L[s.name] || s.name;
  }
  _render() {
    if (!this._hass) return;
    if (!this._form) {
      this.shadowRoot.innerHTML = `<style>
        .info { padding:8px 10px; border:1px solid var(--divider-color); border-radius:8px; margin-bottom:12px; font-size:.9em; }
        .info.warn { border-color:var(--warning-color,#ff9800); }
        details.colors { border:1px solid var(--divider-color); border-radius:8px; margin-top:12px; padding:8px 12px; }
        details.colors summary { cursor:pointer; font-weight:500; }
        .crow { display:flex; align-items:center; gap:8px; margin:6px 0; }
        .crow span { flex:1; } .crow input[type=text] { width:150px; } .crow button { margin-top:8px; }
      </style><div class="info" id="info"></div><div id="formwrap"></div><div id="colors"></div>`;
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        const cfg = { ...this._config, ...e.detail.value };
        if (cfg.title === undefined) cfg.title = "";
        this._config = cfg; this._fire(cfg);
      });
      this.shadowRoot.getElementById("formwrap").appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._config;
    this._form.schema = this._schema();
    this._form.computeLabel = (s) => this._label(s);
    this._renderInfo();
    this._renderColors();
  }
  _renderInfo() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("info");
    if (!el) return;
    const s = this._snap;
    const lang = normLang(this._hass && this._hass.language);
    const t = (k) => tr(lang, k);
    let text = `${t("card")} ${CARD_VERSION}`;
    let warn = false;
    if (s) {
      text += ` · ${t("integration")} ${s.version}`;
      if (s.app && s.app.update_available) { text += ` · ${t("update_available")}: ${s.app.latest}`; warn = true; }
      else if (s.app && s.app.check_failed) text += ` · ${t("check_failed")}`;
      else text += ` · ${t("up_to_date")}`;
      if (s.version !== CARD_VERSION) { text += ` · ${t("mismatch_hint")}`; warn = true; }
    }
    el.className = `info ${warn ? "warn" : ""}`;
    el.textContent = text;
  }
  _renderColors() {
    const host = this.shadowRoot.getElementById("colors");
    const names = { tab_active: "Aktiver Tab", success: "Erfolg", warning: "Warnung", error: "Fehler", info: "Info", row_icon: "Zeilensymbole", live_banner: "Banner", solar: "Solar", battery: "Batterie", grid: "Netz", home: "Haus", forecast: "Prognose (roh)", forecast_adj: "Prognose (angepasst)", forecast_live: "Prognose (nachgeführt)" };
    const open = host.querySelector("details") ? host.querySelector("details").open : false;
    const rows = Object.entries(names).map(([k, label]) => `<div class="crow"><span>${label}</span><input type="color" data-ck="color_${k}" value="${/^#[0-9a-f]{6}$/i.test(this._config[`color_${k}`] || "") ? this._config[`color_${k}`] : "#808080"}"><input type="text" data-ck="color_${k}" data-fk="c_${k}" value="${(this._config[`color_${k}`] || "").replace(/"/g, "")}" placeholder="Theme"></div>`).join("");
    host.innerHTML = `<details class="colors" ${open ? "open" : ""}><summary>Farben</summary>${rows}<button data-reset="1">Alle Farben zurücksetzen</button></details>`;
    host.querySelectorAll("input[data-ck]").forEach((el) => el.addEventListener("change", () => {
      const v = sanitizeColor(el.value);
      const cfg = { ...this._config }; if (v) cfg[el.dataset.ck] = v; else delete cfg[el.dataset.ck];
      this._config = cfg; this._fire(cfg); this._renderColors();
    }));
    host.querySelector("[data-reset]").addEventListener("click", () => {
      const cfg = { ...this._config }; for (const k of Object.keys(cfg)) if (k.startsWith("color_")) delete cfg[k];
      this._config = cfg; this._fire(cfg); this._renderColors();
    });
  }
  _fire(cfg) { this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true })); }
}

/* Die Seitenleisten-Seite nutzt dieselben Rückmeldeknöpfe und denselben Merker (kein export nötig). */
PlenticoreManagerCard.msw = { mswMarke, MswMerker, PROJEKT, CARD_VERSION };
if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, PlenticoreManagerCard);
if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, PlenticoreManagerCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({ type: CARD_TAG, name: "Kostal Manager", description: "Kostal Plenticore: Fluss, Strings, Batterie, Statistik", preview: false });
}
console.info(`%c KOSTAL-MANAGER %c ${CARD_VERSION} `, "color:#fff;background:#f5a623;font-weight:700", "color:#f5a623;background:#222");
