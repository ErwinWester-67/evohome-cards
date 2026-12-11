/*
 * Evohome cards for Home Assistant.
 *
 * - evohome-zone-card: one tile per evohome zone: measured and set temperature
 *   on a colour gradient, plus a line in the middle with the next schedule
 *   change or how long a manual temperature lasts, and after a change a
 *   countdown to Home Assistant's next fetch of evohome. Works with Home
 *   Assistant's own evohome integration; no other cards are needed. With the
 *   Evohome Planner app it also shows a pill with a shield when the guard
 *   reverts a manual temperature, and today's schedule.
 * - evohome-schedule-card: the weekly schedule of a zone, as on the app's web
 *   page: edit days, copy days and zones as drafts (a dot shows where), then
 *   one proposal for all of them. Needs the Evohome Planner app 0.10.0 or
 *   newer and its package.
 * - evohome-log-card: what the Evohome Planner guard did (starts folded).
 *   Needs the app and its package.
 *
 * The Evohome Planner API is English; these cards translate themselves.
 *
 * https://github.com/ErwinWester-67/evohome-cards  (GPL-3.0)
 */

const CARD_VERSION = "0.9.4";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const SHORT_DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const TEXT = {
  nl: {
    set: "Ingesteld",
    at: "om",
    until: "handmatig tot",
    permanent: "handmatig, blijvend",
    not_found: "Entiteit niet gevonden",
    description: "Tegel voor een evohome-zone: gemeten en ingestelde temperatuur, met de volgende schemawijziging.",
    entity: "Zone (climate-entiteit)",
    name: "Naam (leeg = naam uit Home Assistant)",
    show_info: "Volgende wijziging en handmatige temperatuur tonen",
    show_guard: "Schildicoon tonen als de bewaker terugzet (Evohome Planner)",
    show_bar: "Dagbalk met het schema van vandaag tonen (Evohome Planner)",
    reverting: "De bewaker zet dit terug naar het schema",
    to_schedule: "schema",
    show_countdown: "Tijd tot de volgende update tonen na een wijziging",
    update_in: "update over ±{n} min",
    update_lt: "update over <1 min",
    update_soon: "update komt zo…",
    confirm_in: "bevestiging over ±{n} min",
    confirm_lt: "bevestiging over <1 min",
    confirm_soon: "bevestiging komt zo…",
    back_in: "zichtbaar over ±{n} min",
    back_lt: "zichtbaar over <1 min",
    back_soon: "zo zichtbaar…",
    back_to: "terug naar",
    pending_target: "Home Assistant meldt nog {temp}; wacht op bevestiging van Honeywell",
    guard_confirmed: "De bewaker zet dit terug naar het schema; evohome heeft het ontvangen",
    update_in_short: "±{n} min",
    update_lt_short: "<1 min",
    update_soon_short: "zo…",
    language: "Taal",
    language_auto: "Automatisch (taal van Home Assistant)",
    // schedule and log cards
    schedule_description: "Weekschema van een evohome-zone bekijken en wijzigen (Evohome Planner).",
    log_description: "Logboek van de bewaker van Evohome Planner.",
    schedule_title: "Weekschema",
    log_title: "Logboek",
    title: "Titel (leeg = standaard)",
    zone: "Vaste zone (leeg = zoneknoppen)",
    max_items: "Aantal regels",
    loading: "Laden…",
    no_package: "Evohome Planner is niet gevonden. Installeer het package van Evohome Planner (in de app: Instellingen → Scripts) en herstart Home Assistant.",
    unreachable: "Evohome Planner is niet bereikbaar. Draait de app?",
    no_zones: "Geen zones gevonden.",
    weekdays: "ma–vr",
    all_days: "alle",
    edit_hint: "Klik op een dag om de schakelpunten te bewerken.",
    edit_schedule: "Schema bewerken",
    edit_day: "Schakelpunten van {day}",
    collapse: "Inklappen",
    expand: "Uitklappen",
    copy_zone: "Hele zone {zone} kopiëren naar…",
    copy_hint: "Het hele weekschema van {zone} (met je wijzigingen) wordt overgenomen als concept. Er wordt nog niets geschreven.",
    copy_to: "Kopiëren naar",
    copy: "Kopieer",
    day_copied: "{day} gekopieerd naar {days}.",
    zone_copied: "Gekopieerd naar {n} zone(s). Nog niet toegepast: bekijk het voorstel onderaan.",
    zone_same: "{zones} heeft al dit schema.",
    reset_zone: "Wijzigingen in {zone} verwerpen",
    draft_hint: "Wijzigingen zijn een concept (•) tot je het voorstel toepast; ze verdwijnen als je de pagina opnieuw laadt.",
    changes: "Wijzigingen in: {zones}",
    review: "Voorstel bekijken",
    discard_all: "Alles verwerpen",
    time_taken: "Op dit tijdstip staat al een punt.",
    needs_drafts: "Hiervoor is Evohome Planner 0.10.0 of nieuwer nodig, met het opnieuw gedownloade package.",
    choose_zones: "Kies minstens één zone.",
    no_other_zones: "Er zijn geen andere zones.",
    add_point: "+ Punt",
    remove_point: "Punt verwijderen",
    max_points: "Hoogstens 6 punten per dag.",
    choose_days: "Kies minstens één dag.",
    apply: "Toepassen",
    cancel: "Annuleren",
    applying: "Bezig met toepassen… dit duurt vaak 20 tot 40 seconden.",
    applied: "Toegepast en gecontroleerd.",
    applied_problems: "Niet alles is gelukt:",
    no_changes: "Geen wijzigingen: het schema blijft gelijk.",
    proposal: "Voorstel (nog niets gewijzigd)",
    no_visible_change: "Geen merkbare wijziging: alleen een overbodig schakelpunt verdwijnt.",
    before: "nu",
    after: "nieuw",
    no_activity: "Nog geen activiteit.",
    no_recent: "Geen activiteit sinds gisteren.",
    show_older: "Oudere tonen ({n})",
    show_less: "Minder tonen",
    day_short: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    day_long: ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"],
    min: "{n} min",
    hours: "{n} uur",
    // Error codes of the API (without a translation the English text is shown).
    errors: {
      zone_not_found: "Zone niet gevonden.",
      unknown_zone: "Onbekende zone.",
      not_fetched: "Het schema van deze zone is nog niet opgehaald.",
      proposal_gone: "Het voorstel bestaat niet meer (na 30 minuten vervalt het); maak het opnieuw.",
      nothing_written: "Er is niets geschreven; het schema is ongewijzigd.",
      bad_days: "Onbekende dagen.",
      bad_time: "Ongeldige tijd. Gebruik stappen van 10 minuten.",
      period_order: "De eindtijd moet na de begintijd liggen; een periode over middernacht kan niet.",
      invalid_temperature: "De temperatuur moet binnen de grenzen van de zone liggen, in stappen van 0,5.",
      not_for_hot_water: "Dit kan niet voor warm water; gebruik daarvoor de app.",
      missing_field: "Niet alles is ingevuld.",
      invalid_input: "Ongeldige invoer.",
      invalid_input_detail: "Ongeldige invoer.",
      invalid_time: "Ongeldige tijd. Gebruik stappen van 10 minuten.",
      times_not_ascending: "Twee punten hebben dezelfde tijd.",
      too_many_switchpoints: "Hoogstens 6 punten per dag.",
      no_switchpoints: "Minstens één punt per dag nodig.",
      bad_points: "Ongeldige schakelpunten.",
      same_zone: "Een zone kan niet naar zichzelf gekopieerd worden.",
    },
    // Log lines of the guard (same keys and texts as the app).
    activity: {
      act_follows_again: "volgt het schema weer",
      act_limit: "{max} keer snel na elkaar gecorrigeerd; ik wacht een uur",
      act_dry_manual: "Proefstand bewaker: handmatige wijziging naar {temp} °C; zou een override van {minutes} zetten (tot {time})",
      act_dry_permanent: "Proefstand bewaker: permanente wijziging naar {temp} °C; zou een override van {minutes} zetten (tot {time})",
      act_set_manual: "handmatige wijziging naar {temp} °C; override van {minutes} gezet",
      act_set_permanent: "permanente wijziging naar {temp} °C; override van {minutes} gezet",
      act_set_failed: "override zetten mislukt: {error}",
      act_reset_schedule: "handmatige wijziging naar {temp} °C, gelijk aan het schema; terug naar schema gezet",
      act_dry_reset_schedule: "Proefstand bewaker: handmatige wijziging naar {temp} °C, gelijk aan het schema; zou terug naar schema zetten",
      act_expired: "tijdelijke wijziging tot {time} is verlopen, maar Honeywell meldt hem nog; terug naar schema gezet",
      act_dry_expired: "Proefstand bewaker: tijdelijke wijziging tot {time} is verlopen, maar Honeywell meldt hem nog; zou terug naar schema zetten",
      act_reset_failed: "terugzetten naar schema mislukt: {error}",
      act_schedule_changed: "weekschema gewijzigd ({days}); back-up {backup}",
      act_schedule_not_written: "weekschema niet gewijzigd: {error}",
      act_backup_restored: "back-up van {restored} teruggezet ({days}); vooraf back-up {backup}",
      // parts of those lines
      changed_meanwhile: "{zone}: intussen gewijzigd, niet geschreven",
      write_failed: "{zone}: schrijven mislukt ({error})",
      readback_differs: "{zone}: geschreven, maar teruglezen geeft iets anders",
      timeout: "time-out",
      unreachable: "Honeywell niet bereikbaar ({error})",
      rate_limited: "te veel verzoeken bij Honeywell; nieuwe poging na {time}",
      please_wait: "even wachten",
      not_fetched: "schema van deze zone is nog niet opgehaald",
    },
  },
  en: {
    set: "Set",
    at: "at",
    until: "manual until",
    permanent: "manual, permanent",
    not_found: "Entity not found",
    description: "Tile for an evohome zone: measured and set temperature, with the next schedule change.",
    entity: "Zone (climate entity)",
    name: "Name (empty = name from Home Assistant)",
    show_info: "Show next change and manual temperature",
    show_guard: "Show shield icon when the guard reverts (Evohome Planner)",
    show_bar: "Show a bar with today's schedule (Evohome Planner)",
    reverting: "The guard returns this to the schedule",
    to_schedule: "schedule",
    show_countdown: "Show time to the next update after a change",
    update_in: "update in ±{n} min",
    update_lt: "update in <1 min",
    update_soon: "update coming soon…",
    confirm_in: "confirmation in ±{n} min",
    confirm_lt: "confirmation in <1 min",
    confirm_soon: "confirmation coming soon…",
    back_in: "visible in ±{n} min",
    back_lt: "visible in <1 min",
    back_soon: "visible soon…",
    back_to: "back to",
    pending_target: "Home Assistant still reports {temp}; waiting for Honeywell to confirm",
    guard_confirmed: "The guard returns this to the schedule; evohome has received it",
    update_in_short: "±{n} min",
    update_lt_short: "<1 min",
    update_soon_short: "soon…",
    language: "Language",
    language_auto: "Automatic (Home Assistant's language)",
    // schedule and log cards
    schedule_description: "View and edit the weekly schedule of an evohome zone (Evohome Planner).",
    log_description: "Log of the Evohome Planner guard.",
    schedule_title: "Weekly schedule",
    log_title: "Log",
    title: "Title (empty = default)",
    zone: "Fixed zone (empty = zone buttons)",
    max_items: "Number of lines",
    loading: "Loading…",
    no_package: "Evohome Planner was not found. Install the Evohome Planner package (in the app: Settings → Scripts) and restart Home Assistant.",
    unreachable: "Evohome Planner cannot be reached. Is the app running?",
    no_zones: "No zones found.",
    weekdays: "Mon–Fri",
    all_days: "all",
    edit_hint: "Click a day to edit its switchpoints.",
    edit_schedule: "Edit the schedule",
    edit_day: "Switchpoints of {day}",
    collapse: "Collapse",
    expand: "Expand",
    copy_zone: "Copy the whole zone {zone} to…",
    copy_hint: "The whole weekly schedule of {zone} (with your changes) is copied as a draft. Nothing is written yet.",
    copy_to: "Copy to",
    copy: "Copy",
    day_copied: "{day} copied to {days}.",
    zone_copied: "Copied to {n} zone(s). Not applied yet: review the proposal at the bottom.",
    zone_same: "{zones} already has this schedule.",
    reset_zone: "Discard the changes in {zone}",
    draft_hint: "Changes are a draft (•) until you apply the proposal; they are gone when you reload the page.",
    changes: "Changes in: {zones}",
    review: "Review proposal",
    discard_all: "Discard all",
    time_taken: "There is already a point at this time.",
    needs_drafts: "This needs Evohome Planner 0.10.0 or newer, with the package downloaded again.",
    choose_zones: "Choose at least one zone.",
    no_other_zones: "There are no other zones.",
    add_point: "+ Point",
    remove_point: "Remove point",
    max_points: "At most 6 points per day.",
    choose_days: "Choose at least one day.",
    apply: "Apply",
    cancel: "Cancel",
    applying: "Applying… this often takes 20 to 40 seconds.",
    applied: "Applied and checked.",
    applied_problems: "Not everything worked:",
    no_changes: "No changes: the schedule stays the same.",
    proposal: "Proposal (nothing changed yet)",
    no_visible_change: "No noticeable change: only a switchpoint that changes nothing disappears.",
    before: "now",
    after: "new",
    no_activity: "No activity yet.",
    no_recent: "No activity since yesterday.",
    show_older: "Show older ({n})",
    show_less: "Show less",
    day_short: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    day_long: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    min: "{n} min",
    hours: "{n} h",
    errors: {},  // English: the API's own text
    activity: {},  // English: the API's own text
  },
};

