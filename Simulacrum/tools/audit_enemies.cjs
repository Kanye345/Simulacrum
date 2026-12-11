// Lists every enemy value the merge changes against the wiki (or, for units the wiki lacks, against Underframe) and
// classifies it as verified or unverified under the verification rule:
//   a value that clashes with the wiki or another source goes into enemies.json only once OpenWF testing matches it.
// Verified: the 13-unit lab table, or a census read (u45lab/enemies-census.json) of the same agent the wiki describes
// that is not the 200 armour read floor; curve groups from the lab or a census curve fit of that agent.
// Unverified: values only Underframe gives, armour read at the floor (a bound), a census read of another agent than the
// wiki's InternalName (another variant), and curve groups inferred for units nobody measured.
//
//   node tools/audit_enemies.cjs [--json <file>] [--md <file>] [--write-gate]
//
// --json writes the rows; --write-gate rewrites tools/unverified.json from the unverified rows (keeping the reason and
// need fields of entries that are already there).
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const option = (flag, fallback) => { const at = args.indexOf(flag); return at >= 0 ? args.splice(at, 2)[1] : fallback; };
const jsonOut = option('--json', null);
const mdPath = option('--md', null);
const writeGate = args.includes('--write-gate');
const gateFile = path.join(__dirname, 'unverified.json');
const scratch = path.resolve(root, '..', '..', 'Korp', '_scratch', 'damage');
const ufFile = path.join(scratch, 'underframe', 'raw', 'data.json');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'enaudit-'));
const provFile = path.join(tmp, 'prov.json');
execFileSync(process.execPath, [path.join(__dirname, 'merge_enemies.cjs'), '--no-gate', '--out', path.join(tmp, 'enemies.json'), '--provenance', provFile], { cwd: root, stdio: 'ignore' });
const rows = JSON.parse(fs.readFileSync(provFile, 'utf8'));
fs.rmSync(tmp, { recursive: true, force: true });

/* the wiki's InternalName per enemy name (Module:Enemies/data) */
const wikiAgent = new Map();
const rawDir = path.join(root, 'research', 'wiki_raw');
for (const f of fs.readdirSync(rawDir).filter((x) => /^Module_Enemies_data.*\.lua$/.test(x))) {
  const text = fs.readFileSync(path.join(rawDir, f), 'utf8');
  const re = /^\t\["([^"]+)"\] = \{([\s\S]*?)(?=^\t\["|^\}|(?![\s\S]))/gm;
  let m;
  while ((m = re.exec(text))) {
    const a = /InternalName = "([^"]+)"/.exec(m[2]);
    if (a && !wikiAgent.has(m[1])) wikiAgent.set(m[1], a[1]);
  }
}
const uf = fs.existsSync(ufFile) ? JSON.parse(fs.readFileSync(ufFile, 'utf8')).dummy_presets : {};
const gate = fs.existsSync(gateFile) ? JSON.parse(fs.readFileSync(gateFile, 'utf8')) : { entries: [] };
const gateKey = (g) => g.name.toLowerCase() + '|' + g.faction.toLowerCase() + '|' + g.field;
const gated = new Map((gate.entries || []).map((g) => [gateKey(g), g]));

const FACTION_HEALTH = { Grineer: 'grineer', 'Kuva Grineer': 'grineer', Scaldra: 'grineer', Narmer: 'grineer', Corpus: 'corpus', 'Corpus Amalgam': 'corpus', Infested: 'infested', 'Infested Deimos': 'infested', Orokin: 'corrupted', Dazannah: 'corrupted', 'Sump Dazannah': 'corrupted', Techrot: 'techrot' };
const FACTION_SHIELD = { Corpus: 'corpus', 'Corpus Amalgam': 'corpus', Orokin: 'corrupted', Anarchs: 'corrupted', Dazannah: 'corrupted', 'Sump Dazannah': 'corrupted', Techrot: 'techrot' };
const facH = (f) => FACTION_HEALTH[f] || 'murmur';
const facS = (f) => FACTION_SHIELD[f] || 'grineer';
/* census rows whose agent is another variant though the wiki gives no InternalName to compare with */
const VARIANT = {
  'Narmer Glaxion MOA|Narmer': 'census read KahlNarmerShipMoaGlaxionAgent (Kahl\'s Garrison; 150 / 210, the same as the Juno Glaxion MOA); the wiki unit is the Narmer bounty MOA and has no InternalName'
};
const show = (v) => (v == null ? 'none' : v === -1 ? '-1 (unknown)' : String(v));

