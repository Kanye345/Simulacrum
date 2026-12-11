'use strict';
// Moved unchanged from the calculator's single page (lines 1204 to 1750): the rules around the data. No DOM.

/* =====================================================================
   DATA HELPERS (pure)
   ===================================================================== */
const STAT_LABEL = {
  base: 'Damage', flatBase: 'Base damage (flat)', mult: 'Separate damage multiplier', multishotShotMult: 'Damage of extra multishot shots',
  cc: 'Critical chance', baseCC: 'Base critical chance', ccAbs: 'Critical chance (flat, after mods)', ccAbsHeadshot: 'Critical chance on headshots (flat)',
  ccCombo: 'Critical chance per combo multiplier above 1', ccWeakPoint: 'Weak point critical chance', ccBodyshotMult: 'Critical chance multiplier on body hits', slideCC: 'Critical chance on slide attacks',
  cd: 'Critical damage', baseCD: 'Base critical damage', cdAbs: 'Critical damage (flat)', cdMult: 'Critical damage', critTierUp: 'Chance to raise a crit by one tier',
  sc: 'Status chance', baseSC: 'Base status chance', scAbs: 'Status chance (flat)', scCombo: 'Status chance per combo multiplier above 1', statusVuln: 'Status chance against the target',
  statusDuration: 'Status duration', statusDamage: 'Status damage', slashOnCrit: 'Chance to apply Slash on crit',
  ms: 'Multishot', msBase: 'Base multishot (flat, added before the multishot mods)', multishotShotFlat: 'Flat damage of each extra multishot projectile', infiniteAmmo: 'Infinite ammo', frLock: 'Fire rate cannot be modified',
  baseNonCrit: 'Damage on non-critical hits', comboDurationPct: 'Combo duration (percent)', fr: 'Fire rate / attack speed', attackSpeed: 'Attack speed', reload: 'Reload speed', mag: 'Magazine', magFlat: 'Magazine (flat rounds)',
  chargeRate: 'Charge rate', windUpSpeed: 'Heavy attack wind-up speed', ammoEfficiency: 'Ammo efficiency', punchThrough: 'Punch through',
  weakPoint: 'Weak point damage (x1.5 on heads)', headshotMult: 'Headshot damage', combo: 'Combo multiplier', initialCombo: 'Initial combo', comboDuration: 'Combo duration',
  heavyEfficiency: 'Heavy attack efficiency', heavyDamage: 'Heavy attack damage', slamDamage: 'Slam damage', finisherDamage: 'Finisher damage',
  coPerStatus: 'Damage per status type', vuln: 'Damage vulnerability (multiplicative)', vulnAdd: 'Damage vulnerability (additive)',
  armorStrip: 'Armor removed', armorStripFlat: 'Armor removed (flat)', corrosionMaxStacks: 'Extra Corrosive stacks', punctureMaxStacks: 'Extra Puncture stacks', strength: 'Ability strength', strengthMult: 'Ability strength (multiplier)', strengthSelf: 'Ability strength (this ability only)',
  abilityDamage: 'Ability damage', info: 'Info', ccSet: 'Critical chance set to (ignores all other modifiers)', statusDamageMult: 'Status damage multiplier (every DoT tick)',
  accuracy: 'Accuracy (less spread)', projSpeed: 'Projectile speed', blastRadius: 'Blast radius',
  recoil: 'Weapon recoil (less reticle drift)', beamRange: 'Beam range (flat metres)', beamRangePct: 'Beam range'
};
const NON_PCT = new Set(['flatBase', 'magFlat', 'initialCombo', 'punchThrough', 'comboDuration', 'baseCD', 'cdAbs', 'cdMult', 'ccBodyshotMult', 'combo', 'armorStripFlat', 'corrosionMaxStacks', 'punctureMaxStacks', 'weakPoint', 'beamRange', 'msBase', 'multishotShotFlat', 'infiniteAmmo', 'frLock']);
/* NON_PCT stats that are multipliers: shown as xN (King's Gambit: x0). */
const MULT_STATS = new Set(['cdMult', 'ccBodyshotMult']);
function statLabel(s) {
  if (s.startsWith('physical:')) return s.slice(9) + ' damage';
  if (s.startsWith('elementAdd:')) return s.slice(11) + ' damage (added, never combines)';
  if (s.startsWith('element:')) return s.slice(8) + ' damage';
  if (s.startsWith('extraHit:')) return s.slice(9) === 'Weapon' ? 'Extra hit of the weapon’s own damage' : 'Extra ' + s.slice(9) + ' hit';
  if (s.startsWith('forcedProc:')) return s.slice(11) + ' proc per hit';
  if (s.startsWith('statusDamage:')) return s.slice(13) + ' status damage';
  if (s === 'vuln:Finisher') return 'Vulnerability to Finisher attacks (multiplicative)';
  if (s.startsWith('vulnAdd:')) return s.slice(8) + ' vulnerability (additive, joins the additive group)';
  if (s.startsWith('vuln:')) return s.slice(5) + ' vulnerability';
  if (s.startsWith('convert:')) return 'Weapon physical damage converted to ' + s.slice(8);
  if (s.startsWith('enemyMinStacks:')) return 'Enemy ' + s.slice(15) + ' stacks (at least)';
  if (s.startsWith('faction:')) return 'Damage to ' + (s.slice(8) === '*' ? 'the enemy' : s.slice(8));
  if (s === 'faction') return 'Faction damage';
  return STAT_LABEL[s] || s;
}
const TAG_NAMES = { FREEZE: 'Cold', FIRE: 'Heat', POISON: 'Toxin', SENTIENT: 'Tau', RADIANT: 'Void' };
function descText(raw) {
  return String(raw || '')
    .replace(/<DT_([A-Z]+)_COLOR>(?=[A-Za-z])/g, '')
    .replace(/<DT_([A-Z]+)_COLOR>/g, (m, k) => TAG_NAMES[k] || (k.charAt(0) + k.slice(1).toLowerCase()))
    .replace(/<[^>]*>/g, '')
    .replace(/\r\n?/g, '\n').trim();
}
/* Shown as a plain number (not a percent): the NON_PCT stats and the enemy stack minimums. */
function isPct(stat) { return !(NON_PCT.has(stat) || String(stat).indexOf('enemyMinStacks:') === 0); }
/* e (optional): the effect itself; an effect with set: true sets the value instead of adding to it (Overhand: "set to 20%"). */
function fmtStatValue(stat, v, e) {
  if (v == null || !isFinite(v)) return '?';
  if (MULT_STATS.has(stat)) return 'x' + fmtNum(v);
  if (stat === 'beamRange') return (v > 0 ? '+' : '') + fmtNum(v) + ' m';
  if (stat === 'infiniteAmmo') return v > 0 ? 'on' : 'off';
  if (stat === 'frLock') return v > 0 ? 'locked' : 'off';
  if (e && e.set) return 'set to ' + (isPct(stat) ? fmtNum(v * 100) + '%' : fmtNum(v));
  if (!isPct(stat)) return (v > 0 ? '+' : '') + fmtNum(v);
  if (stat === 'ccSet') return fmtNum(v * 100) + '%';
  if (stat === 'mult') return 'x' + fmtNum(1 + v, 3);
  return (v > 0 ? '+' : '') + fmtNum(v * 100) + '%';
}

