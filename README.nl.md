# Evohome Cards

*English: [README.md](README.md)*

Dashboardkaarten voor Home Assistant en evohome:

- **Evohome zone**: een tegel per zone (hieronder). Heeft alleen de eigen
  evohome-integratie van Home Assistant nodig.
- **Evohome weekly schedule** en **Evohome log**: het weekschema en het
  logboek van de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome),
  in een dashboardtab (zie [verderop](#weekschema-en-logboek)).

## Evohome zone

Een tegel die een evohome-zone in één oogopslag laat zien: de gemeten en de ingestelde temperatuur op een kleurverloop (blauw
is koud, rood is warm), en in het midden een regel met wat er straks gebeurt.

![Evohome-tegels](docs/images/tiles.png)

- **Volgt het schema:** `om 16:30 → 21,0°`, de volgende schemawijziging.
  Met Evohome Planner laat de balk onderaan dit zien; het midden blijft dan
  leeg.
- **Iemand heeft aan de knop gedraaid:** `handmatig tot 16:20`, of
  `handmatig, blijvend`.
- **Wacht op een update:** na een wijziging die je in Home Assistant deed,
  staat naast de naam klein `↻ update over ±3 min`: wanneer Home Assistant
  evohome weer ophaalt (zie [verderop](#update-teller)).
- Tik op de tegel voor de eigen bediening van Home Assistant.

De tegel is iets matter van kleur dan de schemabalk onderaan, zodat de balk
opvalt. Op een smalle tegel (bijvoorbeeld twee naast elkaar op de telefoon)
staat de regel op een eigen rij onder de temperaturen.

De kaart werkt met de eigen **evohome**-integratie van Home Assistant. Je hebt
verder niets nodig: geen andere kaarten en geen extra integraties.

### Met Evohome Planner (optioneel)

Heb je de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
geïnstalleerd, dan laat de kaart meer zien:

- als de bewaker van de app een handmatige temperatuur terugzet naar het
  schema: `om 22:00 → 15,0°` vet op een "pil", met rechts een **groen
  schildje**, zodat je meteen ziet dat de bewaker bezig is. De pil laat zien
  hoe ver het is:
  - **licht**: de bewaker heeft het verstuurd, Home Assistant laat het nog
    niet zien (`↻ bevestiging over ±3 min`);
  - **heel licht groen**: Home Assistant laat zien dat evohome het heeft;
  - **`terug naar 21,0°`**, licht: de eindtijd is voorbij en evohome volgt
    weer het schema; Home Assistant laat het zien na de volgende ophaalronde
    (`↻ zichtbaar over ±3 min`). Honeywell meldt soms al "volgt schema"
    vóór de nieuwe temperatuur; tot die er is, staat bij "Ingesteld" de
    temperatuur van het schema, gedimd en met een `↻`, en blijft de pil
    staan (`↻ bevestiging over ±3 min`);
- een **balk met het schema van vandaag** onderaan de tegel, met een streepje
  voor "nu";
- de volgende wijziging die de temperatuur **echt verandert** (schakelpunten
  met dezelfde temperatuur worden overgeslagen).

Zonder de app laat de kaart dit gewoon weg.

### Update-teller

Home Assistant haalt evohome ongeveer elke 5 minuten op; een wijziging zie je
pas daarna op de tegel. Daarom staat er na een wijziging naast de naam klein
`↻ update over ±3 min`. Die verdwijnt zodra Home Assistant opnieuw heeft
opgehaald (uiterlijk na 15 minuten). Op een tegel ter breedte van een
telefoon is hij kort: `↻ ±3 min`. Je hoeft niets in te stellen:

- Hij verschijnt alleen na een wijziging die je zelf in Home Assistant deed
  (de eigen bediening), en alleen als je met een beheerdersaccount bent
  ingelogd. Wijzigingen door de bewaker of door automatiseringen starten hem
  niet; voor de bewaker heeft de pil een eigen teller (zie hierboven). Aan de
  knop draaien op de thermostaat zelf kan de kaart niet vooraf zien.
- De tijd telt vanaf de laatste keer dat Home Assistant evohome ophaalde. Hoe
  vaak dat gebeurt, leert de kaart zelf en onthoudt hij in de browser.
- Alle tegels rekenen met dezelfde tijden, dus ze tellen gelijk af.
- Uitzetten met `show_countdown: false`.

## Weekschema en logboek

Deze twee kaarten hebben de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
nodig **en het package ervan** in Home Assistant: ga in de app naar
**Instellingen → Scripts**, download het package en installeer het zoals daar
beschreven. De weekschemakaart heeft app **0.10.0 of nieuwer** nodig; had je
het package al van een oudere versie? Download het dan opnieuw en herstart
Home Assistant. De kaarten praten via de REST-commando's van het package met
de app, dus ze werken ook in de Home Assistant-app op je telefoon.

*De afbeeldingen hieronder zijn mock-ups met voorbeeldgegevens, in het Engels.*

### Evohome weekly schedule (weekschema)

`custom:evohome-schedule-card`: kies een zone met de knoppen bovenaan en zie
de zeven dagen als gekleurde balken met de tijden. De zones staan op volgorde
van verwarmingstijd, de langst verwarmde eerst (app 0.10.1 of nieuwer; anders
op naam). Een dun streepje markeert elk schakelpunt, ook waar de kleur
nauwelijks verandert.

![Weekschema](docs/images/schedule.png)

Het werkt zoals de webpagina van de app: wat je wijzigt is eerst een
**concept**. Een puntje (•) bij een zoneknop en bij een dag toont waar
concepten zijn. Er gaat niets naar evohome tot je het voorstel toepast.
Concepten staan alleen in de kaart: ze zijn weg als je de pagina opnieuw
laadt.

Bewerken gaat in één paneel onder de dagen. Het begint ingeklapt: klik op de
kopregel (of het **vierkantje**) om het uit te klappen op vandaag; het
**streepje** klapt het weer in.

**Een dag bewerken:** klik op een dag. Pas een tijd of temperatuur aan,
verwijder een punt met **✕** of voeg er een toe met **+ Punt** (hoogstens 6
per dag). **Kopiëren naar**: kies andere dagen (of ma–vr, alle) en klik op
**Kopieer**; die krijgen precies de punten van deze dag.

![De dag-editor](docs/images/day-editor.png)

**Hele zone kopiëren:** onderaan het paneel klapt de balk **Hele zone …
kopiëren naar…** ter plekke uit (de schakelpunten blijven open). Kies één of
meer zones en klik op **Kopieer**. Die krijgen het hele (concept)schema van
deze zone als concept. **Wijzigingen in … verwerpen** gooit de concepten van
de getoonde zone weg.

![Een zone kopiëren](docs/images/copy.png)

**Toepassen:** zodra er concepten zijn, noemt een balk de zones met
wijzigingen. **Voorstel bekijken** toont per zone elke gewijzigde dag vóór
(NU) en na (NIEUW): het gewijzigde stuk van de balk heeft een kader en nieuwe
schakelpunten staan **vet**. Pas **Toepassen** schrijft het naar evohome (na
een back-up in de app; dat duurt vaak 20 tot 40 seconden). **Annuleren**
sluit het voorstel; de concepten blijven. **Alles verwerpen** gooit alle
concepten in één keer weg.

![Een voorstel: vóór en na](docs/images/proposal.png)

### Evohome log (logboek)

`custom:evohome-log-card`: wat de bewaker deed en elke toegepaste
schemawijziging, nieuwste bovenaan. Standaard toont het vandaag en gisteren;
**Oudere tonen** laat de rest zien. Begint ingeklapt: klik op de kopregel (of het
vierkantje) om het uit te klappen, het streepje klapt het in. Waarschuwingen staan in oranje. Ververst
elke minuut en zodra er iets verandert. De app bewaart de laatste 100 regels,
ook na een herstart.

![Logboek](docs/images/log.png)

### Opties en voorbeelden

| Optie | Kaart | Standaard | Betekenis |
|---|---|---|---|
| `title` | beide | "Weekschema" / "Logboek" | Titel van de kaart |
| `zone` | weekschema | zoneknoppen | Een vaste zone: naam of `climate`-entiteit |
| `max_items` | logboek | `15` | Aantal regels |
| `language` | beide | `auto` | `auto` volgt Home Assistant; of `nl`, `en` |

Het weekschema met knoppen voor alle zones:

```yaml
type: custom:evohome-schedule-card
```

Altijd dezelfde zone, met een eigen titel:

```yaml
type: custom:evohome-schedule-card
zone: climate.woonkamer
title: Woonkamer
```

Altijd in het Engels, ongeacht de taal van Home Assistant:

```yaml
type: custom:evohome-schedule-card
language: en
```

Een kort logboek van 5 regels:

```yaml
type: custom:evohome-log-card
title: Wat er gebeurde
max_items: 5
```

Tegels, weekschema en logboek naast elkaar in één tab: zie
[examples/dashboard.yaml](examples/dashboard.yaml).

## Installeren

### Via de Marketplace

1. Ga in Home Assistant naar **Settings → Marketplace**.
2. Voeg deze repository toe als eigen repository:
   `https://github.com/ErwinWester-67/evohome-cards`, type **Dashboard**.
   Daarvoor moet je GitHub-account gekoppeld zijn.
3. Open **Evohome Cards** en download het.
4. Herlaad de pagina (Ctrl+F5, of trek omlaag in de app).

Updates verschijnen daarna vanzelf in de Marketplace.

> **Bijwerken vanaf 0.3.x:** het bestand heet nu `evohome-cards.js` (er staan
> alle kaarten in). Ga **vóór de update** naar **Settings → Dashboards → ⋮ →
> Resources** en verander in de URL van deze kaart alleen de bestandsnaam
> `evohome-zone-card.js` in `evohome-cards.js`. Laat het deel erachter
> (`?v=…`) staan: dat past HACS zelf aan. Na de update eindigt de URL op
> `evohome-cards.js?v=…-v` met daarachter de nieuwe versie. Je bestaande
> tegels blijven werken.

### Met de hand

1. Kopieer `evohome-cards.js` naar de map `www` in je
   Home Assistant-configuratiemap (`/config/www/`), bijvoorbeeld met de app
   Studio Code Server of Samba. Moest je `www` aanmaken, herstart Home
   Assistant dan één keer.
2. Ga naar **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-cards.js?v=0.5.0`, type **JavaScript module**.
   Geen **Resources**? Zet **Advanced mode** aan in je gebruikersprofiel.
3. Herlaad de pagina (Ctrl+F5).

Bij een update vervang je het bestand en verhoog je het nummer achter `?v=`.

## Een kaart toevoegen

**Edit dashboard → Add card**, zoek op **Evohome** en kies een kaart. Alle
opties stel je in de editor in. Voor de zonetegel:

| Optie | Standaard | Betekenis |
|---|---|---|
| `entity` | | De evohome-zone (een `climate`-entiteit) |
| `name` | naam uit Home Assistant | Naam op de tegel |
| `show_info` | `true` | De regel met de volgende wijziging of handmatige temperatuur |
| `show_guard` | `true` | Het schildje (Evohome Planner) |
| `show_bar` | `true` | De balk met het schema van vandaag (Evohome Planner) |
| `show_countdown` | `true` | De update-teller na een wijziging |
| `language` | `auto` | `auto` volgt Home Assistant; of `nl`, `en` |

In YAML:

```yaml
type: custom:evohome-zone-card
entity: climate.woonkamer
```

Een tab met tegels, weekschema en logboek: zie
[examples/dashboard.yaml](examples/dashboard.yaml).

## Kaarten verschijnen niet

Na een update ontbreken de kaarten bij **Add card**, of een dashboard toont
*Custom element doesn't exist*. Meestal heeft de browser of de app nog een
oude kopie, of onthoudt hij dat het bestand tijdens de update even niet
bestond.

Zo herken je het: druk op **F12** (ook in de Edge- of Chrome-app) en open
**Console**. Een rode regel *Failed to load Lovelace resource …
evohome-cards.js … 404* betekent een onthouden fout. Gaat het goed, dan zie je
`EVOHOME-CARDS` met de versie.

- **Browser of desktop-app:** open in DevTools (F12) **Network**, vink
  **Disable cache** aan en druk op **Ctrl+F5**. Zijn de kaarten terug, vink
  het dan weer uit. Nog steeds weg? **Application → Storage → Clear site
  data** en herlaad (mogelijk moet je opnieuw inloggen).
- **Home Assistant-app (telefoon):** Instellingen → Companion app →
  **Problemen oplossen** (Android) of **Debugging** (iPhone) → **Reset
  frontend cache**, en start de app opnieuw.
- Kijk bij **Settings → Dashboards → ⋮ → Resources** of er precies één regel
  met `evohome-cards.js` staat, type **JavaScript module**.

## Feedback

Vragen, ideeën of problemen: maak een
[issue](https://github.com/ErwinWester-67/evohome-cards/issues) aan.

## Licentie

[GPL-3.0](LICENSE): je mag de kaart gebruiken, aanpassen en delen, zolang
aangepaste versies open source blijven onder dezelfde licentie.
