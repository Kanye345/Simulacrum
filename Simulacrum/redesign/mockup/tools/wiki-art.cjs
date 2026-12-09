// Adds to art.json (under `buffs`) the pictures the export package lacks,
// taken from the picture lists of the rendered wiki pages (ref/wiki/*.json).
// A name is only taken when the wiki page really lists that file.
const fs = require("fs");
const path = require("path");

const artFile = "V:/Warframe Damage Calculator Project/redesign/mockup/art.json";
const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
const buffs = JSON.parse(fs.readFileSync("V:/Warframe Damage Calculator Project/site/data/buffs.json", "utf8"));

const filesOf = (slug) => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../ref/wiki", `${slug}.json`), "utf8"));
  return [...new Set(data.rows.map((row) => decodeURIComponent(row.src.replace(/\?.*$/, "").replace(/^.*\/images\/(?:thumb\/)?/, "").replace(/\/\d+px-.*$/, ""))))];
};
const norm = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const wiki = (file) => `https://wiki.warframe.com/images/${encodeURI(file)}`;
const missing = [];
/** The file of a page whose name, without prefix and suffix, is this name. */
const match = (files, name, prefix = "", suffix = "") => {
  const file = files.find((entry) => norm(entry.replace(/\.\w+$/, "")) === norm(prefix + name + suffix));
  if (!file) missing.push(`${prefix}${name}${suffix}`);
  return file ? wiki(file) : null;
};
/** A file named outright; checked against the page that should list it. */
const pick = (files, file) => {
  if (!files.includes(file)) missing.push(file);
  return files.includes(file) ? wiki(file) : null;
};

const of = (source) => buffs.filter((entry) => entry.source === source);
const groupsOf = (source) => [...new Set(of(source).map((entry) => entry.group))];
const out = art.buffs;

const decreeFiles = filesOf("Decree");
const intrinsic = pick(filesOf("Drifter_Intrinsics_Combat"), "DrifterIntrinsicCombat(xWhite).png");
out.decrees = {};
for (const entry of of("decree")) {
  out.decrees[entry.name] = entry.group === "Drifter Intrinsics" ? intrinsic : match(decreeFiles, entry.name.replace(/ \(.*$/, ""), "Decree");
}

const shardFiles = filesOf("Archon_Shard");
out.shards = {};
for (const group of groupsOf("shard")) out.shards[group] = { url: match(shardFiles, group, "", "ArchonShard"), tauforged: match(shardFiles, group, "Tauforged", "ArchonShard") };

const focusFiles = filesOf("Focus");
out.focus = {};
for (const group of groupsOf("focus")) out.focus[group] = match(focusFiles, group, "FocusLens", "(xBlack)");
// The node signs of the wiki are line drawings like the school signs; the export has them as filled squares.
for (const entry of of("focus")) {
  const file = focusFiles.find((name) => norm(name.replace(/\.\w+$/, "")) === norm("Focus" + entry.name + "(xBlack)"));
  if (file) out.focusNodes[entry.name] = wiki(file);
}

const setFiles = filesOf("Set_Mods");
out.setIcons = {};
for (const group of groupsOf("set")) out.setIcons[group] = match(setFiles, group, "", "Icon");

const temporal = filesOf("Temporal_Archimedea");
const deep = filesOf("Deep_Archimedea");
out.missions = {
  "True Master's Font": pick(filesOf("True_Masters_Font"), "BlessingIcon(xWhite).png"),
  "Perita Rebellion": pick(filesOf("The_Perita_Rebellion"), "ThePeritaRebellionInitiativeFragment.png"),
  Alchemy: pick(filesOf("Alchemy"), "Alchemy_mission.jpg"),
  "Deep/Temporal Archimedea loadout": pick(deep, "Deep_Archimedea_Loadout.jpg"),
  "Temporal Archimedea Peely Pix": pick(temporal, "PixChip.png"),
  "Archimedea Risk Variable": pick(deep, "Deep_Archimedea_Modifiers.jpg"),
  Arbitrations: pick(filesOf("Arbitrations"), "Arbitrations.png"),
  Sortie: pick(filesOf("Sortie"), "Sortie(xBlack).png"),
  "The Steel Path": pick(filesOf("The_Steel_Path"), "SteelEssence.png"),
  "Syndicate Radial Effects": pick(filesOf("Syndicate_Radial_Effects"), "AugmentGauge.png"),
  "Kuva/Tenet/Coda": pick(filesOf("Valence_Fusion"), "KuvaKohm.png"),
};
out.pix = {
  "Doktor's Orders": pick(temporal, "Sticker02.png"),
  "Only Knives": pick(temporal, "Sticker10.png"),
  Resolutions: pick(temporal, "Sticker18.png"),
  "Through My Heart": pick(temporal, "Sticker22.png"),
  "XL Frosty": pick(temporal, "Sticker12.png"),
};

const companionFiles = filesOf("Companion");
Object.assign(out.companions, {
  // The bond mods belong to no breed: the art of the first of them.
  Companion: out.mods["Tenacious Bond"].url,
  Kavat: pick(companionFiles, "SmeetaKavat.png"),
  Beast: pick(companionFiles, "Kubrow.png"),
  Sentinel: pick(companionFiles, "Taxon.png"),
  Predasite: pick(companionFiles, "VizierPredasite.png"),
});
out.frames.Stalker = pick(filesOf("Stalker"), "Stalker_cdx.png");
out.frames.Atomicycle = pick(filesOf("Atomicycle"), "Atomicycle-promo-shot.png");

fs.writeFileSync(artFile, `${JSON.stringify(art, null, 2)}\n`);
const count = (map) => Object.values(map).filter(Boolean).length + "/" + Object.keys(map).length;
console.log("decrees", count(out.decrees), "shards", count(out.shards), "focus", count(out.focus), "setIcons", count(out.setIcons), "missions", count(out.missions), "pix", count(out.pix));
console.log("not on the wiki page:", missing.join(", ") || "none");

// Arcanes whose export picture is a bare glyph or missing: the wiki's picture of the arcane.
{
  const artAgain = JSON.parse(fs.readFileSync(artFile, "utf8"));
  const arcaneFiles = [...filesOf("Arcane_Enhancement"), ...filesOf("Zid-An_Asheir")];
  const fixed = [];
  for (const entry of buffs.filter((item) => item.source === "arcane" && /^(Residual|Theorem|Zid-An)/.test(item.name))) {
    const plain = entry.name.replace(/ \(.*$/, "");
    const file = arcaneFiles.find((name) => norm(name.replace(/\.\w+$/, "")) === norm(plain));
    if (!file) continue;
    artAgain.buffs.arcanes[entry.name].url = wiki(file);
    fixed.push(entry.name);
  }
  fs.writeFileSync(artFile, `${JSON.stringify(artAgain, null, 2)}\n`);
  console.log("arcanes from the wiki:", fixed.length);
}
