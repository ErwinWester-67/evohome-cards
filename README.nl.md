# Evohome Zone Card

*English: [README.md](README.md)*

Een dashboardkaart voor Home Assistant die een evohome-zone in één oogopslag
laat zien: de gemeten en de ingestelde temperatuur op een kleurverloop (blauw
is koud, rood is warm), en een kleine regel met wat er straks gebeurt.

![Evohome-tegels](docs/images/tiles.png)

- **Volgt het schema:** `→ 21,0° om 16:30`, de volgende schemawijziging.
- **Iemand heeft aan de knop gedraaid:** `handmatig tot 16:20`, of
  `handmatig, blijvend`.
- Tik op de tegel voor de eigen bediening van Home Assistant.

De kaart werkt met de eigen **evohome**-integratie van Home Assistant. Je hebt
verder niets nodig: geen andere kaarten en geen extra integraties.

## Met Evohome Planner (optioneel)

Heb je de app [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
geïnstalleerd, dan laat de kaart meer zien:

- een **schildje** vóór een handmatige temperatuur als de app de kamer weer
  terugzet naar het schema;
- een **balk met het schema van vandaag** onderaan de tegel, met een streepje
  voor "nu";
- de volgende wijziging die de temperatuur **echt verandert** (schakelpunten
  met dezelfde temperatuur worden overgeslagen).

Zonder de app laat de kaart dit gewoon weg.

## Installeren

### Via de Marketplace

1. Ga in Home Assistant naar **Settings → Marketplace**.
2. Voeg deze repository toe als eigen repository:
   `https://github.com/ErwinWester-67/evohome-cards`, type **Dashboard**.
   Daarvoor moet je GitHub-account gekoppeld zijn.
3. Open **Evohome Zone Card** en download hem.
4. Herlaad de pagina (Ctrl+F5, of trek omlaag in de app).

Updates verschijnen daarna vanzelf in de Marketplace.

### Met de hand

1. Kopieer `evohome-zone-card.js` naar de map `www` in je
   Home Assistant-configuratiemap (`/config/www/`), bijvoorbeeld met de app
   Studio Code Server of Samba. Moest je `www` aanmaken, herstart Home
   Assistant dan één keer.
2. Ga naar **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-zone-card.js?v=0.3.0`, type **JavaScript module**.
   Geen **Resources**? Zet **Advanced mode** aan in je gebruikersprofiel.
3. Herlaad de pagina (Ctrl+F5).

Bij een update vervang je het bestand en verhoog je het nummer achter `?v=`.

## Een tegel toevoegen

**Edit dashboard → Add card**, zoek op **Evohome zone** en kies een zone. Alle
opties stel je in de editor in:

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

Een kolom met tegels: zie [examples/dashboard.yaml](examples/dashboard.yaml).

## Feedback

Vragen, ideeën of problemen: maak een
[issue](https://github.com/ErwinWester-67/evohome-cards/issues) aan.

## Licentie

[GPL-3.0](LICENSE): je mag de kaart gebruiken, aanpassen en delen, zolang
aangepaste versies open source blijven onder dezelfde licentie.
