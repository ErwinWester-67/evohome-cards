/*
 * Evohome cards for Home Assistant.
 *
 * - evohome-zone-card: one tile per evohome zone: measured and set temperature
 *   on a colour gradient, plus a small line with the next schedule change or
 *   how long a manual temperature lasts. Works with Home Assistant's own
 *   evohome integration; no other cards are needed. With the Evohome Planner
 *   app it also shows a shield when the guard reverts a manual temperature,
 *   and today's schedule.
 * - evohome-schedule-card: the weekly schedule of a zone, changing a period,
 *   and editing the switchpoints of a day (propose, then apply). Needs the
 *   Evohome Planner app (0.8.0 or newer for the day editor) and its package.
 * - evohome-log-card: what the Evohome Planner guard did. Needs the app and
 *   its package.
 *
 * The Evohome Planner API is English; these cards translate themselves.
 *
 * https://github.com/ErwinWester-67/evohome-cards  (GPL-3.0)
 */

const CARD_VERSION = "0.5.1";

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
    language: "Taal",
    language_auto: "Automatisch (taal van Home Assistant)",
    // schedule and log cards
    schedule_description: "Weekschema van een evohome-zone bekijken en een periode wijzigen (Evohome Planner).",
    log_description: "Logboek van de bewaker van Evohome Planner.",
    schedule_title: "Weekschema",
    log_title: "Logboek",
    title: "Titel (leeg = standaard)",
    zone: "Vaste zone (leeg = keuzelijst)",
    max_items: "Aantal regels",
    loading: "Laden…",
    no_package: "Evohome Planner is niet gevonden. Installeer het package van Evohome Planner (in de app: Instellingen → Scripts) en herstart Home Assistant.",
    unreachable: "Evohome Planner is niet bereikbaar. Draait de app?",
    no_zones: "Geen zones gevonden.",
    change_period: "Periode wijzigen",
    days: "Dagen",
    weekdays: "ma–vr",
    weekend: "weekend",
    all_days: "alle",
    from: "Van",
    to: "Tot",
    temperature: "Temperatuur",
    period_hint: "Van {from} tot {to} wordt het {temp}°; daarna geldt weer het oude schema. Tot 00:00 = tot middernacht.",
    edit_hint: "Klik op een dag om de schakelpunten te bewerken.",
    edit_day: "Schakelpunten van {day}",
    close: "Sluiten",
    add_point: "+ Punt",
    remove_point: "Punt verwijderen",
    max_points: "Hoogstens 6 punten per dag.",
    apply_to: "Deze punten komen op: {days}. Dagen die niet aan staan blijven zoals ze zijn.",
    needs_update: "Hiervoor is Evohome Planner 0.8.0 of nieuwer nodig, met het opnieuw gedownloade package.",
    choose_days: "Kies minstens één dag.",
    propose: "Voorstel",
    apply: "Toepassen",
    cancel: "Annuleren",
    applying: "Bezig met toepassen… dit duurt vaak 20 tot 40 seconden.",
    applied: "Toegepast en gecontroleerd.",
    applied_problems: "Niet alles is gelukt:",
    no_changes: "Geen wijzigingen: het schema blijft gelijk.",
    proposal: "Voorstel (nog niets gewijzigd)",
    before: "nu",
    after: "nieuw",
    no_activity: "Nog geen activiteit.",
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
    },
    // Log lines of the guard (same keys and texts as the app).
    activity: {
      act_follows_again: "volgt het schema weer",
      act_limit: "al {max} keer gecorrigeerd dit uur; ik wacht",
      act_dry_manual: "Proefstand bewaker: handmatige wijziging naar {temp} °C; zou een override van {minutes} zetten (tot {time})",
      act_dry_permanent: "Proefstand bewaker: permanente wijziging naar {temp} °C; zou een override van {minutes} zetten (tot {time})",
      act_set_manual: "handmatige wijziging naar {temp} °C; override van {minutes} gezet",
      act_set_permanent: "permanente wijziging naar {temp} °C; override van {minutes} gezet",
      act_set_failed: "override zetten mislukt: {error}",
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
    language: "Language",
    language_auto: "Automatic (Home Assistant's language)",
    // schedule and log cards
    schedule_description: "View the weekly schedule of an evohome zone and change a period (Evohome Planner).",
    log_description: "Log of the Evohome Planner guard.",
    schedule_title: "Weekly schedule",
    log_title: "Log",
    title: "Title (empty = default)",
    zone: "Fixed zone (empty = drop-down list)",
    max_items: "Number of lines",
    loading: "Loading…",
    no_package: "Evohome Planner was not found. Install the Evohome Planner package (in the app: Settings → Scripts) and restart Home Assistant.",
    unreachable: "Evohome Planner cannot be reached. Is the app running?",
    no_zones: "No zones found.",
    change_period: "Change a period",
    days: "Days",
    weekdays: "Mon–Fri",
    weekend: "weekend",
    all_days: "all",
    from: "From",
    to: "To",
    temperature: "Temperature",
    period_hint: "From {from} to {to} it will be {temp}°; after that the old schedule applies again. To 00:00 = to midnight.",
    edit_hint: "Click a day to edit its switchpoints.",
    edit_day: "Switchpoints of {day}",
    close: "Close",
    add_point: "+ Point",
    remove_point: "Remove point",
    max_points: "At most 6 points per day.",
    apply_to: "These points will be set on: {days}. Days that are not selected stay as they are.",
    needs_update: "This needs Evohome Planner 0.8.0 or newer, with the package downloaded again.",
    choose_days: "Choose at least one day.",
    propose: "Propose",
    apply: "Apply",
    cancel: "Cancel",
    applying: "Applying… this often takes 20 to 40 seconds.",
    applied: "Applied and checked.",
    applied_problems: "Not everything worked:",
    no_changes: "No changes: the schedule stays the same.",
    proposal: "Proposal (nothing changed yet)",
    before: "now",
    after: "new",
    no_activity: "No activity yet.",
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

const DEFAULTS = { show_info: true, show_guard: true, show_bar: true, language: "auto" };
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
    this._render();
  }

  getCardSize() {
    return 2;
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
    // Only redraw when something we show has changed (the "now" mark: every 5 minutes).
    const key = [stateObj, plannerObj, lang, this._config, Math.floor(Date.now() / 300000)];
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
    const info = this._config.show_info ? this._info(a, planner, tx, locale, degrees) : "";
    const guard = this._config.show_guard && planner?.reverting
      ? `<ha-icon icon="mdi:shield-home" title="${esc(tx.reverting)}"></ha-icon>` : "";
    let bar = "";
    if (this._config.show_bar && Array.isArray(planner?.today) && planner.today.length) {
      const now = new Date();
      const nowPct = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100;
      bar = `<div class="bar" style="background:${barGradient(planner.today)}">
        <div class="now" style="left:${nowPct}%"></div></div>`;
    }

    this.shadowRoot.innerHTML = `${STYLE}
      <ha-card style="background:linear-gradient(90deg, ${colour(current)} 0%, ${colour(target)} 100%)">
        <div class="name">${esc(name)}</div>
        <div class="current">${Number.isFinite(current) ? degrees(current) : "\u2014"}</div>
        <div class="target">
          <div class="small">${esc(tx.set)}</div>
          <div class="value">${Number.isFinite(target) ? degrees(target) : "\u2014"}</div>
          ${info || guard ? `<div class="small info">${guard}<span>${esc(info)}</span></div>` : ""}
        </div>
        ${bar}
      </ha-card>`;
    this.shadowRoot.querySelector("ha-card").classList.toggle("with-bar", Boolean(bar));
  }

  // The small line, from Home Assistant's own evohome attributes, and with
  // Evohome Planner from today's schedule (to skip switchpoints that change nothing).
  _info(a, planner, tx, locale, degrees) {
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
    if (sp.setpoint_mode === "TemporaryOverride" && sp.until) return `${tx.until} ${when(sp.until)}`;
    if (sp.setpoint_mode === "TemporaryOverride" || sp.setpoint_mode === "PermanentOverride") return tx.permanent;
    const change = nextRealChange(planner?.today);
    if (change) return `\u2192 ${degrees(change[1])} ${tx.at} ${change[0]}`;
    // Home Assistant's next switchpoint; left out when it changes nothing.
    const nextTemp = Number(next.next_sp_temp);
    if (next.next_sp_from && Number.isFinite(nextTemp) && nextTemp !== Number(a.temperature)) {
      return `\u2192 ${degrees(nextTemp)} ${tx.at} ${when(next.next_sp_from)}`;
    }
    return "";
  }

  _moreInfo() {
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId: this._config.entity }, bubbles: true, composed: true,
    }));
  }
}