function languageOf(config, hass) {
  const choice = config?.language || "auto";
  const lang = choice === "auto" ? (hass?.locale?.language || hass?.language || "en") : choice;
  return lang.toLowerCase().startsWith("nl") ? "nl" : "en";
}

// Colour scale of the tile: blue (cold) via green and ochre to red (warm).
const STOPS = [
  [15, [49, 108, 170]],
  [17, [52, 123, 88]],
  [19, [153, 131, 60]],
  [20, [169, 71, 62]],
];
function colour(t) {
  if (!Number.isFinite(t)) return "#30343b";
  if (t <= STOPS[0][0]) return `rgb(${STOPS[0][1].join(",")})`;
  const last = STOPS[STOPS.length - 1];
  if (t >= last[0]) return `rgb(${last[1].join(",")})`;
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a, ca] = STOPS[i];
    const [b, cb] = STOPS[i + 1];
    if (t >= a && t <= b) {
      const f = (t - a) / (b - a);
      return `rgb(${ca.map((v, j) => Math.round(v + (cb[j] - v) * f)).join(",")})`;
    }
  }
  return "#30343b";
}

// The tile itself is a little more muted than the schedule bar at its bottom,
// so the bar stands out: part grey (of the same lightness), part darker.
const TILE_MUTE = 0.3;
const TILE_DARKEN = 0.06;
function tileColour(t) {
  const m = /rgb\((\d+),(\d+),(\d+)\)/.exec(colour(t));
  if (!m) return colour(t);
  const rgb = m.slice(1).map(Number);
  const grey = 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2];
  return `rgb(${rgb.map((v) => Math.round((v + (grey - v) * TILE_MUTE) * (1 - TILE_DARKEN))).join(",")})`;
}

// How long after the guard or the user was at work the tile waits for
// Honeywell to confirm the return to the schedule.
const RECENT_WORK = 15 * 60000;

const DEFAULTS = { show_info: true, show_guard: true, show_bar: true, show_countdown: true, language: "auto" };
const SENSOR_PREFIX = "sensor.evohome_planner_";

// Today's schedule as a gradient with hard edges: [["00:00", 16], ["06:30", 20], ...].
function barGradient(today) {
  const minutes = (time) => {
    const [h, m] = String(time).split(":").map(Number);
    return h * 60 + m;
  };
  const parts = today.map(([time, temp], i) => {
    const from = (minutes(time) / 1440) * 100;
    const to = i + 1 < today.length ? (minutes(today[i + 1][0]) / 1440) * 100 : 100;
    return `${colour(Number(temp))} ${from}% ${to}%`;
  });
  return `linear-gradient(90deg, ${parts.join(", ")})`;
}

// The next switchpoint today that really changes the temperature, as [time, temp];
// null when there is none left today (then Home Assistant's own data is used).
function nextRealChange(today) {
  if (!Array.isArray(today) || !today.length) return null;
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const minutes = (time) => {
    const [h, m] = String(time).split(":").map(Number);
    return h * 60 + m;
  };
  let value = null;
  for (const [time, temp] of today) {
    if (minutes(time) <= nowMinutes) { value = Number(temp); continue; }
    if (Number(temp) !== value) return [time, Number(temp)];
  }
  return null;
}

// Today's scheduled temperature at a time "HH:MM" (the last switchpoint at or
// before it); null without a schedule.
function scheduleAt(today, time) {
  if (!Array.isArray(today) || !today.length) return null;
  const minutes = (t) => {
    const [h, m] = String(t).split(":").map(Number);
    return h * 60 + m;
  };
  let value = null;
  for (const [at, temp] of today) {
    if (minutes(at) > minutes(time)) break;
    value = Number(temp);
  }
  return Number.isFinite(value) ? value : null;
}

// When the evohome integration last fetched, and how often it fetches; one
// for all tiles, because it fetches all zones at once. "last" is Home
// Assistant's last_reported (also set when nothing changed); the frontend does
// not get it with the states, so the tiles ask for it while they count down.
// The interval is learnt from two fetches in a row (default: the
// integration's 5 minutes) and kept in the browser.
const INTERVAL_KEY = "evohome-cards-fetch-interval";
const FETCH = { last: 0, seenAt: 0, interval: 300000, request: null };
try {
  const stored = Number(localStorage.getItem(INTERVAL_KEY));
  if (stored >= 60000 && stored <= 3600000) FETCH.interval = stored;
} catch (e) { /* no storage: keep the default */ }

