# Evohome Zone Card

*Nederlands: [README.nl.md](README.nl.md)*

A dashboard card for Home Assistant that shows an evohome zone at a glance:
the measured and the set temperature on a colour gradient (blue is cold, red is
warm), and a small line telling you what happens next.

![Evohome zone tiles](docs/images/tiles.png)

- **Follows the schedule:** `→ 21.0° at 16:30`, the next schedule change.
- **Someone turned the knob:** `manual until 16:20`, or `manual, permanent`.
- Tap the tile for Home Assistant's own controls.

It works with Home Assistant's own **evohome** integration. You need nothing
else: no other cards, no extra integrations.

## With Evohome Planner (optional)

With the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome) app
installed, the card shows more:

- a **shield** in front of a manual temperature when the app will return the
  room to its schedule;
- a **bar with today's schedule** along the bottom of the tile, with a mark
  for "now";
- the next change that **really changes** the temperature (switchpoints that
  keep the same temperature are skipped).

Without the app the card simply leaves these out.

## Installation

### Through the Marketplace

1. In Home Assistant go to **Settings → Marketplace**.
2. Add this repository as a custom repository:
   `https://github.com/ErwinWester-67/evohome-cards`, type **Dashboard**.
   You need to have linked your GitHub account for this.
3. Open **Evohome Zone Card** and download it.
4. Reload the page (Ctrl+F5, or pull down in the app).

Updates then appear in the Marketplace by themselves.

### By hand

1. Copy `evohome-zone-card.js` to the folder `www` in your Home Assistant
   configuration folder (`/config/www/`), for example with the Studio Code
   Server or Samba app. If you have to create `www`, restart Home Assistant
   once afterwards.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-zone-card.js?v=0.3.0`, type **JavaScript module**.
   No **Resources**? Turn on **Advanced mode** in your user profile.
3. Reload the page (Ctrl+F5).

For an update, replace the file and raise the number after `?v=`.

## Adding a tile

**Edit dashboard → Add card**, search for **Evohome zone** and pick a zone.
All options can be set in the editor:

| Option | Default | Meaning |
|---|---|---|
| `entity` | | The evohome zone (a `climate` entity) |
| `name` | name from Home Assistant | Name on the tile |
| `show_info` | `true` | The line with the next change or manual temperature |
| `show_guard` | `true` | The shield (Evohome Planner) |
| `show_bar` | `true` | The bar with today's schedule (Evohome Planner) |
| `language` | `auto` | `auto` follows Home Assistant; or `nl`, `en` |

In YAML:

```yaml
type: custom:evohome-zone-card
entity: climate.living_room
```

A column of tiles: see [examples/dashboard.yaml](examples/dashboard.yaml).

## Feedback

Questions, ideas or problems: open an
[issue](https://github.com/ErwinWester-67/evohome-cards/issues).

## License

[GPL-3.0](LICENSE): you may use, change and share the card, as long as changed
versions stay open source under the same license.
