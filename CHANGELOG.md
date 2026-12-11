# Changelog

## 0.9.4

- Zone tile: the state "back on the schedule, Honeywell still gives the old
  set temperature" (0.9.3) is now also recognised when the guard was so
  quick that its pill never showed: the tile saw the zone go from manual to
  the schedule, or the guard's sensor changed in the last 15 minutes (this
  also works after a reload). The pill then shows the shield when the guard
  watches the zone and the change was not your own.

## 0.9.3

- Zone tile: when a zone is back on the schedule but Honeywell still gives
  the old set temperature (it sends the mode before the temperature), the
  tile shows the schedule's temperature at "Set", dimmed with a `↻`
  (pointing at it tells what Home Assistant still reports), keeps the
  guard's pill `back to 21.0°` and shows `↻ confirmation in ±3 min` until
  Honeywell confirms. Only within 15 minutes after the guard or you were at
  work, and only when the controller is in its normal mode (not in Eco,
  Away and the like, where a zone follows the schedule with another
  temperature).

## 0.9.2

- Zone tile: with the schedule bar (Evohome Planner) the middle of the tile
  only shows the guard's pill or a manual temperature (`manual until
  18:54`); when the zone follows the schedule it stays empty, as the bar
  already shows the next change. Without the bar the line with the next
  change stays.
- Log: the guard's new line from app 0.10.4 ("corrected 4 times in quick
  succession; waiting an hour") in Dutch too.

## 0.9.1

- Zone tile: the line with the next change is now always in the very middle
  of the tile, however long the zone's name is. The countdown is next to
  the name; on a tile of phone width in short (`↻ ±3 min`).
- Zone tile: the guard's pill shows how far it is: light while Home
  Assistant does not show the guard's override yet (`↻ confirmation in ±3
  min`), very light green once it shows that evohome has it, and after the
  end time `back to 21.0°` (`↻ visible in ±3 min`) until Home Assistant
  shows the schedule again.
- Zone tile: `↻ update in ±3 min` now only after a change made by yourself
  in Home Assistant; no longer after the guard's own commands.

## 0.9.0

- Zone tile: the line with the next change is in the middle of the tile,
  larger (15 px instead of 11 px) and reads `at 22:00 → 15.0°` (time
  first). On a narrow tile it moves to its own row below the temperatures.
- Zone tile: when the guard returns a manual temperature to the schedule,
  the line shows when and to which temperature, in bold on a light pill,
  with a new green shield on its right (replaces the small shield).
- Zone tile: after a change by the guard, or one made in Home Assistant
  itself (admins only), a small `↻ update in ±3 min` at the top shows when
  Home Assistant will next fetch evohome; it goes away after that fetch.
  The card learns how often Home Assistant fetches and all tiles count down
  alike; nothing to set. Option `show_countdown` to turn it off.
- Zone tile: the colours of the tile are a little more muted, so the
  schedule bar at the bottom stands out.

## 0.8.1

- Log: the lines of the guard added in app 0.8.2 ("… the same as the
  schedule; set back to the schedule", an override that has ended, setting
  back failed) are now in Dutch too; they showed in English.

## 0.8.0

- Weekly schedule: the zone buttons are in order of heating time, the zone
  that is heated longest (the most used room) first. Needs app 0.10.1;
  with an older app they stay in order of name.
- Log: the zone in bold, the text in light grey on a second line under the
  zone. By default only today and yesterday; **Show older (n)** shows the
  rest, **Show less** hides it again.

## 0.7.4

- Weekly schedule: in "Copy the whole zone … to…" the explanation is above
  the zone chips.

## 0.7.3

- Weekly schedule: after **Copy** in "Copy the whole zone … to…" the bar
  folds again; the message stays below it. On an error it stays open.

## 0.7.2

- Weekly schedule: the day panel is split into sub-panels: the switchpoints
  with **+ Point**, and **Copy to** with **Copy**. The note about drafts is
  at the top.
- **Copy the whole zone … to…** is a bar of its own that folds open in place
  (square/dash), while the switchpoints stay open. The separate copy panel
  and its back button are gone. **Discard the changes in …** now sits above
  it.

## 0.7.1

- Weekly schedule: **+ Point**, **Copy** and **Copy the whole zone … to…**
  have the theme colour, like Apply.
- The whole head line ("Edit the schedule", "Switchpoints of …", "Log")
  folds and unfolds, not only the dash or square.
- Chips that are not chosen are filled and get a coloured border on hover,
  so it is clearer that they can be clicked.
- Copying a zone has a button back to the switchpoints of the day.

## 0.7.0

- Weekly schedule works like the web page of the app: changes are **drafts**
  per zone, with a dot (•) at the zone button and at every changed day.
  Nothing is written until you apply the proposal. Drafts live only in the
  card (gone after a reload).
- Day editor: changes go straight into the draft. **Copy to** copies the
  day to other days (or Mon–Fri, all). The day chips that chose where the
  points would go are gone.
- **Copy the whole zone** now makes drafts in the other zones (with dots),
  instead of its own proposal. **Discard the changes in …** drops the drafts
  of one zone.
- A bar names the zones with drafts: **Review proposal** makes one proposal
  for all of them; **Discard all** drops every draft at once.
- Needs Evohome Planner **0.10.0** and its package downloaded again.

## 0.6.1

- Weekly schedule: the day editor leaves out a point at 00:00 that only
  repeats the temperature the day before ends with (the week rows already
  hid it); saving the day then tidies it away. A proposal in which a day
  looks the same before and after says so: "No noticeable change: only a
  switchpoint that changes nothing disappears."

## 0.6.0

- Weekly schedule: **one panel** for editing. Click a day, or the square
  next to "Edit the schedule", to edit switchpoints; the dash folds the panel
  again (it replaces the Close button). "Change a period" (from–to) is gone:
  add points in the day editor instead. Days that are not selected still stay
  as they are.
- Weekly schedule: **copy the whole zone** to one or more other zones
  ("Copy the whole zone … to…" at the bottom of the panel), as in the evohome
  app. The proposal shows every zone before and after; nothing is written
  until Apply. Needs Evohome Planner **0.9.0** and its package downloaded
  again.
- Weekly schedule: zone **buttons** instead of a drop-down list.
- Log: **folded** at the start; the square unfolds it, the dash folds it.

## 0.5.1

- Log: a restored backup has its own line, in Dutch too: "back-up van
  2026-12-08 18:40 teruggezet (dinsdag, woensdag); vooraf back-up …".
  Needs Evohome Planner 0.8.1; without it the card shows the English line.
- Weekly schedule: "Change a period" is folded at the start; click it to
  open or close it. Clicking a day still opens the day editor directly.

## 0.5.0

- Weekly schedule: **edit the switchpoints of a day**. Click a day, change,
  remove (✕) or add (+ Point) switchpoints, choose with the day chips which
  days get them, then Propose and Apply. Needs Evohome Planner **0.8.0** and
  its package downloaded again.
- Weekly schedule: a thin line at every switchpoint, so points show even
  where the colour hardly changes (20° next to 21°). In a proposal the
  changed part of the bar is framed and new switchpoints are bold.
- "Change a period" explains what it does: "From 07:00 to 09:00 it will be
  20°; after that the old schedule applies again."
- Log: shows applied schedule changes (Evohome Planner 0.8.0), translated.
- README: pictures of the cards (mock-ups), more examples, and "Cards do not
  appear" for when the browser or app keeps an old copy after an update.

## 0.4.0

- New: **Evohome weekly schedule** (`custom:evohome-schedule-card`): the week
  of a zone as coloured bars, and changing a period (propose → see before and
  after → apply or cancel).
- New: **Evohome log** (`custom:evohome-log-card`): what the Evohome Planner
  guard did.
- Both need the Evohome Planner app 0.7.0 or newer and its package (download
  it again from the app). The cards translate the app's English answers
  themselves (Dutch and English).
- The file is now called `evohome-cards.js`, and in the Marketplace the
  repository is called **Evohome Cards**. **Before updating**, go to
  Settings → Dashboards → Resources and, in the URL of this card, change only
  the file name `evohome-zone-card.js` into `evohome-cards.js`. Leave the part
  after it (`?v=…`) as it is: HACS updates it itself. After updating, the URL
  ends in `evohome-cards.js?v=…-v0.4.0`. Existing zone tiles keep working.

## 0.3.0

First public version.

- Tile per evohome zone: measured and set temperature on a colour gradient.
- A small line with the next schedule change, or until when a manual
  temperature lasts.
- Visual editor; texts in English and Dutch.
- With the Evohome Planner app: a shield when the guard returns a manual
  temperature to the schedule, a bar with today's schedule, and the next
  change that really changes the temperature.