function checkFetch(hass, entity) {
  // One request at a time for all tiles.
  if (FETCH.request) return FETCH.request;
  FETCH.request = hass.callApi("GET", `states/${entity}`)
    .then((s) => {
      const at = Date.parse(s?.last_reported || s?.last_updated);
      if (!Number.isFinite(at)) return;
      const now = Date.now();
      // The previous answer is under a minute old and fetches are at least a
      // minute apart, so at most one fetch came in between: its gap is the interval.
      if (FETCH.last && at > FETCH.last && now - FETCH.seenAt < 60000) {
        const gap = at - FETCH.last;
        if (gap >= 60000 && gap <= 3600000) {
          FETCH.interval = Math.round(gap / 1000) * 1000;
          try { localStorage.setItem(INTERVAL_KEY, String(FETCH.interval)); } catch (e) { /* ignore */ }
        }
      }
      FETCH.last = Math.max(FETCH.last, at);
      FETCH.seenAt = now;
    })
    .catch(() => {})
    .finally(() => { FETCH.request = null; });
  return FETCH.request;
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

class EvohomeZoneCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("evohome-zone-card-editor");
  }

  static getStubConfig(hass) {
    const zone = Object.keys(hass?.states || {}).find(
      (id) => id.startsWith("climate.") && hass.states[id].attributes?.status?.setpoint_status,
    ) || Object.keys(hass?.states || {}).find((id) => id.startsWith("climate."));
    return { entity: zone || "" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Choose a climate entity (entity: climate.xxx)");
    this._config = { ...DEFAULTS, ...config };
    this._key = null;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._subscribe();
    this._render();
  }

  connectedCallback() {
    // Keeps the countdown and the "now" mark going without other changes. All
    // tiles tick at the same moments (:00 and :30), so they count down alike.
    const tick = () => { this._checkFetch(); this._render(); };
    this._align = setTimeout(() => {
      tick();
      this._timer = setInterval(tick, 30000);
    }, 30000 - (Date.now() % 30000));
    this._subscribe();
  }

  disconnectedCallback() {
    clearTimeout(this._align);
    clearInterval(this._timer);
    this._unsub?.then((off) => off()).catch(() => {});
    this._unsub = null;
  }

  // A change to this zone made by the logged-in user in Home Assistant itself
  // (e.g. its own controls) starts the countdown; changes by the guard or by
  // automations do not (they come from another user or none). Only admins
  // may listen to these events; for others this part is left out.
  _subscribe() {
    if (this._unsub || !this.isConnected || !this._hass?.connection || !this._hass.user?.is_admin) return;
    this._unsub = this._hass.connection.subscribeEvents((event) => {
      const d = event.data || {};
      if (!["climate", "evohome"].includes(d.domain) || !this._config) return;
      if (!event.context?.user_id || event.context.user_id !== this._hass.user?.id) return;
      const ids = [].concat(d.service_data?.entity_id || []);
      if (!ids.includes(this._config.entity)) return;
      this._action = { at: Date.now(), kind: "update" };
      this._ownChangeAt = this._action.at;
      this._checkFetch();
      this._render();
    }, "call_service");
    this._unsub.catch(() => {});
  }

  getCardSize() {
    return 2;
  }

  // What the guard's override is doing, or null when the guard is not at work:
  // "sent": sent, Home Assistant does not show it yet;
  // "confirmed": Home Assistant shows the override with the guard's end time;
  // "back": the end time has passed (evohome follows the schedule again),
  //         Home Assistant does not show it yet.
  _guardPhase(a, planner) {
    if (!planner?.reverting) return null;
    const sp = a?.status?.setpoint_status || {};
    const until = Date.parse(planner.own_until || sp.until);
    if (!Number.isFinite(until)) return null;
    if (Date.now() >= until) return "back";
    const shown = sp.setpoint_mode === "TemporaryOverride" && Math.abs(Date.parse(sp.until) - until) <= 120000;
    return shown ? "confirmed" : "sent";
  }

  // The schedule's temperature when the zone is back on the schedule but
  // Honeywell still gives the old set temperature (it sends the mode before
  // the temperature); null otherwise. Only shortly after the guard or the
  // user was at work, and only when the controller is in its normal mode
  // (in Eco or Away a zone follows the schedule with another temperature).
  // Signs of recent work: the guard's pill seen, a change of the user, the
  // zone seen going from manual to the schedule (the guard is often so quick
  // that its pill never shows), or the guard's sensor changed (Home
  // Assistant keeps that time, so this also works after a reload).
  _staleTarget(a, plannerObj) {
    const sp = a?.status?.setpoint_status || {};
    const points = a?.status?.setpoints || {};
    const scheduled = Number(points.this_sp_temp);
    const target = Number(a?.temperature);
    const now = Date.now();
    const work = Math.max(this._guardSeen || 0, this._action?.at || 0, this._returnSeen || 0,
      Date.parse(plannerObj?.last_updated) || 0);
    if (sp.setpoint_mode !== "FollowSchedule" || !Number.isFinite(scheduled) || !Number.isFinite(target)
        || Math.abs(target - scheduled) < 0.05 || now - work > RECENT_WORK
        || !(Date.parse(points.next_sp_from) > now)) return null;
    for (const s of Object.values(this._hass.states)) {
      const status = s.attributes?.status;
      const mode = (status?.system_mode_status || status?.systemModeStatus)?.mode;
      if (mode) return ["Auto", "AutoWithReset"].includes(mode) ? scheduled : null;
    }
    return null;
  }

  // Starts or ends the guard's countdown to go with its phase.
  _followGuard(phase, plannerObj) {
    const kind = { sent: "confirm", back: "back" }[phase];
    if (kind && this._action?.kind !== kind) {
      const at = kind === "back"
        ? Date.parse(plannerObj.attributes.own_until) || Date.now()
        : Date.parse(plannerObj.last_updated) || Date.now();
      this._action = { at, kind };
      this._checkFetch();
    } else if (!kind && ["confirm", "back"].includes(this._action?.kind)) {
      this._action = null;
    }
  }

  // A user's change waits for the next fetch after it; the guard's countdown
  // runs until the tile shows the next phase (a fetch may come before evohome
  // has it). At most 15 minutes.
  _waiting() {
    const act = this._action;
    if (!this._config?.show_countdown || !act || Date.now() - act.at > 15 * 60000) return false;
    return act.kind !== "update" || !(FETCH.last >= act.at);
  }

  // Asks Home Assistant when evohome was last fetched (shared by all tiles),
  // only while this tile counts down.
  _checkFetch() {
    if (!this._waiting() || !this._hass?.callApi) return;
    checkFetch(this._hass, this._config.entity).then(() => this._render());
  }

  // "update in ±3 min" while a change of the user or the guard waits for
  // Home Assistant's next fetch of evohome; "" when nothing waits.
  _countdown(tx) {
    if (!this._waiting()) return null;
    const now = Date.now();
    let lastFetch = FETCH.last;
    if (!lastFetch) {
      // Not known (yet): the latest change of any evohome zone stands for it.
      lastFetch = 0;
      for (const [id, s] of Object.entries(this._hass.states)) {
        if (id.startsWith("climate.") && s.attributes?.status?.setpoint_status) {
          lastFetch = Math.max(lastFetch, Date.parse(s.last_updated) || 0);
        }
      }
      if (this._action.kind === "update" && lastFetch >= this._action.at) return null;
    }
    const left = lastFetch + FETCH.interval - now;
    // A long and a short form; the short one is for tiles of phone width. The
    // long one says what will be seen: an update, the guard's confirmation,
    // or the return to the schedule.
    const k = this._action.kind;
    if (left > 60000) {
      const n = Math.ceil(left / 60000);
      return { long: tx[`${k}_in`].replace("{n}", n), short: tx.update_in_short.replace("{n}", n) };
    }
    if (left > 0) return { long: tx[`${k}_lt`], short: tx.update_lt_short };
    return { long: tx[`${k}_soon`], short: tx.update_soon_short };
  }

  _render() {
    if (!this._config || !this._hass) return;
    const stateObj = this._hass.states[this._config.entity];
    // Extra information from the Evohome Planner app, when it is installed.
    const objectId = this._config.entity.split(".")[1];
    const plannerObj = this._hass.states[SENSOR_PREFIX + objectId];
    const planner = plannerObj && !["unavailable", "unknown"].includes(plannerObj.state)
      ? plannerObj.attributes : null;
    const lang = languageOf(this._config, this._hass);
    const phase = this._guardPhase(stateObj?.attributes, planner);
    if (phase) this._guardSeen = Date.now();
    const mode = stateObj?.attributes?.status?.setpoint_status?.setpoint_mode;
    if (this._lastMode && this._lastMode !== "FollowSchedule" && mode === "FollowSchedule") this._returnSeen = Date.now();
    this._lastMode = mode;
    // Back on the schedule, but Honeywell still gives the old set temperature:
    // wait for its confirmation, with the guard's pill if it was at work.
    const stale = this._staleTarget(stateObj?.attributes, plannerObj);
    if (stale !== null) {
      if (this._action?.kind !== "confirm") {
        this._action = { at: Date.now(), kind: "confirm" };
        this._checkFetch();
      }
    } else {
      this._followGuard(phase, plannerObj);
    }
    const countdown = this._countdown(TEXT[lang]);
    // Only redraw when something we show has changed (the "now" mark: every 5 minutes).
    const key = [stateObj, plannerObj, lang, this._config, Math.floor(Date.now() / 300000), countdown?.long, phase, stale];
    if (this._key && key.every((v, i) => v === this._key[i])) return;
    this._key = key;

    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.addEventListener("click", () => this._moreInfo());
    }
    const tx = TEXT[lang];
    if (!stateObj) {
      this.shadowRoot.innerHTML = `${STYLE}<ha-card class="missing">${esc(tx.not_found)}: ${esc(this._config.entity)}</ha-card>`;
      return;
    }

    const a = stateObj.attributes;
    const locale = lang === "nl" ? "nl-NL" : "en-GB";
    const sep = lang === "nl" ? "," : ".";
    const degrees = (v) => Number(v).toFixed(1).replace(".", sep) + "\u00b0";
    const current = Number(a.current_temperature);
    const target = Number(a.temperature);
    const name = this._config.name || a.friendly_name || this._config.entity;
    const hasBar = Boolean(this._config.show_bar && Array.isArray(planner?.today) && planner.today.length);
    // The guard's pill: when its pill was seen, or when it watches this zone
    // and the return to the schedule was not a change of the user.
    const ownChange = this._ownChangeAt && Date.now() - this._ownChangeAt <= RECENT_WORK;
    const guardRecent = Date.now() - (this._guardSeen || 0) <= RECENT_WORK
      || (plannerObj?.state === "on" && !ownChange);
    let info = this._config.show_info ? this._info(a, planner, tx, locale, degrees, phase, hasBar) : null;
    if (stale !== null && this._config.show_info) info = { text: `${tx.back_to} ${degrees(stale)}`, guard: guardRecent };
    // Guard active: a pill with a shield on its right edge; light green once
    // Home Assistant shows that evohome has the guard's override.
    const guard = Boolean(info?.guard && this._config.show_guard);
    const pill = guard ? ` guard${phase === "confirmed" ? " confirmed" : ""}` : "";
    const title = guard ? (phase === "confirmed" ? tx.guard_confirmed : tx.reverting) : "";
    const infoHtml = info?.text
      ? `<div class="info${pill}"${guard ? ` title="${esc(title)}"` : ""}>
          <span>${esc(info.text)}</span>${guard ? SHIELD : ""}</div>`
      : "";
    let bar = "";
    if (hasBar) {
      const now = new Date();
      const nowPct = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
      bar = `<div class="bar" style="background:${barGradient(planner.today)}">
        <div class="now" style="left:${nowPct}%"></div></div>`;
    }

    this.shadowRoot.innerHTML = `${STYLE}
      <ha-card style="background:linear-gradient(90deg, ${tileColour(current)} 0%, ${tileColour(stale ?? target)} 100%)">
        <div class="head"><div class="name">${esc(name)}</div>
          ${countdown ? `<div class="countdown" title="${esc(countdown.long)}">${REFRESH}<span class="long">${esc(countdown.long)}</span><span class="short">${esc(countdown.short)}</span></div>` : ""}</div>
        <div class="current">${Number.isFinite(current) ? degrees(current) : "\u2014"}</div>
        <div class="target">
          <div class="small">${esc(tx.set)}</div>
          ${stale !== null
            ? `<div class="value pending" title="${esc(tx.pending_target.replace("{temp}", degrees(target)))}">${REFRESH}${degrees(stale)}</div>`
            : `<div class="value">${Number.isFinite(target) ? degrees(target) : "\u2014"}</div>`}
        </div>
        ${infoHtml}
        ${bar}
      </ha-card>`;
    this.shadowRoot.querySelector("ha-card").classList.toggle("with-bar", Boolean(bar));
  }

  // The line in the middle, from Home Assistant's own evohome attributes, and
  // with Evohome Planner from today's schedule (to skip switchpoints that
  // change nothing). With the schedule bar it only shows the guard and a
  // manual temperature; the next change of the schedule is in the bar.
  _info(a, planner, tx, locale, degrees, phase, hasBar) {
    const status = a.status || {};
    const sp = status.setpoint_status || {};
    const next = status.setpoints || {};
    const when = (iso) => {
      const d = new Date(iso);
      if (isNaN(d)) return "";
      const time = d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
      return d.toDateString() === new Date().toDateString()
        ? time
        : `${d.toLocaleDateString(locale, { weekday: "short" })} ${time}`;
    };
    // The guard ends a manual temperature: when, and the schedule's value then.
    const guardUntil = planner?.reverting ? (planner.own_until || sp.until) : null;
    if (guardUntil && !isNaN(new Date(guardUntil))) {
      const d = new Date(guardUntil);
      const hhmm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      const temp = d.toDateString() === new Date().toDateString() ? scheduleAt(planner.today, hhmm) : null;
      const to = temp !== null ? degrees(temp) : tx.to_schedule;
      // Past the end time: evohome is back on the schedule; Home Assistant will show it.
      if (phase === "back") return { text: `${tx.back_to} ${to}`, guard: true };
      return { text: `${tx.at} ${when(guardUntil)} \u2192 ${to}`, guard: true };
    }
    if (sp.setpoint_mode === "TemporaryOverride" && sp.until) return { text: `${tx.until} ${when(sp.until)}`, guard: false };
    if (sp.setpoint_mode === "TemporaryOverride" || sp.setpoint_mode === "PermanentOverride") return { text: tx.permanent, guard: false };
    if (hasBar) return null;
    const change = nextRealChange(planner?.today);
    if (change) return { text: `${tx.at} ${change[0]} \u2192 ${degrees(change[1])}`, guard: false };
    // Home Assistant's next switchpoint; left out when it changes nothing.
    const nextTemp = Number(next.next_sp_temp);
    if (next.next_sp_from && Number.isFinite(nextTemp) && nextTemp !== Number(a.temperature)) {
      return { text: `${tx.at} ${when(next.next_sp_from)} \u2192 ${degrees(nextTemp)}`, guard: false };
    }
    return null;
  }

  _moreInfo() {
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId: this._config.entity }, bubbles: true, composed: true,
    }));
  }
}

