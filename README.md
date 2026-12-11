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
warm), and in the middle a line telling you what happens next.

![Evohome zone tiles](docs/images/tiles.png)

- **Follows the schedule:** `at 16:30 → 21.0°`, the next schedule change.
  With Evohome Planner the bar at the bottom shows this, so the middle then
  stays empty.
- **Someone turned the knob:** `manual until 16:20`, or `manual, permanent`.
- **Waiting for an update:** after a change you made in Home Assistant, a
  small `↻ update in ±3 min` next to the name shows when Home Assistant will
  next fetch evohome (see [below](#update-countdown)).
- Tap the tile for Home Assistant's own controls.

The tile is a little more muted than the schedule bar at its bottom, so the
bar stands out. On a narrow tile (for example two side by side on a phone)
the line moves to its own row below the temperatures.

It works with Home Assistant's own **evohome** integration. You need nothing
else: no other cards, no extra integrations.

### With Evohome Planner (optional)

With the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome) app
installed, the card shows more:

- when the guard of the app will return a manual temperature to the
  schedule: `at 22:00 → 15.0°` in bold on a pill, with a **green shield** on
  its right, so you see at once that the guard is at work. The pill shows
  how far it is:
  - **light**: the guard has sent it, Home Assistant does not show it yet
    (`↻ confirmation in ±3 min`);
  - **very light green**: Home Assistant shows that evohome has it;
  - **`back to 21.0°`**, light: the end time has passed and evohome follows
    the schedule again; Home Assistant shows it after its next fetch
    (`↻ visible in ±3 min`). Honeywell sometimes reports "follows the
    schedule" before the new temperature; until it does, "Set" shows the
    schedule's temperature dimmed with a `↻`, and the pill stays
    (`↻ confirmation in ±3 min`);
- a **bar with today's schedule** along the bottom of the tile, with a mark
  for "now";
- the next change that **really changes** the temperature (switchpoints that
  keep the same temperature are skipped).

Without the app the card simply leaves these out.

### Update countdown

Home Assistant fetches evohome about every 5 minutes; a change shows on the
tile only after that. So after a change the tile shows a small
`↻ update in ±3 min` next to the name, which goes away as soon as Home
Assistant has fetched again (at the latest after 15 minutes). On a tile of
phone width it is short: `↻ ±3 min`. There is nothing to set:

- It only shows after a change you made yourself in Home Assistant (its own
  controls), and only when you are logged in as an administrator. Changes
  by the guard or by automations do not start it; for the guard, the
  pill has its own countdown (see above). A knob turned on the thermostat
  itself cannot be seen beforehand.
- The time is counted from Home Assistant's last fetch of evohome. How often
  it fetches, the card learns by itself and keeps in the browser.
- All tiles use the same times, so they count down alike.
- Turn it off with `show_countdown: false`.

## Weekly schedule and log

These two cards need the [Evohome Planner](https://github.com/ErwinWester-67/HA-Evohome)
app **and its package** in Home Assistant: in the app, go to
**Settings → Scripts**, download the package and install it as described
there. The weekly schedule card needs app **0.10.0 or newer**; had the
package already from an older app version? Download it again and restart
Home Assistant. The cards talk to the app through the package's REST commands, so
they also work in the companion app.

*The pictures below are mock-ups with example data.*

### Evohome weekly schedule

`custom:evohome-schedule-card`: choose a zone with the buttons at the top and
see its seven days as coloured bars with the times. The zones are in order of
heating time, the most heated first (app 0.10.1 or newer; else by name). A
thin line marks every switchpoint, also where the colour hardly changes.

![Weekly schedule](docs/images/schedule.png)

It works like the web page of the app: what you change is first a **draft**.
A dot (•) at a zone button and at a day shows where drafts are. Nothing goes
to evohome until you apply the proposal. Drafts live only in the card: they
are gone when you reload the page.

Editing happens in one panel below the days. It starts folded: click its
head line (or the **square**) to unfold it on today; the **dash** folds it
again.

**Edit a day:** click a day. Change a time or temperature, remove a point
with **✕**, or add one with **+ Point** (at most 6 per day). **Copy to**:
choose other days (or Mon–Fri, all) and click **Copy**; they get exactly the
points of this day.

![The day editor](docs/images/day-editor.png)

**Copy the whole zone:** at the bottom of the panel, the bar **Copy the
whole zone … to…** unfolds in place (the switchpoints stay open). Choose one
or more zones and click **Copy**. They get the whole (draft) schedule of
this zone as a draft. **Discard the changes in …** drops the drafts of the
shown zone.

![Copying a zone](docs/images/copy.png)

**Apply:** as soon as there are drafts, a bar names the zones with changes.
**Review proposal** shows each changed day per zone before (NOW) and after
(NEW): the changed part of the bar is framed and new switchpoints are
**bold**. Only **Apply** writes it to evohome (after a backup in the app;
this often takes 20 to 40 seconds). **Cancel** closes the proposal; the
drafts stay. **Discard all** drops every draft at once.

![A proposal: before and after](docs/images/proposal.png)

### Evohome log

`custom:evohome-log-card`: what the guard did and every applied schedule
change, newest first. By default it shows today and yesterday; **Show older**
shows the rest. It starts folded: click its head line (or the square) to
unfold it, the dash folds it. Warnings are shown in orange. It refreshes every minute
and when something changes. The app keeps the last 100 lines, also after a
restart.

![Log](docs/images/log.png)

### Options and examples

| Option | Card | Default | Meaning |
|---|---|---|---|
| `title` | both | "Weekly schedule" / "Log" | Title of the card |
| `zone` | schedule | zone buttons | A fixed zone: name or `climate` entity |
| `max_items` | log | `15` | Number of lines |
| `language` | both | `auto` | `auto` follows Home Assistant; or `nl`, `en` |

The weekly schedule with buttons for all zones:

```yaml
type: custom:evohome-schedule-card
```

Always the same zone, with its own title:

```yaml
type: custom:evohome-schedule-card
zone: climate.living_room
title: Living room
```

Always in Dutch, whatever the language of Home Assistant:

```yaml
type: custom:evohome-schedule-card
language: nl
```

A short log of 5 lines:

```yaml
type: custom:evohome-log-card
title: What happened
max_items: 5
```

Tiles, schedule and log side by side in one tab: see
[examples/dashboard.yaml](examples/dashboard.yaml).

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
> `evohome-cards.js?v=…-v` followed by the new version. Your existing tiles
> keep working.

### By hand

1. Copy `evohome-cards.js` to the folder `www` in your Home Assistant
   configuration folder (`/config/www/`), for example with the Studio Code
   Server or Samba app. If you have to create `www`, restart Home Assistant
   once afterwards.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/evohome-cards.js?v=0.5.0`, type **JavaScript module**.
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
| `show_countdown` | `true` | The update countdown after a change |
| `language` | `auto` | `auto` follows Home Assistant; or `nl`, `en` |

In YAML:

```yaml
type: custom:evohome-zone-card
entity: climate.living_room
```

A tab with tiles, the weekly schedule and the log: see
[examples/dashboard.yaml](examples/dashboard.yaml).

## Cards do not appear

After an update the cards are missing from **Add card**, or a dashboard shows
*Custom element doesn't exist*. Usually the browser or the app still has an
old copy, or remembers that the file was not there for a moment during the
update.

How to recognise it: press **F12** (in the Edge or Chrome app too) and open
**Console**. A red line *Failed to load Lovelace resource …
evohome-cards.js … 404* means a cached error. A good start shows
`EVOHOME-CARDS` with the version.

- **Browser or desktop app:** in DevTools (F12) open **Network**, tick
  **Disable cache** and press **Ctrl+F5**. Once the cards are back, untick it
  again. Still missing? **Application → Storage → Clear site data**, then
  reload (you may have to log in again).
- **Companion app (phone):** Settings → Companion app → **Troubleshooting**
  (Android) or **Debugging** (iPhone) → **Reset frontend cache**, then
  restart the app.
- Check under **Settings → Dashboards → ⋮ → Resources** that there is exactly
  one line with `evohome-cards.js`, type **JavaScript module**.

## Feedback

Questions, ideas or problems: open an
[issue](https://github.com/ErwinWester-67/evohome-cards/issues).

## License

[GPL-3.0](LICENSE): you may use, change and share the card, as long as changed
versions stay open source under the same license.
