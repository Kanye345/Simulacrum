// Merges measured and game-export enemy stats into site/data/enemies.json.
//
//   node tools/merge_enemies.cjs [--underframe <data.json>] [--census <enemies-census.json>] [--out <file>]
//                                [--lab4 <lab4.json>] [--gate <unverified.json> | --no-gate] [--provenance <file>]
//
// Verification gate (tools/unverified.json): a value that clashes with the wiki goes in only once OpenWF testing matches it.
// Each gate entry names a record (name and faction as the wiki or Underframe has them, before any faction correction) and a
// field (health, shield, armor, baseLevel, faction, healthGroup, shieldGroup, innateOverguard); no source may change that
// field, so it keeps the wiki value. To apply a value once the lab has verified it, delete its entry and run the merge again.
// --provenance writes, per record, which source gave each field (tools/audit_enemies.cjs reads it).
//
// Run it after convert.pl and merge_research.pl (which rebuild enemies.json from the wiki). It is re-runnable:
// every value it changed keeps the wiki value under `wiki`, and every record it added carries `added`, so a
// second run first puts the file back to the wiki state and then merges again.
//
// Order of trust for base health, shield, armour and base level (the first that has a value wins):
//   0. --lab4: research/lab4.json (tools/build_lab4.cjs from u45lab/verify4.json), the OpenWF lab pass 4: each unit spawned
//      alone and read at several levels. It also gives armorBaseLevel (the level a unit's armour scales from, where that is
//      not its base level), innate Overguard, factions and unit curves. A record is applied to the enemy with the same agent
//      (or whose wiki InternalName is that agent); an enemy with neither is matched by name, never to a Circuit of Hell,
//      Steel Path (HardMode), quest, ally or debug agent.
//   1. LAB below: Update 45 lab measurements (u45lab FINDINGS2, XREF-sim, vectors2.json ids u45-level-*).
//   2. --census: u45lab/enemies-census.json, the game's own numbers read in the lab per agent at its base level.
//      A row is used only when no other enemy was alive while it was read (others 0) or when it agrees with
//      Underframe; an armour of 200 or less is the low-level floor of the game's armour read, so it is not used.
//   3. --underframe: Underframe's dummy_presets (game export: base_hp, base_shields, base_armor, base_level).
//   4. The wiki (what convert.pl wrote).
// Fields this adds: agent (game type path), statsFrom (the most trusted source that gave the stats: lab | census |
// underframe; none = wiki only), wiki (the replaced wiki
// values), resist (the game's health resistance keyword, informational: Update 45 damage uses the faction
// column), healthGroup / shieldGroup (the unit's own level curves where they differ from its faction's: the
// curve follows the unit, so Narmer Corpus units scale on the Corpus curves), innateOverguard (Overguard a unit
// has without being Eximus) and added (records that the wiki does not have).
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const option = (flag, fallback) => { const at = args.indexOf(flag); return at >= 0 ? args.splice(at, 2)[1] : fallback; };
const scratch = path.resolve(root, '..', '..', 'Korp', '_scratch', 'damage');
const ufFile = option('--underframe', path.join(scratch, 'underframe', 'raw', 'data.json'));
const censusFile = option('--census', path.join(scratch, 'u45lab', 'enemies-census.json'));
const outFile = option('--out', path.join(root, 'site', 'data', 'enemies.json'));
const noGate = args.includes('--no-gate');
const gateFile = option('--gate', path.join(__dirname, 'unverified.json'));
const provFile = option('--provenance', null);
const lab4File = option('--lab4', path.join(root, 'research', 'lab4.json'));
const inFile = path.join(root, 'site', 'data', 'enemies.json');

const STAT_KEYS = ['health', 'shield', 'armor', 'baseLevel'];
const TOOL_KEYS = ['agent', 'statsFrom', 'wiki', 'resist', 'healthGroup', 'shieldGroup', 'innateOverguard', 'added', 'factionFrom', 'armorBaseLevel'];
const lc = (s) => String(s || '').toLowerCase();

