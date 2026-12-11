'use strict';
// Moved unchanged from the calculator's single page (lines 511 to 1203): constants, calculate, fmtNum. No DOM.

/* =====================================================================
   ENGINE: pure functions, no DOM. Formulas follow wiki.warframe.com
   (Damage/Calculation, Critical Hit, Status Effect, Armor, Enemy Level Scaling).
   ===================================================================== */
const PHYS = ['Impact', 'Puncture', 'Slash'];
const PRIMARY = ['Cold', 'Electricity', 'Heat', 'Toxin'];
const COMBINED = {
  Blast: ['Cold', 'Heat'], Radiation: ['Electricity', 'Heat'], Gas: ['Heat', 'Toxin'],
  Magnetic: ['Cold', 'Electricity'], Viral: ['Cold', 'Toxin'], Corrosive: ['Electricity', 'Toxin']
};
/* Bind, Marrow and Rend (Update 45, wiki Damage/Bind_Damage, Damage/Marrow_Damage, Damage/Rend_Damage, Module:DamageTypes/data, Update 45 patch notes): the "secondary physical damage types" Impact + Tau, Puncture + Tau
   and Slash + Tau. They are made only by an equipped Impact, Puncture or Slash mod together with a Tau mod; the weapon must have base physical damage ("Weapons such as the Haalvu and Grimoire
   do not have any base physical damage so IPS Mods will not affect them"); beam weapons are excluded from combining into Bind altogether; Bind procs only come with direct damage (area damage causes Tau damage instead), so no
   Bind on area attacks; Bind stacks up to 10, Marrow up to 8, Rend up to 10. Amount (measured on the Update 45 client, FORMULAS F11): the combination takes ALL of that physical type (the weapon's own, scaled by
   its mods) plus the Tau from mods, and is neutral to every faction (Impact 1000 + Rupture + Tau mod on a Grineer: 1406, no x1.5 on the Impact; Slash 1000 + Sawtooth Clip + Tau mod on a Dazannah: 1406, no x1.5 on the Tau).
   Marrow was not measured and is assumed to follow Bind and Rend. Riven Impact, Puncture and Slash bonuses were multiplied by 1.5 in the game: riven values are typed in from the game, so nothing changes here. */
const SECONDARY_PHYS = { Impact: 'Bind', Puncture: 'Marrow', Slash: 'Rend' };
const TYPE_ORDER = ['Impact', 'Puncture', 'Slash', 'Cold', 'Electricity', 'Heat', 'Toxin', 'Blast', 'Corrosive', 'Gas', 'Magnetic', 'Radiation', 'Viral', 'Void', 'Tau', 'Bind', 'Marrow', 'Rend', 'True'];
const COLUMNS = ['Tenno', 'Grineer', 'Kuva Grineer', 'Corpus', 'Corpus Amalgam', 'Infested', 'Infested Deimos', 'Orokin', 'Sentient', 'Narmer', 'The Murmur', 'Zariman', 'Scaldra', 'Techrot', 'Anarchs', 'Fornax Drowners', 'Sump Dazannah'];
// +1 vulnerable (x1.5), -1 resistant (x0.5). Parsed from the wiki's Damage Overview Table.
const TYPE_MOD_TABLE = {
  Impact: { 'Grineer': 1, 'Kuva Grineer': 1, 'Scaldra': 1, 'Anarchs': 1, 'Sump Dazannah': 1 },
  Puncture: { 'Corpus': 1, 'Orokin': 1 },
  Slash: { 'Infested': 1, 'Narmer': 1 },
  Cold: { 'Sentient': 1, 'Techrot': -1, 'Fornax Drowners': 1 },
  Electricity: { 'Corpus Amalgam': 1, 'The Murmur': 1, 'Anarchs': 1, 'Fornax Drowners': 1 },
  Heat: { 'Kuva Grineer': -1, 'Infested': 1 },
  Toxin: { 'Narmer': 1, 'Fornax Drowners': -1 },
  Blast: { 'Corpus Amalgam': -1, 'Infested Deimos': 1 },
  Corrosive: { 'Grineer': 1, 'Kuva Grineer': 1, 'Sentient': -1, 'Scaldra': 1 },
  Gas: { 'Infested Deimos': 1, 'Scaldra': -1, 'Techrot': 1 },
  Magnetic: { 'Corpus': 1, 'Corpus Amalgam': 1, 'Narmer': -1, 'Techrot': 1 },
  Radiation: { 'Orokin': -1, 'Sentient': 1, 'The Murmur': 1, 'Anarchs': -1, 'Sump Dazannah': -1 },
  Viral: { 'Infested Deimos': -1, 'Orokin': 1, 'The Murmur': -1 },
  Void: { 'Zariman': 1 },
  Tau: { 'Sump Dazannah': 1 }
};
/* Update 45 (wiki Damage/Fornax_Drowners, Damage/Sump_Dazannah, Damage/Tau_Damage, Module:DamageTypes/data): Fornax Drowners take increased Cold and Electricity damage and resist Toxin; Sump Dazannah take increased Impact and Tau damage and resist Radiation.
   Tau against Sump Dazannah is confirmed as x1.5 (Damage/Tau_Damage: "x1.5 damage to Sump Dazannah"); the other pages still say "increased damage" / "resist" without numbers, so the app's standard x1.5 / x0.5 is used for the rest.
   Fornax Drowners "lack the adaptation abilities" of Sentients (wiki), which is not modelled. Fornax Drowners are a Sentient sub-faction (mirrors the Sentient health, shield and bane group);
   Sump Dazannah are an Anarchs sub-faction (mirrors the Anarchs health and shield group, no bane group). Bind, Marrow and Rend list no faction modifiers on the wiki, so they are x1 against every column. */
const STATUS_DURATION = { Impact: 6, Puncture: 10, Slash: 6, Cold: 6, Electricity: 6, Heat: 6, Toxin: 6, Blast: 1.5, Corrosive: 8, Gas: 6, Magnetic: 6, Radiation: 12, Viral: 6, Void: 3, Tau: 8,
  Bind: 6, Marrow: 6, Rend: 6 };   // Bind, Marrow, Rend: placeholder 6 s (the default), the duration is not stated on the wiki
/* Stack caps (wiki Status Effect and damage type pages): Impact and Puncture 5 (the U45 Puncture handler: MaxStacks=5, Duration=10); Cold, Corrosive, Viral, Magnetic,
   Radiation, Gas and Tau 10; Blast holds 10 stacks, which only count as a status on the enemy: every Blast proc detonates on its own (see the DoT step); Rend 10, Marrow 8 (Update 45).
   Slash, Toxin, Electricity and Heat damage instances stack without limit; Void does not stack. */
const STATUS_MAX = { Impact: 5, Puncture: 5, Cold: 10, Corrosive: 10, Viral: 10, Magnetic: 10, Radiation: 10, Gas: 10, Blast: 10, Tau: 10,
  Bind: 10, Marrow: 8, Rend: 10 };   // Update 45: Bind stacks up to 10 (patch notes), Marrow "50% at 8 stacks from one enemy", Rend "10 stacks max"
/* DoT types whose damage instances are capped: Gas, "up to 10 instances ... any instances after the 10th will replace the oldest" (wiki Gas Damage). */
const DOT_INSTANCE_CAP = { Gas: 10 };
/* Other names for the Update 45 columns (Update 45 data and some wiki pages say "Tau Sentient" and "Dazannah"). */
const FACTION_ALIAS = { 'Tau Sentient': 'Fornax Drowners', 'Tau Sentients': 'Fornax Drowners', 'Dazannah': 'Sump Dazannah' };
/* Faction names compared without case: the game export (Underframe) spells some in lower case (infested, orokin, zariman), which would
   otherwise miss their curves and fall to the default (Murmur) curve (U45 lab census, FINDINGS3: Charger, Corrupted Heavy Gunner). */
const FACTION_BY_LC = (() => {
  const m = {};
  for (const f of COLUMNS) m[f.toLowerCase()] = f;
  for (const k of Object.keys(FACTION_ALIAS)) m[k.toLowerCase()] = FACTION_ALIAS[k];
  return m;
})();
const canonFaction = (f) => FACTION_ALIAS[f] || (typeof f === 'string' && FACTION_BY_LC[f.toLowerCase()]) || f;
const BANE_GROUP = { 'Grineer': 'Grineer', 'Kuva Grineer': 'Grineer', 'Corpus': 'Corpus', 'Corpus Amalgam': 'Corpus', 'Infested': 'Infested', 'Infested Deimos': 'Infested', 'Orokin': 'Orokin', 'Sentient': 'Sentient', 'Fornax Drowners': 'Sentient', 'The Murmur': 'The Murmur', 'Scaldra': 'Scaldra', 'Techrot': 'Techrot' };

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const isNum = (x) => typeof x === 'number' && isFinite(x);
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const f32 = Math.fround;
const pw = (x, p) => Math.pow(Math.max(0, x), p);

function quantize(x) { return Math.sign(x) * Math.floor(Math.abs(x) * 32 + 0.5) / 32; }
/* Critical Hit (wiki, rev 2026-09-02): the base critical damage multiplier is stored in 12 bits: Code = floor(clamp(x, 0, 32) x 4095 / 32 + 0.5), value = Code x 32 / 4095. Applied to the weapon base plus additive base critical damage, not to mods. */
function quantCD(x) { return Math.floor(clamp(x, 0, 32) * 4095 / 32 + 0.5) * 32 / 4095; }
function comboOf(a, b) {
  for (const k of Object.keys(COMBINED)) { const c = COMBINED[k]; if (c.includes(a) && c.includes(b) && a !== b) return k; }
  return null;
}

/* Elements combine in slot order; a repeated element only adds to the element (or combo) it already belongs to.
   entries: ordered [{type, amount}] (mods first, innate and progenitor last). */
function combineElements(entries) {
  const slots = [];
  for (const e of entries) {
    if (!(e.amount > 0) && !(e.amount < 0)) continue;
    if (PRIMARY.includes(e.type)) {
      const own = slots.find((s) => s.parts.includes(e.type));
      if (own) { own.amount += e.amount; continue; }
      const lone = slots.find((s) => s.parts.length === 1 && PRIMARY.includes(s.type));
      if (lone) {
        const c = comboOf(lone.type, e.type);
        const twin = slots.find((s) => s !== lone && s.type === c);
        if (twin) { twin.amount += lone.amount + e.amount; twin.parts = [lone.type, e.type]; slots.splice(slots.indexOf(lone), 1); continue; }
        lone.parts = [lone.type, e.type]; lone.type = c; lone.amount += e.amount;
        continue;
      }
      slots.push({ type: e.type, parts: [e.type], amount: e.amount });
    } else {
      const same = slots.find((s) => s.type === e.type);
      if (same) same.amount += e.amount; else slots.push({ type: e.type, parts: [], amount: e.amount });
    }
  }
  return slots;
}

function comboMultiplier(hits) { return clamp(1 + Math.floor((hits || 0) / 20), 1, 12); }

/* Stance combos (data/stances.json, the wiki's Module:Stances/data).
   The wiki's names of forced procs of a combo hit, mapped to the damage statuses the engine knows:
   "Bleed" and "Slash" = Slash, "Puncture" = Puncture. Every other name (Knockdown, Ragdoll, Stagger, Big Stagger, Knockback, Lifted, Stun, Disarmed, Finisher,
   Detonate, Tesla Chain, Weakened) is crowd control or an effect with no damage status type here: it is listed in the trace and not modelled. */
const STANCE_PROC_TYPE = { Bleed: 'Slash', Slash: 'Slash', Puncture: 'Puncture' };
/* What the engine needs from one combo: hits (sum of count), direct damage multiplier (sum of dmg x count of the hits that are not Slam: the wiki's own "Total damage multiplier"),
   the average hit multiplier direct / hits, the damage-weighted physical combo factors typeF[t] = sum(dmg x count x typeMult[t]) / sum(dmg x count) (only where not 1),
   and the forced procs per hit of each damage status type. */
function comboNumbers(combo) {
  const hits = (combo && combo.hits) || [];
  let count = 0, direct = 0;
  const num = { Impact: 0, Puncture: 0, Slash: 0 }, procs = {}, ignored = [];
  for (const h of hits) {
    const c = h.count > 0 ? h.count : 1, d = Number(h.dmg) || 0;
    count += c;
    if (h.type !== 'Slam') {
      direct += d * c;
      for (const t of PHYS) num[t] += d * c * (h.typeMult && h.typeMult[t] > 0 ? h.typeMult[t] : 1);
    }
    for (const p of h.procs || []) {
      const t = STANCE_PROC_TYPE[p];
      if (t) procs[t] = (procs[t] || 0) + c;
      else if (ignored.indexOf(p) < 0) ignored.push(p);
    }
  }
  const typeF = {}, forcedPerHit = {};
  if (direct > 0) for (const t of PHYS) if (Math.abs(num[t] / direct - 1) > 1e-12) typeF[t] = num[t] / direct;
  if (count > 0) for (const t of Object.keys(procs)) forcedPerHit[t] = procs[t] / count;
  return { count, direct, avg: count > 0 ? direct / count : 0, typeF, forcedPerHit, ignored };
}

/* Crit: tier = floor(CC), next tier has probability frac(CC). `up` = chance to upgrade a crit by one tier (Vigilante set). */
function critTable(cc, cd, hs, headCrits, up) {
  const c = Math.max(0, cc), tier = Math.floor(c), frac = c - tier;
  const mk = (t, p) => ({
    tier: t, prob: p,
    body: 1 + t * (cd - 1),
    head: headCrits ? hs * (1 + t * (2 * cd - 1)) : hs * (1 + t * (cd - 1))
  });
  const base = [];
  if (1 - frac > 1e-12) base.push([tier, 1 - frac]);
  if (frac > 1e-12) base.push([tier + 1, frac]);
  const u = clamp(up || 0, 0, 1);
  const dist = new Map();
  const put = (t, p) => dist.set(t, (dist.get(t) || 0) + p);
  for (const pair of base) {
    const t = pair[0], p = pair[1];
    if (u > 0 && t >= 1) { put(t + 1, p * u); put(t, p * (1 - u)); } else put(t, p);
  }
  return Array.from(dist.keys()).sort((a, b) => a - b).map((t) => mk(t, dist.get(t)));
}
/* Cold: +0.1 crit multiplier for the first stack, +0.05 per further stack, 9 stacks at most (+0.5); the next proc freezes the target (+1.0, it lasts only
   3 seconds, wiki), counted here as stack 10 (U45 lab, FINDINGS4 §5: 20005 ... 25005 at 9 stacks, never 25505, then 30005). */
function coldCritBonus(stacks) { const s = Math.floor(stacks || 0); if (s <= 0) return 0; if (s >= 10) return 1; return 0.1 + 0.05 * (s - 1); }
/* Puncture: +5% critical chance per active stack, flat after the percent mods (measured, FINDINGS E40); 5 stacks plus any extra max stacks (punctureMaxStacks). */
function punctureCCBonus(stacks, extra) { return 0.05 * clamp(Math.floor(stacks || 0), 0, 5 + Math.max(0, Math.floor(extra || 0))); }
function viralBonus(stacks) { const s = clamp(Math.floor(stacks || 0), 0, 10); return s <= 0 ? 0 : 1 + 0.25 * (s - 1); }
/* Corrosive: 26% for the first stack, +6% per stack, 80% at 10 stacks. Extra max stacks (Archon Emerald, Hydroid) lift the cap to 100%. */
function corrosiveStrip(stacks, extra) {
  const ex = Math.max(0, Math.floor(extra || 0));
  const s = clamp(Math.floor(stacks || 0), 0, 10 + ex);
  if (s <= 0) return 0;
  const raw = 0.26 + 0.06 * (s - 1);
  return ex > 0 ? Math.min(1, raw) : Math.min(0.8, raw);
}
/* A stack-dependent bonus at a fractional stack count: linear between the whole counts (0.5 Viral stacks = half of the one-stack bonus). f takes a whole count. */
function lerpStacks(f, stacks) {
  const x = Math.max(0, Number(stacks) || 0), lo = Math.floor(x), fr = x - lo;
  return fr < 1e-12 ? f(lo) : f(lo) * (1 - fr) + f(lo + 1) * fr;
}
/* Heat armor strip (wiki Damage/Heat Damage, Armor Stripping): after the first Heat proc the strip steps 0 / 15.9 / 29.3 / 40.5 / 50% every 0.5 s x (1 + status duration);
   each step multiplies the armor by the fourth root of 0.5. dt = seconds since the first proc. */
function heatRampStrip(dt, statusDuration) {
  if (!(dt >= 0)) return 0;
  const step = 0.5 * (1 + (statusDuration || 0));
  const k = Math.min(4, Math.floor(dt / step + 1e-9));
  return 1 - Math.pow(0.5, k / 4);
}
function armorReduction(net) {
  if (!(net > 0)) return 0;
  return 0.9 * Math.sqrt(Math.min(net, 2700) / 2700);
}
function typeModifier(column, type) { const t = TYPE_MOD_TABLE[type]; const v = t ? t[canonFaction(column)] : 0; return v === 1 ? 1.5 : v === -1 ? 0.5 : 1; }

/* Enemy level scaling (wiki Enemy Level Scaling, rev 2026-12-08): smoothstep between two endpoint curves, every step rounded to binary32 in the wiki's own order:
   t = clamp(f32(f32(q - L) / f32(U - L)), 0, 1); g_i = f32(f32(C_i) x f32(q^E_i)); mult = f32(f32(f32(f32(f32(g2 - g1) x f32(3 - f32(2t))) x f32(t x t)) + g1) + 1).
   A curve is [C, E]; the stat is f32(f32(base) x f32(mult)) (see scaleEnemy). */
function smoothMult(c1, c2, q, L, U) {
  const t = clamp(f32(f32(q - L) / f32(U - L)), 0, 1);
  const g = (c) => f32(f32(c[0]) * f32(pw(q, c[1])));
  const g1 = g(c1), g2 = g(c2);
  return f32(f32(f32(f32(f32(g2 - g1) * f32(3 - f32(2 * t))) * f32(t * t)) + g1) + 1);
}
const HEALTH_CURVES = {
  grineer: [[0.015, 2.12], [10.7332, 0.72]],
  corpus: [[0.015, 2.12], [13.4165, 0.55]],
  infested: [[0.0225, 2.12], [16.0998, 0.72]],
  corrupted: [[0.015, 2.1], [10.7332, 0.685]],
  murmur: [[0.015, 2], [10.7332, 0.5]],
  techrot: [[0.02, 2.12], [15.0998, 0.7]]
};
const SHIELD_CURVES = {
  corpus: [[0.02, 1.76], [2, 0.76]],
  corrupted: [[0.02, 1.75], [2, 0.75]],
  grineer: [[0.02, 1.75], [1.6, 0.75]],
  techrot: [[0.02, 1.76], [3.5, 0.76]]
};
const ARMOR_CURVE = [[0.005, 1.75], [0.4, 0.75]];
/* Health curve groups. Anarchs follow the Murmur health curve (measured, FINDINGS E15); Sump Dazannah follow the Corrupted
   curves and Fornax Drowners (Tau Sentients) the Murmur health and Grineer shield curves (Update 45 lab, FINDINGS2). */
