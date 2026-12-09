// Index of every named thing with an icon in the public export package:
// name -> [{ file, id, icon }]. Used to find pictures for the Buffs sections.
const fs = require("fs");
const path = require("path");

const pkg = "Z:/quantframe debug/plathelper-next/node_modules/warframe-public-export-plus";
const read = (file) => JSON.parse(fs.readFileSync(path.join(pkg, file), "utf8"));
const dict = read("dict.en.json");
const images = read("ExportImages.json");

const index = new Map();
const add = (name, entry) => {
  const key = name.toLowerCase();
  if (!index.has(key)) index.set(key, []);
  index.get(key).push(entry);
};

const files = fs.readdirSync(pkg).filter((file) => /^Export.*\.json$/.test(file) && file !== "ExportImages.json");
for (const file of files) {
  const data = read(file);
  if (!data || typeof data !== "object" || Array.isArray(data)) continue;
  for (const [id, value] of Object.entries(data)) {
    if (!value || typeof value !== "object") continue;
    const icon = value.icon;
    const name = typeof value.name === "string" ? (dict[value.name] ?? value.name) : null;
    if (name && icon) add(name, { file, id, icon });
    // Abilities sit inside their Warframe.
    for (const ability of value.abilities ?? []) {
      const abilityName = dict[ability.name] ?? ability.name;
      if (abilityName && ability.icon) add(abilityName, { file: `${file}#ability`, id: ability.uniqueName, icon: ability.icon });
    }
  }
}

const url = (icon, card) => {
  const file = card ? icon.replace(/\.png$/, ".jpg") : icon;
  const hash = images[file]?.contentHash ?? images[icon]?.contentHash;
  return `https://content.warframe.com/PublicExport${images[file] ? file : icon}${hash ? `!${hash}` : ""}`;
};

module.exports = { index, url, dict, read, files };

if (require.main === module) {
  console.log(files.join(" "));
  for (const name of process.argv.slice(2)) {
    console.log(name, "=>", JSON.stringify((index.get(name.toLowerCase()) ?? []).map((entry) => [entry.file, entry.icon])));
  }
}
