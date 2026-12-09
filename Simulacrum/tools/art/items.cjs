// Builds site/data/art-items.json: the game's own picture for each mod, weapon and enemy of the app's data.
//
//   node tools/art/items.cjs <path to warframe-public-export-plus> [--out <file>] [--missing <file>]
//
// Only what is surely the same thing gets a picture; a wrong picture is worse than none. The names the app
// keeps (mods.json, weapons.json, enemies.json) are matched to the export by name, and a name that stands
// for several export entries counts only if all of them (after the filters below) show the same picture.
//
// Addresses follow redesign/mockup/tools/export-index.cjs (`url`): content.warframe.com/PublicExport<icon>!<hash>,
// a mod card as .jpg where the export has one. Enemies come from browse.wf, as in redesign/mockup/art.json.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "..");
const args = process.argv.slice(2);
const option = (flag, fallback) => {
  const at = args.indexOf(flag);
  return at >= 0 ? args.splice(at, 2)[1] : fallback;
};
const outFile = option("--out", path.join(root, "site", "data", "art-items.json"));
const missingFile = option("--missing", path.join(root, "redesign", "bau", "w-art-fehlend.txt"));
const pkg = args[0];
if (!pkg) {
  console.error("usage: node tools/art/items.cjs <path to warframe-public-export-plus> [--out <file>] [--missing <file>]");
  process.exit(1);
}

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const read = (file) => readJson(path.join(pkg, file));
const data = (file) => readJson(path.join(root, "site", "data", file));

const dict = read("dict.en.json");
const images = read("ExportImages.json");
const upgrades = read("ExportUpgrades.json");
const enemyExport = read("ExportEnemies.json");

const nameOf = (entry) => (typeof entry.name === "string" ? dict[entry.name] ?? entry.name : "");
const key = (name) => name.trim().toLowerCase();

/** Address of an icon; a card is the .jpg of its .png where the export lists one. */
const url = (icon, card) => {
  const file = card ? icon.replace(/\.png$/, ".jpg") : icon;
  const known = images[file] ? file : icon;
  const hash = images[known]?.contentHash;
  return `https://content.warframe.com/PublicExport${known}${hash ? `!${hash}` : ""}`;
};

/** name -> entries, over a list of [id, entry] pairs that have an icon. */
const indexBy = (pairs) => {
  const index = new Map();
  for (const [id, entry] of pairs) {
    const name = nameOf(entry);
    if (!name || !entry.icon) continue;
    if (!index.has(key(name))) index.set(key(name), []);
    index.get(key(name)).push({ id, ...entry });
  }
  return index;
};

/** The one icon all candidates share, or null when there is none or they differ. */
const sharedIcon = (candidates) => {
  const icons = new Set((candidates ?? []).map((entry) => entry.icon));
  return icons.size === 1 ? [...icons][0] : null;
};

const result = { mod: {}, weapon: {}, enemy: {}, misc: {} };
const missing = { mod: [], weapon: [], enemy: [], misc: [] };
const notes = { weapon: [], enemy: [] };

// Mods: the card is the image in Cards/Images. Beginner, Intermediate and Expert copies of a mod share it.
const modIndex = indexBy(Object.entries(upgrades));
for (const mod of data("mods.json")) {
  const candidates = (modIndex.get(key(mod.name)) ?? []).filter((entry) => entry.icon.startsWith("/Lotus/Interface/Cards/Images/"));
  const icon = sharedIcon(candidates);
  if (icon) result.mod[mod.name] = { url: url(icon, true) };
  else missing.mod.push(mod.name);
}

// Weapons: ExportWeapons and ExportRailjackWeapons. A mode of a weapon that the export has only once
// (Atmosphere, Dual Swords, Heavy Blade, Primary) shows the weapon's own picture.
const weaponIndex = indexBy([...Object.entries(read("ExportWeapons.json")), ...Object.entries(read("ExportRailjackWeapons.json"))]);
const MODES = /\s+\((Atmosphere|Dual Swords|Heavy Blade|Primary)\)$/;
for (const weapon of data("weapons.json")) {
  let icon = sharedIcon(weaponIndex.get(key(weapon.name)));
  let via = "";
  if (!icon && MODES.test(weapon.name)) {
    const base = weapon.name.replace(MODES, "");
    icon = sharedIcon(weaponIndex.get(key(base)));
    via = base;
  }
  if (icon) {
    result.weapon[weapon.name] = { url: url(icon, false) };
    if (via) notes.weapon.push(`${weapon.name} -> ${via}`);
  } else missing.weapon.push(weapon.name);
}

