'use strict';
// The state of the calculator and everything that changes it, without the DOM.
// Moved from the UI half of the old single page (from line 2136): the names are
// the old ones. Actions change S (or a view's pick) and call update(); they never
// draw. update() lives in app.js.

/* ---------- formatting (pure) ---------- */
function fmtBig(x) {
  if (x == null || !isFinite(x)) return '-';
  const a = Math.abs(x);
  return x.toLocaleString('en-US', { maximumFractionDigits: a >= 1000 ? 0 : a >= 100 ? 1 : 2 });
}
function fmtTime(t) {
  if (t == null || !isFinite(t)) return '-';
  if (t >= 3600) return fmtNum(t / 3600, 1) + ' h';
  if (t >= 120) return fmtNum(t / 60, 1) + ' min';
  return fmtNum(t, 2) + ' s';
}
const clip = (s, n) => { const t = String(s || ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

/* ---------- data, indexes and constants ---------- */
const DATA = { weapons: [], mods: [], enemies: [], buffs: [], incarnon: [], stances: [] };
const IDX = { weapon: new Map(), mod: new Map(), entry: new Map(), enemy: new Map(), former: new Map() };   // former: an old entry id -> the id of the entry that replaced it
const SLOT_ORDER = ['primary', 'secondary', 'melee', 'archgun', 'archmelee', 'companion'];
const SLOT_LABEL = { primary: 'Primary', secondary: 'Secondary', melee: 'Melee', archgun: 'Archgun', archmelee: 'Archmelee', companion: 'Companion' };
const LS_KEY = 'wfcalc.ui';
const isPlainHeavy = (x) => x.kind === 'heavy' && /^Heavy Attack/.test(x.name);
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
const romanOf = (n) => ROMAN[n] || String(n);
const SRC_LABEL = {
  aura: 'Auras', shard: 'Archon shards', set: 'Mod sets', companion: 'Companions', focus: 'Focus', decree: 'Decrees', blessing: 'Blessings and mission buffs',
  other: 'Blessings and mission buffs', mod: 'Warframe and squad mods', squad: 'Warframe and squad mods'
};
/* The buff tabs of the old page; S.tab keeps one of these so that saved states load. */
const TABS = [['abilities', 'Warframe abilities'], ['debuffs', 'Enemy debuffs'], ['arcanes', 'Arcanes'], ['incarnon', 'Incarnon'], ['other', 'Other']];
/* The four views; the old page had the first three. */
const STEPS = [['weapon', 'Weapon'], ['buffs', 'Buffs'], ['enemy', 'Enemy'], ['breakdown', 'Breakdown']];
const COMMON = [['Roar', 'ability-rhino-roar'], ['Eclipse', 'ability-mirage-eclipse'], ['Parasitic Link', 'ability-nidus-parasitic-link'], ['Overdriver', 'ability-vauban-minelayer-overdriver'], ['Haste Mote', 'ability-wisp-reservoirs'], ['Xata’s Whisper', 'ability-xaku-xatas-whisper'], ['Vex Armor', 'ability-chroma-vex-armor-fury'], ['Molecular Prime', 'debuff-nova-molecular-prime'], ['Arcane Avenger', 'arcane-warframe-arcane-avenger'], ['Smeeta Charm', 'companion-smeeta-kavat-charm']];
const ARC_WEAPON_GROUPS = ['Primary', 'Secondary', 'Melee', 'Shotgun', 'Bow'];
/* The status types the enemy panel holds stacks of, in the order of the game's damage types: [type, key in S.enemy.stacks, key in the model]. */
const STACK_TYPES = [
  ['Impact', 'impact', 'impact'], ['Puncture', 'punc', 'puncture'], ['Slash', 'slash', 'slash'], ['Cold', 'cold', 'cold'], ['Electricity', 'electricity', 'electricity'],
  ['Heat', 'heat', 'heat'], ['Toxin', 'toxin', 'toxin'], ['Blast', 'blast', 'blast'], ['Corrosive', 'corr', 'corrosive'], ['Gas', 'gas', 'gas'],
  ['Magnetic', 'mag', 'magnetic'], ['Radiation', 'radiation', 'radiation'], ['Viral', 'viral', 'viral'], ['Void', 'void', 'void'], ['Tau', 'tau', 'tau']
];
const emptyStacks = () => { const o = {}; for (const t of STACK_TYPES) o[t[1]] = 0; return o; };

/* ---------- favorites: the buffs of the Favorites section, in their own storage key (Reset leaves them alone) ---------- */
const FAV_KEY = 'simulacrum.favorites';
const COMMON_LABEL = new Map(COMMON.map(([label, id]) => [id, label]));
/* The short name a common buff has in the Favorites section; found through the current id, so a renamed entry keeps it. */
const commonLabel = (id) => COMMON_LABEL.get(id) || (COMMON.find((c) => resolveId(c[1]) === id) || [])[0] || null;
let favCache = null;
/* An id of an entry as it is now: an old id (formerIds of an entry) gives the id that replaced it; any other id stays as it is. */
const resolveId = (id) => (IDX.entry.has(id) ? id : IDX.former.get(id) || id);
/* The list a first start has: the ten buffs most builds use. */
const defaultFavorites = () => COMMON.map((c) => resolveId(c[1])).filter((id) => IDX.entry.has(id));
/* The ids of a stored text: those that still exist; the default list when the text is broken or not a list. */
function parseFavorites(raw) {
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return defaultFavorites();
    const out = [];
    for (const stored of list) {
      const id = typeof stored === 'string' ? resolveId(stored) : '';
      if (IDX.entry.has(id) && out.indexOf(id) < 0) out.push(id);
    }
    return out;
  } catch (e) { return defaultFavorites(); }
}
function favoriteIds() {
  if (!favCache) {
    let raw = null;
    try { raw = localStorage.getItem(FAV_KEY); } catch (e) { raw = null; }
    favCache = raw == null ? defaultFavorites() : parseFavorites(raw);
  }
  return favCache;
}
const isFavorite = (id) => favoriteIds().indexOf(id) >= 0;
/* The list with an id added at the end, or taken out when it is in. */
const toggledFavorites = (list, id) => (list.indexOf(id) >= 0 ? list.filter((x) => x !== id) : list.concat([id]));
function toggleFavorite(id) {
  id = resolveId(id);
  if (!IDX.entry.has(id)) return;
  favCache = toggledFavorites(favoriteIds(), id);
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favCache)); } catch (e) { /* storage unavailable */ }
  redraw();
}