/* ---------- weapon scope ---------- */
const GREY_ONLY = ['amp', 'operator', 'exalted', 'kitgun', 'zaw'];
/* Tokens a buff's `appliesTo` is matched against: slot, class and a few tags. Kitgun and Zaw never match (modular weapons are not in the data). */
function weaponTokens(w) {
  const t = new Set(), cls = w.class || '', slot = w.slot;
  const tags = (w.tags || []).map((x) => String(x).toUpperCase());
  if (slot) t.add(slot);
  if (cls === 'Exalted Weapon') t.add('exalted');
  if (slot === 'primary') {
    if (cls === 'Shotgun') t.add('shotgun'); else t.add('rifle');
    if (cls === 'Sniper Rifle') t.add('sniper');
    if (cls === 'Bow') t.add('bow');
  } else if (slot === 'secondary') {
    t.add('pistol');
    if (/Shotgun/.test(cls)) t.add('shotgun');
  } else if (slot === 'melee') {
    if (cls === 'Glaive' || tags.indexOf('THROWN') >= 0) t.add('thrown');
    if (cls === 'Heavy Blade') t.add('heavyblade');
    if (cls === 'Hammer') t.add('hammer');
  } else if (slot === 'companion') {
    if (cls === 'Rifle') t.add('rifle');
    if (cls === 'Sniper Rifle') { t.add('rifle'); t.add('sniper'); }
    if (cls === 'Shotgun') t.add('shotgun');
    if (cls === 'Pistol') t.add('pistol');
  }
  if (tags.indexOf('BEAM') >= 0) t.add('beam');
  if (w.reloadStyle === 'Regenerate') t.add('battery');   // battery weapons (Haalvu, Flux Rifle, ...): Primary Plated Round cannot be equipped on them (Update 45)
  return t;
}
function weaponInfo(w) {
  const cls = w.class || '', slot = w.slot;
  let types = [];
  if (slot === 'primary') {
    if (cls === 'Shotgun') types = ['Shotgun', 'Primary'];
    else if (cls === 'Sniper Rifle') types = ['Rifle', 'Primary', 'Sniper'];
    else if (cls === 'Bow') types = ['Rifle', 'Primary', 'Bow'];
    else if (cls === 'Rifle') types = ['Rifle', 'Primary', 'Assault Rifle'];
    else types = ['Rifle', 'Primary'];
  } else if (slot === 'secondary') {
    types = ['Pistol', 'Secondary'];   // Shotgun Sidearm and Dual Shotguns included: they take Pistol mods only
  } else if (slot === 'melee') {
    types = ['Melee'];
    if (cls === 'Glaive') types.push('Thrown Melee');
  } else if (slot === 'archgun') types = ['Archgun'];
  else if (slot === 'archmelee') types = ['Archmelee'];
  else if (slot === 'companion') {
    /* sentinel and robotic weapons take the normal mods of their class (minus SENTINEL_WEAPON-tagged mods); beast claws take Claws mods */
    if (cls === 'Claws (Beast)') types = ['Claws'];
    else if (cls === 'Rifle') types = ['Rifle', 'Assault Rifle'];
    else if (cls === 'Sniper Rifle') types = ['Rifle', 'Sniper'];
    else if (cls === 'Shotgun') types = ['Shotgun'];
    else if (cls === 'Pistol') types = ['Pistol'];
    else types = ['Melee'];
  }
  return {
    types, tokens: weaponTokens(w), cTags: (w.tags || []).map((x) => String(x).toUpperCase()),
    isBow: cls === 'Bow', isMelee: slot === 'melee' || slot === 'archmelee'
  };
}
/* Does a weapon mod fit this weapon? Augments name their weapons; everything else needs the right type and no incompatible weapon tag. */
function modFits(m, w, info) {
  if (m.weapons) return m.weapons.indexOf(w.name) >= 0;
  if (info.types.indexOf(m.type) < 0) return false;
  if (m.incompTags && m.incompTags.some((t) => info.cTags.indexOf(t) >= 0)) return false;
  return true;
}
/* 'yes' | 'grey' (amp, operator, exalted, kitgun, zaw only) | 'hide' */
function entryFit(entry, tokens, cls) {
  const ex = entry.excludes || [];
  for (const x of ex) {
    if (tokens.has(x)) return 'hide';
    if (/^non heavy blade/i.test(x) && !(tokens.has('heavyblade') || tokens.has('hammer'))) return 'hide';
  }
  const ap = entry.appliesTo && entry.appliesTo.length ? entry.appliesTo : ['all'];
  if (ap.indexOf('all') >= 0) return 'yes';
  if (ap.some((x) => tokens.has(x))) return 'yes';
  if (ap.every((x) => GREY_ONLY.indexOf(x) >= 0)) return 'grey';
  return 'hide';
}
function effectFits(e, tokens) {
  const ap = e.appliesTo;
  if (!ap || !ap.length || ap.indexOf('all') >= 0) return true;
  return ap.some((x) => tokens.has(x));
}