/* Update 45 lab measurements (u45lab/vectors2.json u45-level-*, FINDINGS2 section 1, XREF-sim). */
const LAB = [
  { name: 'Narmer Crewman', faction: 'Narmer', agent: '/Lotus/Types/Enemies/Corpus/Narmer/NarmerRifleSpacemanAgent', health: 90, shield: 120, baseLevel: 1, healthGroup: 'corpus', shieldGroup: 'corpus' },
  { name: 'Narmer Disc MOA', faction: 'Narmer', agent: '/Lotus/Types/Enemies/Corpus/Narmer/NarmerShipMoaDiscAgent', health: 60, shield: 200, baseLevel: 1, healthGroup: 'corpus', shieldGroup: 'corpus' },
  { name: 'Narmer Shield Osprey', faction: 'Narmer', agent: '/Lotus/Types/Enemies/Corpus/Narmer/NarmerShieldDroneAgent', health: 35, shield: 25, baseLevel: 1, healthGroup: 'corpus', shieldGroup: 'corpus' },
  { name: 'Narmer Lancer', faction: 'Narmer', agent: '/Lotus/Types/Enemies/Grineer/Narmer/NarmerRifleLancer', health: 100, armor: 100, baseLevel: 1 },
  { name: 'Narmer Bombard', faction: 'Narmer', agent: '/Lotus/Types/Enemies/Grineer/Narmer/NarmerRocketBombard', health: 300, armor: 500, baseLevel: 4 },
  { name: 'Archon Amar (ArchonAmarAgent)', faction: 'Narmer', agent: '/Lotus/Types/Enemies/NewWar/Archons/ArchonAmarAgent', health: 18000, armor: 350, baseLevel: 1, healthGroup: 'murmur', shieldGroup: 'grineer', type: 'Boss', add: true },
  { name: 'Drowner Soldato', faction: 'Tau Sentient', agent: '/Lotus/Types/Enemies/TauFornax/Sentients/TscSoldato/TscSoldatoAgent', health: 175, shield: 200, armor: 25, baseLevel: 1 },
  { name: 'Dazannah Archer', faction: 'Dazannah', agent: '/Lotus/Types/Enemies/TauHighMoon/HMTauDaxArcher/HMTauDaxArcherAgent', health: 100, armor: 35, baseLevel: 1 },
  { name: 'Commander', faction: 'Grineer', agent: '/Lotus/Types/Enemies/Grineer/GrineerMarineLeader', health: 500, armor: 95, baseLevel: 3 },
  { name: 'Brachiolyst', faction: 'Sentient', agent: '/Lotus/Types/Enemies/Sentients/Brachiolyst/SentientBrachiolystAgent', health: 300, shield: 450, armor: 50, baseLevel: 10 },
  { name: 'Lancer', faction: 'Grineer', agent: '/Lotus/Types/Enemies/Grineer/AIWeek/RifleLancer', health: 100, armor: 100, baseLevel: 1 },
  { name: 'Crewman', faction: 'Corpus', agent: '/Lotus/Types/Enemies/Corpus/Spaceman/AIWeek/RifleSpacemanAgent', health: 90, shield: 120, baseLevel: 1 },
  { name: 'Corrupted Crewman', faction: 'Orokin', agent: '/Lotus/Types/Enemies/Orokin/RifleSpacemanAgent', health: 50, shield: 120, baseLevel: 1 }
];
/* Underframe's faction names that are other spellings of the app's */
const UF_FACTION = { zariman: 'Zariman', infested: 'Infested', orokin: 'Orokin', 'Spectral Thrax': 'Zariman' };
/* census curve tables (build-census.cjs) to the app's curve groups */
const CENSUS_HEALTH = { default: 'murmur', grineer: 'grineer', corpus: 'corpus', infested: 'infested', orokin: 'corrupted', techrot: 'techrot' };
/* grineer, infested and default are one shield table (FINDINGS3 section 1), so a fit to "infested" is the Grineer shield curve */
const CENSUS_SHIELD = { default: 'grineer', grineer: 'grineer', infested: 'grineer', corpus: 'corpus', orokin: 'corrupted', techrot: 'techrot' };
/* census faction names the app knows, for faction corrections (Infestation is the game's name for Infested) */
const CENSUS_FACTION = { Infested: 'Infested', Infestation: 'Infested', Corpus: 'Corpus', Grineer: 'Grineer' };
/* other census spellings, only to compare factions on a name match */
const CENSUS_FACTION_NAME = Object.assign({ Anarch: 'Anarchs', OrokinEmpire: 'Orokin' }, CENSUS_FACTION);
/* Census rows that saw other avatars (others > 0) and disagree with Underframe are normally skipped (a wrong pick is possible).
   These agents are taken anyway because FINDINGS3 confirms the value across several agents: every Thumper is Underframe x1.5,
   both Scavenger Drones read 925 shield, all three Venus Directors 0 shield, both Terra turrets 200 shield, and the faction
   reads of Sikula, the Syzygy (Nokko Colony) units, Rangers, The Raptor and The Hyena Pack. */