/* The selected slot of the mod screen; selExplicit is true when the user picked it, false when a placement did. */
let selSlot = null, selExplicit = false;
/* The last refusal of a mod action ("already equipped", "conflicts with ..."), shown by the Weapon view. */
let modMsg = '';
let S = null, last = null, lastModel = null, booted = false;
/* The error of the last calculation, or ''. */
let calcError = '';
let ALL_ENTRIES = [];
const FAM = new Map();          // Incarnon family -> Set of weapon names it fits
const INC_FAMS = new Map();     // Incarnon family -> { name, evos: Map(evolution -> entries) }
const TAB_GROUPS = { abilities: [], debuffs: [], arcanes: [], other: [] };
let infoCache = { key: null, info: null };

function newSlot(m) {
  return { mod: m || '', st: { c: {}, s: {} }, riven: [{ stat: 'cc', val: 0 }, { stat: 'cd', val: 0 }, { stat: 'base', val: 0 }, { stat: 'sc', val: 0 }], rivenLayout: '3|1' };
}
function newSt(entry) {
  return { on: false, c: {}, s: {}, ch: {}, aug: {}, ov: null, f: 1, who: entry && (entry.target === 'ally' || entry.name === 'Parasitic Link') ? 'ally' : 'me', as: null, ps: false, pn: entry && entry.powerStack ? entry.powerStack.default : null, rl: 1, mine: false, cda: 0 };
}
function getSt(entry) {
  let st = S.sel[entry.id];
  if (!st || typeof st !== 'object') { st = newSt(entry); S.sel[entry.id] = st; }
  if (!st.c) st.c = {};
  if (!st.s) st.s = {};
  if (!st.ch) st.ch = {};
  if (!st.aug) st.aug = {};
  return st;
}
function validColumn(c) { c = canonFaction(c); return COLUMNS.includes(c) ? c : null; }
function enemyFromData(e) {
  return {
    key: e.name + '|' + e.faction, name: e.name, faction: e.faction, baseLevel: e.baseLevel || 1, health: e.health || 0, shield: e.shield || 0,
    armor: e.armor || 0, head: e.head != null ? e.head : defaultHeadMult(e.faction), headCrits: defaultHeadCrits(e.faction), eximusHealth: e.eximusHealth != null ? e.eximusHealth : null,
    eximusShield: e.eximusShield != null ? e.eximusShield : null, overguard: e.overguard != null ? e.overguard : null,
    procResists: e.procResists || [], column: validColumn(e.factionDamageOverride) || validColumn(e.faction) || 'Tenno', custom: false,
    healthGroup: e.healthGroup || null, shieldGroup: e.shieldGroup || null, innateOverguard: e.innateOverguard || 0, resist: e.resist || '', statsFrom: e.statsFrom || 'wiki'
  };
}
/* `ui` is new: harmless choices of the views (an open section, a sort order) that are remembered between launches. */
function defaultState() {
  const en = IDX.enemy.get('Heavy Gunner|Grineer') || DATA.enemies.find((e) => e.faction === 'Grineer' && /Heavy/.test(e.name)) || DATA.enemies[0];
  return {
    v: 2, weapon: 'primary|Braton Prime', attack: 0, melee: { stance: '', combo: '' }, prog: { el: 'Heat', pct: 40 },
    slots: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(() => newSlot('')),
    buffs: { strength: 100, cd: false }, sel: {}, tab: 'abilities', step: 'weapon', ui: {},
    custom: [0, 1, 2, 3].map(() => ({ bucket: 'base', val: 0 })),
    cond: { hits: 0, aim: false, quant: true, co: 'additive', uniq: 0, uniqUser: false, finisher: false },
    /* Engagement: distance to the target and from the blast centre (m), target radius (m), spread state ('max' sustained fire, 'avg', 'min' aimed first shot), count reloads, recoil drift on/off and its typed value in degrees (null = the weapon class default),
       sniper combo multiplier of Sniper Rifle hits ('1', '1.5' the start of a string of hits, '2' after about 5 hits in a row) */
    eng: { dist: 0, blast: 0, size: 0.5, spread: 'max', reloads: true, recoil: true, drift: null, pellets: 'centre', sniper: '1.5', coldCap: '10' },
    enemy: Object.assign(enemyFromData(en), {
      level: 100, sp: false, exi: false, ogIntact: false, dmode: 'auto', stacks: emptyStacks(),
      stripPct: 0, stripFlat: 0, cp: 0, hit: 'body', weak: 0
    })
  };
}
/* Only harmless UI choices (the view, the buff tab and the views' own choices) are remembered between launches; the build itself always starts empty, as before. */
function saveState() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ step: S.step, tab: S.tab, ui: S.ui })); } catch (e) { /* storage unavailable */ }
}
function loadState() {
  const s = defaultState();
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (saved && STEPS.some((t) => t[0] === saved.step)) s.step = saved.step;
    if (saved && TABS.some((t) => t[0] === saved.tab)) s.tab = saved.tab;
    if (saved && saved.ui && typeof saved.ui === 'object' && !Array.isArray(saved.ui)) s.ui = saved.ui;
  } catch (e) { /* ignore */ }
  return s;
}
/* Reset: empty every slot, buff, perk and custom row; debuffs back to Auto; keep weapon, attack, enemy and level. */
function resetState(cur) {
  const s = defaultState();
  s.weapon = cur.weapon; s.attack = cur.attack; s.melee = cur.melee ? Object.assign({}, cur.melee) : s.melee; s.step = cur.step; s.tab = cur.tab; s.ui = cur.ui || {};
  s.enemy = Object.assign({}, cur.enemy, { dmode: 'auto', stacks: emptyStacks() });
  if (cur.eng) s.eng = Object.assign({}, cur.eng);
  return s;
}
/* The old example build, kept only as a test fixture. */
function exampleFixture() {
  const s = defaultState();
  ['Serration', 'Split Chamber', 'Point Strike', 'Vital Sense', 'Infected Clip', 'Cryo Rounds', 'Hammer Shot', 'Primed Bane of Grineer'].forEach((n, i) => { s.slots[i] = newSlot(n); });
  return s;
}

/* ---------- reading the state ---------- */
const curWeapon = () => IDX.weapon.get(S.weapon) || IDX.weapon.get('primary|Braton Prime') || DATA.weapons[0];
function curInfo() {
  const w = curWeapon();
  const key = w.slot + '|' + w.name;
  if (infoCache.key !== key) infoCache = { key, info: weaponInfo(w) };
  return infoCache.info;
}
const curAttacks = () => attackModels(curWeapon());
function curAttack() { const a = curAttacks(); S.attack = clamp(S.attack | 0, 0, a.length - 1); return a[S.attack]; }
/* The stance choice of the melee weapon ({ stance, combo }; stance '' = None): the defaults when missing (an old state) or when it does not fit the weapon. Written back like S.attack. */
function curStance() {
  S.melee = normalizeStanceChoice(curWeapon(), S.melee, DATA.stances);
  return S.melee;
}
/* 'yes' | 'grey' | 'hide' for a buff entry against the selected weapon (Incarnon entries also need their weapon family) */
function entryState(entry) {
  if (entry.source === 'incarnon') {
    const set = FAM.get(entry.group);
    if (!set || !set.has(curWeapon().name)) return 'hide';
  }
  return entryFit(entry, curInfo().tokens);
}
function activeEntries() {
  const out = [];
  for (const id of Object.keys(S.sel)) {
    const st = S.sel[id];
    if (!st || !st.on) continue;
    const en = IDX.entry.get(id);
    if (en) out.push(en);
  }
  return out;
}
const isOn = (entry) => !!(S.sel[entry.id] && S.sel[entry.id].on);
function visibleEntries(list) { return list.filter((en) => entryState(en) !== 'hide'); }
function selectedCount(entries) { return entries.filter(isOn).length; }
/* The Incarnon families that fit the selected weapon. */
function weaponIncarnons() {
  const w = curWeapon();
  return Array.from(INC_FAMS.values()).filter((fam) => FAM.get(fam.name) && FAM.get(fam.name).has(w.name));
}