const out = [];
for (const r of rows) {
  const from = r.from || {};
  const census = from.census || null;
  const wAgent = r.added ? null : wikiAgent.get(r.name) || null;
  /* the wiki names either the agent or the avatar type */
  const otherAgent = !!(census && census.agent && wAgent && census.agent !== wAgent && census.avatar !== wAgent);
  const variant = VARIANT[r.name + '|' + r.faction0] || null;
  const u = r.added === 'underframe' ? uf[r.name] : null;
  const item = (field, old, now, oldFrom) => {
    const src = from[field] || (r.added ? r.added : 'wiki');
    let verified, why;
    if (src === 'lab') { verified = true; why = 'U45 lab table (13 units)'; }
    else if (src === 'census' && variant) { verified = false; why = variant; }
    else if (src === 'census' && otherAgent) { verified = false; why = 'census read ' + census.agent + ', the wiki unit is ' + wAgent + ' (another variant)'; }
    else if (src === 'census') { verified = true; why = 'census read of ' + (census && census.agent || 'the same agent') + (field === 'healthGroup' || field === 'shieldGroup' ? ' (curve fit, levels 1-500)' : field === 'baseLevel' ? ' (stats read at that level)' : ''); }
    else if (src === 'census-floor') { verified = false; why = 'armour read at the 200 floor: a bound (200 or less), not a value'; }
    else if (src === 'underframe') { verified = false; why = 'Underframe (game export) only; no OpenWF read' + (field === 'armor' && census && census.armor === 200 ? ' (census armour 200 is the floor)' : ''); }
    else if (src === 'heuristic') { verified = false; why = now === 'murmur' ? 'inferred from Archon Amar (measured on the default curve); this unit was not measured' : 'inferred from other Narmer units measured on the Corpus curves (Crewman, Disc MOA, Shield Osprey, Militant); this unit was not measured'; }
    else { verified = null; why = 'unchanged'; }
    out.push({ name: r.name, faction: r.faction0, faction1: r.faction, added: r.added, field, old: show(old), oldFrom, now: show(now), source: src, verified, why, agent: (census && census.agent) || r.agent, wikiAgent: wAgent, gated: gated.has(r.name.toLowerCase() + '|' + r.faction0.toLowerCase() + '|' + field) });
  };
  if (!r.added) {
    for (const [k, w] of Object.entries(r.wiki || {})) item(k, w, r.value[k], 'wiki');
  } else if (u) {
    /* units the wiki lacks: compare with Underframe, the source they were added from */
    const ufv = { health: u.base_hp, shield: u.base_shields > 0 ? u.base_shields : null, armor: u.base_armor > 0 ? u.base_armor : null, baseLevel: u.base_level || 1 };
    for (const k of ['health', 'shield', 'armor', 'baseLevel']) {
      const a = ufv[k] == null ? 0 : ufv[k], b = r.value[k] == null ? 0 : r.value[k];
      if (a !== b) item(k, ufv[k], r.value[k], 'underframe');
    }
    if (r.faction !== r.faction0) item('faction', r.faction0, r.faction, 'underframe');
  }
  for (const k of ['healthGroup', 'shieldGroup']) {
    if (!r.value[k] || from[k] === 'kept' || r.value[k] === (k === 'healthGroup' ? facH(r.faction) : facS(r.faction))) continue;
    item(k, k === 'healthGroup' ? facH(r.faction) : facS(r.faction), r.value[k], 'faction curve');
  }
  if (r.value.innateOverguard) item('innateOverguard', r.value.overguard != null ? r.value.overguard + ' (wiki overguard field, Eximus only)' : null, r.value.innateOverguard, r.added ? 'underframe' : 'wiki');
}
/* an Underframe value on a unit the wiki lacks is not a clash (no other source), and innate Overguard from Underframe on such a unit neither */
for (const x of out) if (x.source === 'underframe' && x.added && x.field !== 'faction') { x.verified = null; x.why = 'Underframe only, no other source to clash with'; }