// The guard's shield: green with a thin dark edge, a sheen on the left half
// and a check mark; a plain shield shape so it stays clear from afar.
const SHIELD = `<svg class="shield" viewBox="0 0 24 26" aria-hidden="true">
  <defs><linearGradient id="shield-fill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7be495"/><stop offset=".55" stop-color="#2fae52"/><stop offset="1" stop-color="#1b7a36"/>
  </linearGradient></defs>
  <path d="M12 1.5 2.8 5.2v6.6c0 6 3.9 11.2 9.2 12.7 5.3-1.5 9.2-6.7 9.2-12.7V5.2Z"
        fill="url(#shield-fill)" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M12 3.4 4.6 6.4v5.4c0 4.9 3.1 9.2 7.4 10.7Z" fill="#fff" opacity=".18"/>
  <path d="M7.6 13.1l3 3 5.9-6.3" fill="none" stroke="#fff" stroke-width="2.3"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// "Refresh" arrow (Material Design Icons) for the countdown.
const REFRESH = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z"/></svg>`;

const STYLE = `<style>
  :host { display: block; cursor: pointer; container-type: inline-size; }
  ha-card {
    display: grid;
    /* Equal outer columns keep the middle one in the middle of the tile,
       however long the name or the temperatures are. */
    grid-template-areas: "head head target" "current info target";
    grid-template-columns: 1fr auto 1fr;
    grid-template-rows: auto 1fr;
    column-gap: 10px;
    height: 82px; box-sizing: border-box; padding: 12px 18px;
    border-radius: 16px; border: none; color: white; overflow: hidden; position: relative;
  }
  ha-card.missing { display: block; height: auto; color: var(--primary-text-color); background: var(--card-background-color); }
  /* The name, and next to it the countdown (which the name gives way to). */
  .head { grid-area: head; display: flex; align-items: center; gap: 12px; min-width: 0; }
  .name { flex: 0 1 auto; min-width: 0; font-size: 15px; font-weight: 500; line-height: 1.2;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .current { grid-area: current; align-self: center; justify-self: start;
             font-size: 32px; font-weight: 600; line-height: 1; }
  .target { grid-area: target; align-self: center; justify-self: end; text-align: right; }
  .value { font-size: 21px; font-weight: 500; line-height: 1.25; }
  /* The schedule's temperature, not yet confirmed by Honeywell. */
  .value.pending { opacity: .75; display: flex; align-items: center; justify-content: flex-end; gap: 4px; }
  .value.pending svg { width: 15px; height: 15px; fill: currentColor; flex: none; }
  .small { font-size: 11px; opacity: .85; line-height: 1.3; }
  /* The next change, in the middle at the height of the measured temperature. */
  .info { grid-area: info; justify-self: center; align-self: center; min-width: 0; max-width: 100%;
          display: flex; align-items: center; box-sizing: border-box;
          font-size: 15px; font-weight: 500; line-height: 1.2; white-space: nowrap; opacity: .9; }
  .info span { overflow: hidden; text-overflow: ellipsis; }
  /* Guard active: stands out, on a light pill, the shield lying over its right edge. */
  .info.guard { opacity: 1; font-weight: 700; padding: 3px 18px 3px 12px; border-radius: 999px;
                background: rgba(255, 255, 255, .24); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .25);
                position: relative; }
  /* Home Assistant shows that evohome has the guard's override: very light green. */
  .info.guard.confirmed { background: rgba(120, 230, 145, .5); box-shadow: inset 0 0 0 1px rgba(190, 255, 205, .6); }
  .shield { position: absolute; right: -11px; top: 50%; transform: translateY(-50%);
            width: 24px; height: 26px; flex: none;
            filter: drop-shadow(1px 2px 2px rgba(0, 0, 0, .55)); }
  /* Waiting for Home Assistant's next fetch: small, but readable. */
  .countdown { flex: none; display: flex; align-items: center; gap: 4px;
               font-size: 13px; line-height: 1.2; opacity: .85; white-space: nowrap; }
  .countdown .short { display: none; }
  /* Phone width: the short form, so the name keeps its room. */
  @container (max-width: 480px) {
    .countdown .long { display: none; }
    .countdown .short { display: inline; }
  }
  .countdown svg { width: 15px; height: 15px; flex: none; fill: currentColor; }
  /* Narrow tile (e.g. two side by side on a phone): the line gets its own row. */
  @container (max-width: 320px) {
    ha-card { grid-template-areas: "head target" "current target" "info info";
              grid-template-columns: 1fr auto; grid-template-rows: auto auto auto; height: auto; }
    .head { flex-wrap: wrap; row-gap: 2px; }
    .info { margin-top: 6px; }
  }
  ha-card.with-bar { padding-bottom: 14px; }
  /* Fills the bottom of the tile; the tile's rounded corners clip it. A thin dark
     line on top keeps it visible where its colour equals the tile's. */
  .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 8px;
         box-shadow: 0 -1px 0 rgba(0, 0, 0, .35); }
  .now { position: absolute; top: -3px; bottom: -1px; width: 3px; margin-left: -2.5px;
         background: #fff; border: 1px solid #000; }
</style>`;

class EvohomeZoneCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...DEFAULTS, ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    const tx = TEXT[languageOf({ language: "auto" }, this._hass)];
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (e) => {
        this._config = e.detail.value;
        this.dispatchEvent(new CustomEvent("config-changed", {
          detail: { config: this._config }, bubbles: true, composed: true,
        }));
      });
      this.appendChild(this._form);
    }
    this._form.computeLabel = (schema) => tx[schema.name] || schema.name;
    this._form.schema = [
      { name: "entity", required: true, selector: { entity: { domain: "climate" } } },
      { name: "name", selector: { text: {} } },
      { name: "show_info", selector: { boolean: {} } },
      { name: "show_guard", selector: { boolean: {} } },
      { name: "show_bar", selector: { boolean: {} } },
      { name: "show_countdown", selector: { boolean: {} } },
      LANGUAGE_FIELD(tx),
    ];
    this._form.hass = this._hass;
    this._form.data = this._config;
  }
}

function LANGUAGE_FIELD(tx) {
  return {
    name: "language",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "auto", label: tx.language_auto },
          { value: "nl", label: "Nederlands" },
          { value: "en", label: "English" },
        ],
      },
    },
  };
}

// A visual editor: an ha-form with the given fields.
class FormEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...this.constructor.defaults, ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    const tx = TEXT[languageOf({ language: "auto" }, this._hass)];
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (e) => {
        this._config = e.detail.value;
        this.dispatchEvent(new CustomEvent("config-changed", {
          detail: { config: this._config }, bubbles: true, composed: true,
        }));
      });
      this.appendChild(this._form);
    }
    this._form.computeLabel = (schema) => tx[schema.name] || schema.name;
    this._form.schema = [...this.constructor.fields, LANGUAGE_FIELD(tx)];
    this._form.hass = this._hass;
    this._form.data = this._config;
  }
}

// --- Evohome Planner API (through the REST commands of its package) -------