/* Items of the weapon and enemy pickers: { value, label, group, meta }. */
function weaponItems(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const out = [];
  for (const w of DATA.weapons) {
    const hay = (w.name + ' ' + (w.class || '') + ' ' + w.slot).toLowerCase();
    if (terms.every((t) => hay.includes(t))) out.push({ value: w.slot + '|' + w.name, label: w.name, group: SLOT_LABEL[w.slot] || w.slot, meta: (w.class || '') + (w.isLich ? ', progenitor' : '') });
  }
  return out;
}
function enemyItems(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const out = [{ value: '__custom', label: 'Custom enemy', group: 'Custom', meta: 'Edit the base stats under Advanced' }];
  for (const e of DATA.enemies) {
    const hay = (e.name + ' ' + e.faction + ' ' + (e.type || '')).toLowerCase();
    if (terms.every((t) => hay.includes(t))) out.push({ value: e.name + '|' + e.faction, label: e.name, group: e.faction, meta: 'L' + e.baseLevel + (e.health != null ? ', ' + fmtNum(e.health, 0) + ' HP' : '') + (e.armor ? ', ' + fmtNum(e.armor, 0) + ' armor' : '') });
  }
  return out;
}

/* ---------- weapon ---------- */
function pickWeapon(key) {
  S.weapon = key; S.attack = 0; S.melee = null; selSlot = null; selExplicit = false;
  pruneSlots(); update();
}
function pruneSlots() {
  const w = curWeapon(), info = weaponInfo(w);
  S.slots.forEach((s, i) => {
    const m = IDX.mod.get(s.mod);
    if (s.mod && s.mod !== '__riven' && (!m || !modFits(m, w, info))) { s.mod = ''; s.st = { c: {}, s: {} }; }
    if (s.mod && !slotAccepts(i, s.mod === '__riven' ? null : m)) { s.mod = ''; s.st = { c: {}, s: {} }; }
  });
}
function pickAttack(i) { S.attack = Number(i) || 0; update(); }
/* The Stance select: a stance name, or '' for None; the combo goes back to the stance's best one. */
function pickStance(name) {
  S.melee = normalizeStanceChoice(curWeapon(), { stance: String(name || ''), combo: null }, DATA.stances);
  update();
}
function pickCombo(key) {
  S.melee = normalizeStanceChoice(curWeapon(), { stance: curStance().stance, combo: String(key || '') }, DATA.stances);
  update();
}
/* The heavy attack switch of melee weapons: picks the plain heavy attack, or goes back to the first attack. */
function setHeavy(on) {
  const a = curAttacks();
  if (on) { const h = a.findIndex(isPlainHeavy); if (h >= 0) S.attack = h; }
  else if (a[S.attack] && isPlainHeavy(a[S.attack])) S.attack = 0;
  update();
}

/* ---------- mod screen ---------- */
function modConflict(m, ignore) {
  const used = new Set(S.slots.map((s, k) => (k !== ignore ? s.mod : '')).filter((x) => x && x !== '__riven'));
  if ((m.incompatible || []).some((n) => used.has(n))) return (m.incompatible || []).find((n) => used.has(n));
  for (const n of used) { const o = IDX.mod.get(n); if (o && (o.incompatible || []).indexOf(m.name) >= 0) return n; }
  return null;
}
const slotLabel = (i) => (i === 8 ? 'Exilus' : 'Slot ' + (i + 1));
function rankOf(s, m) {
  const mx = m && m.maxRank > 0 ? m.maxRank : 0;
  return s.st && s.st.rank != null ? clamp(Number(s.st.rank) || 0, 0, mx) : mx;
}
function setMsg(t) { modMsg = t || ''; }
/* Clicking the rank a mod already has toggles rank 1 to 0 and 0 back to full, as before. */
function setRank(i, k) {
  const s = S.slots[i], m = IDX.mod.get(s.mod);
  if (!m || !(m.maxRank > 0)) return;
  const cur = rankOf(s, m);
  let nr = k;
  if (k === 1 && cur === 1) nr = 0;
  else if (k === 1 && cur === 0) nr = m.maxRank;
  if (!s.st) s.st = { c: {}, s: {} };
  s.st.rank = nr >= m.maxRank ? null : nr;
  update();
}
function removeSlot(i) {
  S.slots[i] = Object.assign(newSlot(''), { riven: S.slots[i].riven, rivenLayout: rivenLayoutOf(S.slots[i]), rivenSpare: S.slots[i].rivenSpare });
  setMsg('');
  update();
}
/* A right-click on a slot: a mod or riven in it is removed as the Remove button does; an empty slot stays as it is. True when something was removed. */
function unequipSlot(i) {
  if (!S.slots[i] || !S.slots[i].mod) return false;
  removeSlot(i);
  return true;
}
/* Swap two slots; refused when the Exilus slot would get a non-Exilus mod. Element order follows slot order. */
function slotItemOk(i, slot) { return !slot.mod || slotAccepts(i, slot.mod === '__riven' ? null : IDX.mod.get(slot.mod)); }
function swapSlots(i, j) {
  if (i === j || !S.slots[i] || !S.slots[j]) return false;
  if (!slotItemOk(i, S.slots[j]) || !slotItemOk(j, S.slots[i])) { setMsg('The Exilus slot only accepts Exilus mods.'); return false; }
  const t = S.slots[i]; S.slots[i] = S.slots[j]; S.slots[j] = t;
  return true;
}
/* Dropping one slot on another: swap them and select the target. */
function moveSlot(from, to) {
  if (swapSlots(to, from)) { selSlot = to; selExplicit = false; setMsg(''); }
  update();
}
function placeMod(name, i) {
  const riven = name === '__riven';
  const m = riven ? null : IDX.mod.get(name);
  if (!riven && !m) return false;
  if (!slotAccepts(i, m)) { setMsg('The Exilus slot only accepts Exilus mods.'); update(); return false; }
  const prev = S.slots[i];
  if (prev.mod === name) return false;
  if (S.slots.some((s, k) => k !== i && s.mod === name)) { setMsg(riven ? 'A riven is already equipped.' : name + ' is already equipped.'); update(); return false; }
  if (m) { const c = modConflict(m, i); if (c) { setMsg(name + ' conflicts with ' + c + '.'); update(); return false; } }
  S.slots[i] = Object.assign(newSlot(name), { riven: prev.riven, rivenLayout: rivenLayoutOf(prev), rivenSpare: prev.rivenSpare });
  selSlot = i; selExplicit = false; setMsg('');
  update();
  return true;
}
function addMod(name) {
  const riven = name === '__riven';
  const m = riven ? null : IDX.mod.get(name);
  let target = -1;
  if (selExplicit && selSlot != null && slotAccepts(selSlot, m)) target = selSlot;
  if (target < 0) for (let i = 0; i < 9; i++) if (!S.slots[i].mod && slotAccepts(i, m)) { target = i; break; }
  if (target < 0 && selSlot != null && slotAccepts(selSlot, m)) target = selSlot;
  if (target < 0) { setMsg('No free slot for this mod. Select a slot to replace, or remove a mod.'); update(); return; }
  placeMod(name, target);
}
/* Selecting a slot changes no number, so it only redraws. */
function selectSlot(i) {
  selSlot = i; selExplicit = true;
  redraw();
}
/* The value a field of a mod's or buff's state takes, as the old inputs gave it: an empty
   number field means 'not set' (null), except the range 'rl', where it is 0. 'f' runs from 0 to 1. */
