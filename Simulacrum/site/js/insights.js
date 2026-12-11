/* Derived numbers for the Enemy, Breakdown and Weapon views. No DOM.

   Everything here is read from the result of calculate(model) and from the model
   it was calculated for; the physics is never calculated a second time. The
   running totals of the breakdown are products of the engine's own factors, and
   its last total is the engine's damage per shot. The only calculation that runs
   again is insightMods, which calls solve() on a changed copy of S and puts S back.

   Five functions (global):

   insightShot(res, model) -> {
     rows: [{ key, name, parts, factor, factorText, trend, after, afterText, detail }],  eight rows, in this order:
       base, mods, elements, faction, separate, crit, multishot, enemy
       name        Base damage, Damage mods, Elements, Faction, Separate multipliers, Critical hits, Multishot, Enemy
       parts       what is in it, one short line ("Serration +165%, Primary Merciless +360%")
       factor      the multiplier of the step (number); null on the first row
       factorText  "×6.25"; "" on the first row
       trend       'start' | 'gain' (factor above 1) | 'loss' (below 1) | 'none' (exactly 1)
       after       the running total after the step; on the last row the engine's perShotHp
       afterText   after, with thousands separators
       detail      lines for the "?" of the row (strings)
     result: { name: 'Per shot' | 'Per hit', value, valueText, parts }
     perShot     res.perShotHp
   }

   insightKill(res, model) -> {
     rows: [{ key, name, parts, factor, factorKind, factorText, trend, unit, after, afterText, detail, pools? }],
       rate (Fire rate or Attack speed, then Burst DPS), reload (Reloading, Sustained DPS),
       dot (Bleed or Damage over time, DPS on health), pools (Enemy pools, Shots to kill)
       factorKind  'multiply' | 'add' | 'none'; the row "dot" adds its factor, the row "pools" has none
       pools       only on the row "pools": [{ key: 'overguard'|'shield'|'health', label, size, perShot, shots }]
     result: { name: 'Time to kill', value (seconds or null), valueText, parts }
     ttk, shots   the engine's (null when the weapon cannot kill)
     note         'if combo were kept (heavy attacks spend combo)' for a heavy attack, else ''
   }

   insightMods(slot, options) -> {
     slot, ttk (kill time of the build as it is, seconds or null),
     placed:     [{ slot, name, riven, rank, maxRank, without, loss, change, trend, pending }]
                 for every mod in a slot. without = kill time without it, loss = without - ttk
                 (what the mod saves), change = -loss (the figure on its card).
     candidates: [{ name, state, blockedBy, ttk, change, trend, pending }]
                 for every mod of the collection that fits the weapon, sorted by name.
                 state 'free' (measured: kill time ttk, change = ttk - build ttk), 'equipped' (already
                 in a slot), 'conflict' (blockedBy names the mod it excludes) or 'slot' (the Exilus slot
                 takes Exilus mods only). Only 'free' ones have a change.
     complete, done, total
   } trend is 'faster' | 'slower' | 'none' (rounded to hundredths of a second, as the cards show it).
   options.budget: milliseconds; the call measures that long, keeps what it has measured and
   returns complete: false with pending entries; the next call with the same build continues.
   Without it the call measures everything at once (about 25 ms for 87 mods; see the test).
   Results are remembered per build, so a second call costs next to nothing. S is unchanged.

   insightStats(res, model) -> {
     rows: [{ key, label, group, base, now, baseText, nowText, trend, lowerIsBetter, extra }]
       group 'main' (Fire rate or Attack speed, Multishot, Magazine, Reload, Trigger) or 'damage'
       (Critical chance, Critical damage, Status chance, one row per damage type, Total).
       extra rows (Effective rate, Shots per magazine, Heavy attack efficiency, Combo duration,
       Initial combo) come last and exist only when they say something.
       group 'range' (never for melee, each row only when the attack has data for it): Shot type, Accuracy, Spread, Falloff or Blast falloff, Range,
       Projectile speed, Punch through, Recoil; baseText/nowText are the shown strings, keepBase: show baseText even when the trend is 'same'.
       trend 'better' | 'worse' | 'same'; base is null where the weapon has no number of its own.
   }

   insightEnemy(res, model) -> {
     name, faction, column,
     level: { entered, effective, steelPath, eximus, base },
     pools: [{ key: 'overguard'|'shield'|'health'|'armor', label, base, scaled, factor, eximusBase }]   only pools the enemy has
     armor: { scaled, net, removed (share of the armor taken away), reduction (share of the damage blocked), sources: [text] },
     weak:   [{ type, mult, hit }]   vulnerable types of the faction (mult 1.5); hit: the weapon deals it
     resist: [{ type, mult, hit }]   resisted types (mult 0.5)
     statuses: [{ type, share, chance (status chance per hit x share), procsPerSecond, duration, cap, stacks, standing, inert, applied, tick, dotDps, effect }]
       standing: from half a stack on (the rule of applyEstimate); inert: the status has no effect on the damage at all
     standing: [type], below: [type], count (statuses that count as standing), ogUp (Overguard is up: statuses still land, Cold is held to coldCap), coldCap, immune: [type]
   }

   insightPools, insightTimeline and insightLevels feed the Breakdown view's enemy, kill timeline and level
   sections; their shapes are in the comments above each. insightLevels runs calculate() again, at other levels.

   Needs from the old app: fmtNum, clamp, sum, typeModifier, TYPE_ORDER, TYPE_MOD_TABLE, viralBonus,
   punctureCCBonus, coldCritBonus, corrosiveStrip, S, IDX, DATA, solve, curWeapon, curInfo, modFits,
   modConflict, slotAccepts, rankOf, defaultState. */