/* ---------- entry analysis and expansion ---------- */
const COND_KINDS = ['aim', 'heavy', 'slam', 'slide', 'head', 'aimhead'];
const WEAK_RE = /head\s?shot|weak\s?-?point/;
const NOT_WEAK_RE = /non-?\s?weak|not a weak|double on weak/;
function condKind(text, key) {
  if (key && COND_KINDS.indexOf(key) >= 0) return key;
  const s = String(text || '').toLowerCase();
  /* Compound "On Weak Point Hit, while aiming" / "On Weak Point Kill, while aiming" (Galvanized Scope, Crosshairs; Update 44.0 weak point standardization): needs Aiming AND a weak point hit.
     Hit location Head stands for the weak point hit; the condition's own tick says "a weak point hit has landed". "aim gliding" has no auto kind; "On Ability Cast ... while aiming" (Catalyzer Link: condKey aim) is plain aim. */
  if (/glid/.test(s)) return null;   // "aim gliding" is aiming while airborne: a compound condition, a manual tick like "While airborne"
  if (/\baim/.test(s) && WEAK_RE.test(s) && !NOT_WEAK_RE.test(s)) return 'aimhead';
  if (/\baim/.test(s)) return 'aim';
  if (/heavy attack/.test(s)) return 'heavy';
  if (/slam/.test(s)) return 'slam';
  if (/slid/.test(s)) return 'slide';
  if (/head\s?shot|weak\s?-?point/.test(s) && !/non-?\s?weak|not a weak|double on weak/.test(s)) return 'head';   // "On Headshot", "On Weak Point Hit", "Headshot kill": on while Hit location is Head
  return null;
}
const AUTO_LABEL = { aim: 'the Aiming toggle', heavy: 'heavy attacks', slam: 'slam attacks', slide: 'slide attacks', head: 'Hit location Head', aimhead: 'Aiming together with Hit location Head' };
const NO_STRENGTH_SCALE = new Set(['strength', 'strengthMult', 'strengthSelf']);
/* Describes how an entry's effects are gated: condition toggles, stack inputs, extra inputs. Cached on the entry. */
function isCondOverload(e, entry) { return e.stat === 'coPerStatus' && !!(e.co || (entry && entry.name === 'Condition Overload')); }
function analyze(entry) {
  if (entry._an) return entry._an;
  const effs = entry.effects || [];
  /* An augment never changes how the base effects are gated: only effects without `aug` decide perEff. */
  const perEff = effs.some((e) => e && !e.aug && (e.condition || e.conditional === true || e.maxStacks != null));
  const an = { perEff, fx: [], conds: [], stacks: [], head: null, setMax: 1, hasRL: false, hasPerStatus: false, hasPunc: false, derived: false, info: false };
  const condSeen = new Map(), stackSeen = new Map();
  /* Records which augment an item of conds or stacks belongs to: aug is the first key, augs all of them; a use by a base effect makes it a base item. */
  const own = (seen, list, id, item, aug) => {
    const known = seen.get(id);
    if (!known) { item.aug = aug; item.augs = aug ? [aug] : []; seen.set(id, item); list.push(item); return item; }
    if (!aug) { known.aug = null; known.augs = []; } else if (known.aug && known.augs.indexOf(aug) < 0) known.augs.push(aug);
    return known;
  };
  effs.forEach((e, j) => {
    if (!e) return;
    if (e.stat === 'info') { an.info = true; return; }
    if (e.setLevel > an.setMax) an.setMax = e.setLevel;
    const aug = e.aug || null;
    let cond = null;
    /* Condition Overload (and Cull the Weak, flagged co) counts every status with no condition or stacks; the Galvanized mods keep their "On Kill" condition and kill stacks (Galvanized Aptitude: stacks up to 2x). */
    if (!isCondOverload(e, entry)) {
      if (aug) cond = e.condition ? e.condition : null;
      else if (perEff) cond = e.condition ? e.condition : (e.conditional === true ? (entry.condition || 'Conditional') : null);
      else cond = entry.conditional === true ? (entry.condition || 'Conditional') : null;
    }
    const kind = cond ? condKind(cond, e.condKey) : null;
    if (cond) own(condSeen, an.conds, cond, { text: cond, kind }, aug);
    let stack = null;
    const noStack = e.flat || e.perStatusType || e.perPunctureStatus || isCondOverload(e, entry) || (e.value == null && e.perMeterRadiusLost != null);
    if (!noStack) {
      if (e.maxStacks != null) stack = { label: e.stackLabel || 'stacks', max: e.maxStacks, def: null };
      else if (e.perUnit) stack = { label: String(e.perUnit), max: null, def: 1 };
      else if (e.perShell) stack = { label: 'shells loaded', max: null, def: 1 };
      else if (!aug && !perEff && (entry.maxStacks != null || entry.scaling === 'stacks') && !(e.scaling === 'none' || e.scaling === 'duration' || e.scaling === 'range')) stack = { label: entry.stackLabel || 'stacks', max: entry.maxStacks != null ? entry.maxStacks : null, def: null };
      if (stack) {
        stack.key = 'k:' + stack.label + '|' + stack.max;
        /* a set bonus (setOf): the typed stacks count the Warframe pieces of the set, default 0; the equipped weapon pieces are added in expandEntry */
        if (stack.def == null) stack.def = entry.setOf ? 0 : (stack.max == null || entry.source === 'aura' || entry.source === 'shard') ? 1 : stack.max;
        stack = own(stackSeen, an.stacks, stack.key, stack, aug);
      }
    }
    if (e.value == null && e.perMeterRadiusLost != null) an.hasRL = true;
    if (e.perStatusType) an.hasPerStatus = true;
    if (e.perPunctureStatus) an.hasPunc = true;
    if (e.derivedFrom) an.derived = true;
    const pct = isPct(e.stat);
    if (!an.head && (typeof e.value === 'number' || typeof e.value === 'string') && e.value !== 0) an.head = { j, pct, stat: e.stat };
    an.fx.push({ e, j, cond, kind, stack, aug });
  });
  entry._an = an;
  return an;
}
/* ---------- choices (entry.choices: [{key, label, options, default}]; effect.when: {key: option | [options]}) ---------- */
function choiceOf(entry, st, key) {
  const c = (entry.choices || []).find((x) => x.key === key);
  if (!c || !c.options || !c.options.length) return null;
  const v = st && st.ch ? st.ch[key] : undefined;
  if (v != null && c.options.indexOf(v) >= 0) return v;
  if (c.default != null && c.options.indexOf(c.default) >= 0) return c.default;
  return c.options[0];
}
/* Is this augment of an entry switched on in the row state? (st.aug[key] === true) */
const augOn = (st, key) => !!(st && st.aug && st.aug[key] === true);
/* The augments of an entry that are on. */
function activeAugments(entry, st) {
  return (entry.augments || []).filter((a) => augOn(st, a.key));
}
/* The augment of an entry by key, or null. */
const augmentOf = (entry, key) => (entry.augments || []).find((a) => a.key === key) || null;
/* Does this effect apply with the augments and chosen options? An effect with `aug` needs that augment on, one with `augOff` needs it off; then every key in `when` must match (AND). */
function whenOk(e, entry, st) {
  if (e.aug != null && !augOn(st, e.aug)) return false;
  if (e.augOff != null && augOn(st, e.augOff)) return false;
  if (!e.when) return true;
  for (const key of Object.keys(e.when)) {
    const need = e.when[key], got = choiceOf(entry, st, key);
    if (got == null) return false;
    if (Array.isArray(need) ? need.indexOf(got) < 0 : need !== got) return false;
  }
  return true;
}
/* Replace {key} in a stat name by the chosen option. */
function resolveStat(stat, entry, st) {
  if (stat.indexOf('{') < 0) return stat;
  return stat.replace(/\{(\w+)\}/g, (m, key) => { const v = choiceOf(entry, st, key); return v == null ? m : v; });
}
/* " (Viral, Sniper rifle)" after an entry name; every choice is listed, defaults included (a choice of an augment only while it is on), then "+ <augment>" for each augment that is on. */
function choiceText(entry, st, ctx) {
  const bits = (entry.choices || []).filter((c) => !c.aug || augOn(st, c.aug)).map((c) => choiceOf(entry, st, c.key));
  for (const a of activeAugments(entry, st)) bits.push('+ ' + a.name);
  if (ctx && st && st.who === 'ally' && hasStrengthEffect(entry, st)) bits.push('ally ' + fmtNum(casterStrength(entry, st, ctx) * 100) + '%');
  return bits.length ? ' (' + bits.join(', ') + ')' : '';
}
/* The scaling of one effect: its own, else the entry's. */
function effScaling(e, entry) { return e.scaling || entry.scaling; }
/* Does ability strength multiply this effect? (own scaling 'strength', or no own scaling and alsoScalesWith strength) */
function strengthScaled(e, entry, stat) {
  if (NO_STRENGTH_SCALE.has(stat) || stat.indexOf('forcedProc:') === 0) return false;
  return effScaling(e, entry) === 'strength' || (!e.scaling && entry.alsoScalesWith === 'strength');
}
/* A buff of a strength-type stat (Provoke, Symphony of Mercy, Brightbonnet) is scaled by the caster's strength when it carries its own cap or says scaling: 'strength' (the cap is then reached at the stated strength). Parasitic Link and Arcane Crepuscular stay fixed. */
function strengthBuffScaled(e, entry, stat) {
  return stat === 'strength' && (e.cap != null || e.scaling === 'strength');
}
/* Does any effect that applies with the chosen options scale with ability strength? */
function hasStrengthEffect(entry, st) {
  return (entry.effects || []).some((e) => e && e.stat !== 'info' && whenOk(e, entry, st) && strengthScaled(e, entry, resolveStat(e.stat, entry, st)));
}
/* Strength that applies to an entry: when an ally casts it, the row's own ally strength (st.as, in %) or else the default ally strength; otherwise the total. The entry's own strengthMult never scales its own values. */
function casterStrength(entry, st, ctx) {
  const s = st || {};
  let strength;
  if (s.who === 'ally') strength = (typeof s.as === 'number' && isFinite(s.as)) ? s.as / 100 : (ctx.allyStrength == null ? 1 : ctx.allyStrength);
  else strength = ctx.strength == null ? 1 : ctx.strength;
  if (s.who !== 'ally') {
    let own = 1, scaling = 0;
    for (const fx of analyze(entry).fx) {
      if (fx.e.stat !== 'strengthMult' || typeof fx.e.value !== 'number' || !whenOk(fx.e, entry, s) || (fx.cond && !condActive(fx.kind, fx.cond, s, ctx))) continue;
      if (fx.e.scalesWithStrength) scaling += fx.e.value; else own *= 1 + fx.e.value;
    }
    if (own !== 1 && own > 0) strength /= own;
    /* a strengthMult that scales with strength (Parasitic Link) is total = pre x (1 + v x pre), where pre is the strength before it: solve v x pre^2 + pre - total = 0 (other multipliers of that kind are not expected) */
    if (scaling !== 0 && strength > 0) {
      const disc = 1 + 4 * scaling * strength;
      if (disc >= 0) strength = Math.abs(scaling) < 1e-12 ? strength : (Math.sqrt(disc) - 1) / (2 * scaling);
    }
  }
  /* strengthSelf: Ability Strength that only this entry's own effects get (The Relentless Lost: +35% per stack for The Lost alone), added to the caster's strength */
  for (const fx of analyze(entry).fx) {
    if (fx.e.stat !== 'strengthSelf' || typeof fx.e.value !== 'number' || !whenOk(fx.e, entry, s) || (fx.cond && !condActive(fx.kind, fx.cond, s, ctx))) continue;
    strength += fx.e.value * (fx.stack ? stackCount(fx.stack, s) : 1);
  }
  return strength;
}
function resolveValue(e, entry, weaponName) {
  const v = e.value;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  if (typeof v === 'string') {
    const vv = entry.variants && weaponName ? entry.variants[weaponName] : null;
    if (vv && typeof vv[v] === 'number') return vv[v];
  }
  return null;
}
/* The first numeric effect that applies with the chosen options (st), used by the value override. */
function headlineOf(entry, weaponName, st) {
  const an = analyze(entry);
  for (const fx of an.fx) {
    const e = fx.e;
    if (!whenOk(e, entry, st)) continue;
    if (!((typeof e.value === 'number' || typeof e.value === 'string') && e.value !== 0)) continue;
    const v = resolveValue(e, entry, weaponName);
    if (v == null || v === 0) return null;
    const stat = resolveStat(e.stat, entry, st);
    return { value: v, pct: isPct(stat), stat, e };
  }
  return null;
}
/* The headline value as the game shows it: at the caster's strength (a scalesWhole value scales as a whole). The placeholder of the Value override field. */
function headlineShown(entry, hl, st, ctx) {
  if (!hl || !strengthScaled(hl.e, entry, hl.stat) || !ctx) return hl ? hl.value : 0;
  const sf = casterStrength(entry, st, ctx);
  return hl.e.scalesWhole ? (1 + hl.value) * sf - 1 : hl.value * sf;
}
/* Entries whose override is typed in the game's own format (the multiplier shown on the buff icon, e.g. 1.25x). */
function multOverride(entry, hl) { return !!(hl && entry.overrideAs === 'multiplier' && hl.stat === 'mult'); }
/* Number of stacked copies (Overdriver pads) when the row's stacking switch is on, else 1. */
function padCount(entry, st) {
  const ps = entry.powerStack;
  if (!ps || !st || !st.ps) return 1;
  const raw = (st.pn == null || st.pn === '' || !isFinite(Number(st.pn))) ? (ps.default == null ? 1 : ps.default) : Number(st.pn);
  return clamp(Math.round(raw), 1, ps.max == null ? 1 : ps.max);
}
function fmtMult2(x) { return fmtNum(Math.round(x * 100 + 1e-9) / 100, 2); }
/* Placeholder of the in-game multiplier field: 1 + value x the caster's strength. */
function multPlaceholder(entry, st, ctx) {
  const hl = headlineOf(entry, ctx.weaponName, st);
  if (!hl) return '';
  return fmtMult2(1 + hl.value * (strengthScaled(hl.e, entry, hl.stat) ? casterStrength(entry, st, ctx) : 1));
}
function stackCount(spec, st) {
  const raw = st && st.s ? st.s[spec.key] : undefined;
  let k = (raw == null || raw === '' || !isFinite(Number(raw))) ? spec.def : Number(raw);
  if (spec.max != null) k = Math.min(k, spec.max);
  return Math.max(0, k);
}
/* The real auras: the ones the Coaction Drift model applies to (not the Mecha set mod, which is listed with them). */
function isAura(entry) { return entry.source === 'aura' && /^aura-aura-/.test(entry.id || '') && entry.id !== 'aura-aura-coaction-drift'; }
/* Aura copies in the squad and what Coaction Drift does to them. n = copies counted (mine included); mine = the row's "my aura" flag;
   me = I have Coaction Drift (Aura Effectiveness: every aura on me x1.15; Aura Strength: my own copy x1.15); st.cda = allies with it (their copy x1.15).
   Self auras: my copy x1.15 x(1.15 if me), ally copy x(1.15 if cda) x(1.15 if me). Enemy auras: only Aura Strength counts. Power Donation: my copy is the -30% penalty (Coaction Drift does not change it). */