const CENSUS_CONFIRMED = /\/Thumper\/Thumper(Med|Large)?Agent$|\/Narmer\/NarmerThumper(Med|Large)Agent$|\/(PNWNarmer)?VacuumDroneAgent$|\/Venus\/Commanders\/VenusCommander\w+Agent$|\/Venus\/VenusAutoTurretAgent(Rocket)?$|\/Water\/Grineer\/WaterMineDrone$|\/NokkoColony\/Agents\/NokkoInf\w+Agent$|\/CrewMan\/JetCorpus\w*NavAgent$|\/Vip\/RaptorPack$|\/Vip\/Hyena\/HyenaPack$/;
/* the app's faction curves (engine.js healthGroup / shieldGroup), to store a unit group only where it differs */
const FACTION_HEALTH = { Grineer: 'grineer', 'Kuva Grineer': 'grineer', Scaldra: 'grineer', Narmer: 'grineer', Corpus: 'corpus', 'Corpus Amalgam': 'corpus', Infested: 'infested', 'Infested Deimos': 'infested', Orokin: 'corrupted', Dazannah: 'corrupted', 'Sump Dazannah': 'corrupted', Techrot: 'techrot' };
const FACTION_SHIELD = { Corpus: 'corpus', 'Corpus Amalgam': 'corpus', Orokin: 'corrupted', Anarchs: 'corrupted', Dazannah: 'corrupted', 'Sump Dazannah': 'corrupted', Techrot: 'techrot' };
const facHealth = (f) => FACTION_HEALTH[f] || 'murmur';
const facShield = (f) => FACTION_SHIELD[f] || 'grineer';
/* Narmer units: the curve follows the unit (lab: Narmer Crewman, MOA and Osprey on Corpus curves, Lancer and Bombard on Grineer curves) */
function unitCurves(e) {
  if (e.faction !== 'Narmer') return null;
  const a = e.agent || '';
  if (/\/Archons\//.test(a) || /^Archon /.test(e.name)) return { healthGroup: 'murmur', shieldGroup: 'grineer' };
  if (/\/Enemies\/Corpus\//.test(a)) return { healthGroup: 'corpus', shieldGroup: 'corpus' };
  if (/\/Enemies\/Grineer\//.test(a)) return null;
  if (!a && /\b(Crewman|MOA|Osprey|Raknoid|Jailer|Coildrive|Corpus Tech)\b/i.test(e.name)) return { healthGroup: 'corpus', shieldGroup: 'corpus' };
  return null;
}

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
let enemies = readJson(inFile);

/* verification gate: name|faction|field -> entry */
const gate = new Map();
if (!noGate && fs.existsSync(gateFile)) for (const g of readJson(gateFile).entries || []) gate.set(lc(g.name) + '|' + lc(g.faction) + '|' + g.field, g);
const gateUsed = new Set();
const faction0 = new Map(); /* the faction a record had before any faction correction */
const gated = (e, k) => {
  const key = lc(e.name) + '|' + lc(faction0.has(e) ? faction0.get(e) : e.faction) + '|' + k;
  if (!gate.has(key)) return false;
  gateUsed.add(key);
  return true;
};
/* provenance: record -> { field: source } (lab | census | census-floor | underframe | heuristic | kept) and the census row used */
const prov = new Map();
const provOf = (e) => { let p = prov.get(e); if (!p) prov.set(e, (p = {})); return p; };
/* back to the wiki state */
enemies = enemies.filter((e) => !e.added);
for (const e of enemies) {
  if (e.wiki) for (const k of Object.keys(e.wiki)) { if (e.wiki[k] == null) delete e[k]; else e[k] = e.wiki[k]; }
  for (const k of TOOL_KEYS) delete e[k];
}
const wikiCount = enemies.length;
for (const e of enemies) faction0.set(e, e.faction);

const uf = fs.existsSync(ufFile) ? readJson(ufFile).dummy_presets : null;
if (!uf) console.warn('no Underframe data at ' + ufFile + ': skipped');
const census = fs.existsSync(censusFile) ? readJson(censusFile) : null;
if (!census) console.warn('no census at ' + censusFile + ': skipped');

const byName = new Map();
for (const e of enemies) { const k = lc(e.name); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(e); }
const find = (name, faction) => {
  const list = byName.get(lc(name)) || [];
  return list.find((e) => lc(e.faction) === lc(faction)) || (list.length === 1 ? list[0] : null);
};
const setStat = (e, k, v, from) => {
  if (v == null || !(v >= 0)) return false;
  if (gated(e, k)) return false;
  provOf(e)[k] = from;
  const cur = e[k] == null ? null : e[k];
  e.statsFrom = from;
  if (cur === v) return false;
  if (!e.added) { e.wiki = e.wiki || {}; if (!(k in e.wiki)) e.wiki[k] = cur; }
  e[k] = v;
  e.statsFrom = from;
  return true;
};
const stats = { ufMatched: 0, ufAdded: 0, ufChanged: 0, censusUsed: 0, censusSkipped: 0, censusOtherAgent: 0, censusFaction: 0, labUsed: 0, labAdded: 0, lab4Used: 0, lab4Changed: 0, lab4NoEnemy: 0, lab4Shared: 0, lab4Conflict: 0 };

/* 3. Underframe */
const ufByAgent = new Map();
if (uf) {
  for (const [name, u] of Object.entries(uf)) {
    if (!(u.base_hp > 0)) continue;
    const faction = UF_FACTION[u.faction] || u.faction;
    const agent = u.source && u.source.agent;
    let e = find(name, faction);
    if (!e) {
      e = { name, faction, baseLevel: u.base_level || 1, health: u.base_hp, file: 'underframe', added: 'underframe', statsFrom: 'underframe' };
      if (u.base_shields > 0) e.shield = u.base_shields;
      if (u.base_armor > 0) e.armor = u.base_armor;
      enemies.push(e);
      faction0.set(e, faction);
      for (const k of STAT_KEYS) if (e[k] != null) provOf(e)[k] = 'underframe';
      const k = lc(name); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(e);
      stats.ufAdded++;
    } else {
      stats.ufMatched++;
      let ch = false;
      ch = setStat(e, 'health', u.base_hp, 'underframe') || ch;
      ch = setStat(e, 'shield', u.base_shields > 0 ? u.base_shields : (e.shield != null ? 0 : null), 'underframe') || ch;
      ch = setStat(e, 'armor', u.base_armor > 0 ? u.base_armor : (e.armor != null ? 0 : null), 'underframe') || ch;
      ch = setStat(e, 'baseLevel', u.base_level || 1, 'underframe') || ch;
      if (ch) stats.ufChanged++;
    }
    if (agent) { e.agent = agent; ufByAgent.set(agent, e); }
    if (u.health_resistance_keyword) e.resist = u.health_resistance_keyword;
    if (u.base_overguard > 0 && !gated(e, 'innateOverguard')) { e.innateOverguard = u.base_overguard; provOf(e).innateOverguard = 'underframe'; }
  }
}

/* 2. census */
const curveOf = (e, health, shield) => {
  const hg = health && CENSUS_HEALTH[health], sg = shield && CENSUS_SHIELD[shield];
  if (hg && !gated(e, 'healthGroup')) { if (hg !== facHealth(e.faction)) e.healthGroup = hg; else delete e.healthGroup; provOf(e).healthGroup = 'census'; }
  if (sg && !gated(e, 'shieldGroup')) { if (sg !== facShield(e.faction)) e.shieldGroup = sg; else delete e.shieldGroup; provOf(e).shieldGroup = 'census'; }
};
if (census) {
  for (const c of Array.isArray(census) ? census : census.enemies || []) {
    /* 50,000,000 is the lab's own invulnerable health (the player and some scripted units), not a base value */
    if (c.err || c.health == null || !(c.health > 0) || c.health >= 1e7) { stats.censusSkipped++; continue; }
    const byAgent = c.agent && ufByAgent.get(c.agent);
    const e = byAgent || find(c.name, UF_FACTION[c.ufFaction] || c.ufFaction || c.faction);
    if (!e) { stats.censusSkipped++; continue; }
    /* a name match to another agent is a different unit with the same name (Circuit of Hell Vor and Gruzzling, the Guilt Battalyst,
       the Steel Path Choralyst and Hunhullus); a game-only row matched by name must also agree on the faction and not be a Steel Path (HardMode) variant */
    if (!byAgent && ((e.agent && c.agent && e.agent !== c.agent) || /HardMode/.test(c.agent || '') || (!c.ufFaction && lc(CENSUS_FACTION_NAME[c.faction] || c.faction) !== lc(e.faction)))) { stats.censusOtherAgent++; continue; }
    const trusted = c.others === 0 || !c.mismatch || CENSUS_CONFIRMED.test(c.agent || '');
    if (!trusted || c.eximus) { stats.censusSkipped++; continue; }
    const atBase = c.measuredAtLevel == null || c.measuredAtLevel <= (c.baseLevel || e.baseLevel || 1);
    if (!atBase) { stats.censusSkipped++; continue; }
    setStat(e, 'health', c.health, 'census');
    setStat(e, 'shield', c.shield > 0 ? c.shield : (e.shield != null ? 0 : null), 'census');
    /* 200 is the read floor, so a read of 200 says only that the base is 200 or less: it lowers a larger value (Tusk Reaver 500) */
    if (c.armor > 200 || (c.armor === 200 && e.armor > 200)) { if (setStat(e, 'armor', c.armor, 'census') && c.armor === 200) provOf(e).armor = 'census-floor'; }
    /* a read below the floor that equals the stored value confirms it; a read of 200 is only a bound */
    else if (c.armor != null && c.armor !== 200 && c.armor === (e.armor || 0) && !gated(e, 'armor')) provOf(e).armor = 'census';
    /* the census reads each unit at its base level, so it confirms the base level its stats were read at */
    if (c.measuredAtLevel != null && c.measuredAtLevel === e.baseLevel && !gated(e, 'baseLevel')) provOf(e).baseLevel = 'census';
    provOf(e).census = { agent: c.agent || null, avatar: c.avatar || null, others: c.others == null ? null : c.others, mismatch: !!c.mismatch, level: c.measuredAtLevel == null ? null : c.measuredAtLevel, health: c.health, shield: c.shield == null ? null : c.shield, armor: c.armor == null ? null : c.armor, overguard: c.overguard == null ? null : c.overguard };
    const newFaction = CENSUS_FACTION[c.faction];
    if (newFaction && newFaction !== e.faction && (c.notes || []).some((x) => /^faction /.test(x)) && !gated(e, 'faction')) {
      /* the curves stay the old faction's unless the census fitted them: the faction sets the damage column, the curve follows the unit */
      const oldH = facHealth(e.faction), oldS = facShield(e.faction);
      if (!e.added) { e.wiki = e.wiki || {}; if (!('faction' in e.wiki)) e.wiki.faction = e.faction; }
      e.faction = newFaction;
      e.factionFrom = 'census';
      provOf(e).faction = 'census';
      if (!e.healthGroup && oldH !== facHealth(newFaction)) { e.healthGroup = oldH; provOf(e).healthGroup = 'kept'; }
      if (!e.shieldGroup && oldS !== facShield(newFaction)) { e.shieldGroup = oldS; provOf(e).shieldGroup = 'kept'; }
      stats.censusFaction++;
    }
    if (c.overguard > 0 && !gated(e, 'innateOverguard')) { e.innateOverguard = c.overguard; provOf(e).innateOverguard = 'census'; }
    if (c.healthType && !e.resist) e.resist = c.healthType;
    if (c.agent && !e.agent) e.agent = c.agent;
    if (c.curve) curveOf(e, c.curve.health && c.curve.health.err < 0.005 ? c.curve.health.table : null, c.curve.shield && c.curve.shield.err < 0.005 ? c.curve.shield.table : null);
    stats.censusUsed++;
  }
}

/* 1. lab */
for (const L of LAB) {
  let e = find(L.name, L.faction);
  if (!e && L.add) {
    e = { name: L.name, faction: L.faction, baseLevel: L.baseLevel, health: L.health, file: 'lab', added: 'lab', type: L.type };
    enemies.push(e);
    faction0.set(e, L.faction);
    stats.labAdded++;
  }
  if (!e) { console.warn('lab record without an enemy: ' + L.name); continue; }
  for (const k of STAT_KEYS) if (L[k] != null) setStat(e, k, L[k], 'lab');
  if (L.shield == null && e.shield > 0 && L.health != null) { /* the lab saw no shield on this unit */ }
  e.statsFrom = 'lab';
  e.agent = L.agent;
  if (L.healthGroup) { e.healthGroup = L.healthGroup; provOf(e).healthGroup = 'lab'; }
  if (L.shieldGroup) { e.shieldGroup = L.shieldGroup; provOf(e).shieldGroup = 'lab'; }
  stats.labUsed++;
}

/* 0. OpenWF lab pass 4 (research/lab4.json) */
/* the engine's armour curve (engine.js smoothMult, ARMOR_CURVE) and the largest gap between it and the reads [level, armour] (the game shows whole armour, cut down) */
const armourMult = (q) => {
  const f32 = Math.fround, t = Math.min(1, Math.max(0, f32(f32(q - 70) / 10)));
  const g1 = f32(f32(0.005) * f32(Math.pow(q, 1.75))), g2 = f32(f32(0.4) * f32(Math.pow(q, 0.75)));
  return f32(f32(f32(f32(f32(g2 - g1) * f32(3 - f32(2 * t))) * f32(t * t)) + g1) + 1);
};
const armourFit = (base, bl, reads) => Math.max(...reads.map(([L, a]) => Math.abs(Math.floor(Math.fround(base * armourMult(Math.max(0, L - bl)))) - a)));
const lab4 = fs.existsSync(lab4File) ? readJson(lab4File) : null;
if (!lab4) console.warn('no lab pass 4 data at ' + lab4File + ': skipped');
else {
  /* the wiki's InternalName per enemy name (Module:Enemies/data), to match records the merge gave no agent */
  const wikiAgent = new Map();
  const rawDir = path.join(root, 'research', 'wiki_raw');
  if (fs.existsSync(rawDir)) for (const f of fs.readdirSync(rawDir).filter((x) => /^Module_Enemies_data.*\.lua$/.test(x)).sort()) {
    const text = fs.readFileSync(path.join(rawDir, f), 'utf8');
    const re = /^\t\["([^"]+)"\] = \{([\s\S]*?)(?=^\t\["|^\}|(?![\s\S]))/gm;
    let m;
    while ((m = re.exec(text))) { const a = /InternalName = "([^"]+)"/.exec(m[2]); if (a && !wikiAgent.has(m[1])) wikiAgent.set(m[1], a[1]); }
  }
  const NOT_BY_NAME = /\/CoH\/|HardMode|TMW|Quest|\/Ally\/|Ally\w*Agent$|\/Debug\//;
  /* the wiki's InternalName is wrong for some units (its Lancer Survivor names the Trooper Survivor agent), so it only links
     a record whose label agrees: the same name, the name without a "(Field Boss)" style suffix, or the bare agent name the lab
     used for a unit it had no display name for (GrineerChampionSniper is Executioner Harkonar) */
  const agentLabel = (a) => (a || '').split('/').pop().replace(/Agent$/, '');
  const sameUnit = (e, u) => { const n = lc(u.unit); return n === lc(e.name) || n === lc(e.name.replace(/\s*\([^)]*\)$/, '')) || n.split(' ')[0] === lc(agentLabel(u.agent)); };
  const matches = (u) => {
    const list = enemies.filter((e) => e.agent === u.agent || (!e.added && wikiAgent.get(e.name) === u.agent && sameUnit(e, u)));
    if (list.length || NOT_BY_NAME.test(u.agent || '')) return list;
    return (byName.get(lc(u.unit)) || []).filter((e) => !e.agent && !wikiAgent.has(e.name));
  };
  /* enemy -> [{ unit record, field values }]; two records that disagree on one enemy apply neither value */
  const plan = new Map();
  for (const u of lab4.units || []) {
    const list = matches(u);
    if (!list.length) { stats.lab4NoEnemy++; continue; }
    for (const e of list) { if (!plan.has(e)) plan.set(e, []); plan.get(e).push({ u, shared: list.length > 1 }); }
  }
  for (const [e, items] of plan) {
    const want = {};
    for (const { u, shared } of items) {
      for (const [k, v] of Object.entries(u.fields)) {
        if (k === 'armorBaseLevel' && u.fields.armor == null) continue;
        const w = want[k] || (want[k] = { v, ids: [], conflict: false, shared: false });
        if (w.v !== v) w.conflict = true;
        w.ids.push(u.id);
        if (shared) w.shared = true;
      }
    }
    const p = provOf(e);
    const ids = new Set();
    for (const [k, w] of Object.entries(want)) {
      if (w.conflict) { stats.lab4Conflict++; console.warn('lab4: ' + e.name + ' ' + k + ' differs between ' + w.ids.join(', ') + ': kept'); continue; }
      /* one agent behind several records (Profit-Taker phases, Hemocyte heads): the read confirms a value, it does not set one */
      if (w.shared && k !== 'armorBaseLevel' && (e[k] == null ? null : e[k]) !== w.v) { stats.lab4Shared++; continue; }
      if (k === 'armorBaseLevel') {
        if (want.armor && (want.armor.conflict || (want.armor.shared && e.armor !== want.armor.v)) || gated(e, 'armor')) continue;
        /* the lab solved the armour base level against a spawn base level of 1; where the enemy's own base level reproduces the reads as well
           (Drowner Brachiolyst: base level 10 gives 255.7 / 347.3 / 431.0 for reads 255 / 347 / 431, level 11 gives 253.8 / 345.6 / 429.4), it stays */
        const reads = items.map(({ u }) => u.fields.armorBaseLevel === w.v && u.reads).find((r) => r && r.length) || [];
        const bl = e.baseLevel || 1;
        if (w.v !== bl && !(reads.length && armourFit(want.armor ? want.armor.v : e.armor, bl, reads) <= armourFit(want.armor ? want.armor.v : e.armor, w.v, reads))) { e.armorBaseLevel = w.v; p.armorBaseLevel = 'lab4'; }
        else delete e.armorBaseLevel;
        continue;
      }
      if (gated(e, k)) continue;
      if (STAT_KEYS.includes(k)) { if (setStat(e, k, w.v, 'lab4')) stats.lab4Changed++; }
      else if (k === 'innateOverguard') { if (e.innateOverguard !== w.v) stats.lab4Changed++; e.innateOverguard = w.v; p.innateOverguard = 'lab4'; }
      else if (k === 'healthGroup' || k === 'shieldGroup') {
        const def = k === 'healthGroup' ? facHealth(e.faction) : facShield(e.faction);
        if (w.v !== def) e[k] = w.v; else delete e[k];
        p[k] = 'lab4';
      } else if (k === 'faction') {
        if (w.v !== e.faction) {
          if (!e.added) { e.wiki = e.wiki || {}; if (!('faction' in e.wiki)) e.wiki.faction = e.faction; }
          e.faction = w.v;
          stats.lab4Changed++;
        }
        e.factionFrom = 'lab4';
        p.faction = 'lab4';
      } else continue;
      for (const id of w.ids) ids.add(id);
    }
    if (ids.size) { p.lab4 = [...ids].sort(); e.statsFrom = 'lab4'; stats.lab4Used++; }
  }
}