function healthGroup(f) {
  switch (canonFaction(f)) {
    case 'Grineer': case 'Kuva Grineer': case 'Scaldra': case 'Narmer': return 'grineer';
    case 'Corpus': case 'Corpus Amalgam': return 'corpus';
    case 'Infested': case 'Infested Deimos': return 'infested';
    case 'Orokin': case 'Sump Dazannah': return 'corrupted';
    case 'Techrot': return 'techrot';
    default: return 'murmur';   // also Sentient, Fornax Drowners (a Sentient sub-faction) and Anarchs
  }
}
function shieldGroup(f) {
  switch (canonFaction(f)) {
    case 'Corpus': case 'Corpus Amalgam': return 'corpus';
    case 'Orokin': case 'Anarchs': case 'Sump Dazannah': return 'corrupted';
    case 'Techrot': return 'techrot';
    default: return 'grineer';   // also Sentient and Fornax Drowners
  }
}
function eximusGrowth(x) {
  if (x <= 15) return 1;
  if (x <= 25) return 1 + 0.025 * (x - 15);
  if (x <= 35) return 1.25 + 0.125 * (x - 25);
  if (x <= 50) return 2.5 + (2 / 15) * (x - 35);
  if (x <= 100) return 4.5 + 0.03 * (x - 50);
  return 6;
}
function eximusHealthBase(base, x, hasShieldOrArmor) {
  const c = hasShieldOrArmor ? 0.25 : 0.375;
  return Math.max(base * 1.1, c * (base + 900) * eximusGrowth(x));
}
function eximusShieldBase(base, x) { return x <= 15 ? base * 1.1 : Math.max(base * 1.1, base * eximusGrowth(x)); }
function overguardMult(level) {
  const q = Math.max(0, level - 1);
  return smoothMult([0.0015, 4], [260, 0.9], q, 45, 50);
}
/* en: {faction, baseLevel, armorBaseLevel?, health, shield, armor, eximusHealth, eximusShield, overguard, healthGroup?, shieldGroup?}; o: {level, steelPath, eximus}.
   armorBaseLevel: the level armour scales from where it is not the base level (U45 lab, FINDINGS4 §1: Kuva Lich, Marrowtick, Sump Captor; none of them is in the data yet).
   healthGroup / shieldGroup name the unit's own curves where they differ from its faction's: the curve follows the unit, not the faction it fights for
   (U45 lab, FINDINGS2 / XREF-sim: Narmer MOAs, Ospreys and Crewmen scale on the Corpus curves, Narmer Grineer units on the Grineer curves). */
function scaleEnemy(en, o) {
  const level = (o.level || 1) + (o.steelPath ? 100 : 0);
  const q = Math.max(0, level - (en.baseLevel || 1));
  const hGroup = en.healthGroup && HEALTH_CURVES[en.healthGroup] ? en.healthGroup : healthGroup(en.faction);
  const sGroup = en.shieldGroup && SHIELD_CURVES[en.shieldGroup] ? en.shieldGroup : shieldGroup(en.faction);
  const hc = HEALTH_CURVES[hGroup], sc = SHIELD_CURVES[sGroup];
  const qa = Math.max(0, level - (en.armorBaseLevel || en.baseLevel || 1));
  const hm = smoothMult(hc[0], hc[1], q, 70, 80), sm = smoothMult(sc[0], sc[1], q, 70, 80), am = smoothMult(ARMOR_CURVE[0], ARMOR_CURVE[1], qa, 70, 80);
  const baseHealth = o.eximus ? (en.eximusHealth != null ? en.eximusHealth : en.health) : en.health;
  const baseShield = o.eximus ? (en.eximusShield != null ? en.eximusShield : en.shield) : en.shield;
  const hasSA = (en.shield || 0) > 0 || (en.armor || 0) > 0;
  const sp = o.steelPath ? 2.5 : 1;
  const bh = o.eximus ? eximusHealthBase(baseHealth || 0, level, hasSA) : (baseHealth || 0);
  const bs = o.eximus && (baseShield || 0) > 0 ? eximusShieldBase(baseShield, level) : (baseShield || 0);
  const health = f32(f32(bh) * hm) * sp, shield = f32(f32(bs) * sm) * sp;
  const armor = (en.armor || 0) > 0 ? clamp(f32(f32(en.armor) * am), 200, 2700) : 0;
  let ogMult = 0, overguard = 0;
  if (o.eximus) { ogMult = overguardMult(level); overguard = f32(f32(en.overguard != null ? en.overguard : en.eximusOverguard != null ? en.eximusOverguard : 12) * ogMult); }
  /* Overguard a unit has without being Eximus (Thrax, Scaldra Dedicant: base from the game export / lab census) scales on the same Overguard curve from level 1,
     whatever the unit's base level (U45 lab, FINDINGS4 §4: Kuva Trokarian base 2 reads 117 / 4011 / 18845 / 25023 / 36918 at levels 15 / 35 / 55 / 75 / 115) */
  else if (en.innateOverguard > 0) { ogMult = overguardMult(level); overguard = f32(f32(en.innateOverguard) * ogMult); }
  return { level, q, qa, health, shield, armor, overguard, healthMult: hm, shieldMult: sm, armorMult: am, ogMult, baseHealth: bh, baseShield: bs, spMult: sp, healthGroup: hGroup, shieldGroup: sGroup };
}

/* DoT tick for one proc. seedBase is the hit damage before faction; faction is applied inside the seed and again in M.
   Status damage (WEAPON_PROC_DAMAGE) multiplies the seed, not the "+1" (U45 lab, FINDINGS3: +100% on Electricity and Heat gives 10,000 n + 5,
   so one stack ticks 10,005 = (1000 x 2 + 1) x 0.5 x 10, not (1000 + 1) x 0.5 x 10 x 2 = 10,010).
   plusOne is this proc's share of the "+1" of the tick (default 1: one whole "+1" per proc, as Slash and Toxin stacks tick on their own, wiki Damage/Calculation Damage Over Time).
   Heat, Electricity and Gas add all their live stacks into ONE tick whose accumulator starts at 1, so the "+1" is counted once per tick, not once per stack: the caller passes 1 / n. */
function dotTick(o) {
  const f = o.faction || 0, type = o.type;
  const seed = o.seedBase * (1 + f) * (1 + (o.statusDamage || 0));
  const C = type === 'Slash' ? 0.35 : 0.5;
  const M = (type === 'Heat' || type === 'Electricity' || type === 'Toxin' || type === 'Gas') ? 1 + (o.elemBonus || 0) : 1;
  return (seed + (o.plusOne != null ? o.plusOne : 1)) * C * M * (1 + f);
}
/* Weak point damage bonuses (Primary Acuity, Seek, ...) are added to the weak point multiplier at 1.0x on a non-head weak point and at 1.5x when the weak point is the head
   (wiki Enemy Body Parts: "3 + 1.5 * (3.5 + 0.75) = 9.375x"; Primary Acuity: "applied at 1.0x rate on non-headshot weakpoints, and at an increased rate of 1.5x when a weakpoint is also a headshot").
   The app only has a head hit location, so the head multiplier always uses 1.5; a future non-head weak point would pass false. */
/* Enemy Body Parts (wiki): The Murmur and Techrot heads are usually about 1.5x where the data has no value, every other faction 3x; Corpus humanoids and ground units, most of The Murmur and much of Techrot cannot be headcrit. */
function defaultHeadMult(faction) { return faction === 'The Murmur' || faction === 'Techrot' ? 1.5 : 3; }
function defaultHeadCrits(faction) { return !(faction === 'Corpus' || faction === 'Corpus Amalgam' || faction === 'The Murmur' || faction === 'Techrot'); }
function weakPointRate(onHead) { return onHead ? 1.5 : 1; }
/* Cernos Prime's own headshot bonus (+50% on its two shots, extraHeadshot in the data) is the one innate headshot bonus that does NOT join the additive headshot damage group:
   wiki Primary Deadhead, "Cernos Prime's headshot bonus is unique and stacks multiplicatively with Primary Deadhead's headshot bonus". Every other weapon's positive extraHeadshot (Synapse, Kuva Chakkhurr) is additive. */
function isCernosPrime(W) { return /^Cernos Prime$/i.test((W && W.name) || ''); }

/* Aggregate expanded effects ({stat,value,k,label,...}) into stat pools. Values are already scaled (strength, stacks...) by expandEntry. */
const SUM_STATS = [
  'base', 'flatBase', 'baseCC', 'cc', 'ccAbs', 'ccAbsHeadshot', 'ccCombo', 'ccWeakPoint', 'slideCC', 'baseCD', 'cd', 'cdAbs', 'critTierUp',
  'baseSC', 'sc', 'scAbs', 'scCombo', 'statusVuln', 'statusDuration', 'statusDamage', 'slashOnCrit',
  'ms', 'msBase', 'multishotShotMult', 'multishotShotFlat', 'fr', 'attackSpeed', 'reload', 'mag', 'magFlat', 'chargeRate', 'windUpSpeed', 'ammoEfficiency', 'infiniteAmmo', 'frLock', 'baseNonCrit', 'punchThrough',
  'weakPoint', 'headshotMult', 'combo', 'initialCombo', 'comboDuration', 'comboDurationPct', 'heavyEfficiency', 'heavyDamage', 'slamDamage', 'finisherDamage',
  'vulnAdd', 'armorStrip', 'armorStripFlat', 'corrosionMaxStacks', 'punctureMaxStacks',
  'accuracy', 'projSpeed', 'blastRadius', 'recoil', 'beamRange', 'beamRangePct'
];
/* Stats that are not summed into a pool, and the prefixes of stats that carry a type (used by the data check in selfTest). */
const SPECIAL_STATS = ['info', 'strength', 'strengthMult', 'strengthSelf', 'abilityDamage', 'mult', 'vuln', 'vuln:Finisher', 'cdMult', 'ccBodyshotMult', 'coPerStatus', 'chargeTime', 'faction', 'faction:*', 'ccSet', 'statusDamageMult'];
const STAT_PREFIXES = ['faction:', 'physical:', 'elementAdd:', 'element:', 'extraHit:', 'forcedProc:', 'statusDamage:', 'vuln:', 'vulnAdd:', 'convert:', 'enemyMinStacks:'];
function knownStat(s) { return SUM_STATS.indexOf(s) >= 0 || SPECIAL_STATS.indexOf(s) >= 0 || STAT_PREFIXES.some((p) => s.indexOf(p) === 0); }
function aggregate(effects, model) {
  const B = {
    phys: { Impact: 0, Puncture: 0, Slash: 0 }, physMod: [], elem: [], elemAdd: [], faction: 0, sep: [], cdMult: [], ccBody: [], vuln: [],
    vulnBy: {}, vulnAddBy: {}, statusDamageBy: {}, forced: {}, extraHit: [], derived: [], specials: [], set: {}, contrib: {},
    perStatus: 0, co: 0, cpAura: 0, ignored: [], convert: [], forcedX: [], sdMult: [], vulnFin: [], ccSetV: null, ccSetLabel: '', minStacks: {}
  };
  for (const s of SUM_STATS) B[s] = 0;
  const col = canonFaction((model.enemy && model.enemy.column) || 'Tenno');
  const group = BANE_GROUP[col] || null;
  /* faction:<X> matches the enemy's column or its Bane group; one effect counts once even when it names both */
  const facSeen = new Set();
  const heavy = !!(model.attack && model.attack.kind === 'heavy');
  const bow = !!(model.weapon && model.weapon.isBow);
  const note = (pool, label, v) => { (B.contrib[pool] || (B.contrib[pool] = [])).push({ label: label || 'effect', v }); };
  for (const e of effects) {
    const k = e.k == null ? 1 : e.k;
    if (!k || typeof e.value !== 'number' || !isFinite(e.value)) continue;
    let v = e.value * k;
    if (e.bowX2 && bow) v *= 2;
    if (e.heavyX2 && heavy) v *= 2;
    const s = e.stat, lab = e.label;
    if (s === 'info' || s === 'strength' || s === 'strengthMult' || s === 'strengthSelf') continue;
    if (s === 'abilityDamage') { if (B.ignored.indexOf('ability damage') < 0) B.ignored.push('ability damage'); continue; }
    if (e.derivedFrom) { B.derived.push({ stat: s, ratio: v, from: e.derivedFrom, cap: e.cap, label: lab }); continue; }
    if (e.special) { B.specials.push({ kind: e.special, stat: s, v, cap: e.cap, label: lab }); continue; }
    if (e.set) { B.set[s] = v; note('set ' + s, lab, v); continue; }
    if (s === 'mult') { B.sep.push({ x: 1 + v, label: lab || 'separate' }); }
    else if (s === 'vuln') { B.vuln.push({ x: 1 + v, label: lab || 'vulnerability' }); }
    else if (s === 'cdMult') { B.cdMult.push({ x: v, label: lab || 'crit damage multiplier' }); }
    else if (s === 'ccBodyshotMult') { B.ccBody.push({ x: v, label: lab || 'bodyshot crit multiplier' }); }
    else if (s === 'ccSet') { if (B.ccSetV == null || v > B.ccSetV) { B.ccSetV = v; B.ccSetLabel = lab || 'effect'; } }
    else if (s === 'statusDamageMult') { B.sdMult.push({ x: 1 + v, label: lab || 'status damage multiplier' }); }
    else if (s === 'vuln:Finisher') { B.vulnFin.push({ x: 1 + v, label: lab || 'Finisher vulnerability' }); }
    else if (s.startsWith('convert:')) { B.convert.push({ type: s.slice(8), v, label: lab || 'effect' }); }
    else if (s.startsWith('enemyMinStacks:')) { const t = s.slice(15); B.minStacks[t] = Math.max(B.minStacks[t] || 0, v); }
    else if (s === 'coPerStatus') { if (e.co) B.co += v; else B.perStatus += v; note('per status type', lab, v); }
    else if (s === 'chargeTime') { B.chargeRate += v; note('chargeRate', lab, v); }
    else if (s === 'faction' || s === 'faction:*') { B.faction += v; note('faction', lab, v); }
    else if (s.startsWith('faction:')) {
      const x = canonFaction(s.slice(8));
      if ((x === col || x === group) && !(lab && facSeen.has(lab))) { if (lab) facSeen.add(lab); B.faction += v; note('faction', lab, v); }
    }
    else if (s.startsWith('physical:')) { const t = s.slice(9); if (t in B.phys) { B.phys[t] += v; note('physical ' + t, lab, v); if (e.fromMod) B.physMod.push({ type: t, v, label: lab }); } }
    else if (s.startsWith('elementAdd:')) { B.elemAdd.push({ type: s.slice(11), v, label: lab, noDot: !!e.noDot }); }
    else if (s.startsWith('element:')) { B.elem.push({ type: s.slice(8), v, label: lab, fromMod: !!e.fromMod }); }
    else if (s.startsWith('extraHit:')) { B.extraHit.push({ type: s.slice(9), v, label: lab, onlyOnTier: e.onlyOnTier }); }
    else if (s.startsWith('forcedProc:')) {
      const t = s.slice(11); B.forced[t] = (B.forced[t] || 0) + v;
      if (e.seedScale != null) B.forcedX.push({ type: t, v, scale: e.seedScale, label: lab || 'effect' });
    }
    else if (s.startsWith('statusDamage:')) { const t = s.slice(13); B.statusDamageBy[t] = (B.statusDamageBy[t] || 0) + v; }
    else if (s.startsWith('vuln:')) { const t = s.slice(5); B.vulnBy[t] = (B.vulnBy[t] || 0) + v; note('vulnerability to ' + t, lab, v); }
    else if (s.startsWith('vulnAdd:')) { const t = s.slice(8); B.vulnAddBy[t] = (B.vulnAddBy[t] || 0) + v; note('additive vulnerability to ' + t, lab, v); }
    else if (SUM_STATS.indexOf(s) >= 0) { B[s] += v; note(s, lab, v); if (s === 'armorStrip' && e.cpAura) B.cpAura += v; }
  }
  return B;
}

/* Pools shown in the formula trace: [label, pool key, isPercent] */
const TRACE_POOLS = [
  ['Base damage', 'base', true], ['Flat base damage', 'flatBase', false], ['Per status type damage', 'per status type', true],
  ['Faction damage', 'faction', true], ['Physical Impact', 'physical Impact', true], ['Physical Puncture', 'physical Puncture', true], ['Physical Slash', 'physical Slash', true],
  ['Base critical chance', 'baseCC', true], ['Critical chance', 'cc', true], ['Critical chance per combo', 'ccCombo', true], ['Weak point critical chance', 'ccWeakPoint', true],
  ['Flat critical chance', 'ccAbs', true], ['Base critical damage', 'baseCD', false], ['Critical damage', 'cd', true], ['Flat critical damage', 'cdAbs', false],
  ['Critical tier-up chance', 'critTierUp', true], ['Base status chance', 'baseSC', true], ['Status chance', 'sc', true], ['Flat status chance', 'scAbs', true],
  ['Status chance vs target', 'statusVuln', true], ['Status duration', 'statusDuration', true], ['Status damage', 'statusDamage', true],
  ['Multishot', 'ms', true], ['Base multishot (flat)', 'msBase', false], ['Extra-shot damage', 'multishotShotMult', true], ['Extra-shot flat damage', 'multishotShotFlat', false], ['Fire rate', 'fr', true], ['Attack speed', 'attackSpeed', true],
  ['Reload speed', 'reload', true], ['Magazine', 'mag', true], ['Flat magazine', 'magFlat', false], ['Ammo efficiency', 'ammoEfficiency', true], ['Infinite ammo', 'infiniteAmmo', false], ['Fire rate lock', 'frLock', false], ['Damage on non-critical hits', 'baseNonCrit', true], ['Combo duration (percent)', 'comboDurationPct', true],
  ['Weak point multiplier', 'weakPoint', false], ['Headshot damage', 'headshotMult', true], ['Initial combo', 'initialCombo', false], ['Combo multiplier', 'combo', false],
  ['Heavy attack damage', 'heavyDamage', true], ['Slam damage', 'slamDamage', true], ['Finisher damage', 'finisherDamage', true],
  ['Additive vulnerability', 'vulnAdd', true], ['Armor strip', 'armorStrip', true], ['Flat armor strip', 'armorStripFlat', false], ['Extra Corrosive stacks', 'corrosionMaxStacks', false], ['Extra Puncture stacks', 'punctureMaxStacks', false],
  ['Accuracy', 'accuracy', true], ['Projectile speed', 'projSpeed', true], ['Blast radius', 'blastRadius', true], ['Weapon recoil', 'recoil', true], ['Beam range (flat m)', 'beamRange', false], ['Beam range', 'beamRangePct', true]
];

function triggerMode(attack, weapon) {
  const t = String(attack.trigger || weapon.trigger || '').toLowerCase();
  const first = t.split('/')[0].trim();
  if (/^semi/.test(first)) return 'semi';
  if (/spool/.test(first)) return 'spool';
  if (/held/.test(first)) return 'held';
  return 'auto';
}

/* ---------- engagement: damage falloff, spread patterns and hit chance ---------- */
/* Weapon families with a spread pattern of their own (name without the variant words Prime, Prisma, Kuva, Tenet, Wraith, Vandal...):
   line = uniform horizontal spread, inverse = spread tightens while firing, kohm = first four shots tight, wave = no spread, none = no spread, geometric = rockets on a ring. */