const verified = out.filter((x) => x.verified === true), unverified = out.filter((x) => x.verified === false);
console.log(`changed values: ${out.length}; verified ${verified.length}, unverified ${unverified.length}, not a clash ${out.length - verified.length - unverified.length}; gated ${unverified.filter((x) => x.gated).length}`);
const notGated = unverified.filter((x) => !x.gated);
if (notGated.length) console.log('unverified and not gated:\n' + notGated.map((x) => `  ${x.name} | ${x.faction} | ${x.field}: ${x.old} -> ${x.now} (${x.source}: ${x.why})`).join('\n'));
const stale = [...gated.values()].filter((g) => !out.some((x) => x.gated && gateKey(x) === gateKey(g)));
if (stale.length) console.log('gate entries with no unverified value: ' + stale.map(gateKey).join(', '));
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(out, null, 1));
if (writeGate) {
  const keep = new Map((gate.entries || []).map((g) => [gateKey(g), g]));
  const entries = unverified.map((x) => {
    const g = keep.get(gateKey(x)) || {};
    return { name: x.name, faction: x.faction, field: x.field, keeps: x.old, candidate: x.now, source: x.source, reason: g.reason || x.why, need: g.need || needFor(x) };
  });
  fs.writeFileSync(gateFile, JSON.stringify({ rule: gate.rule || 'A value that clashes with the wiki or another source goes into enemies.json only once OpenWF testing matches it. Each entry holds a field at its wiki value; delete the entry and re-run tools/merge_enemies.cjs to apply the candidate once it is verified.', entries }, null, 1) + '\n');
  console.log('wrote ' + entries.length + ' gate entries to ' + gateFile);
}

