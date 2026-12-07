/*
 * Evohome zone card for Home Assistant.
 *
 * One tile per evohome zone: measured and set temperature on a colour gradient,
 * plus a small line with the next schedule change or how long a manual
 * temperature lasts. Works with Home Assistant's own evohome integration;
 * no other cards are needed. With the Evohome Planner app it also shows a
 * shield when the guard reverts a manual temperature, and today's schedule.
 *
 * https://github.com/ErwinWester-67/evohome-cards  (GPL-3.0)
 */

const CARD_VERSION = "0.3.0";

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
      {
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
      },
    ];
    this._form.hass = this._hass;
    this._form.data = this._config;
  }
}

if (!customElements.get("evohome-zone-card")) {
  customElements.define("evohome-zone-card", EvohomeZoneCard);
  customElements.define("evohome-zone-card-editor", EvohomeZoneCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "evohome-zone-card",
    name: "Evohome zone",
    description: TEXT.en.description,
    preview: true,
    documentationURL: "https://github.com/ErwinWester-67/evohome-cards",
  });
  console.info(`%c EVOHOME-ZONE-CARD %c ${CARD_VERSION} `, "background:#a9473e;color:#fff", "background:#316caa;color:#fff");
}
