#!/usr/bin/env node
// Writes the static mockup pages of the redesign, third draft.
//
// Every number on the pages comes from data.json, which probe.js read out of
// the current calculator (the single-file page in dist/) for one example
// build. Mod names, rarity, rank, drain and text come from site/data/mods.json.
// Cards, slots, arcane frame and damage type signs are the game's (cards.mjs).
// Nothing here calculates damage; the pages only arrange what the app showed.
//
//   node build.mjs      -> weapon.html, buffs.html, incarnon.html, enemy.html,
//                          breakdown.html, breakdown-detail.html (the long text
//                          opened), cards.html next to this file

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { arcane, art, effectText, emptySlot, esc, hue, mark, modCard, sign, times, typeHue, typeMark } from "./cards.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const readJson = (file) => JSON.parse(readFileSync(path.join(here, file), "utf8"));

const data = readJson("data.json");

// ---- small helpers ---------------------------------------------------------

const icon = (name, place = "") => `<svg class="icon${place ? ` ${place}` : ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const seconds = (text) => (/min/.test(text) ? parseFloat(text) * 60 : parseFloat(text));
const signed = (value) => `${value < 0 ? "−" : "+"}${Math.abs(value).toFixed(2)} s`;
/** A bare number from the app gets its thousands separators. */
const grouped = (text) => String(text).replace(/(?<![.\d])\d{4,}(?=\.\d|\b)/g, (digits) => Number(digits).toLocaleString("en-US"));
/** A sentence of the app, with its typewriter signs set properly. */
const prose = (text) => times(text).replace(/ x (?!=)/g, " × ").replace(/->/g, "→");
const whole = (text) => Number(String(text).replace(/,/g, ""));
const picture = (url, place) => `<img class="${place}" src="${url}" alt="">`;
const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const figure = (value, name) =>
  `<div class="figure"><span class="figure__value">${esc(value)}</span><span class="figure__name">${esc(name)}</span></div>`;

const heading = (text, aside) => `<h2 class="heading">${esc(text)}${aside ? `<span class="heading__aside">${esc(aside)}</span>` : ""}</h2>`;

const segment = (label, options, chosen, stack) =>
  `<div class="seg${stack ? " seg--stack" : ""}" role="group" aria-label="${esc(label)}">${options
    .map((option) => `<button class="seg__opt" type="button" aria-pressed="${option === chosen}">${esc(option)}</button>`)
    .join("")}</div>`;

const stepper = (label, value) =>
  `<span class="stepper"><button class="btn btn--sm btn--icon" type="button" aria-label="Lower ${esc(label)}">${icon("minus")}</button><span class="stepper__value">${esc(value)}</span><button class="btn btn--sm btn--icon" type="button" aria-label="Raise ${esc(label)}">${icon("plus")}</button></span>`;

const control = (label, body) => `<div class="control"><span class="control__label">${esc(label)}</span>${body}</div>`;

const numberField = (label, value, unit) =>
  `<label class="control"><span class="control__label">${esc(label)}</span><span class="control__row"><input class="field field--num" type="number" value="${esc(value)}">${unit ? `<span class="muted">${esc(unit)}</span>` : ""}</span></label>`;

const searchField = (placeholder, place = "") =>
  `<label class="combo${place ? ` ${place}` : ""}"><span class="sr-only">${esc(placeholder)}</span>${icon("search", "combo__icon combo__icon--start")}<input class="field combo__input--start" type="search" placeholder="${esc(placeholder)}"></label>`;

const titlePicker = (label, value) =>
  `<label class="combo"><span class="sr-only">${esc(label)}</span><input class="field field--title combo__input--end" type="text" role="combobox" aria-expanded="false" value="${esc(value)}">${icon("chevron", "combo__icon combo__icon--end")}</label>`;

const toggle = (label, on) =>
  `<label class="setting"><input class="switch" type="checkbox"${on ? " checked" : ""}>${esc(label)}</label>`;

// ---- what the probe measured -----------------------------------------------

const now = seconds(data.head.ttk);
const build = data.without.map((entry) => ({ ...entry, loss: seconds(entry.ttk) - now }));
const candidates = data.cand
  .filter((entry) => !entry.refused)
  .map((entry) => ({ ...entry, change: seconds(entry.ttk) - now }))
  .sort((a, b) => a.change - b.change || whole(b.burst) - whole(a.burst));
const enemy = /level (\d+): health ([\d,]+), shield ([\d,]+), armor (\d+) \(net (\d+), (\d+)% reduction\)(?:, Overguard ([\d,]+))?/.exec(data.enemyScaled);
const [, level, health, , armor, netArmor, reduction, overguard] = enemy;
const baseStat = new Map(data.weaponStats);
const modded = new Map(data.arsenal);
const trace = data.trace;
/** The app's status table: what stands on the enemy at sustained fire, largest share first. */
const statuses = data.status
  .slice(1)
  .map(([type, share, , lasts, stacks, tick]) => {
    const [count, cap] = stacks.split(" / ").map(Number);
    return { type, share: parseFloat(share), lasts, count, cap: cap ?? null, tick: tick === "-" ? null : whole(tick) };
  })
  .sort((a, b) => b.share - a.share);
/** The app counts a status type as standing from half a stack on (applyEstimate in site/index.html). */
const standing = statuses.filter((status) => status.count >= 0.5);

// ---- shell -----------------------------------------------------------------

const TABS = [
  ["weapon", "Weapon"],
  ["buffs", "Buffs"],
  ["enemy", "Enemy"],
  ["breakdown", "Breakdown"],
];

// Small line icons for controls and the mark of the app, drawn for this
// project. Everything the game draws comes from the game (cards.mjs, art.json).
const SYMBOLS = `<svg class="sprite" aria-hidden="true">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
  <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="i-chevron-up" viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></symbol>
  <symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
  <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></symbol>
  <symbol id="g-mark" viewBox="0 0 48 48"><path d="M24 3 45 24 24 45 3 24z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 14l10 10-10 10-10-10z" fill="currentColor"/></symbol>