function renderMd() {
  const esc = (s) => String(s).replace(/\|/g, '\\|');
  const fieldName = { health: 'health', shield: 'shield', armor: 'armour', baseLevel: 'base level', faction: 'faction', healthGroup: 'health curve', shieldGroup: 'shield curve', innateOverguard: 'innate Overguard' };
  const srcName = { lab: 'U45 lab table', census: 'lab census', 'census-floor': 'lab census (200 floor)', underframe: 'Underframe', heuristic: 'merge inference (Narmer unit curves)' };
  const row = (x, action) => `| ${esc(x.name)} (${esc(x.faction)}) ${fieldName[x.field] || x.field} | ${esc(x.old)} | ${esc(x.now)} | ${srcName[x.source] || x.source}: ${esc(x.why)} | ${x.verified ? 'Yes' : 'No'} | ${action} |`;
  const head = '| Item | Old value | Current value (123dd06) | Source | Verified? | Action |\n| --- | --- | --- | --- | --- | --- |';
  const rev = unverified.filter((x) => x.gated), open = unverified.filter((x) => !x.gated);
  const by = (list, f) => list.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {});
  const kinds = by(rev, (x) => x.source === 'heuristic' ? 'Narmer and Archon curves inferred, not measured' : x.source === 'census-floor' ? 'armour cut from a 200 floor read' : x.source === 'underframe' ? 'Underframe only' : 'census of another agent or variant');
  const L = [];
  L.push('# Verification audit: Simulacrum enemy data and engine rules', '');
  L.push('Rule (user, 2026-12-11): a value that clashes with the wiki or any other source (Underframe, the game data files, patch notes, the arsenal, another calculator) goes into Simulacrum only once OpenWF testing matches it. A reading that is only a bound (armour read at the 200 floor), a test of a different unit or variant, or a formula that does not fit every measured case is not a match.', '');
  L.push('Generated by `node Simulacrum/tools/audit_enemies.cjs --md VERIFY-AUDIT.md` (enemy rows) on branch `kanye345/feat-build-breakdown`; the engine table is kept in the same script. "Current value" is the value at 123dd06, before the verification gate. Verified means one of: the 13-unit U45 lab table; a census read (`u45lab/enemies-census.json`) of the agent the wiki describes (its InternalName agent or avatar; where the wiki gives none, the agent Underframe links to the name) that is not an armour read of 200; a census curve fit (levels 1-500) of that agent. A census read also confirms the base level it was taken at.', '');
  L.push('## Summary', '');
  L.push(`- Enemy values that differ from the wiki (or, for the ${rows.filter((r) => r.added === 'underframe').length} units only Underframe has, from Underframe): **${out.length}**`);
  L.push(`- Verified by OpenWF testing and kept: **${verified.length}**`);
  L.push(`- Units whose curve was inferred, not measured: ${new Set(rev.filter((x) => x.source === 'heuristic').map((x) => x.name)).size}`);
  L.push(`- Unverified: **${unverified.length}**, all reverted through \`Simulacrum/tools/unverified.json\` (${Object.entries(kinds).map(([k, n]) => n + ' ' + k).join(', ')})${open.length ? '; ' + open.length + ' not gated' : ''}`);
  L.push('- Unverified and kept because there is no older value to go back to: 1 (Acolyte armour 50)');
  L.push(`- Engine rules checked: ${ENGINE.length}; verified ${ENGINE.filter((e) => /^Yes/.test(e.verified)).length}, unverified ${ENGINE.filter((e) => /^No/.test(e.verified)).length} (Magnetic break, turned off), not a clash ${ENGINE.filter((e) => !/^(Yes|No)/.test(e.verified)).length} (Cold cap follows the wiki; innate Overguard scaling is an assumption with no source to clash with)`, '');
  L.push('To apply a value once the lab verifies it: delete its entry from `Simulacrum/tools/unverified.json`, run `node tools/merge_enemies.cjs` in `Simulacrum`, rebuild. A second merge run gives a byte-identical file.', '');
  L.push('## Enemy values: unverified, reverted', '', head);
  for (const x of rev) L.push(row(x, 'Reverted to the old value (gate entry)'));
  for (const x of open) L.push(row(x, 'Not gated'));
  L.push('', '## Enemy values: unverified, kept', '', head);
  L.push('| Acolyte (Zariman) armour | none on the wiki module (the wiki Acolytes page gives no armour); Underframe 50 | 50 | Underframe; the census read 200, the floor, so only "200 or less" | No | Kept at 50 (no wiki value to return to); listed as Unverified in WIKI-DIFFS.md |');
  L.push('', '## Enemy values: verified, kept', '', head);
  for (const x of verified) L.push(row(x, 'Kept'));
  L.push('', '## Engine rules', '', '| Item | Old value (wiki / origin/main) | Current value | Source | Verified? | Action |', '| --- | --- | --- | --- | --- | --- |');
  for (const e of ENGINE) L.push(`| ${esc(e.item)} | ${esc(e.old)} | ${esc(e.now)} | ${esc(e.source)} | ${e.verified} | ${esc(e.action)} |`);
  L.push('');
  return L.join('\n');
}
/* engine rules that differ from the wiki, for the audit table */
const ENGINE = [
  { item: 'Blast (F43)', old: '10 stacks detonate for 3x the hit', now: 'every proc detonates 1.5 s later for 0.3 x modded base, armour-reduced, no faction', source: 'U45 lab out-blast.jsonl; vectors u45-blast, u45-blast-armor900 (300 after 1813, 144 at 900 armour)', verified: 'Yes', action: 'Kept' },
  { item: 'Armour cap (F48)', old: 'A / (A + 300) keeps rising', now: 'reduction stops at 90% (2,700 armour)', source: 'U45 lab out-armor-*.json, 43.5.4 E39 (5400 acts as 2700: 168 -> 17)', verified: 'Yes', action: 'Kept' },
  { item: 'Bind, Marrow, Rend (F11)', old: 'no amount on the wiki', now: 'whole physical type + Tau, neutral to every faction', source: 'U45 lab (Impact 1000 + Rupture + Tau on Grineer = 1406)', verified: 'Yes', action: 'Kept' },
  { item: 'Magnetic shield / Overguard multiplier (F41)', old: '+100%, +25% per stack (wiki: matches)', now: 'x2 + 0.25 per stack, x4 at 9 stacks', source: 'FINDINGS2; FINDINGS3 §3 (21000 ... 42000 from a 10500 hit)', verified: 'Yes', action: 'Kept' },
  { item: 'Magnetic break on health (F41)', old: 'wiki: 3% of max per stack; origin/main: not modelled', now: '8 Electricity instances of max / 150 at every stack count', source: 'FINDINGS2 (low stacks: 134 at 20,000, 1,334 at 200,000); FINDINGS3 §3 at 9 stacks: ticks of (max / 15 + 1) x 0.5 for over 9 s, which max / 150 does not fit', verified: 'No (formula does not fit every measured case)', action: 'Turned off (as on origin/main) behind engage.unverifiedMagneticBreak, default off; the trace says it is unverified' },
  { item: 'DoT "+1" and consolidated ticks (F31, F36, F37)', old: 'ticks per proc, status damage multiplies the whole tick', now: 'Heat / Electricity / Gas one tick for all stacks with one +1; status damage multiplies the seed, not the +1', source: 'FINDINGS2; FINDINGS3 §3 (10,000 n + 5; faction DoT 8,450 n + 7)', verified: 'Yes', action: 'Kept' },
  { item: 'Cold crit bonus (F38)', old: '+0.1 per stack', now: '+0.1 for the first stack, then +0.05', source: 'FINDINGS2 (to 8 stacks), FINDINGS3 §3 (9 stacks 25005, frozen 30005)', verified: 'Yes', action: 'Kept' },
  { item: 'Cold stack cap', old: 'wiki 10 (the 10th freezes)', now: '10 by default (wiki), 9 selectable', source: 'wiki default; the game data says 9', verified: 'n/a: not a clash (follows the wiki)', action: 'Left as is' },
  { item: 'Overguard holds Cold at 4', old: 'wiki 4; origin/main 4', now: '4', source: 'vector u45-cold-og-cap4 (22505)', verified: 'Yes', action: 'Kept' },
  { item: 'Critical multiplier steps', old: 'continuous', now: 'stored in 32 / 4095 steps', source: 'U45 lab out-quant.jsonl', verified: 'Yes', action: 'Kept' },
  { item: 'Shotgun status chance per pellet (E35)', old: 'per shot divided among pellets', now: 'per pellet', source: 'U45 lab out-pellet.jsonl', verified: 'Yes', action: 'Kept' },
  { item: 'Unit curves (F53)', old: 'the curve follows the faction (origin/main: Narmer -> Grineer)', now: 'measured units on their own curves (lab table, census curve fits of 44 units)', source: 'FINDINGS2, FINDINGS3 §1 (error < 0.06%)', verified: 'Yes for measured units', action: 'Kept for measured units; curves inferred for unmeasured Narmer and Archon units reverted (enemy table)' },
  { item: 'Faction names without case (canonFaction)', old: 'origin/main: lower-case Underframe factions fell to the default curve', now: 'infested / orokin / zariman get their own curves', source: 'FINDINGS3 §1 (Charger 35,298, Corrupted Heavy Gunner 167,050 at level 100)', verified: 'Yes', action: 'Kept' },
  { item: 'Eximus health, shield, Overguard', old: 'wiki formulas', now: 'same formulas, checked', source: 'vectors u45-eximus-* (tolerance max(1.5, 0.05%))', verified: 'Yes (matches the wiki)', action: 'Kept' },
  { item: 'Innate Overguard scaling', old: 'origin/main: no Overguard on non-Eximus units', now: 'base (census read at base level) x the Eximus Overguard curve', source: 'base values: census (Kuva Trokarian 117, Thrax 15 / 10, Nox 5, Scaldra Dedicant 22); the curve is assumed, never measured', verified: 'n/a: base values yes (census); the scaling is not measured and no source gives one to clash with', action: 'Kept; the breakdown says "assumed"; listed as an open question' },
  { item: 'Steel Path', old: 'wiki +100 levels, x2.5', now: 'same (labelled provisional)', source: 'FINDINGS3 §2 (x2.5 health exact, shields within 0.4%)', verified: 'Yes (matches the wiki)', action: 'Kept' },
  { item: 'Shield gate (F52)', old: 'wiki: every enemy has a 0.1 s gate', now: 'not modelled (as on origin/main)', source: 'FINDINGS2 (no gate on a Grineer Lancer)', verified: 'Yes', action: 'Unchanged' }
];
function needFor(x) {
  if (x.field === 'armor') return 'an armour reading above the 200 floor (read the unit at a level where its armour scales past 200, or measure its damage reduction) that matches ' + x.now;
  if (x.source === 'census-floor') return 'an armour reading above the floor: read the unit at a level where its armour scales above 200, or measure damage reduction';
  if (x.source === 'census') return x.wikiAgent ? 'a census read of the wiki agent ' + x.wikiAgent : 'a census read of the unit the wiki describes';
  if (x.source === 'heuristic') return 'a curve sample of this unit (levels 1-500) in the OpenWF lab';
  if (x.field === 'baseLevel') return 'a census read of the unit at its base level that matches the stored stats';
  return 'an OpenWF census read of this unit that matches ' + x.now;
}
if (mdPath) fs.writeFileSync(mdPath, renderMd());