(function () {
  'use strict';

  /* ---------- small helpers ---------- */
  const EPS = 1e-9;
  const ok = (x) => typeof x === 'number' && isFinite(x);
  const fin = (x, d) => (ok(x) ? x : (d == null ? 0 : d));
  const ratio = (a, b) => (ok(a) && ok(b) && b !== 0 ? a / b : 1);
  const grouped = (s) => { const p = s.split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p.length > 1 ? '.' + p[1] : ''); };
  const num = (x, d) => (ok(x) ? grouped(fmtNum(x, d)) : '-');
  const pct = (x, d) => (ok(x) ? num(x * 100, d) + '%' : '-');
  const signed = (x, d) => (x < 0 ? '−' : '+') + num(Math.abs(x), d);
  const signedPct = (x, d) => (x < 0 ? '−' : '+') + pct(Math.abs(x), d);
  const times = (x, d) => '×' + num(x, d == null ? 2 : d);
  const big = (x) => {
    if (!ok(x)) return '-';
    const a = Math.abs(x);
    return x.toLocaleString('en-US', { maximumFractionDigits: a >= 1000 ? 0 : a >= 100 ? 1 : 2 });
  };
  const trendOf = (f) => (!ok(f) || Math.abs(f - 1) < EPS ? 'none' : f > 1 ? 'gain' : 'loss');
  const list = (a) => a.join(', ');
  /* The buffs of one pool, one entry per source: a mod with two effects in the pool shows once. */
  const contrib = (res, pool) => {
    const merged = [];
    for (const c of res.B.contrib[pool] || []) {
      const same = merged.find((m) => m.label === c.label);
      if (same) same.v += c.v; else merged.push({ label: c.label, v: c.v });
    }
    return merged;
  };
  const named = (items, asPct) => items.map((c) => c.label + ' ' + (asPct ? signedPct(c.v) : signed(c.v)));
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
  const enemyName = () => (typeof S !== 'undefined' && S && S.enemy && S.enemy.name) || 'the enemy';

  /* ---------- One shot ---------- */
  function insightShot(res, model) {
    const A = model.attack || {}, W = model.weapon || {}, B = res.B, en = res.enemy;
    const kinds = {
      slam: A.kind === 'slam' || /slam/i.test(A.name || ''),
      finisher: !!(model.cond && model.cond.finisher)
    };

    /* 1 base damage */
    const typeSum = [];
    for (const t of TYPE_ORDER) if (A.damage && A.damage[t] > 0) typeSum.push([t, A.damage[t]]);
    const weaponTotal = sum(typeSum.map((p) => p[1]));
    const flat = B.flatBase;
    const base2 = res.Btot > 0 ? res.Btot + flat : 0;
    const progAmt = Math.max(0, res.Btot - weaponTotal);
    const progEl = model.progenitor && model.progenitor.element;
    const baseParts = [W.name + ' ' + num(weaponTotal)];
    if (progAmt > EPS && progEl) baseParts.push(progEl + ' progenitor ' + num(progAmt));
    for (const c of contrib(res, 'flatBase')) baseParts.push(c.label + ' ' + signed(c.v));
    const baseDetail = [];
    baseDetail.push((typeSum.length > 1 ? typeSum.map((p) => num(p[1]) + ' ' + p[0]).join(' + ') + ' = ' : '') + num(weaponTotal) + '.');
    if (progAmt > EPS && progEl) baseDetail.push('The progenitor element adds ' + pct(model.progenitor.pct / 100) + ' of that as ' + progEl + ': ' + num(res.Btot) + '.');
    for (const cv of B.convert) baseDetail.push(cv.label + ' turns ' + pct(clamp(cv.v, 0, 1)) + ' of the physical damage into ' + cv.type + ' before any bonus applies.');
    if (flat) baseDetail.push('Flat base damage ' + signed(flat) + ' is added first, so the split between the types is kept: ' + num(base2) + '.');
    if (A.name && /derived|wiki total/i.test(A.name)) baseDetail.push(A.name + '.');

    /* 2 damage mods */
    const modsFactor = ratio(res.S, base2);
    const uniq = model.cond.uniqueStatuses || 0;
    const modParts = named(contrib(res, 'base'), true);
    /* Condition Overload (B.co) and the Galvanized kind (B.perStatus) share one pool; with "separate" the first one is a multiplier of its own. */
    const perItems = contrib(res, 'per status type');
    /* The engine says what counts: res.galv (Galvanized per-status bonus) and res.coAdd (Condition Overload, 0 when separate or AoE); area damage gets neither (wiki). */
    const perTotal = uniq > 0 ? (res.galv + res.coAdd) / uniq : 0;
    const perText = (label, v) => label + ' ' + signedPct(v) + ' for each of ' + plural(uniq, 'status type');
    if (perTotal > 0) {
      if ((!B.co || !B.perStatus) && !(model.cond.coMode === 'separate' && B.co)) for (const c of perItems) modParts.push(perText(c.label, c.v));
      else modParts.push(perText('Per status type', perTotal));
    }
    const modsDetail = [];
    modsDetail.push('1' + (B.base ? ' ' + contrib(res, 'base').map((c) => (c.v < 0 ? '− ' : '+ ') + pct(Math.abs(c.v))).join(' ') : '') + ' = ' + times(res.BaseMult, 4).slice(1) + '.');
    modsDetail.push('Modded base: ' + num(base2, 2) + ' × ' + num(res.BaseMult, 4) + ' = ' + num(res.S, 2) + (Math.abs(modsFactor - res.BaseMult) > 1e-6 ? ' (the per-status bonus is added on top of the original damage)' : '') + '.');

    /* 3 elements and physical types */
    const sec = res.secondary;   // Bind, Marrow or Rend formed from an equipped physical mod and Tau mod (Update 45, measured)
    const physNow = res.physUse || B.phys;   // physical bonuses left for the weapon's own types
    const modSum = (t) => sum(B.elem.filter((e) => e.type === t && !(sec && e.fromMod && t === 'Tau' && e.v > 0)).map((e) => e.v));
    const elemName = (t) => t + (modSum(t) ? ' ' + signedPct(modSum(t)) : ' (innate)');
    const elemParts = [];
    for (const s of res.slots) {
      if (s.parts.length === 2) elemParts.push(s.type + ' from ' + s.parts.map(elemName).join(' and '));
      else elemParts.push(elemName(s.type));
    }
    if (sec) elemParts.push(sec.type + ' from all the ' + sec.phys + ' (mods ' + signedPct(sec.physSum) + ') and Tau ' + signedPct(sec.tauSum) + ', neutral to every faction');
    for (const e of B.elemAdd) elemParts.push((e.label ? e.label + ' ' : '') + e.type + ' ' + signedPct(e.v) + ' added');
    for (const t of Object.keys(physNow)) if (physNow[t] && !(sec && t === sec.phys)) elemParts.push(t + ' ' + signedPct(physNow[t]));
    const elemDetail = [];
    const combos = res.slots.filter((s) => s.parts.length === 2).map((s) => s.parts.join(' + ') + ' = ' + s.type);
    if (combos.length) elemDetail.push('Elements combine in slot order: ' + list(combos) + '.');
    if (res.slots.length) elemDetail.push('Each point of bonus adds the full modded base of ' + num(res.S, 2) + ': ' + list(res.slots.map((s) => s.type + ' ' + num(s.amount, 2))) + '.');
    if (sec) elemDetail.push(sec.type + ' = ' + sec.phys + ' mods ' + signedPct(sec.physSum) + ' + Tau mods ' + signedPct(sec.tauSum) + ', times the modded base: ' + num(sec.amount, 2) + '. Provisional: from the Update 45 pre-release wiki pages; the consumed mods no longer raise ' + sec.phys + ' or Tau, and it does not combine with the weapon’s base damage types.');
    for (const t of Object.keys(physNow)) {
      if (!physNow[t]) continue;
      elemDetail.push(1 + physNow[t] <= 0 ? t + ' is removed by ' + signedPct(physNow[t]) + ' (below −100%): it deals no damage and applies no status.' : t + ' damage ' + signedPct(physNow[t]) + ' on its own share of the base.');
    }
    elemDetail.push(res.quant ? 'The game rounds every type to steps of 1/32 of that base. Arsenal total: ' + num(res.Q, 2) + '.' : 'Rounding to steps of 1/32 is switched off. Arsenal total: ' + num(res.Q, 2) + '.');

    /* 4 faction */
    const facParts = named(contrib(res, 'faction'), true);
    const facDetail = res.fac
      ? ['Faction bonuses add up: ' + contrib(res, 'faction').map((c) => pct(c.v)).join(' + ') + ' = ' + pct(res.fac) + ', so ' + times(res.F, 4) + ' on every type.', 'The Arsenal numbers of the game leave this out.']
      : ['No faction bonus applies to this enemy: ×1.', 'The Arsenal numbers of the game leave faction out as well.'];

    /* 5 separate multipliers, attack-kind multipliers and the combo of a heavy attack */
    const comboPart = res.heavy ? res.comboMult : 1;
    const sepFactor = res.sepEff * res.kindMult * comboPart;
    const sepItems = B.sep.map((x) => ({ label: x.label, x: x.x }));
    const sepProduct = sepItems.reduce((a, x) => a * x.x, 1);
    if (Math.abs(res.sepMult / sepProduct - 1) > 1e-9) sepItems.push({ label: 'Condition Overload', x: res.sepMult / sepProduct });
    if (Math.abs(res.sepEff / res.sepMult - 1) > 1e-9) sepItems.push({ label: 'The per-status part is not multiplied by the others (' + pct(res.coShare, 1) + ' of the modded base)', x: res.sepEff / res.sepMult });
    const kindItems = [];
    if (res.heavy && B.heavyDamage) kindItems.push({ label: 'Heavy attack damage', x: 1 + B.heavyDamage });
    if (kinds.slam && B.slamDamage) kindItems.push({ label: 'Slam damage', x: 1 + B.slamDamage });
    if (kinds.finisher && B.finisherDamage) kindItems.push({ label: 'Finisher damage', x: 1 + B.finisherDamage });
    const sepAll = sepItems.concat(kindItems);
    if (res.heavy) sepAll.push({ label: 'Combo', x: res.comboMult });
    const sepDetail = [];
    for (const x of sepAll) sepDetail.push(x.label + ': ' + times(x.x, 4) + (x.label === 'Combo' ? ' (' + (model.cond.comboHits || 0) + ' hits' + (B.initialCombo ? ' + ' + num(B.initialCombo) + ' initial' : '') + (B.combo ? ' + ' + num(B.combo) + ' from buffs' : '') + '; normal attacks are not multiplied by combo)' : '') + '.');
    if (sepAll.length > 1) sepDetail.push('Together ' + times(sepFactor, 4) + '. Each one multiplies with everything else.');
    else if (sepAll.length === 1) sepDetail.push('It multiplies with everything else.');
    else sepDetail.push('Nothing in this build multiplies on its own: ×1.');

    /* 6 critical hits */
    const A_cc = A.cc || 0, A_cd = A.cd || 1;
    /* The text prints exactly the terms the engine multiplies (combo scaled by combo - 1, weak point on head hits, slide on slide attacks) and critCheck adds them up again, so a test can compare with res.CC and res.CD. */
    const slideHit = res.slide;
    const critCheck = { CC: null, CD: null };
    const chanceText = (() => {
      if (B.ccSetV != null) { critCheck.CC = B.ccSetV; return 'Critical chance is set to ' + pct(res.CC, 2) + ' by ' + B.ccSetLabel + ' and ignores all other bonuses.'; }
      const baseItems = contrib(res, 'baseCC');
      const baseBits = ['weapon ' + pct(A_cc)].concat(baseItems.map((c) => c.label + ' ' + pct(c.v)), B.derived.filter((d) => d.stat === 'baseCC').map((d) => d.label + ' (from status chance)'));
      const cm = res.comboMult;
      const relItems = contrib(res, 'cc').map((c) => ({ label: c.label, v: c.v }))
        .concat(contrib(res, 'ccCombo').map((c) => ({ label: c.label + ' ' + pct(c.v) + ' × (combo ' + num(cm, 2) + ' − 1)', v: c.v * (cm - 1), shown: true })))
        .concat(res.head ? contrib(res, 'ccWeakPoint') : [], slideHit ? contrib(res, 'slideCC') : []);
      let s = (baseBits.length > 1 ? '(' + baseBits.join(' + ') + ')' : baseBits[0]);
      if (relItems.length) s += ' × (1 + ' + relItems.map((c) => (c.shown ? c.label + ' = ' + pct(c.v) : c.label + ' ' + pct(c.v))).join(' + ') + ')';
      let body = 1;
      for (const x of (res.head ? [] : B.ccBody)) { s += ' × ' + x.label + ' ' + times(x.x); body *= x.x; }
      const abs = contrib(res, 'ccAbs').concat(res.head ? contrib(res, 'ccAbsHeadshot') : []);
      for (const c of abs) s += ' + ' + c.label + ' ' + pct(c.v);
      const stacksP = appliedStacks(model, res, 'Puncture');
      const punct = res.isAoE ? 0 : punctureCCBonus(stacksP, B.punctureMaxStacks);
      if (punct) s += ' + ' + pct(punct) + ' from ' + stacksP + ' Puncture stacks';
      critCheck.CC = Math.max(0, (A_cc + sum(baseItems.map((c) => c.v))) * (1 + sum(relItems.map((c) => c.v))) * body + sum(abs.map((c) => c.v)) + punct);
      return 'Chance: ' + s + ' = ' + pct(res.CC, 2) + '.';
    })();
    const damageText = (() => {
      const setBase = contrib(res, 'set baseCD')[0];
      const baseItems = setBase ? [] : contrib(res, 'baseCD');
      /* The game rounds the base critical multiplier to steps of 32/4095 (quantCD, engine); a base of 2 reads 2.00049. */
      const rawBase = setBase ? setBase.v : (A_cd + sum(baseItems.map((c) => c.v)));
      const cdBase = setBase ? setBase.v : quantCD(rawBase);
      const baseBits = [setBase ? 'set to ' + num(setBase.v) + ' by ' + setBase.label : 'weapon ' + num(A_cd)].concat(baseItems.map((c) => c.label + ' ' + num(c.v)));
      let s = baseBits.length > 1 ? '(' + baseBits.join(' + ') + ')' : baseBits[0];
      if (!setBase) s += ' (as the game rounds it: ' + num(cdBase, 5) + ')';
      const cdItems = contrib(res, 'cd');
      if (B.cd) s += ' × (1 + ' + cdItems.map((c) => c.label + ' ' + pct(c.v)).join(' + ') + ')';
      let mulP = 1;
      for (const x of B.cdMult) { s += ' × ' + x.label + ' ' + times(x.x); mulP *= x.x; }
      const absItems = contrib(res, 'cdAbs');
      for (const c of absItems) s += ' + ' + c.label + ' ' + num(c.v);
      if (res.cdAbs) s += ' + ' + num(res.cdAbs) + ' from Cold stacks';
      /* Melee Doughty and the other special flat terms: what is left of res.CD after the terms above (res.cdSpecial). */
      const known = cdBase * (1 + B.cd) * mulP + sum(absItems.map((c) => c.v)) + res.cdAbs;
      const special = B.specials.filter((sp) => sp.kind === 'doughty');
      let cdSpecial = 0;
      if (special.length) {
        cdSpecial = res.cdSpecial;
        s += ' + ' + special.map((sp) => sp.label || 'Melee Doughty').join(' + ') + ' ' + num(cdSpecial, 1);
      }
      critCheck.CD = known + cdSpecial;
      return 'Damage: ' + s + ' = ' + times(res.CD, 3) + '.';
    })();
    const tierText = (() => {
      const t = res.tiers, none = t.find((x) => x.tier === 0), crits = t.filter((x) => x.tier >= 1);
      const tierList = (items) => list(items.map((x) => pct(x.prob, 1) + ' tier ' + x.tier));
      if (!crits.length) return 'No shot crits.';
      if (!none && t.length === 1) return 'Every shot is a tier ' + t[0].tier + ' crit.';
      if (!none && t.length === 2) return 'Every shot crits, ' + pct(t[1].prob, 1) + ' of them one tier higher.';
      if (!none) return 'Every shot crits: ' + tierList(t) + '.';
      return pct(1 - none.prob, 1) + ' of the shots crit' + (crits.length > 1 ? ': ' + tierList(crits) : '') + '.';
    })();
    const critDetail = [chanceText, damageText, tierText + ' Average ' + times(res.bodyAvg, 3) + ' on the body, ' + times(res.headAvg, 3) + ' on the head.'];
    if (res.B.critTierUp) critDetail.push('Tier-up chance ' + pct(B.critTierUp) + ' is included.');
    const critParts = pct(res.CC) + ' chance, ' + times(res.CD) + ' damage' + (res.head ? ', head ×' + num(res.headMult, 3) : '');

    /* 7 multishot */
    const msBits = contrib(res, 'ms');
    const msDetail = [];
    const perShotWord = res.heavy || W.isMelee ? 'per hit' : 'per shot';
    msDetail.push((B.ms ? num(A.ms || 1) + ' × (1 ' + msBits.map((c) => (c.v < 0 ? '− ' : '+ ') + c.label + ' ' + pct(Math.abs(c.v))).join(' ') + ') = ' : '') + (res.ms === 1 ? '1 projectile' : num(res.ms, 3) + ' projectiles') + ' ' + perShotWord + '.' + (res.ms % 1 ? ' The fraction is the chance of one more.' : ''));
    if (B.multishotShotMult > 0 && res.ms > 1) msDetail.push('The extra projectiles deal ' + signedPct(B.multishotShotMult) + ': 1 + ' + num(res.ms - 1, 3) + ' × ' + num(1 + B.multishotShotMult, 3) + ' = ' + num(res.shotFactor, 3) + '.');
    else msDetail.push('Every projectile deals the same, so the damage factor is the number of projectiles.');
    const hitScale = res.hitScale == null ? 1 : res.hitScale;
    if (Math.abs(hitScale - 1) > EPS) msDetail.push('Not every projectile lands: ' + num(res.hitsExp, 3) + ' of ' + num(res.ms, 3) + ' hit on average (hit chance ' + pct(res.engage.p, 1) + ' per projectile, spread ' + res.engage.pattern + ' pattern), so the factor is ' + times(hitScale, 3) + ' of the number above. Damage falloff ' + times(res.falloff, 3) + ' is part of the Enemy step.');
    const msParts = num(res.ms, 3) + (res.ms === 1 ? ' projectile' : ' projectiles') + (B.multishotShotMult > 0 && res.ms > 1 ? ', extra shots ' + signedPct(B.multishotShotMult) : '');

    /* 8 enemy: what is left of the damage to health after armor, status, weaknesses and vulnerability */
    const enemyFactor = ratio(res.hpPerProj, res.Q * res.F);
    const mods = [];
    for (const r of res.raw) if (r.mod !== 1 && r.type !== 'True') mods.push(r);
    const weakTypes = mods.filter((r) => r.mod > 1).map((r) => r.type);
    const resistTypes = mods.filter((r) => r.mod < 1).map((r) => r.type);
    const viralStacks = res.viral > 0 ? Math.round((res.viral - 1) / 0.25) + 1 : 0;
    const magStacks = res.magnetic > 0 ? Math.round((res.magnetic - 1) / 0.25) + 1 : 0;
    const extraRows = res.rows.filter((r) => !res.raw.includes(r));
    const extraShare = sum(extraRows.map((r) => r.health)) / (res.hpPerProj || 1);
    /* Falloff (res.engage.fS: the engine's own factor on the hit) and the type-specific vulnerability (wiki Damage Falloff; vulnerability to one type) belong to the factor too. */
    const fallF = res.engage && ok(res.engage.fS) ? res.engage.fS : 1;
    const typeVuln = [];
    for (const r of res.raw) {
      const x = res.vulnAll > 0 ? r.vuln / res.vulnAll : 1;   // the engine's own factor of the type (row.vuln) against the all-type vulnerability
      if (Math.abs(x - 1) > EPS && !typeVuln.some((v) => v.type === r.type)) typeVuln.push({ type: r.type, x });
    }
    const enemyParts = [];
    if (Math.abs(fallF - 1) > EPS) enemyParts.push('Falloff ' + times(fallF, 3));
    if (res.DM < 1) enemyParts.push('Armor ' + times(res.DM, 3));
    if (res.viral > 0) enemyParts.push('Viral ' + times(1 + res.viral));
    for (const r of mods) if (!enemyParts.some((p) => p.startsWith(r.type + ' '))) enemyParts.push(r.type + ' ' + times(r.mod));
    if (Math.abs(res.vulnAll - 1) > EPS) enemyParts.push('Vulnerability ' + times(res.vulnAll));
    for (const v of typeVuln) enemyParts.push(v.type + ' vulnerability ' + times(v.x, 3));
    if (extraRows.length) enemyParts.push('Extra hits ' + signedPct(extraShare, 1));
    const enDetail = [];
    enDetail.push('Level ' + en.level + (model.enemy.steelPath ? ': ' + model.enemy.level + ' plus 100 from Steel Path.' : '.'));
    enDetail.push(res.DR > 0 ? 'Net armor ' + num(res.netArmor) + ' blocks ' + pct(res.DR, 1) + ' of the damage to health: ' + times(res.DM, 3) + '.' : 'No armor stands in the way.');
    if (res.viral > 0) enDetail.push(viralStacks + ' Viral stack' + (viralStacks === 1 ? '' : 's') + ': ' + times(1 + res.viral) + ' on health.');
    if (res.magnetic > 0) enDetail.push(magStacks + ' Magnetic stack' + (magStacks === 1 ? '' : 's') + ': ' + times(1 + res.magnetic) + ' on shields and Overguard.');
    if (weakTypes.length) enDetail.push((model.enemy.column || 'This enemy') + ' take ×1.5 from ' + list(weakTypes) + '.');
    if (resistTypes.length) enDetail.push((model.enemy.column || 'This enemy') + ' take ×0.5 from ' + list(resistTypes) + '.');
    if (Math.abs(res.vulnAll - 1) > EPS) enDetail.push('Vulnerability: ' + times(res.vulnAll, 3) + ' on every type.');
    for (const v of typeVuln) enDetail.push('Vulnerability to ' + v.type + ' alone: ' + times(v.x, 3) + ' on that type only.');
    if (Math.abs(fallF - 1) > EPS) enDetail.push('Damage falloff at this distance: ' + times(fallF, 3) + ' on every type' + (Math.abs(fallF - res.falloff) > 1e-9 ? ' (' + times(res.falloff, 3) + ' on the damage that is not the per-status bonus)' : '') + '.');
    if (extraRows.length) enDetail.push('Extra hits (' + list(extraRows.map((r) => r.label || r.type)) + ') are part of the damage to health.');
    enDetail.push('Per projectile to health: ' + num(res.hpPerProj, 3) + '.');

    const steps = [
      { key: 'base', name: 'Base damage', parts: list(baseParts), factor: null, after: base2, detail: baseDetail },
      { key: 'mods', name: 'Damage mods', parts: modParts.length ? list(modParts) : 'No damage mod', factor: modsFactor, detail: modsDetail },
      { key: 'elements', name: 'Elements', parts: elemParts.length ? list(elemParts) : 'No element or physical bonus', factor: ratio(res.Q, res.S), detail: elemDetail },
      { key: 'faction', name: 'Faction', parts: facParts.length ? list(facParts) : 'No faction bonus', factor: res.F, detail: facDetail },
      { key: 'separate', name: 'Separate multipliers', parts: sepAll.length ? list(sepAll.map((x) => x.label + ' ' + times(x.x))) : 'None', factor: sepFactor, detail: sepDetail },
      { key: 'crit', name: 'Critical hits', parts: critParts, factor: res.hitAvg, detail: critDetail },
      { key: 'multishot', name: 'Multishot', parts: msParts + (Math.abs(hitScale - 1) > EPS ? ', ' + num(res.hitsExp, 3) + ' hit' : ''), factor: res.shotFactor * hitScale, detail: msDetail },
      { key: 'enemy', name: 'Enemy', parts: enemyParts.length ? list(enemyParts) : 'Nothing changes the damage', factor: enemyFactor, detail: enDetail }
    ];
    let run = base2;
    steps.forEach((s, i) => {
      if (i) run *= s.factor;
      s.after = i === steps.length - 1 ? res.perShotHp : run;
      s.trend = i ? trendOf(s.factor) : 'start';
      s.factorText = i ? times(s.factor) : '';
      s.afterText = big(s.after);
    });
    return {
      rows: steps,
      result: { name: res.heavy || W.isMelee ? 'Per hit' : 'Per shot', value: res.perShotHp, valueText: big(res.perShotHp), parts: 'Average against the health pool of ' + enemyName() },
      perShot: res.perShotHp,
      critCheck
    };
  }

  /* The stack count the engine used for a status: the entered one, raised to the minimum a buff sets. */
  const STACK_KEY = {};
  for (const t of STACK_TYPES) STACK_KEY[t[0]] = t[2];
  function appliedStacks(model, res, type) {
    const key = STACK_KEY[type];
    if (!key) return 0;
    const entered = Number(model.enemy.stacks && model.enemy.stacks[key]) || 0;
    const min = res.B.minStacks[type];
    return min != null ? Math.max(entered, min) : entered;
  }

  /* ---------- From shot to kill ---------- */
  const MODE_TEXT = { auto: 'automatic fire', semi: 'semi-automatic fire', burst: 'burst fire', charge: 'charged shots', melee: 'melee attacks', heavy: 'heavy attacks', held: 'held fire', spool: 'spool-up fire' };
  function insightKill(res, model) {
    const A = model.attack || {}, W = model.weapon || {}, B = res.B, en = res.enemy;
    const melee = !!W.isMelee;
    const rate = res.effFR * res.uptime;

    /* fire rate */
    const frBits = named(contrib(res, 'fr'), true).concat(melee ? named(contrib(res, 'attackSpeed'), true) : []);
    const rateParts = num(A.fr || 1, 3) + ' per second' + (frBits.length ? ', ' + list(frBits) : '');
    const unit = melee ? 'attacks' : 'shots';
    const rateDetail = [
      frBits.length ? num(A.fr || 1, 3) + ' × (1 ' + contrib(res, 'fr').concat(melee ? contrib(res, 'attackSpeed') : []).map((c) => (c.v < 0 ? '− ' : '+ ') + pct(Math.abs(c.v))).join(' ') + ') = ' + num(res.arsenal.fr, 3) + ' per second.' : num(res.arsenal.fr, 3) + ' per second, nothing in the build changes it.',
      'Counted as ' + (MODE_TEXT[res.mode] || res.mode) + ': ' + num(res.effFR, 3) + ' ' + unit + ' per second.' + (res.ignFR ? ' Wiki flag CalcIgnoresFireRate: the fire rate is left out of this weapon’s calculation, so it fires once per charge time.' : ''),
      res.stance && res.stance.active
        ? 'Stance combo ' + res.stance.name + ', ' + res.stance.comboName + ' (' + res.stance.key + '): ' + res.stance.hitCount + ' hits in ' + num(res.stance.duration, 2) + ' s at attack speed 1, so hits per second = attack speed × hits ÷ length = ' + num(res.effFR, 3) + '. Average hit = ' + times(res.stance.avgMult, 3) + ' of a hit at 100%' + (Object.keys(res.stance.typeF).length ? ', with the physical combo bonuses' : '') + '. Burst DPS = ' + num(res.perShotHpC) + ' per average hit × ' + num(res.effFR, 3) + ' = ' + num(res.burstDPS) + '.'
        : 'Burst DPS = per ' + (melee ? 'hit' : 'shot') + ' × ' + (melee ? 'attack speed' : 'fire rate') + ' = ' + num(res.perShotHp) + ' × ' + num(res.effFR, 3) + ' = ' + num(res.burstDPS) + '.'
    ];

    /* reloading */
    const ammoCost = A.ammoCost > 0 ? A.ammoCost : (W.ammoCost > 0 ? W.ammoCost : 1);
    const reloads = res.mag > 0 && res.reloadTime > 0 && !melee && !A.incarnonCharges && res.reloadsCounted !== false;
    let reloadParts, reloadDetail;
    if (!reloads) {
      reloadParts = melee ? 'Melee attacks do not reload' : (A.incarnonCharges ? 'Incarnon charges do not reload' : (res.ignReload ? 'The wiki leaves reloading out for this weapon' : res.reloadsCounted === false && res.mag > 0 ? 'Reloads are not counted' : 'No reload'));
      reloadDetail = [reloadParts + ': Sustained DPS equals Burst DPS.'];
    } else if (!isFinite(res.shotsPerMag)) {
      reloadParts = 'Ammo efficiency keeps the magazine full';
      reloadDetail = ['Ammo efficiency ' + pct(res.arsenal.ammoEff) + ' means the magazine never runs dry: Sustained DPS equals Burst DPS.'];
    } else {
      reloadParts = num(res.magShots, 0) + ' shots, then ' + num(res.reloadGap, 2) + ' s before the next one';
      reloadDetail = [
        'Magazine ' + num(res.mag) + ' at ' + num(ammoCost) + ' ammo per shot' + (res.arsenal.ammoEff ? ' with ' + pct(res.arsenal.ammoEff) + ' ammo efficiency' : '') + ' = ' + num(res.magShots, 0) + ' shots (rounded up), then the reload of ' + num(res.reloadTime, 2) + ' s plus the reload delay: ' + num(res.reloadGap, 2) + ' s before the next shot. Firing ' + pct(res.uptime, 1) + ' of the time.',
        'Sustained DPS = Burst DPS × uptime = ' + num(res.burstDPS) + ' × ' + pct(res.uptime, 1) + '.'
      ];
    }

    /* damage over time */
    const dots = res.status.filter((s) => s.dotDps > 0 || s.tick != null);
    const dotTypes = dots.map((s) => s.type);
    const onlySlash = dotTypes.every((t) => t === 'Slash');
    const dotParts = !dots.length ? 'No bleed or other damage over time'
      : onlySlash ? 'Slash procs tick on health, armor ignored'
        : list(dotTypes) + ' procs tick on health' + (dotTypes.includes('Slash') ? ', Slash ignores armor' : '');
    const dotDetail = [];
    for (const s of dots) {
      dotDetail.push(s.type + ': ' + num(s.perSec, 3) + ' procs per second, each ' + (s.type === 'Blast' ? 'detonates once for ' + num(s.tick) + ' after ' + num(s.duration, 1) + ' s' : 'ticks ' + num(s.tick) + (s.ticks > 1 ? ' for ' + num(s.duration, 1) + ' s' : ' once')) + (s.type === 'Slash' ? ' and ignores armor' : '') + '. About ' + num(s.stacks, 1) + ' stack' + (Math.abs(s.stacks - 1) < 0.05 ? '' : 's') + ' stand at sustained fire: ' + num(s.dotDps) + ' DPS.');
    }
    if (!dots.length) dotDetail.push('This weapon applies no Slash, Heat, Toxin, Electricity, Gas or Blast procs, so nothing ticks.');
    dotDetail.push('The DPS here is on the health pool, on top of the sustained DPS. In the time to kill the ticks also hit Overguard and shields (Toxin skips shields), and every Heat proc refreshes all Heat stacks.');

    /* pools */
    const toxHp = sum(res.rows.filter((r) => r.type === 'Toxin').map((r) => r.health));
    const hitShot = ratio(res.perShotHp, res.hpPerProj);
    const perShotTox = toxHp * hitShot;
    const pools = [];
    if (en.overguard > 0) pools.push({ key: 'overguard', label: 'Overguard', size: en.overguard, perShot: res.perShotOg, shots: res.perShotOg > 0 ? en.overguard / res.perShotOg : null });
    let hpLeft = en.health;
    if (en.shield > 0) {
      const sh = res.perShotSh > 0 ? en.shield / res.perShotSh : null;
      pools.push({ key: 'shield', label: 'Shield', size: en.shield, perShot: res.perShotSh, shots: sh });
      if (sh != null) hpLeft = Math.max(0, en.health - sh * perShotTox);
    }
    if (hpLeft > 0) pools.push({ key: 'health', label: 'Health', size: en.health, perShot: res.perShotHp, shots: res.perShotHp > 0 ? hpLeft / res.perShotHp : null });
    const poolParts = pools.map((p, i) => (i ? p.label.toLowerCase() : p.label) + ' ' + num(p.size));
    const poolsText = poolParts.length > 1 ? poolParts[0] + ' first, then ' + poolParts.slice(1).join(', then ') : poolParts[0] || 'No health';
    const poolDetail = pools.map((p) => p.label + ' ' + num(p.size) + ' at ' + num(p.perShot) + ' per shot' + (p.shots != null ? ': ' + num(p.shots, 1) + ' shots.' : ': this weapon cannot get through it.'));
    poolDetail.push('Shot by shot: ' + res.shotsToKill + ' ' + (melee ? 'attacks' : 'shots') + (res.reloads ? ', ' + res.reloads + ' reload' + (res.reloads === 1 ? '' : 's') : '') + (res.travel > 0 ? ', ' + num(res.travel, 2) + ' s of travel' : '') + '. Average damage per shot, the part of a shot a pool does not need carries on to the next.');
    if (res.ttk == null) poolDetail.push('This build cannot kill the enemy.');

    const dotName = !dots.length || onlySlash ? 'Bleed' : 'Damage over time';
    const rows = [
      { key: 'rate', name: melee ? 'Attack speed' : 'Fire rate', parts: rateParts, factor: res.effFR, factorKind: 'multiply', factorText: times(res.effFR), trend: 'none', unit: 'Burst DPS', after: res.burstDPS, detail: rateDetail },
      { key: 'reload', name: 'Reloading', parts: reloadParts, factor: res.uptime, factorKind: 'multiply', factorText: '×' + num(res.uptime * 100, 1) + '%', trend: res.uptime < 1 - EPS ? 'loss' : 'none', unit: 'Sustained DPS', after: res.sustDPS, detail: reloadDetail },
      { key: 'dot', name: dotName, parts: dotParts, factor: res.dotDps, factorKind: 'add', factorText: '+' + num(res.dotDps), trend: res.dotDps > 0 ? 'gain' : 'none', unit: 'DPS on health', after: res.sustDPS + res.dotDps, detail: dotDetail },
      { key: 'pools', name: 'Enemy pools', parts: poolsText, factor: null, factorKind: 'none', factorText: '', trend: 'none', unit: 'Shots to kill', after: res.shotsToKill, detail: poolDetail, pools }
    ];
    for (const r of rows) r.afterText = r.after == null ? '-' : big(r.after);
    const lvl = 'level ' + en.level + (model.enemy.steelPath ? ' with Steel Path' : '') + (model.enemy.eximus ? ', Eximus' : '');
    return {
      rows,
      result: { name: 'Time to kill', value: res.ttk, valueText: timeText(res.ttk), parts: enemyName() + ', ' + lvl },
      ttk: res.ttk, shots: res.shotsToKill,
      note: res.heavy ? 'if combo were kept (heavy attacks spend combo)' : ''
    };
  }
  function timeText(t) {
    if (!ok(t)) return '-';
    if (t >= 3600) return fmtNum(t / 3600, 1) + ' h';
    if (t >= 120) return fmtNum(t / 60, 1) + ' min';
    return fmtNum(t, 2) + ' s';
  }

  /* ---------- Value of every mod ---------- */
  /* The measurements are kept per build: a fingerprint of everything in S that the calculation reads. */
  const memo = { key: '', placed: new Map(), bySlot: new Map(), base: undefined };
  function fingerprint() {
    return JSON.stringify([S.weapon, S.attack, S.prog, S.slots, S.buffs, S.sel, S.custom, S.cond, S.enemy]);
  }
  function collectionList() {
    const w = curWeapon(), info = curInfo();
    return DATA.mods.filter((m) => modFits(m, w, info)).sort((a, b) => a.name.localeCompare(b.name));
  }
  const trendOfChange = (c) => (c == null ? 'none' : Math.round(c * 100) / 100 < 0 ? 'faster' : Math.round(c * 100) / 100 > 0 ? 'slower' : 'none');

  function insightMods(slot, options) {
    const budget = options && options.budget > 0 ? options.budget : Infinity;
    const key = fingerprint();
    if (memo.key !== key) { memo.key = key; memo.placed = new Map(); memo.bySlot = new Map(); memo.base = undefined; }

    const blank = JSON.stringify(defaultState().slots[0]);
    const fresh = (mod, riven) => { const s = JSON.parse(blank); s.mod = mod; if (riven) s.riven = riven; return s; };
    const stacks0 = Object.assign({}, S.enemy.stacks), uniq0 = S.cond.uniq;
    let target = slot;
    if (!(target >= 0 && target <= 8) || target !== Math.floor(target)) {
      target = S.slots.findIndex((s, i) => i < 8 && !s.mod);
      if (target < 0) target = 0;
    }
    const t0 = Date.now();
    const over = () => Date.now() - t0 >= budget;
    /* Kill time with S changed by `apply`; S is put back, also the stacks solve() writes in Auto mode. */
    const measure = (i, replacement) => {
      const original = i == null ? null : S.slots[i];
      try {
        Object.assign(S.enemy.stacks, stacks0); S.cond.uniq = uniq0;
        if (i != null) S.slots[i] = replacement;
        const out = solve().res.ttk;
        return ok(out) ? out : null;
      } finally {
        if (i != null) S.slots[i] = original;
        Object.assign(S.enemy.stacks, stacks0); S.cond.uniq = uniq0;
      }
    };
    const change = (a, b) => (a == null || b == null ? null : a - b);
    let done = 0, total = 0;
    const out = { slot: target, ttk: null, placed: [], candidates: [], complete: true, done: 0, total: 0 };
    try {
      if (memo.base === undefined) memo.base = measure(null);
      out.ttk = memo.base;

      S.slots.forEach((s, i) => {
        if (!s.mod) return;
        total++;
        const isRiven = s.mod === '__riven';
        const m = isRiven ? null : IDX.mod.get(s.mod);
        const entry = { slot: i, name: isRiven ? 'Riven' : s.mod, riven: isRiven, rank: m ? rankOf(s, m) : null, maxRank: m && m.maxRank > 0 ? m.maxRank : null, without: null, loss: null, change: null, trend: 'none', pending: true };
        if (!memo.placed.has(i) && !over()) memo.placed.set(i, measure(i, fresh('', s.riven)));
        if (memo.placed.has(i)) {
          const without = memo.placed.get(i);
          entry.without = without; entry.loss = change(without, memo.base); entry.change = entry.loss == null ? null : -entry.loss;
          entry.trend = trendOfChange(entry.change); entry.pending = false; done++;
        }
        out.placed.push(entry);
      });

      let cache = memo.bySlot.get(target);
      if (!cache) { cache = new Map(); memo.bySlot.set(target, cache); }
      const here = S.slots[target];
      for (const m of collectionList()) {
        const entry = { name: m.name, state: 'free', blockedBy: null, ttk: null, change: null, trend: 'none', pending: false };
        const inSlot = S.slots.some((s) => s.mod === m.name);
        const conflict = inSlot ? null : modConflict(m, target);
        if (inSlot) entry.state = 'equipped';
        else if (!slotAccepts(target, m)) entry.state = 'slot';
        else if (conflict) { entry.state = 'conflict'; entry.blockedBy = conflict; }
        else {
          total++;
          if (!cache.has(m.name) && !over()) cache.set(m.name, measure(target, fresh(m.name, here.riven)));
          if (cache.has(m.name)) {
            entry.ttk = cache.get(m.name); entry.change = change(entry.ttk, memo.base); entry.trend = trendOfChange(entry.change); done++;
          } else entry.pending = true;
        }
        out.candidates.push(entry);
      }
    } finally {
      Object.assign(S.enemy.stacks, stacks0); S.cond.uniq = uniq0;
    }
    out.done = done; out.total = total; out.complete = done === total;
    return out;
  }

  /* ---------- Weapon values: base against with mods ---------- */
  function insightStats(res, model) {
    const A = model.attack || {}, W = model.weapon || {}, a = res.arsenal;
    const melee = !!W.isMelee;
    const rows = [];
    const dir = (base, now, lowerIsBetter) => {
      if (!ok(base) || !ok(now) || Math.abs(now - base) < EPS) return 'same';
      return (now > base) !== !!lowerIsBetter ? 'better' : 'worse';
    };
    const add = (key, label, group, base, now, f, o) => {
      const opts = o || {};
      rows.push({
        key, label, group, base: ok(base) ? base : null, now,
        baseText: ok(base) ? f(base) : '', nowText: f(now),
        trend: opts.noTrend ? 'same' : dir(base, now, opts.lowerIsBetter), lowerIsBetter: !!opts.lowerIsBetter, extra: !!opts.extra
      });
    };
    const plain = (x) => num(x, 3);
    add('rate', melee ? 'Attack speed' : 'Fire rate', 'main', A.fr || 1, a.fr, plain);
    add('multishot', 'Multishot', 'main', A.ms || 1, a.ms, plain);
    if (W.magazine > 0 || a.mag > 0) add('magazine', 'Magazine', 'main', W.magazine || 0, a.mag, (x) => num(x, 0));
    if (W.reload > 0 || a.reload > 0 || res.reloadTimeBase > 0) add('reload', 'Reload', 'main', res.reloadTimeBase || 0, a.reload, (x) => num(x, 2) + ' s', { lowerIsBetter: true });
    const trigger = String(A.trigger || W.trigger || '');
    if (trigger) rows.push({ key: 'trigger', label: 'Trigger', group: 'main', base: null, now: trigger, baseText: '', nowText: trigger, trend: 'same', lowerIsBetter: false, extra: false });

    add('critChance', 'Critical chance', 'damage', A.cc || 0, a.cc, (x) => pct(x, 1));
    add('critDamage', 'Critical damage', 'damage', quantCD(A.cd || 1), a.cd, (x) => num(x, 3) + 'x');
    add('statusChance', 'Status chance', 'damage', A.sc || 0, a.sc, (x) => pct(x, 1));
    for (const r of res.raw) {
      const label = r.label || (r.parts && r.parts.length === 2 ? r.type + ' (' + r.parts.join(' + ') + ')' : r.type);
      const own = r.added ? 0 : r.parts && r.parts.length === 2 ? res.baseQ.of(r.parts) : (res.baseQ.byType[r.type] || 0);   // res.baseQ: the no-mod damage, quantized like the modded one
      add('type:' + (r.label || r.type), label, 'damage', own, r.q, (x) => num(x, 1));
    }
    const baseTotal = res.baseQ.total * (A.ms || 1);
    add('total', melee ? 'Total per hit' : 'Total per shot', 'damage', baseTotal, res.Q * res.ms, (x) => num(x, 1));

    if (ok(a.effFR) && Math.abs(a.effFR - a.fr) > 1e-6) add('effective', 'Effective rate', 'main', null, a.effFR, (x) => num(x, 3) + '/s', { extra: true, noTrend: true });
    if (a.ammoEff && ok(a.shotsPerMag)) add('shotsPerMag', 'Shots per magazine', 'main', null, a.shotsPerMag, (x) => num(x, 1), { extra: true, noTrend: true });
    else if (a.ammoEff) rows.push({ key: 'shotsPerMag', label: 'Shots per magazine', group: 'main', base: null, now: null, baseText: '', nowText: 'unlimited', trend: 'same', lowerIsBetter: false, extra: true });
    if (melee) {
      if (a.heavyEff) add('heavyEff', 'Heavy attack efficiency', 'main', null, a.heavyEff, (x) => '+' + pct(x), { extra: true, noTrend: true });
      /* seconds (comboDuration) and percent (comboDurationPct): the engine adds them up as (5 + seconds) x (1 + percent) = comboDurTotal */
      if (a.comboDur || a.comboDurPct) add('comboDur', 'Combo duration', 'main', null, a.comboDurTotal, (x) => num(x, 1) + ' s', { extra: true, noTrend: true });
      if (a.initialCombo) add('initialCombo', 'Initial combo', 'main', null, a.initialCombo, (x) => '+' + num(x), { extra: true, noTrend: true });
    }
    if (!melee && res.engage && res.engage.stats) addRange(res.engage.stats);
    return { rows };

    /* "Range and accuracy" (group 'range', never for melee): base against modded, from the numbers the engine computed (res.engage.stats).
       A row is left out when the weapon or attack has no data for it. */
    function addRange(es) {
      const row = (key, label, baseText, nowText, baseNum, nowNum, o) => {
        const opts = o || {};
        const numbers = ok(baseNum) && ok(nowNum);
        rows.push({
          key, label, group: 'range', base: ok(baseNum) ? baseNum : null, now: ok(nowNum) ? nowNum : nowText, baseText, nowText,
          trend: opts.trend || (opts.noTrend || !numbers ? 'same' : dir(baseNum, nowNum, opts.lowerIsBetter)),
          lowerIsBetter: !!opts.lowerIsBetter, extra: false, keepBase: !!opts.keepBase
        });
      };
      const shotType = String(A.shotType || '');
      const shot = es.aoe ? 'Area (AoE)' : es.beam ? 'Beam' : /^hit-?scan$/i.test(shotType) ? 'Hitscan' : /^projectile$/i.test(shotType) ? 'Projectile' : /^thrown$/i.test(shotType) ? 'Thrown' : '';
      if (shot) row('shotType', 'Shot type', '', shot, null, null, { noTrend: true });

      if (es.accuracy) {
        const acc = es.accuracy;
        row('accuracy', 'Accuracy', num(acc.base, 1), acc.perfect ? 'Perfect' : num(acc.now, 1), acc.base, acc.perfect ? null : acc.now, { trend: acc.perfect ? 'better' : null });
      }
      if (es.spread) {
        const sp = es.spread, deg = (x) => num(x, 2) + '°';
        const range = (lo, hi) => (Math.abs(hi - lo) < EPS ? deg(lo) : deg(lo) + '–' + deg(hi));
        const tag = { star: '8-pointed star', line: 'horizontal line', inverse: 'tightens while firing', kohm: 'tight first 4 shots', geometric: 'rocket ring' }[es.pattern];
        const sfx = tag ? ' (' + tag + ')' : '';
        row('spread', 'Spread', range(sp.baseMin, sp.baseMax) + sfx, range(sp.nowMin, sp.nowMax) + sfx, (sp.baseMin + sp.baseMax) / 2, (sp.nowMin + sp.nowMax) / 2, { lowerIsBetter: true });
      }
      const fo = es.falloff;
      const minPct = (x) => { const p = x * 100; return num(p, Math.abs(p - Math.round(p)) < 0.05 ? 0 : Math.abs(p * 10 - Math.round(p * 10)) < 0.05 ? 1 : 0) + '%'; };
      if (fo && !fo.aoe) {
        const text = (s, e) => num(s) + '–' + num(e) + ' m, min ' + minPct(fo.minDmg);
        row('falloff', 'Falloff', text(fo.startBase, fo.endBase), text(fo.start, fo.end), fo.endBase, fo.end);
      } else if (fo && fo.aoe) {
        const text = (r) => 'radius ' + num(r) + ' m, edge ' + minPct(fo.minDmg);
        row('blastFalloff', 'Blast falloff', text(fo.endBase), text(fo.end), fo.endBase, fo.end);
      } else if (!es.aoe && (es.range || es.shotSpeed)) {
        row('falloff', 'Falloff', 'None', 'None', null, null, { noTrend: true });
      }
      if (es.range) row('range', 'Range', num(es.range.base) + ' m', num(es.range.now) + ' m', es.range.base, es.range.now);
      if (es.shotSpeed) row('projSpeed', 'Projectile speed', num(es.shotSpeed.base) + ' m/s', num(es.shotSpeed.now) + ' m/s', es.shotSpeed.base, es.shotSpeed.now);
      if (es.punchThrough.base > 0 || es.punchThrough.now > 0) { const pt = (x) => (x >= 999 ? 'unlimited' : num(x) + ' m'); row('punchThrough', 'Punch through', pt(es.punchThrough.base), pt(es.punchThrough.now), es.punchThrough.base, es.punchThrough.now); }
      if (es.recoil) {
        const rc = es.recoil, deg = (x) => num(x, 2) + '°';
        const tierName = rc.tier && RECOIL_TIER_NAMES[rc.tier] ? RECOIL_TIER_NAMES[rc.tier].replace(/^./, (c) => c.toUpperCase()) : '';
        const baseText = !(rc.base > 0) ? 'None' : rc.typed ? 'Custom, ' + deg(rc.base) : (tierName || 'Class default') + ', ' + deg(rc.base);
        const nowText = !(rc.base > 0) ? 'None' : !rc.on ? baseText + ' (off)' : rc.now === rc.base ? baseText : deg(rc.now);
        row('recoil', 'Recoil', baseText, nowText, rc.base, rc.on ? rc.now : null, { lowerIsBetter: true, keepBase: !rc.on });
      }
    }
  }

  /* ---------- Enemy ---------- */
  const NO_EFFECT = 'No effect on the damage';
  function insightEnemy(res, model) {
    const en = res.enemy, E = model.enemy, B = res.B;
    const column = E.column || 'Tenno';
    const hitTypes = new Set(res.rows.map((r) => r.type));

    const pools = [];
    const addPool = (key, label, base, scaled, extra) => {
      if (!(scaled > 0) && !(base > 0)) return;
      pools.push(Object.assign({ key, label, base: base > 0 ? base : null, scaled, factor: base > 0 ? scaled / base : null, eximusBase: null }, extra || {}));
    };
    addPool('overguard', 'Overguard', en.ogMult > 0 ? en.overguard / en.ogMult : null, en.overguard);
    addPool('shield', 'Shield', E.shield, en.shield, { eximusBase: E.eximus && en.baseShield !== E.shield ? en.baseShield : null });
    addPool('health', 'Health', E.health, en.health, { eximusBase: E.eximus && en.baseHealth !== E.health ? en.baseHealth : null });
    addPool('armor', 'Armor', E.armor, en.armor);

    const armorSources = [];
    const flat = (E.stripFlat || 0) + B.armorStripFlat;
    if (flat) armorSources.push('flat ' + num(flat));
    const strip = clamp(B.armorStrip - (B.cpAura || 0) + res.cpStrip + (E.stripPct || 0) / 100, 0, 1);   // res.cpStrip: Corrosive Projection, aura copies and the Enemy field capped together at 72%
    if (strip) armorSources.push(pct(strip, 1) + ' armor strip');
    const corr = corrosiveStrip(appliedStacks(model, res, 'Corrosive'), B.corrosionMaxStacks);
    if (corr) armorSources.push(pct(corr, 1) + ' from Corrosive');
    if (appliedStacks(model, res, 'Heat') > 0) armorSources.push('50% from Heat');
    const armor = { scaled: en.armor, net: res.netArmor, removed: en.armor > 0 ? 1 - res.netArmor / en.armor : 0, reduction: res.DR, sources: armorSources };

    const weak = [], resist = [];
    for (const t of TYPE_ORDER) {
      if (t === 'True') continue;
      const m = typeModifier(column, t);
      if (m > 1) weak.push({ type: t, mult: m, hit: hitTypes.has(t) });
      else if (m < 1) resist.push({ type: t, mult: m, hit: hitTypes.has(t) });
    }

    const statuses = res.status.map((s) => {
      const t = s.type;
      const applied = appliedStacks(model, res, t);
      const standing = s.stacks >= 0.5;
      let effect = NO_EFFECT, inert = true;
      const tick = s.tick != null ? s.tick : null;
      const parts = [];
      if (t === 'Viral') { inert = false; parts.push(res.viral > 0 ? 'Damage to health ' + times(1 + res.viral) : 'Raises the damage to health from the first full stack'); }
      else if (t === 'Magnetic') { inert = false; parts.push(res.magnetic > 0 ? 'Damage to shields and Overguard ' + times(1 + res.magnetic) : 'Raises the damage to shields and Overguard from the first full stack'); }
      else if (t === 'Corrosive') { inert = false; parts.push(corr > 0 ? 'Strips ' + pct(corr, 1) + ' of the armor' : 'Strips armor from the first full stack'); }
      else if (t === 'Cold') { inert = false; parts.push(res.isAoE ? 'No critical bonus on area damage (wiki Status Effect)' : res.cdAbs > 0 ? 'Critical multiplier +' + num(res.cdAbs, 2) : 'Raises the critical multiplier from the first full stack'); if (res.ogUp) parts.push('held to ' + res.coldCap + ' stacks while Overguard lasts'); }
      else if (t === 'Puncture') { inert = false; parts.push(res.isAoE ? 'No critical bonus on area damage (wiki Status Effect)' : applied > 0 ? '+' + pct(punctureCCBonus(applied, B.punctureMaxStacks)) + ' critical chance' : 'Raises the critical chance from the first full stack'); }
      else if (t === 'Tau') { inert = false; parts.push(applied > 0 ? 'Status chance x' + num(res.tauSC, 2) + ' (multiplicative, +10% per stack; forced procs unchanged)' : 'Multiplies the status chance by 10% per stack from the first full stack'); }
      else if (t === 'Bind') parts.push('Pull-in of nearby enemies on death: not modelled (Update 45, no numbers beyond 5 m)');
      else if (t === 'Marrow') parts.push('Damage redirection onto the afflicted enemy: not modelled (Update 45)');
      else if (t === 'Rend') parts.push('Health and energy orb drops: not modelled (Update 45)');
      if (tick != null) {
        inert = false;
        if (t === 'Slash') parts.unshift('Bleeds for ' + num(tick) + ' per tick, armor ignored');
        else parts.unshift((t === 'Heat' ? 'Burns' : 'Deals') + (t === 'Heat' ? ' for ' : ' ') + num(tick) + ' per tick' + (res.DR > 0 ? ', reduced by armor' : ''));
      }
      if (t === 'Heat') { inert = false; parts.push(applied > 0 ? 'strips 50% of the armor' : 'strips armor from the first stack'); }
      if (parts.length) effect = parts.join('; ');
      return {
        type: t, share: s.weight, chance: res.SC * s.weight, procsPerSecond: s.perSec, duration: s.duration, cap: s.max, stacks: s.stacks, standing, inert,
        applied, tick, dotDps: s.dotDps != null ? s.dotDps : null, effect
      };
    });
    statuses.sort((x, y) => y.share - x.share || TYPE_ORDER.indexOf(x.type) - TYPE_ORDER.indexOf(y.type));

    return {
      name: (typeof S !== 'undefined' && S && S.enemy && S.enemy.name) || '', faction: E.faction, column,
      level: { entered: E.level, effective: en.level, steelPath: !!E.steelPath, eximus: !!E.eximus, base: E.baseLevel },
      pools, armor, weak, resist, statuses,
      standing: statuses.filter((s) => s.standing).map((s) => s.type),
      below: statuses.filter((s) => !s.standing).map((s) => s.type),
      count: statuses.filter((s) => s.standing).length,
      ogUp: !!res.ogUp, coldCap: res.coldCap,
      immune: res.immune.slice()
    };
  }

  /* ---------- The enemy pool by pool, the kill timeline and the time to kill by level (Breakdown) ---------- */
  const curveName = (g) => (g ? g.charAt(0).toUpperCase() + g.slice(1) : '');
  const SOURCE_TEXT = { lab: 'the Update 45 lab (measured)', census: 'the Update 45 lab census (read at base level)', underframe: 'the game export (Underframe presets)', wiki: 'the wiki', custom: 'your own input' };

  /* insightPools(res, model) -> { level, rows: [{ key, label, base, curve, mult, sp, scaled, perShot, perSec, shots }], armor: { base, mult, scaled, sources, net, reduction, factor }, source, notes: [text] } */
  function insightPools(res, model) {
    const en = res.enemy, E = model.enemy;
    const rate = res.effFR * res.uptime;
    const row = (key, label, base, curve, mult, sp, scaled, perShot) => ({ key, label, base, curve, mult, sp, scaled, perShot, perSec: perShot * rate, shots: perShot > 0 ? scaled / perShot : null });
    const rows = [];
    if (en.overguard > 0) rows.push(row('overguard', 'Overguard', en.ogMult > 0 ? en.overguard / en.ogMult : null, 'Overguard', en.ogMult, 1, en.overguard, res.perShotOg));
    if (en.shield > 0) rows.push(row('shield', 'Shield', en.baseShield, curveName(en.shieldGroup) + ' shield', en.shieldMult, en.spMult, en.shield, res.perShotSh));
    rows.push(row('health', 'Health', en.baseHealth, curveName(en.healthGroup) + ' health', en.healthMult, en.spMult, en.health, res.perShotHp));
    const info = insightEnemy(res, model);
    const armor = en.armor > 0 ? { base: E.armor, mult: en.armorMult, scaled: en.armor, sources: info.armor.sources, net: res.netArmor, reduction: res.DR, factor: res.DM } : null;
    const notes = [];
    const src = E.statsFrom || 'wiki';
    notes.push('Base stats from ' + (SOURCE_TEXT[src] || src) + '; base level ' + (E.baseLevel || 1) + ', level ' + E.level + (E.steelPath ? ' + 100 on the Steel Path' : '') + ' = ' + en.level + '.');
    if (E.healthGroup || E.shieldGroup) notes.push('This unit scales on its own curves, not its faction’s (Update 45 lab): ' + curveName(en.healthGroup) + ' health, ' + curveName(en.shieldGroup) + ' shield.');
    if (E.steelPath) notes.push('Steel Path: +100 levels and ×2.5 health and shields. Provisional: the Steel Path numbers were measured before Update 45 and not retested.');
    if (armor) notes.push('Armor follows the armor curve and is held between 200 and 2,700 at any level; strips act on what that leaves.');
    if (en.overguard > 0) {
      notes.push('Overguard takes every hit first and ignores the faction column, armor and Viral; Magnetic raises the damage to it. While it lasts, Cold holds at 4 stacks. The part of a shot it does not need carries on to the next pool (Update 45 lab).');
      if (!E.eximus && E.innateOverguard > 0) notes.push('Innate Overguard (no Eximus): base ' + num(E.innateOverguard) + ', assumed to scale on the Overguard curve.');
    }
    if (en.shield > 0) notes.push('Shields take the faction column but not armor or Viral; Magnetic raises the damage to them, Toxin goes past them to health. The part of a shot the shield does not need carries on to health.');
    if (en.shield > 0 || en.overguard > 0) {
      notes.push(!res.magBreakOn
        ? 'Magnetic break: not applied. The lab saw Electricity on health when a Magnetic proc breaks shields or Overguard, but the measured amounts do not fit one formula yet (unverified, FORMULAS F41).'
        : res.magBreaks.length
        ? 'Magnetic break (unverified): ' + res.magBreaks.map((b) => 'the ' + b.pool + ' break at ' + num(b.t, 2) + ' s with a ' + pct(b.p, 1) + ' chance of a Magnetic proc on that shot, which adds 8 Electricity instances of ' + num(b.perInst, 1) + ' (' + num(b.health, 1) + ' each on health)').join('; ') + '. Measured on unarmored Grineer (FORMULAS F41); armor and faction are assumed to apply.'
        : 'Magnetic break (unverified): a shot with a Magnetic proc that empties shields or Overguard adds 8 Electricity instances of max / 150; none in this fight.');
    }
    return { level: en.level, rows, armor, source: src, notes };
  }

  /* insightTimeline(res, model, count) -> null when there is no kill, else { total, rows: [{ t, shot, og, sh, hp }], marks: [text] }; count rows at most, evenly spread in time */
  function insightTimeline(res, model, count) {
    const tl = res.timeline;
    if (!tl || !tl.points.length || res.ttk == null) return null;
    const en = res.enemy, pts = tl.points, n = Math.max(2, count || 10);
    const rows = [];
    const end = pts[pts.length - 1].t, start = pts[0].t;
    for (let i = 0; i < n; i++) {
      const at = start + (end - start) * i / (n - 1);
      let best = pts[0];
      for (const p of pts) { if (p.t <= at + 1e-9) best = p; else break; }
      if (!rows.length || rows[rows.length - 1] !== best) rows.push(best);
    }
    const melee = !!(model.weapon && model.weapon.isMelee);
    const word = melee ? 'attack' : 'shot';
    const BY = { shot: 'by ' + word, dot: 'by damage over time', timed: 'by a Blast detonation or a Magnetic break instance' };
    const marks = [];
    for (const m of tl.marks) {
      if (m.kind === 'overguard' || m.kind === 'shield') marks.push((m.kind === 'overguard' ? 'Overguard' : 'Shield') + ' gone at ' + num(m.t, 2) + ' s, ' + BY[m.by] + (m.by === 'shot' ? ' ' + m.shot : ' after ' + word + ' ' + m.shot) + '.');
      else if (m.kind === 'reload') marks.push('First reload after ' + word + ' ' + m.shot + ' at ' + num(m.t, 2) + ' s: the next ' + word + ' leaves ' + num(m.gap, 2) + ' s later.');
      else if (m.kind === 'kill') marks.push('Killed at ' + num(m.t, 2) + ' s ' + (m.by === 'dot' ? 'by damage over time after ' + word + ' ' + m.shot : 'by ' + word + ' ' + m.shot) + (res.travel > 0 ? ', plus ' + num(res.travel, 2) + ' s of travel: ' + num(res.ttk, 2) + ' s' : '') + '.');
    }
    return { total: en.overguard + en.shield + en.health, max: { og: en.overguard, sh: en.shield, hp: en.health }, rows, marks };
  }

  /* insightLevels(model, levels) -> [{ level, steelPath, effective, og, sh, hp, armor, net, perShot, shots, ttk, selected }]: the same build against the same enemy at other levels,
     with and without the Steel Path (one full calculate() each, remembered for the last build). */
  let levelMemo = { key: null, rows: null };
  function insightLevels(model, levels) {
    const E = model.enemy;
    const want = Array.from(new Set((levels || [1, 100]).concat([E.level]))).filter((x) => x > 0).sort((a, b) => a - b);
    const key = JSON.stringify(model) + '|' + want.join(',');
    if (levelMemo.key === key) return levelMemo.rows;
    const rows = [];
    for (const L of want) {
      for (const sp of [false, true]) {
        const m = Object.assign({}, model, { enemy: Object.assign({}, E, { level: L, steelPath: sp }) });
        const r = calculate(m);
        rows.push({ level: L, steelPath: sp, effective: r.enemy.level, og: r.enemy.overguard, sh: r.enemy.shield, hp: r.enemy.health, armor: r.enemy.armor, net: r.netArmor, perShot: r.perShotHp, shots: r.shotsToKill, ttk: r.ttk, selected: L === E.level && sp === !!E.steelPath });
      }
    }
    levelMemo = { key, rows };
    return rows;
  }
  window.appliedStacks = appliedStacks;
  window.insightPools = insightPools;
  window.insightTimeline = insightTimeline;
  window.insightLevels = insightLevels;
  window.insightShot = insightShot;
  window.insightKill = insightKill;
  window.insightMods = insightMods;
  window.insightStats = insightStats;
  window.insightEnemy = insightEnemy;
}());
