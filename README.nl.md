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

## Nieuw in 1.4.0

**Bijsturen met het huidige uur (experimenteel).** De manager vergelijkt de opwek in het lopende uur met wat de aangepaste voorspelling tot nu toe verwachtte. De kaart toont het verschil en de grafiek van vandaag krijgt een lijn "Bijgestuurd" voor de rest van de dag.

- Maximaal 80 % van de afwijking wordt overgenomen; twee uur vooruit nog de helft daarvan.
- In de eerste 15 minuten van een uur telt het vorige uur nog, met minder gewicht.
- Niet bijsturen bij een te kleine voorspelling, ontbrekende waarden of herkende afregeling.
- *Voorspelling*, *Aangepast*, het leren en de tegel in het overzicht blijven gelijk.
- Twee nieuwe sensoren: afwijking van het huidige uur en bijgestuurde voorspelling vandaag.

Of de voorspelling hierdoor nauwkeuriger wordt, is nog niet gemeten.

## Nieuw in 1.3.1

- **Opgelost:** In de grafiek *Stroom* toonde de zonnebalk de totale opwek, terwijl het laden van de batterij ook eronder stond. Nu toont hij alleen de direct in huis gebruikte zonnestroom; de tooltip toont de opwek.
- **Opgelost:** De aslabels van de prognosegrafiek waren verkeerd afgerond.
- **Opgelost:** De lijn in de energiestroom liep door het label "Zon".
- **Verbeterd:** Teruglevering en batterij laden hebben lichte punten in de legenda, zoals de balken.

## Nieuw in 1.3.0

- **Maanden en jaren (experimenteel):** Het tabblad *Statistiek* toont opwek, verbruik, netafname, teruglevering en het laden en ontladen van de batterij per maand en per jaar.
- **Vorig jaar:** Zijn er waarden van het vorige jaar, dan staan die ernaast met het verschil in procenten. Alleen dagen met waarden in beide jaren worden vergeleken, zonder vandaag.
- De waarden komen uit de langetermijnstatistiek van Home Assistant en gaan zo ver terug als daar is vastgelegd.

## Nieuw in 1.2.0