function stValue(path, value) {
  const key = path.split('.')[0];
  const empty = value === '' || value == null;
  if (key === 'rl') return empty ? 0 : Number(value);
  if (key === 's' || key === 'ov' || key === 'as' || key === 'pn') return empty ? null : Number(value);
  if (key === 'cda') return empty ? 0 : Math.max(0, Math.floor(Number(value)) || 0);
  if (key === 'mine' || key === 'aug') return !!value;
  if (key === 'f') return Number(value);
  return value;
}
/* A setting of the mod in slot i (its conditions, stacks, choices), at a path inside its state, e.g. "c.On Kill" or "s.stacks". */
function setSlotField(i, path, value) {
  const s = S.slots[i];
  if (!s) return;
  if (!s.st) s.st = { c: {}, s: {} };
  setIn(s.st, path, stValue(path, value));
  update();
}
/* One stat of the riven in slot i: field is "stat" or "val". */
function setRiven(i, k, field, value) {
  const r = S.slots[i] && S.slots[i].riven[k];
  if (!r) return;
  r[field] = field === 'val' ? Number(value) || 0 : value;
  update();
}
/* The layout ("buffs|curses") of the riven in slot i. Positive rows keep their order and the negative row stays the
   negative one; new rows get a stat no other row has, at 0; rows a smaller layout drops are kept aside and come back. */
function setRivenLayout(i, layout) {
  const s = S.slots[i];
  if (!s || !isRivenLayout(layout)) return;
  const was = rivenLayoutCounts(rivenLayoutOf(s)), now = rivenLayoutCounts(layout);
  const spare = s.rivenSpare || { pos: [], neg: [] };
  const allPos = s.riven.slice(0, was.buffs).concat(spare.pos), allNeg = s.riven.slice(was.buffs, was.buffs + was.curses).concat(spare.neg);
  const pos = allPos.slice(0, now.buffs), neg = allNeg.slice(0, now.curses);
  const used = new Set(pos.concat(neg).map((r) => r.stat));
  const fresh = () => {
    const stat = ['cc', 'cd', 'base', 'sc', 'statusDamage', 'statusDuration'].find((x) => !used.has(x)) || 'cc';
    used.add(stat);
    return { stat, val: 0 };
  };
  while (pos.length < now.buffs) pos.push(fresh());
  while (neg.length < now.curses) neg.push(fresh());
  s.rivenSpare = { pos: allPos.slice(now.buffs), neg: allNeg.slice(now.curses) };
  s.riven = pos.concat(neg);
  s.rivenLayout = layout;
  update();
}

/* weapon arcane slot: same selection state as the Buffs view */
function weaponArcanes() {
  return DATA.buffs.filter((en) => en.source === 'arcane' && ARC_WEAPON_GROUPS.indexOf(en.group) >= 0 && entryState(en) === 'yes');
}
function pickArcane(en) {
  for (const x of weaponArcanes()) getSt(x).on = false;
  if (en) setOn(en, getSt(en), true);
  update();
}

/* A right-click on the arcane plate clears the chosen arcane, as "None" does. True when one was chosen. */
function clearArcane() {
  if (!weaponArcanes().some(isOn)) return false;
  pickArcane(null);
  return true;
}

/* ---------- buffs ---------- */
/* Ticking an entry whose effects are all conditional (an On Kill arcane) switches its condition on once; mixed entries keep their conditional parts off until ticked. */
function setOn(entry, st, on) {
  const was = st.on;
  st.on = on;
  if (on) {
    if (!was && isAura(entry)) st.mine = entry.id !== 'aura-aura-melee-guidance' && !otherAuraMine(entry);
    const an = analyze(entry);
    if (!st.c) st.c = {};
    /* only the base effects decide: the conditions of an augment start off */
    const base = an.fx.filter((fx) => !fx.aug);
    const allCond = base.length > 0 && base.every((fx) => fx.cond);
    for (const c of an.conds) if (!(c.text in st.c)) st.c[c.text] = c.aug ? false : allCond;
  }
}
/* Switches a buff entry on or off. An Incarnon perk from evolution II up switches the other perks of its tier off. */
function toggleEntry(id, on) {
  const entry = IDX.entry.get(id);
  if (!entry) return;
  const st = getSt(entry);
  setOn(entry, st, on == null ? !st.on : !!on);
  if (st.on && entry.source === 'incarnon' && entry.evolution > 1) {
    const fam = INC_FAMS.get(entry.group);
    for (const x of fam ? (fam.evos.get(entry.evolution) || []) : []) if (x !== entry) getSt(x).on = false;
  }
  update();
}
/* The one perk of an Incarnon tier; null leaves the tier empty. */
function pickPerk(group, evolution, id) {
  const fam = INC_FAMS.get(group);
  const entries = fam ? (fam.evos.get(Number(evolution)) || []) : [];
  for (const x of entries) setOn(x, getSt(x), x.id === id);
  update();
}
/* Is another selected real aura marked as mine? (only one aura of the squad is the player's own) */
function otherAuraMine(entry) {
  return activeEntries().some((x) => x !== entry && isAura(x) && getSt(x).mine);
}
/* Marks an aura row as mine (or not). Marking one clears the flag on every other aura row. Melee Guidance is never mine. No redraw. */
function applyAuraMine(entry, on) {
  const st = getSt(entry);
  st.mine = !!on && entry.id !== 'aura-aura-melee-guidance';
  if (!st.mine) return;
  for (const id of Object.keys(S.sel)) {
    const x = IDX.entry.get(id);
    if (x && x !== entry && isAura(x) && S.sel[id]) S.sel[id].mine = false;
  }
}
/* A setting of a buff entry at a path inside its state: "c.<condition>", "s.<stack key>", "ch.<choice key>", "aug.<augment key>" (true or false), "ov", "f", "who", "as", "ps", "pn", "rl", "rank". */
function setEntryField(id, path, value) {
  const entry = IDX.entry.get(id);
  if (!entry) return;
  if (path === 'mine') { applyAuraMine(entry, !!value); update(); return; }
  setIn(getSt(entry), path, path === 'rank' ? entryRank(entry, value) : stValue(path, value));
  update();
}
/* The rank of an entry with a maxRank (a mod among the buffs): empty or the highest rank is stored as
   null, which rules.js reads as full rank, as setRank does for the slots; else a whole number 0 to maxRank. */