function auraParts(entry, st, ctx, n) {
  const s = st || {}, me = !!(ctx && ctx.coactionMe), enemy = entry.target === 'enemy', pd = entry.id === 'aura-aura-power-donation';
  const m = entry.id !== 'aura-aura-melee-guidance' && s.mine && n >= 1 ? 1 : 0;
  const allies = n - m;
  const a = clamp(Math.floor(Number(s.cda)) || 0, 0, allies);
  const ally = (allies - a) + 1.15 * a;
  let k, own = 0;
  if (pd) { own = -1; k = -m + ally * (me ? 1.15 : 1); }
  else if (enemy) { own = me ? 1.15 : 1; k = m * own + ally; }
  else { own = me ? 1.3225 : 1; k = m * own + ally * (me ? 1.15 : 1); }
  const bits = [];
  if (m) bits.push(pd ? 'mine -30%' : 'mine' + (own !== 1 ? ' x' + fmtNum(own, 4) : ''));
  if (allies) bits.push(allies + (allies === 1 ? ' ally' : ' allies') + (a ? ', ' + a + ' with CD' : ''));
  if (me && !enemy && allies) bits.push('x1.15');
  return { k, label: bits.join(' + ') };
}
function condActive(kind, text, st, ctx) {
  /* aimhead: Aiming AND (a weak point hit: Hit location Head, or the condition's own tick) */
  if (kind === 'aimhead') return !!(ctx.aim && (ctx.head || (st && st.c && st.c[text])));
  if (kind && ctx[kind]) return true;
  return !!(st && st.c && st.c[text]);
}
/* Turn one selected entry into engine effects: choices, conditions, stacks, strength, variants, overrides. */
function expandEntry(entry, st, ctx) {
  const out = [];
  const an = analyze(entry);
  const s = st || {};
  const strength = casterStrength(entry, s, ctx);
  const label = entry.name;
  /* Mod sets (Kinbound, Update 45): effects with setLevel n apply only while n mods of the entry.modSet are equipped (at most the highest level the mod lists). One mod alone is level 1. */
  const setLevel = entry.modSet ? clamp((ctx.setCounts && ctx.setCounts[entry.modSet]) || 1, 1, an.setMax) : 1;
  if (entry.incarnonFormStats && s.on && ctx.isMelee) {
    for (const f of entry.incarnonFormStats) if (typeof f.value === 'number') out.push({ stat: f.stat, value: f.value, k: 1, label: label + ' (Incarnon Form)' });
  }
  if (!an.fx.length) return out;
  let ovf = 1;
  const hl = headlineOf(entry, ctx.weaponName, s);
  const ovTyped = !!(hl && s.ov != null && s.ov !== '' && isFinite(Number(s.ov)));
  const ovMult = ovTyped && multOverride(entry, hl);
  /* The typed number is what the buff icon shows in the game: already at the caster's strength. So the headline must come out exactly as typed:
     factor = typed / (headline x strength), or for a scalesWhole headline ((typed + 1) / strength - 1) / headline. The other effects of the same group follow by the same ratio. */
  if (ovTyped && !ovMult) {
    const typed = hl.pct ? Number(s.ov) / 100 : Number(s.ov);
    const sf = strengthScaled(hl.e, entry, hl.stat) && strength > 0 ? strength : 1;
    ovf = hl.e.scalesWhole && sf !== 1 ? ((typed + 1) / sf - 1) / hl.value : typed / (hl.value * sf);
  }
  const pads = padCount(entry, s);
  const fv = entry.variable ? (s.f == null ? 1 : clamp(Number(s.f), 0, 1)) : 1;
  /* mod rank: every value scales by (rank + 1) / (maxRank + 1); no rank stored means max rank (factor 1) */
  let rf = 1;
  if (s.rank != null && entry.maxRank > 0) rf = (clamp(Number(s.rank) || 0, 0, entry.maxRank) + 1) / (entry.maxRank + 1);
  for (const fx of an.fx) {
    const e = fx.e;
    if (!effectFits(e, ctx.tokens)) continue;
    if (e.setLevel != null && e.setLevel !== setLevel) continue;
    if (!whenOk(e, entry, s)) continue;
    const mode = e.mode || entry.mode || 'both';
    if (mode === 'incarnon' && !ctx.incarn) continue;
    if (mode === 'normal' && ctx.incarn) continue;
    if (fx.cond && !condActive(fx.kind, fx.cond, s, ctx)) continue;
    if (e.aoeRadiusM != null && /other enemies/i.test(e.note || '')) continue;
    /* rankMaxOnly (arcane rank-5 passives: Deadhead, Merciless, Dexterity): the effect counts only at max rank, at full value; infiniteAmmo is never rank-scaled (Hotfix 44.1.3: only its chance is) */
    if (e.rankMaxOnly && rf < 1) continue;
    const rfE = (e.rankMaxOnly || e.stat === 'infiniteAmmo') ? 1 : rf;
    const stat = resolveStat(e.stat, entry, s);
    let v = null, special = null;
    if (e.formula && /punctureShare/.test(e.formula)) { special = 'doughty'; v = 1; }
    else if (e.formula && /sqrt\(5\*magazineSize\)/.test(e.formula)) { special = 'platedRound'; v = 1; }
    else if (e.value == null && e.perMeterRadiusLost != null) v = e.perMeterRadiusLost * (s.rl == null || s.rl === '' ? 1 : Number(s.rl) || 0);
    else v = resolveValue(e, entry, ctx.weaponName);
    if (v == null) continue;
    let auraLab = null;
    let k = 1;
    if (e.flat) k = 1;
    else if (e.perStatusType) k = Math.max(0, ctx.uniq || 0);
    else if (e.perPunctureStatus) k = clamp(ctx.punctureStacks || 0, 0, 5);
    else if (fx.stack) {
      k = stackCount(fx.stack, s);
      /* Vigilante / Gladiator set bonus: equipped weapon pieces of that set + the typed Warframe pieces, at most the set size */
      if (entry.setOf) k = Math.min(fx.stack.max != null ? fx.stack.max : 6, ((ctx.setCounts && ctx.setCounts[entry.setOf]) || 0) + k);
      if (isAura(entry)) { const ap = auraParts(entry, s, ctx, k); k = ap.k; auraLab = ap.label; }
    }
    let m = 1, sf = 1;
    if (strengthScaled(e, entry, stat)) { m *= strength; sf = strength; }
    else if (strengthBuffScaled(e, entry, stat)) {
      /* a buff that raises Ability Strength is itself scaled by the CASTER's strength before its cap (Provoke: "the 50% cap is reached at 250% Ability Strength"): an ally's typed strength, or your own strength without this entry's own contribution */
      ctx.sbUsed = true;
      m *= s.who === 'ally' ? strength : Math.max(0, strength - ((ctx.ownStrength && ctx.ownStrength[entry.id]) || 0));
    }
    /* combo-scaled effects (Secondary Outburst, Tandem Bond) use the player's combo multiplier on every weapon: value x (combo - 1), or value x combo with comboScale 'full' (Outburst: 12x = +240%) */
    if (effScaling(e, entry) === 'combo' && stat !== 'ccCombo' && stat !== 'scCombo' && stat !== 'initialCombo') m *= e.comboScale === 'full' ? Math.max(0, ctx.comboMult || 1) : Math.max(0, (ctx.comboMult || 1) - 1);
    /* An augment effect follows the Amount slider only when it says so itself (variable: true: Rousing Plunder, Ballistic Bullseye, Champion's Blessing);
       a value override scales only the effects of the same group as the value it overrides (the base, or that one augment). */
    const fvE = e.aug && !e.variable ? 1 : fv;
    const ovfE = (e.aug || null) === ((hl && hl.e.aug) || null) ? ovf : 1;
    let val = v * k * m * fvE * ovfE * rfE;
    /* scalesWhole: Ability Strength multiplies the whole factor 1 + value, not only the bonus (Sonar: 5x at 100%, 6.5x at 130%) */
    if (e.scalesWhole && sf !== 1) val = (1 + v * k * fvE * ovfE * rfE) * sf - 1;
    if (ovMult && e === hl.e) val = Number(s.ov) - 1;   /* typed in-game multiplier: the final per-pad value */
    if (e.incarnonMultiplier && ctx.incarn) val *= e.incarnonMultiplier;
    if (e.cap != null && !e.derivedFrom && !special) {
      const cap = e.capScales ? e.cap * sf : e.cap;
      if (val > cap) val = cap;
    }
    let lab = label;
    if (auraLab) lab = label + ' (' + auraLab + ')';
    if (e.aug) lab += ' (' + ((augmentOf(entry, e.aug) || {}).name || e.aug) + ')';
    if (pads > 1 && stat === 'mult') {
      lab = label + ' (' + pads + ' ' + (entry.powerStack.unit || 'copies') + ' stacked: ' + fmtNum(1 + val, 3) + '^' + pads + ')';
      val = Math.pow(1 + val, pads) - 1;
    }
    const o = Object.assign({}, e, { stat, value: val, k: 1, label: lab });
    if (stat === 'armorStrip' && entry.id === 'aura-aura-corrosive-projection') o.cpAura = true;   // counted with the Enemy view's field toward the 4-copy limit
    if (special) o.special = special;
    if (!e.co && entry.name === 'Condition Overload') o.co = true;
    out.push(o);
  }
  /* a forced proc that comes with an extra hit of the same type is seeded from that extra hit (Resupply, Toxic Lash...) */
  for (const o of out) {
    if (typeof o.stat !== 'string' || o.stat.indexOf('forcedProc:') !== 0) continue;
    const tp = o.stat.slice(11);
    let tot = 0, has = false;
    for (const x of out) if (x.stat === 'extraHit:' + tp && typeof x.value === 'number') { tot += x.value; has = true; }
    if (has) o.seedScale = tot;
  }
  return out;
}
/* Ability strength: base field + selected strength bonuses (additive), then multiplied by every strengthMult. */
function strengthFrom(effects, baseFrac) {
  let add = 0, mul = 1;
  for (const e of effects) {
    if (typeof e.value === 'number' && e.stat === 'strength') add += e.value * (e.k == null ? 1 : e.k);
  }
  /* a strengthMult flagged scalesWithStrength (Parasitic Link, wiki: Modified Strength Bonus = Strength Bonus x (1 + Ability Strength)) is worth 1 + v x (base + add), the strength before any multiplier */
  for (const e of effects) {
    if (typeof e.value !== 'number' || e.stat !== 'strengthMult') continue;
    mul *= 1 + e.value * (e.k == null ? 1 : e.k) * (e.scalesWithStrength ? baseFrac + add : 1);
  }
  return { add, mul, total: (baseFrac + add) * mul };
}
/* What one entry adds to ability strength (a fraction, signed) with its row state in this context: the same effects strengthFrom sums. */
function entryStrengthAdd(entry, st, ctx) {
  return strengthFrom(expandEntry(entry, st, ctx), 0).add;
}
/* One-line summary of what an entry does, values resolved for the selected weapon and the chosen options.
   With a context (ctx.strength = total strength, ctx.allyStrength) it also shows each strength-scaled value at the caster's strength. */