</svg>`;

function rail() {
  const pools = [
    overguard ? ["Overguard", overguard, "pool-overguard"] : null,
    ["Health", health, Number(netArmor) > 0 ? "pool-armored" : "pool-health"],
  ].filter(Boolean);
  const stacks = standing.map((status) => typeMark(status.type, `×${Math.round(status.count)}`));
  const tiers = data.crit.slice(1).map(([name, chance, , body, , head]) => ({
    name,
    chance,
    body,
    head,
    tier: name === "No crit" ? 0 : Math.min(3, Number(name.replace(/\D/g, ""))),
  }));
  const types = data.legend.map(([label, amount]) => {
    const [, type, share] = /^(.*) ([\d.]+)%$/.exec(label);
    return { type, share, amount };
  });

  return `<aside class="target" aria-label="Result"><div class="target__body">
    <div class="target__head">
      ${picture(art.misc.enemy, "target__picture")}
      <h1 class="target__name">Heavy Gunner</h1>
      <a class="btn btn--ghost btn--sm" href="enemy.html">Edit</a>
      <p class="target__sub">Level ${level} Eximus, Steel Path, Grineer</p>
    </div>

    <div class="target__vitals">
      <div class="bar" role="img" aria-label="${pools.map(([name, amount]) => `${name} ${amount}`).join(", ")}">
        ${pools.map(([, amount, token]) => `<span class="bar__seg" style="--share: ${whole(amount)}; ${hue(token)}"></span>`).join("")}
      </div>
      <div class="target__pools">
        ${pools.map(([name, amount, token]) => mark(name, amount, hue(token))).join("")}
      </div>
      <p class="muted">Armor ${whole(armor).toLocaleString("en-US")}, ${reduction}% damage reduction</p>
      <div class="target__status">${stacks.join("")}</div>
    </div>

    <div class="kill">
      <span class="kill__value">${now.toFixed(2)}<span class="kill__unit">s</span></span>
      <span class="kill__name">Time to kill</span>
      <span class="kill__shots"><span class="kill__count">${esc(data.head.shots)}</span>shots to kill</span>
    </div>

    <div class="figures">
      ${figure(data.head.shot, "Per shot")}
      ${figure(data.head.burst, "Burst DPS")}
      ${figure(data.head.sust, "Sustained DPS")}
    </div>

    <section class="target__section">
      ${heading("Critical hits")}
      <div class="bar bar--sm" role="img" aria-label="${tiers.map((row) => `${row.name} ${row.chance}`).join(", ")}">
        ${tiers.map((row) => `<span class="bar__seg" style="--share: ${parseFloat(row.chance)}; ${hue(["crit-none", "crit-yellow", "crit-orange", "crit-red"][row.tier])}"></span>`).join("")}
      </div>
      <div class="hits">
        <span class="hits__head"></span><span class="hits__head">Body</span><span class="hits__head">Head</span>
        ${tiers
          .map(
            (row) =>
              `<span class="hits__chance">${esc(row.chance)} ${esc(row.name.toLowerCase())}</span><span class="hits__damage crit" data-tier="${row.tier}">${esc(row.body)}</span><span class="hits__damage crit" data-tier="${row.tier}">${esc(row.head)}</span>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section class="target__section">
      ${heading("Damage by type")}
      <div class="bar bar--sm" role="img" aria-label="${types.map((row) => `${row.type} ${row.share}%`).join(", ")}">
        ${types.map((row) => `<span class="bar__seg" style="--share: ${row.share}; ${typeHue(row.type)}"></span>`).join("")}
      </div>
      <div class="types">
        ${types.map((row) => `${typeMark(row.type)}<span class="types__share">${row.share}%</span><span class="types__amount">${row.amount}</span>`).join("\n        ")}
      </div>
    </section>

    <section class="target__section">
      ${heading("Active buffs")}
      <ul class="chips">
        ${data.active
          .map((name) => `<li class="chip"><span>${esc(name)}</span><button class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Remove ${esc(name)}">${icon("x")}</button></li>`)
          .join("")}
      </ul>
    </section>
  </div></aside>`;
}

/** Writes one page; `tab` names the tab it belongs to when the file is a second state of it. */
function page(file, title, view, tab = file) {
  const tabs = TABS.map(([id, label]) => `<a class="tab" href="${id}.html"${id === tab ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}, Warframe Damage Calculator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Noto+Sans:wght@400;600&display=block">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="gamecard.css">
<link rel="stylesheet" href="mod.css">
<link rel="stylesheet" href="views.css">
</head>
<body>
${SYMBOLS}
<header class="appbar">
  <span class="brand"><svg class="brand__mark" aria-hidden="true"><use href="#g-mark"/></svg><span><span class="brand__thin">Warframe</span> Damage Calculator</span></span>
  <nav class="tabs" aria-label="Views">${tabs}</nav>
  <div class="appbar__actions">
    <button class="btn btn--ghost" type="button">Reset</button>
    <button class="btn" type="button">Copy build</button>
  </div>
</header>
<div class="shell">
  <main class="view">
${view}
  </main>
  ${rail()}
</div>
</body>
</html>
`;
  writeFileSync(path.join(here, `${file}.html`), html);
  console.log(`written: ${file}.html`);
}

// ---- Weapon ----------------------------------------------------------------

function weaponView() {
  const number = (key) => times(modded.get(key));
  const base = (key) => times(baseStat.get(key));
  // One row of the stats: the game's word, the base value, the value with mods, and which way is better.
  const row = (label, before, after, lowerIsBetter) => {
    const change = parseFloat(String(after).replace(/[×,]/g, "")) - parseFloat(String(before).replace(/[×,]/g, ""));
    const trend = !before || change === 0 || Number.isNaN(change) ? "same" : change > 0 !== Boolean(lowerIsBetter) ? "better" : "worse";
    return `<div class="stat" data-trend="${trend}"><dt class="stat__name">${label}</dt><dd class="stat__base">${trend === "same" ? "" : esc(before)}</dd><dd class="stat__now">${esc(after)}</dd></div>`;
  };
  const perType = data.types.slice(1).map(([type, before, after]) => {
    const name = type.split(" ")[0];
    return `<div class="stat" data-trend="${Number(after) > Number(before) ? "better" : "same"}"><dt class="stat__name">${sign(name)}${esc(type)}</dt><dd class="stat__base"></dd><dd class="stat__now">${Number(after).toFixed(1)}</dd></div>`;
  });
  // The Arsenal's "Total" is the sum of the types times multishot.
  const total = Number(modded.get("Total damage (no faction)")) * parseFloat(number("Multishot").replace("×", ""));

  // One card is drawn open, as it is under the pointer.
  const cards = build.map((entry, i) => modCard({ name: entry.name, figure: signed(-entry.loss), selected: i === 0, open: entry.name === "Vital Sense" }));
  const selected = build[0];
  const shown = candidates
    .filter((entry) => art.mods[entry.name])
    .slice(0, 11)
    .map((entry) =>
      modCard({
        name: entry.name,
        figure: entry.change === 0 ? "±0.00 s" : signed(entry.change),
        trend: entry.change === 0 ? "none" : entry.change < 0 ? "faster" : "slower",
      }),
    );
  const categories = ["All", "Damage", "Crit", "Status", "Elemental", "Multishot", "Speed", "Faction", "Exilus", "Augments"];

  return `    <div class="weapon">
      <aside class="loadout">
        <div class="loadout__group">
          ${picture(art.misc["Braton Prime"].url, "loadout__picture")}
          ${titlePicker("Weapon", "Braton Prime")}
          ${segment("Attack", data.attacks, data.attacks[0], true)}
          ${toggle("Aiming", false)}
        </div>
        <div class="loadout__group">
          <dl class="stats">
            ${row("Fire Rate", base("Fire rate"), number("Fire rate"))}
            ${row("Multishot", base("Multishot"), number("Multishot").replace("×", ""))}
            ${row("Magazine", base("Magazine"), number("Magazine"))}
            ${row("Reload", base("Reload"), number("Reload"), true)}
            ${row("Trigger", "", String(baseStat.get("Trigger")).toUpperCase())}
          </dl>
          <h2 class="stats__group">Damage / Projectile</h2>
          <dl class="stats">
            ${row("Critical Chance", base("Critical chance"), number("Critical chance"))}
            ${row("Critical Damage", base("Critical multiplier").replace("×", "") + "x", number("Critical damage").replace("×", "") + "x")}
            ${row("Status / Projectile", base("Status chance"), number("Status chance"))}
            ${perType.join("")}
            ${row("Total", "", total.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }))}
          </dl>
        </div>
      </aside>

      <section class="rig" aria-label="Mods">
        <div class="rig__grid">
          <span></span><span></span>${emptySlot("exilus", "Exilus slot")}<span></span>
          ${cards.join("\n          ")}
        </div>
        <div class="rig__arcane">
          ${arcane("Primary Merciless", "rare", art.misc["Primary Merciless"].url)}
          <div>
            <p>+360% Damage at 12 kills, +30% Reload Speed</p>
            <p class="note">Set under Buffs, Arcanes</p>
          </div>
        </div>
        <div class="panel inspector">
          <h2 class="inspector__name">${esc(selected.name)}</h2>
          <span class="setting"><span class="muted">Rank</span>${stepper("rank", "10 / 10")}</span>
          <button class="btn" type="button">Remove</button>
          <p class="inspector__text">${esc(effectText(selected.name))}. Without it the kill takes ${seconds(selected.ttk).toFixed(2)} s instead of ${now.toFixed(2)} s.</p>
        </div>

        <section class="collection">
          ${heading("Mods", `Value on a card: kill time if it replaces ${selected.name}`)}
          <div class="toolbar">
            ${searchField("Search mods")}
            <label class="setting toolbar__end"><span class="muted">Sort</span><select class="field field--auto"><option>Fastest kill</option><option>Name</option></select></label>
            <div class="filter toolbar__wide" role="group" aria-label="Category">${categories.map((name, i) => `<button class="filter__opt" type="button" aria-pressed="${i === 0}">${name}</button>`).join("")}</div>
          </div>
          <div class="collection__grid">
            ${modCard({ name: "Riven Mod", lines: ["Up to four stats you enter yourself"], frame: "riven", picture: art.misc.riven, compat: "Rifle", drain: 18 })}
            ${shown.join("\n            ")}
          </div>
          <p class="note">Showing 12 of ${data.modCount}. Search or pick a category to narrow.</p>
        </section>
      </section>
    </div>`;
}

// ---- Buffs -----------------------------------------------------------------

const SOURCES = [
  ["Active", data.active.length],
  ["Common"],
  null,
  ["Warframe abilities", 2],
  ["Enemy debuffs"],
  ["Arcanes", 1],
  ["Incarnon", 2],
  null,
  ["Archon shards"],
  ["Auras"],
  ["Blessings and mission buffs"],
  ["Companions"],
  ["Decrees"],
  ["Focus"],
  ["Mod sets"],
  ["Warframe and squad mods"],
];

const sourceNav = (current) =>
  `<nav class="nav" aria-label="Buff sources">${SOURCES.map((source) => {
    if (!source) return `<span class="nav__gap"></span>`;
    const [name, count] = source;
    return `<button class="nav__item" type="button"${name === current ? ' aria-current="true"' : ""}>${name}${count ? `<span class="nav__count">${count} on</span>` : ""}</button>`;
  }).join("")}</nav>`;

function strengthBar() {
  return `<div class="strength">
      ${numberField("Your ability strength", 100, "%")}
      ${numberField("Default ally strength", 100, "%")}
      ${control("Strength in use", `<span class="strength__value">100%</span>`)}
      ${searchField("Search all buffs", "strength__end")}
    </div>`;
}

// ---- The sections of the Buffs tab, from the app's own buff data ------------

const buffs = readJson("../../site/data/buffs.json");
const pic = art.buffs;
const bySource = (...sources) => buffs.filter((entry) => sources.includes(entry.source));
const byId = (id) => buffs.find((entry) => entry.id === id);
/** A name without the note the app puts behind it in brackets. */
const plain = (name) => name.replace(/ \(.*$/, "");

/** What the example build has switched on, by the id of the buff, with what it is worth. */
const ACTIVE = new Map([
  ["ability-mirage-eclipse", "×3"],
  ["ability-rhino-roar", "+50%"],
  ["arcane-primary-primary-merciless", "+360%"],
]);

/** The sentences the app shows for these two; its data holds only the long text. */
const TEXT = new Map([
  ["Eclipse", "Separate damage multiplier. Hold-cast gives Solar Eclipse (damage); tap-cast gives Lunar Eclipse (damage reduction only); 10-25 s."],
  ["Total Eclipse", "Separate damage multiplier. Allies within 8-15 m of Mirage while her Eclipse is active."],
]);

/** A text cut at the end of a sentence, or of a word, once it passes the limit. */
function brief(text, limit = 150) {
  const flat = String(text ?? "").replace(/\s+/g, " ").trim();
  if (flat.length <= limit) return flat;
  const sentence = flat.slice(0, limit).lastIndexOf(". ");
  return sentence > limit / 3 ? flat.slice(0, sentence + 1) : `${flat.slice(0, flat.lastIndexOf(" ", limit))}…`;
}

/** How a picture from the wiki sits in its place: a black line drawing is turned white, a photo fills its cell. */
const PHOTO = /\.jpe?g(?:!|$)|promo-shot|_cdx/i;
const fit = (url, place) => `${place}${/xBlack/.test(url) ? ` ${place}--invert` : ""}${PHOTO.test(url) ? ` ${place}--cover` : ""}`;

/** One buff as a box: switch, picture, name, what it is worth, then its settings while it is on. */
function ability({ name, value, text, on, controls, unmodelled, wiki, image }) {
  return `<article class="panel ability" data-on="${on}">
          <input class="switch" type="checkbox"${on ? " checked" : ""} aria-label="${esc(name)}">
          <h3 class="ability__name">${image ? picture(image, fit(image, "ability__icon")) : ""}${esc(name)}</h3>
          ${value ? `<span class="ability__value">${esc(value)}</span>` : ""}
          <div class="ability__body">
            <p>${esc(text)} <a href="${wiki}">Wiki</a></p>
            ${controls?.length ? `<div class="ability__controls">${controls.join("")}</div>` : ""}
            ${unmodelled ? `<p class="note">${unmodelled}</p>` : ""}
          </div>
        </article>`;
}

/** The box of one buff of the app's data, with the settings its entry names. */
function buffBox(entry, image) {
  const on = ACTIVE.has(entry.id);
  const controls = [];
  if (on) {
    for (const choice of entry.choices ?? []) controls.push(control(choice.label, segment(choice.label, choice.options, choice.default)));
    if (entry.maxRank) controls.push(control("Rank", stepper("rank", `${entry.maxRank} / ${entry.maxRank}`)));
    if (entry.maxStacks) {
      const label = entry.stackLabel ?? "stacks";
      controls.push(control(label.charAt(0).toUpperCase() + label.slice(1), stepper(label, `${entry.maxStacks} / ${entry.maxStacks}`)));
    }
    if (entry.source === "ability" || entry.source === "augment") {
      controls.push(control("Caster", segment("Caster", ["Me", "Ally"], "Me")));
      controls.push(`<label class="control"><span class="control__label">Value override</span><span class="control__row"><input class="field field--num" type="number" placeholder="${Math.round((entry.effects?.[0]?.value ?? 0) * 100)}"><span class="muted">%</span></span></label>`);
    }
  }
  const notes = entry.notModelled ?? [];
  const description = entry.description ?? "";
  return ability({
    // A shard's box stands under its colour; the name keeps only what the shard does.
    name: entry.source === "shard" ? entry.name.replace(/^(Tauforged )?\w+ Archon Shard: /, "$1") : entry.name,
    value: ACTIVE.get(entry.id),
    text: TEXT.get(entry.name) ?? (description.length <= 160 || !entry.condition ? brief(description) : `${entry.condition}.`),
    on,
    controls,
    wiki: entry.wiki,
    image,
    unmodelled: notes.length ? `Not modelled: ${esc(brief(notes[0], 110))}${notes.length > 1 ? ` <a href="#notes-${slug(entry.name)}">${notes.length - 1} more</a>` : ""}` : "",
  });
}

/** Columns of a tile grid, and of a grid of mod cards; the drawer needs them to stand under the right row. */
const TILE_COLS = 8;
const CARD_COLS = 4;

/** One cell of a tile grid: the thing's picture, a line, its name; "1 on" when one of its buffs is on. */
function tile({ name, url, on, open }) {
  return `<button class="tile" type="button" aria-expanded="${Boolean(open)}"${open ? ' aria-controls="drawer"' : ""}>
          ${url ? picture(url, fit(url, "tile__picture")) : `<span class="tile__picture"></span>`}
          <span class="tile__name">${esc(name).replace(/\//g, "/<wbr>")}</span>
          ${on ? `<span class="tile__count">${on} on</span>` : ""}
        </button>`;
}

/** The band that slides in under the row of the chosen tile, with the boxes side by side. */
function drawer(title, column, boxes) {
  return `<section class="drawer" id="drawer" style="--at: ${column}" aria-label="${esc(title)}">
          <div class="drawer__head">
            <h2 class="heading drawer__title">${esc(title)}</h2>
            <button class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Close ${esc(title)}">${icon("x")}</button>
          </div>
          <div class="abilities">
            ${boxes.join("\n            ")}
          </div>
        </section>`;
}

/** A grid of cells with the drawer put in after the row of the chosen one. */
function grid(cells, chosenAt, band, cols = TILE_COLS, kind = "") {
  const all = [...cells];
  if (chosenAt >= 0) all.splice(Math.min(all.length, (Math.floor(chosenAt / cols) + 1) * cols), 0, band((chosenAt % cols) + 1));
  return `<div class="tiles${kind ? ` tiles--${kind}` : ""}" style="--cols: ${cols}">
        ${all.join("\n        ")}
      </div>`;
}

/** The mod of a buff as the game's card. */
function buffCard(entry, selected) {
  const mod = pic.mods[entry.name];
  const aura = mod.drain < 0;
  return modCard({
    name: plain(entry.name),
    info: { maxRank: mod.maxRank, polarity: mod.polarity, rarity: mod.rarity, type: mod.type },
    picture: mod.url,
    lines: [esc(brief(entry.description, 90))],
    // An aura gives capacity instead of costing it.
    drain: aura ? `+${mod.maxRank - mod.drain}` : mod.drain + mod.maxRank,
    selected,
  });
}

const VEHICLES = ["Atomicycle", "Bonewidow", "Voidrig", "Odonata"];
/** Warframes by name, the vehicles the app lists with them at the end. */
const framesFirst = (a, b) => VEHICLES.includes(a) - VEHICLES.includes(b) || a.localeCompare(b);
const modArt = (entry) => pic.mods[entry.name]?.url;

/**
 * The sections. `groups` shows one tile per group and opens the group's buffs;
 * `items` shows one tile per buff, under the heading of its group when `heads`
 * names an order; `cards` shows mods as the game's cards. `chosen` is the tile
 * the page shows opened.
 */
const SECTIONS = [
  {
    file: "buffs",
    name: "Warframe abilities",
    kind: "groups",
    entries: bySource("ability", "augment", "passive"),
    sort: framesFirst,
    picture: (group) => pic.frames[group],
    image: (entry) => pic.abilities[entry.name] ?? pic.abilities[plain(entry.name)] ?? (entry.name === "Total Eclipse" ? pic.abilities.Eclipse : undefined),
    chosen: "Mirage",
  },
  {
    file: "buffs-common",
    name: "Common",
    kind: "items",
    entries: ["ability-rhino-roar", "ability-mirage-eclipse", "ability-nidus-parasitic-link", "ability-vauban-minelayer-overdriver", "ability-wisp-reservoirs", "ability-xaku-xatas-whisper", "ability-chroma-vex-armor-fury", "debuff-nova-molecular-prime", "arcane-warframe-arcane-avenger", "companion-smeeta-kavat-charm"].map(byId),
    picture: (entry) => pic.abilities[entry.name] ?? pic.arcanes[entry.name]?.url ?? modArt(entry),
    // The short names the app gives these in its own list of common buffs.
    labels: new Map([
      ["ability-vauban-minelayer-overdriver", "Overdriver"],
      ["ability-wisp-reservoirs", "Haste Mote"],
      ["ability-chroma-vex-armor-fury", "Vex Armor"],
      ["companion-smeeta-kavat-charm", "Smeeta Charm"],
    ]),
    chosen: "Roar",
  },
  {
    file: "buffs-debuffs",
    name: "Enemy debuffs",
    kind: "groups",
    entries: bySource("debuff"),
    sort: framesFirst,
    picture: (group) => pic.frames[group],
    image: (entry) => pic.abilities[entry.name] ?? pic.abilities[plain(entry.name)],
    chosen: "Banshee",
  },
  {
    file: "buffs-arcanes",
    name: "Arcanes",
    kind: "items",
    entries: bySource("arcane"),
    heads: ["Primary", "Bow", "Shotgun", "Secondary", "Kitgun", "Melee", "Zaw", "Warframe", "Operator", "Amp", "Tektolyst Artifacts"],
    picture: (entry) => pic.arcanes[entry.name]?.url,
    chosen: "Primary Merciless",
  },
  {
    file: "buffs-shards",
    name: "Archon shards",
    kind: "groups",
    entries: bySource("shard"),
    picture: (group) => pic.shards[group].url,
    image: (entry) => pic.shards[entry.group][/^Tauforged/.test(entry.name) ? "tauforged" : "url"],
    chosen: "Topaz",
  },
  { file: "buffs-auras", name: "Auras", kind: "cards", entries: bySource("aura"), image: modArt, chosen: "Rifle Amp" },
  {
    file: "buffs-missions",
    name: "Blessings and mission buffs",
    kind: "groups",
    entries: bySource("blessing", "other"),
    picture: (group) => pic.missions[group],
    image: (entry) => pic.pix[entry.name] ?? pic.missions[entry.group],
    chosen: "Temporal Archimedea Peely Pix",
    wrap: true,
  },
  {
    file: "buffs-companions",
    name: "Companions",
    kind: "groups",
    entries: bySource("companion"),
    sort: (a, b) => a.localeCompare(b),
    picture: (group) => pic.companions[group],
    image: modArt,
    chosen: "Adarza Kavat",
    wrap: true,
  },
  {
    file: "buffs-decrees",
    name: "Decrees",
    kind: "items",
    entries: bySource("decree"),
    heads: ["Duviri Decree", "Spiteful", "Drifter Intrinsics"],
    picture: (entry) => pic.decrees[entry.name],
    chosen: "Majestic Strike",
  },
  {
    file: "buffs-focus",
    name: "Focus",
    kind: "groups",
    entries: bySource("focus"),
    sort: (a, b) => a.localeCompare(b),
    picture: (group) => pic.focus[group],
    image: (entry) => pic.focusNodes[entry.name],
    chosen: "Zenurik",
  },
  {
    file: "buffs-sets",
    name: "Mod sets",
    kind: "groups",
    entries: bySource("set"),
    picture: (group) => pic.setIcons[group] ?? pic.sets[group].url,
    image: (entry) => pic.setIcons[entry.group] ?? pic.sets[entry.group].url,
    chosen: "Hunter Set",
    wrap: true,
  },
  { file: "buffs-mods", name: "Warframe and squad mods", kind: "cards", entries: bySource("mod", "squad"), image: modArt, chosen: "Intensify" },
];

function sectionView(section) {
  const { entries, chosen } = section;
  const image = section.image ?? section.picture;
  let body;

  if (section.kind === "groups") {
    const groups = [...new Set(entries.map((entry) => entry.group))];
    if (section.sort) groups.sort(section.sort);
    const cells = groups.map((group) =>
      tile({ name: group, url: section.picture(group), on: entries.filter((entry) => entry.group === group && ACTIVE.has(entry.id)).length, open: group === chosen }),
    );
    const band = (column) => drawer(chosen, column, entries.filter((entry) => entry.group === chosen).map((entry) => buffBox(entry, image(entry))));
    body = grid(cells, groups.indexOf(chosen), band, TILE_COLS, section.wrap ? "wrap" : "");
  } else if (section.kind === "cards") {
    const at = entries.findIndex((entry) => entry.name === chosen);
    const cells = entries.map((entry) => buffCard(entry, entry.name === chosen));
    const band = (column) => drawer(chosen, column, [buffBox(entries[at], image(entries[at]))]);
    body = grid(cells, at, band, CARD_COLS, "cards");
  } else {
    // One grid per heading; the drawer stands in the grid that holds the chosen buff.
    const heads = section.heads ?? [null];
    body = heads
      .map((head) => {
        const own = head ? entries.filter((entry) => entry.group === head) : entries;
        const at = own.findIndex((entry) => entry.name === chosen);
        const cells = own.map((entry) => tile({ name: section.labels?.get(entry.id) ?? entry.name, url: section.picture(entry), on: ACTIVE.has(entry.id) ? 1 : 0, open: entry.name === chosen }));
        const band = (column) => drawer(chosen, column, [buffBox(own[at], image(own[at]))]);
        return `${head ? `<h3 class="subhead">${esc(head)}</h3>\n      ` : ""}${grid(cells, at, band, TILE_COLS, "wrap")}`;
      })
      .join("\n      ");
    body = `<div class="section">\n      ${body}\n      </div>`;
  }

  return `    ${strengthBar()}
    <div class="browser">
      ${sourceNav(section.name)}
      ${body}
    </div>`;
}

/** Everything that is switched on, as boxes side by side, with no grid to pick from. */
function activeView() {
  const perks = data.incarnon.evos.flatMap((evo) => evo.rows.filter((row) => row.on).map((row) => ({ ...row, legend: evo.legend })));
  const boxes = [
    ...[...ACTIVE.keys()].map(byId).map((entry) => buffBox(entry, pic.abilities[entry.name] ?? pic.arcanes[entry.name]?.url)),
    ...perks.map((perk) =>
      ability({ name: perk.name, text: `${perk.sum}. Braton Incarnon, ${perk.legend}.`, on: true, wiki: "https://wiki.warframe.com/w/Braton_Incarnon_Genesis", image: art.incarnon[perk.name] }),
    ),
  ];
  return `    ${strengthBar()}
    <div class="browser">
      ${sourceNav("Active")}
      <div class="abilities">
        ${boxes.join("\n        ")}
      </div>
    </div>`;
}

function incarnonView() {
  // The perks stand in the game's order (the wiki's evolution table); the app's data is alphabetical.
  const order = Object.keys(art.incarnon);
  const perk = (name, text, notes, checked) =>
    `<button class="plate perk" type="button" role="radio" aria-checked="${checked}">
            ${picture(art.incarnon[name], "perk__icon")}
            <span class="perk__name">${esc(name)}</span>
            <span class="perk__text">${esc(text)}</span>
            ${notes.map((note) => `<span class="perk__text">${esc(note)}</span>`).join("")}
          </button>`;
  const clean = (text) => text.replace(/^Not modelled: /, "").replace(/ \| Wiki notes:.*$/, "");

  const tiers = data.incarnon.evos.map((evo) => {
    const roman = evo.legend.replace("Evolution ", "");
    const rows = [...evo.rows].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
    const perks = rows.map((row) => {
      const modelled = !row.sum.startsWith("Not modelled");
      const text = modelled ? row.sum : clean(row.sum).replace("to X.", "to 1125.");
      const notes = [
        ...row.notes.map((note) => note.replace(/^When: /, "")),
        ...(modelled ? [] : ["No effect on the numbers"]),
        ...(row.notmod ? [row.notmod] : []),
      ];
      return perk(row.name, text, notes, row.on);
    });
    const lit = evo.rows.some((row) => row.on);
    return `<div class="evo__tier"><span class="evo__node" data-lit="${lit}">${roman}</span><div class="evo__perks" role="radiogroup" aria-label="${esc(evo.legend)}">${perks.join("")}</div></div>`;
  });

  return `    ${strengthBar()}
    <div class="browser">
      ${sourceNav("Incarnon")}
      <section class="section">
        ${heading(data.incarnon.title, "One perk per evolution")}
        <div class="evo">
          <div class="evo__tier"><span class="evo__node" data-lit="true">I</span><p class="evo__form">${picture(art.incarnon["Incarnon Form"], "perk__icon perk__icon--lit")}<span>Incarnon Form. Pick the Incarnon Form attack on the Weapon tab to calculate with it.</span></p></div>
          ${tiers.join("\n          ")}
        </div>
      </section>
    </div>`;
}

// ---- Enemy -----------------------------------------------------------------

/** What a status on the enemy does to the damage, in the words of the calculation. */
const STATUS_EFFECT = {
  Viral: () => "Damage to health ×4.25",
  Slash: (status) => `Bleeds for ${status.tick.toLocaleString("en-US", { maximumFractionDigits: 0 })} per tick, armor ignored`,
  Puncture: () => "+25% critical chance",
  Impact: () => "No effect on the damage",
};

/**
 * One status the weapon keeps on the enemy. A capped one shows its stacks as
 * lit pips in the colour of its damage type; one without a cap shows the number.
 */
function stackRow(status) {
  const { type, count, cap } = status;
  const pips = cap
    ? `<span class="pips" style="${typeHue(type)}" role="img" aria-label="${count} of ${cap} stacks">${Array.from({ length: cap }, (unused, i) => `<span class="pip" data-on="${i < count}"></span>`).join("")}</span>`
    : `<span class="muted">${status.tick ? "No cap" : ""}</span>`;
  const amount = cap ? `${count} / ${cap}` : count;
  const quiet = count < 0.5;
  return `${typeMark(type)}${pips}<span class="num">${amount}</span><span class="${quiet ? "stacks__quiet" : "muted"}">${esc(STATUS_EFFECT[type](status))}</span>`;
}

function enemyView() {
  const vulnerable = ["Impact", "Corrosive"];
  return `    <div class="enemy">
      <div class="form">
        <div class="form__group">
          ${picture(art.misc.enemy, "enemy__picture")}
          ${titlePicker("Enemy", "Heavy Gunner")}
          <div class="form__row">
            <label class="control"><span class="control__label">Level</span><input class="field field--level" type="number" value="150"></label>
            ${control("Hit location", segment("Hit location", ["Body", "Head"], "Body"))}
          </div>
          <div class="form__row">
            ${toggle("Steel Path", true)}
            ${toggle("Eximus", true)}
          </div>
        </div>

        <div class="form__group">
          ${heading("Status on the enemy")}
          ${segment("Status on the enemy", ["Auto from your weapon", "Manual"], "Auto from your weapon")}
          <div class="stacks">
            ${statuses.map(stackRow).join("\n            ")}
          </div>
          <p class="note">Average stacks while you keep firing. ${standing.length} status types count as standing: ${standing.map((status) => status.type).join(", ")}. ${statuses
            .filter((status) => status.count < 0.5)
            .map((status) => status.type)
            .join(", ")} stays below half a stack.</p>
        </div>

        <div class="form__group">
          ${heading("Armor strip")}
          <div class="form__row">
            ${numberField("Armor strip", 0, "%")}
            ${numberField("Flat armor removed", 0)}
            ${numberField("Corrosive Projection auras", 0)}
          </div>
        </div>

        <div class="form__group">
          <button class="fold" type="button" aria-expanded="false">Advanced${icon("chevron")}</button>
        </div>
      </div>

      <div class="form">
        <section class="panel">
          ${heading(`At level ${level}`)}
          <div class="scaled">
            <span></span><span class="scaled__head">Base, level 8</span><span class="scaled__head">Level ${level}</span>
            ${mark("Overguard", undefined, hue("pool-overguard"))}<span class="scaled__base">–</span><span class="scaled__now">${overguard}</span>
            ${mark("Health", undefined, hue("pool-armored"))}<span class="scaled__base">300</span><span class="scaled__now">${health}</span>
            ${mark("Armor", undefined, hue("pool-armored"))}<span class="scaled__base">500</span><span class="scaled__now">${whole(armor).toLocaleString("en-US")}</span>
          </div>
          <p class="note">Steel Path adds 100 levels and multiplies health and shields by 2.5.</p>
        </section>

        <section class="section">
          ${heading("Armor")}
          <div class="gauge">
            <span class="gauge__value">${reduction}%</span>
            <div class="bar" role="img" aria-label="${reduction}% of the damage is blocked">
              <span class="bar__seg" style="--share: ${reduction}; ${hue("pool-armored")}"></span>
              <span class="bar__seg" style="--share: ${100 - reduction}; ${hue("bg-overlay")}"></span>
            </div>
            <p class="gauge__text">of the damage to health is blocked by ${whole(netArmor).toLocaleString("en-US")} net armor.</p>
          </div>
        </section>

        <section class="section">
          ${heading("Weak against")}
          <div class="weak">
            ${vulnerable.map((type) => `${typeMark(type)}<span class="weak__value">×1.5</span><span class="muted">Grineer are vulnerable</span>`).join("")}
          </div>
          <p class="note">Every other type deals ×1. Grineer resist none.</p>
        </section>
      </div>
    </div>`;
}

// ---- Breakdown -------------------------------------------------------------

/**
 * The calculation as a short path of values. `opened` names the value whose
 * detail is drawn open; `detailed` draws the app's full text under the button.
 */
function breakdownView({ opened, detailed = false } = {}) {
  const perShot = whole(data.head.shot);
  const total = Number(modded.get("Total damage (no faction)"));
  const base = 37;
  const baseMult = 6.25;
  const crit = Number(/Average multiplier x([\d.]+) body/.exec(data.critNote)[1]);
  const shots = Number(modded.get("Damage shot factor").slice(1));
  const faction = 2.05;
  const separate = 3;
  const elemental = total / (base * baseMult);
  const target = perShot / (total * faction * separate * crit * shots);
  const slash = statuses.find((status) => status.type === "Slash");
  const bleed = Number(/Total DoT DPS on health (\d+(?:\.\d+)?)/.exec(data.statusNote)[1]);
  const rate = modded.get("Fire rate");
  const uptime = /uptime ([\d.]+%)/.exec(trace[13])[1];

  // Each value of the short path: what it is, what is in it, and the detail a
  // "?" opens. The detail is the matching step of the app's long text, cut down.
  const perShotPath = [
    {
      value: String(base),
      name: "Base damage",
      parts: "Braton Prime 35, Munitions Grit +2",
      detail: ["1.75 Impact + 12.25 Puncture + 21 Slash = 35.", "Flat base damage +2 is added first, so the split between the types is kept: 37."],
    },
    {
      value: `×${baseMult}`,
      name: "Damage mods",
      parts: "Serration +165%, Primary Merciless +360%",
      detail: ["1 + 165% + 360% = ×6.25.", "Modded base: 37 × 6.25 = 231.25."],
    },
    {
      value: `×${elemental.toFixed(2)}`,
      name: "Elements",
      parts: "Viral from Toxin +90% and Cold +165%",
      detail: [
        "Elements combine in slot order: Toxin + Cold = Viral.",
        "Each point of bonus adds the full modded base: 231.25 × 255% = 589.7 Viral.",
        "The game rounds every type to steps of 1/32 of that base. Arsenal total: 823.83.",
      ],
    },
    {
      value: `×${faction}`,
      name: "Faction",
      parts: "Primed Bane of Grineer +55%, Roar +50%",
      detail: ["Faction bonuses add up: 55% + 50% = 105%, so ×2.05 on every type.", "The Arsenal numbers of the game leave this out."],
    },
    {
      value: `×${separate}`,
      name: "Separate multipliers",
      parts: "Eclipse",
      detail: ["Solar Eclipse adds 200% as a multiplier of its own: ×3. It multiplies with everything else."],
    },
    {
      value: `×${crit.toFixed(2)}`,
      name: "Critical hits",
      parts: "115% chance, ×4.84 damage",
      detail: [
        "Chance: (weapon 12% + Critical Parallel 18%) × (1 + Critical Delay 200%) + 25% from 5 Puncture stacks = 115%.",
        "Damage: (weapon 2 + Critical Parallel 0.2) × (1 + Vital Sense 120%) = ×4.84.",
        "Every shot crits, 15% of them one tier higher. Average ×5.416 on the body, ×32.946 on the head.",
      ],
    },
    {
      value: `×${shots}`,
      name: "Multishot",
      parts: "3.5 projectiles, extra shots +54%",
      detail: ["1 × (1 + Galvanized Chamber 80% and 150% + Munitions Grit 20%) = 3.5 projectiles per shot.", "The 2.5 extra projectiles deal +54%: 1 + 2.5 × 1.54 = 4.85."],
    },
    {
      value: `×${target.toFixed(2)}`,
      name: "Enemy",
      parts: "Armor ×0.1, Viral ×4.25, Impact ×1.5",
      detail: [
        `Level 250: 150 plus 100 from Steel Path.`,
        `Net armor ${whole(netArmor).toLocaleString("en-US")} blocks ${reduction}% of the damage to health: ×0.1.`,
        "10 Viral stacks: ×4.25 on health. Grineer take ×1.5 from Impact.",
        "Per projectile to health: 724.06.",
      ],
    },
  ];
  const killPath = [
    {
      value: `×${Number(rate).toFixed(2)}`,
      name: "Fire rate",
      parts: "9.58 per second, Critical Delay −20%",
      detail: [`9.58 × (1 − 20%) = ${rate} shots per second, automatic fire.`],
    },
    {
      value: data.head.burst,
      name: "Burst DPS",
      parts: "While the magazine lasts",
      detail: [`Per shot × fire rate = 57,057.67 × ${rate}.`],
    },
    {
      value: `×${uptime}`,
      name: "Uptime",
      parts: "75 shots, then 1.65 s reload",
      detail: [`Magazine 75 at 1 ammo per shot = 75 shots, then 1.65 s reload: firing ${uptime} of the time.`],
    },
    {
      value: data.head.sust,
      name: "Sustained DPS",
      parts: "Reloads included",
      detail: [`Burst DPS × uptime = ${data.head.burst} × ${uptime}.`],
    },
    {
      value: `+${Math.round(bleed).toLocaleString("en-US")}`,
      name: "Bleed per second",
      parts: "Slash procs, on health only",
      detail: [
        "Status chance 26% per projectile: 1.96 procs per shot, the Slash on crit of Hunter Munitions included.",
        `Each Slash proc ticks ${slash.tick.toLocaleString("en-US", { maximumFractionDigits: 0 })} for ${slash.lasts} and ignores armor. About ${Math.round(slash.count)} stacks stand at sustained fire.`,
      ],
    },
    {
      value: data.head.shots,
      name: "Shots to kill",
      parts: "Overguard first, then health",
      detail: [`Overguard ${overguard}, then health ${health}, at 6.556 sustained shots per second.`, "An estimate: average damage, no overkill, no travel time."],
    },
  ];

  const round = (value) => Math.round(value).toLocaleString("en-US");
  // What the damage is after each step: the running product of the engine's factors.
  const running = [base, baseMult, elemental, faction, separate, crit, shots, target].reduce((sums, value, i) => [...sums, i ? sums[i - 1] * value : value], []);
  perShotPath.forEach((entry, i) => {
    entry.factor = i ? entry.value : "";
    entry.after = round(running[i]);
    entry.loss = running[i] < running[i - 1];
  });
  // The second ledger: the engine's own figures, each named.
  const kill = [
    { ...killPath[0], factor: killPath[0].value, unit: "Burst DPS", after: data.head.burst },
    { ...killPath[2], name: "Reloading", factor: killPath[2].value, unit: "Sustained DPS", after: data.head.sust },
    { ...killPath[4], name: "Bleed", parts: "Slash procs tick on health, armor ignored", factor: killPath[4].value, unit: "DPS on health", after: round(whole(data.head.sust) + bleed) },
    { ...killPath[5], name: "Enemy pools", parts: `Overguard ${overguard} first, then health ${health}`, factor: "", unit: "Shots to kill", after: data.head.shots },
  ];
  kill[0].detail = [...killPath[0].detail, ...killPath[1].detail];
  kill[1].detail = [...killPath[2].detail, ...killPath[3].detail];
  kill[2].detail = [...killPath[4].detail, "It is counted on the health pool only, on top of the sustained DPS."];

  /**
   * One step of a ledger. The name leads; the "?" at the end of the row opens
   * the detail under what is in it, in place, so nothing is covered.
   */
  const row = ({ name, parts, factor, unit, after, detail, loss }, open) =>
    `<tr>
            <th class="ledger__cell ledger__name" scope="row">${esc(name)}</th>
            <td class="ledger__cell ledger__parts">${esc(parts)}<div class="ledger__detail" id="detail-${slug(name)}"${open ? "" : " hidden"}>${detail.map((line) => `<p>${esc(line)}</p>`).join("")}</div></td>
            <td class="ledger__cell ledger__num ledger__num--${loss ? "loss" : "factor"}">${esc(factor)}</td>
            <td class="ledger__cell ledger__num">${unit ? `<span class="ledger__unit">${esc(unit)}</span>` : ""}${esc(after)}</td>
            <td class="ledger__cell ledger__aside"><button class="hint" type="button" aria-expanded="${Boolean(open)}" aria-controls="detail-${slug(name)}" aria-label="How ${esc(name)} is calculated">${icon("help")}</button></td>
          </tr>`;
  const ledger = (title, last, rows, result) =>
    `<table class="ledger">
        <caption class="subhead ledger__title">${esc(title)}</caption>
        <colgroup><col class="ledger__col--name"><col><col class="ledger__col--factor"><col class="ledger__col--after"><col class="ledger__col--aside"></colgroup>
        <thead><tr><th class="ledger__label" scope="col">Step</th><th class="ledger__label" scope="col">What is in it</th><th class="ledger__label ledger__label--num" scope="col">Multiplier</th><th class="ledger__label ledger__label--num" scope="col">${esc(last)}</th><td></td></tr></thead>
        <tbody>
          ${rows.map((entry) => row(entry, entry.name === opened)).join("\n          ")}
        </tbody>
        <tfoot><tr>
          <th class="ledger__cell ledger__cell--result ledger__name ledger__name--result" scope="row">${esc(result.name)}</th>
          <td class="ledger__cell ledger__cell--result ledger__parts">${esc(result.parts)}</td>
          <td class="ledger__cell ledger__cell--result"></td>
          <td class="ledger__cell ledger__cell--result ledger__num ledger__num--result">${esc(result.value)}</td>
          <td class="ledger__cell ledger__cell--result"></td>
        </tr></tfoot>
      </table>`;

  const table = (rows, numeric) =>
    `<table class="table">
        <thead><tr>${rows[0].map((cell, i) => `<th${i >= numeric ? ' class="table__num"' : ""}>${esc(times(cell))}</th>`).join("")}</tr></thead>
        <tbody>${rows.slice(1).map((row) => `<tr>${row.map((cell, i) => `<td${i >= numeric ? ' class="table__num"' : ""}>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;

  const critRows = [
    ["Tier", "Chance", "Body ×", "Body damage", "Head ×", "Head damage"],
    ...data.crit.slice(1).map(([name, chance, bodyX, body, headX, head]) => {
      const tier = name === "No crit" ? 0 : Math.min(3, Number(name.replace(/\D/g, "")));
      return [esc(name), chance, bodyX, `<span class="crit" data-tier="${tier}">${body}</span>`, headX, `<span class="crit" data-tier="${tier}">${head}</span>`];
    }),
  ];
  const typeRows = [
    data.types[0].map((cell) => cell.replace(/^x /, "× ")),
    ...data.types.slice(1).map(([type, ...cells]) => [typeMark(type), ...cells.map((cell) => esc(grouped(times(cell))))]),
  ];
  const statusRows = [
    data.status[0],
    ...data.status.slice(1).map(([type, ...cells]) => [typeMark(type), ...cells.map((cell) => esc(cell === "-" ? "–" : grouped(cell)))]),
  ];

  return `    <section class="section">
      ${heading("How this was calculated")}
      ${ledger("One shot", "Damage", perShotPath, { name: "Per shot", parts: "Average against the health pool of Heavy Gunner", value: data.head.shot })}
      ${ledger("From shot to kill", "Result", kill, { name: "Time to kill", parts: `Heavy Gunner, level ${level} with Steel Path, Eximus`, value: `${now.toFixed(2)} s` })}
      <div class="detail">
        <button class="btn" type="button" aria-expanded="${detailed}" aria-controls="calculation-detail">Detailed calculation info${icon(detailed ? "chevron-up" : "chevron")}</button>
        ${
          detailed
            ? `<ol class="steps" id="calculation-detail">
          ${trace.map((line) => `<li class="step"><span>${esc(prose(line))}</span></li>`).join("\n          ")}
        </ol>`
            : ""
        }
      </div>
    </section>

    <section class="section">
      ${heading("Critical tiers")}
      ${table(critRows, 1)}
      <p class="note">${esc(prose(data.critNote))}</p>
    </section>

    <section class="section">
      ${heading("Per damage type")}
      ${table(typeRows, 1)}
    </section>

    <section class="section">
      ${heading("Status")}
      ${table(statusRows, 1)}
      <p class="note">${esc(grouped(prose(data.statusNote)))}</p>
    </section>`;
}

// ---- The card in every metal and state --------------------------------------

function cardsView() {
  const pair = (label, options) =>
    `<div class="sheet__cell"><span class="note">${label}</span><div class="sheet__pair">${modCard(options)}${modCard({ ...options, open: true })}</div></div>`;
  const cell = (label, body) => `<div class="sheet__cell"><span class="note">${label}</span>${body}</div>`;
  return `    <section class="section">
      ${heading("Every frame, small and open")}
      <div class="sheet">
        ${pair("Common (Bronze)", { name: "Continuous Misery", figure: "−0.19 s" })}
        ${pair("Uncommon (Silver)", { name: "Serration", figure: "−0.79 s" })}
        ${pair("Rare (Gold)", { name: "Vital Sense", figure: "−2.82 s" })}
        ${pair("Legendary (Primed)", { name: "Primed Cryo Rounds", figure: "−5.69 s" })}
        ${pair("Galvanized", { name: "Galvanized Chamber", figure: "−6.13 s" })}
        ${pair("Amalgam", { name: "Amalgam Serration", figure: "+0.04 s", trend: "slower" })}
        ${pair("Riven", { name: "Riven Mod", lines: ["Up to four stats you enter yourself"], frame: "riven", picture: art.misc.riven, compat: "Rifle", drain: 18 })}
      </div>
    </section>

    <section class="section">
      ${heading("Slots and states")}
      <div class="sheet sheet--row">
        ${cell("Empty slot", emptySlot("", "Slot 3"))}
        ${cell("Empty Exilus slot", emptySlot("exilus", "Exilus slot"))}
        ${cell("Selected", modCard({ name: "Serration", figure: "−0.79 s", selected: true }))}
        ${cell("Rank lowered", modCard({ name: "Primed Cryo Rounds", rank: 6 }))}
        ${cell("Slower kill", modCard({ name: "Hammer Shot", figure: "+0.01 s", trend: "slower" }))}
        ${cell("Already equipped", modCard({ name: "Hunter Munitions", state: "equipped" }))}
        ${cell("Blocked by Critical Delay", modCard({ name: "Point Strike", state: "blocked" }))}
        ${cell("Arcane", arcane("Primary Merciless", "rare", art.misc["Primary Merciless"].url))}
      </div>
    </section>`;
}

page("weapon", "Weapon", weaponView());
for (const section of SECTIONS) page(section.file, section.name, sectionView(section), "buffs");
page("buffs-active", "Active buffs", activeView(), "buffs");
page("incarnon", "Incarnon", incarnonView(), "buffs");
page("enemy", "Enemy", enemyView());
page("breakdown", "Breakdown", breakdownView({ opened: "Critical hits" }));
page("breakdown-detail", "Breakdown", breakdownView({ detailed: true }), "breakdown");
page("cards", "Cards", cardsView());