function entryRank(entry, value) {
  if (value === '' || value == null || !(entry.maxRank > 0)) return null;
  const rank = clamp(Math.round(Number(value)) || 0, 0, entry.maxRank);
  return rank >= entry.maxRank ? null : rank;
}
function clearAllBuffs() {
  for (const id of Object.keys(S.sel)) if (S.sel[id]) S.sel[id].on = false;
  update();
}
/* Warning when more arcanes are on than can be equipped; nothing is blocked. '' when all is well. */
function arcaneWarning() {
  const names = { frame: new Set(), weapon: new Set(), modular: new Set() };
  for (const en of activeEntries()) {
    if (en.source !== 'arcane') continue;
    const key = en.name.replace(/\s*\(.*$/, '');
    if (en.group === 'Warframe') names.frame.add(key);
    else if (en.group === 'Kitgun' || en.group === 'Zaw') names.modular.add(key);
    else if (ARC_WEAPON_GROUPS.indexOf(en.group) >= 0) names.weapon.add(key);
  }
  const msg = [];
  if (names.frame.size > 2) msg.push(names.frame.size + ' Warframe arcanes selected (you can equip 2)');
  if (names.weapon.size > 1) msg.push(names.weapon.size + ' weapon arcanes selected (you can equip 1)');
  if (names.modular.size > 1) msg.push(names.modular.size + ' Kitgun or Zaw arcanes selected (you can equip 1)');
  return msg.length ? 'Warning: ' + msg.join('; ') + '. Shown anyway, nothing is blocked.' : '';
}
/* The notes under a buff entry: condition, chance, duration, stacking, attack mode, formula caps. */
function entryNotes(entry, fit) {
  const an = analyze(entry);
  const bits = [];
  if (entry.condition && an.fx.length) bits.push('When: ' + entry.condition);
  const chances = [];
  if (entry.chance != null) chances.push(entry.chance);
  for (const e of entry.effects || []) if (e && e.chance != null && chances.indexOf(e.chance) < 0) chances.push(e.chance);
  if (chances.length) bits.push('Chance ' + chances.map((c) => fmtNum(c * 100) + '%').join(', ') + ' (counted as always active when ticked)');
  const durs = [];
  if (entry.duration != null) durs.push(entry.duration);
  for (const e of entry.effects || []) if (e && e.duration != null && durs.indexOf(e.duration) < 0) durs.push(e.duration);
  if (durs.length) bits.push('Lasts ' + durs.map((d) => fmtNum(d) + ' s').join(', '));
  if (entry.stacking) bits.push('Stacking: ' + entry.stacking);
  const mode = entry.mode;
  if (mode === 'incarnon') bits.push('Incarnon Form attacks only');
  else if (mode === 'normal') bits.push('Normal attacks only');
  const notes = [];
  for (const e of entry.effects || []) {
    if (!e) continue;
    if (e.effectNote && notes.indexOf(e.effectNote) < 0) notes.push(e.effectNote);
    if (e.note && notes.indexOf(e.note) < 0) notes.push(e.note);
    if (e.formula && e.value != null && !/punctureShare|magazineSize/.test(e.formula)) notes.push('Modelled at its stated cap; the wiki formula depends on a stat the calculator does not track (' + e.formula + ').');
  }
  if (an.hasPerStatus) bits.push('Uses "Unique status types on target" from Conditions');
  if (an.hasPunc) bits.push('Uses the enemy Puncture stacks');
  if (notes.length) bits.push(clip(notes.join(' '), 300));
  if (fit !== 'yes') bits.unshift('Does not apply to this weapon');
  return bits;
}
/* Context for the summary lines: the weapon context with the total ability strength of the last calculation. Cached until the next update(). */
let sumCtx = null;
function summaryCtx() {
  if (!sumCtx) {
    sumCtx = buildCtx();
    sumCtx.strength = lastModel ? lastModel.strength.total : (Number(S.buffs.strength) || 0) / 100;
  }
  return sumCtx;
}
function searchEntries(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const out = [];
  for (const en of ALL_ENTRIES) {
    if (!en._hay) en._hay = (en.name + ' ' + en.group + ' ' + en.source + ' ' + descText(en.description) + ' ' + (en.augments || []).map((a) => a.name).join(' ')).toLowerCase();
    if (!terms.every((t) => en._hay.indexOf(t) >= 0)) continue;
    if (entryState(en) === 'hide') continue;
    out.push(en);
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

/* ---------- enemy ---------- */
function pickEnemy(v) {
  const keep = S.enemy;
  let base;
  if (v === '__custom') base = Object.assign(enemyFromData({ name: 'Custom enemy', faction: keep.column === 'Tenno' ? 'Anarchs' : keep.column, health: 1000, shield: 0, armor: 0, baseLevel: 1 }), { key: '__custom', custom: true });
  else base = enemyFromData(IDX.enemy.get(v));
  S.enemy = Object.assign({}, keep, base);
  update();
}

/* ---------- plain fields: one path of S, one value ---------- */
function getPath(p) { return p.split('.').reduce((o, k) => o[k], S); }
function setPath(p, v) { const ks = p.split('.'), l = ks.pop(); ks.reduce((o, k) => o[k], S)[l] = v; }
/* Sets a field of a mod's or buff's state: "ov" or "<group>.<key>". Only the first dot splits,
   because condition texts may contain dots. */
function setIn(st, path, v) {
  const at = path.indexOf('.');
  if (at < 0) { st[path] = v; return; }
  const group = path.slice(0, at);
  if (!st[group] || typeof st[group] !== 'object') st[group] = {};
  st[group][path.slice(at + 1)] = v;
}
/* What a field of the old page did after its value was set (the bind() follow-ups). */
const FIELD_AFTER = {
  'enemy.health': () => { S.enemy.eximusHealth = null; },
  'enemy.shield': () => { S.enemy.eximusShield = null; },
  'enemy.column': (v) => { if (S.enemy.custom) { S.enemy.faction = v === 'Tenno' || v === 'Zariman' ? 'Anarchs' : v; S.enemy.headCrits = defaultHeadCrits(S.enemy.faction); } },
  /* A number typed into "Status types on target" is kept; without one, Manual mode counts the stacks. */
  'cond.uniq': () => { S.cond.uniqUser = true; },
  'enemy.dmode': (v) => { if (v !== 'manual') S.cond.uniqUser = false; },
  /* Distances cannot be negative; the target radius has a floor of 0.05 m. */
  'eng.dist': (v) => { S.eng.dist = Math.max(0, v); },
  'eng.blast': (v) => { S.eng.blast = Math.max(0, v); },
  'eng.size': (v) => { S.eng.size = Math.max(0.05, v); },
  'eng.spread': (v) => { if (v !== 'avg' && v !== 'min') S.eng.spread = 'max'; },
  'eng.drift': (v) => { if (v != null) S.eng.drift = Math.max(0, v); },
  'eng.pellets': (v) => { S.eng.pellets = v === 'even' ? 'even' : 'centre'; },
  'eng.sniper': (v) => { if (v !== '1' && v !== '2') S.eng.sniper = '1.5'; },
  'eng.coldCap': (v) => { if (v !== '9') S.eng.coldCap = '10'; }
};
/* The fields of the old page as paths of S, with the kind of value they take. */
const FIELDS = {
  'prog.el': 'str', 'prog.pct': 'num', 'buffs.strength': 'num', 'buffs.cd': 'bool',
  'cond.hits': 'num', 'cond.aim': 'bool', 'cond.quant': 'bool', 'cond.co': 'str', 'cond.uniq': 'num', 'cond.finisher': 'bool',
  'enemy.level': 'num', 'enemy.sp': 'bool', 'enemy.exi': 'bool', 'enemy.ogIntact': 'bool',
  'enemy.baseLevel': 'num', 'enemy.armor': 'num', 'enemy.head': 'num', 'enemy.health': 'num', 'enemy.shield': 'num', 'enemy.column': 'str',
  'enemy.stacks.impact': 'num', 'enemy.stacks.punc': 'num', 'enemy.stacks.slash': 'num', 'enemy.stacks.cold': 'num', 'enemy.stacks.electricity': 'num',
  'enemy.stacks.heat': 'num', 'enemy.stacks.toxin': 'num', 'enemy.stacks.blast': 'num', 'enemy.stacks.corr': 'num', 'enemy.stacks.gas': 'num',
  'enemy.stacks.mag': 'num', 'enemy.stacks.radiation': 'num', 'enemy.stacks.viral': 'num', 'enemy.stacks.void': 'num', 'enemy.stacks.tau': 'num',
  'enemy.stripPct': 'num', 'enemy.stripFlat': 'num', 'enemy.cp': 'num',
  'enemy.hit': 'str', 'enemy.weak': 'num', 'enemy.headCrits': 'bool', 'enemy.dmode': 'str',
  'eng.dist': 'num', 'eng.blast': 'num', 'eng.size': 'num', 'eng.spread': 'str', 'eng.reloads': 'bool', 'eng.recoil': 'bool', 'eng.drift': 'numopt', 'eng.pellets': 'str', 'eng.sniper': 'str', 'eng.coldCap': 'str'
};
/* Sets one field of FIELDS from what an input gave: '' is 0 for numbers, as before; 'numopt' is a number or empty (null). */
function setField(path, value) {
  const kind = FIELDS[path];
  if (!kind) { console.error('setField: unknown field ' + path); return; }
  const v = kind === 'bool' ? !!value : kind === 'num' ? (value === '' || value == null ? 0 : Number(value)) : kind === 'numopt' ? (value === '' || value == null || !isFinite(Number(value)) ? null : Number(value)) : String(value);
  setPath(path, v);
  if (FIELD_AFTER[path]) FIELD_AFTER[path](v);
  update();
}
/* A custom modifier row: field is "bucket" or "val". */
function setCustom(i, field, value) {
  const r = S.custom[i];
  if (!r) return;
  r[field] = field === 'val' ? Number(value) || 0 : value;
  update();
}

/* ---------- model ---------- */
/* How many mods of each mod set (modSet, e.g. Kinbound) are equipped in the slots: the set level of their effects (setLevel). */
function equippedSets() {
  const counts = {};
  for (const s of S.slots) {
    const m = s.mod && s.mod !== '__riven' ? IDX.mod.get(s.mod) : null;
    if (m && m.modSet) counts[m.modSet] = (counts[m.modSet] || 0) + 1;
  }
  return counts;
}
function buildCtx() {
  const w = curWeapon(), info = curInfo(), atk = curAttack(), e = S.enemy;
  const hits = Number(S.cond.hits) || 0;
  return {
    tokens: info.tokens, weaponName: w.name, strength: 1, allyStrength: 1,
    comboMult: comboMultiplier(hits),   // the player's combo multiplier counts for every slot (Secondary Outburst, Tandem Bond); buildModel adds the initial combo and combo buffs
    uniq: Number(S.cond.uniq) || 0, punctureStacks: Number(e.stacks.punc) || 0,
    head: e.hit === 'head' && atk.shotType !== 'AoE',   // a condition that says headshot or weak point follows Hit location (area damage cannot headshot)
    aim: !!S.cond.aim, heavy: atk.kind === 'heavy', slam: atk.kind === 'slam' || /slam/i.test(atk.name), slide: atk.kind === 'slide' || /slide/i.test(atk.name),
    incarn: /incarnon/i.test(atk.name), isMelee: info.isMelee,
    coactionMe: !!(S.buffs && S.buffs.cd),
    setCounts: equippedSets()
  };
}
/* Everything the calculation takes: weapon mods in slot order first, then selected buffs (abilities, arcanes, Incarnon perks, auras and so on). */
function selections() {
  const list = [];
  S.slots.forEach((s) => {
    if (!s.mod) return;
    if (s.mod === '__riven') { list.push({ riven: s, mod: true }); return; }
    const m = IDX.mod.get(s.mod);
    if (m) list.push({ entry: m, st: s.st, mod: true });
  });
  for (const en of activeEntries()) if (entryState(en) === 'yes') list.push({ entry: en, st: getSt(en) });
  return list;
}
/* Riven traits follow the riven column: companion Glaive and Melee weapons (Deconstructor ...) use the Melee traits (wiki Riven Mods: robotic weapons use their class's values). */
function rivenIsMelee() { return rivenColumn(curWeapon()) === 'Melee'; }
function expandAll(sels, ctx) {
  const effects = [];
  const riven = rivenIsMelee();
  /* fromMod marks the effects of the weapon's own mods (slots, rivens, augments): only those can form Bind, Marrow and Rend (Update 45; see engine.js). */
  for (const x of sels) {
    if (x.riven) { for (const f of rivenEffects(x.riven.riven, riven, ctx)) effects.push(Object.assign({}, f, { fromMod: true })); continue; }
    const fromMod = x.mod === true;
    const fs = expandEntry(x.entry, x.st, ctx);
    if (ctx.ownNext) ctx.ownNext[x.entry.id] = strengthFrom(fs, 0).add;   // what this entry adds to ability strength (buffs scaled by their caster's strength exclude it)
    for (const f of fs) effects.push(fromMod ? Object.assign({}, f, { fromMod: true }) : f);
  }
  return effects;
}
/* S.enemy.stacks under the model's keys (viral, corrosive, ...): one number per status type of STACK_TYPES. */
function modelStacks(stacks) {
  const o = {};
  for (const t of STACK_TYPES) o[t[2]] = Number(stacks[t[1]]) || 0;
  return o;
}
function buildModel() {
  const w = curWeapon(), info = curInfo(), atk = curAttack();
  const sels = selections();
  const ctx = buildCtx();
  const baseStr = (Number(S.buffs.strength) || 0) / 100;
  ctx.ownNext = {};
  let fx = expandAll(sels, ctx);
  ctx.ownStrength = ctx.ownNext;
  /* what the engine adds to the combo (Melee Combo: initial combo, combo buffs) and the Puncture stacks buffs put on the enemy (Piercing Roar) are known only from the effects: the second pass sees them in ctx */
  const fxSum = (stat) => sum(fx.filter((x) => x.stat === stat && typeof x.value === 'number').map((x) => x.value * (x.k == null ? 1 : x.k)));
  ctx.comboMult = comboMultiplier((Number(S.cond.hits) || 0) + fxSum('initialCombo')) + fxSum('combo');
  const minPunc = Math.max(0, ...fx.filter((x) => x.stat === 'enemyMinStacks:Puncture' && typeof x.value === 'number').map((x) => x.value));
  ctx.punctureStacks = Math.max(ctx.punctureStacks, minPunc);
  let str = strengthFrom(fx, baseStr);
  ctx.strength = str.total;
  /* strength-type buffs (Provoke ...) depend on the strength without their own contribution: settle it in a few passes (only when such a buff is on) */
  if (ctx.sbUsed) {
    for (let i = 0; i < 3; i++) {
      ctx.ownNext = {};
      fx = expandAll(sels, ctx);
      ctx.ownStrength = ctx.ownNext;
      str = strengthFrom(fx, baseStr);
      ctx.strength = str.total;
    }
  }
  ctx.ownNext = null;
  const effects = expandAll(sels, ctx).concat(customEffects(S.custom));
  const e = S.enemy;
  return {
    weapon: { name: w.name, slot: w.slot, isMelee: info.isMelee, isBow: info.isBow, magazine: w.magazine || 0, reload: w.reload || 0, ammoCost: w.ammoCost || 0, windUp: w.windUp || 0, trigger: w.trigger || '', class: w.class || '', family: w.family || '', tags: w.tags || [], accuracy: w.accuracy || 0, reloadStyle: w.reloadStyle || '', reloadDelay: w.reloadDelay || 0, reloadDelayEmpty: w.reloadDelayEmpty || 0, reloadRate: w.reloadRate || 0, calcIgnoresFireRate: !!w.calcIgnoresFireRate, calcIgnoresReload: !!w.calcIgnoresReload },
    attack: atk,
    stance: stanceModelFor(w, curStance(), DATA.stances),
    progenitor: w.isLich ? { element: S.prog.el, pct: Number(S.prog.pct) || 0 } : null,
    effects, strength: str,
    engage: { dist: Number(S.eng.dist) || 0, blastDist: Number(S.eng.blast) || 0, size: Number(S.eng.size) || 0.5, spread: S.eng.spread, reloads: !!S.eng.reloads, recoil: !!S.eng.recoil, drift: S.eng.drift, pellets: S.eng.pellets, sniperCombo: Number(S.eng.sniper) || 1, coldCap: S.eng.coldCap === '9' ? 9 : 10 },
    cond: { comboHits: Number(S.cond.hits) || 0, quantize: !!S.cond.quant, coMode: S.cond.co, uniqueStatuses: Number(S.cond.uniq) || 0, hit: e.hit, headCrits: !!e.headCrits, weakExtra: Number(e.weak) || 0, finisher: !!S.cond.finisher },
    enemy: {
      faction: e.faction, baseLevel: Number(e.baseLevel) || 1, health: Number(e.health) || 0, shield: Number(e.shield) || 0, armor: Number(e.armor) || 0,
      eximusHealth: e.eximusHealth, eximusShield: e.eximusShield, overguard: e.overguard, healthGroup: e.custom ? null : e.healthGroup || null, shieldGroup: e.custom ? null : e.shieldGroup || null, innateOverguard: e.custom ? 0 : Number(e.innateOverguard) || 0, resist: e.custom ? '' : e.resist || '', statsFrom: e.custom ? 'custom' : e.statsFrom || 'wiki', head: e.head != null && e.head !== '' && isFinite(Number(e.head)) ? Number(e.head) : defaultHeadMult(e.faction), column: e.column,
      level: Math.max(1, Number(e.level) || 1), steelPath: !!e.sp, eximus: !!e.exi, overguardIntact: !!e.ogIntact, procResists: e.procResists || [],
      stacks: modelStacks(e.stacks),
      /* Auto: the kill simulation builds the stacks up from the weapon's own procs (the stacks above are the steady state); Manual: the typed stacks are there from shot 1 */
      auto: e.dmode !== 'manual',
      stripPct: Number(e.stripPct) || 0, stripFlat: Number(e.stripFlat) || 0, cpCount: Number(e.cp) || 0
    }
  };
}
/* Debuff stacks estimated from the weapon's own status output (same two-pass logic as before). */
function applyEstimate(res) {
  if (!res) return;
  const g = (t) => (res.status.find((s) => s.type === t) || { stacks: 0 }).stacks;
  const st = S.enemy.stacks;
  for (const [type, key] of STACK_TYPES) {
    const cap = (type === 'Cold' ? res.coldCap : (STATUS_MAX[type] || 99)) + (type === 'Corrosive' ? (res.B.corrosionMaxStacks || 0) : type === 'Puncture' ? (res.B.punctureMaxStacks || 0) : 0);
    st[key] = clamp(Math.round(g(type)), 0, cap);
  }
  /* the statuses on the target: the weapon's own types with at least half a stack, plus the types a buff puts there (minimum stacks of 1 or more), each once; Condition Overload counts at most 16 (data maxStacks) */
  const types = new Set(res.status.filter((s) => s.stacks >= 0.5).map((s) => s.type));
  for (const t of Object.keys(res.B.minStacks || {})) if (res.B.minStacks[t] >= 1) types.add(t);
  S.cond.uniq = clamp(types.size, 0, 16);
}
/* Model and result for the current state S; in Auto mode the debuff stacks are estimated first (two passes). No DOM. */
function solve() {
  let model = buildModel(), res = calculate(model);
  if (S.enemy.dmode !== 'manual') {
    for (let pass = 0; pass < 2; pass++) {
      applyEstimate(res);
      model = buildModel(); res = calculate(model);
    }
  } else if (!S.cond.uniqUser) {
    /* Manual: "Status types on target" is the number of types with at least one stack, unless the user typed it. */
    const n = manualStatusTypes(model, res);
    if (n !== (Number(S.cond.uniq) || 0)) { S.cond.uniq = n; model = buildModel(); res = calculate(model); }
  }
  return { model, res };
}
/* The status types with at least 1 stack in the model: the entered stacks, raised to the minimum a buff sets. */
function manualStatusTypes(model, res) {
  let n = 0;
  for (const [type, , key] of STACK_TYPES) {
    const entered = Number(model.enemy.stacks && model.enemy.stacks[key]) || 0;
    const min = res.B.minStacks[type];
    if (Math.max(entered, min != null ? min : 0) >= 1) n++;
  }
  return clamp(n, 0, 16);
}
/* Manual mode: fill the stack fields once from what this weapon would hold on the enemy. */
function estimateDebuffs() {
  if (!last) return;
  S.cond.uniqUser = false;
  applyEstimate(last);
  const r = solve();
  applyEstimate(r.res);
  update();
}
function buildSummary() {
  const r = last, m = lastModel, w = curWeapon();
  const names = S.slots.map((s, i) => (s.mod ? (i === 8 ? 'Exilus: ' : (i + 1) + '. ') + (s.mod === '__riven' ? 'Riven' : s.mod) : null)).filter(Boolean);
  const buffs = activeEntries().map((en) => en.name + choiceText(en, getSt(en), summaryCtx()));
  return [
    'Warframe build: ' + w.name + ' (' + m.attack.name + ')' + (r.stance && r.stance.active ? ', stance ' + r.stance.name + ', combo ' + r.stance.comboName + ' (' + r.stance.key + '): ' + fmtNum(r.stance.hitsPerSec, 2) + ' hits/s, average hit x' + fmtNum(r.stance.avgMult, 3) : ''),
    'Mods in order: ' + (names.join('; ') || 'none'),
    'Buffs: ' + (buffs.join(', ') || 'none'),
    'Enemy: ' + S.enemy.name + ', level ' + r.enemy.level + (S.enemy.sp ? ' (Steel Path)' : '') + (S.enemy.exi ? ', Eximus' : '') + ', ' + m.enemy.column,
    'Crit ' + fmtNum(r.CC * 100, 1) + '% x' + fmtNum(r.CD, 2) + ', status ' + fmtNum(r.SC * 100, 1) + '%, multishot ' + fmtNum(r.ms, 2) + ', rate ' + fmtNum(r.effFR, 2) + '/s',
    'Average per shot ' + fmtBig(r.perShotHp) + ', burst DPS ' + fmtBig(r.burstDPS) + ', sustained DPS ' + fmtBig(r.sustDPS) + ', time to kill ' + fmtTime(r.ttk) + ', shots to kill ' + (r.shotsToKill == null ? '-' : r.shotsToKill)
  ].join('\n');
}

/* ---------- view and reset ---------- */
function showStep(step) {
  if (!STEPS.some((t) => t[0] === step)) return;
  S.step = step;
  saveState();
  redraw();
}
/* The tab of the Buffs view (TABS), remembered like the view. */
function showTab(tab) {
  if (!TABS.some((t) => t[0] === tab)) return;
  S.tab = tab;
  saveState();
  redraw();
}
/* A remembered choice of a view (S.ui[key]); it changes no number. */
function setUi(key, value) {
  S.ui[key] = value;
  saveState();
  redraw();
}
/* Reset as before: keeps weapon, attack, enemy and level; each view clears its own picks (searches, open groups). */
function resetAll() {
  S = resetState(S);
  selSlot = null; selExplicit = false; setMsg('');
  resetViews();
  update();
}

/* ---------- indexes ---------- */
function buildIndexes() {
  for (const w of DATA.weapons) IDX.weapon.set(w.slot + '|' + w.name, w);
  for (const m of DATA.mods) IDX.mod.set(m.name, m);
  for (const e of DATA.enemies) IDX.enemy.set(e.name + '|' + e.faction, e);
  DATA.weapons.sort((a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot) || a.name.localeCompare(b.name));
  ALL_ENTRIES = DATA.buffs.concat(DATA.incarnon);
  for (const en of ALL_ENTRIES) IDX.entry.set(en.id, en);
  for (const en of ALL_ENTRIES) for (const old of en.formerIds || []) if (!IDX.entry.has(old)) IDX.former.set(old, en.id);
  /* Incarnon families: the weapons named in any perk's variants plus the family weapon itself */
  for (const en of DATA.incarnon) {
    if (!FAM.has(en.group)) FAM.set(en.group, new Set(en.weapons || [en.group]));
    if (en.variants) for (const k of Object.keys(en.variants)) FAM.get(en.group).add(k);
    if (!INC_FAMS.has(en.group)) INC_FAMS.set(en.group, { name: en.group, evos: new Map() });
    const fam = INC_FAMS.get(en.group), ev = en.evolution || 1;
    if (!fam.evos.has(ev)) fam.evos.set(ev, []);
    fam.evos.get(ev).push(en);
  }
  for (const fam of INC_FAMS.values()) for (const list of fam.evos.values()) list.sort((a, b) => a.name.localeCompare(b.name));
  /* buff tabs and their groups */
  const tabOf = (en) => (en.source === 'arcane' ? 'arcanes' : (en.target === 'enemy' || en.source === 'debuff') ? 'debuffs' : (en.source === 'ability' || en.source === 'augment' || en.source === 'passive' || en.source === 'invigoration') ? 'abilities' : 'other');
  const maps = { abilities: new Map(), debuffs: new Map(), arcanes: new Map(), other: new Map() };
  for (const en of DATA.buffs) {
    const tab = tabOf(en);
    const key = tab === 'other' ? (SRC_LABEL[en.source] || en.source) + ': ' + en.group : en.group;
    if (!maps[tab].has(key)) maps[tab].set(key, []);
    maps[tab].get(key).push(en);
  }
  for (const tab of Object.keys(maps)) {
    TAB_GROUPS[tab] = Array.from(maps[tab].keys()).sort((a, b) => a.localeCompare(b)).map((k) => {
      const entries = maps[tab].get(k).sort((a, b) => a.name.localeCompare(b.name));
      return { key: k, label: k, entries };
    });
  }
}