const SPREAD_PATTERNS = { 'Veldt': 'line', 'Perigale': 'line', 'Tenora': 'inverse', 'Aksomati': 'inverse', 'Kohm': 'kohm', 'Arca Plasmor': 'wave', 'Flux Rifle': 'none', 'Glaxion': 'none', 'Angstrum': 'geometric' };
/* Boar Prime only (matched by its full name before the variant words are stripped, so the plain Boar stays a cone): the wiki says its spread is sampled off an 8-pointed star. No other shotgun has a stated pattern. */
const STAR_WEAPONS = ['Boar Prime'];
function spreadBaseName(name) {
  return String(name || '').replace(/^(?:(?:Prisma|Kuva|Tenet|Telos|Secura|Carmine|Coda|Vaykor|Rakta|Sancti|Dex|Synoid|Prime)\s+|Mk1-)/, '').replace(/\s+(?:Prime|Wraith|Vandal|Prisma|Umbra)$/, '');
}
/* 'aoe' | 'line' | 'inverse' | 'kohm' | 'wave' | 'none' | 'geometric' | 'star' | 'cone' */
function spreadPattern(W, A) {
  if (A && A.shotType === 'AoE') return 'aoe';
  if (W && STAR_WEAPONS.indexOf(W.name) >= 0) return 'star';
  const base = spreadBaseName(W && W.name);
  if (Object.prototype.hasOwnProperty.call(SPREAD_PATTERNS, base)) return SPREAD_PATTERNS[base];
  const tags = ((W && W.tags) || []).map((x) => String(x).toUpperCase());
  if (tags.indexOf('BEAM') >= 0) return 'none';
  return 'cone';
}
/* A beam attack: a hit-scan attack of a weapon with the 'none' spread pattern (BEAM tag, Flux Rifle, Glaxion). Beam Range mods lengthen only these. */
function isBeamAttack(W, A) {
  if (!W || W.isMelee || !A || !/hit-?scan/i.test(A.shotType || '')) return false;
  return spreadPattern(W, A) === 'none';
}
/* {min, max} in degrees: the attack's MinSpread / MaxSpread, else the weapon's, else the average spread 100 / Accuracy for every state; null = no data. */
function spreadAngles(A, W) {
  const has = (o) => o && o.minSpread != null && o.maxSpread != null;
  if (has(A)) return { min: A.minSpread, max: A.maxSpread };
  if (has(W)) return { min: W.minSpread, max: W.maxSpread };
  const acc = A && A.accuracy > 0 ? A.accuracy : (W && W.accuracy > 0 ? W.accuracy : 0);
  if (acc > 0) { const a = 100 / acc; return { min: a, max: a }; }
  return null;
}
/* Spread angle of a state: 'max' (sustained fire), 'avg', 'min' (aimed first shot); the inverse pattern swaps max and min. */
function spreadTheta(ang, pattern, state) {
  if (!ang) return null;
  let s = state;
  if (pattern === 'inverse') s = s === 'max' ? 'min' : s === 'min' ? 'max' : s;
  return s === 'min' ? ang.min : s === 'avg' ? (ang.min + ang.max) / 2 : ang.max;
}
/* Chance that one projectile lands: theta' = theta x max(0, 1 - accuracy mods); c = d x tan(theta') is the radius of the cone's cross-section at the target;
   cone: the wiki only says the other pellets take "random trajectories within the spread cone", not how they are spread. pellets = 'centre' (default): deviation angle uniform from 0 to theta in a random direction, so pellets bunch toward the centre, p = r / c; 'even': pellets uniform over the cross-section, p = (r / c)^2; star (Boar Prime): pellets lie along 8 spokes, p = r / c whatever the setting; line: p = r / c; geometric: the first rocket is accurate, extra rockets sit on the ring of radius c: p = 1 if c <= r else 0.
   rho > 0 (recoil drift in degrees, passed only when the Recoil setting is on) moves the reticle: it is on the target with chance q = 1 if d x tan(rho) <= r else r / (d x tan(rho)) ('centre') or (r / (d x tan(rho)))^2 ('even').
   cone: the cross-section grows to c = d x tan(theta' + rho); line and geometric multiply by q; beams (none): p = q; wave and AoE: unaffected. A theta' under 1 degree counts as 0 (it still lets the drift act).
   Returns {theta, thetaP, c, p, q, rho}; p is per extra projectile, q is the chance of the pellet that is on the reticle. */
function hitChance(pattern, theta, accuracy, dist, radius, n, rho, pellets) {
  const even = pellets === 'even';
  const out = { theta, thetaP: theta, c: 0, p: 1, q: 1, rho: 0 };
  if (pattern === 'aoe' || pattern === 'wave' || !(dist > 0)) return out;
  const drift = rho > 0 ? rho : 0;
  if (!(drift > 0) && (pattern === 'none' || theta == null)) return out;
  const rad = (x) => x * Math.PI / 180;
  if (drift > 0) {
    out.rho = drift;
    const cr = dist * Math.tan(rad(drift));
    out.q = cr <= radius ? 1 : even ? Math.pow(radius / cr, 2) : radius / cr;
    out.p = out.q;
    if (pattern === 'none') return out;
  }
  if (theta != null) out.thetaP = theta * Math.max(0, 1 - (accuracy || 0));
  const th = out.thetaP != null && out.thetaP >= 1 ? out.thetaP : 0;
  if (!(drift > 0) && th === 0) return out;
  const ring = th > 0 ? dist * Math.tan(rad(th)) : 0;
  if (pattern === 'geometric') { out.c = ring; out.p = (ring <= radius ? 1 : 0) * out.q; return out; }
  if (pattern === 'line') { out.c = ring; out.p = (ring <= radius ? 1 : radius / ring) * out.q; return out; }
  out.c = dist * Math.tan(rad(th + drift));
  out.p = out.c <= radius ? 1 : (even && pattern !== 'star') ? Math.pow(radius / out.c, 2) : radius / out.c;
  return out;
}
/* Shotguns and multi-pellet attacks: one pellet is always on or near the reticle (it lands with chance q, 1 without recoil drift). */
function expectedHits(n, p, oneOnReticle, q) { const qq = q == null ? 1 : q; return oneOnReticle ? Math.min(n, 1) * qq + Math.max(0, n - 1) * p : n * p; }
/* Recoil drift: degrees of uncompensated reticle drift during sustained fire, before recoil mods. The wiki gives per-weapon recoil descriptions (the Recoil page's
   "Weapons with High Recoil" list and the Advantages / Disadvantages of weapon pages), never numbers: the tiers below come from the wiki, the degrees are ASSUMED.
   Weapons the wiki says nothing about use a class default (Rifle, Bow, Speargun and companion guns 0.5; Pistol and other secondaries 1; Shotgun and shotgun sidearms 1.5;
   Sniper Rifle 1.5 (Recoil page: most sniper rifles have heavy recoil); Launcher 1.5; Archgun 1; beams, waves, melee, Exalted weapons and area attacks 0).
   The Recoil drift field of the Enemy view overrides everything. Kitgun grips (Haymaker, Lovetap, Steadyslam, Tremor) are not modelled: no grip data. */
const RECOIL_TIERS = { none: 0, veryLow: 0.25, low: 0.5, moderate: 1, high: 1.5, veryHigh: 2 };
const RECOIL_TIER_NAMES = { none: 'no', veryLow: 'very low', low: 'low', moderate: 'moderate', high: 'high', veryHigh: 'very high' };
const RECOIL_WEAPONS = (() => {
  const t = {};
  const add = (tier, src, names) => names.split(', ').forEach((nm) => { t[nm] = { tier, src }; });
  add('none', 'Advantages: no recoil', 'Miter, Baza, Sybaris, Stradavar');
  add('veryLow', 'Advantages: very low recoil', 'Torid, Azima, Tiberon, Tiberon Prime');
  add('low', 'Advantages: low recoil', 'Mk1-Braton, Braton, Braton Prime, Braton Vandal, Boltor, Boltor Prime, Telos Boltor, Karak, Karak Wraith, Kuva Karak, Aklato, Furis, Mk1-Furis, Vulkar, Hind, Cyanex');
  add('moderate', 'weapon page: moderate recoil', 'Latron Prime, Latron Wraith, Akbolto, Vasto, Stubba, Tenet Diplos, Sporelacer, Akmagnus, Akmagnus Prime, Dual Decurion, Prisma Dual Decurions');
  add('high', 'Recoil page: Weapons with High Recoil / Disadvantages: High recoil', 'Boar, Boar Prime, Exergis, Grakata, Prisma Grakata, Snipetron, Snipetron Vandal, Supra, Supra Vandal, Trumna, Cestra, Dual Cestra, Secura Dual Cestra, Kraken, Kuva Kraken, Lex, Lex Prime, Aklex, Aklex Prime, Marelok, Vaykor Marelok, Pandero, Pandero Prime, Pyrana, Pyrana Prime, Quatz, Sicarus, Sicarus Prime, Zakti, Velocitus, Hek, Kuva Hek, Vaykor Hek, Brakk, Kuva Brakk, Vectis, Vectis Prime, Akarius, Akarius Prime, Zenith, Kulstar, Dual Toxocyst, Tysis, Tetra, Magnus Prime, Rakta Ballistica, EFV-8 Mars');
  add('veryHigh', 'Recoil page: the largest recoil of any pistol / Disadvantages: very high recoil', 'Angstrum, Prisma Angstrum, Seer');
  return t;
})();
/* Incarnon Form attacks that differ from their weapon (matched by the attack name containing "Incarnon"). */
const RECOIL_INCARNON = { 'Latron': ['none', 'Incarnon Form has no recoil'], 'Latron Prime': ['none', 'Incarnon Form has no recoil'], 'Latron Wraith': ['none', 'Incarnon Form has no recoil'],
  'Lato': ['high', 'Incarnon Form: significantly higher recoil'], 'Vasto': ['high', 'Incarnon Form: significantly higher recoil'],
  'Lato Prime': ['high', 'Incarnon Form: significantly higher recoil'], 'Lato Vandal': ['high', 'Incarnon Form: significantly higher recoil'], 'Vasto Prime': ['high', 'Incarnon Form: significantly higher recoil'], 'Felarx': ['high', 'Recoil page list: in Incarnon Form'],
  'Dual Toxocyst': ['low', 'Incarnon Form: significantly less recoil'] };
/* {deg, tier, note}: tier is null for a class default. */
function recoilInfo(W, A) {
  const zero = { deg: 0, tier: null, note: 'no recoil for this attack' };
  if (!W || (A && A.shotType === 'AoE') || W.slot === 'melee' || W.slot === 'archmelee' || W.isMelee) return zero;
  const pat = spreadPattern(W, A);
  if (pat === 'none' || pat === 'wave' || pat === 'aoe') return zero;
  const cls = W.class || '';
  if (cls === 'Exalted Weapon') return zero;
  const mk = (tier, src) => ({ deg: RECOIL_TIERS[tier], tier, note: 'wiki: ' + RECOIL_TIER_NAMES[tier] + ' recoil, ' + src + '; degrees assumed' });
  if (A && /Incarnon/.test(A.name || '') && Object.prototype.hasOwnProperty.call(RECOIL_INCARNON, W.name)) return mk(RECOIL_INCARNON[W.name][0], RECOIL_INCARNON[W.name][1]);
  if (Object.prototype.hasOwnProperty.call(RECOIL_WEAPONS, W.name)) return mk(RECOIL_WEAPONS[W.name].tier, RECOIL_WEAPONS[W.name].src);
  let d = 0;
  if (W.slot === 'companion') d = /^(Claws|Glaive|Melee)/.test(cls) ? 0 : 0.5;
  else if (W.slot === 'archgun') d = 1;
  else if (W.slot === 'secondary') d = /Shotgun/.test(cls) ? 1.5 : 1;
  else if (W.slot === 'primary') d = /Shotgun/.test(cls) ? 1.5 : (cls === 'Sniper Rifle' || cls === 'Launcher') ? 1.5 : 0.5;
  return { deg: d, tier: null, note: 'class default, ASSUMED: the wiki says nothing about this weapon' };
}
function recoilBase(W, A) { return recoilInfo(W, A).deg; }
/* Falloff factor f = 1 - R x clamp((d - start') / (end' - start'), 0, 1) with the ranges stretched by k. fo = {startRange, endRange, reduction}. */
function falloffFactor(fo, dist, k) {
  const out = { f: 1, start: 0, end: 0, R: 0 };
  if (!fo || !(fo.reduction > 0) || fo.endRange == null) return out;
  out.R = fo.reduction; out.start = (fo.startRange || 0) * k; out.end = fo.endRange * k;
  out.f = out.end <= out.start ? (dist < out.start ? 1 : 1 - out.R) : 1 - out.R * clamp((dist - out.start) / (out.end - out.start), 0, 1);
  return out;
}

/* The whole calculation. Returns every number the UI shows, plus a formula trace. */
/* opts (internal, used by the kill simulation and the self-tests):
   lite: true   = the per-shot numbers only (no trace text, no kill), returned as { lite: { vSel, vFirst, dotTypes, CC, CD, netArmor, heatStrip } };
   state        = with lite: the enemy's stack state to evaluate: { stacks: {viral, corrosive, magnetic, cold, puncture} (fractional), uniq, heatStrip };
   noRamp: true = Auto mode without the shot-by-shot build-up (the steady-state kill, for comparison);
   sampleAt     = seconds at which the kill simulation records the stack state (default 0, 1, 2). */