const STYLE = `<style>
  :host { display: block; cursor: pointer; }
  ha-card {
    display: grid;
    grid-template-areas: "n target" "current target";
    grid-template-columns: 1fr auto;
    grid-template-rows: auto 1fr;
    height: 82px; box-sizing: border-box; padding: 12px 18px;
    border-radius: 16px; border: none; color: white; overflow: hidden; position: relative;
  }
  ha-card.missing { display: block; height: auto; color: var(--primary-text-color); background: var(--card-background-color); }
  .name { grid-area: n; font-size: 15px; font-weight: 500; line-height: 1.2;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .current { grid-area: current; align-self: center; font-size: 32px; font-weight: 600; line-height: 1; }
  .target { grid-area: target; align-self: center; text-align: right; }
  .value { font-size: 21px; font-weight: 500; line-height: 1.25; }
  .small { font-size: 11px; opacity: .85; line-height: 1.3; }
  .info { white-space: nowrap; display: flex; align-items: center; justify-content: flex-end; gap: 3px; }
  ha-icon { --mdc-icon-size: 12px; display: inline-flex; }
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
  .title { font-size: 18px; font-weight: 500; }
  .subtitle { font-size: 15px; font-weight: 500; }
  select, input { font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
                  border: 1px solid var(--divider-color); border-radius: 6px; padding: 4px 6px; }
  .msg { padding: 8px 0; color: var(--secondary-text-color); }
  .error { color: var(--error-color, #db4437); padding: 6px 0; white-space: pre-line; }
  .ok { color: var(--success-color, #43a047); padding: 6px 0; }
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
  .point { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
  .point button.icon { font: inherit; border: none; background: none; color: var(--secondary-text-color);
                       cursor: pointer; padding: 2px 6px; font-size: 15px; }
  .point button.icon:hover { color: var(--error-color, #db4437); }
  .subhead { display: flex; align-items: center; justify-content: space-between; }
  button.toggle { font: inherit; font-size: 15px; font-weight: 500; background: none; border: none; padding: 0;
                  color: var(--primary-text-color); cursor: pointer; }
  .form { border-top: 1px solid var(--divider-color); margin-top: 12px; padding-top: 10px; }
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 0; }
  .row > .name { min-width: 90px; font-size: 13px; }
  .chip { font: inherit; font-size: 12px; border: 1px solid var(--divider-color); border-radius: 14px;
          padding: 2px 9px; cursor: pointer; background: none; color: var(--primary-text-color); }
  .chip.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
  .chip.quick { border-style: dashed; }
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
  ul.log { list-style: none; margin: 0; padding: 0; }
  ul.log li { display: grid; grid-template-columns: auto auto 1fr; gap: 8px; padding: 5px 0;
              border-bottom: 1px solid var(--divider-color); font-size: 13px; }
  ul.log li:last-child { border-bottom: none; }
  ul.log .time { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }
  ul.log .zone { font-weight: 500; white-space: nowrap; }
  ul.log li.warning .text { color: var(--warning-color, #ffa600); }
</style>`;