function summarize(entry, weaponName, st, ctx) {
  const parts = [];
  const strength = ctx ? casterStrength(entry, st, ctx) : 1;
  const effs = (entry.effects || []).filter((e) => e && e.stat !== 'info' && whenOk(e, entry, st));
  const entryScales = effs.some((e) => strengthScaled(e, entry, resolveStat(e.stat, entry, st)));
  for (const e of effs) {
    const stat = resolveStat(e.stat, entry, st);
    const lab = statLabel(stat);
    let v = resolveValue(e, entry, weaponName);
    let txt;
    if (v == null && e.value == null && e.perMeterRadiusLost != null) txt = lab + ' ' + fmtStatValue(stat, e.perMeterRadiusLost) + ' per metre of radius lost';
    else if (v == null && e.formula) txt = lab + ' (depends on the weapon, see wiki)';
    else if (v == null) txt = lab + ' (value depends on the weapon variant)';
    else txt = lab + ' ' + fmtStatValue(stat, v, e);
    if (stat === 'mult' && entry.overrideAs === 'multiplier' && v != null) txt = lab + ' x' + fmtMult2(1 + v);
    if (e.perStatusType) txt += ' per status type';
    if (e.derivedFrom) txt += ' of the ' + (e.derivedFrom === 'critChance' ? 'crit chance' : 'status chance') + (e.cap != null ? ' (max ' + fmtStatValue(stat, e.cap) + ')' : '');
    if (e.mode === 'incarnon') txt += ' (Incarnon Form)';
    if (strengthScaled(e, entry, stat)) {
      if (v != null && ctx && Math.abs(strength - 1) > 1e-9) txt += ' (' + (stat === 'mult' && entry.overrideAs === 'multiplier' ? 'x' + fmtMult2(1 + v * strength) : fmtStatValue(stat, e.scalesWhole ? (1 + v) * strength - 1 : v * strength)) + ' at ' + fmtNum(strength * 100) + '% ability strength)';
    } else if (entryScales && stat !== 'strength' && stat !== 'strengthMult') txt += ' (fixed)';
    if (e.aug) txt = ((augmentOf(entry, e.aug) || {}).name || e.aug) + ': ' + txt;
    parts.push(txt);
  }
  const np = padCount(entry, st);
  if (np > 1) {
    const hl = headlineOf(entry, weaponName, st || {});
    if (hl && hl.stat === 'mult') {
      const sv = st || {};
      const typed = multOverride(entry, hl) && sv.ov != null && sv.ov !== '' && isFinite(Number(sv.ov));
      const one = typed ? Number(sv.ov) : 1 + hl.value * (strengthScaled(hl.e, entry, hl.stat) ? strength : 1);
      parts.push('x' + fmtMult2(Math.pow(one, np)) + ' with ' + np + ' stacked ' + (entry.powerStack.unit || 'copies'));
    }
  }
  return parts.join('; ') || (entry.choices && entry.choices.length ? 'No weapon effect with these options.' : '');
}
function wikiHref(u) {
  return typeof u === 'string' && /^https:\/\/wiki\.warframe\.com\//.test(u) ? u : null;
}