/* unit curves for the rest of the Narmer units */
for (const e of enemies) {
  if (e.healthGroup || e.shieldGroup) continue;
  const u = unitCurves(e);
  if (!u) continue;
  if (u.healthGroup !== facHealth(e.faction) && !gated(e, 'healthGroup')) { e.healthGroup = u.healthGroup; provOf(e).healthGroup = 'heuristic'; }
  if (u.shieldGroup !== facShield(e.faction) && !gated(e, 'shieldGroup')) { e.shieldGroup = u.shieldGroup; provOf(e).shieldGroup = 'heuristic'; }
}

/* a value that a later source put back to the wiki's is not a change */
for (const e of enemies) {
  if (!e.wiki) continue;
  for (const k of Object.keys(e.wiki)) if ((e[k] == null ? null : e[k]) === e.wiki[k]) delete e.wiki[k];
  if (!Object.keys(e.wiki).length) delete e.wiki;
}

/* write: keys sorted, names sorted case-insensitively by code point (as merge_research.pl does) */
const sortKeys = (v) => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { if (v[k] !== undefined) o[k] = sortKeys(v[k]); return o; }, {}) : v;
const cmp = (a, b) => { const x = lc(a.name), y = lc(b.name); return x < y ? -1 : x > y ? 1 : 0; };
enemies.sort(cmp);
const seen = new Set();
for (const e of enemies) { const k = e.name + '|' + e.faction; if (seen.has(k)) console.warn('duplicate ' + k); seen.add(k); }
fs.writeFileSync(outFile, JSON.stringify(sortKeys(enemies)));
if (provFile) {
  const rows = enemies.map((e) => ({ name: e.name, faction: e.faction, faction0: faction0.get(e) || e.faction, added: e.added || null, agent: e.agent || null, statsFrom: e.statsFrom || null, wiki: e.wiki || null,
    value: { health: e.health, shield: e.shield, armor: e.armor, baseLevel: e.baseLevel, armorBaseLevel: e.armorBaseLevel || null, faction: e.faction, healthGroup: e.healthGroup || null, shieldGroup: e.shieldGroup || null, innateOverguard: e.innateOverguard || null, overguard: e.overguard == null ? null : e.overguard },
    from: prov.get(e) || {} }));
  fs.writeFileSync(provFile, JSON.stringify(rows, null, 1));
}
const stale = [...gate.keys()].filter((k) => !gateUsed.has(k));
if (gate.size) console.log('gate: ' + gate.size + ' entries, ' + gateUsed.size + ' held a value back' + (stale.length ? '; entries that matched nothing: ' + stale.join(', ') : ''));
console.log(`enemies: ${wikiCount} from the wiki, ${enemies.length} written to ${outFile}`);
console.log(JSON.stringify(stats));
console.log('stats from: ' + JSON.stringify(enemies.reduce((o, e) => { const k = e.statsFrom || 'wiki'; o[k] = (o[k] || 0) + 1; return o; }, {})) + ', unit curves: ' + enemies.filter((e) => e.healthGroup || e.shieldGroup).length);
