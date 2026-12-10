| [🇩🇪<br>**Deutsch**](README.md) | [🇬🇧<br>**English**](README.en.md) | 🇳🇱<br>**Nederlands** |
|:-:|:-:|:-:|

[![Abonneren op YouTube](https://img.shields.io/badge/YouTube-Abonneren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Volgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Volgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Volgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lezen-3b6642)](https://meinesmartewelt.de)
[![Steunen](https://img.shields.io/badge/Steunen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Kostal Manager](docs/images/kostal-manager.webp)

# Kostal Manager

📖 Blogbericht: link volgt zodra het is gepubliceerd.

Kaart en sensoren voor de Kostal PLENTICORE plus, gebouwd op de **officiële** Home Assistant-integratie "Kostal Plenticore Solar Inverter". De manager opent geen tweede verbinding met de omvormer. Hij leest de entiteiten van de officiële integratie, toont alleen sensoren met waarden, berekent de zonneproductie uit de strings die je kiest en voegt een visuele statistiekcategorie toe. Optioneel leest hij een KOSTAL Smart Energy Meter (KSEM) via Modbus TCP.

> **Versie 1.1.0 (eerste reguliere versie).** Tot nu toe is alles alleen getest met testgegevens en gesimuleerde interfaces, niets op een echte installatie. Zie [Bekende beperkingen](#bekende-beperkingen) en [EXPERIMENTELL.md](EXPERIMENTELL.md) (Duits).

Deze Nederlandse README is een volledige vertaling van de Duitse (niet gecontroleerd door moedertaalsprekers).

## Functies

- **Geen prefix nodig:** de entiteiten van de Kostal-configuratie worden via het entiteitenregister gevonden.
- **Alleen sensoren met waarden:** een ontbrekende waarde of uitgeschakelde entiteit wordt niet getoond. Een ontbrekende waarde wordt nooit als 0 getoond.
- **Strings kiezen:** in het installatiedialoog en in de opties bepaal je welke van de drie DC-ingangen PV-strings zijn en welke de batterij is (standaard: string 1 en 2 zijn PV, ingang 3 is de batterij). De batterij-ingang telt nooit als PV.
- **Nieuwe sensoren:** zonnevermogen van de gekozen strings, zonneproductie (vandaag, maand, jaar, totaal), PV-aandeel in huisverbruik, netsaldo.
- **Categorieën (tabs):** overzicht met energiestroom, strings, batterij, statistiek, KSEM, instellingen. Elke categorie kan in de editor aan- en uitgezet worden. Bij weinig ruimte toont de tabbalk alleen pictogrammen, zonder schuifbalk.
- **Visuele statistiek:** periode vandaag, maand, jaar of totaal; ringdiagram "Waar komt de stroom vandaan?", metertjes voor autarkie, eigenverbruik en PV-aandeel, balken voor energiebalans, opwek per string en batterij-energie.
- **Installatie-instellingen:** minimale laadtoestand, minimaal huisverbruik voor ontladen en batterijstrategie zijn aan te passen (alleen beheerders, niet in `read_only`-modus).
- **KSEM:** De KOSTAL Smart Energy Meter wordt via Modbus TCP gelezen (alleen lezen, eigen adres, niet dat van de omvormer). Eén adres in de installatie of opties is genoeg, de categorie *KSEM* en de sensoren `ksem_*` verschijnen dan vanzelf. Deze functie is **niet** experimenteel, maar nog niet op een echte installatie gecontroleerd.
- **Experimenteel (actief en gemarkeerd):** staafdiagram van 7 dagen in de statistiek, eigen pagina "Kostal Manager" in de zijbalk en een geschat batterijrendement. Ze staan altijd aan en dragen de oranje badge "Experimenteel". Beweeg er met de muis over (tik op de telefoon) en meld met ✓ dat het werkt of met ✕ een probleem.
- **Feedback en "Meine smarte Welt":** de tab *Instellingen* bevat "Feedback geven", "Wens voorstellen", de lijst van alle experimentele functies en de links naar YouTube, Facebook, Instagram, TikTok, GitHub, blog, ticketsysteem en "Steunen".
- Meertalig (Duits, Engels, Nederlands) in installatie, entiteiten en kaart.

## Nieuw in 1.1.0

- Experimentele functies staan nu **altijd aan** en worden alleen gemarkeerd. De hoofdschakelaar "Experimentele functies tonen", de afzonderlijke schakelaars in de opties en de kaartsleutel `show_experimental` vervallen. Eerder opgeslagen waarden storen niet; ze worden genegeerd.
- Badge "Experimenteel" met groen vinkje (werkt) en rood kruis (probleem melden) op elke plek waar een experimentele functie wordt getoond, ook in de kopbalk van de zijbalkpagina. Na je feedback verdwijnt de badge daar tot de volgende versie. In de lijst bij de instellingen blijft de functie staan met de vermelding "Feedback gegeven".
- Tab *Instellingen*: nieuwe onderdelen "Weergave" (welke categorieën de kaart toont) en "Feedback en wensen" (feedback, wens, alle experimentele functies, "Meine smarte Welt").
- Installatie en opties tonen een korte tip met abonneerlink, "Steunen" en feedback.

## Opgenomen sinds 1.0.0b1

Eerste uitgave (voorversie). Alles is nieuw.

## Afbeeldingen

De afbeeldingen tonen **testgegevens**, geen echte installatie. Getoonde versie: 1.0.0b2 (zonder de badges en het onderdeel "Feedback en wensen" uit 1.1.0).

| | |
|---|---|
| ![Overzicht met energiestroom (testgegevens)](docs/images/karte-uebersicht.webp) | ![Statistiek (testgegevens)](docs/images/karte-statistik.webp) |
| ![Strings (testgegevens)](docs/images/karte-strings.webp) | ![Batterij (testgegevens)](docs/images/karte-batterie.webp) |
| ![KSEM (testgegevens)](docs/images/karte-ksem.webp) | ![Instellingen (testgegevens)](docs/images/karte-einstellungen.webp) |
| ![Diagram van 7 dagen, experimenteel (testgegevens)](docs/images/karte-7tage.webp) | ![Smalle kaart met pictogram-tabs (testgegevens)](docs/images/karte-schmal.webp) |

## Vereisten

- Home Assistant 2025.6 of nieuwer (alleen getest met 2026.2.3).
- De officiële integratie **Kostal Plenticore Solar Inverter** is ingesteld.
- De sensoren die je wilt zien zijn ingeschakeld. De officiële integratie laat de meeste sensoren uitgeschakeld. De manager kan ze met één knop inschakelen (tab Instellingen, alleen beheerders).
- Optioneel voor KSEM: Modbus TCP ingeschakeld op de KSEM (poort 502, onversleuteld). De KSEM heeft een eigen IP-adres.

## Installatie

**HACS:** HACS → Aangepaste repositories → `https://github.com/Meine-smarte-Welt/kostal_manager` → categorie *Integratie* → installeren → Home Assistant herstarten. HACS toont voorversies alleen als "Bètaversies tonen" aan staat.

**Handmatig:** kopieer de map `custom_components/kostal_manager` naar `config/custom_components/` en herstart Home Assistant.

Laad daarna de browser opnieuw (Ctrl+F5). De kaartresource wordt automatisch geregistreerd (in Lovelace-YAML-modus moet je hem zelf toevoegen: `/kostal_manager_files/kostal-manager-card.js`, type *JavaScript-module*).

## Instellen

1. Instellingen → Apparaten & services → Integratie toevoegen → **Kostal Manager**.
2. Zijn er meerdere Kostal-configuraties, kies de juiste.
3. Kies de PV-strings en de ingang van de batterij.
4. Optioneel: voer het adres van je KSEM in (leeg laten als je er geen hebt). Poort, unit-ID en interval kun je later in de opties wijzigen.
5. Kaart toevoegen: dashboard bewerken → kaart toevoegen → **Kostal Manager**.
6. Zegt de kaart "Nog geen waarden", open dan de tab *Instellingen* en schakel de uitgeschakelde sensoren in.

Opties (tandwiel van de integratie): strings wijzigen, daarna KSEM (adres, poort, unit-ID, interval). Sinds 1.1.0 is er geen dialoog voor experimentele functies meer; ze staan altijd aan.

## De kaart

```yaml
type: custom:kostal-manager-card
title: Zonnepanelen
default_tab: overview
stats_period: day
show_strings: true
```

Meer voorbeelden staan in `examples/`. Alle sleutels:

| Sleutel | Standaard | Betekenis |
|---|---|---|
| `title` / `show_title` | `Kostal Manager` / `true` | Kop (leeg = geen) |
| `entry_id` | – | Alleen bij meerdere manager-items |
| `show_overview`, `show_strings`, `show_battery`, `show_stats`, `show_ksem`, `show_settings` | `true` | Categorieën tonen/verbergen (minstens één blijft zichtbaar) |
| `default_tab` | `overview` | Starttab |
| `stats_period` | `day` | `day`, `month`, `year`, `total` |
| `zoom` | `100` | 50 tot 150 procent |
| `read_only` | `false` | Verbergt alle bedieningselementen |
| `show_experimental` | – | Vervallen sinds 1.1.0. Een opgeslagen waarde wordt genegeerd; experimentele functies zijn altijd zichtbaar. |

De tab *KSEM* is altijd zichtbaar. Zonder KSEM-adres legt hij uit wat je moet invoeren. Het diagram van 7 dagen (experimenteel) staat altijd onderaan in de statistiek. Het leest de langetermijnstatistiek van Home Assistant (recorder) en heeft ingeschakelde energietellers van de Kostal-integratie nodig.

## Kleuren

Alle kleuren zijn per kaart in te stellen (editorgedeelte "Kleuren" of YAML). Toegestaan: hex, `rgb()`, `hsl()` en `var(--…)`. Ongeldige waarden worden genegeerd.

| Sleutel | Werking |
|---|---|
| `color_tab_active` | Actieve tab, hoofdknoppen |
| `color_success`, `color_warning`, `color_error`, `color_info` | Statuskleuren |
| `color_row_icon`, `color_live_banner` | Pictogrammen, banner |
| `color_solar`, `color_battery`, `color_grid`, `color_home` | Energiestroom en statistiek |
| `color_icon_<categorie>` | Pictogramkleur per tab (`overview`, `strings`, `battery`, `stats`, `ksem`, `settings`) |

## Services

De manager heeft geen eigen services. Acties lopen via de kaart (alleen beheerders).

## Gebeurtenissen

Er worden geen Home Assistant-gebeurtenissen afgevuurd. De tab Instellingen houdt een logboek bij van acties sinds het laden van de kaart.

## Sensoren

| Sensor | Eenheid | Opmerking |
|---|---|---|
| Zonnevermogen (gekozen strings) | W | Som van de gekozen PV-strings |
| Zonneproductie vandaag / maand / jaar / totaal | kWh | Som van de opbrengsttellers van de gekozen strings |
| PV-aandeel in huisverbruik vandaag / totaal | % | Verbruik uit zon gedeeld door huisverbruik |
| Netsaldo vandaag (teruglevering min afname) | kWh | |
| Batterijrendement (geschat) | % | experimenteel |
| `ksem_*`: netvermogen, frequentie, per fase spanning, stroom, vermogen, teller afname en teruglevering (alleen met KSEM-adres) | W, Hz, V, A, kWh | niet gecontroleerd |

Ontbreekt een invoerwaarde, dan is de sensor "niet beschikbaar" in plaats van 0. De waarde "Energy Yield" in de officiële integratie is **niet** de zonneproductie; de manager berekent die daarom uit de strings.

## Versieweergave en updatemelding

De versie staat in de tab *Instellingen* (accordeon "App-versie"), bovenaan de kaarteditor en in het optiesdialoog. Bij het starten en daarna elke 12 uur vraagt de manager GitHub om de nieuwste versie. Een nieuwe versie wordt oranje gemarkeerd, net als verschillende versies van kaart en integratie (browsercache). Is GitHub onbereikbaar, dan staat er "Controle niet mogelijk"; de kaart blijft gewoon werken.

## Instellingen

De tab *Instellingen* (tandwiel) bevat: app-versie, verbinding (gevonden en uitgeschakelde sensoren, gekozen strings, knop om ze in te schakelen met bevestiging in twee klikken), installatie-instellingen, gebeurtenissen, weergave (welke categorieën deze kaart toont; wijzigen in de kaarteditor) en "Feedback en wensen" met de lijst van alle experimentele functies en het onderdeel "Meine smarte Welt".

## Beveiliging

- Schrijvende acties (sensoren inschakelen, installatie-instellingen wijzigen) alleen voor beheerders. De backend staat alleen entiteiten toe die de manager zelf aan de Kostal-integratie heeft gekoppeld en controleert waardebereiken.
- Alle teksten in de kaart worden geëscaped, kleurwaarden lopen via een allowlist.
- De manager zelf stuurt niets het internet op behalve de versievraag aan `api.github.com`. Feedback uit de kaart gaat alleen na jouw klik naar `feedback.meinesmartewelt.de` (zie privacy).
- De KSEM wordt alleen gelezen (Modbus-functie 0x03).

## Feedback en privacy

- Feedback gaat naar `https://feedback.meinesmartewelt.de/`. Er wordt **alleen na jouw klik** op "Versturen" verzonden.
- Het groene vinkje stuurt project, versie, functiesleutel en de Home Assistant-versie. Het venster toont eerst precies deze gegevens.
- Het rode kruis, "Feedback geven" en "Wens voorstellen" openen de pagina in een venster. **De pop-up laadt de pagina op feedback.meinesmartewelt.de pas na een klik.** Daar kun je tekst en afbeeldingen toevoegen.
- Er worden geen namen, entiteit-ID's, adressen of logboeken automatisch meegestuurd.
- Of je al feedback over een functie hebt gegeven, onthoudt Home Assistant in je gebruikersgegevens (`frontend/user_data`, sleutel `kostal_manager_feedback`), alleen voor de huidige versie.
- Persoonlijke hulp krijg je via het ticketsysteem: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).
- Alle functies blijven zonder abonnement, volgen of donatie bruikbaar.

## Bekende beperkingen

- **Niet op echte hardware getest.** Getest met testgegevens, een gesimuleerde Modbus-server en Home Assistant-testfixtures (HA 2026.2.3); de kaart in Chromium met voorbeeldgegevens.
- De koppeling van Kostal-entiteiten gebruikt genormaliseerde namen (bijv. `dc1_power`, `battery_soc`). Of dat bij jouw installatie en taal elke sensor raakt, is niet getest. Vindt de manager een sensor niet, dan wordt die niet getoond.
- De officiële integratie leest instellingswaarden slechts ongeveer elke 5 minuten.
- Of het inschakelen van uitgeschakelde sensoren de Kostal-integratie vanzelf herlaadt, is niet getest. Herlaad hem anders via zijn menu.
- De zijbalkpagina (experimenteel) toont dezelfde kaart als volledige pagina. Sinds 1.1.0 is ze altijd geregistreerd, zichtbaar voor alle gebruikers en verschijnt ze na het herstarten of herladen van de integratie; wijzigen blijft voorbehouden aan beheerders.
- KSEM: alleen poort 502 zonder TLS, de unit-ID is onduidelijk (standaard 1), alleen gedocumenteerde registers worden gelezen.
- De feedbackroute (vinkje, kruis, markering) is alleen getest met een nagebootste feedbackpagina en nep-gebruikersgegevens van Home Assistant in de browser, niet met de echte feedback.meinesmartewelt.de.
- De vertalingen (Duits, Engels, Nederlands) zijn niet door moedertaalsprekers gecontroleerd.
- De schermafbeeldingen tonen testgegevens.

## Problemen oplossen

- **"Nog geen waarden":** sensoren van de Kostal-integratie zijn uitgeschakeld. Tab *Instellingen* → "Uitgeschakelde sensoren inschakelen", daarna enkele seconden wachten.
- **Onbekende kaart:** browsercache wissen (Ctrl+F5); in YAML-modus de resource handmatig toevoegen.
- **KSEM vraagt om een adres:** voer het KSEM-adres in bij de opties van de integratie (Modbus TCP moet op de KSEM aan staan).
- **Diagram van 7 dagen leeg:** het heeft ingeschakelde energietellers van de Kostal-integratie en de langetermijnstatistiek van Home Assistant nodig.
- **KSEM "modbus_exception_…":** probeer een andere unit-ID in de opties.
- **Diagnose:** Instellingen → Apparaten & services → Kostal Manager → diagnose downloaden (zonder adressen en entiteits-ID's).

## Versiegeschiedenis

| Versie | Wijziging |
|---|---|
| **1.1.0** | Experimentele functies altijd aan en gemarkeerd (schakelaars `experimental_enabled`, `exp_*`, `show_experimental` vervallen); badge met groen vinkje en rood kruis op elke plek en in de kopbalk van de zijbalkpagina, verborgen na feedback; tab *Instellingen* met "Weergave" en "Feedback en wensen" (lijst van alle experimentele functies, "Meine smarte Welt"); abonneer- en steuntip in installatie, opties en README. |
| **1.0.0b2** | Nieuw pictogram voor integratie (`brand/`), kaart en zijbalkpagina. Geen functiewijziging. |
| **1.0.0b1** | Eerste uitgave (voorversie): koppeling van Kostal-entiteiten, stringkeuze, kaart met overzicht, strings, batterij, statistiek, instellingen; KSEM via Modbus (niet experimenteel, niet gecontroleerd), tabbalk zonder schuifbalk; experimenteel: diagram van 7 dagen, zijbalkpagina, geschat batterijrendement. |

## Bestandsintegriteit

De `.py`-, `.js`- en `.yaml`-bestanden dragen in regel 1 hun SHA-256-controlesom (inhoud vanaf regel 2). Controleren: `tail -n +2 bestand.py | sha256sum`. Voor JSON-bestanden (geen opmerkingen mogelijk) geldt deze tabel (SHA-256 van het volledige bestand):

| Datei | SHA-256 |
|---|---|
| `hacs.json` | `d448c6dd7a98d8741a9fdcf500def761d4824c3b18c4a269246616f0c4f27a79` |
| `custom_components/kostal_manager/manifest.json` | `702535dc1bb4891ac6c1bd571b9476c73c778a0aeccaa9d492d513a72b8af451` |
| `custom_components/kostal_manager/strings.json` | `813e68edb65fb1121baded32f049f046aba87f9dbf494ec414694a2f3d78a312` |
| `custom_components/kostal_manager/icons.json` | `ec9720e4d2be322a2f1a8cd5485d2360bc97dce15ef0f896686b679507b9427e` |
| `custom_components/kostal_manager/translations/de.json` | `813e68edb65fb1121baded32f049f046aba87f9dbf494ec414694a2f3d78a312` |
| `custom_components/kostal_manager/translations/en.json` | `3e49e136e57208c64695033a78c59306c7346181a0bca4092f600e069ef1cfca` |
| `custom_components/kostal_manager/translations/nl.json` | `3e0a05507a9505bce7ddd7454edc1d80ffc2568fc89a838acf955471b04f5a55` |

## Licentie

MIT, zie [LICENSE](LICENSE).