class PlannerError extends Error {
  // kind: "no_package" (no such REST command), "unreachable" (app down)
  // or "api" (the app answered with an error)
  constructor(kind, message, code) {
    super(message);
    this.kind = kind;
    this.code = code;
  }
}

// Calls rest_command.<service> and returns the app's JSON answer. Through
// Home Assistant, because only Home Assistant itself can reach the app.
async function callPlanner(hass, service, data = {}) {
  let result;
  try {
    result = await hass.callWS({
      type: "call_service", domain: "rest_command", service,
      service_data: data, return_response: true,
    });
  } catch (err) {
    const missing = /not.?found/i.test(`${err?.code || ""} ${err?.message || ""}`);
    throw new PlannerError(missing ? "no_package" : "unreachable", err?.message || String(err));
  }
  const response = result?.response || {};
  const content = response.content;
  if (response.status === 200 && content && typeof content === "object") return content;
  if (content && typeof content === "object" && content.error) {
    throw new PlannerError("api", content.error, content.code);
  }
  throw new PlannerError("unreachable", `HTTP ${response.status ?? "?"}`);
}

function errorText(tx, err) {
  if (err instanceof PlannerError) {
    if (err.kind === "no_package") return tx.no_package;
    if (err.kind === "unreachable") return `${tx.unreachable} (${err.message})`;
    return (err.code && tx.errors[err.code]) || err.message;
  }
  return String(err?.message || err);
}

// Numbers as the app writes them: 20.5 / 20,5, and 20 (not 20.0).
function numberText(lang, value) {
  const text = String(Number(value));
  return lang === "nl" ? text.replace(".", ",") : text;
}

function durationText(tx, lang, minutes) {
  const n = Number(minutes);
  return n < 60 ? tx.min.replace("{n}", n) : tx.hours.replace("{n}", numberText(lang, n / 60));
}

// A log line in the card's language, from {key, params}; else the English text.
function activityText(tx, lang, item) {
  let missing = false;
  const fill = (message) => {
    const template = tx.activity[message?.key];
    if (!template) {
      missing = true;
      return "";
    }
    return template.replace(/\{(\w+)\}/g, (all, name) => {
      const value = message.params?.[name];
      if (value && typeof value === "object") return fill(value);
      if (name === "minutes") return durationText(tx, lang, value);
      if (name === "temp") return numberText(lang, value);
      if (name === "days") {
        return String(value || "").split(",").filter(Boolean)
          .map((d) => tx.day_long[DAYS.indexOf(d)] ?? d).join(", ");
      }
      return value ?? all;
    });
  };
  const text = fill(item);
  return (!missing && text) || item.text || "";
}

// --- schedule helpers -----------------------------------------------------

// One day as [["00:00", temp], ...] for barGradient: before its first
// switchpoint a day has the last temperature of the day(s) before.
function dayBar(schedule, index) {
  let carry;
  for (let back = 1; back <= 7 && carry === undefined; back++) {
    const points = schedule?.[DAYS[(index - back + 7) % 7]] || [];
    if (points.length) carry = points[points.length - 1].temperature;
  }
  const points = (schedule?.[DAYS[index]] || []).map((p) => [p.time, p.temperature]);
  if (carry === undefined) carry = points.length ? points[0][1] : NaN;
  return [["00:00", carry], ...points];
}

const toMinutes = (time) => {
  const [h, m] = String(time).split(":").map(Number);
  return h * 60 + m;
};

function degreesText(lang, t) {
  return `${Number(t).toFixed(1).replace(".", lang === "nl" ? "," : ".")}°`;
}

// "06:30 20,0° · 22:00 15,0°" as HTML, without switchpoints that change
// nothing. With ``compare`` (the bar before a change) new points are bold.
function pointsHtml(lang, bar, compare) {
  const effective = (b) => {
    const out = [];
    let last = b[0][1];
    for (const [time, temp] of b.slice(1)) {
      if (Number(temp) === Number(last)) continue;
      out.push([time, Number(temp)]);
      last = temp;
    }
    return out;
  };
  const points = effective(bar);
  if (!points.length) return esc(degreesText(lang, bar[0][1]));
  const old = compare ? new Set(effective(compare).map(([t, v]) => `${t} ${v}`)) : null;
  return points.map(([time, temp]) => {
    const text = esc(`${time} ${degreesText(lang, temp)}`);
    return old && !old.has(`${time} ${temp}`) ? `<b>${text}</b>` : text;
  }).join(" · ");
}

function valueAt(bar, minute) {
  let value = bar[0][1];
  for (const [time, temp] of bar) if (toMinutes(time) <= minute) value = temp;
  return Number(value);
}

// Where two bars differ, as [[fromMinute, toMinute], ...] (10-minute steps).
function changedRanges(before, after) {
  const ranges = [];
  for (let m = 0; m < 1440; m += 10) {
    if (valueAt(before, m) === valueAt(after, m)) continue;
    const last = ranges[ranges.length - 1];
    if (last && last[1] === m) last[1] = m + 10;
    else ranges.push([m, m + 10]);
  }
  return ranges;
}

// A thin line at every switchpoint, so points show even where the colour hardly changes.
function ticksHtml(bar) {
  return bar.slice(1).filter(([time]) => toMinutes(time) > 0)
    .map(([time]) => `<div class="tick" style="left:${(toMinutes(time) / 1440) * 100}%"></div>`).join("");
}

function nowPercent() {
  const now = new Date();
  return ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
}

const todayIndex = () => (new Date().getDay() + 6) % 7;

const PANEL_STYLE = `<style>
  :host { display: block; }
  ha-card { padding: 12px 16px 16px; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
  .head:last-child { margin-bottom: 0; }
  .title { font-size: 18px; font-weight: 500; }
  .subtitle { font-size: 15px; font-weight: 500; }
  input { font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
          border: 1px solid var(--divider-color); border-radius: 6px; padding: 4px 6px; }
  .msg { padding: 8px 0; color: var(--secondary-text-color); }
  .error { color: var(--error-color, #db4437); padding: 6px 0; white-space: pre-line; }
  .ok { color: var(--success-color, #43a047); padding: 6px 0; }
  .zones { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .day { display: grid; grid-template-columns: 30px 1fr; align-items: center; gap: 2px 8px; margin: 4px 0; }
  .day .label { font-size: 12px; color: var(--secondary-text-color); }
  .day.today .label { color: var(--primary-text-color); font-weight: 600; }
  .bar { position: relative; height: 12px; border-radius: 4px; }
  .now { position: absolute; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: var(--primary-text-color); }
  .tick { position: absolute; top: 0; bottom: 0; width: 1px; margin-left: -.5px; background: rgba(0, 0, 0, .55); }
  .diff { position: absolute; top: -3px; bottom: -3px; box-sizing: border-box; border-radius: 4px;
          border: 2px solid var(--primary-text-color); }
  .day.edit { cursor: pointer; }
  .day.edit:hover .bar { outline: 1px solid var(--primary-text-color); }
  .day.selected .label { color: var(--primary-color); font-weight: 600; }
  .points { grid-column: 2; font-size: 11px; color: var(--secondary-text-color); }
  .points b { color: var(--primary-text-color); }
  .zone-name { font-size: 13px; font-weight: 500; margin-top: 8px; }
  .dot { color: var(--primary-color); font-weight: 700; margin-left: 3px; }
  .chip.on .dot { color: inherit; }
  .changes { margin-top: 12px; padding: 8px 10px; border-radius: 8px; font-size: 13px;
             background: var(--secondary-background-color); border-left: 3px solid var(--primary-color); }
  .point { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
  .point button.icon { font: inherit; border: none; background: none; color: var(--secondary-text-color);
                       cursor: pointer; padding: 2px 6px; font-size: 15px; }
  .point button.icon:hover { color: var(--error-color, #db4437); }
  .subhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  /* A head that folds: the whole line can be clicked. */
  .foldable { cursor: pointer; border-radius: 8px; margin-left: -6px; margin-right: -6px; padding-left: 6px; padding-right: 6px; }
  .foldable:hover { background: var(--secondary-background-color); }
  .foldable:hover button.fold { color: var(--primary-text-color); }
  /* Fold button: a dash folds in, a square folds out. */
  button.fold { display: inline-flex; align-items: center; justify-content: center; flex: none;
                width: 30px; height: 30px; padding: 0; border: none; border-radius: 6px; background: none;
                color: var(--secondary-text-color); cursor: pointer; }
  button.fold:hover { color: var(--primary-text-color); background: var(--secondary-background-color); }
  button.fold .dash { width: 12px; border-top: 2px solid currentColor; }
  button.fold .square { width: 11px; height: 11px; box-sizing: border-box; border: 2px solid currentColor; border-radius: 2px; }
  .form { border-top: 1px solid var(--divider-color); margin-top: 12px; padding-top: 10px; }
  /* Sub-panels inside the edit panel. */
  .sub { border: 1px solid var(--divider-color); border-radius: 8px; padding: 6px 10px; margin-top: 8px;
         background: rgba(127, 127, 127, .06); }
  .sub .subhead { font-size: 14px; font-weight: 500; min-height: 30px; }
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 0; }
  .row > .name { min-width: 90px; font-size: 13px; }
  /* Chips look clickable: filled, with a border that turns to the theme colour on hover. */
  .chip { font: inherit; font-size: 12px; border: 1px solid rgba(127, 127, 127, .55); border-radius: 14px;
          padding: 2px 9px; cursor: pointer; background: var(--secondary-background-color); color: var(--primary-text-color); }
  .chip:hover:not(:disabled) { border-color: var(--primary-color); }
  .chip.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
  .chip.quick { border-style: dashed; }
  .zones .chip { font-size: 13px; padding: 4px 12px; }
  input[type=number] { width: 70px; }
  .hint { font-size: 11px; color: var(--secondary-text-color); }
  button.main, button.second { font: inherit; border-radius: 6px; padding: 6px 14px; cursor: pointer; }
  button.main { border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); }
  button.second { border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); }
  button:disabled { opacity: .5; cursor: default; }
  .proposal { margin-top: 10px; padding: 8px 10px; border-radius: 8px; background: var(--secondary-background-color); }
  .tag { font-size: 10px; text-transform: uppercase; color: var(--secondary-text-color); }
  .buttons { display: flex; gap: 8px; margin-top: 8px; align-items: center; flex-wrap: wrap; }
  .spinner { width: 16px; height: 16px; border: 2px solid var(--divider-color); border-top-color: var(--primary-color);
             border-radius: 50%; animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  /* Line 1: time and zone; line 2: the text, under the zone. One time
     column for all lines, so the zones line up. */
  ul.log { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: auto 1fr; }
  ul.log li { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; gap: 1px 8px; padding: 5px 0;
              border-bottom: 1px solid var(--divider-color); font-size: 13px; }
  ul.log li:last-child { border-bottom: none; }
  ul.log .time { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }
  ul.log .zone { font-weight: 600; }
  ul.log .text { grid-column: 2; font-size: 12px; color: var(--secondary-text-color); }
  ul.log li.warning .text { color: var(--warning-color, #ffa600); }
</style>`;