// --- weekly schedule card -------------------------------------------------

const SCHEDULE_DEFAULTS = { language: "auto" };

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
      zones: null, zone: null, name: "", schedule: null, error: "", loading: true,
      days: [0, 1, 2, 3, 4], from: "07:00", to: "09:00", temp: 20,
      // The day editor: {day, days, points: [{time, temperature}]}; null = the period form.
      edit: null,
      open: false,  // the period form starts folded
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

  async _start() {
    this._started = true;
    const s = this._s;
    try {
      if (this._config.zone) {
        s.zone = this._config.zone;  // name, entity id or zone id: the app finds it
      } else {
        const answer = await callPlanner(this._hass, "evohome_planner_zones");
        s.zones = answer.zones || [];
        s.zone = s.zones[0]?.zone_id || null;
      }
      await this._loadSchedule();
    } catch (err) {
      s.error = errorText(this._tx, err);
      s.loading = false;
      this._render();
    }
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
      const answer = await callPlanner(this._hass, "evohome_planner_schedule", { zone: s.zone });
      s.schedule = answer.schedule;
      s.name = answer.name;
      s.error = "";
    } catch (err) {
      s.schedule = null;
      s.error = errorText(this._tx, err);
    }
    s.loading = false;
    this._render();
  }

  _openEditor(i) {
    const s = this._s;
    const points = (s.schedule?.[DAYS[i]] || []).map((p) => ({ time: p.time, temperature: Number(p.temperature) }));
    s.edit = { day: i, days: [i], points: points.length ? points : [{ time: "07:00", temperature: 20 }] };
    s.proposal = null;
    s.result = null;
  }

  async _propose() {
    const s = this._s;
    const tx = this._tx;
    const days = s.edit ? s.edit.days : s.days;
    s.result = null;
    if (!days.length) {
      s.result = { error: tx.choose_days };
      this._render();
      return;
    }
    s.busy = true;
    this._render();
    // The API is English: days as mon,tue,...; times as HH:MM.
    const data = { zone: s.zone, days: days.map((i) => SHORT_DAYS[i]).join(",") };
    if (s.edit) {
      data.points = s.edit.points.map((p) => ({ time: p.time, temperature: Number(p.temperature) }));
    } else {
      Object.assign(data, {
        start: s.from, end: s.to === "00:00" ? "24:00" : s.to, temperature: String(s.temp),
      });
    }
    try {
      const answer = await callPlanner(this._hass, "evohome_planner_propose", data);
      if (answer.changes?.length) s.proposal = answer;
      else s.result = { ok: tx.no_changes };
    } catch (err) {
      // An older app or package does not know "points" and asks for from/to.
      const old = s.edit && err instanceof PlannerError && err.code === "missing_field";
      s.result = { error: old ? tx.needs_update : errorText(tx, err) };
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
      if (answer.ok) s.edit = null;
    } catch (err) {
      s.result = { error: errorText(tx, err) };
    }
    s.proposal = null;
    s.busy = false;
    await this._loadSchedule();
  }

  _dayRow(lang, bar, label, { today = false, tag = "", compare = null, edit = null, selected = false } = {}) {
    const now = today ? `<div class="now" style="left:${nowPercent()}%"></div>` : "";
    const diffs = compare ? changedRanges(compare, bar).map(([a, b]) =>
      `<div class="diff" style="left:${(a / 1440) * 100}%;width:${((b - a) / 1440) * 100}%"></div>`).join("") : "";
    const classes = ["day", today && "today", edit !== null && "edit", selected && "selected"].filter(Boolean).join(" ");
    return `<div class="${classes}"${edit !== null ? ` data-edit="${edit}"` : ""}>
        <span class="label">${esc(label)}</span>
        <div class="bar" style="background:${barGradient(bar)}">${ticksHtml(bar)}${diffs}${now}</div>
        <span class="points">${tag ? `<span class="tag">${esc(tag)}</span> ` : ""}${pointsHtml(lang, bar, compare)}</span>
      </div>`;
  }

  _proposalHtml(tx, lang) {
    const s = this._s;
    const change = s.proposal.changes[0];
    const before = { ...s.schedule };
    const after = { ...s.schedule };
    for (const [day, d] of Object.entries(change.days)) {
      before[day] = d.before;
      after[day] = d.after;
    }
    const rows = DAYS.filter((day) => change.days[day]).map((day) => {
      const i = DAYS.indexOf(day);
      const old = dayBar(before, i);
      return this._dayRow(lang, old, tx.day_short[i] ?? day, { tag: tx.before })
        + this._dayRow(lang, dayBar(after, i), "", { tag: tx.after, compare: old });
    }).join("");
    const disabled = s.busy ? "disabled" : "";
    return `<div class="proposal">
        <div class="hint">${esc(tx.proposal)}</div>
        ${rows}
        <div class="buttons">
          <button class="main" data-action="apply" ${disabled}>${esc(tx.apply)}</button>
          <button class="second" data-action="cancel" ${disabled}>${esc(tx.cancel)}</button>
          ${s.busy ? `<div class="spinner"></div><span class="hint">${esc(tx.applying)}</span>` : ""}
        </div>
      </div>`;
  }

  _chipsHtml(tx, chosen) {
    const chips = tx.day_short.map((d, i) =>
      `<button class="chip${chosen.includes(i) ? " on" : ""}" data-day="${i}">${esc(d)}</button>`).join("");
    const quick = [["weekdays", [0, 1, 2, 3, 4]], ["weekend", [5, 6]], ["all_days", [0, 1, 2, 3, 4, 5, 6]]]
      .map(([key, days]) => `<button class="chip quick" data-days="${days.join(",")}">${esc(tx[key])}</button>`).join("");
    return `<div class="row"><span class="name">${esc(tx.days)}</span>${chips}${quick}</div>`;
  }

  _periodHint(tx, lang) {
    const s = this._s;
    return tx.period_hint.replace("{from}", s.from).replace("{to}", s.to)
      .replace("{temp}", numberText(lang, s.temp));
  }

  _applyToText(tx) {
    const days = this._s.edit.days.map((i) => tx.day_short[i]).join(", ");
    return tx.apply_to.replace("{days}", days || "\u2014");
  }

  _periodForm(tx, lang) {
    const s = this._s;
    // Folded, unless a proposal is open or being applied.
    const open = s.open || s.proposal || s.busy;
    const head = `<button class="toggle" data-action="toggle" aria-expanded="${open ? "true" : "false"}">${open ? "▾" : "▸"} ${esc(tx.change_period)}</button>`;
    if (!open) return head;
    return `${head}
      ${this._chipsHtml(tx, s.days)}
      <div class="row">
        <span class="name">${esc(tx.from)}</span><input type="time" step="600" data-field="from" value="${esc(s.from)}">
        <span>${esc(tx.to)}</span><input type="time" step="600" data-field="to" value="${esc(s.to)}">
      </div>
      <div class="row"><span class="name">${esc(tx.temperature)}</span>
        <input type="number" min="5" max="35" step="0.5" data-field="temp" value="${esc(s.temp)}"> °C</div>
      <div class="hint" data-hint="period">${esc(this._periodHint(tx, lang))}</div>`;
  }

  _dayForm(tx) {
    const s = this._s;
    const e = s.edit;
    const disabled = s.busy ? "disabled" : "";
    const rows = e.points.map((p, n) => `<div class="point">
        <input type="time" step="600" data-point="${n}" data-part="time" value="${esc(p.time)}" ${disabled}>
        <input type="number" min="5" max="35" step="0.5" data-point="${n}" data-part="temperature" value="${esc(p.temperature)}" ${disabled}> °C
        <button class="icon" data-remove="${n}" title="${esc(tx.remove_point)}" aria-label="${esc(tx.remove_point)}" ${disabled}>✕</button>
      </div>`).join("");
    const full = e.points.length >= 6;
    return `<div class="subhead"><span class="subtitle">${esc(tx.edit_day.replace("{day}", tx.day_long[e.day]))}</span>
        <button class="second" data-action="close" ${disabled}>${esc(tx.close)}</button></div>
      ${rows}
      <div class="row"><button class="second" data-action="add" ${full || s.busy ? "disabled" : ""}>${esc(tx.add_point)}</button>
        ${full ? `<span class="hint">${esc(tx.max_points)}</span>` : ""}</div>
      ${this._chipsHtml(tx, e.days)}
      <div class="hint" data-hint="apply-to">${esc(this._applyToText(tx))}</div>`;
  }

  _render() {
    if (!this._config || !this._hass) return;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => this._click(e));
      this.shadowRoot.addEventListener("change", (e) => this._change(e));
    }
    const s = this._s;
    const lang = languageOf(this._config, this._hass);
    const tx = TEXT[lang];
    const title = this._config.title || tx.schedule_title;
    const disabled = s.busy ? "disabled" : "";

    const picker = s.zones && s.zones.length
      ? `<select data-field="zone" ${disabled}>${s.zones.map((z) =>
          `<option value="${esc(z.zone_id)}" ${z.zone_id === s.zone ? "selected" : ""}>${esc(z.name)}</option>`).join("")}</select>`
      : (s.name ? `<span>${esc(s.name)}</span>` : "");

    let body;
    if (s.loading) {
      body = `<div class="msg">${esc(tx.loading)}</div>`;
    } else if (!s.schedule) {
      body = `<div class="error">${esc(s.error || tx.no_zones)}</div>`;
    } else {
      const today = todayIndex();
      const week = DAYS.map((d, i) => this._dayRow(lang, dayBar(s.schedule, i), tx.day_short[i],
        { today: i === today, edit: i, selected: s.edit?.day === i })).join("");
      const result = s.result?.error ? `<div class="error">${esc(s.result.error)}</div>`
        : s.result?.ok ? `<div class="ok">${esc(s.result.ok)}</div>` : "";
      const folded = !s.edit && !s.open && !s.proposal && !s.busy;
      const action = folded ? "" : s.proposal ? this._proposalHtml(tx, lang) : `<div class="buttons">
          <button class="main" data-action="propose" ${disabled}>${esc(tx.propose)}</button>
          ${s.busy ? `<div class="spinner"></div>` : ""}</div>`;
      body = `${week}
        <div class="hint">${esc(tx.edit_hint)}</div>
        <div class="form">
          ${s.edit ? this._dayForm(tx) : this._periodForm(tx, lang)}
          ${action}
          ${result}
        </div>`;
    }
    this.shadowRoot.innerHTML = `${PANEL_STYLE}<ha-card>
        <div class="head"><span class="title">${esc(title)}</span>${picker}</div>
        ${body}
      </ha-card>`;
  }

  _click(e) {
    const s = this._s;
    if (s.busy) return;
    const row = e.target.closest("[data-edit]");
    if (row) {
      this._openEditor(Number(row.dataset.edit));
      this._render();
      return;
    }
    const button = e.target.closest("button");
    if (!button) return;
    const { day, days, action, remove } = button.dataset;
    if (action === "propose") return this._propose();
    if (action === "apply") return this._apply();
    const target = s.edit || s;  // whose days the chips change
    if (action === "cancel") {
      s.proposal = null;  // the app forgets it after 30 minutes
    } else if (action === "toggle") {
      s.open = !s.open;
    } else if (action === "close") {
      s.edit = null;
      s.open = false;
      s.proposal = null;
      s.result = null;
    } else if (action === "add") {
      const last = s.edit.points[s.edit.points.length - 1];
      const minute = last ? Math.min(toMinutes(last.time) + 60, 1430) : 420;
      const time = `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
      s.edit.points.push({ time, temperature: last ? last.temperature : 20 });
      s.proposal = null;
    } else if (remove !== undefined) {
      s.edit.points.splice(Number(remove), 1);
      s.proposal = null;
    } else if (day !== undefined) {
      const i = Number(day);
      target.days = target.days.includes(i) ? target.days.filter((d) => d !== i) : [...target.days, i].sort();
      s.proposal = null;
    } else if (days !== undefined) {
      target.days = days.split(",").map(Number);
      s.proposal = null;
    } else {
      return;
    }
    this._render();
  }

  _change(e) {
    const s = this._s;
    const { field, point, part } = e.target.dataset || {};
    if (!field && point === undefined) return;
    s.result = null;
    if (field === "zone") {
      s.zone = e.target.value;
      s.proposal = null;
      s.edit = null;
      this._loadSchedule();
      return;
    }
    if (point !== undefined) {
      const p = s.edit?.points[Number(point)];
      if (p) p[part] = part === "temperature" ? Number(e.target.value) : e.target.value;
    } else {
      s[field] = field === "temp" ? Number(e.target.value) : e.target.value;
      const hint = this.shadowRoot.querySelector('[data-hint="period"]');
      if (hint) hint.textContent = this._periodHint(this._tx, languageOf(this._config, this._hass));
    }
    // A changed form makes an open proposal outdated.
    if (s.proposal) {
      s.proposal = null;
      this._render();
    }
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
    return 1 + Math.ceil(Number(this._config?.max_items || 15) / 2);
  }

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

  _render() {
    if (!this._config || !this._hass) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const lang = languageOf(this._config, this._hass);
    const tx = TEXT[lang];
    const locale = lang === "nl" ? "nl-NL" : "en-GB";
    const title = this._config.title || tx.log_title;
    let body;
    if (this._error) {
      body = `<div class="error">${esc(errorText(tx, this._error))}</div>`;
    } else if (!this._items) {
      body = `<div class="msg">${esc(tx.loading)}</div>`;
    } else if (!this._items.length) {
      body = `<div class="msg">${esc(tx.no_activity)}</div>`;
    } else {
      const today = new Date().toDateString();
      const rows = this._items.slice(0, Number(this._config.max_items) || 15).map((item) => {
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
      body = `<ul class="log">${rows}</ul>`;
    }
    this.shadowRoot.innerHTML = `${PANEL_STYLE}<ha-card>
        <div class="head"><span class="title">${esc(title)}</span></div>
        ${body}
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
