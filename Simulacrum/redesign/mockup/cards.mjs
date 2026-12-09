// The game's own pieces for the mockup pages: the mod card, the slots, the arcane, the damage type signs.
//
// Nothing here is drawn for this project. The card is the one built for Cinxia's build planner
// (gamecard.css, from plathelper-next): Overframe's card rules on the game's frame parts in img/modFrames.
// The pictures are the game's, addressed at content.warframe.com/PublicExport (art.json, resolved from the
// package warframe-public-export-plus). The damage type signs are the glyphs of Overframe's WarframeIcons
// font and plain Unicode characters, as Overframe sets them (img/damage-icons.json). The polarity signs are
// the user's drawings from Cinxia (img/polarities).

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const readJson = (file) => JSON.parse(readFileSync(path.join(here, file), "utf8"));

const modList = readJson("../../site/data/mods.json");
export const mods = new Map((Array.isArray(modList) ? modList : modList.mods).map((mod) => [mod.name, mod]));
export const art = readJson("art.json");

export const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const times = (text) => String(text).replace(/\bx(?=\d)/g, "×");
export const hue = (name) => `--hue: var(--${name})`;
export const typeHue = (type) => hue(`dt-${type.toLowerCase().split(" ")[0]}`);

const SIGNS = {
  impact: "",
  puncture: "",
  slash: "",
  viral: "",
  gas: "",
  corrosive: "",
  tau: "",
  heat: "\u{1F525}",
  cold: "❄",
  toxin: "\u{1F571}",
  electricity: "⚡",
  blast: "\u{1F4A5}",
  magnetic: "\u{1F9F2}",
  radiation: "☢",
};

/** The sign of a damage type in the colour the bars use for it; nothing where the game's font has none. */
export function sign(type) {
  const character = SIGNS[type.toLowerCase().split(" ")[0]];
  return character ? `<i class="wfic sign" style="${typeHue(type)}">${character}</i>` : "";
}

/** A damage type: its sign, its name, and a value behind it. */
export function typeMark(type, value) {
  return `<span class="mark">${sign(type)}${esc(type)}${value === undefined ? "" : ` <span class="mark__value">${esc(value)}</span>`}</span>`;
}

/** A colour key for a bar segment (enemy pools). */
export function mark(label, value, style) {
  return `<span class="mark"><span class="swatch" style="${style}"></span>${esc(label)}${value === undefined ? "" : ` <span class="mark__value">${esc(value)}</span>`}</span>`;
}

/** A polarity drawing, inlined so that it takes the colour of the text around it. */
export function polarity(name) {
  let svg;
  try {
    svg = readFileSync(path.join(here, "img/polarities", `${name}_Pol(xBlack).svg`), "utf8");
  } catch {
    return "";
  }
  const box = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? "0 0 50 50";
  const inner = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/<metadata[\s\S]*?<\/metadata>/g, "")
    .replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/g, "")
    .replace(/<defs[^>]*\/>/g, "")
    .replace(/\s(?:style|fill|id|inkscape:[\w-]+|sodipodi:[\w-]+)="[^"]*"/g, "");
  return `<svg viewBox="${box}" aria-hidden="true">${inner}</svg>`;
}

const TAGS = { FREEZE: "Cold", FIRE: "Heat", POISON: "Toxin", SENTIENT: "Tau", RADIANT: "Void" };
const tagName = (key) => TAGS[key] ?? key.charAt(0) + key.slice(1).toLowerCase();

/** The lines of a mod's text as HTML, the game's sign in front of each damage type. */
export function effectLines(name) {
  return String(mods.get(name)?.desc ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => {
      // A colour tag stands in front of the type's name; where the name is missing the tag alone names it.
      const parts = line.split(/<DT_([A-Z]+)_COLOR>/);
      let html = esc(times(parts[0].replace(/<[^>]*>/g, "")));
      for (let i = 1; i < parts.length; i += 2) {
        const type = tagName(parts[i]);
        const rest = parts[i + 1].replace(/<[^>]*>/g, "");
        html += sign(type) + esc(times(/^[A-Za-z]/.test(rest) ? rest : type + rest));
      }
      return html.trim();
    })
    .filter(Boolean);
}

/** The first line of a mod's text without markup, for a sentence. */
export const effectText = (name) => effectLines(name)[0]?.replace(/<[^>]*>/g, "") ?? "";

const FRAMES = { Common: "common", Uncommon: "uncommon", Rare: "rare", Legendary: "legendary" };
const frameOf = (mod) => (mod?.class && mod.class !== "Primed" ? mod.class.toLowerCase() : FRAMES[mod?.rarity] ?? "common");

/**
 * One mod card, with the DOM of Cinxia's ModCard: small in a grid, whole when `open`.
 * `figure` is the value on the corner (here the change in kill time), `trend` "slower" or "none" mutes it.
 */
export function modCard({ name, lines, figure, trend, open, selected, state, frame, rank, picture, compat, drain, info }) {
  // A mod outside the weapon mods of the app (an aura, a Warframe mod) brings its own facts in `info`.
  const mod = info ?? mods.get(name);
  const max = mod?.maxRank ?? 0;
  const at = rank ?? max;
  const image = picture ?? art.mods[name]?.url;
  const text = lines ?? effectLines(name);
  const classes = ["mcard", open ? "is-open" : "", selected ? "is-selected" : "", state ? `is-${state}` : ""].filter(Boolean).join(" ");
  const tone = trend === "slower" || trend === "none" ? "neg" : "pos";
  return `<div class="${classes}"><div class="mface mface--${frame ?? frameOf(mod)}"><div class="mface__content">
      <div class="mface__border"></div>
      ${figure ? `<div class="mface__dmg mface__dmg--${tone}"><div class="mface__dmgtext">${esc(figure)}</div></div>` : ""}
      <div class="mface__drain">${drain ?? (mod ? mod.drain + at : "")}<i class="mface__pol">${mod?.polarity ? polarity(mod.polarity) : ""}</i></div>
      <figure class="mface__image">${image ? `<div class="mface__imgwrap"><img src="${image}" width="256" height="256" alt=""></div>` : ""}</figure>
      <div class="mface__desc"><p class="mface__name">${esc(name)}</p>${text.map((line) => `<p>${line}</p>`).join("")}</div>
      <div class="mface__compat"><p>${esc(compat ?? mod?.type ?? "")}</p></div>
      <div class="mface__fusion${max && at >= max ? " mface__fusion--max" : ""}" data-rank="${at}" role="img" aria-label="Rank ${at} of ${max}">${"<i>★</i>".repeat(max)}</div>
    </div></div></div>`;
}

/** An empty slot as the game draws it; `kind` is exilus, aura or stance. */
export const emptySlot = (kind, name) =>
  `<button class="mslot${kind ? ` mslot--${kind}` : ""}" type="button" aria-label="${esc(name)}, empty"></button>`;

/** An arcane in the game's arcane frame of its rarity. */
export function arcane(name, rarity, picture) {
  return `<div class="marc marc--${rarity}"><figure><img src="${picture}" alt=""></figure><div class="marc__name"><p>${esc(name)}</p></div></div>`;
}
