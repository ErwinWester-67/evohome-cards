# Evohome Cards

*Nederlands: [README.nl.md](README.nl.md)*

Dashboard cards for Home Assistant and evohome:

- **Evohome zone**: a tile per zone (below). Needs only Home Assistant's own
  evohome integration.
- **Evohome weekly schedule** and **Evohome log**: the weekly schedule and the
  log of the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
  app, in a dashboard tab (see [further below](#weekly-schedule-and-log)).

## Evohome zone

A tile that shows an evohome zone at a glance:
the measured and the set temperature on a colour gradient (blue is cold, red is
warm), and a small line telling you what happens next.

![Evohome zone tiles](docs/images/tiles.png)

- **Follows the schedule:** `→ 21.0° at 16:30`, the next schedule change.
- **Someone turned the knob:** `manual until 16:20`, or `manual, permanent`.
- Tap the tile for Home Assistant's own controls.

It works with Home Assistant's own **evohome** integration. You need nothing
else: no other cards, no extra integrations.

### With Evohome Planner (optional)

With the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome) app
installed, the card shows more:

- a **shield** in front of a manual temperature when the app will return the
  room to its schedule;
- a **bar with today's schedule** along the bottom of the tile, with a mark
  for "now";
- the next change that **really changes** the temperature (switchpoints that
  keep the same temperature are skipped).

Without the app the card simply leaves these out.

## Weekly schedule and log

These two cards need the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
app (0.7.0 or newer) **and its package** in Home Assistant: in the app, go to
**Settings → Scripts**, download the package and install it as described
there. Had the package already from an older app version? Download it again
and restart Home Assistant. The cards talk to the app through the package's
REST commands, so they also work in the companion app.

- **Evohome weekly schedule** (`custom:evohome-schedule-card`): choose a zone
  and see its seven days as coloured bars with the times. Below it, change a
  period: days, from, to and temperature → **Propose**. The card shows the day
  before and after; only **Apply** writes it to evohome (after a backup in the
  app; this often takes 20 to 40 seconds). **Cancel** drops the proposal.
- **Evohome log** (`custom:evohome-log-card`): what the guard did, newest
  first. It refreshes every minute and when the guard changes something.

| Option | Card | Default | Meaning |
|---|---|---|---|
| `title` | both | "Weekly schedule" / "Log" | Title of the card |
| `zone` | schedule | drop-down list | A fixed zone: name or `climate` entity |
| `max_items` | log | `15` | Number of lines |
| `language` | both | `auto` | `auto` follows Home Assistant; or `nl`, `en` |

```yaml
type: custom:evohome-schedule-card
```

```yaml
type: custom:evohome-log-card
max_items: 10
```

## Installation

### Through the Marketplace

1. In Home Assistant go to **Settings → Marketplace**.
2. Add this repository as a custom repository:
   `https://github.com/ErwinWester-67/evohome-cards`, type **Dashboard**.
   You need to have linked your GitHub account for this.
3. Open **Evohome Cards** and download it.
4. Reload the page (Ctrl+F5, or pull down in the app).

Updates then appear in the Marketplace by themselves.

> **Updating from 0.3.x:** the file is now called `evohome-cards.js` (it holds
> all cards). **Before updating**, go to **Settings → Dashboards → ⋮ →
> Resources** and, in the URL of this card, change only the file name
> `evohome-zone-card.js` into `evohome-cards.js`. Leave the part after it
> (`?v=…`) as it is: HACS updates it itself. After updating, the URL ends in
> `evohome-cards.js?v=…-v0.4.0`. Your existing tiles keep working.

### By hand

1. Copy `evohome-cards.js` to the folder `www` in your Home Assistant
   configuration folder (`/config/www/`), for example with the Studio Code
   Server or Samba app. If you have to create `www`, restart Home Assistant
   once afterwards.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-cards.js?v=0.4.0`, type **JavaScript module**.
   No **Resources**? Turn on **Advanced mode** in your user profile.
3. Reload the page (Ctrl+F5).

For an update, replace the file and raise the number after `?v=`.

## Adding a card

**Edit dashboard → Add card**, search for **Evohome** and pick a card. All
options can be set in the editor. For the zone tile:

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

A tab with tiles, the weekly schedule and the log: see
[examples/dashboard.yaml](examples/dashboard.yaml).

## Feedback

Questions, ideas or problems: open an
[issue](https://github.com/ErwinWester-67/evohome-cards/issues).

## License

[GPL-3.0](LICENSE): you may use, change and share the card, as long as changed
versions stay open source under the same license.