/* ---------- mod collection helpers ---------- */
const MOD_CATS = [['all', 'All'], ['damage', 'Damage'], ['crit', 'Crit'], ['status', 'Status'], ['element', 'Elemental'], ['ms', 'Multishot'], ['speed', 'Speed'], ['faction', 'Faction'], ['exilus', 'Exilus'], ['augment', 'Augments']];
const CAT_STATS = {
  damage: ['base', 'baseNonCrit', 'flatBase', 'mult', 'heavyDamage', 'slamDamage', 'finisherDamage', 'coPerStatus', 'extraHit'],
  crit: ['cc', 'baseCC', 'ccAbs', 'ccAbsHeadshot', 'ccCombo', 'ccWeakPoint', 'slideCC', 'cd', 'baseCD', 'cdAbs', 'cdMult', 'weakPoint', 'critTierUp', 'headshotMult'],
  status: ['sc', 'baseSC', 'scAbs', 'scCombo', 'statusDuration', 'statusDamage', 'slashOnCrit', 'forcedProc'],
  ms: ['ms', 'msBase', 'multishotShotMult', 'multishotShotFlat'],
  speed: ['fr', 'attackSpeed', 'reload', 'chargeRate', 'mag', 'magFlat', 'ammoEfficiency', 'infiniteAmmo', 'frLock', 'comboDuration', 'comboDurationPct', 'windUpSpeed', 'initialCombo', 'accuracy', 'projSpeed', 'blastRadius', 'recoil', 'beamRange', 'beamRangePct']
};
function modCats(m) {
  if (m._cats) return m._cats;
  const c = new Set(['all']);
  for (const e of m.effects || []) {
    const raw = e && e.stat ? e.stat : '';
    const s = raw.split(':')[0];
    if (raw.indexOf('physical:') === 0) c.add('damage');
    if (s === 'element' || s === 'elementAdd') c.add('element');
    if (s === 'faction') c.add('faction');
    for (const k of Object.keys(CAT_STATS)) if (CAT_STATS[k].indexOf(s) >= 0) c.add(k);
  }
  if (m.exilus) c.add('exilus');
  if (m.weapons) c.add('augment');
  m._cats = c;
  return c;
}
/* The Exilus slot (index 8) only takes Exilus mods; pass null for a riven or an empty slot. */
function slotAccepts(i, m) {
  if (i !== 8) return true;
  return !!(m && m.exilus);
}

/* ---------- riven stats (from the wiki's Riven Mods page) ---------- */
/* unit: '%' = percent typed by the user, 'x' = multiplier as the wiki shows it (x1.45 is entered as 1.45 and stored as 0.45), 'raw' = plain number.
   scope: 'gun' | 'melee' | 'both'. The generic Elemental / Physical / Combined Elemental Damage rows of the wiki overview are the specific element traits below. */