// Enemies: the avatars of ExportEnemies. Where a name stands for several avatars with different pictures, the
// faction of the app's entry narrows them down; what stays ambiguous gets no picture.
const FACTIONS = {
  Corpus: ["Corpus"],
  "Corpus Amalgam": ["Corpus", "Orokin"],
  Grineer: ["Grineer"],
  "Kuva Grineer": ["Grineer"],
  Infested: ["Infestation", "Infested"],
  "Infested Deimos": ["Infestation", "Infested"],
  Sentient: ["Sentient"],
  Anarchs: ["Anarch"],
  Narmer: ["Narmer"],
  Orokin: ["Orokin", "Orokin Empire", "OrokinEmpire"],
  "The Murmur": ["MITW"],
  Scaldra: ["Scaldra"],
  Techrot: ["Techrot"],
};
const enemyIndex = indexBy(Object.entries(enemyExport.avatars));
const LABEL = /\s+\([^)]*\)$/;
const enemyIcon = (name, faction) => {
  const factions = FACTIONS[faction];
  const pick = (all) => sharedIcon(all) ?? (factions ? sharedIcon((all ?? []).filter((entry) => factions.includes(entry.faction))) : null);
  const exact = enemyIndex.get(key(name));
  if (exact) return { icon: pick(exact), via: "" };
  // A label in brackets names where the enemy appears (Descendia, Field Boss); the picture is the enemy's.
  const base = name.replace(LABEL, "");
  const icon = base !== name ? pick(enemyIndex.get(key(base))) : null;
  return { icon, via: icon ? base : "" };
};
// The app addresses a picture by name alone, so a name that two entries share needs one picture for both.
const enemyPictures = new Map();
for (const enemy of data("enemies.json")) {
  const { icon, via } = enemyIcon(enemy.name, enemy.faction);
  const seen = enemyPictures.get(enemy.name);
  if (!seen) enemyPictures.set(enemy.name, { icon, via });
  else if (seen.icon !== icon) seen.icon = null;
}
// The export gives some enemies the picture of another one (a placeholder). Found by listing every picture that
// two differently named enemies share, and every enemy whose picture is a Warframe's store icon; the owner keeps it.
const BORROWED = new Set([
  "Coildrive", "Hellion", "Hellion Power Carrier", // Lancer's
  "Splintrix", // Ramsled's
  "Corrupted Drone", // Attack Drone's
  "Latcher", // Roller's
  "Buzzard Dropship", // Condor Dropship's
  "Orphix", // Condrix's
  "Latrox Une", // Corpus Tech's
  "Death Scuttler", "Techrot Miasmite", // Maggot's
  "Deimos Carnis Rex", "Infested Oni",
  "Disruptor Drone", // Propaganda Drone's
  "Errant Specter", "Narmer Deacon",
  "Ghoul Target", // Ghoul Rictus Alpha's
  "Instigator Ghoul", // Grineer Target's
  "Jack O'Naut", // Juggernaut's
  "Mite Raknoid", "Ratel",
  "Orokin Drone", // Orokin Spectator's
  "Zealoid Bastion", "Zealoid Prelate",
]);
const isStoreIcon = (icon) => icon.startsWith("/Lotus/Interface/Icons/Store/");
for (const [name, picture] of enemyPictures) {
  const own = picture.icon && isStoreIcon(picture.icon) ? path.basename(picture.icon, ".png") === name : true; // Archon Amar shows Excalibur
  if (BORROWED.has(name) || !own) picture.icon = null;
}

for (const [name, { icon, via }] of enemyPictures) {
  if (icon) {
    result.enemy[name] = { url: `https://browse.wf${icon}` };
    if (via) notes.enemy.push(`${name} -> ${via}`);
  } else missing.enemy.push(name);
}

// Riven Mod: the card the game shows for a revealed Riven.
const riven = Object.entries(upgrades).find(([id]) => id === "/Lotus/Upgrades/Mods/Randomized/LotusRifleRandomModRare");
if (riven?.[1].icon) result.misc.riven = { url: url(riven[1].icon, true) };
else missing.misc.push("riven");

const ordered = Object.fromEntries(Object.entries(result).map(([art, items]) => [art, Object.fromEntries(Object.entries(items).sort(([a], [b]) => a.localeCompare(b)))]));
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(ordered, null, 1) + "\n");

const total = { mod: data("mods.json").length, weapon: data("weapons.json").length, enemy: enemyPictures.size, misc: 1 };
const lines = [];
for (const art of Object.keys(result)) {
  const found = Object.keys(result[art]).length;
  lines.push(`${art}: ${found} found, ${missing[art].length} not found (of ${total[art]})`);
}
const report = [...lines, ""];
for (const art of Object.keys(missing)) {
  report.push(`## ${art} (${missing[art].length})`, ...missing[art], "");
}
report.push("## weapon: picture of the base weapon used for a mode", ...notes.weapon, "");
report.push("## enemy: picture of the enemy without its bracket label", ...notes.enemy, "");
fs.mkdirSync(path.dirname(missingFile), { recursive: true });
fs.writeFileSync(missingFile, report.join("\n"));
console.log(lines.join("\n"));
