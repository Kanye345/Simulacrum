// Builds site/data/art-incarnon.json: the evolution graphic of every Incarnon perk.
//
//   perk -> by `id` of an entry in incarnon.json: { url }
//
// Source: the evolution table of the perk's weapon page on the wiki. The pages are rendered
// one at a time by redesign/mockup/tools/wiki-batch.sh, which keeps the list of their pictures
// with the text next to each in redesign/mockup/ref/wiki/<page>.json. This script only reads
// those lists. A perk gets the graphic that stands in its own table cell: a 64 px picture
// (in practice "(xWhite)") whose cell text is the perk's name. Nothing else is taken; a perk whose name is not
// found exactly once (or, when a name repeats in a family, as often as it repeats) stays without
// a picture and is listed in redesign/bau/b-art-fehlend.txt. A wrong picture is worse than none.
//
// Usage: node tools/art/incarnon.cjs
const fs = require("fs");
const path = require("path");
const { writeReport } = require("./fehlend.cjs");

const root = path.join(__dirname, "../..");
const perks = JSON.parse(fs.readFileSync(path.join(root, "site/data/incarnon.json"), "utf8"));
const refDir = path.join(root, "redesign/mockup/ref/wiki");

/** Name of a page as wiki-batch.sh stores it. */
const slugOf = (page) => page.replace(/[/()]/g, "_").replace(/'/g, "");
/** Lower case letters and digits only: quotes, dashes and spacing differ between the app and the wiki. */
const norm = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const fileOf = (src) => decodeURIComponent(src.replace(/\?.*$/, "").replace(/^.*\/images\/(?:thumb\/)?/, "").replace(/\/\d+px-.*$/, ""));
/** The address form the mock-up uses for wiki pictures. */
const urlOf = (file) => `https://wiki.warframe.com/images/${encodeURI(file).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/'/g, "%27")}`;

/**
 * Perks the app names differently from the wiki table. Felarx stage 3: the app says "Dual-Mode", the table
 * "Dual-Mode Chamber" (the page text and the perk text name the same toggle); it is the only such perk of the stage.
 */
const TABLE_NAME = new Map([["incarnon-felarx-evo3-dual-mode", "Dual-Mode Chamber"]]);

const families = new Map();
for (const perk of perks) {
  if (!families.has(perk.group)) families.set(perk.group, []);
  families.get(perk.group).push(perk);
}

const out = { perk: {} };
const report = { families: {}, pages: {} };

for (const [family, members] of families) {
  const page = members[0].wiki.replace("https://wiki.warframe.com/w/", "");
  const stat = { total: members.length, found: 0, missing: [], page };
  report.families[family] = stat;
  const file = path.join(refDir, `${slugOf(page)}.json`);
  if (!fs.existsSync(file)) {
    stat.missing = members.map((perk) => `${perk.name}  (${perk.id})`);
    stat.note = "page not fetched (no picture list)";
    continue;
  }
  const rows = JSON.parse(fs.readFileSync(file, "utf8")).rows;
  // The pictures of the evolution table in page order, by the name in their cell.
  const byName = new Map();
  const seen = new Set();
  // The position of a picture in the table (page order = the order of the game) goes out as `order`.
  let pos = 0;
  for (const row of rows) {
    const name = fileOf(row.src);
    // Phenmor's Spiteful Defilement is the one table picture without the (xWhite) suffix.
    if (row.w !== 64 || !/\.png$/.test(name) || !row.cell) continue;
    const key = norm(row.cell);
    if (!byName.has(key)) byName.set(key, []);
    // The same file twice under one name is one picture.
    if (seen.has(`${key}|${name}`)) continue;
    seen.add(`${key}|${name}`);
    byName.get(key).push({ name, pos: pos++ });
  }
  const wanted = new Map();
  for (const perk of members) {
    const key = norm(TABLE_NAME.get(perk.id) ?? perk.name);
    if (!wanted.has(key)) wanted.set(key, []);
    wanted.get(key).push(perk);
  }
  for (const [key, group] of wanted) {
    const files = byName.get(key) ?? [];
    // Sorted by stage, the n-th perk of a repeated name takes the n-th picture of that name.
    if (files.length !== group.length) {
      for (const perk of group) stat.missing.push(`${perk.name}  (${perk.id})${files.length ? `  [${files.length} pictures for ${group.length} perks]` : ""}`);
      continue;
    }
    group.sort((a, b) => a.evolution - b.evolution).forEach((perk, index) => {
      out.perk[perk.id] = { url: urlOf(files[index].name), order: files[index].pos };
      stat.found++;
    });
  }
}

fs.writeFileSync(path.join(root, "site/data/art-incarnon.json"), JSON.stringify(out, null, 1) + "\n");
fs.mkdirSync(path.join(root, "redesign/bau"), { recursive: true });
fs.writeFileSync(path.join(root, "redesign/bau/b-art-incarnon-fehlend.json"), JSON.stringify(report, null, 1));
writeReport(root);
let found = 0;
for (const [family, stat] of Object.entries(report.families)) {
  found += stat.found;
  if (stat.missing.length) console.log(`${family}: ${stat.found}/${stat.total}`);
}
console.log(`found ${found} of ${perks.length}, ${perks.length - found} missing`);