const RIVEN_DEFS = (function () {
  const d = [];
  const add = (id, label, stat, unit, scope, extra) => d.push(Object.assign({ id, label, stat, unit, scope }, extra || {}));
  add('base', 'Damage', 'base', '%', 'gun');
  add('base', 'Melee Damage', 'base', '%', 'melee');
  add('cc', 'Critical Chance', 'cc', '%', 'gun');
  add('cc', 'Critical Chance (x2 for heavy attacks)', 'cc', '%', 'melee', { heavyX2: true });
  add('cd', 'Critical Damage', 'cd', '%', 'both');
  add('sc', 'Status Chance', 'sc', '%', 'both');
  add('statusDuration', 'Status Duration', 'statusDuration', '%', 'both');
  add('statusDamage', 'Status Damage (spliced)', 'statusDamage', '%', 'both');
  add('ms', 'Multishot', 'ms', '%', 'gun');
  add('fr', 'Fire Rate (x2 for bows)', 'fr', '%', 'gun', { bowX2: true });
  add('fr', 'Attack Speed', 'fr', '%', 'melee');
  add('reload', 'Reload Speed', 'reload', '%', 'gun');
  add('mag', 'Magazine Capacity', 'mag', '%', 'gun');
  add('projSpeed', 'Projectile Speed', 'projSpeed', '%', 'gun', { notOn: ['Archgun'] });
  /* inverted: a negative value (less recoil) is the buff, a positive value the curse */
  add('recoil', 'Weapon Recoil', 'recoil', '%', 'gun', { inverted: true, note: 'Weapon Recoil is the other way round: a negative value (less recoil) is the positive trait, a positive value is the curse.' });
  add('punchThrough', 'Punch Through (metres)', 'punchThrough', 'raw', 'gun');
  add('info:zoom', 'Zoom', 'info', '%', 'gun', { note: 'Not modelled: zoom does not change damage or kill time here.' });
  add('info:ammoMax', 'Ammo Maximum', 'info', '%', 'gun', { note: 'Not modelled: reserve ammo does not change damage or kill time here.' });
  add('ammoEfficiency', 'Ammo Efficiency (spliced)', 'ammoEfficiency', '%', 'gun');
  add('weakPoint', 'Weakpoint Damage (spliced)', 'weakPoint', '%', 'gun');
  add('ccWeakPoint', 'Weakpoint Critical Chance (spliced)', 'ccWeakPoint', '%', 'gun');
  add('info:reloadHolstered', 'Reload While Holstered (spliced)', 'info', '%', 'gun', { notOn: ['Archgun'], note: 'Not modelled: holstered reloading does not change damage or kill time here.' });
  /* The wiki's riven faction traits: Grineer, Corpus, Infested, and the spliced Orokin, Scaldra and Techrot (there is no Murmur trait). */
  for (const f of ['Grineer', 'Corpus', 'Infested']) add('faction:' + f, 'Damage vs ' + f + ' (enter x1.45 as 1.45)', 'faction:' + f, 'x', 'both');
  for (const f of ['Orokin', 'Scaldra', 'Techrot']) add('faction:' + f, 'Damage vs ' + f + ' (spliced, enter x1.45 as 1.45)', 'faction:' + f, 'x', 'both');
  for (const t of ['Impact', 'Puncture', 'Slash']) add('physical:' + t, t + ' Damage', 'physical:' + t, '%', 'both');
  for (const t of ['Heat', 'Cold', 'Electricity', 'Toxin']) add('element:' + t, t + ' Damage', 'element:' + t, '%', 'both');
  for (const t of ['Blast', 'Corrosive', 'Gas', 'Magnetic', 'Radiation', 'Viral']) add('element:' + t, t + ' Damage (spliced)', 'element:' + t, '%', 'both');
  add('slideCC', 'Critical Chance for Slide Attack', 'slideCC', '%', 'melee');
  add('finisherDamage', 'Finisher Damage', 'finisherDamage', '%', 'melee');
  /* Melee page: "Melee Damage on Heavy Attack ... is additive with damage bonuses from mods like Pressure Point": a base bonus, only on heavy attacks (heavy slams count). */
  add('heavyDamage', 'Melee Damage on Heavy Attack (spliced)', 'base', '%', 'melee', { heavyOnly: true });
  add('slamDamage', 'Slam Attack Damage (spliced)', 'slamDamage', '%', 'melee');
  add('heavyEfficiency', 'Heavy Attack Efficiency', 'heavyEfficiency', '%', 'melee');
  add('windUpSpeed', 'Heavy Attack Wind Up Speed (spliced)', 'windUpSpeed', '%', 'melee');
  add('info:parryAngle', 'Parry Angle (spliced)', 'info', '%', 'melee', { note: 'Not modelled: parry angle does not change damage or kill time here.' });
  add('initialCombo', 'Initial Combo (count)', 'initialCombo', 'raw', 'melee');
  add('comboDuration', 'Combo Duration (seconds)', 'comboDuration', 'raw', 'melee');
  add('info:meleeRange', 'Range (metres)', 'info', 'raw', 'melee', { note: 'Not modelled: melee range does not change damage or kill time here.' });
  add('info:comboCount', 'Additional Combo Count Chance', 'info', '%', 'melee', { note: 'Not modelled: chance for extra combo count per hit.' });
  add('info:comboGain', 'Chance to Gain Combo Count', 'info', '%', 'melee', { note: 'Not modelled: chance to gain combo count (a malus-only trait).' });
  return d;
})();
function rivenOptions(isMelee) {
  return RIVEN_DEFS.filter((x) => x.scope === 'both' || x.scope === (isMelee ? 'melee' : 'gun'));
}
/* The traits the Riven panel offers for a weapon's riven column: those of rivenOptions, less the ones the wiki marks
   as unable to roll on that column (notOn: Projectile Speed and Reload While Holstered on an Archgun). */
function rivenOptionsFor(isMelee, col) {
  return rivenOptions(isMelee).filter((x) => !(x.notOn && x.notOn.indexOf(col) >= 0));
}
function rivenDef(id, isMelee) { return rivenOptions(isMelee).find((x) => x.id === id) || null; }
/* Riven rows [{stat: id, val}] to engine effects. Negative values are allowed; traits that do not exist for this weapon type are ignored. */
function rivenEffects(rows, isMelee, ctx) {
  const out = [];
  for (const r of rows || []) {
    const def = rivenDef(r.stat, isMelee);
    const v = Number(r.val);
    if (!def || def.stat === 'info' || !isFinite(v) || !v) continue;
    if (def.heavyOnly && !(ctx && ctx.heavy)) continue;
    const value = def.unit === '%' ? v / 100 : def.unit === 'x' ? v - 1 : v;
    const e = { stat: def.stat, value, k: 1, label: 'Riven' };
    if (def.bowX2) e.bowX2 = true;
    if (def.heavyX2) e.heavyX2 = true;
    out.push(e);
  }
  return out;
}
/* The riven layouts the editor offers, "buffs|curses": rows 0..buffs-1 are the positive stats, the row after them the negative one. */
const RIVEN_LAYOUTS = [['2|0', '2 positive'], ['2|1', '2 positive, 1 negative'], ['3|0', '3 positive'], ['3|1', '3 positive, 1 negative']];
const isRivenLayout = (x) => RIVEN_LAYOUTS.some(([key]) => key === x);
/* The layout of a riven slot; a slot saved before layouts existed has four rows, read as 3 positive and 1 negative. */
function rivenLayoutOf(slot) {
  if (slot && isRivenLayout(slot.rivenLayout)) return slot.rivenLayout;
  const n = slot && slot.riven ? slot.riven.length : 4;
  return n <= 2 ? '2|0' : n === 3 ? '2|1' : '3|1';
}
/* The slot counts the Riven panel's selector offers (stat rows shown), and the stored layout for a count: 2 -> '2|0', 3 -> '3|0', 4 -> '3|1'.
   Only the row count matters to the panel; which stats are positive or negative is read from the values typed. */
const RIVEN_SLOT_COUNTS = [2, 3, 4];
function rivenLayoutForSlots(n) {
  return n <= 2 ? '2|0' : n >= 4 ? '3|1' : '3|0';
}
/* [buffs, curses] of a layout as numbers. */
function rivenLayoutCounts(layout) {
  const [buffs, curses] = String(layout).split('|').map(Number);
  return { buffs, curses };
}
/* The riven column of a weapon: Shotgun class -> Shotgun; other primaries -> Rifle; secondaries -> Pistol; archguns -> Archgun; melee and archmelee -> Melee; companion weapons by their class. */
function rivenColumn(w) {
  const cls = (w && w.class) || '', slot = w && w.slot;
  if (slot === 'melee' || slot === 'archmelee') return 'Melee';
  if (slot === 'archgun') return 'Archgun';
  if (slot === 'secondary') return 'Pistol';
  if (slot === 'companion') {
    if (cls === 'Shotgun') return 'Shotgun';
    if (cls === 'Pistol') return 'Pistol';
    if (cls === 'Rifle' || cls === 'Sniper Rifle') return 'Rifle';
    return 'Melee';
  }
  return cls === 'Shotgun' ? 'Shotgun' : 'Rifle';
}
/* Buff and curse count of a riven's rows: non-zero values of traits this weapon type can roll; negative = curse (Weapon Recoil is inverted: negative = buff, positive = curse). */
function rivenCounts(rows, isMelee) {
  let buffs = 0, curses = 0;
  for (const r of rows || []) {
    const def = rivenDef(r.stat, isMelee), v = Number(r.val);
    if (!def || !isFinite(v) || !v) continue;
    const eff = def.unit === 'x' ? v - 1 : v;
    if (def.inverted ? eff < 0 : eff > 0) buffs++; else if (def.inverted ? eff > 0 : eff < 0) curses++;
  }
  return { buffs, curses };
}

