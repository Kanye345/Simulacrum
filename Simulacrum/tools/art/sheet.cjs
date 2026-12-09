// Contact sheets for checking the picture files: every picture with its name below,
// at most 80 to a sheet, rendered headless to redesign/bau/b-art-<what>-<n>.png.
// Usage: node tools/art/sheet.cjs buffs [section-key]
//        node tools/art/sheet.cjs incarnon [family...]
// The pages are written to the scratch folder given in SHEET_DIR (default: the OS temp folder).
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "../..");
const dir = process.env.SHEET_DIR || os.tmpdir();
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));

const style = `
body { margin: 0; padding: 16px; background: #14171c; color: #d8dde6; font: 13px/1.25 "Segoe UI", sans-serif; }
h1 { font-size: 16px; margin: 0 0 12px; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 10px; }
.cell { display: grid; grid-template-rows: 96px auto; gap: 4px; justify-items: center; align-content: start; text-align: center; overflow-wrap: anywhere; }
.cell .frame { width: 96px; height: 96px; background: #20252d; }
.cell img { width: 96px; height: 96px; object-fit: contain; display: block; }
.cell img.invert { filter: invert(1); }
.cell img.cover { object-fit: cover; }
.cell .blank { width: 96px; height: 96px; border: 1px dashed #5a6270; }
.cell small { color: #8d97a6; display: block; }
`;
const cell = (item) => {
  const picture = item.url
    ? `<span class="frame"><img class="${[item.invert && "invert", item.cover && "cover"].filter(Boolean).join(" ")}" src="${esc(item.url)}" alt=""></span>`
    : `<span class="blank"></span>`;
  return `<div class="cell">${picture}<span>${esc(item.label)}${item.note ? `<small>${esc(item.note)}</small>` : ""}</span></div>`;
};

function render(name, title, items) {
  const chunks = [];
  for (let at = 0; at < items.length; at += 80) chunks.push(items.slice(at, at + 80));
  chunks.forEach((chunk, index) => {
    const html = path.join(dir, `${name}-${index + 1}.html`);
    fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><title>${esc(title)}</title><style>${style}</style><h1>${esc(title)} (${index + 1}/${chunks.length}, ${items.length} in all)</h1><div class="grid">${chunk.map(cell).join("")}</div>`);
    const out = path.join(root, "redesign/bau", `b-art-${name}-${index + 1}.png`);
    execFileSync("node", [path.join(os.homedir(), ".claude/skills/design-suite/scripts/render.mjs"), html, "--size", "1500x900", "--wait", "6000", "--full", "--out", out], {
      env: { ...process.env, DESIGN_BROWSER: "C:\Program Files\Google\Chrome\Application\chrome.exe" },
      stdio: "ignore",
      timeout: 150000,
    });
    console.log(out);
  });
}

const [kind, ...rest] = process.argv.slice(2);
if (kind === "buffs") {
  const buffs = read("site/data/buffs.json");
  const art = read("site/data/art-buffs.json");
  const SECTIONS = {
    abilities: ["Warframe abilities", ["ability", "augment", "passive"]],
    debuffs: ["Enemy debuffs", ["debuff"]],
    arcanes: ["Arcanes", ["arcane"]],
    shards: ["Archon shards", ["shard"]],
    auras: ["Auras", ["aura"]],
    missions: ["Blessings and mission buffs", ["blessing", "other"]],
    companions: ["Companions", ["companion"]],
    decrees: ["Decrees", ["decree"]],
    focus: ["Focus", ["focus"]],
    sets: ["Mod sets", ["set"]],
    mods: ["Warframe and squad mods", ["mod", "squad"]],
    common: ["Common", null],
  };
  const COMMON = ["ability-rhino-roar", "ability-mirage-eclipse", "ability-nidus-parasitic-link", "ability-vauban-minelayer-overdriver", "ability-wisp-reservoirs", "ability-xaku-xatas-whisper", "ability-chroma-vex-armor-fury", "debuff-nova-molecular-prime", "arcane-warframe-arcane-avenger", "companion-smeeta-kavat-charm"];
  for (const [key, [title, sources]] of Object.entries(SECTIONS)) {
    if (rest[0] && rest[0] !== key) continue;
    const entries = sources ? buffs.filter((entry) => sources.includes(entry.source)) : COMMON.map((id) => buffs.find((entry) => entry.id === id));
    const items = [];
    // The tiles of the groups first, then every buff with its own picture or, failing that, the one of its group.
    const groups = [...new Set(entries.map((entry) => `${entry.source}|${entry.group}`))];
    for (const key of groups) if (art.group[key]) items.push({ ...art.group[key], label: key.split("|").slice(1).join("|"), note: "tile" });
    for (const entry of entries) {
      const own = art.buff[entry.id];
      const fallback = art.group[`${entry.source}|${entry.group}`];
      const picture = own ?? fallback;
      const tauforged = !own && fallback?.tauforged && /^Tauforged/.test(entry.name) ? { url: fallback.tauforged } : null;
      items.push({ ...(tauforged ?? picture ?? {}), label: entry.name, note: own ? entry.source : picture ? `${entry.source}, group` : `${entry.source}, none` });
    }
    render(key, title, items);
  }
} else if (kind === "incarnon") {
  const perks = read("site/data/incarnon.json");
  const art = read("site/data/art-incarnon.json");
  const families = [...new Set(perks.map((perk) => perk.group))].filter((family) => !rest.length || rest.includes(family));
  for (const family of families) {
    const items = perks
      .filter((perk) => perk.group === family)
      .map((perk) => ({ url: art.perk[perk.id]?.url, invert: false, label: perk.name, note: `stage ${perk.evolution}` }));
    render(`incarnon-${family.replace(/\W+/g, "-").toLowerCase()}`, `Incarnon ${family}`, items);
  }
}