function calculate(model, opts) {
  const W = model.weapon || {}, A = model.attack, C = model.cond || {}, EN = model.enemy;
  const lite = !!(opts && opts.lite);
  const OV = lite && opts.state ? opts.state : null;
  const trace = [];
  const T = lite ? () => {} : (s) => trace.push(s);
  const n = lite ? () => '' : (x, d) => fmtNum(x, d);
  const B = aggregate(model.effects || [], model);
  const isMelee = !!W.isMelee;
  const heavy = A.kind === 'heavy';
  const slam = A.kind === 'slam' || /slam/i.test(A.name || '');
  const slide = A.kind === 'slide' || /slide/i.test(A.name || '');
  const finisher = !!C.finisher;
  /* Area damage cannot headshot (wiki Damage Calculation): an AoE attack is a body hit whatever Hit location says. */
  const isAoE = A.shotType === 'AoE';
  const head = C.hit === 'head' && !isAoE;
  /* Stance combo: only the plain melee attack uses it (heavy, slide, slam and Incarnon Form attacks keep hit x listed attack speed) and only when the combo has a length in the wiki data. model.stance = { stance, key, combo } or { none: true } or missing. */
  const stIn = model.stance || null;
  const stPlain = isMelee && !heavy && !slam && !slide && !/incarnon/i.test(A.name || '');
  const STn = stPlain && stIn && stIn.combo && stIn.combo.duration > 0 ? comboNumbers(stIn.combo) : null;
  const ST = STn && STn.count > 0 && STn.direct > 0 ? STn : null;
  const stAvg = ST ? ST.avg : 1;
  const comboBase = isMelee ? comboMultiplier((C.comboHits || 0) + B.initialCombo) : 1;
  const comboMult = isMelee ? comboBase + B.combo : 1;
  const pct = (x) => (x > 0 ? '+' : '') + n(x * 100) + '%';

  /* pool listing for the trace: every contributing buff with its value */
  const poolLines = [];
  for (const p of TRACE_POOLS) {
    const c = B.contrib[p[1]];
    if (c && c.length) poolLines.push(p[0] + ' = ' + c.map((x) => x.label + ' ' + (p[2] ? pct(x.v) : (x.v > 0 ? '+' : '') + n(x.v))).join(', '));
  }
  for (const k of Object.keys(B.contrib)) if (k.startsWith('vulnerability to ') || k.startsWith('additive vulnerability to ') || k.startsWith('set ')) poolLines.push(k + ' = ' + B.contrib[k].map((x) => x.label + ' ' + n(x.v)).join(', '));
  if (B.elem.length) poolLines.push('Element mods (in slot order) = ' + B.elem.map((x) => (x.label || 'effect') + ' ' + x.type + ' ' + pct(x.v)).join(', '));
  if (B.elemAdd.length) poolLines.push('Added elements (never combine) = ' + B.elemAdd.map((x) => (x.label || 'effect') + ' ' + x.type + ' ' + pct(x.v)).join(', '));
  if (B.sep.length) poolLines.push('Separate multipliers = ' + B.sep.map((x) => x.label + ' x' + n(x.x, 4)).join(', '));
  if (B.vuln.length) poolLines.push('Multiplicative vulnerability = ' + B.vuln.map((x) => x.label + ' x' + n(x.x, 4)).join(', '));
  if (B.cdMult.length) poolLines.push('Critical damage multipliers = ' + B.cdMult.map((x) => x.label + ' x' + n(x.x, 4)).join(', '));
  if (B.convert.length) poolLines.push('Conversions of the weapon’s physical damage = ' + B.convert.map((x) => x.label + ' ' + x.type + ' ' + pct(x.v)).join(', '));
  if (B.sdMult.length) poolLines.push('Status damage multipliers (every DoT tick) = ' + B.sdMult.map((x) => x.label + ' x' + n(x.x, 4)).join(', '));
  if (B.vulnFin.length) poolLines.push('Finisher vulnerability (only while Finisher is on) = ' + B.vulnFin.map((x) => x.label + ' x' + n(x.x, 4)).join(', '));
  if (B.ccSetV != null) poolLines.push('Critical chance set to = ' + B.ccSetLabel + ' ' + n(B.ccSetV * 100) + '%');
  if (Object.keys(B.minStacks).length) poolLines.push('Minimum enemy stacks = ' + Object.keys(B.minStacks).map((k) => k + ' ' + n(B.minStacks[k])).join(', '));
  if (B.extraHit.length) poolLines.push('Extra hits = ' + B.extraHit.map((x) => (x.label || 'effect') + ' ' + x.type + ' ' + pct(x.v)).join(', '));
  if (B.ignored.length) poolLines.push('Not modelled (weapons only): ' + B.ignored.join(', '));
  T('Selected buffs by pool: ' + (poolLines.length ? poolLines.join('; ') : 'none') + '.');

  /* enemy */
  const col = canonFaction(EN.column || 'Tenno');
  const sc = scaleEnemy(EN, EN);
  const stRaw = EN.stacks || {};
  const st = Object.assign({}, stRaw);
  const MIN_STACK_KEY = { Viral: 'viral', Corrosive: 'corrosive', Heat: 'heat', Magnetic: 'magnetic', Cold: 'cold', Puncture: 'puncture', Tau: 'tau' };
  for (const t of Object.keys(B.minStacks)) { const key = MIN_STACK_KEY[t]; if (key) st[key] = Math.max(Number(stRaw[key]) || 0, B.minStacks[t]); }
  if (OV) for (const k of Object.keys(OV.stacks)) st[k] = OV.stacks[k];
  /* Overguard (wiki Overguard, rev 2026-12-02): enemies with Overguard still receive status effects but ignore crowd control and take at most 4 Cold stacks (Cold's critical bonus follows the capped stacks). */
  const ogUp = !!EN.overguardIntact && sc.overguard > 0;
  /* Cold without Overguard: 9 stacks, then frozen (stack 10 here); Overguard holds Cold at 4 (MaxStacksWithOverguard=4, measured U45) */
  const coldCap = ogUp ? 4 : STATUS_MAX.Cold;
  if ((Number(st.cold) || 0) > coldCap) st.cold = coldCap;
  const ogIntact = ogUp;
  /* stack-dependent bonuses are linear between whole stack counts, so a fractional expected stack count works (the same for whole counts) */
  const viral = lerpStacks(viralBonus, st.viral), magnetic = lerpStacks(viralBonus, st.magnetic);
  /* Corrosive Projection (wiki): 18% per copy, at most 4 copies (72%); the aura entry's copies and the Enemy view's field count together toward that limit. */
  const cpField = 0.18 * clamp(EN.cpCount || 0, 0, 4);
  const cpTotal = B.cpAura > 0 || cpField > 0 ? Math.min(0.72, B.cpAura + cpField) : 0;
  const stripAb = clamp(B.armorStrip - B.cpAura + cpTotal + (EN.stripPct || 0) / 100, 0, 1);
  const corr = lerpStacks((k) => corrosiveStrip(k, B.corrosionMaxStacks), st.corrosive);
  const heatStrip = OV && OV.heatStrip != null ? OV.heatStrip : ((st.heat || 0) > 0 ? 0.5 : 0);
  const flatStrip = (EN.stripFlat || 0) + B.armorStripFlat;
  const netArmor = Math.max(0, (sc.armor - flatStrip) * (1 - stripAb) * (1 - corr) * (1 - heatStrip));
  const DR = armorReduction(netArmor), DM = 1 - DR;
  /* Multiplicative sources multiply; the additive group (Petrify, Jade...) adds up, and so do the type-specific additive ones (Magus Accelerant, Magus Destruct, Theorem Contagion) for their own type;
     vuln:<Type> (Vast Untime, Hakchum) multiplies the rest for that type. */
  let vulnMul = 1;
  for (const x of B.vuln) vulnMul *= x.x;
  let finVuln = 1;
  if (finisher) for (const x of B.vulnFin) finVuln *= x.x;
  vulnMul *= finVuln;
  const vulnAll = vulnMul * (1 + B.vulnAdd);
  const vulnOf = (t) => vulnMul * (1 + B.vulnAdd + (B.vulnAddBy[t] || 0)) * (1 + (B.vulnBy[t] || 0));

  /* magazine (needed early: Primary Plated Round scales with it) */
  const mag = W.magazine > 0 ? Math.max(1, Math.round(W.magazine * (1 + B.mag))) + Math.round(B.magFlat) : 0;
  for (const sp of B.specials) {
    if (sp.kind === 'platedRound') {
      const v = 0.15 * Math.sqrt(5 * Math.max(0, mag));
      B.base += v; (B.contrib.base || (B.contrib.base = [])).push({ label: sp.label + ' (full magazine)', v });
    }
  }

  /* 1-2 base damage, flat base, base multiplier */
  const Bt = {};
  for (const t of TYPE_ORDER) if (A.damage && A.damage[t] > 0) Bt[t] = A.damage[t];
  /* conversion (convert:<Type>): move that fraction of each physical type of the base damage to <Type>, in order, never more than all of it */
  const convDone = [];
  for (const cv of B.convert) {
    const frac = clamp(cv.v, 0, 1);
    let moved = 0;
    for (const t of PHYS) {
      if (t === cv.type || !(Bt[t] > 0)) continue;
      const take = Bt[t] * frac;
      Bt[t] -= take; moved += take;
      if (!(Bt[t] > 0)) delete Bt[t];
    }
    if (moved > 0) { Bt[cv.type] = (Bt[cv.type] || 0) + moved; convDone.push(cv.label + ': ' + n(frac * 100) + '% of the physical damage became ' + cv.type + ' (' + n(moved) + ')'); }
  }
  if (B.convert.length) T('Damage conversion (before any bonus is applied): ' + (convDone.length ? convDone.join('; ') : 'nothing left to convert') + '.');
  let progAmt = 0, progEl = null;
  const prog = model.progenitor;
  const rawTotal = sum(Object.values(Bt));
  if (prog && prog.element && prog.pct > 0) { progEl = prog.element; progAmt = rawTotal * prog.pct / 100; }
  const Btot = rawTotal + progAmt;
  const flat = B.flatBase;
  const gFlat = Btot > 0 ? 1 + flat / Btot : 1;
  const Btot2 = Btot * gFlat;
  const uniq = OV && OV.uniq != null ? OV.uniq : Math.max(0, C.uniqueStatuses || 0);
  /* Condition Overload and the Galvanized per-status bonus do not apply to area damage (wiki Damage Calculation: bonuses that only affect direct hits). */
  const galv = isAoE ? 0 : B.perStatus * uniq;
  const coAdd = (C.coMode === 'separate' || isAoE) ? 0 : B.co * uniq;
  const coBonus = galv + coAdd;
  const BaseMult = 1 + B.base;
  const S = Btot2 * BaseMult + Btot * coBonus;
  const Ffac = Btot2 > 0 ? S / Btot2 : BaseMult;
  /* the part of S that comes from the per-status term: separate multipliers do not multiply it (wiki, Parasitic Link: (100 x 1.5) + (100 x 0.8) = 230) */
  const coShare = S > 0 ? clamp(Btot * coBonus / S, 0, 1) : 0;
  if (isAoE && (B.perStatus || B.co) && uniq > 0) T('Area damage: Condition Overload and the per-status bonus do not apply to AoE attacks (wiki), so that term is 0.');
  T(`Base damage B = ${Object.keys(Bt).map((t) => n(Bt[t]) + ' ' + t).join(' + ') || '0'}${progAmt ? ' + ' + n(progAmt) + ' ' + progEl + ' (progenitor)' : ''} = <code>${n(Btot)}</code>${flat ? '; flat base damage +' + n(flat) + ' is added first, so the damage split is kept: B′ = <code>' + n(Btot2) + '</code>' : ''}.`);
  T(`Base multiplier = 1 + base mods ${n(B.base * 100)}% = <code>x${n(BaseMult, 4)}</code>. Total modded base S = B′ x multiplier${coBonus ? ' + B x per-status bonus ' + n(coBonus * 100) + '% (' + n(B.perStatus * 100) + '% Galvanized-style' + (B.co ? ' + ' + n(B.co * 100) + '% Condition Overload' : '') + ' x ' + uniq + ' unique statuses, applied to the original B only)' : ''} = <code>${n(S)}</code>.`);

  /* 3 physical and elemental */
  const raw = [];
  const removedPhys = [];
  /* Bind / Marrow / Rend (Update 45): wiki "can only be acquired by using both an Impact damage mod and a Tau damage mod; it does not combine with a weapon's base damage types".
     Only effects of equipped MODS take part (fromMod: slots, rivens, augments); buff, arcane, ability, innate and progenitor elements and the weapon's own base types never form them.
     In slot order the first mod Tau entry pairs with the first positive mod physical entry; further mods of that same physical type and further Tau mods add into the combination, like a repeated element.
     Other physical mods keep their normal effect, negative physical values (riven negatives) never combine. Amount (measured, Update 45 client): all of that physical type, the weapon's own scaled by its physical mods, plus S x the Tau mod bonuses.
     No combination (the IPS mod and the Tau mod keep their normal effects) when the attack has no base Impact, Puncture or Slash damage (wiki and patch notes: Haalvu, Grimoire), for beam attacks (Bind page: beams are excluded from combining into Bind altogether)
     and for area (AoE) attacks (Bind page: Bind procs are applied with direct damage only, area damage causes Tau damage instead). */
  const physUse = Object.assign({}, B.phys);   // physical bonuses that still scale the weapon's own physical types
  const modTau = B.elem.filter((e) => e.fromMod && e.type === 'Tau' && e.v > 0);
  const modIPS = B.physMod.filter((p) => p.v > 0);
  let sec = null, secBlock = null;
  const basePhys = PHYS.some((t) => A.damage && A.damage[t] > 0);
  const beamAtk = isBeamAttack(W, A);
  if (modTau.length && modIPS.length) {
    if (!basePhys) secBlock = 'the attack has no base Impact, Puncture or Slash damage';
    else if (beamAtk) secBlock = 'beam weapons are excluded from combining into Bind';
    else if (isAoE) secBlock = 'Bind procs come only with direct damage (area damage causes Tau damage instead)';
  }
  if (modTau.length && modIPS.length && !secBlock) {
    const pt = modIPS[0].type, used = modIPS.filter((p) => p.type === pt);
    const physSum = sum(used.map((p) => p.v)), tauSum = sum(modTau.map((e) => e.v));
    sec = { type: SECONDARY_PHYS[pt], phys: pt, physSum, tauSum, physAmt: 0, tauAmt: S * tauSum, amount: S * tauSum, physLabels: used.map((p) => p.label || 'mod'), tauLabels: modTau.map((e) => e.label || 'mod') };
  }
  for (const t of PHYS) {
    if (!(Bt[t] > 0)) continue;
    const physFac = Math.max(0, 1 + physUse[t]);
    if (physFac <= 0) { removedPhys.push(t + ' is removed by ' + n(physUse[t] * 100) + '% (below -100%)'); continue; }
    if (sec && t === sec.phys) { sec.physAmt = Bt[t] * gFlat * Ffac * physFac; continue; }
    raw.push({ type: t, value: Bt[t] * gFlat * Ffac * physFac, base: Bt[t] * gFlat, mods: physUse[t] });
  }
  if (sec) sec.amount = sec.physAmt + sec.tauAmt;
  if (removedPhys.length) T(removedPhys.join('; ') + '.');
  const modEntries = B.elem.filter((e) => !(sec && e.fromMod && e.type === 'Tau' && e.v > 0)).map((e) => ({ type: e.type, amount: S * e.v }));
  const innateEntries = [];
  for (const t of TYPE_ORDER) if (!PHYS.includes(t) && t !== 'True' && Bt[t] > 0) innateEntries.push({ type: t, amount: Bt[t] * gFlat * Ffac });
  if (progEl) innateEntries.push({ type: progEl, amount: progAmt * gFlat * Ffac });
  const slots = combineElements(modEntries.concat(innateEntries));
  for (const s of slots) raw.push({ type: s.type, value: s.amount, parts: s.parts, base: 0, mods: 0 });
  if (sec) raw.push({ type: sec.type, value: sec.amount, parts: [sec.phys, 'Tau'], base: 0, mods: 0, secondary: true });
  if (Bt.True > 0) raw.push({ type: 'True', value: Bt.True * gFlat * Ffac, base: Bt.True, mods: 0 });
  for (const e of B.elemAdd) raw.push({ type: e.type, label: e.type + ' (added)', value: S * e.v, parts: [], base: 0, mods: 0, added: true });
  raw.sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  const combos = slots.filter((s) => s.parts.length === 2).map((s) => s.parts.join(' + ') + ' = ' + s.type);
  T(`Elements combine in slot order (mods first, then buff and arcane elements, innate and progenitor last)${combos.length ? ': ' + combos.join('; ') : ' (no combinations formed)'}. Elemental bonuses use the full modded base: each point of bonus adds S = ${n(S)}.${B.elemAdd.length ? ' Added elements (' + B.elemAdd.map((e) => e.type).join(', ') + ') are separate types and never combine.' : ''}`);

  if (secBlock) T(`No Bind, Marrow or Rend: ${secBlock} (Update 45 wiki Damage/Bind_Damage and patch notes), so the equipped physical and Tau mods keep their normal effects.`);
  if (sec) T(`${sec.type} formed (Update 45; amount measured on the Update 45 client, FORMULAS F11${sec.type === 'Marrow' ? ', Marrow itself not measured and assumed to follow Bind and Rend' : ''}): all of the weapon's ${sec.phys} after its ${sec.phys} mod${sec.physLabels.length === 1 ? '' : 's'} (${sec.physLabels.join(', ')}, ${n(sec.physSum * 100)}%) = ${n(sec.physAmt, 3)} + Tau mod${sec.tauLabels.length === 1 ? '' : 's'} (${sec.tauLabels.join(', ')}) S x ${n(sec.tauSum * 100)}% = ${n(sec.tauAmt, 3)}, so ${sec.type} = <code>${n(sec.amount, 3)}</code>. No ${sec.phys} and no Tau from mods remain as their own types. Only equipped mods form it (not buffs, arcanes, abilities, innate or progenitor elements). No faction modifiers are listed for it: x1 against every column.`);

  /* 4 quantization */
  const quant = C.quantize !== false;
  for (const r of raw) r.q = quant && S > 0 ? quantize(r.value / S) * S : r.value;
  const Q = sum(raw.map((r) => r.q));
  /* baseQ: the weapon's own damage with no mods, quantized the same way (the Weapon view's base column), so a weapon without mods shows no change. byType[t] = quantize(base_t / total) x total; the progenitor element counts. */
  const baseQ = { byType: {}, total: 0 };
  {
    const own = {};
    for (const t of TYPE_ORDER) if (A.damage && A.damage[t] > 0) own[t] = A.damage[t];
    const t0 = sum(Object.values(own));
    const pe = prog && prog.element && prog.pct > 0 ? t0 * prog.pct / 100 : 0;
    if (pe > 0) own[prog.element] = (own[prog.element] || 0) + pe;
    const tot = t0 + pe;
    for (const t of Object.keys(own)) baseQ.byType[t] = quant && tot > 0 ? quantize(own[t] / tot) * tot : own[t];
    baseQ.total = sum(Object.values(baseQ.byType));
    /* of(types): the quantized no-mod amount of several types together (an element formed from two innate types, e.g. Toxin + Heat = Gas) */
    baseQ.of = (types) => { const v = sum(types.map((t) => own[t] || 0)); return quant && tot > 0 ? quantize(v / tot) * tot : v; };
  }
  T(`Quantization ${quant ? 'on' : 'off'}: each type x = value / S, Q(x) = floor(|x| x 32 + 0.5) / 32. ${raw.map((r) => (r.label || r.type) + ' ' + n(r.value, 4) + ' to ' + n(r.q, 4)).join('; ')}. Arsenal total (no faction) = <code>${n(Q, 4)}</code>.`);

  /* 5 faction */
  const fac = B.faction, F = 1 + fac;
  T(`Faction bonuses (additive: Bane, Primed Bane, Roar, blessings) = ${n(fac * 100)}% so x<code>${n(F, 4)}</code> on every type. Arsenal numbers exclude it.`);

  /* 6 separate multipliers */
  const sepList = B.sep.slice();
  if (C.coMode === 'separate' && B.co > 0 && uniq > 0 && !isAoE) sepList.push({ x: 1 + B.co * uniq, label: 'Condition Overload' });
  let sepMult = 1;
  for (const s of sepList) sepMult *= s.x;
  /* every type gets coShare + (1 - coShare) x sepMult: the per-status share of S is not multiplied; crit, headshot, faction and vulnerability still apply to the whole sum */
  const sepEff = coShare + (1 - coShare) * sepMult;
  T(`Separate multipliers: ${sepList.length ? sepList.map((s) => s.label + ' x' + n(s.x, 4)).join(', ') + ' = x<code>' + n(sepMult, 4) + '</code>' : 'none'}.${coShare > 0 && sepMult !== 1 ? ' The per-status part of S (' + n(coShare * 100, 1) + '% of it, Condition Overload or Galvanized-style) is not multiplied by separate multipliers (wiki, Parasitic Link), so the factor on every type is ' + n(coShare, 4) + ' + ' + n(1 - coShare, 4) + ' x ' + n(sepMult, 4) + ' = x<code>' + n(sepEff, 4) + '</code>.' : ''}`);

  /* 7 attack-kind multipliers */
  const kindParts = [];
  let kindMult = 1;
  if (heavy && B.heavyDamage) { kindMult *= 1 + B.heavyDamage; kindParts.push('heavy attack x' + n(1 + B.heavyDamage, 3)); }
  if (slam && B.slamDamage) { kindMult *= 1 + B.slamDamage; kindParts.push('slam x' + n(1 + B.slamDamage, 3)); }
  if (finisher && B.finisherDamage) { kindMult *= 1 + B.finisherDamage; kindParts.push('finisher x' + n(1 + B.finisherDamage, 3)); }
  T(`Attack-kind multipliers (only on that kind of attack): ${kindParts.length ? kindParts.join(', ') + ' = x<code>' + n(kindMult, 4) + '</code>' : 'none active'}.`);

  /* status chance (needed for derived crit chance and Melee Doughty) */
  /* statusVuln (other sources: status chance against the target) stays a flat term. Tau stacks are different (wiki Damage/Tau_Damage): "increases Status Chance received from all other status sources by 10% per
     stack for up to 10 stacks ... The effect is multiplicative to the status chance of the source" (210% with 5 stacks gives 315%, with 10 stacks 420%), so it multiplies the whole status chance after every other term.
     "Forced Procs ... will not create additional procs due to this vulnerability": forced procs are added after the status chance and are not multiplied. */
  const scAbs = B.scAbs + B.statusVuln;
  const tauSC = 1 + 0.10 * clamp(st.tau || 0, 0, 10);
  const scMulti = 1 + B.sc + B.scCombo * (comboMult - 1);
  const baseSC0 = (A.sc || 0) + B.baseSC;
  const SC0 = Math.max(0, baseSC0 * scMulti + scAbs) * tauSC;

  /* 8 crit */
  let derivedCC = 0;
  for (const d of B.derived) if (d.stat === 'baseCC' && d.from === 'statusChance') derivedCC += Math.min(d.cap != null ? d.cap : Infinity, d.ratio * SC0);
  const ccBaseTotal = (A.cc || 0) + B.baseCC + derivedCC;
  const ccRel = B.cc + B.ccCombo * (comboMult - 1) + (head ? B.ccWeakPoint : 0) + (slide ? B.slideCC : 0);
  let bodyMul = 1;
  if (!head) for (const x of B.ccBody) bodyMul *= x.x;
  /* Puncture's flat crit chance and Cold's crit damage do not apply to area damage (wiki Status Effect) */
  const ccAbs = B.ccAbs + (head ? B.ccAbsHeadshot : 0) + (isAoE ? 0 : lerpStacks((k) => punctureCCBonus(k, B.punctureMaxStacks), st.puncture));
  const CCmods = Math.max(0, ccBaseTotal * (1 + ccRel) * bodyMul + ccAbs);
  const CC = B.ccSetV != null ? B.ccSetV : CCmods;
  let derivedSC = 0;
  for (const d of B.derived) if (d.stat === 'baseSC' && d.from === 'critChance') derivedSC += Math.min(d.cap != null ? d.cap : Infinity, d.ratio * CC);
  const SC = Math.max(0, (baseSC0 + derivedSC) * scMulti + scAbs) * tauSC;
  const cdBaseSet = B.set.baseCD;
  const cdBaseRaw = cdBaseSet != null ? cdBaseSet : (A.cd || 1) + B.baseCD;
  const cdBase = cdBaseSet != null ? cdBaseSet : quantCD(cdBaseRaw);
  let cdMulP = 1;
  for (const x of B.cdMult) cdMulP *= x.x;
  let punctureShare = 0;
  if (Q > 0) punctureShare = sum(raw.filter((r) => r.type === 'Puncture').map((r) => r.q)) / Q;
  let cdSpecial = 0;
  for (const sp of B.specials) {
    if (sp.kind === 'doughty') {
      const v = Math.round(punctureShare * SC * 100 * 0.1 * 10) / 10;
      cdSpecial += Math.min(sp.cap != null ? sp.cap : Infinity, v);
    }
  }
  const cdAbs = isAoE ? 0 : lerpStacks(coldCritBonus, st.cold);
  const critNote = isAoE && ((Number(st.cold) || 0) > 0 || (Number(st.puncture) || 0) > 0) ? ' Puncture and Cold crit bonuses do not apply to area damage, so they are 0 here.' : (cdAbs >= 1 ? ' Cold holds 9 stacks (+0.5); 10 here is the frozen state the next proc causes (+1.0, U45 lab), which lasts only 3 seconds in the game; it is counted in full.' : '');
  const CD = cdBase * (1 + B.cd) * cdMulP + B.cdAbs + cdAbs + cdSpecial;   // cdSpecial (Melee Doughty) is returned in the result
  const CCe = CC + B.critTierUp * Math.min(1, CC);
  T(`Crit chance = (weapon ${n((A.cc || 0) * 100)}% + base bonuses ${n((B.baseCC + derivedCC) * 100)}%) x (1 + ${n(B.cc * 100)}%${B.ccCombo ? ' + ' + n(B.ccCombo * 100) + '% x (combo ' + n(comboMult) + ' - 1)' : ''}${head && B.ccWeakPoint ? ' + ' + n(B.ccWeakPoint * 100) + '% weak point' : ''}${slide && B.slideCC ? ' + ' + n(B.slideCC * 100) + '% slide' : ''})${bodyMul !== 1 ? ' x ' + n(bodyMul) + ' (body hit)' : ''} + flat ${n(ccAbs * 100)}% = <code>${n(CCmods * 100, 2)}%</code>${B.ccSetV != null ? ', but ' + B.ccSetLabel + ' sets the critical chance to <code>' + n(CC * 100, 2) + '%</code> and ignores all of that (Tier-up chance still applies on top)' : ''}. Crit damage = (${n(cdBaseRaw)}${Math.abs(cdBase - cdBaseRaw) > 1e-9 ? ' stored as ' + n(cdBase, 6) : ''} x (1 + ${n(B.cd * 100)}%)${cdMulP !== 1 ? ' x ' + n(cdMulP) : ''}) + ${n(B.cdAbs + cdSpecial)} (flat) + ${n(cdAbs)} (Cold stacks) = <code>x${n(CD, 3)}</code>${cdBaseSet != null ? ' (critical multiplier set to ' + n(cdBaseSet) + 'x)' : ''}.${B.critTierUp ? ' Tier-up chance ' + n(B.critTierUp * 100) + '%: average crit tiers = CC + p x min(1, CC) = ' + n(CCe, 4) + '.' : ''}${critNote}`);

  /* 9 headshot */
  const headBase = EN.head != null ? EN.head : defaultHeadMult(EN.faction);
  /* Head multiplier = (head base + weak point damage x rate) x (1 + sum of headshot damage bonuses) (wiki Enemy Body Parts: "(3 + 1.5 * (3.5 + 0.75)) * (1 + 0.3 + 0.4) = 15.9375x").
     - weapon innate extraHeadshot below 0 (-2 on Alternox, Arca Plasmor, Fulmin, Nataruk: a 1x head) lowers the base multiplier;
     - weak point damage (B.weakPoint) and the Enemy tab's "Extra weak point bonus" (a bonus typed by the user, treated like a player weak point damage bonus, not like an enemy body-part multiplier) are added at x1.5 on the head;
     - headshot damage bonuses (B.headshotMult: Target Acquired, Deadhead, Prowl, Incarnon perks) and a positive innate extraHeadshot (Synapse 0.2, Kuva Chakkhurr 0.5, Deadhead page) add up in one group that multiplies the head multiplier;
     - Cernos Prime's innate +50% is a separate factor (1 + 0.5), multiplicative with that group. */
  const wpRate = weakPointRate(true);
  const innate = A.extraHeadshot || 0;
  const innateBase = innate < 0 ? innate : 0;
  const cernosF = innate > 0 && isCernosPrime(W) ? 1 + innate : 1;
  const hsGroup = B.headshotMult + (innate > 0 && cernosF === 1 ? innate : 0);
  const weakAdd = B.weakPoint + (C.weakExtra || 0);
  const HS = Math.max(1, headBase + innateBase + wpRate * weakAdd);
  const hsBoost = (1 + hsGroup) * cernosF;
  const headMult = HS * hsBoost;   // the multiplier of a head hit before crit: the DoT seed takes it too (step 12)
  /* Critical Hit (wiki): "If a weapon defaults to a 1x headshot multiplier it will not benefit from the critical bonus, this is true even if the headshot multiplier is raised": no headcrit bonus when the weapon's innate extraHeadshot is -2 or lower. */
  const headCrits = C.headCrits !== false && !(innate <= -2);
  const tiers = critTable(CC, CD, headMult, headCrits, B.critTierUp);
  /* baseNonCrit (Cull the Weak: "Non-Critical hits deal +X% damage"): a base damage bonus that only non-critical hits get. With p = min(1, CC) and k = (S + B' x bonus) / S the average multiplier gains (1 - p) x (k - 1) (on the head: x the head multiplier). */
  const ncK = B.baseNonCrit && S > 0 ? (S + Btot2 * B.baseNonCrit) / S : 1;
  const ncAdd = (1 - Math.min(1, CC)) * (ncK - 1);
  const bodyAvg = 1 + CCe * (CD - 1) + ncAdd;
  const headAvg = headMult * (headCrits ? 1 + CCe * (2 * CD - 1) : 1 + CCe * (CD - 1)) + ncAdd * headMult;
  const hitAvg = head ? headAvg : bodyAvg;
  T(`Average crit multiplier = 1 + (CC + p x min(1, CC)) x (CD - 1)${ncAdd ? ' + (1 - min(1, CC)) x (' + n(ncK, 4) + ' - 1) for the non-critical-only base bonus ' + n(B.baseNonCrit * 100) + '%' : ''} = <code>x${n(bodyAvg, 4)}</code> on the body. Head multiplier = (base ${n(headBase)}${innateBase ? ' - ' + n(-innateBase) + ' (weapon: 1x head)' : ''} + ${n(wpRate)} x weak point damage ${n(weakAdd)}) = ${n(HS, 3)}, x (1 + headshot damage ${n(hsGroup)}${innate > 0 && cernosF === 1 ? ', incl. ' + n(innate) + ' innate weapon bonus, additive with the other headshot bonuses' : ''})${cernosF !== 1 ? ' x ' + n(cernosF) + ' (Cernos Prime innate headshot bonus, multiplicative with Deadhead, wiki)' : ''} = <code>x${n(headMult, 4)}</code>; weak point damage counts x${n(wpRate)} on a head hit (wiki Enemy Body Parts); headshot ${headCrits ? 'crit tiers use HS x (1 + tier x (2 CD - 1))' : (innate <= -2 ? 'has no headcrit bonus (a weapon with a 1x default head never gets it, wiki Critical Hit): HS x tier multiplier' : 'uses HS x tier multiplier')}, average <code>x${n(headAvg, 4)}</code>. Using the ${head ? 'head' : 'body'}.${isAoE && C.hit === 'head' ? ' Hit location is Head, but area damage cannot headshot (wiki): this attack counts as a body hit, with head multiplier 1 and no weak point or headshot crit bonuses.' : ''}`);

  /* multishot */
  /* msBase: "+N Base Multishot" (Incarnon perks) is added to the attack's own multishot BEFORE the multishot mods: ms = (base + msBase) x (1 + mods).
     multishotShotFlat (Miter Plentiful Mayhem +20): flat damage added to each projectile created by multishot, not changed by base damage mods but by physical and elemental mods and crits:
     extra-projectile factor = (1 + multishotShotMult) x (S + flat) / S. */
  const ms = ((A.ms || 1) + B.msBase) * (1 + B.ms);
  const xShotF = (1 + B.multishotShotMult) * (S > 0 && B.multishotShotFlat ? (S + B.multishotShotFlat) / S : 1);
  const shotFactor = ((B.multishotShotMult > 0 || B.multishotShotFlat) && ms > 1) ? 1 + (ms - 1) * xShotF : ms;
  T(`Multishot = (${n(A.ms || 1)}${B.msBase ? ' + ' + n(B.msBase) + ' base multishot' : ''}) x (1 + ${n(B.ms * 100)}%) = <code>${n(ms, 3)}</code> projectiles per shot (fraction = chance of one more).${B.multishotShotMult || B.multishotShotFlat ? ' Extra shots deal ' + (B.multishotShotMult ? '+' + n(B.multishotShotMult * 100) + '%' : '') + (B.multishotShotFlat ? ' +' + n(B.multishotShotFlat) + ' flat each (not changed by base damage mods)' : '') + ': damage factor = 1 + (MS - 1) x ' + n(xShotF, 4) + ' = <code>' + n(shotFactor, 4) + '</code>.' : ''}`);

  /* engagement: distance, falloff, range cut-off, spread and expected hits */
  const EG = model.engage || {};
  const aoe = A.shotType === 'AoE';
  const dist = Math.max(0, Number(aoe ? EG.blastDist : EG.dist) || 0);
  const tgtR = Math.max(0.05, EG.size != null && isFinite(Number(EG.size)) ? Number(EG.size) : 0.5);
  const spState = ['max', 'avg', 'min'].indexOf(EG.spread) >= 0 ? EG.spread : 'max';
  const rangeK = Math.max(0, 1 + (aoe ? B.blastRadius : B.projSpeed));
  const FOd = falloffFactor(A.falloff, dist, rangeK);
  /* Condition Overload added to the base-damage pool ignores falloff (wiki): f applies to the rest of S only. A separate CO multiplier is just a multiplier: f applies to the whole hit. */
  const coPart = Btot * coAdd;
  const fS = FOd.f === 1 || !(S > 0) ? FOd.f : (FOd.f * Math.max(0, S - coPart) + coPart) / S;
  T(A.falloff && A.falloff.reduction > 0
    ? `Falloff: ${aoe ? 'blast distance' : 'distance'} d = ${n(dist)} m; range start ${n(A.falloff.startRange || 0)} x ${n(rangeK, 3)} = ${n(FOd.start, 3)} m, end ${n(A.falloff.endRange)} x ${n(rangeK, 3)} = ${n(FOd.end, 3)} m (${aoe ? 'blast radius' : 'projectile speed'} mods stretch the ranges), reduction R = ${n(FOd.R, 4)}: f = 1 - R x clamp((d - start) / (end - start), 0, 1) = <code>${n(FOd.f, 4)}</code> on every damage type and on the DoT seed${coPart > 0 ? '; the Condition Overload bonus (' + n(coPart, 3) + ' of S) ignores falloff, so the factor on the whole hit is ' + n(fS, 4) : ''}. Incarnon Genesis base-damage exception: not modelled.`
    : `Falloff: this attack has none (f = 1).`);
  let rangeBase = Infinity;
  if (!isMelee && !aoe) {
    const r0 = A.range > 0 ? A.range : (W.range > 0 ? W.range : 0);
    rangeBase = r0 > 0 ? r0 : (W.class === 'Sniper Rifle' ? 1000 : (/hit-?scan/i.test(A.shotType || '') ? 300 : Infinity));
  }
  /* Beam Range mods (beam attacks only): range = base x (1 + percent Beam Range) + flat metres of Beam Range. The order (percent first, then the flat metres) is ASSUMED:
     the wiki states both kinds of mod but not how they combine. The falloff ranges are not touched by Beam Range (they follow projectile speed, wiki note on Furis Incarnon Form). */
  const beam = !isMelee && isBeamAttack(W, A);
  const beamMods = beam && rangeBase !== Infinity && (B.beamRange !== 0 || B.beamRangePct !== 0);
  const rangeM = beamMods ? Math.max(0, rangeBase * (1 + B.beamRangePct) + B.beamRange) : rangeBase;
  const inRange = dist <= rangeM;
  const projSpd = (A.shotSpeed || 0) * Math.max(0, 1 + B.projSpeed);
  const travel = (/^projectile$/i.test(A.shotType || '') && projSpd > 0 && dist > 0) ? dist / projSpd : 0;
  const pat = spreadPattern(W, A);
  const ang = spreadAngles(A, W);
  const pellets = EG.pellets === 'even' ? 'even' : 'centre';
  /* one pellet is always on or near the reticle: shotguns, hitscan attacks with modded multishot above 1 (wiki, Accuracy page), Angstrum rockets; projectile weapons use n x p */
  const oneOnReticle = /Shotgun/.test(W.class || '') || (/hit-?scan/i.test(A.shotType || '') && ms > 1) || pat === 'geometric';
  /* recoil drift (degrees): only when the Recoil setting is on (the engine default is off, the page passes it), for shots that are neither melee nor area attacks */
  const recoilOn = EG.recoil === true && !isMelee && !aoe;
  const rcInfo = recoilInfo(W, A);
  const rhoDefault = rcInfo.deg;
  const rhoTyped = EG.drift != null && EG.drift !== '' && isFinite(Number(EG.drift)) && Number(EG.drift) >= 0 ? Number(EG.drift) : null;
  const rhoBase = rhoTyped != null ? rhoTyped : rhoDefault;
  const rho = recoilOn ? rhoBase * Math.max(0, 1 + B.recoil) : 0;
  const hitsAt = (state) => { const hc = hitChance(pat, spreadTheta(ang, pat, state), B.accuracy, dist, tgtR, ms, rho, pellets); hc.hits = expectedHits(ms, hc.p, oneOnReticle, hc.q); return hc; };
  const hcSel = hitsAt(spState);
  const hitsExp = inRange ? hcSel.hits : 0;
  const kohmFirst = pat === 'kohm' ? hitsAt('min') : null;
  const hitScale = ms > 0 ? hitsExp / ms : 0;
  T(`Range: ${rangeM === Infinity ? 'unlimited' : n(rangeM) + ' m'}${beamMods ? ' (beam: base ' + n(rangeBase) + ' m x (1 + ' + n(B.beamRangePct * 100) + '% Beam Range) + ' + n(B.beamRange) + ' m Beam Range; the order, percent first and then the flat metres, is assumed; Beam Range does not stretch the falloff ranges)' : ''}${inRange ? '' : '; the target at ' + n(dist) + ' m is out of range, so no damage lands'}${travel > 0 ? '. Travel time = d / (shot speed ' + n(A.shotSpeed) + ' m/s x ' + n(1 + B.projSpeed, 3) + ') = ' + n(travel, 3) + ' s, added once to the time to kill' : ''}.`);
  T(`Spread (${pat} pattern, ${spState === 'max' ? 'sustained fire, max deviation' : spState === 'min' ? 'aimed first shot, min deviation' : 'average deviation'}): ${hcSel.theta == null ? 'no spread data, every projectile lands' : 'theta = ' + n(hcSel.theta, 3) + ' deg x (1 - ' + n(B.accuracy * 100) + '% accuracy) = theta′ ' + n(hcSel.thetaP, 3) + ' deg'}${hcSel.c > 0 ? ', c = d x tan(theta′' + (hcSel.rho > 0 && pat !== 'line' && pat !== 'geometric' ? ' + rho' : '') + ') = ' + n(hcSel.c, 4) + ' m against target radius ' + n(tgtR) + ' m' : (hcSel.theta != null && dist > 0 && pat !== 'none' && pat !== 'wave' && pat !== 'aoe' ? ' (under 1 degree always lands on the reticle)' : '')}; hit chance p = <code>${n(hcSel.p, 4)}</code> ${pat === 'star' ? '(Boar Prime: pellets sampled off an 8-pointed star (wiki), p = r / c)' : pat === 'cone' ? '(pellets ' + (pellets === 'even' ? 'spread evenly across the cross-section, p = (r / c)^2' : 'centre-weighted (deviation angle uniform from 0 to theta in a random direction), p = r / c') + '; assumed: the wiki only states "random trajectories within the spread cone", not how the pellets are distributed inside it)' : ''}. Expected hits = ${oneOnReticle ? 'min(n, 1) + max(0, n - 1) x p' : 'n x p'} with n = ${n(ms, 3)} = <code>${n(hitsExp, 4)}</code>${kohmFirst ? '. Kohm: the first four shots use the min deviation (' + n(kohmFirst.hits, 4) + ' hits)' : ''}${pat === 'geometric' ? '. Angstrum: the first rocket is the accurate one, extra rockets sit on the ring of radius c' : ''}.`);
  /* The weapon numbers the Weapon view lists as "Range and accuracy" (base against modded): the same values the engine uses above. null = no data for this attack. */
  const accF = Math.max(0, 1 - B.accuracy);
  const noSpread = pat === 'aoe' || pat === 'none' || pat === 'wave' || !ang;
  const avgSpreadBase = ang ? (ang.min + ang.max) / 2 : 0;
  const accBase = noSpread ? null : (A.accuracy > 0 ? A.accuracy : W.accuracy > 0 ? W.accuracy : (avgSpreadBase > 0 ? 100 / avgSpreadBase : null));
  const accNowSpread = avgSpreadBase * accF;
  const fo0 = A.falloff && A.falloff.reduction > 0 && A.falloff.endRange != null ? A.falloff : null;
  const engStats = {
    pattern: pat, beam, melee: isMelee, aoe,
    accuracy: accBase == null ? null : { base: accBase, now: B.accuracy === 0 ? accBase : (accNowSpread > 0 ? 100 / accNowSpread : Infinity), perfect: B.accuracy !== 0 && !(accNowSpread > 0) },
    spread: noSpread ? null : { baseMin: ang.min, baseMax: ang.max, nowMin: ang.min * accF, nowMax: ang.max * accF },
    falloff: fo0 ? { aoe, startBase: fo0.startRange || 0, endBase: fo0.endRange, minDmg: 1 - fo0.reduction, start: FOd.start, end: FOd.end } : null,
    range: rangeBase === Infinity ? null : { base: rangeBase, now: rangeM },
    shotSpeed: A.shotSpeed > 0 ? { base: A.shotSpeed, now: projSpd } : null,
    punchThrough: { base: A.punchThrough || 0, now: (A.punchThrough || 0) + B.punchThrough },
    recoil: isMelee || aoe ? null : { base: rhoBase, now: rhoBase * Math.max(0, 1 + B.recoil), tier: rhoTyped != null ? null : rcInfo.tier, typed: rhoTyped != null, on: recoilOn }
  };
  if (recoilOn) {
    T(`Recoil drift rho = base ${n(rhoBase, 3)} deg (${rhoTyped != null ? 'typed' : rcInfo.note}) x max(0, 1 + recoil ${n(B.recoil * 100)}%) = ${n(rho, 4)} deg; reticle on target q = ${n(hcSel.q, 4)} (the aim point is assumed ${pellets === 'even' ? 'uniform over' : 'centre-weighted within'} the circle the drift covers at ${n(dist)} m)${rho > 0 && hcSel.c > 0 && pat !== 'line' && pat !== 'geometric' && pat !== 'none' ? '; cone theta′ + rho = ' + n(hcSel.thetaP != null && hcSel.thetaP >= 1 ? hcSel.thetaP + rho : rho, 4) + ' deg, c = ' + n(hcSel.c, 4) + ' m' : ''}.${rhoTyped != null ? '' : ' The drift degrees are assumed: the wiki names a recoil level per weapon but gives no numbers.'} Recoil mods do not change accuracy; they only make the reticle drift less.`);
  } else if (EG.recoil === true) {
    T(`Recoil: melee and area attacks have none.`);
  }

  /* combo for heavy */
  const heavyCombo = heavy ? comboMult : 1;
  if (heavy) T(`Heavy attack: x combo multiplier ${n(comboMult)} (${C.comboHits || 0} hits + ${n(B.initialCombo)} initial). Normal attacks are not multiplied by combo.`);
  const sniperX = W.class === 'Sniper Rifle' && Number(EG.sniperCombo) > 0 ? Number(EG.sniperCombo) : 1;
  if (sniperX !== 1) T(`Sniper combo: x${n(sniperX)} on the whole hit and on the procs it applies (a string of hits starts at x1.5 and reaches x2 after about 5 hits in a row; it drops back after about 6 s without a hit).`);

  /* per-type enemy handling, per projectile before crit/head/sep */
  const hasShield = sc.shield > 0;
  for (const r of raw) {
    r.afterF = r.q * F;
    r.mod = r.type === 'True' ? 1 : typeModifier(col, r.type);
    r.pre = r.afterF * r.mod;
    let h = r.pre;
    /* Armor (wiki): each damage type has a minimum of 1; a type that quantizes to 0 does not register (Damage/Calculation), so it gets no minimum. */
    if (r.type !== 'True' && DM < 1) h = r.q > 0 || !quant ? Math.max(1, h * DM) : h * DM;
    const vt = vulnOf(r.type);
    r.vuln = vt;   // the type's vulnerability factor as used (Insights names it)
    r.health = h * (1 + viral) * vt;
    r.shield = (r.type === 'Toxin' && hasShield) ? 0 : r.pre * (1 + magnetic) * vt;
    r.og = r.afterF * (r.type === 'Void' ? 1.5 : 1) * (1 + magnetic) * vt;
    r.share = 0;
  }
  /* extra hits: Xata's Whisper rule for every extraHit:<Type> */
  const tierProb = (t) => { const x = tiers.find((y) => y.tier === t); return x ? x.prob : 0; };
  const ehTypes = {};
  let ehWeapon = 0;
  for (const x of B.extraHit) {
    let v = x.v;
    if (x.onlyOnTier != null) v *= tierProb(x.onlyOnTier);
    if (x.type === 'Weapon') ehWeapon += v; else ehTypes[x.type] = (ehTypes[x.type] || 0) + v;
  }
  const mkExtra = (type, label, pre) => {
    const mod = type === 'True' ? 1 : typeModifier(col, type);
    let h = pre * mod;
    if (type !== 'True' && DM < 1) h = Math.max(1, h * DM);
    const vt = vulnOf(type);
    return {
      type, label, q: 0, afterF: pre, mod, pre: pre * mod, health: h * (1 + viral) * vt,
      shield: (type === 'Toxin' && hasShield) ? 0 : pre * mod * (1 + magnetic) * vt,
      og: pre * (type === 'Void' ? 1.5 : 1) * (1 + magnetic) * vt, value: 0, base: 0, share: 0
    };
  };
  const extraRows = [];
  const preSum = sum(raw.map((r) => r.afterF));
  for (const t of Object.keys(ehTypes)) {
    if (!(ehTypes[t] > 0)) continue;
    const pre = ehTypes[t] * preSum * F;
    extraRows.push(mkExtra(t, t + ' (extra hit)', pre));
    T(`Extra hit ${t}: ${n(ehTypes[t] * 100)}% x the hit after base, element and faction (${n(preSum, 3)}) x faction again x${n(F, 3)} = ${n(pre, 3)} per projectile, then crit, head and separate multipliers and the ${t} modifier x${n(typeModifier(col, t))} apply like the rest of the hit.`);
  }
  if (ehWeapon > 0) {
    for (const r of raw) if (r.afterF > 0) extraRows.push(mkExtra(r.type, r.type + ' (weapon extra hit)', ehWeapon * r.afterF * F));
    T(`Extra weapon hit: ${n(ehWeapon * 100)}% of the full hit with the weapon's own damage types (x faction again x${n(F, 3)}); crit, head and separate multipliers apply.`);
  }
  const allRows = raw.concat(extraRows);
  if (fS !== 1) for (const r of allRows) { r.health *= fS; r.shield *= fS; r.og *= fS; }   // falloff acts on every damage type
  const hpPerProj = sum(allRows.map((r) => r.health));
  const shPerProj = sum(allRows.map((r) => r.shield));
  const ogPerProj = sum(allRows.map((r) => r.og));
  const toxHp = sum(allRows.filter((r) => r.type === 'Toxin').map((r) => r.health));
  const hitFactor = sepEff * hitAvg * heavyCombo * kindMult * sniperX;
  const projectiles = ms;
  const perShotHp = hpPerProj * hitFactor * shotFactor * hitScale;
  const perShotSh = shPerProj * hitFactor * shotFactor * hitScale;
  const perShotOg = ogPerProj * hitFactor * shotFactor * hitScale;
  const perShotTox = toxHp * hitFactor * shotFactor * hitScale;
  /* Stance combo: the damage of the AVERAGE hit of the combo (average hit multiplier x the physical combo bonuses). The numbers above stay one hit at 100%;
     DPS, the kill simulation and the DoT seed use these. Without a combo every factor is exactly 1 and the sums are the plain ones. */
  const stF = (t) => (ST && ST.typeF[t]) || 1;
  const hpK = ST ? sum(allRows.map((r) => r.health * stF(r.type))) : hpPerProj;
  const shK = ST ? sum(allRows.map((r) => r.shield * stF(r.type))) : shPerProj;
  const ogK = ST ? sum(allRows.map((r) => r.og * stF(r.type))) : ogPerProj;
  const perShotHpC = ST ? hpK * hitFactor * shotFactor * hitScale * stAvg : perShotHp;
  for (const r of allRows) r.share = hpPerProj > 0 ? r.health / hpPerProj : 0;
  T(`Enemy: level ${sc.level} (${EN.steelPath ? 'Steel Path +100 levels, x2.5 health and shields (provisional: measured before Update 45, not retested), ' : ''}${EN.eximus ? 'Eximus, ' : ''}column ${col}; ${sc.healthGroup} health curve, ${sc.shieldGroup} shield curve${EN.statsFrom ? '; base stats from ' + ({ lab: 'the U45 lab', lab4: 'the U45 lab, pass 4 (the unit spawned alone and read at several levels)', census: 'the U45 lab census (game values at base level)', underframe: 'the game export (Underframe presets)', wiki: 'the wiki', custom: 'your input' }[EN.statsFrom] || EN.statsFrom) : ''}${EN.resist ? '; game health keyword ' + EN.resist + ', informational: Update 45 damage uses the faction column' : ''}${!EN.eximus && EN.innateOverguard > 0 ? '; innate Overguard base ' + n(EN.innateOverguard, 0) + ' on the Overguard curve from level 1 (measured, Kuva Trokarian)' : ''}${EN.armorBaseLevel > 0 && EN.armorBaseLevel !== EN.baseLevel ? '; armor scales from level ' + EN.armorBaseLevel + ', not the base level (U45 lab)' : ''}). Health ${n(sc.health, 0)}, shield ${n(sc.shield, 0)}, armor ${n(sc.armor, 0)}${sc.overguard ? ', Overguard ' + n(sc.overguard, 0) : ''}. Net armor = (${n(sc.armor, 0)} - ${n(flatStrip)}) x (1 - ${n(stripAb * 100)}% strip) x (1 - ${n(corr * 100)}% corrosive) x (1 - ${n(heatStrip * 100)}% heat) = ${n(netArmor, 1)}; damage reduction ${n(DR * 100, 2)}% (DM = ${n(DM, 4)}). Viral x${n(1 + viral, 3)} on health, Magnetic x${n(1 + magnetic, 3)} on shields and Overguard. Vulnerability = product of multiplicative sources x (1 + additive sources ${n(B.vulnAdd * 100)}%) = x${n(vulnAll, 4)} on every type${finisher && B.vulnFin.length ? ' (includes Finisher vulnerability x' + n(finVuln, 4) + ')' : ''}${Object.keys(B.vulnBy).length ? ', times (1 + type-specific) for ' + Object.keys(B.vulnBy).map((t) => t + ' +' + n(B.vulnBy[t] * 100) + '%').join(', ') : ''}${Object.keys(B.vulnAddBy).length ? '; type-specific additive vulnerability joins the additive group for its own type only: ' + Object.keys(B.vulnAddBy).map((t) => t + ' 1 + ' + n(B.vulnAdd * 100) + '% + ' + n(B.vulnAddBy[t] * 100) + '% = x' + n(1 + B.vulnAdd + B.vulnAddBy[t], 4)).join(', ') : ''}.`);
  T(`Per projectile to health = ${n(hpPerProj, 4)}; x separate ${n(sepEff, 3)} x crit/head ${n(hitAvg, 3)}${heavy ? ' x combo ' + n(heavyCombo) : ''}${kindMult !== 1 ? ' x attack kind ' + n(kindMult, 3) : ''}${sniperX !== 1 ? ' x sniper combo ' + n(sniperX) : ''} x shots ${n(shotFactor, 3)}${hitScale !== 1 ? ' x hit share ' + n(hitScale, 4) + ' (expected hits / projectiles)' : ''} = <code>${n(perShotHp, 3)}</code> per shot.`);

  /* 10 fire rate */
  /* frLock (Cannonade mods: "Fire Rate cannot be modified"): every fire-rate bonus is ignored; melee attack speed is a separate pool. */
  const frLocked = B.frLock > 0;
  const frPool = (frLocked ? 0 : B.fr) + (isMelee ? B.attackSpeed : 0);
  const modFR = (A.fr || 1) * (1 + frPool);
  let eff = modFR, mode = 'auto';
  const trig = triggerMode(A, W);
  let ignFR = false;   // wiki flag CalcIgnoresFireRate applies to this attack (charge attacks only)
  let chargeT = 0;   // modded charge time of a charge attack: the first shot leaves after it
  if (isMelee) {
    mode = heavy ? 'heavy' : 'melee';
    /* Melee: "Heavy Slams do not have any wind up" */
    if (heavy && !slam && W.windUp > 0) eff = (1 + frPool + B.windUpSpeed) / W.windUp;
    else if (ST) eff = modFR * ST.count / stIn.combo.duration;   // stance combo: its hits at their real length, duration / attack speed
  } else if (A.chargeTime > 0) {
    mode = 'charge';
    chargeT = A.chargeTime / (1 + frPool + B.chargeRate);
    /* Wiki flag CalcIgnoresFireRate (Lanka): the wiki's DPS calculation leaves the fire rate out, so a charge attack fires once per charge time
       and there is no reload delay term. Fire-rate mods still shorten the charge (charge rate), they just do not add a second wait. The listed fire rate is 1 only as a placeholder (it used to be infinite). */
    ignFR = !!W.calcIgnoresFireRate;
    eff = ignFR ? 1 / chargeT : 1 / (chargeT + 1 / modFR);
  } else if (A.burstCount > 1) {
    mode = 'burst';
    eff = A.burstCount / (1 / modFR + (A.burstCount - 1) * (A.burstDelay || 0));
  } else if (trig === 'semi') { mode = 'semi'; eff = modFR; }   // wiki: the player is assumed to reach the modded fire rate, so no cap
  else mode = trig;
  const ammoCost = A.ammoCost > 0 ? A.ammoCost : (W.ammoCost > 0 ? W.ammoCost : 1);
  /* Ammo efficiency is capped at 75% (Hotfix 44.1.3, 2026-10-22); the former 100% sources became "Infinite Ammo" (infiniteAmmo > 0 = endless magazine while active, not rank-scaled). */
  const infiniteAmmo = B.infiniteAmmo > 0;
  const ammoEff = clamp(B.ammoEfficiency, 0, 0.75);
  /* reload time by style (RSB = reload speed bonus): regular = Reload / (1 + RSB); ByRound has only the full-magazine Reload in the data, so it is the same;
     Regenerate (battery) = max(0.5, Recharge Delay / (1 + RSB)) + Magazine / Recharge Rate. */
  const rsf = Math.max(0.01, 1 + B.reload);
  /* the attack's own Reload, ReloadDelay and ReloadRate (Module:Weapons/data, per attack) win over the weapon's */
  const rRate = A.reloadRate > 0 ? A.reloadRate : W.reloadRate;
  const rDelay = A.reloadDelay > 0 ? A.reloadDelay : (W.reloadDelayEmpty > 0 ? W.reloadDelayEmpty : W.reloadDelay > 0 ? W.reloadDelay : 0);
  const rBase = A.reload > 0 ? A.reload : W.reload;
  const regen = (W.reloadStyle === 'Regenerate' || A.reloadRate > 0) && rRate > 0 && mag > 0;
  const reloadAt = (f) => (regen ? Math.max(0.5, rDelay / f) + mag / rRate : (rBase > 0 ? rBase / f : 0));
  const reloadTime = reloadAt(rsf);
  const reloadTimeBase = reloadAt(1);   // the same formula with no reload speed bonus (the Weapon view's base reload)
  const shotsPerMag = mag > 0 ? (infiniteAmmo || ammoEff >= 1 ? Infinity : mag / (ammoCost * (1 - ammoEff))) : 0;
  /* wiki: 0 < ammo < 1 rounds up to allow one more shot */
  const magShots = isFinite(shotsPerMag) && shotsPerMag > 0 ? Math.max(1, Math.ceil(shotsPerMag - 1e-9)) : Infinity;
  const countReloads = EG.reloads !== false;
  /* Wiki flag CalcIgnoresReload (Epitaph, Epitaph Prime): the wiki's DPS calculation leaves reloading out, so the magazine counts as endless, as with Count reloads off. */
  const ignReload = !!W.calcIgnoresReload;
  const reloading = countReloads && !ignReload && !isMelee && !A.incarnonCharges && mag > 0 && reloadTime > 0 && eff > 0 && isFinite(magShots);
  const interval = eff > 0 ? 1 / eff : Infinity;
  /* the shot after an empty magazine waits reload delay (1 / modded fire rate when firing until empty; 0 for magazine 1 and bows) + reload (+ charge time), never less than a normal interval */
  const reloadDelay = (mag === 1 || W.class === 'Bow' || W.isBow || ignFR) ? 0 : 1 / modFR;
  const reloadGap = Math.max(interval, reloadDelay + reloadTime + chargeT);
  let uptime = 1;
  if (reloading) { const magTime = magShots * interval; uptime = magTime / (magTime + (reloadGap - interval)); }
  const burstDPS = perShotHpC * eff, sustDPS = burstDPS * uptime;
  /* what the trace and the result say about the stance combo */
  let stNote;
  if (!isMelee || lite) stNote = '';
  else if (ST) {
    const cb = stIn.combo, tf = Object.keys(ST.typeF), fp = Object.keys(ST.forcedPerHit);
    stNote = ` Stance combo ${stIn.stance || '?'}, ${cb.name || cb.key || 'combo'}${cb.key ? ' (' + cb.key + ')' : ''}: ${ST.count} hit${ST.count === 1 ? '' : 's'} in ${n(cb.duration, 2)} s at attack speed 1 (the wiki's lengths are approximate, "precise to the tenths place"), so hits per second = modded attack speed ${n(modFR, 3)} x ${ST.count} / ${n(cb.duration, 2)} = ${n(eff, 3)}. Average hit = direct combo multiplier ${n(ST.direct, 3)} / ${ST.count} hits = x${n(ST.avg, 4)} of a hit at 100%; damage per shot, the arsenal numbers and the damage by type stay one hit at 100%, while DPS, the kill and the DoT seed use the average hit.${tf.length ? ' Physical combo bonuses (damage-weighted average over the combo, applied to that type: ' + tf.map((t) => t + ' x' + n(ST.typeF[t], 4)).join(', ') + ') are included here; the wiki’s melee DPS formula leaves them out.' : ''}${fp.length ? ' Forced procs of the combo hits (' + fp.map((t) => t + ' ' + n(ST.forcedPerHit[t], 4)).join(', ') + ' per hit) feed the status and DoT steps as real procs with their real duration, instead of the wiki’s flat x2.1 Slash term (which ignores status duration and the real proc rate).' : ''}${ST.ignored.length ? ' Not modelled (no damage status): ' + ST.ignored.join(', ') + '.' : ''}`;
  } else if (!stPlain) stNote = ' Heavy, slide, slam and Incarnon attacks keep the plain model: hit x attack speed (no stance combo).';
  else if (stIn && stIn.none) stNote = ' No stance combo chosen: melee DPS = hit x attack speed.';
  else stNote = ' No combo length in the wiki data: hits at listed attack speed (melee DPS = hit x attack speed).';
  T(`Fire rate = ${n(A.fr || 1)} x (1 + ${n(frPool * 100)}%${isMelee && B.attackSpeed ? ', includes attack speed' : ''}${frLocked ? ', fire rate cannot be modified' : ''}) = ${n(modFR, 3)}/s; mode ${mode}${mode === 'semi' ? ' (the wiki assumes the player reaches the modded fire rate, so there is no cap)' : ''}, effective <code>${n(eff, 3)} shots/s</code>${ignFR ? ' (wiki flag CalcIgnoresFireRate: the fire rate is ignored, so a charge attack fires once per charge time, 1 / ' + n(chargeT, 3) + ' s, with no reload delay term)' : ''}${chargeT > 0 ? '; the first shot leaves after the charge time ' + n(chargeT, 3) + ' s' : ''}. Magazine ${n(mag, 0)}${B.magFlat ? ' (incl. ' + n(B.magFlat, 0) + ' flat)' : ''} / ammo per shot ${n(ammoCost)}${infiniteAmmo ? ' (Infinite Ammo active)' : ammoEff ? ' x (1 - ' + n(ammoEff * 100) + '% ammo efficiency, capped at 75%)' : ''} = ${isFinite(magShots) ? n(shotsPerMag, 1) + ' (rounded up to ' + magShots + ' shots)' : 'unlimited'}. ${ignReload ? 'Wiki flag CalcIgnoresReload: the wiki leaves the reload out of this weapon’s DPS calculation, so reloads are not counted: the magazine is endless, uptime 100%.' : countReloads ? 'Reload ' + n(reloadTime, 2) + ' s' + (regen ? ' (Regenerate: recharge delay ' + n(Math.max(0, rDelay)) + ' s (at least 0.5 s after reload speed), ' + n(mag, 0) + ' rounds at ' + n(rRate) + '/s)' : '') + ', gap before the next shot = reload delay ' + n(reloadDelay, 3) + ' + reload + charge ' + n(chargeT, 3) + ' = ' + n(reloadGap, 3) + ' s, uptime ' + n(uptime * 100, 1) + '%.' : 'Reloads are not counted (Count reloads is off): the magazine is endless, uptime 100%.'}${stNote}`);
  T(`Burst DPS = per ${ST ? 'average combo hit' : 'shot'} x fire rate = ${n(ST ? perShotHpC : perShotHp, 3)} x ${n(eff, 3)} = <code>${n(burstDPS, 2)}</code>; sustained = burst x uptime = <code>${n(sustDPS, 2)}</code>.${heavy ? ' Heavy attacks spend the combo, so these DPS figures are "if combo were kept" (per hit is the real headline).' : ''}`);

  /* 11 status */
  const immune = new Set(EN.procResists || []);
  const qByType = {};
  for (const r of raw) if (r.q > 0 && !immune.has(r.type) && r.type !== 'True') qByType[r.type] = (qByType[r.type] || 0) + r.q;
  const wTot = sum(Object.values(qByType));
  const procPerShotBase = hitsExp * SC;
  const forced = {};
  for (const t of (A.forced || [])) forced[t] = (forced[t] || 0) + 1;
  for (const t of Object.keys(B.forced)) if (t !== 'Random' && B.forced[t] > 0) forced[t] = (forced[t] || 0) + B.forced[t];
  if (ST) for (const t of Object.keys(ST.forcedPerHit)) forced[t] = (forced[t] || 0) + ST.forcedPerHit[t];   // forced procs of the combo's hits, per hit
  const slashCrit = B.slashOnCrit * Math.min(1, CC) * hitsExp;
  const status = [];
  const types = new Set(Object.keys(qByType));
  for (const t of Object.keys(forced)) if (!immune.has(t)) types.add(t);
  if (slashCrit > 0 && !immune.has('Slash')) types.add('Slash');
  const rateShot = eff * uptime;
  const capOf = (t) => (!STATUS_MAX[t] ? 0 : t === 'Cold' ? coldCap : STATUS_MAX[t] + (t === 'Corrosive' ? B.corrosionMaxStacks : t === 'Puncture' ? B.punctureMaxStacks : 0));
  for (const t of TYPE_ORDER) {
    if (!types.has(t)) continue;
    const w = wTot > 0 && qByType[t] ? qByType[t] / wTot : 0;
    let perShot = procPerShotBase * w + (forced[t] || 0) + (t === 'Slash' ? slashCrit : 0);
    const perSec = perShot * rateShot;
    const dur = (STATUS_DURATION[t] || 6) * (1 + B.statusDuration);
    const maxS = capOf(t);
    const stacks = maxS ? Math.min(maxS, perSec * dur) : perSec * dur;
    status.push({ type: t, weight: w, perShot, perSec, duration: dur, max: maxS || null, stacks });
  }
  T(`Status chance per projectile = (weapon ${n((A.sc || 0) * 100)}% + base bonuses ${n((B.baseSC + derivedSC) * 100)}%) x (1 + ${n(B.sc * 100)}%${B.scCombo ? ' + ' + n(B.scCombo * 100) + '% x (combo ' + n(comboMult) + ' - 1)' : ''}) + flat ${n(scAbs * 100)}% (flat bonuses, target status vulnerability)${tauSC !== 1 ? ', then x ' + n(tauSC, 3) + ' for ' + n(clamp(st.tau || 0, 0, 10)) + ' Tau stack' + (clamp(st.tau || 0, 0, 10) === 1 ? '' : 's') + ' (+10% of the status chance per stack, multiplicative, wiki Damage/Tau_Damage; forced procs are not multiplied)' : ''} = <code>${n(SC * 100, 2)}%</code>; above 100% the whole part always procs. Procs per shot = expected hits x SC + forced${slashCrit ? ' + slash on crit ' + n(slashCrit, 3) : ''} = ${n(procPerShotBase + sum(Object.values(forced)) + slashCrit, 3)}. Type weights = quantized damage share${immune.size ? ' excluding immune ' + Array.from(immune).join(', ') : ''}; enemy weaknesses do not change weights.${(A.ms || 1) > 1 ? ' The status chance in the weapon data is per pellet: a shotgun\'s chance for the whole shot split over its ' + n(A.ms || 1) + ' pellets (measured, FINDINGS E35), and every pellet that lands rolls it.' + (B.co > 0 || B.perStatus > 0 ? ' Not modelled: later pellets of a shot gaining Condition Overload from the procs of earlier pellets of the same shot (FINDINGS E35); every pellet uses the status count from before the shot.' : '') : ''}${ogUp ? ' Overguard is up: statuses still apply (wiki Overguard), crowd control is ignored and Cold stacks are capped at ' + coldCap + '.' : ''}${B.forced.Random ? ' Forced random statuses (' + n(B.forced.Random) + ' per hit) are not modelled.' : ''}`);

  /* 12 DoT */
  /* On a head hit the seed also carries the head multiplier (wiki Slash, Gas, Toxin: "Additional Multipliers include modded critical multiplier on Critical Hit and multipliers on Enemy Body Parts").
     ASSUMED: the regular crit average (bodyAvg) is used, not the 2x headshot-crit bonus: the wiki does not say whether that bonus enters the seed. */
  const dotHead = head ? headMult : 1;
  const seedBase = S * bodyAvg * sepEff * fS * stAvg * dotHead * sniperX;
  /* Hunter Munitions bleeds come only from crits and snapshot the crit hit: seed x (average multiplier of a crit) / (average multiplier of any hit) */
  const critTiers = tiers.filter((x) => x.tier >= 1), critP = sum(critTiers.map((x) => x.prob));
  const critGiven = critP > 0 ? sum(critTiers.map((x) => x.prob * x.body)) / critP : CD;
  const dotInfo = {};
  const plusNotes = [];
  const tickMult = 1 + B.statusDuration;
  for (const s of status) {
    const t = s.type;
    if (!(t === 'Slash' || t === 'Heat' || t === 'Electricity' || t === 'Toxin' || t === 'Gas' || t === 'Blast')) continue;
    /* an added element raises the matching DoT like an elemental mod, unless the wiki says it does not (noDot: Electric Shield, Conductive Sphere) */
    const elemBonus = B.elem.filter((e) => e.type === t).reduce((a, e) => a + e.v, 0) + B.elemAdd.filter((e) => e.type === t && !e.noDot).reduce((a, e) => a + e.v, 0);
    let ticks = 6 * tickMult;
    if (t === 'Blast') ticks = 1;
    /* Blast detonations take no faction: neither the column's type modifier nor faction damage (lab U45, F43: 300 from an Impact 1000 hit of 1813 on a Grineer) */
    const mod = t === 'Blast' ? 1 : typeModifier(col, t);
    const armorMul = t === 'Slash' ? 1 : DM;
    const perType = 1 + (B.statusDamageBy[t] || 0);
    /* The "+1" of the tick: Slash and Toxin stacks tick on their own, each with its own +1 (share 1). Heat, Electricity and Gas add every live stack into one consolidated tick that starts at 1,
       so the +1 is there once while at least one stack lives: each proc gets 1 / n of it, n = expected live stacks = procs per second x duration (Gas: at most its instance cap), at least 1
       (procs that never overlap keep their own +1). Blast has no +1. */
    let plusOne = 1;
    if (t === 'Heat' || t === 'Electricity' || t === 'Gas') {
      const aliveN = Math.min(DOT_INSTANCE_CAP[t] || Infinity, s.perSec * s.duration);
      plusOne = 1 / Math.max(1, aliveN);
      plusNotes.push(t + ' ' + n(plusOne, 4) + ' (' + n(Math.max(1, aliveN), 3) + ' live stacks)');
    }
    const tickFor = (seed) => {
      let tk;
      if (t === 'Blast') tk = 0.3 * seed * (1 + B.statusDamage) * perType;   // lab U45 (F43): 0.3 x the modded base per proc, armour-reduced, no faction; status damage is assumed to count
      else tk = dotTick({ type: t, seedBase: seed, faction: fac, elemBonus, statusDamage: B.statusDamage, plusOne }) * perType;
      for (const x of B.sdMult) tk *= x.x;
      return tk;
    };
    /* parts: natural and plain forced procs use the full hit; forced procs of an extra hit use the extra hit (seed x scale); Hunter Munitions procs use the crit hit */
    const xs = B.forcedX.filter((x) => x.type === t).map((x) => ({ v: x.v, scale: x.scale }));
    if (t === 'Slash' && slashCrit > 0 && bodyAvg > 0) xs.push({ v: slashCrit, scale: critGiven / bodyAvg });
    const xShots = Math.min(sum(xs.map((x) => x.v)), s.perShot > 0 ? s.perShot : 0);
    let tick = tickFor(seedBase), hpTick = tick * mod * armorMul * (1 + viral) * vulnOf(t);
    if (xs.length && s.perShot > 0 && xShots > 0) {
      const mainShots = s.perShot - xShots;
      let acc = mainShots * hpTick;
      for (const x of xs) acc += x.v * (xShots / sum(xs.map((y) => y.v))) * tickFor(seedBase * x.scale) * mod * armorMul * (1 + viral) * vulnOf(t);
      hpTick = acc / s.perShot;
      tick = hpTick / (mod * armorMul * (1 + viral) * vulnOf(t) || 1);
    }
    /* Blast: one detonation per proc, 0.3 x the seed (the modded base, not the hit's elements or faction bonus on other types) after armor, at the end
       of the proc (FINDINGS E38, E40; U45 lab: Impact 1000 + Cryo + Hellfire hit a Grineer for 1813 and each Blast proc detonated for 300). The game data's 10-stack and death
       explosion (DeathRadialPercentBaseDamage 3) is radial with RadialDamageIgnoreSelf=1, so it never hits the target that holds the stacks. */
    const per = hpTick * ticks;
    if (t === 'Blast') s.blastH = hpTick;
    s.tick = hpTick; s.ticks = ticks; s.dotPerProc = per; s.dotDps = per * s.perSec;
    /* the same tick on shields (no armor, Magnetic) and on Overguard (no faction row, armor or Viral), as a factor of the health tick */
    const hpMulT = mod * armorMul * (1 + viral) * vulnOf(t);
    s.shK = hpMulT > 0 ? mod * (1 + magnetic) * vulnOf(t) / hpMulT : 0;
    s.ogK = hpMulT > 0 ? (1 + magnetic) * vulnOf(t) / hpMulT : 0;
    /* Capped instances (Gas): at most cap procs tick at once, so the steady rate is cap / (procs alive) of the uncapped one. */
    const instCap = DOT_INSTANCE_CAP[t];
    const alive = s.perSec * s.duration;
    if (instCap && alive > instCap) { s.dotDps *= instCap / alive; s.dotCapped = instCap; }
    dotInfo[t] = { seed: seedBase * (1 + fac), tickRaw: tick };
  }
  const forcedRows = Object.keys(forced).map((t) => ({ name: t, count: forced[t], perSec: forced[t] * rateShot }));
  const dotDps = sum(status.map((s) => s.dotDps || 0));  for (const x of B.forcedX) T(`Forced ${x.type} procs from ${x.label}'s extra hit use the extra hit as their base: seed x ${n(x.scale, 4)}. Main and extra hit have their own independent procs.`);
  T(`DoT seed = S x average crit multiplier x separate multipliers${head ? ' x head multiplier' : ''}${sniperX !== 1 ? ' x sniper combo' : ''} = ${n(S, 3)} x ${n(bodyAvg, 4)} x ${n(sepEff, 3)}${head ? ' x ' + n(headMult, 4) : ''}${sniperX !== 1 ? ' x ' + n(sniperX) : ''} = ${n(seedBase, 3)}. The wiki names the modded critical multiplier on a Critical Hit and the multipliers on Enemy Body Parts as seed multipliers (Slash, Gas, Toxin pages), so a head hit puts the head multiplier into the seed${head ? '' : ' (this is a body hit, so it does not here)'}. Assumed: the seed takes the regular crit average, not the extra 2x of a headshot crit (the wiki does not say whether that bonus enters the seed), and the heavy-attack, slam and finisher multipliers do not count.${slashCrit > 0 ? ' Hunter Munitions procs come only from crits, so their seed uses the average crit multiplier x' + n(critGiven, 4) + ' instead of x' + n(bodyAvg, 4) + '.' : ''} Tick = (seed x (1 + faction) x (1 + status damage ${n(B.statusDamage * 100)}%) + 1) x C x M x (1 + faction) (status damage does not multiply the +1: lab U45, 10,005 not 10,010), with the "+1" once per tick: Slash and Toxin stacks tick on their own (+1 each); Heat, Electricity and Gas add all live stacks into one tick whose start value 1 counts once (wiki Damage Over Time), so each proc carries 1 / n of it, n = live stacks = procs per second x duration (Gas: at most 10 instances), at least 1${plusNotes.length ? ' [here: ' + plusNotes.join(', ') + ']' : ''}; Blast has no +1 and no tick count. C = 0.35 Slash, 0.5 otherwise; M = 1 + that element's bonus from mods and added elements (Heat, Electricity, Toxin and Gas only); the whole tick is then x (1 + status damage for that type)${B.sdMult.length ? ', then x' + n(B.sdMult.reduce((a, x) => a * x.x, 1), 4) + ' from the status damage multipliers' : ''}. Slash ignores armor; other DoT is reduced by armor; Viral amplifies health damage; vulnerability applies to ticks. In the time to kill, ticks hit Overguard first (no faction row, armor or Viral), then shields (Toxin skips them), then health, and every Heat proc refreshes all Heat stacks.${status.filter((s) => s.dotCapped).map((s) => ' ' + s.type + ' keeps at most ' + s.dotCapped + ' instances ticking (a new one replaces the oldest), so its DoT DPS is held to ' + n(s.dotDps, 2) + ' instead of ' + n(s.dotPerProc * s.perSec, 2) + '.').join('')}${status.filter((s) => s.blastH > 0).map((s) => ' Blast: every proc detonates on its own ' + n(s.duration, 2) + ' s after its hit for 0.3 x the seed (the modded base with the crit average, no faction and no elemental damage; lab U45: 300 after an Impact 1000 hit of 1813), reduced by armor like the hit (900 armour: 144), with no extra shield multiplier and with the sniper combo of the hit (measured, FINDINGS E38, E40; FORMULAS F43): ' + n(s.tick, 3) + ' on health per proc. Stacks are not merged into a bigger blast: the game data\'s 10-stack and death explosion is radial and skips the target that holds the stacks (RadialDamageIgnoreSelf), so it is not counted. Assumed: the 1.5 s delay grows with status duration like other procs, and procs beyond 10 live stacks still detonate.').join('')} Total DoT DPS on health = <code>${n(dotDps, 2)}</code>.`);

  /* 13 kill: shot by shot. Shots leave at chargeT, then every 1 / eff; an empty magazine makes the next shot wait reloadGap instead.
     Each shot carries the expected per-shot damage; Overguard, then shield, then health (Toxin skips shields); the part of a shot that is not needed for one pool carries to the next.
     DoT ramps up: every shot that lands adds, for each DoT status type, dotPerProc x procs per shot (scaled by that shot's expected hits against hitsExp) spread evenly over the status duration from the shot time
     (a continuous stand-in for the ticks). Ticks go to Overguard, then shields (Toxin skips them), then health; a Heat proc refreshes the timer of every Heat stack. The rate is constant between events (shots and expiries), so the kill can fall between two shots and is solved on the right segment.
     Over a long fight the rate reaches the steady-state dotDps; a short fight only sees the procs stacked so far. */
  let ttk = 0, shotsToKill = 0, valid = true, reloadsDone = 0, killT = 0;
  const magBreaks = [];
  /* what the breakdown draws: the pools after sampled shots (thinned to at most 240 points) and the moments a pool ran out */
  const timeline = { points: [], marks: [], stride: 1 };
  const HPn = sc.health, SHn = sc.shield, OGn = sc.overguard;
  const MAX_SHOTS = 1e6, MAX_TIME = 1e5;
  const vOf = (h) => { const k = ms > 0 && inRange ? h / ms : 0; return { hits: ms > 0 && inRange ? h : 0, hp: hpK * hitFactor * shotFactor * k * stAvg, sh: shK * hitFactor * shotFactor * k * stAvg, og: ogK * hitFactor * shotFactor * k * stAvg, tox: toxHp * hitFactor * shotFactor * k * stAvg }; };
  const vSel = vOf(hitsExp);
  const vFirst = kohmFirst ? vOf(kohmFirst.hits) : vSel;
  /* the DoT statuses of this stack state: damage of one proc (spread over its duration) and procs per shot */
  const dotTypesOf = () => status.filter((s) => s.dotPerProc > 0 && s.perShot > 0 && s.duration > 0).map((s) => ({ type: s.type, perInst: s.dotPerProc / s.duration, shK: s.type === 'Toxin' ? 0 : s.shK || 0, ogK: s.ogK || 0, n: s.perShot, len: s.duration, cap: DOT_INSTANCE_CAP[s.type] || 0, blast: s.type === 'Blast', h: s.blastH || 0 }));
  /* lite: what one shot does against this stack state (the kill simulation asks this again for every new state) */
  if (lite) return { lite: { vSel, vFirst, dotTypes: dotTypesOf(), CC, CD, netArmor, heatStrip } };
  const baseState = { vSel, vFirst, dotTypes: dotTypesOf(), CC, CD, netArmor, heatStrip };
  const rampSamples = [];
  let rampInfo = null;
  if (!(eff > 0)) valid = false;
  else if (!(vSel.hp > 0 || vSel.tox > 0 || dotDps > 0)) valid = false;
  else if (OGn > 0 && !(vSel.og > 0) && !(dotDps > 0)) valid = false;
  else if (SHn > 0 && !(vSel.sh > 0) && !(vSel.tox > 0) && !(dotDps > 0)) valid = false;
  if (valid && OGn + SHn + HPn > 0 && dotDps <= 0) {
    /* quick exit for hopeless fights: the averaged estimate already needs more shots than the limit */
    const est = (OGn > 0 ? OGn / vSel.og : 0) + (SHn > 0 && vSel.sh > 0 ? SHn / vSel.sh : 0) + (HPn > 0 && vSel.hp > 0 ? HPn / vSel.hp : 0);
    if (est > MAX_SHOTS * 1.01) valid = false;
  }
  if (valid && OGn + SHn + HPn > 0) {
    let og = OGn, sh = SHn, hp = HPn, t = chargeT, tPrev = 0, inMag = 0, done = false;
    let ogGone = !(OGn > 0), shGone = !(SHn > 0);
    const poolsAt = (now, by) => {
      if (!ogGone && og <= 0) { ogGone = true; timeline.marks.push({ kind: 'overguard', t: now, by, shot: shotsToKill }); }
      if (!shGone && sh <= 0) { shGone = true; timeline.marks.push({ kind: 'shield', t: now, by, shot: shotsToKill }); }
    };
    const record = (now) => {
      if ((shotsToKill - 1) % timeline.stride) return;
      timeline.points.push({ t: now, shot: shotsToKill, og: Math.max(0, og), sh: Math.max(0, sh), hp: Math.max(0, hp) });
      if (timeline.points.length > 240) { timeline.points = timeline.points.filter((p) => ((p.shot - 1) / timeline.stride) % 2 === 0); timeline.stride *= 2; }
    };
    /* DoT pulses still running: {n procs, rH / rS / rO damage per second on health / shields / Overguard, end}; one pulse per DoT status type for every shot that landed (one shared pulse for Heat) */
    let pulses = [];
    /* The enemy's stack state builds up shot by shot in Auto mode (rampOn): baseline stacks (enemyMinStacks) from the start plus the weapon's own procs that are alive.
       Every shot asks rampEval(t) for the numbers of that state (memoized on a rounded state, one lite calculate() per new state). Manual mode and builds without own procs keep one fixed state. */
    const rampOn = model.enemy.auto === true && !(opts && opts.noRamp) && status.some((s) => s.perShot > 0 && s.duration > 0);
    let rampEval = null, rampSteadyEv = null;
    if (rampOn) {
      const trk = status.filter((s) => s.perShot > 0 && s.duration > 0).map((s) => ({ type: s.type, per: s.perShot, dur: s.duration, cap: s.max || Infinity, key: MIN_STACK_KEY[s.type] || null, base: B.minStacks[s.type] || 0, q: [], h: 0, sum: 0, steady: s.stacks }));
      const only = Object.keys(B.minStacks).filter((t) => !trk.some((k) => k.type === t) && B.minStacks[t] > 0).map((t) => ({ type: t, key: MIN_STACK_KEY[t] || null, base: B.minStacks[t], cap: capOf(t) || Infinity }));
      const allTrk = trk.concat(only);
      const heatTrk = trk.find((k) => k.type === 'Heat') || null;
      const baseHeat = B.minStacks.Heat || 0;
      const hStep = 0.5 * (1 + B.statusDuration), hFull = 4 * hStep;
      let hList = [], hHead = 0, hDone = 0, hProd = 1, tLast = -Infinity;
      const maxDur = Math.max(0, ...trk.map((k) => k.dur));
      const steadyT = chargeT + maxDur + (heatTrk ? hFull : 0) + interval + 1e-6;
      const R20 = (x) => Math.round(x * 20);
      const memo = new Map();
      /* one state: own = stacks of the weapon's own procs of that type, hs = Heat strip */
      const stateOf = (ownOf, hs) => {
        const stk = { viral: 0, corrosive: 0, magnetic: 0, cold: 0, puncture: 0 };
        let uq = 0;
        for (const k of allTrk) {
          const tot = Math.min(k.cap, k.base + (k.q ? ownOf(k) : 0));
          uq += Math.min(1, tot);
          if (k.key && k.key in stk) stk[k.key] = tot;
        }
        return { stk, uq, hs };
      };
      const evalState = (s) => {
        const a = R20(s.stk.viral), b = R20(s.stk.corrosive), c = R20(s.stk.magnetic), d = R20(s.stk.cold), e = R20(s.stk.puncture), f = R20(s.uq), g = Math.round(s.hs * 1000);
        const key = a + ',' + b + ',' + c + ',' + d + ',' + e + ',' + f + ',' + g;
        let r = memo.get(key);
        if (!r) {
          if (memo.size > 4000) memo.clear();
          r = calculate(model, { lite: true, state: { stacks: { viral: a / 20, corrosive: b / 20, magnetic: c / 20, cold: d / 20, puncture: e / 20 }, uniq: f / 20, heatStrip: g / 1000 } }).lite;
          memo.set(key, r);
        }
        return r;
      };
      const steadyState = () => stateOf((k) => k.steady, baseHeat > 0 ? 0.5 : (heatTrk ? 0.5 : 0));
      let frozen = null;
      rampEval = (t, out) => {
        if (frozen) { out.raw = frozen.raw; out.steady = true; return frozen.ev; }
        for (const k of trk) {
          while (k.h < k.q.length && k.q[k.h].end <= t + 1e-9) { k.sum -= k.q[k.h].n; k.h++; }
          if (k.h >= k.q.length) { k.q = []; k.h = 0; k.sum = 0; } else if (k.h > 512) { k.q = k.q.slice(k.h); k.h = 0; }
        }
        if (heatTrk && t - tLast > heatTrk.dur + 1e-9) { hList = []; hHead = 0; hDone = 0; hProd = 1; }   // Heat lapsed (a long reload): the strip starts again at the next proc (the 6 s decay back is not modelled)
        let hs = 0;
        if (baseHeat > 0) hs = 0.5;
        else if (heatTrk) {
          while (hHead < hList.length && t - hList[hHead].t >= hFull - 1e-9) { hDone += hList[hHead].w; hHead++; }
          if (hHead > 256) { hList = hList.slice(hHead); hHead = 0; }
          hs = 0.5 * hDone;
          for (let i = hHead; i < hList.length; i++) hs += hList[i].w * heatRampStrip(t - hList[i].t, B.statusDuration);
        }
        if (!reloading && t >= steadyT && (!heatTrk || baseHeat > 0 || hProd < 1e-3)) {
          const s = steadyState();
          frozen = { ev: evalState(s), raw: s };
          out.raw = s; out.steady = true; return frozen.ev;
        }
        const s = stateOf((k) => k.sum, hs);
        out.raw = s; out.steady = false;
        return evalState(s);
      };
      /* after the shot at t, its procs join the stacks (n = expected procs per shot scaled by the hits that landed) */
      rampEval.add = (t, scale) => {
        if (frozen) return;
        for (const k of trk) { const x = k.per * scale; if (x > 0) { k.q.push({ end: t + k.dur, n: x }); k.sum += x; } }
        if (heatTrk && baseHeat <= 0) {
          const q = Math.min(1, heatTrk.per * scale), w = hProd * q;
          if (w > 1e-12) hList.push({ t, w });
          hProd *= 1 - q;
        }
        tLast = t;
      };
      rampSteadyEv = () => { const s = steadyState(); return { ev: evalState(s), raw: s }; };
    }
    /* A capped type (Gas) keeps at most `cap` instances alive: a new pulse takes the instances it needs from the oldest pulses of its type. */
    const addPulse = (d, n, now) => {
      if (!(n > 0)) return;
      if (d.cap) {
        pulses = pulses.filter((p) => p.end > now);
        let over = pulses.filter((p) => p.type === d.type).reduce((a, p) => a + p.n, 0) + Math.min(n, d.cap) - d.cap;
        for (const p of pulses) {
          if (!(over > 1e-12)) break;
          if (p.type !== d.type) continue;
          const cut = Math.min(p.n, over), k = (p.n - cut) / p.n;
          p.n -= cut; p.rH *= k; p.rS *= k; p.rO *= k; over -= cut;
        }
        pulses = pulses.filter((p) => p.n > 1e-12);
        n = Math.min(n, d.cap);
      }
      const rH = n * d.perInst, rS = rH * d.shK, rO = rH * d.ogK;
      /* Heat stacks share one timer: a new proc joins the Heat still burning and refreshes all of it */
      const live = d.type === 'Heat' ? pulses.find((p) => p.type === 'Heat' && p.end > now) : null;
      if (live) { live.n += n; live.rH += rH; live.rS += rS; live.rO += rO; live.end = now + d.len; return; }
      pulses.push({ type: d.type, n, rH, rS, rO, skipSh: d.type === 'Toxin', end: now + d.len });
    };
    /* an instant amount (Blast) on Overguard, then shields, then health; o / s / h = the whole amount as it would land on each pool */
    const hitPools = (o, s, h) => {
      let frac = 1;
      if (og > 0) { if (!(o > 0)) return; const need = og / o; if (need >= frac) { og -= o * frac; return; } frac -= need; og = 0; }
      if (sh > 0) { if (!(s > 0)) return; const need = sh / s; if (need >= frac) { sh -= s * frac; return; } frac -= need; sh = 0; }
      hp -= h * frac;
    };
    /* Blast procs waiting to detonate: {n procs, h / hSh / hOg = one detonation on health / shields / Overguard, end}. Each proc detonates alone at its end;
       the duration is the same for every proc of a fight, so the list stays in end order. */
    let blasts = [];
    const addTimed = (ev) => { let i = blasts.length; while (i > 0 && blasts[i - 1].end > ev.end) i--; blasts.splice(i, 0, ev); };
    const addBlast = (d, cnt, now) => { if (cnt > 0) addTimed({ n: cnt, h: d.h, hSh: d.h * d.shK, hOg: d.h * d.ogK, end: now + d.len }); };
    /* Magnetic break (U45 lab, FINDINGS4 §3, FORMULAS F41): when a shot empties the shields or the Overguard while the target holds Magnetic stacks,
       D = max pool x k / 150, k = Magnetic stacks after the breaking shot's own procs (at most 10). The enemy takes one Electricity hit of D and a
       forced Electricity proc whose ticks are (D + 1) x 0.5: one with the break, then one per second, 6 ticks (x (1 + status duration)).
       Armour reduces the hit and the ticks (900 armour: x 0.4804); shields and Overguard, Grineer and Corpus behave the same.
       Auto mode counts the stacks the kill simulation has built up plus the breaking shot's expected procs; Manual mode uses the typed stacks.
       Assumed (not measured): Viral, vulnerability and a faction row other than neutral apply as to any Electricity damage, and status damage mods do not. */
    const magPer = (status.find((x) => x.type === 'Magnetic') || {}).perShot || 0;
    const eMod = typeModifier(col, 'Electricity'), eV = vulnOf('Electricity');
    const magBreak = (pool, max, now, scale, kBefore, steady) => {
      const k = Math.min(10, Math.max(0, kBefore) + (steady ? 0 : magPer * scale));
      const D = max * k / 150;
      if (!(D > 0)) return;
      const onH = eMod * DM * (1 + viral) * eV, onSh = eMod * (1 + magnetic) * eV, onOg = (1 + magnetic) * eV;
      const tick = (D + 1) * 0.5, nT = 6 * tickMult;
      hitPools((D + tick) * onOg, (D + tick) * onSh, (D + tick) * onH);
      for (let i = 1; i < nT; i++) { const w = Math.min(1, nT - i); addTimed({ n: w, h: tick * onH, hSh: tick * onSh, hOg: tick * onOg, end: now + i }); }
      magBreaks.push({ pool, max, k, D, hit: D * onH, tick, tickH: tick * onH, ticks: nT, t: now });
    };
    /* runs the DoT from `from` to `to` (constant between expiries and between pools running out); returns the kill time when health runs out on the way, else -1 */
    const runDot0 = (from, to) => {
      let cur = from;
      while (cur < to && pulses.length) {
        let rO = 0, rS = 0, rH = 0, nextEnd = Infinity;
        for (const p of pulses) {
          if (p.end < nextEnd) nextEnd = p.end;
          if (og > 0) rO += p.rO;
          else if (sh > 0 && !p.skipSh) rS += p.rS;
          else rH += p.rH;
        }
        let segEnd = Math.min(to, nextEnd), empties = 0;
        if (rO > 0 && cur + og / rO < segEnd) { segEnd = cur + og / rO; empties = 1; }
        if (rS > 0 && cur + sh / rS < segEnd) { segEnd = cur + sh / rS; empties = 2; }
        const dt = segEnd - cur;
        if (rH > 0 && rH * dt >= hp) return cur + hp / rH;
        if (empties === 1) og = 0; else og -= rO * dt;
        if (empties === 2) sh = 0; else sh -= rS * dt;
        hp -= rH * dt; cur = segEnd;
        if (empties) poolsAt(cur, 'dot');
        pulses = pulses.filter((p) => p.end > cur);
      }
      return -1;
    };
    /* the DoT pulses and the Blast detonations (instant, in the order they happen) from `from` to `to`; returns the kill time, else -1 */
    const runDot = (from, to) => {
      let cur = from;
      while (blasts.length && blasts[0].end <= to) {
        const b = blasts.shift();
        if (cur < b.end) { const kt = runDot0(cur, b.end); if (kt >= 0) return kt; cur = b.end; }
        hitPools(b.n * b.hOg, b.n * b.hSh, b.n * b.h);
        poolsAt(b.end, 'timed');
        if (og <= 0 && hp <= 1e-9) return b.end;
      }
      return runDot0(cur, to);
    };
    const rampOut = { raw: null };
    const sampleAt = opts && Array.isArray(opts.sampleAt) ? opts.sampleAt : [0, 1, 2];
    let sampleI = 0;
    while (shotsToKill < MAX_SHOTS && t <= MAX_TIME) {
      if ((pulses.length || blasts.length) && t > tPrev) {
        const kt = runDot(tPrev, t);
        if (kt >= 0) { killT = kt; done = true; break; }
      }
      tPrev = t; shotsToKill++;
      let cur = baseState;
      if (rampEval) {
        cur = rampEval(t, rampOut);
        while (sampleI < sampleAt.length && t >= sampleAt[sampleI] - 1e-9) {
          const rv = pat === 'kohm' && shotsToKill <= 4 ? cur.vFirst : cur.vSel;
          rampSamples.push({ t, shot: shotsToKill, stacks: Object.assign({}, rampOut.raw.stk), uniq: rampOut.raw.uq, heatStrip: rampOut.raw.hs, netArmor: cur.netArmor, hp: rv.hp, cc: cur.CC });
          sampleI++;
        }
      }
      const dotTypes = cur.dotTypes;
      const v = pat === 'kohm' && shotsToKill <= 4 ? cur.vFirst : cur.vSel;
      let frac = 1;
      const og0 = og, sh0 = sh, scale = hitsExp > 0 ? v.hits / hitsExp : 1;
      if (og > 0) {
        const need = og / v.og;
        if (need > frac) { og -= v.og * frac; frac = 0; } else { frac -= need; og = 0; }
      }
      if (frac > 0 && sh > 0) {
        if (v.sh > 0) {
          const need = sh / v.sh;
          if (need > frac) { sh -= v.sh * frac; hp -= v.tox * frac; frac = 0; } else { hp -= v.tox * need; frac -= need; sh = 0; }
        } else { hp -= v.tox * frac; frac = 0; }
      }
      if (frac > 0 && og <= 0 && sh <= 0) hp -= v.hp * frac;
      poolsAt(t, 'shot');
      if ((og0 > 0 && og <= 0) || (sh0 > 0 && sh <= 0)) {
        const kBefore = rampEval ? rampOut.raw.stk.magnetic : Number(st.magnetic) || 0, steady = rampEval ? !!rampOut.steady : true;
        if (og0 > 0 && og <= 0) magBreak('Overguard', OGn, t, scale, kBefore, steady);
        if (sh0 > 0 && sh <= 0) magBreak('shields', SHn, t, scale, kBefore, steady);
      }
      record(t);
      if (og <= 0 && hp <= 1e-9) { killT = t; done = true; break; }
      if (rampEval) rampEval.add(t, scale);
      if (v.hits > 0 && dotTypes.length) for (const d of dotTypes) { if (d.blast) addBlast(d, d.n * scale, t); else addPulse(d, d.n * scale, t); }
      inMag++;
      if (reloading && inMag >= magShots) { if (!reloadsDone) timeline.marks.push({ kind: 'reload', t, shot: shotsToKill, gap: reloadGap }); t += reloadGap; inMag = 0; reloadsDone++; } else t += interval;
    }
    if (!done) valid = false;
    else {
      const last = timeline.points[timeline.points.length - 1];
      if (!last || last.t < killT - 1e-9 || last.shot !== shotsToKill) timeline.points.push({ t: killT, shot: shotsToKill, og: 0, sh: Math.max(0, sh), hp: 0 });
      else { last.hp = 0; last.og = 0; }
      timeline.marks.push({ kind: 'kill', t: killT, shot: shotsToKill, by: killT > tPrev + 1e-9 ? 'dot' : 'shot' });
    }
    if (rampSteadyEv) {
      const sx = rampSteadyEv();
      rampInfo = { on: true, samples: rampSamples, steady: { t: null, stacks: Object.assign({}, sx.raw.stk), uniq: sx.raw.uq, heatStrip: sx.raw.hs, netArmor: sx.ev.netArmor, hp: sx.ev.vSel.hp, cc: sx.ev.CC } };
    }
  } else if (valid) { killT = 0; shotsToKill = 0; }
  ttk = killT + travel;
  T(`Kill (shot by shot): ${OGn > 0 ? 'Overguard ' + n(OGn, 0) + ' -> ' : ''}${SHn > 0 ? 'shield ' + n(SHn, 0) + ' -> ' : ''}health ${n(HPn, 0)}; the first shot leaves at ${n(chargeT, 3)} s, then every ${n(interval, 3)} s${reloading ? ', and after every ' + magShots + ' shots the next waits ' + n(reloadGap, 3) + ' s for the reload' : ''}. At the steady-state debuffs (the numbers shown as damage per shot, DPS, crit tiers and damage by type) each shot deals ${n(vSel.og, 3)} to Overguard, ${n(vSel.sh, 3)} to shields, ${n(vSel.hp, 3)} to health (${n(vSel.tox, 3)} Toxin skips shields); the kill simulation builds the debuffs up shot by shot instead (see the next line). DoT ramps up: each shot that lands adds its procs' damage spread over the status duration (ticks hit Overguard and shields too; Toxin skips shields; a Heat proc refreshes every Heat stack), so the rate reaches the steady ${n(dotDps, 2)} DPS on health only after about one duration of firing. ${valid ? 'Shots fired ' + shotsToKill + ', reloads ' + reloadsDone + ', kill time ' + n(killT, 3) + ' s, travel time ' + n(travel, 3) + ' s' : 'No kill within ' + MAX_SHOTS + ' shots or ' + MAX_TIME + ' s'}. Time to kill = <code>${valid ? n(ttk, 2) + 's' : 'n/a'}</code>, shots to kill = <code>${valid ? shotsToKill : 'n/a'}</code>.${heavy ? ' Time to kill is "if combo were kept" (heavy attacks spend combo).' : ''}`);

  if (magBreaks.length) {
    T(`Magnetic break (U45 lab, FINDINGS4; FORMULAS F41): ${magBreaks.map((b) => 'the ' + b.pool + ' (max ' + n(b.max, 0) + ') break at ' + n(b.t, 3) + ' s with ' + n(b.k, 2) + ' Magnetic stacks after the breaking shot, so D = max x ' + n(b.k, 2) + ' / 150 = ' + n(b.D, 2) + ': one Electricity hit of D (' + n(b.hit, 2) + ' on health) and ' + n(b.ticks, 2) + ' ticks of (D + 1) x 0.5 = ' + n(b.tick, 2) + ' (' + n(b.tickH, 2) + ' on health), the first with the break, then one per second').join('; ')}. Measured: 300,000 max shields, 1 stack: ticks 1001; 4 stacks: hit 8000, ticks 4001; 10 stacks: hit 20,000, ticks 10,001; 900 armour reduces hit and ticks like any damage (x 0.4804); shields and Overguard, Grineer and Corpus the same. Assumed: Viral, vulnerability and a non-neutral faction row apply as to other Electricity damage. Shields or Overguard emptied by DoT or Blast give nothing here (the lab broke them with hits).`);
  } else if ((SHn > 0 || OGn > 0) && valid) {
    T(`Magnetic break: none in this fight (${(status.find((x) => x.type === 'Magnetic') || {}).perShot > 0 || (Number(st.magnetic) || 0) > 0 ? 'the shields and Overguard were emptied by damage over time, not by a shot' : 'the target holds no Magnetic stacks'}). A shot that empties shields or Overguard with k Magnetic stacks on the target adds an Electricity hit of max x k / 150 and 6 ticks of (that + 1) x 0.5 (U45 lab, F41).`);
  }

  if (rampInfo) {
    const sd = (x) => {
      const parts = [];
      const nm = { viral: 'Viral', corrosive: 'Corrosive', magnetic: 'Magnetic', cold: 'Cold', puncture: 'Puncture' };
      for (const k of Object.keys(nm)) if (x.stacks[k] > 0) parts.push(nm[k] + ' ' + n(x.stacks[k], 2));
      if (x.heatStrip > 0) parts.push('Heat armor strip ' + n(x.heatStrip * 100, 1) + '%');
      parts.push(n(x.uniq, 2) + ' different statuses');
      return parts.join(', ');
    };
    const rows = rampInfo.samples.map((x) => (x.shot === 1 ? 'first shot' : 'shot ' + x.shot + ' at ' + n(x.t, 2) + ' s') + ': ' + sd(x) + ', health damage per shot ' + n(x.hp, 3) + ', crit chance ' + n(x.cc * 100, 1) + '%');
    rows.push('steady state: ' + sd(rampInfo.steady) + ', health damage per shot ' + n(rampInfo.steady.hp, 3) + ', crit chance ' + n(rampInfo.steady.cc * 100, 1) + '%');
    T(`Debuff build-up (Auto mode, kill simulation only; damage per shot, DPS, crit tiers and damage by type stay steady-state): the enemy starts with the baseline stacks (minimum stacks set by buffs) and each landed shot adds its expected procs, each alive for its status duration, up to the stack limits; stack-dependent bonuses are interpolated between whole stack counts, and the number of different statuses is the sum over types of min(1, stacks). Heat strips armor 0 / 15.9 / 29.3 / 40.5 / 50% at steps of ${n(0.5 * (1 + B.statusDuration), 2)} s after the first Heat proc (expected value over the chance that it landed on each shot). A DoT proc takes the debuffs of the shot that applied it. Tau's status chance stays steady-state. ${rows.join('; ')}.`);
  } else {
    T(`Debuffs in the kill simulation: ${model.enemy.auto === true ? 'the weapon applies no statuses, so the enemy keeps its baseline stacks' : 'Manual mode, the stacks you typed are on the enemy from the first shot'} (no build-up). Damage per shot, DPS, crit tiers and damage by type are steady-state values.`);
  }

  /* arsenal view (no enemy) */
  const arsenal = {
    damage: Q, cc: B.ccSetV != null ? B.ccSetV : ccBaseTotal * (1 + ccRel), cd: cdBase * (1 + B.cd) * cdMulP + B.cdAbs, sc: (baseSC0 + derivedSC) * scMulti,   // derived base status chance counts like derived base crit chance (audit F29; derivedSC needs CC, which is known by now)
    ms, fr: modFR, mag, reload: reloadTime, effFR: eff,
    heavyEff: B.set.heavyEfficiency != null ? B.set.heavyEfficiency : B.heavyEfficiency, comboDur: B.comboDuration, comboDurPct: B.comboDurationPct, comboDurTotal: (5 + B.comboDuration) * (1 + B.comboDurationPct),
    initialCombo: B.initialCombo, punchThrough: B.punchThrough, ammoEff, shotsPerMag, infiniteAmmo
  };

  /* the stance result: active = the combo is in use; note = the sentence for the rail */
  const stance = {
    active: !!ST, name: ST ? (stIn.stance || '') : '', key: ST ? (stIn.combo.key || '') : '', comboName: ST ? (stIn.combo.name || '') : '',
    duration: ST ? stIn.combo.duration : null, hitCount: ST ? ST.count : 0, direct: ST ? ST.direct : 0, avgMult: ST ? ST.avg : 1,
    hitsPerSec: ST ? eff : null, typeF: ST ? ST.typeF : {}, forcedPerHit: ST ? ST.forcedPerHit : {}, ignoredProcs: ST ? ST.ignored : [],
    dpsFactor: ST && hpPerProj > 0 ? hpK / hpPerProj * stAvg : 1,
    note: !isMelee ? '' : ST ? '' : !stPlain ? 'Heavy, slide, slam and Incarnon attacks keep the plain model: hit x attack speed.' : stIn && stIn.none ? 'No stance combo chosen: hits at listed attack speed.' : 'No combo length in the wiki data: hits at listed attack speed.'
  };

  return {
    heavy, forcedRows, raw, rows: allRows, status, tiers, B, S, Q, Btot, BaseMult, F, fac, sepMult, kindMult, shotFactor, sepEff, coShare, CC, CCe, CD, HS, headMult, hitAvg, bodyAvg, headAvg, head,
    ms, projectiles, perShotHp, perShotSh, perShotOg, hpPerProj, burstDPS, sustDPS, effFR: eff, mode, uptime, mag, reloadTime, shotsPerMag,
    SC, scAbs, tauSC, ccAbs, cdAbs, dotDps, ttk: valid ? ttk : null, shotsToKill: valid ? shotsToKill : null,
    enemy: sc, netArmor, DR, DM, viral, magnetic, magBreaks, timeline, vulnAll, arsenal, comboMult, trace, quant, immune: Array.from(immune),
    perProjectileHealthAvg: hpPerProj * hitFactor, dotInfo, slots, secondary: sec, physUse,
    engage: { stats: engStats, dist, tgtR, spState, pattern: pat, falloff: FOd, fS, rangeM, inRange, travel, theta: hcSel.theta, thetaP: hcSel.thetaP, c: hcSel.c, p: hcSel.p, q: hcSel.q, rho, rhoBase, rhoDefault, pellets, recoilOn, hitsExp, hitScale, kohmFirst: kohmFirst ? kohmFirst.hits : null },
    stance, perShotHpC,
    isAoE, slide, cdSpecial, baseQ, galv, coAdd, reloadTimeBase, coldCap, frLocked, infiniteAmmo, cpStrip: cpTotal, ogUp,
    ramp: rampInfo, hitsExp, hitScale, falloff: FOd.f, travel, reloads: reloadsDone, reloadsCounted: countReloads && !ignReload, ignReload, ignFR, magShots, reloadGap
  };
}

/* number formatting */
function fmtNum(x, d) {
  if (x == null || !isFinite(x)) return '-';
  const ax = Math.abs(x);
  if (d == null) d = ax >= 1000 ? 0 : ax >= 100 ? 1 : ax >= 10 ? 2 : 3;
  const s = x.toFixed(d);
  return d > 0 ? s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') : s;
}