function attackModels(w) {
  const first = w.attacks[0] || {};
  const list = w.attacks.map((a) => ({
    name: a.name || 'Attack', damage: a.damage || {}, cc: a.critChance || 0, cd: a.critMultiplier || 1, sc: a.statusChance || 0,
    fr: a.fireRate || first.fireRate || 1, ms: a.multishot || 1, trigger: a.trigger || w.trigger || '', chargeTime: a.chargeTime || 0,
    burstCount: a.burstCount || 0, burstDelay: a.burstDelay || 0, forced: a.forcedProcs || [], ammoCost: a.ammoCost || 0,
    reload: a.reload || 0, reloadDelay: a.reloadDelay || 0, reloadRate: a.reloadRate || 0, accuracy: a.accuracy || 0,
    extraHeadshot: a.extraHeadshot || 0, incarnonCharges: a.incarnonCharges || 0, shotType: a.shotType || '',
    falloff: a.falloff || null, punchThrough: a.punchThrough || 0, explosionDelay: a.explosionDelay || 0, range: a.range || 0, minSpread: a.minSpread != null ? a.minSpread : null, maxSpread: a.maxSpread != null ? a.maxSpread : null, shotSpeed: a.shotSpeed || 0,
    kind: /heavy/i.test(a.name || '') ? 'heavy' : 'normal', derived: false
  }));
  if ((w.slot === 'melee' || w.slot === 'archmelee') && list.length) {
    const n0 = list[0], tot = sum(Object.values(n0.damage));
    const derive = (label, total, kind) => {
      const k = tot > 0 ? total / tot : 0;
      const dmg = {};
      if (tot > 0) for (const t of Object.keys(n0.damage)) dmg[t] = n0.damage[t] * k; else dmg.Impact = total;
      list.push(Object.assign({}, n0, { name: label, damage: dmg, kind, derived: true, forced: [] }));
    };
    if (w.heavyAttack > 0) derive('Heavy Attack (wiki total, normal split)', w.heavyAttack, 'heavy');
    if (w.slideAttack > 0) derive('Slide Attack (wiki total, normal split)', w.slideAttack, 'slide');
  }
  return list;
}

/* ---------- stances (data/stances.json) ---------- */
/* The four Exalted Weapons that have a stance entry in the wiki data, by weapon name (stance weaponType = the Exalted weapon's name, no Prime). Every other Exalted Weapon has none. */
const EXALTED_STANCE_TYPE = {
  'Valkyr Talons': 'Valkyr Talons', 'Valkyr Prime Talons': 'Valkyr Talons', 'Iron Staff': 'Iron Staff', 'Iron Staff Prime': 'Iron Staff',
  'Desert Wind': 'Desert Wind', 'Desert Wind Prime': 'Desert Wind', 'Shadow Claws': 'Shadow Claws', 'Shadow Claws Prime': 'Shadow Claws'
};
/* The stance weaponType of a melee-slot weapon: its class, or by name for an Exalted Weapon; null for arch-melee, companions and Exalted Weapons without an entry. */
function stanceTypeOf(w) {
  if (!w || w.slot !== 'melee') return null;
  if (w.class === 'Exalted Weapon') return EXALTED_STANCE_TYPE[w.name] || null;
  return w.class || null;
}
const comboHasLength = (c) => !!c && c.duration > 0 && c.hitCount > 0 && c.directDmg > 0;
/* The stances a weapon can use, by name: the stances of its type (stance mods, then the stanceless entry by its own name) and the weapon's own unique entry. */
function stancesFor(w, list) {
  const src = list || DATA.stances || [], type = stanceTypeOf(w);
  if (!type) return [];
  return src.filter((s) => s.weaponType === type && (!s.uniqueToWeapon || s.name === w.name)).sort((a, b) => a.name.localeCompare(b.name));
}
/* The combos of a stance on a weapon that have a length: a weapon-unique entry replaces only the combos it defines itself (not the ones copied from the type). */
function stanceCombosFor(w, stance, list) {
  if (!stance) return [];
  let combos = stance.combos || [];
  if (!stance.uniqueToWeapon) {
    const u = (list || DATA.stances || []).find((s) => s.uniqueToWeapon && s.name === w.name && s.weaponType === stance.weaponType);
    if (u) combos = combos.map((c) => u.combos.find((y) => y.key === c.key && !y.shared) || c);
  }
  return combos.filter(comboHasLength);
}
const comboRate = (c) => c.directDmg / c.duration;
/* The combo with the highest direct damage multiplier per second. */
function bestCombo(combos) {
  let best = null;
  for (const c of combos) if (!best || comboRate(c) > comboRate(best)) best = c;
  return best;
}
/* The default stance: the first by name that has a combo with a length, a stance mod (not the stanceless entry, not a unique one) unless only the stanceless entry has lengths; null when none. */
function defaultStanceFor(w, list) {
  const all = stancesFor(w, list);
  const has = (s) => stanceCombosFor(w, s, list).length > 0;
  return all.find((s) => !s.stanceless && !s.uniqueToWeapon && has(s)) || all.find((s) => s.stanceless && has(s)) || null;
}
/* The choice {stance, combo} of a weapon: stance '' = None; the defaults (default stance, its best combo) when `sel` is missing or does not fit this weapon. */
function normalizeStanceChoice(w, sel, list) {
  const all = stancesFor(w, list);
  if (!all.length) return { stance: '', combo: '' };
  if (sel && sel.stance === '') return { stance: '', combo: '' };
  let st = sel && all.find((s) => s.name === sel.stance);
  if (!st) { st = defaultStanceFor(w, list); if (!st) return { stance: '', combo: '' }; sel = null; }
  const combos = stanceCombosFor(w, st, list);
  let cb = sel && combos.find((c) => c.key === sel.combo);
  if (!cb) cb = bestCombo(combos);
  return { stance: st.name, combo: cb ? cb.key : '' };
}
/* What the engine takes: { none: true } for None, null for a weapon without stance data, else { stance, combo } with the combo (maybe null: no length). */
function stanceModelFor(w, sel, list) {
  const all = stancesFor(w, list);
  if (!all.length) return null;
  const ch = normalizeStanceChoice(w, sel, list);
  if (!ch.stance) return { none: true };
  const st = all.find((s) => s.name === ch.stance);
  const cb = stanceCombosFor(w, st, list).find((c) => c.key === ch.combo) || null;
  return { stance: st.name, key: ch.combo, combo: cb };
}

const CUSTOM_BUCKETS = [
  ['base', 'Base damage (+%)'], ['faction', 'Faction damage (+%)'], ['mult', 'Separate multiplier (+%, multiplicative)'],
  ['cc', 'Critical chance (+%)'], ['ccAbs', 'Absolute critical chance (+%)'], ['cd', 'Critical damage (+%)'], ['sc', 'Status chance (+%)'],
  ['ms', 'Multishot (+%)'], ['fr', 'Fire rate (+%)'], ['reload', 'Reload speed (+%)'], ['mag', 'Magazine (+%)'], ['statusDuration', 'Status duration (+%)'],
  ['weakPoint', 'Weak point damage (+x, as %; x1.5 on heads)'],
  ['physical:Impact', 'Impact (+%)'], ['physical:Puncture', 'Puncture (+%)'], ['physical:Slash', 'Slash (+%)'],
  ['element:Heat', 'Heat (+%)'], ['element:Cold', 'Cold (+%)'], ['element:Electricity', 'Electricity (+%)'], ['element:Toxin', 'Toxin (+%)'],
  ['element:Blast', 'Blast (+%)'], ['element:Corrosive', 'Corrosive (+%)'], ['element:Gas', 'Gas (+%)'], ['element:Magnetic', 'Magnetic (+%)'],
  ['element:Radiation', 'Radiation (+%)'], ['element:Viral', 'Viral (+%)'], ['element:Void', 'Void (+%)'], ['element:Tau', 'Tau (+%)']
];
function customEffects(rows, label) {
  const out = [];
  for (const r of rows || []) {
    if (!r || !r.bucket || !isNum(Number(r.val)) || Number(r.val) === 0) continue;
    out.push({ stat: r.bucket, value: Number(r.val) / 100, k: 1, label: label || 'custom' });
  }
  return out;
}
