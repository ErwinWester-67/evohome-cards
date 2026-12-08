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
is koud, rood is warm), en een kleine regel met wat er straks gebeurt.

![Evohome-tegels](docs/images/tiles.png)

- **Volgt het schema:** `→ 21,0° om 16:30`, de volgende schemawijziging.
- **Iemand heeft aan de knop gedraaid:** `handmatig tot 16:20`, of
  `handmatig, blijvend`.
- Tik op de tegel voor de eigen bediening van Home Assistant.

De kaart werkt met de eigen **evohome**-integratie van Home Assistant. Je hebt
verder niets nodig: geen andere kaarten en geen extra integraties.

### Met Evohome Planner (optioneel)

Heb je de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
geïnstalleerd, dan laat de kaart meer zien:

- een **schildje** vóór een handmatige temperatuur als de app de kamer weer
  terugzet naar het schema;
- een **balk met het schema van vandaag** onderaan de tegel, met een streepje
  voor "nu";
- de volgende wijziging die de temperatuur **echt verandert** (schakelpunten
  met dezelfde temperatuur worden overgeslagen).

Zonder de app laat de kaart dit gewoon weg.

## Weekschema en logboek

Deze twee kaarten hebben de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
(0.7.0 of nieuwer) nodig **en het package ervan** in Home Assistant: ga in de
app naar **Instellingen → Scripts**, download het package en installeer het
zoals daar beschreven. Had je het package al van een oudere versie? Download
het dan opnieuw en herstart Home Assistant. De kaarten praten via de
REST-commando's van het package met de app, dus ze werken ook in de
Home Assistant-app op je telefoon.

- **Evohome weekly schedule** (`custom:evohome-schedule-card`): kies een zone
  en zie de zeven dagen als gekleurde balken met de tijden. Daaronder wijzig
  je een periode: dagen, van, tot en temperatuur → **Voorstel**. De kaart
  toont de dag ervoor en erna; pas **Toepassen** schrijft het naar evohome (na
  een back-up in de app; dat duurt vaak 20 tot 40 seconden). **Annuleren**
  laat het voorstel vallen.
- **Evohome log** (`custom:evohome-log-card`): wat de bewaker deed, nieuwste
  bovenaan. Ververst elke minuut en zodra de bewaker iets verandert.

| Optie | Kaart | Standaard | Betekenis |
|---|---|---|---|
| `title` | beide | "Weekschema" / "Logboek" | Titel van de kaart |
| `zone` | weekschema | keuzelijst | Een vaste zone: naam of `climate`-entiteit |
| `max_items` | logboek | `15` | Aantal regels |
| `language` | beide | `auto` | `auto` volgt Home Assistant; of `nl`, `en` |

```yaml
type: custom:evohome-schedule-card
```

```yaml
type: custom:evohome-log-card
max_items: 10
```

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
> `evohome-cards.js?v=…-v0.4.0`. Je bestaande tegels blijven werken.

### Met de hand

1. Kopieer `evohome-cards.js` naar de map `www` in je
   Home Assistant-configuratiemap (`/config/www/`), bijvoorbeeld met de app
   Studio Code Server of Samba. Moest je `www` aanmaken, herstart Home
   Assistant dan één keer.
2. Ga naar **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-cards.js?v=0.4.0`, type **JavaScript module**.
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
| `language` | `auto` | `auto` volgt Home Assistant; of `nl`, `en` |

In YAML:

```yaml
type: custom:evohome-zone-card
entity: climate.woonkamer
```

Een tab met tegels, weekschema en logboek: zie
[examples/dashboard.yaml](examples/dashboard.yaml).

## Feedback

Vragen, ideeën of problemen: maak een
[issue](https://github.com/ErwinWester-67/evohome-cards/issues) aan.

## Licentie

[GPL-3.0](LICENSE): je mag de kaart gebruiken, aanpassen en delen, zolang
aangepaste versies open source blijven onder dezelfde licentie.