// --- shared building blocks of the panel cards ------------------------------
// Every button carries data-action (and data-value); the cards look the action
// up in a table, so a new button is one entry there.

// A dash folds in, a square folds out.
function foldButton(tx, open, action = "fold") {
  const label = esc(open ? tx.collapse : tx.expand);
  return `<button class="fold" data-action="${action}" title="${label}" aria-label="${label}" aria-expanded="${open}">`
    + `<span class="${open ? "dash" : "square"}"></span></button>`;
}

// A row of chips: items [{value, label, dot}], the chosen values marked "on"; a dot marks drafts.
function chipsHtml(items, chosen, action, { quick = false, disabled = false } = {}) {
  return items.map(({ value, label, dot = false }) => {
    const classes = ["chip", quick && "quick", chosen.includes(value) && "on"].filter(Boolean).join(" ");
    return `<button class="${classes}" data-action="${action}" data-value="${esc(value)}"${disabled ? " disabled" : ""}>${esc(label)}${dot ? '<span class="dot">•</span>' : ""}</button>`;
  }).join("");
}

// Runs the action of the clicked element; returns false when there is none.
function runAction(card, actions, e) {
  const el = e.target.closest("[data-action]");
  if (!el || el.disabled) return false;
  const action = actions[el.dataset.action];
  if (!action) return false;
  action.call(card, el.dataset.value);
  return true;
}

// --- weekly schedule card -------------------------------------------------
// As on the web page of the app: changes are drafts per zone (a dot marks
// the zone and the day), copied days and zones too; one proposal applies
// them all. Drafts live only in the card's memory.

const SCHEDULE_DEFAULTS = { language: "auto" };
const MAX_POINTS = 6;
const STEP = 10;  // minutes
const WEEKDAYS = [0, 1, 2, 3, 4];
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

const timeText = (minute) =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
const clone = (value) => JSON.parse(JSON.stringify(value));

// A schedule as the card keeps it: every day sorted, temperatures as numbers.
function normalSchedule(schedule) {
  const out = {};
  for (const day of DAYS) {
    out[day] = (schedule?.[day] || [])
      .map((p) => ({ time: p.time, temperature: Number(p.temperature) }))
      .sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  }
  return out;
}
const sameDay = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sameSchedule = (a, b) => DAYS.every((day) => sameDay(a?.[day], b?.[day]));

// A point at 00:00 that only repeats where the day before ends changes
// nothing; the editor leaves it out (it goes when the day is edited).
function hiddenMidnight(schedule, i) {
  const points = schedule[DAYS[i]];
  return points.length > 1 && toMinutes(points[0].time) === 0
    && points[0].temperature === Number(dayBar(schedule, i)[0][1]);
}

// What the buttons do (this = the card). After an action the card redraws.
const SCHEDULE_ACTIONS = {
  zone(id) { this._selectZone(id); },
  edit(day) { this._openDay(Number(day)); },
  fold() {
    if (this._s.panel) this._s.panel = null;
    else this._openDay(todayIndex());
    this._s.result = null;
  },
  // Day editor
  add() {
    this._editDay((points) => {
      const used = new Set(points.map((p) => toMinutes(p.time)));
      const last = points[points.length - 1];
      let at = last ? Math.min(toMinutes(last.time) + 60, 1440 - STEP) : 420;
      while (used.has(at) && at > 0) at -= STEP;
      points.push({ time: timeText(at), temperature: last ? last.temperature : 20 });
    });
  },
  remove(n) { this._editDay((points) => points.splice(Number(n), 1)); },
  day(i) { this._toggle("to", Number(i)); },
  days(list) {
    const day = this._s.panel.day;
    this._s.panel.to = list.split(",").map(Number).filter((i) => i !== day);
  },
  copy_days() { this._copyDays(); },
  // Whole zone
  zone_fold() { this._foldZoneCopy(); },
  to(id) { this._toggle("zoneTo", id); },
  copy_go() { this._copyZone(); },
  reset_zone() {
    delete this._s.drafts[this._s.zoneId];
    this._s.result = null;
  },
  // All drafts
  review() { this._propose(); },
  discard() {
    Object.assign(this._s, { drafts: {}, proposal: null, result: null });
  },
  apply() { this._apply(); },
  cancel() { this._s.proposal = null; },  // the app forgets it after 30 minutes
};

class EvohomeScheduleCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("evohome-schedule-card-editor");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { ...SCHEDULE_DEFAULTS, ...(config || {}) };
    this._started = false;
    this._s = {
      zones: null,     // [{zone_id, name}] for the zone buttons and copying
      zone: null,      // what we ask the app for (zone id, or the configured name)
      zoneId: null,    // the zone id the app answered with
      saved: {},       // zone id -> {name, schedule} as evohome has it
      drafts: {},      // zone id -> edited schedule (only while it differs)
      error: "", loading: true,
      // The panel: null (folded) or {day, to: [days to copy to], zoneOpen, zoneTo: [zone ids]}.
      panel: null,
      proposal: null, busy: false, result: null,
    };
    if (this._hass) this._start();
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    const lang = languageOf(this._config, hass);
    if (first || lang !== this._lang) {
      this._lang = lang;
      this._render();
    }
    if (!this._started && this._config) this._start();
  }

  getCardSize() {
    return 9;
  }

  get _tx() {
    return TEXT[languageOf(this._config, this._hass)];
  }

  // --- data ---------------------------------------------------------------

  _current(id) {
    return this._s.drafts[id] || this._s.saved[id]?.schedule;
  }

  _changed(id) {
    return Boolean(this._s.drafts[id]);
  }

  _name(id) {
    return this._s.saved[id]?.name || this._s.zones?.find((z) => z.zone_id === id)?.name || id;
  }

  async _start() {
    this._started = true;
    const s = this._s;
    try {
      if (this._config.zone) {
        s.zone = this._config.zone;  // name, entity id or zone id: the app finds it
      } else {
        await this._loadZones();
        s.zone = s.zones[0]?.zone_id || null;
      }
      await this._loadSchedule();
    } catch (err) {
      s.error = errorText(this._tx, err);
      s.loading = false;
      this._render();
    }
  }

  async _loadZones() {
    const answer = await callPlanner(this._hass, "evohome_planner_zones");
    // Most heated first (the most used rooms), then by name. An older app
    // has no heat_minutes: then the order stays by name.
    const heat = (z) => (typeof z.heat_minutes === "number" ? z.heat_minutes : -1);
    this._s.zones = (answer.zones || []).slice()
      .sort((a, b) => heat(b) - heat(a) || a.name.localeCompare(b.name));
  }

  // The saved schedule of a zone (from evohome, through the app); kept.
  async _fetch(zone) {
    const answer = await callPlanner(this._hass, "evohome_planner_schedule", { zone });
    this._s.saved[answer.zone_id] = { name: answer.name, schedule: normalSchedule(answer.schedule) };
    return answer.zone_id;
  }

  async _loadSchedule() {
    const s = this._s;
    if (!s.zone) {
      s.loading = false;
      s.error = this._tx.no_zones;
      this._render();
      return;
    }
    s.loading = true;
    this._render();
    try {
      s.zoneId = this._s.saved[s.zone] ? s.zone : await this._fetch(s.zone);
      s.error = "";
    } catch (err) {
      s.zoneId = null;
      s.error = errorText(this._tx, err);
    }
    s.loading = false;
    this._render();
  }

  // Changes the draft of the shown zone; a draft equal to evohome goes away.
  _editDraft(change) {
    const s = this._s;
    const id = s.zoneId;
    const draft = clone(this._current(id));
    change(draft);
    const normal = normalSchedule(draft);
    if (sameSchedule(normal, s.saved[id].schedule)) delete s.drafts[id];
    else s.drafts[id] = normal;
    s.proposal = null;
  }

  // Changes the points of the open day, as the editor shows them.
  _editDay(change) {
    const i = this._s.panel.day;
    this._editDraft((draft) => {
      const points = draft[DAYS[i]];
      if (hiddenMidnight(normalSchedule(draft), i)) points.shift();
      change(points);
    });
  }

  // --- panel ----------------------------------------------------------------

  // Opens a day; an unfolded "copy the whole zone" stays unfolded.
  _openDay(i) {
    const zoneOpen = Boolean(this._s.panel?.zoneOpen);
    Object.assign(this._s, { panel: { day: i, to: [], zoneOpen, zoneTo: [] }, result: null });
  }

  async _foldZoneCopy() {
    const s = this._s;
    s.panel.zoneOpen = !s.panel.zoneOpen;
    s.panel.zoneTo = [];
    s.result = null;
    if (!s.panel.zoneOpen || s.zones) return;
    // A card with a fixed zone has no zone list yet.
    try {
      await this._loadZones();
    } catch (err) {
      s.result = { error: errorText(this._tx, err) };
    }
    this._render();
  }

  // Adds or removes a value of the panel's list (days or zones to copy to).
  _toggle(list, value) {
    const panel = this._s.panel;
    panel[list] = panel[list].includes(value)
      ? panel[list].filter((v) => v !== value)
      : [...panel[list], value].sort();
  }

  // Another zone; its drafts stay. The panel stays open on the same day.
  async _selectZone(id) {
    const s = this._s;
    if (id === s.zoneId) return;
    const panel = s.panel;
    Object.assign(s, { zone: id, panel: null, result: null });
    await this._loadSchedule();
    if (panel) {
      this._openDay(panel.day);
      s.panel.zoneOpen = panel.zoneOpen;
    }
    this._render();
  }

  _copyDays() {
    const s = this._s;
    const tx = this._tx;
    const { day, to } = s.panel;
    if (!to.length) {
      s.result = { error: tx.choose_days };
      return;
    }
    this._editDraft((draft) => {
      for (const i of to) draft[DAYS[i]] = clone(draft[DAYS[day]]);
    });
    s.result = { ok: tx.day_copied.replace("{day}", tx.day_long[day]).replace("{days}", to.map((i) => tx.day_short[i]).join(", ")) };
    s.panel.to = [];
  }

  // The whole (draft) schedule of this zone becomes the draft of the others.
  async _copyZone() {
    const s = this._s;
    const tx = this._tx;
    const targets = s.panel.zoneTo;
    if (!targets.length) {
      s.result = { error: tx.choose_zones };
      return;
    }
    s.busy = true;
    this._render();
    const source = this._current(s.zoneId);
    const same = [];
    try {
      for (const id of targets) {
        if (!s.saved[id]) await this._fetch(id);
        if (sameSchedule(source, s.saved[id].schedule)) {
          delete s.drafts[id];
          same.push(this._name(id));
        } else {
          s.drafts[id] = clone(source);
        }
      }
      const copied = targets.length - same.length;
      s.result = { ok: [copied ? tx.zone_copied.replace("{n}", copied) : "",
        same.length ? tx.zone_same.replace("{zones}", same.join(", ")) : ""].filter(Boolean).join(" ") };
      // Done: fold the sub-panel again (on an error it stays open).
      s.panel.zoneTo = [];
      s.panel.zoneOpen = false;
      s.proposal = null;
    } catch (err) {
      s.result = { error: errorText(tx, err) };
    }
    s.busy = false;
    this._render();
  }

  // --- propose and apply ----------------------------------------------------

  async _propose() {
    const s = this._s;
    const tx = this._tx;
    const changes = Object.entries(s.drafts).map(([zone, schedule]) => ({ zone, schedule }));
    s.result = null;
    s.busy = true;
    this._render();
    try {
      const answer = await callPlanner(this._hass, "evohome_planner_propose_schedules", { changes });
      if (answer.changes?.length) s.proposal = answer;
      else s.result = { ok: tx.no_changes };
    } catch (err) {
      // An older app or package has no such command.
      const old = err instanceof PlannerError && err.kind === "no_package";
      s.result = { error: old ? tx.needs_drafts : errorText(tx, err) };
    }
    s.busy = false;
    this._render();
  }

  async _apply() {
    const s = this._s;
    const tx = this._tx;
    s.busy = true;
    this._render();
    try {
      const answer = await callPlanner(this._hass, "evohome_planner_apply", { proposal_id: s.proposal.id });
      s.result = answer.ok
        ? { ok: tx.applied }
        : { error: `${tx.applied_problems}\n${(answer.problems || []).join("\n")}` };
    } catch (err) {
      s.result = { error: errorText(tx, err) };
    }
    // Read evohome again. A draft that now equals evohome was written; the
    // others (not written, or not applied at all) stay.
    s.saved = {};
    s.proposal = null;
    await this._loadSchedule();
    for (const id of Object.keys(s.drafts)) {
      try {
        if (!s.saved[id]) await this._fetch(id);
        if (sameSchedule(s.drafts[id], s.saved[id].schedule)) delete s.drafts[id];
      } catch (err) { /* keep the draft */ }
    }
    s.busy = false;
    this._render();
  }

  // --- drawing --------------------------------------------------------------

  _dayRow(lang, bar, label, { today = false, tag = "", compare = null, edit = null, selected = false, dot = false } = {}) {
    const now = today ? `<div class="now" style="left:${nowPercent()}%"></div>` : "";
    const diffs = compare ? changedRanges(compare, bar).map(([a, b]) =>
      `<div class="diff" style="left:${(a / 1440) * 100}%;width:${((b - a) / 1440) * 100}%"></div>`).join("") : "";
    const classes = ["day", today && "today", edit !== null && "edit", selected && "selected"].filter(Boolean).join(" ");
    return `<div class="${classes}"${edit !== null ? ` data-action="edit" data-value="${edit}"` : ""}>
        <span class="label">${esc(label)}${dot ? '<span class="dot">•</span>' : ""}</span>
        <div class="bar" style="background:${barGradient(bar)}">${ticksHtml(bar)}${diffs}${now}</div>
        <span class="points">${tag ? `<span class="tag">${esc(tag)}</span> ` : ""}${pointsHtml(lang, bar, compare)}</span>
      </div>`;
  }

  // Before and after for every zone in the proposal.
  _proposalHtml(tx, lang) {
    const s = this._s;
    const changes = s.proposal.changes;
    const zones = changes.map((change) => {
      const before = { ...(s.saved[change.zone_id]?.schedule || {}) };
      const after = { ...(this._current(change.zone_id) || {}) };
      for (const [day, d] of Object.entries(change.days)) {
        before[day] = d.before;
        after[day] = d.after;
      }
      const rows = DAYS.filter((day) => change.days[day]).map((day) => {
        const i = DAYS.indexOf(day);
        const old = dayBar(before, i);
        const now = dayBar(after, i);
        const same = changedRanges(old, now).length === 0
          ? `<div class="hint">${esc(tx.no_visible_change)}</div>` : "";
        return this._dayRow(lang, old, tx.day_short[i] ?? day, { tag: tx.before })
          + this._dayRow(lang, now, "", { tag: tx.after, compare: old }) + same;
      }).join("");
      return `<div class="zone-name">${esc(change.name)}</div>${rows}`;
    }).join("");
    const disabled = s.busy ? "disabled" : "";
    return `<div class="proposal">
        <div class="hint">${esc(tx.proposal)}</div>
        ${zones}
        <div class="buttons">
          <button class="main" data-action="apply" ${disabled}>${esc(tx.apply)}</button>
          <button class="second" data-action="cancel" ${disabled}>${esc(tx.cancel)}</button>
          ${s.busy ? `<div class="spinner"></div><span class="hint">${esc(tx.applying)}</span>` : ""}
        </div>
      </div>`;
  }

  // The bar with the zones that have drafts, or the open proposal.
  _changesHtml(tx, lang) {
    const s = this._s;
    if (s.proposal) return this._proposalHtml(tx, lang);
    const ids = Object.keys(s.drafts);
    if (!ids.length) return "";
    const disabled = s.busy ? "disabled" : "";
    return `<div class="changes">
        <div>${esc(tx.changes.replace("{zones}", ids.map((id) => this._name(id)).join(", ")))}</div>
        <div class="buttons">
          <button class="main" data-action="review" ${disabled}>${esc(tx.review)}</button>
          <button class="second" data-action="discard" ${disabled}>${esc(tx.discard_all)}</button>
          ${s.busy ? `<div class="spinner"></div>` : ""}
        </div>
      </div>`;
  }

  _zoneButtons() {
    const s = this._s;
    if (!s.zones?.length || this._config.zone) return "";
    const items = s.zones.map((z) => ({ value: z.zone_id, label: z.name, dot: this._changed(z.zone_id) }));
    return `<div class="zones">${chipsHtml(items, [s.zoneId], "zone", { disabled: s.busy })}</div>`;
  }

  // The open day: switchpoints, copying the day, copying the whole zone.
  _dayPanel(tx) {
    const s = this._s;
    const p = s.panel;
    const disabled = s.busy ? "disabled" : "";
    const schedule = this._current(s.zoneId);
    const points = schedule[DAYS[p.day]].slice(hiddenMidnight(schedule, p.day) ? 1 : 0);
    const rows = points.map((pt, n) => `<div class="point">
        <input type="time" step="600" data-point="${n}" data-part="time" value="${esc(pt.time)}" ${disabled}>
        <input type="number" min="5" max="35" step="0.5" data-point="${n}" data-part="temperature" value="${esc(pt.temperature)}" ${disabled}> °C
        <button class="icon" data-action="remove" data-value="${n}" title="${esc(tx.remove_point)}" aria-label="${esc(tx.remove_point)}" ${points.length <= 1 ? "disabled" : disabled}>✕</button>
      </div>`).join("");
    const full = points.length >= MAX_POINTS;
    const others = tx.day_short.map((label, i) => ({ value: i, label })).filter(({ value }) => value !== p.day);
    const quick = [["weekdays", WEEKDAYS], ["all_days", ALL_DAYS]]
      .map(([key, list]) => ({ value: list.join(","), label: tx[key] }));
    const name = this._name(s.zoneId);
    const reset = this._changed(s.zoneId)
      ? `<div class="buttons"><button class="second" data-action="reset_zone" ${disabled}>${esc(tx.reset_zone.replace("{zone}", name))}</button></div>` : "";
    return `<div class="hint">${esc(tx.draft_hint)}</div>
      <div class="sub">${rows}
        <div class="row"><button class="main" data-action="add" ${full || s.busy ? "disabled" : ""}>${esc(tx.add_point)}</button>
          ${full ? `<span class="hint">${esc(tx.max_points)}</span>` : ""}</div>
      </div>
      <div class="sub">
        <div class="row"><span class="name">${esc(tx.copy_to)}</span>
          ${chipsHtml(others, p.to, "day", { disabled: s.busy })}${chipsHtml(quick, [], "days", { quick: true, disabled: s.busy })}</div>
        <div class="row"><button class="main" data-action="copy_days" ${disabled}>${esc(tx.copy)}</button></div>
      </div>
      ${reset}
      ${this._zoneCopyHtml(tx)}`;
  }

  // "Copy the whole zone to…": a sub-panel that folds open in place.
  _zoneCopyHtml(tx) {
    const s = this._s;
    const p = s.panel;
    const title = esc(tx.copy_zone.replace("{zone}", this._name(s.zoneId)));
    const head = s.busy
      ? `<div class="subhead"><span>${title}</span></div>`
      : `<div class="subhead foldable" data-action="zone_fold"><span>${title}</span>${foldButton(tx, p.zoneOpen, "zone_fold")}</div>`;
    let body = "";
    if (p.zoneOpen && !s.zones) {
      body = `<div class="msg">${esc(tx.loading)}</div>`;
    } else if (p.zoneOpen) {
      const others = s.zones.filter((z) => z.zone_id !== s.zoneId).map((z) => ({ value: z.zone_id, label: z.name }));
      body = !others.length ? `<div class="msg">${esc(tx.no_other_zones)}</div>`
        : `<div class="hint">${esc(tx.copy_hint.replace("{zone}", this._name(s.zoneId)))}</div>
          <div class="row">${chipsHtml(others, p.zoneTo, "to", { disabled: s.busy })}</div>
          <div class="row"><button class="main" data-action="copy_go" ${s.busy ? "disabled" : ""}>${esc(tx.copy)}</button>
            ${s.busy ? `<div class="spinner"></div>` : ""}</div>`;
    }
    return `<div class="sub">${head}${body}</div>`;
  }

  _panelHtml(tx) {
    const s = this._s;
    const p = s.panel;
    const title = p ? tx.edit_day.replace("{day}", tx.day_long[p.day]) : tx.edit_schedule;
    const head = s.busy
      ? `<div class="subhead"><span class="subtitle">${esc(title)}</span></div>`
      : `<div class="subhead foldable" data-action="fold"><span class="subtitle">${esc(title)}</span>${foldButton(tx, Boolean(p))}</div>`;
    return p ? head + this._dayPanel(tx) : head;
  }

  _render() {
    if (!this._config || !this._hass) return;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => {
        if (!this._s.busy && runAction(this, SCHEDULE_ACTIONS, e)) this._render();
      });
      this.shadowRoot.addEventListener("change", (e) => this._change(e));
    }
    const s = this._s;
    const lang = languageOf(this._config, this._hass);
    const tx = TEXT[lang];
    const title = this._config.title || tx.schedule_title;
    const schedule = s.zoneId && this._current(s.zoneId);

    let body;
    if (s.loading) {
      body = `<div class="msg">${esc(tx.loading)}</div>`;
    } else if (!schedule) {
      body = `<div class="error">${esc(s.error || tx.no_zones)}</div>`;
    } else {
      const today = todayIndex();
      const saved = s.saved[s.zoneId].schedule;
      const selected = s.panel ? s.panel.day : null;
      const week = DAYS.map((day, i) => this._dayRow(lang, dayBar(schedule, i), tx.day_short[i], {
        today: i === today, edit: i, selected: selected === i, dot: !sameDay(schedule[day], saved[day]),
      })).join("");
      const result = s.result?.error ? `<div class="error">${esc(s.result.error)}</div>`
        : s.result?.ok ? `<div class="ok">${esc(s.result.ok)}</div>` : "";
      body = `${week}
        <div class="hint">${esc(tx.edit_hint)}</div>
        <div class="form">${this._panelHtml(tx)}${result}</div>
        ${this._changesHtml(tx, lang)}`;
    }
    const fixedName = this._config.zone && s.zoneId
      ? `<span>${esc(this._name(s.zoneId))}${this._changed(s.zoneId) ? '<span class="dot">•</span>' : ""}</span>` : "";
    this.shadowRoot.innerHTML = `${PANEL_STYLE}<ha-card>
        <div class="head"><span class="title">${esc(title)}</span>${fixedName}</div>
        ${this._zoneButtons()}
        ${body}
      </ha-card>`;
  }

  // A switchpoint's time or temperature: straight into the draft.
  _change(e) {
    const s = this._s;
    const { point, part } = e.target.dataset || {};
    if (point === undefined || !s.panel || s.busy) return;
    const n = Number(point);
    s.result = null;
    if (part === "time") {
      let minute = Math.round(toMinutes(e.target.value || "00:00") / STEP) * STEP;
      if (minute >= 1440) minute = 1440 - STEP;
      const time = timeText(minute);
      const schedule = this._current(s.zoneId);
      const points = schedule[DAYS[s.panel.day]].slice(hiddenMidnight(schedule, s.panel.day) ? 1 : 0);
      if (points.some((p, j) => j !== n && p.time === time)) {
        s.result = { error: this._tx.time_taken };
      } else {
        this._editDay((pts) => { pts[n].time = time; });
      }
    } else {
      const temperature = Math.max(5, Math.min(35, Math.round(Number(e.target.value) * 2) / 2));
      if (Number.isFinite(temperature)) this._editDay((pts) => { pts[n].temperature = temperature; });
    }
    this._render();
  }
}

