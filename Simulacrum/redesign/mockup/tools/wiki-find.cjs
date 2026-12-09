// Searches the picture lists of the rendered wiki pages (ref/wiki/*.json).
// Usage: node wiki-find.cjs <page-slug> <regex> [limit]
//   prints file name, shown width, link title and the text next to the picture.
const fs = require("fs");
const path = require("path");

const [slug, pattern, limit = "40"] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../ref/wiki", `${slug}.json`), "utf8"));
const test = new RegExp(pattern, "i");
const seen = new Set();
let shown = 0;
for (const row of data.rows) {
  const file = decodeURIComponent(row.src.replace(/\?.*$/, "").replace(/^.*\/images\/(?:thumb\/)?/, "").replace(/\/\d+px-.*$/, ""));
  const line = `${file} | ${row.w} | ${row.title} | ${row.row || row.cell}`;
  if (!test.test(line) || seen.has(file)) continue;
  seen.add(file);
  console.log(line.slice(0, 190));
  if (++shown >= Number(limit)) break;
}
console.log(`(${shown} shown, ${data.rows.length} pictures on the page)`);
