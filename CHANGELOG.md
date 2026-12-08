# Changelog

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
