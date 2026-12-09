// Writes redesign/bau/b-art-fehlend.txt from the two reports the picture scripts leave
// (b-art-buffs-fehlend.json, b-art-incarnon-fehlend.json). Either part may be missing.
const fs = require("fs");
const path = require("path");

function writeReport(root) {
  const dir = path.join(root, "redesign/bau");
  const read = (name) => (fs.existsSync(path.join(dir, name)) ? JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")) : null);
  const buffs = read("b-art-buffs-fehlend.json");
  const incarnon = read("b-art-incarnon-fehlend.json");
  const lines = ["Fehlende Bilder (Stand der Skripte tools/art/buffs.cjs und incarnon.cjs)", ""];

  if (buffs) {
    lines.push("== Buffs: Eintraege je source (eigenes Bild / nur das der Gruppe / keines) ==");
    for (const [source, row] of Object.entries(buffs.stats)) lines.push(`${source.padEnd(10)} ${String(row.total).padStart(4)}  eigenes ${String(row.own).padStart(4)}  nur Gruppe ${String(row.groupOnly).padStart(4)}  keines ${String(row.none).padStart(4)}`);
    lines.push("");
    for (const [what, list] of Object.entries(buffs.missing)) {
      lines.push(`-- ${what} (${list.length}) --`, ...list, "");
    }
    for (const [source, list] of Object.entries(buffs.noOwn ?? {})) lines.push(`-- ohne eigenes Bild, Bild der Gruppe steht: ${source} (${list.length}) --`, ...list, "");
  }

  if (incarnon) {
    lines.push("== Incarnon: gefundene und fehlende Perks je Familie ==");
    let found = 0;
    let total = 0;
    for (const [family, stat] of Object.entries(incarnon.families)) {
      found += stat.found;
      total += stat.total;
      lines.push(`${family.padEnd(16)} ${stat.found}/${stat.total}${stat.note ? `  (${stat.note})` : ""}`);
    }
    lines.push(`zusammen ${found}/${total}`, "");
    for (const [family, stat] of Object.entries(incarnon.families)) {
      if (!stat.missing.length) continue;
      lines.push(`-- ${family} (${stat.missing.length} fehlen) --`, ...stat.missing, "");
    }
  }
  fs.writeFileSync(path.join(dir, "b-art-fehlend.txt"), lines.join("\n"));
}

module.exports = { writeReport };
