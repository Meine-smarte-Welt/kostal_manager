# Experimentelle Funktionen – Kostal Manager

Stand: 2026-12-10 · Version: 1.1.0

Diese Funktionen sind **noch nicht bestätigt**. Seit 1.1.0 sind sie immer aktiv und mit dem Badge „Experimentell“ gekennzeichnet; die früheren Schalter (`experimental_enabled`, `exp_*`, `show_experimental`) entfallen.
Funktioniert eine davon bei dir (oder nicht)? Fahr in der Karte mit der Maus über „Experimentell“ (am Handy antippen) und wähle ✓ oder ✕, oder öffne ein Issue: https://github.com/Meine-smarte-Welt/kostal_manager/issues

Hinweis zur Einstufung: Alles wurde nur gegen Testdaten und simulierte Schnittstellen geprüft, nichts an einer echten Anlage. Eine Funktion gilt erst als geprüft, wenn Thorsten ihre Funktion an echter Hardware bestätigt hat oder eine Rückmeldung „funktioniert“ ohne offenen Fehler vorliegt (Regelwerk 0.12).

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| 7-Tage-Balkendiagramm in der Statistik | `history7` | 1.0.0b1 | Neu gebaut, nur gegen einen simulierten Verlauf und Browsertests geprüft, nicht gegen die echte Langzeitstatistik. | 1. Statistik-Tab öffnen: unten sieben Balken mit Wochentagen. 2. Werte mit dem Energie-Dashboard von Home Assistant vergleichen (Solar, Verbrauch, Netzbezug, Einspeisung). 3. Tage ohne Daten müssen als „–“ erscheinen, nicht als 0. | – | offen |
| Eigene Seite „Kostal Manager“ in der Seitenleiste | `panel` | 1.0.0b1 | Neu gebaut, nur gegen eine nachgebildete Home-Assistant-Umgebung geprüft, nicht in einem echten Frontend. Seit 1.1.0 immer eingetragen. | 1. Nach dem Update Home Assistant neu starten, Browser neu laden (Strg+F5): Menüpunkt „Kostal Manager“ in der Seitenleiste. 2. Seite öffnen: Karte als Vollbild, Badge „Experimentell“ in der Kopfzeile. 3. Auf dem Handy öffnet der Menüknopf die Seitenleiste. 4. Als Nicht-Administrator: Seite sichtbar, keine Bedienelemente zum Ändern wirksam. | – | offen |
| Geschätzter Batteriewirkungsgrad | `efficiency` | 1.0.0b1 | Eigene Näherung (Entladen geteilt durch Geladen seit Beginn). Die Zähler der Kostal-Integration sind nicht gegengeprüft. Seit 1.1.0 ist der Sensor immer angelegt. | 1. Sensor „Batteriewirkungsgrad (geschätzt)“ und Wert im Statistik-Tab (Batterie-Energie) prüfen. 2. Plausibel sind etwa 85 bis 97 Prozent. 3. Abweichungen mit den Gesamtzählern der Kostal-Integration vergleichen. | – | offen |

## Nicht experimentell, aber ungeprüft

Der Kern (Zuordnung der Kostal-Entitäten, Strings, Übersicht, Statistik, Einstellungen) ist **nicht** als experimentell geführt. Er ist trotzdem an keiner echten Anlage getestet. Das ist eine Ausnahme von Regelwerk 12, Teil C Abschnitt 1 (im Zweifel experimentell) und Teil 0.10 Punkt 3 und braucht Thorstens Entscheidung.

### KSEM über Modbus TCP (auf Wunsch von Thorsten nicht experimentell)

Der KSEM wird gelesen, sobald eine Adresse eingetragen ist (Kategorie „KSEM“ und Sensoren `ksem_*`). Thorsten hat entschieden, dass diese Funktion nicht experimentell geführt wird. Sie ist trotzdem **nicht an einem echten KSEM geprüft**: nur gegen einen simulierten Modbus-Server getestet, Register stammen aus der Schnittstellenbeschreibung, die Unit-ID ist ungeklärt (Standard 1).

Zu prüfen: 1. Modbus TCP am KSEM aktivieren (Port 502, ohne TLS). 2. Adresse in den Optionen eintragen. 3. Kategorie „KSEM“: Netzleistung, Frequenz, Spannung, Strom und Zähler mit dem Display oder der Weboberfläche des KSEM vergleichen. 4. Bei „modbus_exception_…“ eine andere Unit-ID probieren und das Ergebnis melden.

## Geprüft (Historie)

| Funktion | Geprüft am | In Version | Bestätigt von |
|---|---|---|---|
| – | – | – | – |
