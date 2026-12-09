// Resolves a picture for every tile of the Buffs sections from the public
// export package, and writes them to art.json under `buffs`. What the export
// does not know is listed as missing; those come from the wiki (wiki-art.cjs).
const fs = require("fs");
const { index, url, dict, read } = require("./export-index.cjs");

const artFile = "V:/Warframe Damage Calculator Project/redesign/mockup/art.json";
const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
const buffs = JSON.parse(fs.readFileSync("V:/Warframe Damage Calculator Project/site/data/buffs.json", "utf8"));
const upgrades = read("ExportUpgrades.json");
const arcanes = read("ExportArcanes.json");

const of = (...sources) => buffs.filter((entry) => sources.includes(entry.source));
const groupsOf = (...sources) => [...new Set(of(...sources).map((entry) => entry.group))];
const find = (name, ...files) => {
  const hits = index.get(String(name).toLowerCase()) ?? [];
  for (const file of files) {
    const hit = hits.find((entry) => entry.file === file);
    if (hit) return hit;
  }
  return files.length ? null : (hits[0] ?? null);
};

/** A name without the note the app puts behind it in brackets. */
const plainName = (name) => name.replace(/ \(.*$/, "");

const out = { frames: {}, arcanes: {}, mods: {}, companions: {}, sets: {}, focusNodes: {}, abilities: {} };
const missing = {};
const miss = (kind, name) => (missing[kind] ??= []).push(name);

// Warframes (and the few vehicles the app lists with them).
for (const group of groupsOf("ability", "augment", "passive", "debuff")) {
  const hit = find(group, "ExportWarframes.json");
  if (hit) out.frames[group] = url(hit.icon);
  else if (art.frames?.find((frame) => frame.name === group)?.url) out.frames[group] = art.frames.find((frame) => frame.name === group).url;
  else miss("frames", group);
}

// Arcanes: picture and rarity.
for (const entry of of("arcane")) {
  const hit = find(entry.name, "ExportArcanes.json") ?? find(plainName(entry.name), "ExportArcanes.json");
  if (hit) out.arcanes[entry.name] = { url: url(hit.icon), rarity: String(arcanes[hit.id]?.rarity ?? "").toLowerCase() };
  else miss("arcanes", entry.name);
}

// Mods: what the game's card needs.
const POLARITY = { AP_ATTACK: "Madurai", AP_DEFENSE: "Vazarin", AP_TACTIC: "Naramon", AP_POWER: "Zenurik", AP_WARD: "Unairu", AP_PRECEPT: "Penjaga", AP_UMBRA: "Umbra", AP_ANY: "Aura" };
const RARITY = { COMMON: "Common", UNCOMMON: "Uncommon", RARE: "Rare", LEGENDARY: "Legendary" };
const modInfo = (name) => {
  const hits = (index.get(name.toLowerCase()) ?? []).filter((entry) => entry.file === "ExportUpgrades.json");
  // Several entries share a name (a Conclave twin, a flawed copy): the first one outside PvP.
  const hit = hits.find((entry) => !/PvP|Beginner|Expert/.test(entry.id)) ?? hits[0];
  if (!hit) return null;
  const mod = upgrades[hit.id];
  return {
    url: url(hit.icon, true),
    polarity: POLARITY[mod.polarity] ?? null,
    rarity: RARITY[mod.rarity] ?? "Common",
    drain: mod.baseDrain,
    maxRank: mod.fusionLimit,
    type: dict[mod.compatName] ?? mod.compatName ?? "",
  };
};
for (const entry of of("aura", "mod", "squad", "companion")) {
  const info = modInfo(entry.name) ?? modInfo(plainName(entry.name)) ?? modInfo(plainName(entry.name).replace(/^Flawed /, ""));
  if (info) out.mods[entry.name] = info;
  else miss("mods", entry.name);
}

// Companions: the breed or model the group names.
for (const group of groupsOf("companion")) {
  const hit = find(group, "ExportSentinels.json") ?? find(group);
  if (hit) out.companions[group] = url(hit.icon);
  else miss("companions", group);
}

// Mod sets: the art of one mod of the set.
for (const group of groupsOf("set")) {
  const stem = group.replace(/'s? Set$| Set$/, "").toLowerCase();
  const names = [...index.keys()].filter((name) => name.startsWith(stem) && index.get(name).some((entry) => entry.file === "ExportUpgrades.json"));
  const info = names.length ? modInfo(names.sort()[0]) : null;
  if (info) out.sets[group] = { url: info.url, of: names.sort()[0] };
  else miss("sets", group);
}

// Focus nodes and ability icons, for the boxes in the drawer.
for (const entry of of("focus")) {
  const hit = find(entry.name, "ExportFocusUpgrades.json") ?? find(entry.name, "ExportAbilities.json");
  if (hit) out.focusNodes[entry.name] = url(hit.icon);
  else miss("focusNodes", entry.name);
}
for (const entry of of("ability", "debuff")) {
  const plain = entry.name.replace(/ \(.*$/, "");
  const hit = find(plain, "ExportWarframes.json#ability") ?? find(plain, "ExportAbilities.json");
  if (hit) out.abilities[entry.name] = url(hit.icon);
  else miss("abilities", entry.name);
}

art.buffs = { ...(art.buffs ?? {}), ...out };
fs.writeFileSync(artFile, `${JSON.stringify(art, null, 2)}\n`);
for (const [kind, map] of Object.entries(out)) console.log(kind, Object.keys(map).length, "found;", "missing:", (missing[kind] ?? []).join(", ") || "none");