- **Zonnevoorspelling (experimenteel):** nieuwe tab *Voorspelling*. Is **Solcast** ([ha-solcast-solar](https://github.com/BJReplay/ha-solcast-solar)) of **Forecast.Solar** ([Home Assistant](https://www.home-assistant.io/integrations/forecast_solar)) ingesteld, dan toont de kaart de voorspelling voor vandaag en morgen als grafiek in halfuurstappen, met bereik 10–90 % (alleen Solcast), aangepaste voorspelling, tot nu toe opgewekt vermogen en een lijn voor "nu". Aanwijzen of aantikken toont de waarden per half uur.
- **Strings apart en samen:** bij installaties met twee windrichtingen wijs je elke PV-string aan zijn dak toe (Instellingen › Voorspelling of de opties). De tab toont dan "Totaal" en elke string apart.
- **Dagvergelijking en leren (experimenteel):** aan het eind van de dag vergelijkt de manager de ochtendvoorspelling met de werkelijke opbrengst (per string en totaal). Daaruit leert hij een correctiefactor voor jouw locatie en past die toe op de voorspelling voor de volgende dag, plus aparte factoren voor heldere, wisselvallige en bedekte dagen en voor ochtend, middag en namiddag. De nauwkeurigheid (afwijking ruw tegenover aangepast, teruggerekend over de laatste 14 dagen) staat onder "Nauwkeurigheid en leren". De manager wijzigt **niets** in Solcast of Forecast.Solar.
- **Bron te kiezen:** Instellingen › Voorspelling: Automatisch (Solcast voorrang), Solcast, Forecast.Solar of Uit.
- **Nieuwe sensoren** (alleen met voorspelling): voorspelling vandaag/morgen (ruw en aangepast), correctiefactor en nauwkeurigheid, per string aangepaste voorspelling en factor.
- **Voorspellingstegel (experimenteel):** in het overzicht in één oogopslag: dagvoorspelling, tot nu toe opgewekt en rest van de dag, plus de aangepaste waarde voor morgen.
- **Batterijtip (experimenteel):** valt de aangepaste opbrengst voor morgen onder een drempel (standaard 50 % van het gemiddelde van de laatste maximaal 7 dagen, instelbaar bij Instellingen › Voorspelling), dan toont de kaart een tip voor een hoger minimaal laadniveau. **Er wordt niets automatisch aangepast.** Voor eigen automatiseringen zijn er de sensoren "Voorspelling morgen (beoordeling)" (low/normal/high), "Voorspelling morgen (verhouding)" in % en "Voorspelling rest vandaag".
- **Herkenning van afregeling (experimenteel):** tijdvakken waarin de opbrengst tegen een bovengrens aan zit terwijl de voorspelling blijft stijgen (terugleverlimiet, volle batterij) tellen niet mee bij het leren en worden in de grafiek gearceerd. Dit is een benadering (zie "Voorspelling in detail").
- **Weerklassen:** in plaats van "zonnig/bewolkt" nu heldere, wisselvallige en bedekte dagen, elk met een eigen factor.
- **Schakelaar "Totaal (kWh)"** in de voorspellingsgrafiek: vermogen of cumulatieve energie.
- **Statistiektab (experimenteel):** voorspelling tegenover opbrengst als weekoverzicht (7 dagen), diagram "Stroom" (energie per uur zoals in het Energie-dashboard, met dagverbruik) en "Vermogensprofiel" (zon, huis, net, batterij over de dag, gemiddelden per 5 minuten). Dagen kunnen terugbladerd worden, legenda-chips verbergen reeksen. Beide diagrammen lezen de langetermijnstatistieken van Home Assistant via de ingeschakelde Kostal-sensoren.
- **Opgelost:** de pagina sprong omhoog bij het verversen van de kaart. De tab *Instellingen* kon ontbreken bij weinig ruimte na het openen van *Statistiek*.
- **Verbeterd:** open kaarten verbinden zich vanzelf opnieuw als de integratie herlaadt.

## Voorspelling in detail

- **Geen eigen aanvragen.** De manager leest wat Solcast of Forecast.Solar al hebben geladen (Solcast: actie `solcast_solar.query_forecast_data`; Forecast.Solar: de energie-interface). Je API-quotum blijft onaangeroerd.
- **Raster:** 48 halve uren per dag in lokale tijd. Forecast.Solar zonder API-sleutel levert alleen uurwaarden; die worden over halve uren verdeeld.
- **Ochtendvoorspelling:** wordt bijgewerkt tot het eerste productieve half uur en daarna bevroren. Alleen die stand wordt later met de opbrengst vergeleken. Een dag die pas na zonsopgang wordt vastgelegd (bijv. na een herstart) telt niet mee voor het leren.
- **Opbrengst:** uit de daagteller per string (`energy_pv<n>_day`), anders uit het opgetelde DC-vermogen. Vóór 03:00 wordt niets vastgelegd; dagen met tijdomschakeling tellen niet.
- **Leren:** gewogen naar energie, oudere dagen tellen minder (0,94 per dag). De factor ligt tussen 0,4 en 1,6 en werkt over 10 geldige dagen geleidelijk volledig. Uitschieters worden pas vanaf 7 dagen en bij zeer grote afwijking weggelaten. De eerste leerwaarden komen op zijn vroegst na twee dagen.
- **Totaal:** zijn alle gekozen PV-strings aan een dak toegewezen, dan is het totaal de som van de strings; anders de totaalwaarde van de bron. Bij Forecast.Solar zijn strings alleen apart te tonen als elk dak een eigen Forecast.Solar-item is (de integratie voegt meerdere vlakken samen in één item en levert alleen het totaal).
- **Solcast-demping:** Solcast kan zelf dempen (handmatig of automatisch). De manager leert dan op de gedempte waarden. "Ongedempte Solcast-waarden gebruiken" leest de ruwe waarden.
- **Afregeling:** een tijdvak wordt herkend als de opbrengst minstens 3 tijdvakken tegen het dagmaximum (±5 %) aan zit, de voorspelling meer dan 12 % hoger ligt en het verschil blijft groeien ("batterij vol" helpt). Dit is een benadering, alleen getest op gesimuleerde verlopen. Een overal te hoge voorspelling (bewolking) geldt bewust niet als afregeling. Herkende tijdvakken zijn in de grafiek gemarkeerd en tellen niet mee bij het leren.
- **Weerklassen:** zonder bewolkingssensor worden dagen ingedeeld naar de verhouding van de voorspelling tot de helderste recente dagen (helder ≥ 70 %, bedekt < 35 %, anders wisselvallig).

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
- Optioneel voor de voorspelling: **Solcast** (ha-solcast-solar, gecontroleerd tegen de broncode van versie 4.7.0) of de Home Assistant-integratie **Forecast.Solar**. Wordt die na de manager geïnstalleerd, herlaad de integratie dan één keer zodat de voorspellingssensoren worden aangemaakt.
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
| `color_forecast`, `color_forecast_adj`, `color_forecast_live` | Voorspelling ruw, voorspelling aangepast, bijgestuurde voorspelling |
| `color_icon_<categorie>` | Pictogramkleur per tab (`overview`, `strings`, `battery`, `stats`, `forecast`, `ksem`, `settings`) |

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
| Zonnevoorspelling vandaag / morgen, ruw en aangepast; correctiefactor; nauwkeurigheid (14 dagen), ruw en aangepast | kWh, %, – | experimenteel, alleen met voorspellingsbron; per gekozen string ook aangepaste voorspelling en factor |
| Afwijking van het huidige uur; bijgestuurde zonnevoorspelling vandaag | kWh | experimenteel, alleen met voorspellingsbron |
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
| **1.4.0** | Nieuw (experimenteel): voorspelling bijsturen met de afwijking van het huidige uur, met grafieklijn en twee sensoren. |
| **1.3.1** | Opgelost: stroomgrafiek toonde het laden dubbel; aslabels en lijn in de energiestroom. |
| **1.3.0** | Nieuw (experimenteel): maand- en jaarwaarden vergeleken met het vorige jaar in het tabblad *Statistiek*. |
| **1.2.0** | Nieuw (experimenteel): tab *Voorspelling* met Solcast en Forecast.Solar als grafiek, per string en totaal; dagvergelijking en geleerde aanpassing voor de volgende dag; nauwkeurigheid; bron te kiezen in Instellingen; voorspellingssensoren. Opgelost: pagina sprong omhoog; tab *Instellingen* kon ontbreken. Verbeterd: kaarten verbinden zich opnieuw na herladen van de integratie. |
| **1.1.0** | Experimentele functies altijd aan en gemarkeerd (schakelaars `experimental_enabled`, `exp_*`, `show_experimental` vervallen); badge met groen vinkje en rood kruis op elke plek en in de kopbalk van de zijbalkpagina, verborgen na feedback; tab *Instellingen* met "Weergave" en "Feedback en wensen" (lijst van alle experimentele functies, "Meine smarte Welt"); abonneer- en steuntip in installatie, opties en README. |
| **1.0.0b2** | Nieuw pictogram voor integratie (`brand/`), kaart en zijbalkpagina. Geen functiewijziging. |
| **1.0.0b1** | Eerste uitgave (voorversie): koppeling van Kostal-entiteiten, stringkeuze, kaart met overzicht, strings, batterij, statistiek, instellingen; KSEM via Modbus (niet experimenteel, niet gecontroleerd), tabbalk zonder schuifbalk; experimenteel: diagram van 7 dagen, zijbalkpagina, geschat batterijrendement. |

## Bestandsintegriteit

De `.py`-, `.js`- en `.yaml`-bestanden dragen in regel 1 hun SHA-256-controlesom (inhoud vanaf regel 2). Controleren: `tail -n +2 bestand.py | sha256sum`. Voor JSON-bestanden (geen opmerkingen mogelijk) geldt deze tabel (SHA-256 van het volledige bestand):

| Datei | SHA-256 |
|---|---|
| `hacs.json` | `d448c6dd7a98d8741a9fdcf500def761d4824c3b18c4a269246616f0c4f27a79` |
| `custom_components/kostal_manager/manifest.json` | `23c643c4d636a3407032d3bcac81f855c1f303672acd3d10b6b8d24d07ffc8ab` |
| `custom_components/kostal_manager/strings.json` | `e71cf68f238f97b2fda366e1fc326ce54d3c797a4a829fd8cfe1d808b6aedcae` |
| `custom_components/kostal_manager/icons.json` | `ec9720e4d2be322a2f1a8cd5485d2360bc97dce15ef0f896686b679507b9427e` |
| `custom_components/kostal_manager/translations/de.json` | `e71cf68f238f97b2fda366e1fc326ce54d3c797a4a829fd8cfe1d808b6aedcae` |
| `custom_components/kostal_manager/translations/en.json` | `bac63b7c0fa435fd55c143dce5c204b61eefbf1aac7cdf276ca8cd83fef01453` |
| `custom_components/kostal_manager/translations/nl.json` | `574135413f50638ec8a14e553fc60093cfc016babdb4b0db2286867a6b007022` |

## Licentie

MIT, zie [LICENSE](LICENSE).
