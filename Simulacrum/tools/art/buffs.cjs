// Builds site/data/art-buffs.json: the picture of every buff and buff group,
// in the shape BUILD.md ("Bilder") fixes.
//
//   buff  -> by `id` of an entry in buffs.json: picture of that one buff
//   group -> by `<source>|<group>`: picture of the group's tile
//
// The pictures are the ones the approved mock-up shows (redesign/mockup/art.json,
// `buffs`); which cell and which box takes which one follows redesign/mockup/build.mjs
// (SECTIONS). A buff gets its own picture only where the mock-up shows one that is
// its own; where the box shows the picture of its group (mod sets, mission buffs)
// the buff has no entry and the view falls back to the group's. Nothing is guessed:
// a name that no list knows stays without a picture, and is written to
// redesign/bau/b-art-fehlend.txt (together with the incarnon perks, see incarnon.cjs).
//
// Usage: node tools/art/buffs.cjs
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "../..");
const art = JSON.parse(fs.readFileSync(path.join(root, "redesign/mockup/art.json"), "utf8")).buffs;
const buffs = JSON.parse(fs.readFileSync(path.join(root, "site/data/buffs.json"), "utf8"));

/** A name without the note the app puts behind it in brackets. */
const plain = (name) => name.replace(/ \(.*$/, "");
/** Wiki drawings in black are turned white by the view; photos and game cards fill their cell. */
const INVERT = /xBlack/;
const PHOTO = /\.jpe?g(?:!|$)|promo-shot|_cdx/i;
const look = (url) => ({ url, ...(INVERT.test(url) ? { invert: true } : {}), ...(PHOTO.test(url) ? { cover: true } : {}) });

/** The buffs of the Common list the mock-up shows; their picture comes from whichever list knows the name. */
const COMMON = [
  "ability-rhino-roar", "ability-mirage-eclipse", "ability-nidus-parasitic-link", "ability-vauban-minelayer-overdriver",
  "ability-wisp-reservoirs", "ability-xaku-xatas-whisper", "ability-chroma-vex-armor-fury", "debuff-nova-molecular-prime",
  "arcane-warframe-arcane-avenger", "companion-smeeta-kavat-charm",
];

const out = { buff: {}, group: {} };
const missing = {};
const miss = (what, text) => (missing[what] ??= []).push(text);

/** The picture of an ability: by its name, then by the name without the bracket note. */
const abilityArt = (entry) =>
  art.abilities[entry.name] ?? art.abilities[plain(entry.name)] ?? (entry.name === "Total Eclipse" ? art.abilities.Eclipse : undefined);

/**
 * Beyond the mock-up: an augment is a mod of the game, so its card is found by name in the export
 * (only when the name, or the name without its bracket note, is exactly one mod outside PvP).
 * Needs the export package that redesign/mockup/tools/export-index.cjs reads; without it the
 * augments stay without a picture of their own.
 */
let exportIndex = null;
try {
  exportIndex = require(path.join(root, "redesign/mockup/tools/export-index.cjs"));
} catch {
  /* package not on this machine */
}
const augmentCard = (entry) => {
  if (!exportIndex) return undefined;
  for (const name of [entry.name, plain(entry.name)]) {
    const hits = (exportIndex.index.get(name.toLowerCase()) ?? []).filter((hit) => hit.file === "ExportUpgrades.json" && !/PvP|Beginner|Expert/.test(hit.id));
    if (hits.length !== 1) continue;
    const url = exportIndex.url(hits[0].icon, true);
    if (url.includes("!")) return url;
  }
  return undefined;
};

const cardOf = (mod) => ({ polarity: mod.polarity, rarity: mod.rarity, drain: mod.drain, maxRank: mod.maxRank, type: mod.type });

for (const entry of buffs) {
  const { id, name, source, group } = entry;
  let own;
  switch (source) {
    case "ability":
    case "augment":
    case "passive":
    case "debuff": {
      const url = abilityArt(entry) ?? (source === "augment" ? augmentCard(entry) : undefined);
      if (url) own = look(url);
      break;
    }
    case "arcane": {
      const arcane = art.arcanes[name];
      if (arcane) own = { ...look(arcane.url), rarity: arcane.rarity };
      break;
    }
    case "aura":
    case "mod":
    case "squad": {
      const mod = art.mods[name];
      if (mod) own = { ...look(mod.url), card: cardOf(mod) };
      break;
    }
    case "companion":
      if (art.mods[name]) own = look(art.mods[name].url);
      break;
    case "blessing":
    case "other":
      if (art.pix[name]) own = look(art.pix[name]);
      break;
    case "decree":
      if (art.decrees[name]) own = look(art.decrees[name]);
      break;
    case "focus":
      if (art.focusNodes[name]) own = look(art.focusNodes[name]);
      break;
    default:
      break; // shard and set: the group's picture serves
  }
  if (!own && COMMON.includes(id)) {
    const url = abilityArt(entry) ?? art.arcanes[name]?.url ?? art.mods[name]?.url;
    if (url) own = look(url);
  }
  if (own) out.buff[id] = own;
}

/** The picture of a group's tile, by source. */
const groupArt = (source, group) => {
  switch (source) {
    case "ability":
    case "augment":
    case "passive":
    case "debuff":
      return art.frames[group] ? look(art.frames[group]) : null;
    case "shard": {
      const shard = art.shards[group];
      return shard?.url ? { ...look(shard.url), ...(shard.tauforged ? { tauforged: shard.tauforged } : {}) } : null;
    }
    case "blessing":
    case "other":
      return art.missions[group] ? look(art.missions[group]) : null;
    case "companion":
      return art.companions[group] ? look(art.companions[group]) : null;
    case "focus":
      return art.focus[group] ? look(art.focus[group]) : null;
    case "set": {
      const url = art.setIcons[group] ?? art.sets[group]?.url;
      return url ? look(url) : null;
    }
    default:
      return null; // arcane, decree, aura, mod, squad, common: a cell per buff, no group tile
  }
};

for (const key of new Set(buffs.map((entry) => `${entry.source}|${entry.group}`))) {
  const [source, ...rest] = key.split("|");
  const group = rest.join("|");
  const found = groupArt(source, group);
  if (found) out.group[key] = found;
}

// An address of the game export without its content hash does not load (404): left out, listed as missing.
const unhashed = (url) => /content.warframe.com/.test(url ?? "") && !url.includes("!");
for (const [id, value] of Object.entries(out.buff)) {
  if (!unhashed(value.url)) continue;
  miss("Adresse ohne Hash im Export, laedt nicht", `${id}  ${value.url}`);
  delete out.buff[id];
}
for (const [key, value] of Object.entries(out.group)) {
  if (!unhashed(value.url)) continue;
  miss("Adresse ohne Hash im Export, laedt nicht", `${key}  ${value.url}`);
  delete out.group[key];
}

// What has neither picture of its own nor one of its group, by source.
const stats = {};
const noOwn = {};
for (const entry of buffs) {
  const row = (stats[entry.source] ??= { total: 0, own: 0, groupOnly: 0, none: 0 });
  row.total++;
  if (out.buff[entry.id]) row.own++;
  else if (out.group[`${entry.source}|${entry.group}`]) {
    row.groupOnly++;
    (noOwn[entry.source] ??= []).push(`${entry.name}  [${entry.group}]`);
  }
  else {
    row.none++;
    (missing[entry.source] ??= []).push(`${entry.name}  [${entry.group}]  (${entry.id})`);
  }
}
for (const key of new Set(buffs.map((entry) => `${entry.source}|${entry.group}`))) {
  const source = key.split("|")[0];
  if (!out.group[key] && ["ability", "augment", "passive", "debuff", "shard", "blessing", "other", "companion", "focus", "set"].includes(source)) miss(`Gruppe ohne Kachelbild (${source})`, key);
}

fs.writeFileSync(path.join(root, "site/data/art-buffs.json"), JSON.stringify(out, null, 1) + "\n");
fs.mkdirSync(path.join(root, "redesign/bau"), { recursive: true });
fs.writeFileSync(path.join(root, "redesign/bau/b-art-buffs-fehlend.json"), JSON.stringify({ stats, missing, noOwn }, null, 1));
console.log("buff", Object.keys(out.buff).length, "group", Object.keys(out.group).length);
require("./fehlend.cjs").writeReport(root);
console.table(stats);