class EvohomeScheduleCardEditor extends FormEditor {
  static defaults = SCHEDULE_DEFAULTS;
  static fields = [
    { name: "title", selector: { text: {} } },
    { name: "zone", selector: { entity: { domain: "climate" } } },
  ];
}

// --- log card -------------------------------------------------------------

const LOG_DEFAULTS = { max_items: 15, language: "auto" };
const LOG_REFRESH_MS = 60000;

const LOG_ACTIONS = {
  fold() { this._open = !this._open; },
  older() { this._older = !this._older; },
};

class EvohomeLogCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("evohome-log-card-editor");
  }

  static getStubConfig() {
    return { max_items: 15 };
  }

  setConfig(config) {
    this._config = { ...LOG_DEFAULTS, ...(config || {}) };
    if (this._items === undefined) this._items = null;
    if (this._open === undefined) this._open = false;  // starts folded
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    // Reload when one of the Evohome Planner sensors changes (no request needed to notice).
    const signature = Object.keys(hass.states)
      .filter((id) => id.startsWith(SENSOR_PREFIX))
      .map((id) => hass.states[id].last_updated)
      .join("|");
    if (first) {
      this._signature = signature;
      this._load();
    } else if (signature !== this._signature) {
      this._signature = signature;
      clearTimeout(this._soon);
      this._soon = setTimeout(() => this._load(), 2000);
    }
    const lang = languageOf(this._config, hass);
    if (lang !== this._lang) {
      this._lang = lang;
      this._render();
    }
  }

  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => {
      if (!document.hidden) this._load();
    }, LOG_REFRESH_MS);
    if (this._hass) this._load();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    clearTimeout(this._soon);
  }

  getCardSize() {
    return this._open ? 1 + Math.ceil(Number(this._config?.max_items || 15) / 2) : 1;
  }

  // Keeps loading while folded, so the lines are there at once when unfolded.
  async _load() {
    if (!this._hass || this._loading) return;
    this._loading = true;
    try {
      const answer = await callPlanner(this._hass, "evohome_planner_activity");
      this._items = answer.activity || [];
      this._error = null;
    } catch (err) {
      this._error = err;
    }
    this._loading = false;
    this._render();
  }

  _body(tx, lang) {
    const locale = lang === "nl" ? "nl-NL" : "en-GB";
    if (this._error) return `<div class="error">${esc(errorText(tx, this._error))}</div>`;
    if (!this._items) return `<div class="msg">${esc(tx.loading)}</div>`;
    if (!this._items.length) return `<div class="msg">${esc(tx.no_activity)}</div>`;
    const today = new Date().toDateString();
    const all = this._items.slice(0, Number(this._config.max_items) || 15);
    // By default only today and yesterday; older lines behind a button.
    const since = new Date();
    since.setHours(0, 0, 0, 0);
    since.setDate(since.getDate() - 1);
    const recent = all.filter((item) => !(new Date(item.time) < since));
    const hidden = all.length - recent.length;
    const shown = this._older ? all : recent;
    const rows = shown.map((item) => {
      const d = new Date(item.time);
      let time = "";
      if (!isNaN(d)) {
        time = d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
        if (d.toDateString() !== today) time = `${d.toLocaleDateString(locale, { weekday: "short" })} ${time}`;
      }
      return `<li class="${item.level === "warning" ? "warning" : ""}">
          <span class="time">${esc(time)}</span>
          <span class="zone">${esc(item.zone)}</span>
          <span class="text">${esc(activityText(tx, lang, item))}</span>
        </li>`;
    }).join("");
    const list = shown.length ? `<ul class="log">${rows}</ul>` : `<div class="msg">${esc(tx.no_recent)}</div>`;
    const button = hidden
      ? `<div class="buttons"><button class="second" data-action="older">${
        esc(this._older ? tx.show_less : tx.show_older.replace("{n}", hidden))}</button></div>`
      : "";
    return list + button;
  }

  _render() {
    if (!this._config || !this._hass) return;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => {
        if (runAction(this, LOG_ACTIONS, e)) this._render();
      });
    }
    const lang = languageOf(this._config, this._hass);
    const tx = TEXT[lang];
    const title = this._config.title || tx.log_title;
    this.shadowRoot.innerHTML = `${PANEL_STYLE}<ha-card>
        <div class="head foldable" data-action="fold"><span class="title">${esc(title)}</span>${foldButton(tx, this._open)}</div>
        ${this._open ? this._body(tx, lang) : ""}
      </ha-card>`;
  }
}

class EvohomeLogCardEditor extends FormEditor {
  static defaults = LOG_DEFAULTS;
  static fields = [
    { name: "title", selector: { text: {} } },
    { name: "max_items", selector: { number: { min: 1, max: 50, mode: "box" } } },
  ];
}

// --- registration ---------------------------------------------------------

function register(type, card, editor, name, description, preview) {
  if (customElements.get(type)) return;
  customElements.define(type, card);
  customElements.define(`${type}-editor`, editor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type, name, description, preview,
    documentationURL: "https://github.com/ErwinWester-67/evohome-cards",
  });
}

register("evohome-zone-card", EvohomeZoneCard, EvohomeZoneCardEditor, "Evohome zone", TEXT.en.description, true);
register("evohome-schedule-card", EvohomeScheduleCard, EvohomeScheduleCardEditor,
  "Evohome weekly schedule", TEXT.en.schedule_description, false);
register("evohome-log-card", EvohomeLogCard, EvohomeLogCardEditor, "Evohome log", TEXT.en.log_description, false);
console.info(`%c EVOHOME-CARDS %c ${CARD_VERSION} `, "background:#a9473e;color:#fff", "background:#316caa;color:#fff");
