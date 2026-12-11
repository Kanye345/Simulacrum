'use strict';
// Moved unchanged from the calculator's single page (lines 1752 to 2134): __selfTest. Run it in the console.

/* =====================================================================
   SELF TEST: runs the real engine against the wiki's own worked examples
   ===================================================================== */
function testModel(o) {
  const base = {
    weapon: { name: 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 0, reload: 0 },
    attack: { name: 'Test', damage: { Impact: 100 }, cc: 0, cd: 1, sc: 0, fr: 1, ms: 1, forced: [], kind: 'normal', trigger: 'Auto' },
    progenitor: null, effects: [],
    cond: { quantize: true, hit: 'body', headCrits: true, comboHits: 0, coMode: 'additive', uniqueStatuses: 0 },
    enemy: { faction: 'Anarchs', baseLevel: 1, health: 1000000, shield: 0, armor: 0, head: 3, column: 'Tenno', level: 1, stacks: {}, procResists: [] }
  };
  const m = Object.assign({}, base, o || {});
  m.attack = Object.assign({}, base.attack, (o && o.attack) || {});
  m.cond = Object.assign({}, base.cond, (o && o.cond) || {});
  m.enemy = Object.assign({}, base.enemy, (o && o.enemy) || {});
  return m;
}
/* test helpers: inline entries run through the same expandEntry the page uses */
function testEntry(o) { return Object.assign({ id: 't', name: 'Test buff', source: 'ability', appliesTo: ['all'], scaling: 'none', effects: [] }, o); }
function testCtx(o) {
  return Object.assign({
    tokens: new Set(['primary', 'rifle']), weaponName: 'Braton Prime', strength: 1, allyStrength: 1, comboMult: 1, uniq: 0, punctureStacks: 0,
    aim: false, heavy: false, slam: false, slide: false, incarn: false, isMelee: false
  }, o || {});
}
function testExpand(items, ctx) {
  const out = [];
  for (const it of items) {
    const en = Array.isArray(it) ? it[0] : it, s = Array.isArray(it) ? it[1] : {};
    for (const x of expandEntry(en, s, ctx || testCtx())) out.push(x);
  }
  return out;
}
function selfTest() {
  const out = [];
  const near = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 1e-6 : tol);
  const add = (name, expected, got, tol) => out.push({ name, expected, got, pass: typeof expected === 'number' ? near(expected, got, tol) : expected === got });
  const q = calculate(testModel({ attack: { damage: { Impact: 30, Puncture: 30, Slash: 40 } } }));
  add('Quantization: Impact 30 of 100 base', 31.25, q.raw.find((r) => r.type === 'Impact').q);
  add('Quantization: Puncture 30 of 100 base', 31.25, q.raw.find((r) => r.type === 'Puncture').q);
  add('Quantization: Slash 40 of 100 base', 40.625, q.raw.find((r) => r.type === 'Slash').q);
  const ch = calculate(testModel({ attack: { damage: { Impact: 30, Puncture: 30, Slash: 40 } }, enemy: { column: 'Infested', faction: 'Infested' } }));
  add('Charger (Infested, Slash +50%) total per shot', 123.4375, ch.perShotHp);
  add('DoT: Heat seed 40, +60% Heat: (40 + 1) x 0.5 x 1.6', 32.8, dotTick({ type: 'Heat', seedBase: 40, faction: 0, elemBonus: 0.6 }), 0.005);
  add('DoT: Toxin seed 40, +225% Toxin, Primed Bane 55%: (40 x 1.55 + 1) x 0.5 x 3.25 x 1.55', 158.68, dotTick({ type: 'Toxin', seedBase: 40, faction: 0.55, elemBonus: 2.25 }), 0.005);
  add('DoT: Slash seed 40, Primed Bane 55%: (40 x 1.55 + 1) x 0.35 x 1.55', 34.18, dotTick({ type: 'Slash', seedBase: 40, faction: 0.55 }), 0.005);
  const br = calculate(testModel({ attack: { cc: 0.12, cd: 2 }, effects: [{ stat: 'cc', value: 1.5, k: 1 }, { stat: 'cc', value: 1.35, k: 1 }] }));
  add('Braton crit chance 12% x (1 + 150% + 135%)', 0.462, br.CC);
  const lk = calculate(testModel({ attack: { cc: 2, cd: 2 }, effects: [{ stat: 'cd', value: 1.2, k: 1 }], cond: { hit: 'head' } }));
  add('Lanka orange headshot crit, CD 2.0 + 120% = 4.4: 3 x (1 + 2 x (2 x 4.4 - 1))', 3 * (1 + 2 * (2 * (quantCD(2) * 2.2) - 1)), lk.tiers.find((t) => t.tier === 2).head, 1e-9);
  const eclipse = testEntry({ name: 'Eclipse', scaling: 'strength', effects: [{ stat: 'mult', value: 2.0 }] });
  const roar = testEntry({ name: 'Roar', scaling: 'strength', effects: [{ stat: 'faction', value: 0.5 }] });
  const vex = testEntry({ name: 'Vex Armor', scaling: 'strength', effects: [{ stat: 'base', value: 2.75 }] });
  const ec = calculate(testModel({ attack: { damage: { Impact: 250 } }, effects: [{ stat: 'base', value: 1.65, k: 1 }].concat(testExpand([eclipse], testCtx({ strength: 1.3 }))) }));
  add('Eclipse: 250 x (1 + 1.65) x (1 + 2.0 x 1.3)', 2385, ec.perShotHp, 1e-6);
  const ro = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: testExpand([roar], testCtx({ strength: 1.3 })) }));
  add('Roar: 100 x (1 + 0.5 x 1.3)', 165, ro.perShotHp, 1e-6);
  const vx = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'base', value: 1.65, k: 1 }].concat(testExpand([vex], testCtx({ strength: 1.3 }))) }));
  add('Vex Armor: 100 x (1 + 1.65 + 2.75 x 1.3)', 622.5, vx.perShotHp, 1e-6);
  add('Armor damage reduction at 2700', 0.9, armorReduction(2700));
  add('Armor damage reduction at 300', 0.3, armorReduction(300));
  add('Viral at 10 stacks multiplier', 4.25, 1 + viralBonus(10));
  const el = combineElements([{ type: 'Toxin', amount: 90 }, { type: 'Heat', amount: 90 }, { type: 'Cold', amount: 90 }, { type: 'Toxin', amount: 10 }]);
  add('Elements: Toxin, Heat, Cold, Toxin = Gas + Cold (second Toxin joins Gas)', 'Gas:190|Cold:90', el.map((s) => s.type + ':' + s.amount).join('|'));
  const vi = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'element:Toxin', value: 0.9, k: 1 }, { stat: 'element:Cold', value: 0.9, k: 1 }] }));
  add('Cold + Toxin mods make Viral', 'Viral', (vi.raw.find((r) => r.type === 'Viral') || {}).type);

  /* ---- buff pools (new) ---- */
  const bane = testEntry({ name: 'Primed Bane of Grineer', source: 'mod', effects: [{ stat: 'faction', value: 0.55 }] });
  const fa = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: testExpand([roar, bane]) }));
  add('Roar 50% + Primed Bane 55% are additive: x2.05', 205, fa.perShotHp, 1e-6);
  const link = testEntry({ name: 'Parasitic Link', scaling: 'strength', effects: [{ stat: 'mult', value: 0.25 }, { stat: 'strengthMult', value: 0.25 }] });
  /* scenario: Nidus (ally) links you; your strength becomes x1.25, so your self-cast Eclipse is 2.0 x 1.25 and the link multiplier stays x1.25 at the ally's 100% */
  const linkAlly = [link, { who: 'ally' }];
  const scen = (items) => { const c0 = testCtx(); const s = strengthFrom(testExpand(items, c0), 1).total; return calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: testExpand(items, testCtx({ strength: s })) })); };
  add('Eclipse 200% and Parasitic Link 25% are multiplicative: x3 x1.25' + ' (own Eclipse boosted by the link: x3.5 x1.25)', 437.5, scen([eclipse, linkAlly]).perShotHp, 1e-6);
  add('Eclipse cast by an ally is not boosted by your link: x3 x1.25', 375, scen([[eclipse, { who: 'ally' }], linkAlly]).perShotHp, 1e-6);
  add('Parasitic Link strengthMult: strength 100% -> 125%', 1.25, strengthFrom(testExpand([link]), 1).total);
  add('Intensify 30% + Link: (1 + 0.3) x 1.25', 1.625, strengthFrom(testExpand([testEntry({ name: 'Intensify', source: 'mod', effects: [{ stat: 'strength', value: 0.3 }] }), link]), 1).total);
  add('entryStrengthAdd: a -30% strength entry contributes -0.3', -0.3, entryStrengthAdd(testEntry({ name: 'Penalty', source: 'aura', effects: [{ stat: 'strength', value: -0.3 }] }), {}, testCtx()));
  const av = calculate(testModel({ attack: { cc: 0.12, cd: 2 }, effects: [{ stat: 'cc', value: 1.5, k: 1 }, { stat: 'ccAbs', value: 0.45, k: 1 }] }));
  add('Arcane Avenger is flat: 12% x (1 + 150%) + 45% = 75%', 0.75, av.CC);
  const cr = calculate(testModel({ attack: { cc: 1, cd: 2 }, effects: [{ stat: 'cd', value: 1.2, k: 1 }, { stat: 'cdAbs', value: 3, k: 1 }] }));
  add('Arcane Crepuscular is flat crit damage: 2.0 x (1 + 1.2) + 3 = 7.4 (base 2.0 is quantized to 32/4095 first)', quantCD(2) * 2.2 + 3, cr.CD, 1e-9);
  const vu = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'vuln', value: 1, k: 1 }, { stat: 'vulnAdd', value: 0.5, k: 1 }, { stat: 'vulnAdd', value: 0.25, k: 1 }] }));
  add('Vulnerability: Molecular Prime x2 with Petrify and Jade Judgement additive: x2 x 1.75', 350, vu.perShotHp, 1e-6);
  const reverie = testEntry({
    name: 'Daring Reverie', source: 'incarnon', conditional: true, appliesTo: ['primary'],
    effects: [{ stat: 'flatBase', value: 'X' }, { condition: 'With Channeled Ability active', stat: 'flatBase', value: 'Y' }],
    variants: { 'Braton Prime': { X: 4, Y: 38 } }
  });
  const serr = testEntry({ name: 'Serration', source: 'mod', effects: [{ stat: 'base', value: 1.65 }] });
  const rv = calculate(testModel({ attack: { damage: { Impact: 35 } }, effects: testExpand([reverie, serr]) }));
  add('Incarnon Braton Prime Daring Reverie: base 35 + 4 flat, Serration multiplies 39: 39 x 2.65', 103.35, rv.perShotHp, 1e-6);
  add('Daring Reverie second effect (Y) stays off until its condition is ticked', 1, testExpand([reverie]).length);
  add('Daring Reverie with the condition on adds both flat bonuses (4 + 38)', 42, testExpand([[reverie, { c: { 'With Channeled Ability active': true } }]]).reduce((a, x) => a + x.value, 0));
  const galv = testEntry({ name: 'Galvanized Aptitude', source: 'mod', effects: [{ stat: 'coPerStatus', value: 0.4, condition: 'On Kill (20s)', conditional: true, maxStacks: 2, stackLabel: 'kills' }] });
  const ga = calculate(testModel({ attack: { damage: { Impact: 35 } }, cond: { uniqueStatuses: 1 }, effects: testExpand([[testEntry({ name: 'Flat', effects: [{ stat: 'flatBase', value: 4 }] }), {}], [galv, { c: { 'On Kill (20s)': true } }]]) }));
  add('Galvanized Aptitude with flatBase: per-status bonus uses B = 35, not 39: 39 + 35 x 0.8 (0.4 x 2 kill stacks)', 67, ga.perShotHp, 1e-6);
  add('Corrosion with corrosionMaxStacks 3: 13 stacks = 98% strip', 0.98, corrosiveStrip(13, 3));
  add('Corrosion without extra stacks stays at 80%', 0.8, corrosiveStrip(13, 0));
  const vg = calculate(testModel({ attack: { cc: 0.5, cd: 2 }, effects: [{ stat: 'critTierUp', value: 0.25, k: 1 }] }));
  add('Vigilante critTierUp 0.25 at CC 0.5, CD 2: average 1 + (0.5 + 0.125) x (quantCD(2) - 1)', 1 + 0.625 * (quantCD(2) - 1), vg.bodyAvg, 1e-9);
  add('Vigilante tier table probabilities add to 1', 1, vg.tiers.reduce((a, t) => a + t.prob, 0), 1e-9);
  const mg = calculate(testModel({ attack: { ms: 1.2 }, effects: [{ stat: 'multishotShotMult', value: 0.6, k: 1 }] }));
  add('multishotShotMult 0.6 with MS 1.2: factor 1 + 0.2 x 1.6 = 1.32', 132, mg.perShotHp, 1e-6);

  /* ---- scaling, scope, conditions (new) ---- */
  const ally = testExpand([[testEntry({ scaling: 'strength', effects: [{ stat: 'base', value: 0.5 }] }), { who: 'ally' }]], testCtx({ strength: 1.3, allyStrength: 2 }));
  add('Ally caster strength is used when the caster switch says Ally: 0.5 x 2', 1, ally[0].value, 1e-9);
  const stk = testEntry({ name: 'Strain Infection', source: 'mod', effects: [{ stat: 'cd', value: 0.2, condition: 'Per cyst', conditional: true, maxStacks: 8, stackLabel: 'cysts' }] });
  add('Stacks default to the maximum: 8 cysts x 20% = 160%', 1.6, testExpand([[stk, { c: { 'Per cyst': true } }]])[0].value, 1e-9);
  add('Stacks input is clamped to the maximum and used when given', 0.6, testExpand([[stk, { c: { 'Per cyst': true }, s: { 'k:cysts|8': 3 } }]])[0].value, 1e-9);
  const modal = testEntry({ source: 'incarnon', effects: [{ stat: 'base', value: 1, mode: 'incarnon' }, { stat: 'fr', value: 0.5, mode: 'normal' }, { stat: 'ms', value: 0.1 }] });
  add('Incarnon mode: normal attack keeps normal and both effects', 'fr,ms', testExpand([modal], testCtx({ incarn: false })).map((x) => x.stat).join(','));
  add('Incarnon mode: Incarnon Form attack keeps incarnon and both effects', 'base,ms', testExpand([modal], testCtx({ incarn: true })).map((x) => x.stat).join(','));
  add('Scope: melee entry hidden for a rifle', 'hide', entryFit(testEntry({ appliesTo: ['melee'] }), weaponTokens({ slot: 'primary', class: 'Rifle' })));
  add('Scope: amp entry greyed', 'grey', entryFit(testEntry({ appliesTo: ['amp'] }), weaponTokens({ slot: 'primary', class: 'Rifle' })));
  add('Scope: sniper rifle gets rifle, sniper and primary tokens', 'primary,rifle,sniper', Array.from(weaponTokens({ slot: 'primary', class: 'Sniper Rifle' })).sort().join(','));
  add('Scope: shotguns are excluded by Arcane Acceleration', 'hide', entryFit(testEntry({ appliesTo: ['primary'], excludes: ['shotgun'] }), weaponTokens({ slot: 'primary', class: 'Shotgun' })));
  const kg = calculate(testModel({ attack: { cc: 0.5, cd: 2 }, effects: [{ stat: 'ccBodyshotMult', value: 0, k: 1 }] }));
  add('Sicarus King’s Gambit: x0 critical chance on body hits', 0, kg.CC);
  const kh = calculate(testModel({ attack: { cc: 0.5, cd: 2 }, cond: { hit: 'head' }, effects: [{ stat: 'ccBodyshotMult', value: 0, k: 1 }] }));
  add('Sicarus King’s Gambit: headshots keep their critical chance', 0.5, kh.CC);
  const xa = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'extraHit:Void', value: 0.26, k: 1 }] }));
  add('Extra hit (Xata rule): 100 + 26% as Void = 126', 126, xa.perShotHp, 1e-6);
  const hm = calculate(testModel({ attack: { damage: { Impact: 100 } }, cond: { hit: 'head' }, effects: [{ stat: 'headshotMult', value: 0.4, k: 1 }] }));
  add('Headshot damage +40%: 100 x 3 x 1.4', 420, hm.perShotHp, 1e-6);
  const hv = calculate(testModel({ weapon: { name: 'Test', slot: 'melee', isMelee: true }, attack: { kind: 'heavy', name: 'Heavy Attack' }, effects: [{ stat: 'heavyDamage', value: 1, k: 1 }] }));
  add('Heavy attack damage +100% only on heavy attacks', 200, hv.perShotHp, 1e-6);
  const nh = calculate(testModel({ weapon: { name: 'Test', slot: 'melee', isMelee: true }, attack: { kind: 'normal', name: 'Normal Attack' }, effects: [{ stat: 'heavyDamage', value: 1, k: 1 }] }));
  add('Heavy attack damage is ignored on normal attacks', 100, nh.perShotHp, 1e-6);
  const ea = calculate(testModel({ weapon: { name: 'Test', slot: 'primary', isMelee: false, magazine: 10, reload: 2 }, effects: [{ stat: 'magFlat', value: 5, k: 1 }, { stat: 'mag', value: 1, k: 1 }] }));
  add('Magazine: flat rounds are added after the % bonus (10 x 2 + 5)', 25, ea.mag);
  const ab = calculate(testModel({ attack: { damage: { Impact: 100 }, fr: 2 }, weapon: { name: 'Test', slot: 'primary', isMelee: false, magazine: 10, reload: 2 }, effects: [{ stat: 'ammoEfficiency', value: 0.5, k: 1 }] }));
  add('Ammo efficiency 50% doubles the shots per magazine', 20, ab.shotsPerMag, 1e-9);
  const dr = calculate(testModel({ attack: { cc: 1, cd: 2 }, effects: [{ stat: 'baseSC', value: 0.3, derivedFrom: 'critChance', cap: 0.4, k: 1 }] }));
  add('Derived base status chance: 30% of crit chance (100%), capped at 40%: 0.3', 0.3, dr.SC, 1e-9);
  const lk2 = testExpand([link], testCtx({ strength: 1.25 })).filter((x) => x.stat === 'mult')[0];
  add('Parasitic Link self-cast: its own strengthMult does not scale its own multiplier (0.25, not 0.3125)', 0.25, lk2.value, 1e-9);
  const lk3 = testExpand([[link, { who: 'ally' }]], testCtx({ strength: 1.25, allyStrength: 2 })).filter((x) => x.stat === 'mult')[0];
  add('Parasitic Link cast by an ally uses the ally strength: 0.25 x 2', 0.5, lk3.value, 1e-9);
  /* ---- mod rank, slots and the example build (new) ---- */
  const serrR = testEntry({ name: 'Serration', source: 'mod', maxRank: 10, effects: [{ stat: 'base', value: 1.65 }] });
  const rk = (r) => testExpand([[serrR, r == null ? {} : { rank: r }]])[0].value;
  add('Serration at rank 0 is +15%', 0.15, rk(0), 1e-9);
  add('Serration at rank 5 is +90%', 0.9, rk(5), 1e-9);
  add('Serration at rank 10 is +165%', 1.65, rk(10), 1e-9);
  add('No stored rank means max rank and reproduces +165% exactly', 1.65, rk(null), 0);
  const galvR = testEntry({ name: 'Galvanized Chamber', source: 'mod', maxRank: 10, effects: [{ stat: 'ms', value: 0.8 }, { stat: 'ms', value: 0.3, condition: 'On Kill', conditional: true, maxStacks: 5, stackLabel: 'kills' }] });
  add('Galvanized maxStacks are unchanged by rank', 5, analyze(galvR).stacks[0].max);
  const gv0 = testExpand([[galvR, { rank: 0, c: { 'On Kill': true } }]]);
  add('Rank 0 scales the value, not the stack count: 0.3 x 5 stacks x 1/11', 0.3 * 5 / 11, gv0[1].value, 1e-9);
  const solveState = (mut) => { const keep = S; S = exampleFixture(); try { if (mut) mut(S); return solve().res; } finally { S = keep; } };
  const hasType = (r, t) => r.raw.some((x) => x.type === t);
  const ex = solveState();
  add('Example build at max rank reproduces 1,166 per shot (1,165 before the base critical damage was quantized)', 1166, Math.round(ex.perShotHp));
  add('Example build combines Infected Clip and Cryo Rounds into Viral', true, hasType(ex, 'Viral'));
  const sw = solveState(() => { const a = S.slots.findIndex((x) => x.mod === 'Infected Clip'), b = S.slots.findIndex((x) => x.mod === 'Cryo Rounds'); swapSlots(a, b); });
  add('Swapping the Infected Clip and Cryo Rounds slots keeps Viral', true, hasType(sw, 'Viral'));
  const hf = solveState(() => { S.slots[4] = newSlot('Hellfire'); S.slots[5] = newSlot('Infected Clip'); S.slots[6] = newSlot('Cryo Rounds'); });
  add('Hellfire before Infected Clip gives Gas + Cold instead of Viral', 'Gas,Cold,noViral', [hasType(hf, 'Gas') ? 'Gas' : '-', hasType(hf, 'Cold') ? 'Cold' : '-', hasType(hf, 'Viral') ? 'Viral' : 'noViral'].join(','));
  add('Exilus slot rejects a non-Exilus mod', false, slotAccepts(8, { name: 'Serration' }));
  add('Exilus slot accepts an Exilus mod', true, slotAccepts(8, { name: 'Speed Holster', exilus: true }));
  add('Exilus slot rejects a riven', false, slotAccepts(8, null));
  add('Normal slots take any mod', true, slotAccepts(3, { name: 'Serration' }));
  const keepS = S; S = exampleFixture();
  let refused = null;
  try { refused = swapSlots(0, 8); } finally { S = keepS; }
  add('Swapping a normal mod into the Exilus slot is refused', false, refused);
  /* ---- empty start and Reset (new) ---- */
  const d0 = defaultState();
  add('Initial state has 0 equipped mods (8 slots, Exilus and riven included)', 0, d0.slots.filter((x) => x.mod).length);
  add('Initial state has no arcane, buff or Incarnon perk selected', 0, Object.keys(d0.sel).filter((k) => d0.sel[k] && d0.sel[k].on).length);
  add('Initial state has no custom modifier values', 0, d0.custom.filter((r) => Number(r.val)).length);
  add('Initial weapon is Braton Prime, Normal Attack, debuffs on Auto', 'primary|Braton Prime|0|auto', d0.weapon + '|' + d0.attack + '|' + d0.enemy.dmode);
  const fxs = exampleFixture();
  fxs.weapon = Array.from(IDX.weapon.keys()).find((k) => k !== fxs.weapon);
  fxs.sel['ability-rhino-roar'] = { on: true, c: {}, s: {} };
  fxs.slots[8] = newSlot('__riven'); fxs.custom[0].val = 5; fxs.enemy.dmode = 'manual'; fxs.enemy.level = 77;
  const rs = resetState(fxs);
  add('After Reset: 0 equipped mods and no buffs, custom rows cleared', '0,0,0', [rs.slots.filter((x) => x.mod).length, Object.keys(rs.sel).filter((k) => rs.sel[k] && rs.sel[k].on).length, rs.custom.filter((r) => Number(r.val)).length].join(','));
  add('After Reset: weapon, enemy level kept and debuffs back to Auto', fxs.weapon + '|77|auto', rs.weapon + '|' + rs.enemy.level + '|' + rs.enemy.dmode);
  add('After Reset the result is the unmodded weapon (no effects)', 0, (() => { const keep = S; S = rs; try { return buildModel().effects.length; } finally { S = keep; } })());
  /* ---- mod fitment, Flawed removal and riven stats (new) ---- */
  const fitsBy = (key, modName) => { const w = IDX.weapon.get(key), m = IDX.mod.get(modName); return !!(w && m && modFits(m, w, weaponInfo(w))); };
  const bowW = DATA.weapons.find((w) => w.class === 'Bow'), meleeW = DATA.weapons.find((w) => w.slot === 'melee' && w.class === 'Sword');
  add('Hek (primary shotgun) fits Contagious Spread and Vicious Spread', true, fitsBy('primary|Hek', 'Contagious Spread') && fitsBy('primary|Hek', 'Vicious Spread'));
  add('Brakk (shotgun sidearm) fits Hornet Strike', true, fitsBy('secondary|Brakk', 'Hornet Strike'));
  add('Brakk does not fit Contagious Spread or Point Blank', false, fitsBy('secondary|Brakk', 'Contagious Spread') || fitsBy('secondary|Brakk', 'Point Blank'));
  add('Braton fits Serration and not Hornet Strike', 'true,false', fitsBy('primary|Braton', 'Serration') + ',' + fitsBy('primary|Braton', 'Hornet Strike'));
  add('A bow fits Serration', true, !!bowW && fitsBy(bowW.slot + '|' + bowW.name, 'Serration'));
  add('A melee weapon fits Pressure Point', true, !!meleeW && fitsBy(meleeW.slot + '|' + meleeW.name, 'Pressure Point'));
  add('No Flawed mod exists in the data', 0, DATA.mods.filter((m) => m.class === 'Flawed' || /^Flawed /.test(m.name)).length);
  const rvTick = (rows) => {
    const r = calculate(testModel({ attack: { damage: { Slash: 100 }, sc: 1 }, effects: rivenEffects(rows, false) }));
    return r.status.find((s) => s.type === 'Slash').tick;
  };
  add('A riven with Status Damage +90% raises the DoT seed by x1.9 but not the +1: (100 x 1.9 + 1) / (100 + 1)', 191 / 101, rvTick([{ stat: 'statusDamage', val: 90 }]) / rvTick([]), 1e-9);
  add('Riven faction damage is entered as the multiplier: x1.45 is +45%', 0.45, rivenEffects([{ stat: 'faction:Grineer', val: 1.45 }], false)[0].value, 1e-9);
  add('Riven values can be negative: -40% critical chance', -0.4, rivenEffects([{ stat: 'cc', val: -40 }], false)[0].value, 1e-9);
  add('Melee-only riven traits do not apply to a gun, gun-only ones do not apply to melee', '0,0', [rivenEffects([{ stat: 'finisherDamage', val: 50 }], false).length, rivenEffects([{ stat: 'ms', val: 50 }], true).length].join(','));
  /* ---- ability choices, per-effect scaling, new stats (new) ---- */
  const entryById = (id, what) => {
    const en = IDX.entry.get(id);
    if (!en) add('Data: entry ' + id + ' is missing (needed for: ' + what + ')', true, false);
    return en || null;
  };
  /* state for a real entry: every condition on, chosen options by key (a RegExp picks the first option that matches), stack counts */
  const stFor = (en, ch, stacks) => {
    const s = { on: true, c: {}, s: {}, ch: {} };
    for (const c of analyze(en).conds) s.c[c.text] = true;
    for (const k of Object.keys(ch || {})) {
      const want = ch[k], c = (en.choices || []).find((x) => x.key === k);
      s.ch[k] = want instanceof RegExp ? ((c && c.options.find((o) => want.test(o))) || '?') : want;
    }
    if (stacks != null) { const sp = analyze(en).stacks[0]; if (sp) s.s[sp.key] = stacks; }
    return s;
  };
  /* an augment that used to be its own entry: its host entry (through formerIds) and the key of that augment (the old id ends with it) */
  const augHost = (oldId, what) => {
    const en = entryById(resolveId(oldId), what);
    if (!en) return null;
    const a = (en.augments || []).find((x) => oldId.endsWith('-' + x.key));
    if (!a) { add('Data: ' + oldId + ' is no augment of ' + en.id + ' (needed for: ' + what + ')', true, false); return null; }
    return { en, key: a.key };
  };
  /* stFor with that augment switched on; stacks go to the augment's own stack input */
  const stAug = (h, ch, stacks) => {
    const s = stFor(h.en, ch);
    s.aug = { [h.key]: true };
    if (stacks != null) { const sp = analyze(h.en).stacks.find((x) => x.aug === h.key) || analyze(h.en).stacks[0]; if (sp) s.s[sp.key] = stacks; }
    return s;
  };
  const sumStat = (list, stat) => { const m = list.filter((x) => x.stat === stat); return m.length ? m.reduce((a, x) => a + x.value, 0) : null; };
  const xp = (en, st, strength) => expandEntry(en, st, testCtx({ strength: strength == null ? 1 : strength }));
  const expandAll2 = (items, ctx) => { const o = []; for (const it of items) for (const x of expandEntry(it[0], it[1], ctx)) o.push(x); return o; };
  const resup = entryById('ability-cyte-09-resupply', 'Resupply choices');
  if (resup) {
    const a = xp(resup, stFor(resup, { element: 'Viral', weapon: /^Other/ }));
    add('Resupply with Viral: extra hit Viral 0.25 and forced Viral proc 1', '0.25,1', sumStat(a, 'extraHit:Viral') + ',' + sumStat(a, 'forcedProc:Viral'));
    add('Resupply with Viral: no fixed Heat effect is left', null, sumStat(a, 'extraHit:Heat'));
    const b = xp(resup, stFor(resup, { element: 'Viral', weapon: /^Sniper/ }));
    add('Resupply with Viral and a sniper rifle: extra hit 0.5', 0.5, sumStat(b, 'extraHit:Viral'), 1e-9);
    const c2 = xp(resup, stFor(resup, { element: 'Viral', weapon: /^Other/ }), 2);
    add('Resupply at 200% strength: extra hit 0.5, forced proc stays 1', '0.5,1', sumStat(c2, 'extraHit:Viral') + ',' + sumStat(c2, 'forcedProc:Viral'));
    const d2 = xp(resup, stFor(resup, { element: 'Viral', weapon: /^Sniper/ }), 2);
    add('Resupply sniper option at 200% strength: extra hit 1.0, forced proc stays 1', '1,1', sumStat(d2, 'extraHit:Viral') + ',' + sumStat(d2, 'forcedProc:Viral'));
    add('Resupply summary lists only the chosen element and weapon option', 'Extra Viral hit +25%', summarize(resup, 'Braton Prime', stFor(resup, { element: 'Viral', weapon: /^Other/ })).split('; ')[0]);
  }
  const valence = augHost('augment-lavos-valence-formation', 'Valence Formation choices');
  if (valence) {
    const a = xp(valence.en, stAug(valence, { element: 'Gas' }));
    add('Valence Formation with Gas: added Gas 2 and forced Gas proc 1', '2,1', sumStat(a, 'elementAdd:Gas') + ',' + sumStat(a, 'forcedProc:Gas'));
  }
  const eclipse2 = entryById('ability-mirage-eclipse', 'Eclipse choices');
  if (eclipse2) {
    add('Eclipse Solar + Helminth: separate multiplier 0.3', 0.3, sumStat(xp(eclipse2, stFor(eclipse2, { mode: /^Solar/, version: 'Helminth' })), 'mult'), 1e-9);
    add('Eclipse Solar + Warframe: separate multiplier 2', 2, sumStat(xp(eclipse2, stFor(eclipse2, { mode: /^Solar/, version: 'Warframe' })), 'mult'), 1e-9);
    add('Eclipse Lunar: no separate multiplier', null, sumStat(xp(eclipse2, stFor(eclipse2, { mode: /^Lunar/, version: 'Warframe' })), 'mult'));
  }
  const tt = augHost('augment-gauss-thermal-transfer', 'Thermal Transfer choices');
  if (tt) {
    const a = xp(tt.en, stAug(tt, { field: /Blast/ }));
    add('Thermal Transfer "Both = Blast": added Blast 1.5 and nothing else', 'elementAdd:Blast=1.5', a.map((x) => x.stat + '=' + x.value).join(','));
  }
  const esh = entryById('ability-volt-electric-shield', 'Electric Shield stacks');
  if (esh) {
    const a = xp(esh, stFor(esh, {}, 3));
    add('Electric Shield with 3 shields: added Electricity 1.5, crit damage multiplier stays x2', '1.5,2', sumStat(a, 'elementAdd:Electricity') + ',' + sumStat(a, 'cdMult'));
  }
  const fj = augHost('augment-excalibur-furious-javelin', 'stacks and strength together');
  if (fj) {
    const meleeCtx = testCtx({ strength: 2, tokens: new Set(['melee', 'sword']), weaponName: 'Skana', isMelee: true });
    add('Furious Javelin with 2 stacks at 200% strength on a melee weapon: 0.15 x 2 x 2 = 0.6', 0.6, sumStat(expandEntry(fj.en, stAug(fj, {}, 2), meleeCtx), 'mult'), 1e-9);
    add('Furious Javelin is off until its augment toggle is on', null, sumStat(expandEntry(fj.en, stFor(fj.en, {}, 2), meleeCtx), 'mult'));
    add('Furious Javelin does not apply to a primary weapon', null, sumStat(xp(fj.en, stAug(fj, {}, 2), 2), 'mult'));
  }
  const capEntry = (scales) => testEntry({ scaling: 'strength', effects: [{ stat: 'base', value: 5, cap: 1, capScales: scales }] });
  add('Cap that scales with strength: cap 1 at 200% strength is 2', 2, xp(capEntry(true), {}, 2)[0].value, 1e-9);
  add('Cap that does not scale: cap 1 stays 1 at 200% strength', 1, xp(capEntry(false), {}, 2)[0].value, 1e-9);
  const mixed = testEntry({ scaling: 'strength', effects: [{ stat: 'base', value: 0.5 }, { stat: 'fr', value: 0.2, scaling: 'none' }, { stat: 'sc', value: 0.3, scaling: 'duration' }] });
  const mx = xp(mixed, {}, 2);
  add('Per-effect scaling: own scaling none or duration is not multiplied by strength', '1,0.2,0.3', [sumStat(mx, 'base'), sumStat(mx, 'fr'), sumStat(mx, 'sc')].join(','));
  const alsoS = testEntry({ scaling: 'none', alsoScalesWith: 'strength', effects: [{ stat: 'base', value: 0.5 }, { stat: 'fr', value: 0.2, scaling: 'none' }] });
  const al = xp(alsoS, {}, 2);
  add('alsoScalesWith strength: effects without own scaling scale, own none does not', '1,0.2', sumStat(al, 'base') + ',' + sumStat(al, 'fr'));
  const sumTxt = summarize(testEntry({ scaling: 'strength', effects: [{ stat: 'extraHit:Viral', value: 0.25 }, { stat: 'fr', value: 0.2, scaling: 'none' }] }), 'Braton Prime', {}, testCtx({ strength: 2.3 }));
  add('Row summary shows the value at the caster strength and marks fixed parts', 'Extra Viral hit +25% (+57.5% at 230% ability strength); Fire rate / attack speed +20% (fixed)', sumTxt);
  add('Choice text lists every chosen option, defaults included', ' (Heat, Other weapon)', resup ? choiceText(resup, {}) : ' (Heat, Other weapon)');

  /* ---- per-ally strength, pad stacking, in-game multiplier override (new) ---- */
  const od = entryById('ability-vauban-minelayer-overdriver', 'Overdriver pads');
  if (od) {
    const xo = (extra, ctxo) => sumStat(expandEntry(od, Object.assign(stFor(od, {}), extra), testCtx(ctxo)), 'mult');
    add('Overdriver cast by me at 100% strength: mult 0.25', 0.25, xo({}, { strength: 1 }), 1e-9);
    add('Overdriver cast by me at 230% strength: mult 0.575', 0.575, xo({}, { strength: 2.3 }), 1e-9);
    add('Overdriver cast by an ally with row strength 200 (default 100): 0.5', 0.5, xo({ who: 'ally', as: 200 }, { allyStrength: 1 }), 1e-9);
    add('Overdriver cast by an ally, row strength empty, default 150: 0.375', 0.375, xo({ who: 'ally', as: null }, { allyStrength: 1.5 }), 1e-9);
    /* the default ally field is gone: the context always says 100%, even when an old saved state carries another value */
    const zCtx = (() => { const keep = S; S = exampleFixture(); S.buffs.ally = 250; try { return buildCtx(); } finally { S = keep; } })();
    add('The real context has an ally strength of 100%, whatever an old saved value says', 1, zCtx.allyStrength, 0);
    add('Overdriver cast by an ally with the row strength empty counts 100%: 0.25', 0.25, sumStat(expandEntry(od, Object.assign(stFor(od, {}), { who: 'ally', as: null }), Object.assign(testCtx({ strength: 2.3 }), { allyStrength: zCtx.allyStrength })), 'mult'), 1e-9);
    add('Overdriver 4 stacked pads at 100%: 1.25^4 - 1', 1.44140625, xo({ ps: true, pn: 4 }, { strength: 1 }), 1e-9);
    add('Overdriver 4 stacked pads cast by an ally at 200%: 1.5^4 - 1', 4.0625, xo({ who: 'ally', as: 200, ps: true, pn: 4 }, {}), 1e-9);
    add('Overdriver with stacking off ignores the pad counter: 0.25', 0.25, xo({ ps: false, pn: 4 }, { strength: 1 }), 1e-9);
    add('Overdriver pad counter 9 is clamped to the maximum of 4', 1.44140625, xo({ ps: true, pn: 9 }, { strength: 1 }), 1e-9);
    add('Overdriver in-game multiplier 1.58 at 230% strength: mult 0.58, no strength on top', 0.58, xo({ ov: 1.58 }, { strength: 2.3 }), 1e-9);
    add('Overdriver in-game multiplier 1.58 with 4 stacked pads: 1.58^4 - 1', Math.pow(1.58, 4) - 1, xo({ ov: 1.58, ps: true, pn: 4 }, { strength: 2.3 }), 1e-9);
    const odT = summarize(od, 'Braton Prime', stFor(od, {}), testCtx({ strength: 2.3 }));
    add('Overdriver summary at 230% shows x1.25 and x1.58', true, odT.indexOf('x1.25') >= 0 && odT.indexOf('x1.58') >= 0);
    const odS = summarize(od, 'Braton Prime', Object.assign(stFor(od, {}), { ps: true, pn: 4 }), testCtx({ strength: 1 }));
    add('Overdriver summary with 4 stacked pads says so', true, odS.indexOf('with 4 stacked') >= 0 && odS.indexOf('x2.44') >= 0);
    add('Overdriver in-game multiplier placeholder at 230% strength is 1.58', '1.58', multPlaceholder(od, stFor(od, {}), testCtx({ strength: 2.3 })));
  }
  /* ---- auras: my copy, ally copies and Coaction Drift ---- */
  const auraX = (en, stat, n, extra, me) => sumStat(expandEntry(en, Object.assign(stFor(en, {}, n), extra), testCtx({ coactionMe: !!me })), stat);
  const steelC = entryById('aura-aura-steel-charge', 'Coaction Drift on auras');
  if (steelC) {
    add('Aura Steel Charge, 1 copy mine, I have Coaction Drift: 0.6 x 1.15 x 1.15', 0.6 * 1.3225, auraX(steelC, 'base', 1, { mine: true }, true), 1e-9);
    add('Aura Steel Charge, 2 copies, 1 ally with Coaction Drift, none for me: 0.6 x (1 + 1.15)', 0.6 * 2.15, auraX(steelC, 'base', 2, { mine: false, cda: 1 }, false), 1e-9);
    add('Aura Steel Charge, 1 ally copy with Coaction Drift, I have it too: 0.6 x 1.3225', 0.6 * 1.3225, auraX(steelC, 'base', 1, { mine: false, cda: 1 }, true), 1e-9);
    add('Aura Steel Charge, allies with Coaction Drift are clamped to the ally copies', 0.6 * 1.15, auraX(steelC, 'base', 1, { mine: false, cda: 5 }, false), 1e-9);
    add('Aura label says how the value was built', true, /mine/.test(expandEntry(steelC, Object.assign(stFor(steelC, {}, 1), { mine: true }), testCtx())[0].label));
  }
  const rifleA = entryById('aura-aura-rifle-amp', 'aura without Coaction Drift');
  if (rifleA) add('Aura Rifle Amp, 1 copy mine, no Coaction Drift: 0.27 as before', 0.27, auraX(rifleA, 'base', 1, { mine: true }, false), 1e-9);
  const corrP = entryById('aura-aura-corrosive-projection', 'enemy aura and Coaction Drift');
  if (corrP) add('Aura Corrosive Projection (enemy): 2 copies, mine and I have it, 1 ally with it: 0.18 x (1.15 + 1.15), no effectiveness', 0.18 * 2.3, auraX(corrP, 'armorStrip', 2, { mine: true, cda: 1 }, true), 1e-9);
  const powerD = entryById('aura-aura-power-donation', 'Power Donation model');
  if (powerD) {
    add('Power Donation, 1 copy mine: -30%', -0.3, auraX(powerD, 'strength', 1, { mine: true }, false), 1e-9);
    add('Power Donation, 4 copies, mine: -30% + 3 x 30% = +60%', 0.6, auraX(powerD, 'strength', 4, { mine: true }, false), 1e-9);
    add('Power Donation, 4 copies, mine, I and 3 allies have Coaction Drift: -0.3 + 0.3 x 3 x 1.15 x 1.15', 0.89025, auraX(powerD, 'strength', 4, { mine: true, cda: 3 }, true), 1e-9);
    add('Power Donation, 2 ally copies, none mine, I have Coaction Drift: 0.3 x 2 x 1.15', 0.69, auraX(powerD, 'strength', 2, { mine: false }, true), 1e-9);
    const pdStrength = (st) => { const keep = S; S = exampleFixture(); try { S.sel[powerD.id] = Object.assign(newSt(powerD), { on: true, s: {} }, st); S.sel[powerD.id].s[analyze(powerD).stacks[0].key] = st.n; return buildModel().strength.total; } finally { S = keep; } };
    add('Power Donation, 1 copy mine: base 100% ability strength becomes 70% in the model', 0.7, pdStrength({ mine: true, n: 1 }), 1e-9);
    add('Power Donation, 4 copies, mine: base 100% ability strength becomes 160% in the model', 1.6, pdStrength({ mine: true, n: 4 }), 1e-9);
  }
  const auraB = entryById('aura-aura-rifle-amp', 'one aura is mine'), auraC = entryById('aura-aura-pistol-amp', 'one aura is mine');
  if (auraB && auraC) {
    const keep = S; S = exampleFixture();
    try {
      setOn(auraB, getSt(auraB), true); setOn(auraC, getSt(auraC), true);
      add('The first aura switched on is mine, the second is not', 'true,false', getSt(auraB).mine + ',' + getSt(auraC).mine);
      applyAuraMine(auraC, true);
      add('Marking a second aura as mine clears the first', 'false,true', getSt(auraB).mine + ',' + getSt(auraC).mine);
    } finally { S = keep; }
  }
  add('The Coaction Drift card is gone from the data and the real context reads the shared tick', '0,true', DATA.buffs.filter((en) => en.id === 'aura-aura-coaction-drift').length + ',' + (() => { const keep = S; S = exampleFixture(); S.buffs.cd = true; try { return buildCtx().coactionMe; } finally { S = keep; } })());
  const sonar = entryById('debuff-banshee-sonar', 'ally-cast debuff strength');
  if (sonar) {
    const sv = (extra, ctxo) => sumStat(expandEntry(sonar, Object.assign(stFor(sonar, {}), extra), testCtx(ctxo)), 'vuln');
    add('Ally-cast debuff (Sonar) with row strength 150: the ally strength scales the whole x5 to x7.5', (1 + sv({}, { strength: 1 })) * 1.5 - 1, sv({ who: 'ally', as: 150 }, { allyStrength: 1 }), 1e-9);
  }
  const roar2 = entryById('ability-rhino-roar', 'two ally rows');
  const eclipse3 = entryById('ability-mirage-eclipse', 'two ally rows');
  if (roar2 && eclipse3) {
    const mixList = expandAll2([
      [roar2, Object.assign(stFor(roar2, { version: 'Warframe' }), { who: 'ally', as: 200 })],
      [eclipse3, Object.assign(stFor(eclipse3, { mode: /^Solar/, version: 'Warframe' }), { who: 'ally', as: 150 })]
    ], testCtx({ allyStrength: 1 }));
    add('Two ally rows keep their own strength: Roar at 200% faction 1.0, Eclipse at 150% mult 3.0', '1,3', sumStat(mixList, 'faction') + ',' + sumStat(mixList, 'mult'));
  }

  const base100 = testModel({ attack: { damage: { Impact: 100 } } });
  const ccSetR = calculate(testModel({ attack: { cc: 0.2, cd: 2 }, effects: [{ stat: 'cc', value: 5, k: 1 }, { stat: 'ccAbs', value: 0.5, k: 1 }, { stat: 'ccSet', value: 3, k: 1 }] }));
  add('ccSet 3: critical chance is 3 whatever the mods', 3, ccSetR.CC, 1e-9);
  const fin = (on, eff) => calculate(testModel({ attack: { damage: { Impact: 100 } }, cond: { finisher: on }, effects: eff })).perShotHp;
  const vf = [{ stat: 'vuln:Finisher', value: 1, k: 1 }];
  add('vuln:Finisher 1 with the Finisher condition on: damage x2', 200, fin(true, vf), 1e-6);
  add('vuln:Finisher 1 with the Finisher condition off: unchanged', 100, fin(false, vf), 1e-6);
  add('vuln:Finisher is not a damage type: it stays out of the per-type vulnerabilities', 0, Object.keys(calculate(testModel({ cond: { finisher: true }, effects: vf })).B.vulnBy).length);
  const pm = calculate(testModel({ attack: { cc: 0.2, cd: 2 }, effects: [{ stat: 'enemyMinStacks:Puncture', value: 5, k: 1 }] }));
  const pp = calculate(testModel({ attack: { cc: 0.2, cd: 2 }, enemy: { stacks: { puncture: 5 } } }));
  add('enemyMinStacks:Puncture 5 gives the crit chance of 5 Puncture stacks in the enemy panel', pp.CC, pm.CC, 1e-9);
  add('enemyMinStacks:Puncture 5 raises the crit chance by 25%', 0.45, pm.CC, 1e-9);
  const pm2 = calculate(testModel({ attack: { cc: 0.2, cd: 2 }, enemy: { stacks: { puncture: 3 } }, effects: [{ stat: 'enemyMinStacks:Puncture', value: 5, k: 1 }] }));
  add('enemyMinStacks uses the larger of the panel and the minimum', 0.45, pm2.CC, 1e-9);
  const tickOf = (type, eff, extra) => calculate(testModel(Object.assign({ attack: { damage: { Slash: 100 }, sc: 0 }, effects: eff }, extra || {}))).status.find((s) => s.type === type).tick;
  const heatForced = [{ stat: 'forcedProc:Heat', value: 1, k: 1 }];
  add('DoT: a Heat tick with added Heat 2 is 3x the tick without it', 3, tickOf('Heat', heatForced.concat([{ stat: 'elementAdd:Heat', value: 2, k: 1 }])) / tickOf('Heat', heatForced), 1e-9);
  const gasForced = [{ stat: 'forcedProc:Gas', value: 1, k: 1 }];
  add('DoT: a Gas tick with added Gas 2 is 3x the tick without it', 3, tickOf('Gas', gasForced.concat([{ stat: 'elementAdd:Gas', value: 2, k: 1 }])) / tickOf('Gas', gasForced), 1e-9);
  add('DoT: Heat mods do not raise Gas ticks', 1, tickOf('Gas', gasForced.concat([{ stat: 'element:Heat', value: 2, k: 1 }])) / tickOf('Gas', gasForced), 1e-9);
  /* ---- v3 fixups: noDot, strengthSelf, the Amount slider and the value override with augments ---- */
  const elecForced = [{ stat: 'forcedProc:Electricity', value: 1, k: 1 }];
  add('DoT: added Electricity with noDot (Electric Shield, Conductive Sphere) leaves the Electricity tick unchanged', 1, tickOf('Electricity', elecForced.concat([{ stat: 'elementAdd:Electricity', value: 2, k: 1, noDot: true }])) / tickOf('Electricity', elecForced), 1e-9);
  add('DoT: the same added Electricity without noDot triples the tick', 3, tickOf('Electricity', elecForced.concat([{ stat: 'elementAdd:Electricity', value: 2, k: 1 }])) / tickOf('Electricity', elecForced), 1e-9);
  {
    const lost = testEntry({ scaling: 'strength', augments: [{ key: 'x', name: 'Relentless' }], effects: [{ stat: 'armorStrip', value: 0.5 }, { stat: 'strengthSelf', value: 0.35, aug: 'x', scaling: 'none', maxStacks: 3, stackLabel: 'casts' }] });
    const sp = analyze(lost).stacks.find((x) => x.aug === 'x');
    const st3 = { on: true, c: {}, s: sp ? { [sp.key]: 3 } : {}, ch: {}, aug: { x: true } };
    add('strengthSelf: 3 stacks of +35% raise this entry\'s own strength-scaled values (0.5 x 2.05)', 1.025, sumStat(xp(lost, st3), 'armorStrip'), 1e-9);
    add('strengthSelf is not global Ability Strength', 1, strengthFrom(xp(lost, st3), 1).total, 1e-9);
    add('strengthSelf does nothing with its augment off', 0.5, sumStat(xp(lost, Object.assign({}, st3, { aug: {} })), 'armorStrip'), 1e-9);
    const slid = testEntry({ variable: true, augments: [{ key: 'a', name: 'A' }, { key: 'b', name: 'B' }], effects: [{ stat: 'base', value: 4 }, { stat: 'cdMult', value: 2, aug: 'a', scaling: 'none' }, { stat: 'cc', value: 1, aug: 'b', scaling: 'none', variable: true }] });
    const sl = xp(slid, { on: true, c: {}, s: {}, ch: {}, f: 0.5, aug: { a: true, b: true } });
    add('Amount slider at 50%: base halves, an augment effect stays unless it is variable itself', '2,2,0.5', [sumStat(sl, 'base'), sumStat(sl, 'cdMult'), sumStat(sl, 'cc')].join(','));
    const ovE = testEntry({ augments: [{ key: 'a', name: 'A' }], effects: [{ stat: 'faction', value: 0.5 }, { stat: 'sc', value: 0.2, aug: 'a', scaling: 'none' }] });
    const ov = xp(ovE, { on: true, c: {}, s: {}, ch: {}, ov: 100, aug: { a: true } });
    add('Value override 100% changes the base value only, not the augment\'s', '1,0.2', sumStat(ov, 'faction') + ',' + sumStat(ov, 'sc'));
    const sonar = entryById('debuff-banshee-sonar', 'Sonar scales as a whole multiplier');
    if (sonar) {
      add('Sonar at 100% strength: x5 (vulnerability +4)', 4, sumStat(xp(sonar, stFor(sonar, {})), 'vuln'), 1e-9);
      add('Sonar at 130% strength: the whole 5x scales, x6.5 (vulnerability +5.5)', 5.5, sumStat(xp(sonar, stFor(sonar, {}), 1.3), 'vuln'), 1e-9);
    }
  }
  const slashF = [{ stat: 'forcedProc:Slash', value: 1, k: 1 }];
  add('statusDamageMult 0.5: DoT ticks x1.5', 1.5, tickOf('Slash', slashF.concat([{ stat: 'statusDamageMult', value: 0.5, k: 1 }])) / tickOf('Slash', slashF), 1e-9);
  add('Several statusDamageMult multiply: x1.5 and x2 give x3', 3, tickOf('Slash', slashF.concat([{ stat: 'statusDamageMult', value: 0.5, k: 1 }, { stat: 'statusDamageMult', value: 1, k: 1 }])) / tickOf('Slash', slashF), 1e-9);
  const cdm = (eff) => calculate(testModel({ attack: { cc: 1, cd: 2 }, effects: eff })).CD;
  add('cdMult 2 doubles the critical multiplier', quantCD(2) * 2, cdm([{ stat: 'cdMult', value: 2, k: 1 }]), 1e-9);
  add('Several cdMult multiply: 2 x 1.5', quantCD(2) * 3, cdm([{ stat: 'cdMult', value: 2, k: 1 }, { stat: 'cdMult', value: 1.5, k: 1 }]), 1e-9);
  const cv = calculate(testModel({ attack: { damage: { Impact: 30, Puncture: 30, Slash: 40 } }, effects: [{ stat: 'convert:Cold', value: 1, k: 1 }] }));
  add('convert:Cold 1 on an all-physical attack: all damage is Cold', 'Cold', cv.raw.map((r) => r.type).join(','));
  add('convert:Cold 1 keeps the total damage (100)', 100, cv.perShotHp, 1e-6);
  const cv2 = calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'convert:Cold', value: 0.5, k: 1 }, { stat: 'convert:Cold', value: 1, k: 1 }, { stat: 'convert:Cold', value: 1, k: 1 }] }));
  add('Several conversions apply in order and never convert more than all: 50%, then the rest, then nothing left', 'Cold:100', cv2.raw.map((r) => r.type + ':' + Math.round(r.value)).join(','));

  /* ---- calculation logic fixes (2026-12-09): wiki examples ---- */
  {
    const co = (extra) => ({ attack: { damage: { Impact: 100 } }, cond: Object.assign({ uniqueStatuses: 1 }, extra && extra.cond), effects: [{ stat: 'coPerStatus', value: 0.8, co: true, k: 1 }].concat((extra && extra.effects) || []) });
    add('Condition Overload +80% with 1 status and Parasitic Link x1.5: (100 x 1.5) + (100 x 0.8) = 230 (not 270)', 230, calculate(testModel(co({ effects: [{ stat: 'mult', value: 0.5, k: 1 }] }))).perShotHp, 1e-6);
    add('Condition Overload in separate mode stays a separate multiplier: 100 x 1.8 x 1.5 = 270', 270, calculate(testModel(co({ cond: { coMode: 'separate' }, effects: [{ stat: 'mult', value: 0.5, k: 1 }] }))).perShotHp, 1e-6);
    add('Condition Overload without separate multipliers is unchanged: 100 + 80 = 180', 180, calculate(testModel(co())).perShotHp, 1e-6);
    add('Crit still multiplies the per-status part: CC 100%, CD 2, CO +80%: 180 x quantCD(2)', 180 * quantCD(2), calculate(testModel(Object.assign(co(), { attack: { damage: { Impact: 100 }, cc: 1, cd: 2 } }))).perShotHp, 1e-6);
    const hv = (extra) => calculate(testModel({ attack: { damage: { Heat: 100 } }, effects: extra })).perShotHp;
    add('Petrify +50% with Magus Accelerant +65% on Heat: additive, x2.15', 215, hv([{ stat: 'vulnAdd', value: 0.5, k: 1 }, { stat: 'vulnAdd:Heat', value: 0.65, k: 1 }]), 1e-6);
    add('Magus Accelerant (vulnAdd:Heat) leaves other types at the additive group only', 150, calculate(testModel({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'vulnAdd', value: 0.5, k: 1 }, { stat: 'vulnAdd:Heat', value: 0.65, k: 1 }] })).perShotHp, 1e-6);
    add('vuln:Heat (Vast Untime style) still multiplies the additive group: 1.5 x 1.65', 247.5, hv([{ stat: 'vulnAdd', value: 0.5, k: 1 }, { stat: 'vuln:Heat', value: 0.65, k: 1 }]), 1e-6);
    add('vulnAdd:<Type> is a known stat with a label', true, knownStat('vulnAdd:Heat') && statLabel('vulnAdd:Heat') !== 'vulnAdd:Heat');
    for (const id of ['arcane-operator-magus-accelerant', 'arcane-operator-magus-destruct', 'arcane-warframe-theorem-contagion-heat']) {
      const en = IDX.entry.get(id);
      add('Data: ' + id + ' is an additive type vulnerability', true, !!en && en.effects.length > 0 && /^vulnAdd:/.test(en.effects[0].stat));
    }
    const aoeA = { shotType: 'AoE', damage: { Impact: 100 }, cc: 0.5, cd: 2 };
    const aoeHit = (hit, eff, ex) => calculate(testModel({ attack: Object.assign({}, aoeA, ex || {}), cond: { hit }, effects: eff || [] }));
    const headFx = [{ stat: 'weakPoint', value: 1, k: 1 }, { stat: 'ccWeakPoint', value: 1, k: 1 }, { stat: 'ccAbsHeadshot', value: 0.25, k: 1 }, { stat: 'headshotMult', value: 0.5, k: 1 }];
    add('AoE attack with Hit location Head is the same as a body hit (no head multiplier, no headshot crit bonus)', aoeHit('body', headFx).perShotHp, aoeHit('head', headFx).perShotHp, 1e-9);
    add('AoE attack with Hit location Head: head multiplier 1, trace says so', true, aoeHit('head', headFx).trace.some((t) => /area damage cannot headshot/.test(t)) && !aoeHit('head', headFx).head);
    add('A direct hit with Hit location Head still gets the head multiplier (control)', true, aoeHit('head', headFx, { shotType: 'Hit-scan' }).perShotHp > aoeHit('body', headFx, { shotType: 'Hit-scan' }).perShotHp * 2);
    const link = testEntry({ name: 'Parasitic Link', scaling: 'strength', effects: [{ stat: 'mult', value: 0.25 }, { stat: 'strengthMult', value: 0.25, scalesWithStrength: true }] });
    add('Parasitic Link at 145% strength: 1.45 x (1 + 0.25 x 1.45) = 1.976', 1.45 * (1 + 0.25 * 1.45), strengthFrom(testExpand([link]), 1.45).total, 1e-9);
    add('Parasitic Link without the flag stays a plain multiplier: 1.45 x 1.25', 1.45 * 1.25, strengthFrom(testExpand([testEntry({ scaling: 'strength', effects: [{ stat: 'strengthMult', value: 0.25 }] })]), 1.45).total, 1e-9);
    add('Parasitic Link self-cast at total strength 1.976: its own damage bonus uses 1.45 (0.25 x 1.45)', 0.25 * 1.45, testExpand([link], testCtx({ strength: 1.45 * (1 + 0.25 * 1.45) })).filter((x) => x.stat === 'mult')[0].value, 1e-9);
    const realLink = IDX.entry.get('ability-nidus-parasitic-link');
    if (realLink) add('Data: Parasitic Link strengthMult carries scalesWithStrength', 1.45 * (1 + 0.25 * 1.45), strengthFrom(xp(realLink, stFor(realLink, {}), 1.45), 1.45).total, 1e-9);
    const aoeS = (stacks, eff) => calculate(testModel({ attack: aoeA, enemy: { stacks }, effects: eff || [] }));
    add('AoE attack with 5 Puncture stacks: no flat crit chance (0.5 stays 0.5)', 0.5, aoeS({ puncture: 5 }).CC, 1e-9);
    add('A direct hit with 5 Puncture stacks gets +25% (control)', 0.75, calculate(testModel({ attack: Object.assign({}, aoeA, { shotType: 'Hit-scan' }), enemy: { stacks: { puncture: 5 } } })).CC, 1e-9);
    add('AoE attack with 10 Cold stacks: no Cold crit damage bonus (CD 2 stays 2)', quantCD(2), aoeS({ cold: 10 }).CD, 1e-9);
    add('A direct hit with 10 Cold stacks: +1.0 (frozen), trace says so', true, (() => { const r = calculate(testModel({ attack: Object.assign({}, aoeA, { shotType: 'Hit-scan' }), enemy: { stacks: { cold: 10 } } })); return Math.abs(r.CD - (quantCD(2) + 1)) < 1e-9 && r.trace.some((t) => /frozen state/.test(t)); })());
    const coAoe = (shotType) => calculate(testModel({ attack: { shotType, damage: { Impact: 100 } }, cond: { uniqueStatuses: 3 }, effects: [{ stat: 'coPerStatus', value: 0.8, co: true, k: 1 }, { stat: 'coPerStatus', value: 0.2, k: 1 }] })).perShotHp;
    add('AoE attack with Condition Overload and a Galvanized-style bonus: no per-status bonus', 100, coAoe('AoE'), 1e-9);
    add('The same bonuses on a direct hit apply (control): 100 + 100 x 3 x 1.0', 400, coAoe('Hit-scan'), 1e-9);
    const semi = calculate(testModel({ attack: { damage: { Impact: 100 }, fr: 6, trigger: 'Semi-Auto' }, effects: [{ stat: 'fr', value: 1, k: 1 }] }));
    add('Semi-automatic weapon with a modded rate of 12/s fires 12/s (no 10/s cap)', 12, semi.effFR, 1e-9);
    add('Semi-automatic: the trace no longer says capped', false, semi.trace.some((t) => /capped at 10/.test(t)));
    /* value override: the typed number is the in-game value, already at the caster's strength */
    const roarO = (ov, strength) => sumStat(xp(roar, { on: true, c: {}, s: {}, ch: {}, ov }, strength), 'faction');
    add('Override typed 65 on Roar at 130% strength: faction 0.65 (the icon value)', 0.65, roarO(65, 1.3), 1e-9);
    add('Override typed 50 on Roar at 130% strength: faction 0.5', 0.5, roarO(50, 1.3), 1e-9);
    add('No override on Roar at 130% strength: 0.5 x 1.3', 0.65, roarO(null, 1.3), 1e-9);
    add('Override placeholder is the headline at the caster strength: 65', '65', fmtNum(100 * headlineShown(roar, headlineOf(roar, 'Braton Prime', {}), {}, testCtx({ strength: 1.3 }))));
    const sonarO = IDX.entry.get('debuff-banshee-sonar');
    if (sonarO) add('Override on a scalesWhole headline (Sonar) at 130% strength: typed vulnerability comes out as typed', 5, sumStat(xp(sonarO, Object.assign(stFor(sonarO, {}), { ov: 500 }), 1.3), 'vuln'), 1e-9);
    /* Blast (FINDINGS E38, E40): every proc detonates on its own for 0.3 x its hit; stacks never merge into a blast on the target */
    const blastRun = (fr, health) => calculate(testModel({ attack: { damage: { Impact: 100 }, fr, sc: 0 }, enemy: { health: health || 1e6 }, effects: [{ stat: 'forcedProc:Blast', value: 1, k: 1 }] }));
    add('E38 Blast: a proc is worth 0.3 x its hit at any proc rate (30 of a 100 hit at 100 and at 0.1 procs/s)', '30|30', [blastRun(100), blastRun(0.1)].map((r) => fmtNum(r.status.find((s) => s.type === 'Blast').dotPerProc, 6)).join('|'));
    const bk = blastRun(100, 2000);
    add('E38 Blast kill: no 10-stack blast on the target, so 100 hits at 100/s against 2000 health need 20 shots (the detonations come 1.5 s later)', 20, bk.shotsToKill);
    const bk1 = blastRun(1, 2000);
    add('E38 Blast kill at 1 shot/s against 2000 health: 15 hits of 100 + 14 detonations of 30 by 14.5 s = 1920, so the 16th shot at 15 s kills', '16|15', bk1.shotsToKill + '|' + fmtNum(bk1.ttk, 6));
    add('E38 Blast: the trace says every proc detonates on its own and cites the measurement', true, bk.trace.some((t) => /detonates on its own/.test(t) && /E38/.test(t)));
    /* conditions that say headshot or weak point follow Hit location */
    add('condKind: headshot and weak point texts are the head kind, kills of other kinds are not', 'head,head,head,head,null,null', ['On Headshot', 'On Weak Point Hit', 'On Headshot Kill', 'On Weakpoint kill', 'On Kill', 'Non-weak point hits'].map((t) => condKind(t) || 'null').join(','));
    const hsBuff = testEntry({ conditional: true, condition: 'On Headshot', effects: [{ stat: 'base', value: 0.5 }] });
    add('An "On Headshot" buff is on with Hit location Head and off with Body', '1,0', testExpand([hsBuff], testCtx({ head: true })).length + ',' + testExpand([hsBuff], testCtx({ head: false })).length);
    add('The manual toggle still works for a headshot buff', 1, testExpand([[hsBuff, { c: { 'On Headshot': true } }]], testCtx({ head: false })).length);
    add('The real context follows Hit location: head', 'true,false', (() => { const keep = S; S = exampleFixture(); try { S.enemy.hit = 'head'; const a = buildCtx().head; S.enemy.hit = 'body'; return a + ',' + buildCtx().head; } finally { S = keep; } })());
    add('The toggle label says it is also automatic with Hit location Head', 'Hit location Head', AUTO_LABEL.head);
  }

  /* forced procs of an extra hit are seeded from the extra hit */
  const heatTest = (eff) => calculate(testModel({ attack: { damage: { Impact: 100 }, sc: 0 }, effects: eff }));
  const seedOf = (r) => r.S * r.bodyAvg * r.sepMult;
  /* Heat stacks share one consolidated tick: the proc's "+1" is 1 / n, n = live stacks = procs per second x duration (n = 6 here for one forced proc per second) */
  const perProc = (seed, n) => dotTick({ type: 'Heat', seedBase: seed, faction: 0, elemBonus: 0, plusOne: 1 / Math.max(1, n || 6) }) * 6;
  const eh = testExpand([testEntry({ effects: [{ stat: 'extraHit:Heat', value: 0.25 }, { stat: 'forcedProc:Heat', value: 1 }] })]);
  const rX = heatTest(eh), rP = heatTest([{ stat: 'forcedProc:Heat', value: 1, k: 1 }]);
  add('Forced Heat proc with a 0.25 extra hit: DoT per proc is the formula with seed x 0.25', perProc(seedOf(rX) * 0.25), rX.status.find((s) => s.type === 'Heat').dotPerProc, 1e-9);
  add('Plain forced Heat proc is unchanged (full-hit seed)', perProc(seedOf(rP)), rP.status.find((s) => s.type === 'Heat').dotPerProc, 1e-9);
  const rN = calculate(testModel({ attack: { damage: { Heat: 100 }, sc: 1 }, effects: eh }));
  const hN = rN.status.find((s) => s.type === 'Heat');
  add('Natural Heat procs plus an extra-hit forced proc: DoT DPS is the sum of both parts', hN.perSec / 2 * (perProc(seedOf(rN), hN.perSec * hN.duration) + perProc(seedOf(rN) * 0.25, hN.perSec * hN.duration)), hN.dotDps, 1e-6);

  /* ---- head multiplier: weak point damage x1.5 on heads, headshot damage as its own multiplicative group, Cernos Prime separate (wiki Enemy Body Parts, Primary Acuity, Deadhead, Target Acquired) ---- */
  const headOf = (eff, ex, wname, hit) => calculate(testModel({ weapon: { name: wname || 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 0, reload: 0 }, attack: Object.assign({ damage: { Impact: 100 } }, ex || {}), cond: { hit: hit || 'head' }, effects: eff }));
  const fx = (stat, value) => ({ stat, value, k: 1 });
  add('Primary Acuity (+350% weak point damage) on a 3x head: 3 + 1.5 x 3.5 = 8.25x', 8.25, headOf([fx('weakPoint', 3.5)]).headMult, 1e-9);
  add('Seek 0.75 + Primary Acuity 3.5 on a 3x head: 3 + 1.5 x (3.5 + 0.75) = 9.375x (wiki Enemy Body Parts)', 9.375, headOf([fx('weakPoint', 3.5), fx('weakPoint', 0.75)]).headMult, 1e-9);
  add('Seek + Acuity + Deadhead 0.3 + Prowl 0.4: 9.375 x (1 + 0.3 + 0.4) = 15.9375x (wiki)', 15.9375, headOf([fx('weakPoint', 3.5), fx('weakPoint', 0.75), fx('headshotMult', 0.3), fx('headshotMult', 0.4)]).headMult, 1e-9);
  add('The damage of that head hit is 100 x 15.9375', 1593.75, headOf([fx('weakPoint', 3.5), fx('weakPoint', 0.75), fx('headshotMult', 0.3), fx('headshotMult', 0.4)]).perShotHp, 1e-6);
  add('Target Acquired (+60% headshot damage) alone on a 3x head: 3 x 1.6 = 4.8x, not 3.6x', 4.8, headOf([fx('headshotMult', 0.6)]).headMult, 1e-9);
  add('Target Acquired + Deadhead are additive with each other: 3 x (1 + 0.6 + 0.3)', 5.7, headOf([fx('headshotMult', 0.6), fx('headshotMult', 0.3)]).headMult, 1e-9);
  add('Body hit is unaffected by weak point damage and headshot damage', 100, headOf([fx('weakPoint', 3.5), fx('headshotMult', 0.6)], null, null, 'body').perShotHp, 1e-9);
  add('Arca Plasmor-style weapon (innate -2: a 1x head): head multiplier stays 1x', 1, headOf([], { extraHeadshot: -2 }, 'Arca Plasmor').headMult, 1e-9);
  add('Arca Plasmor-style weapon with Deadhead 0.3: 1 x 1.3 (Deadhead page tip)', 1.3, headOf([fx('headshotMult', 0.3)], { extraHeadshot: -2 }, 'Arca Plasmor').headMult, 1e-9);
  add('Arca Plasmor-style weapon with Acuity 3.5: 1 + 1.5 x 3.5 = 6.25x', 6.25, headOf([fx('weakPoint', 3.5)], { extraHeadshot: -2 }, 'Arca Plasmor').headMult, 1e-9);
  add('Kuva Chakkhurr innate +0.5 with Deadhead 0.3 join one additive group: 3 x 1.8 = 5.4x', 5.4, headOf([fx('headshotMult', 0.3)], { extraHeadshot: 0.5 }, 'Kuva Chakkhurr').headMult, 1e-9);
  add('Cernos Prime innate +0.5 is multiplicative with Deadhead 0.3: 3 x 1.5 x 1.3 = 5.85x', 5.85, headOf([fx('headshotMult', 0.3)], { extraHeadshot: 0.5 }, 'Cernos Prime').headMult, 1e-9);
  add('Cernos Prime alone: 3 x 1.5 = 4.5x', 4.5, headOf([], { extraHeadshot: 0.5 }, 'Cernos Prime').headMult, 1e-9);
  add('The Enemy tab "Extra weak point bonus" counts like weak point damage (x1.5 on the head): 3 + 1.5 x 1', 4.5, calculate(testModel({ cond: { hit: 'head', weakExtra: 1 } })).headMult, 1e-9);
  /* DoT seed on a head hit includes the head multiplier (wiki Slash, Gas, Toxin: multipliers on Enemy Body Parts); regular crit average, not the headshot-crit 2x */
  const slashHead = (hit) => headOf([fx('weakPoint', 3.5), fx('headshotMult', 0.3)], { damage: { Impact: 100 }, forced: ['Slash'], sc: 0, cc: 0.5, cd: 2 }, null, hit);
  const sH = slashHead('head'), sB = slashHead('body');
  add('DoT seed on a head hit = body seed x head multiplier (3 + 1.5 x 3.5) x 1.3 = 10.725', 10.725, sH.dotInfo.Slash.seed / sB.dotInfo.Slash.seed, 1e-9);
  add('DoT tick on a head hit follows: (body seed x 10.725 + 1) x 0.35 (regular crit average, no headshot-crit 2x)', (sB.dotInfo.Slash.seed * 10.725 + 1) * 0.35, sH.status.find((s) => s.type === 'Slash').tick, 1e-9);
  /* "+1" once per tick for Heat, Electricity, Gas; per stack for Slash and Toxin (wiki Damage Over Time) */
  const dotSteady = (type) => calculate(testModel({ attack: { damage: { [type]: 40 }, sc: 1, fr: 0.5 } })).status.find((s) => s.type === type);
  const hs3 = dotSteady('Heat');
  add('Heat at 3 live stacks (0.5 procs/s x 6 s), seed 40: three procs together tick (3 x 40 + 1) x 0.5 = 60.5, not 3 x 41 x 0.5', 60.5, hs3.tick * 3, 1e-9);
  add('Electricity at 3 live stacks: (3 x 40 + 1) x 0.5 = 60.5 per consolidated tick', 60.5, dotSteady('Electricity').tick * 3, 1e-9);
  add('Slash keeps its +1 per stack: (40 + 1) x 0.35 each', 41 * 0.35, dotSteady('Slash').tick, 1e-9);
  add('Toxin keeps its +1 per stack: (40 + 1) x 0.5 each', 41 * 0.5, dotSteady('Toxin').tick, 1e-9);
  const hsLow = calculate(testModel({ attack: { damage: { Heat: 40 }, sc: 1, fr: 0.05 } })).status.find((s) => s.type === 'Heat');
  add('Heat procs that never overlap (0.3 live stacks) keep their own whole +1: (40 + 1) x 0.5', 41 * 0.5, hsLow.tick, 1e-9);
  add('Electric Shield summary shows the crit multiplier as a factor', true, esh ? summarize(esh, 'Braton Prime', stFor(esh, {}, 3)).indexOf('Critical damage x2') >= 0 : true);

  /* ---- a physical type below -100% is removed ---- */
  const zRm = calculate(testModel({ attack: { damage: { Slash: 100, Impact: 100 }, sc: 1 }, effects: [{ stat: 'physical:Slash', value: -1.2, k: 1 }] }));
  const zW = (t) => (zRm.status.find((s) => s.type === t) || { weight: 0 }).weight;
  add('Riven Slash -120%: Slash is gone from the damage, no negative row', 'Impact', zRm.rows.map((r) => r.type).join(','));
  add('Riven Slash -120%: only the Impact 100 is left', 100, zRm.perShotHp, 1e-6);
  add('Riven Slash -120%: Slash status weight 0, Impact weight 1', '0,1', zW('Slash') + ',' + zW('Impact'));
  add('Riven Slash -120%: the trace says why', true, zRm.trace.some((t) => t.indexOf('Slash is removed by -120% (below -100%)') >= 0));
  const zRm2 = calculate(testModel({ attack: { damage: { Slash: 100, Impact: 100 } }, effects: [{ stat: 'physical:Slash', value: -0.5, k: 1 }] }));
  add('Riven Slash -50% still halves Slash', true, zRm2.rows.some((r) => r.type === 'Slash' && r.value > 0));

  /* ---- Favorites: a broken or missing store gives the default list, unknown ids are dropped ---- */
  const zFav = defaultFavorites();
  add('Favorites: the default list holds the common buffs that exist', true, zFav.length > 0 && zFav.every((id) => IDX.entry.has(id)));
  add('Favorites: a broken stored text gives the default list', zFav.join(','), parseFavorites('{not json').join(','));
  add('Favorites: a text that is not a list gives the default list', zFav.join(','), parseFavorites('{"a":1}').join(','));
  add('Favorites: nothing stored gives the default list', zFav.join(','), parseFavorites(null).join(','));
  add('Favorites: ids that no longer exist are dropped, the others stay in order', zFav.slice(0, 2).join(','), parseFavorites(JSON.stringify([zFav[0], 'gone-buff-id', zFav[1], zFav[0]])).join(','));
  add('Favorites: a saved empty list stays empty', 0, parseFavorites('[]').length);
  add('Favorites: the star adds an id at the end and takes it out again', 'a,b|b', toggledFavorites(['a'], 'b').join(',') + '|' + toggledFavorites(['a', 'b'], 'a').join(','));

  /* ---- Favorites: the star's own function changes the stored list (the user's list is put back afterwards) ---- */
  {
    const keepFav = favCache, keepBooted = booted;
    let keepRaw = null;
    try { keepRaw = localStorage.getItem(FAV_KEY); } catch (e) { keepRaw = null; }
    const stored = () => { try { return JSON.parse(localStorage.getItem(FAV_KEY)); } catch (e) { return null; } };
    let afterAdd = null, afterRemove = null, listAdd = false, listRemove = true;
    try {
      booted = false;
      favCache = [];
      toggleFavorite(zFav[0]);
      listAdd = isFavorite(zFav[0]); afterAdd = stored();
      toggleFavorite(zFav[0]);
      listRemove = isFavorite(zFav[0]); afterRemove = stored();
    } finally {
      booted = keepBooted; favCache = keepFav;
      try { if (keepRaw == null) localStorage.removeItem(FAV_KEY); else localStorage.setItem(FAV_KEY, keepRaw); } catch (e) { /* storage unavailable */ }
    }
    add('Favorites: the star handler adds the buff to the list and to the stored list', true, listAdd && (afterAdd === null || afterAdd.indexOf(zFav[0]) >= 0));
    add('Favorites: the star handler takes it out again', false, listRemove || (afterRemove !== null && afterRemove.indexOf(zFav[0]) >= 0));
  }

  /* ---- Right-click on a slot removes its mod as the Remove button does; an empty slot stays empty ---- */
  {
    const keepS = S, keepBooted = booted;
    let removed = null, emptyAfter = null, again = null, others = null;
    try {
      S = exampleFixture(); booted = false;
      removed = unequipSlot(0);
      emptyAfter = S.slots[0].mod;
      again = unequipSlot(0);
      others = S.slots[1].mod;
    } finally { S = keepS; booted = keepBooted; }
    add('Right-click: a slot with a mod is emptied', true, removed === true && !emptyAfter);
    add('Right-click: an empty slot stays empty and nothing else changes', 'false|Split Chamber', again + '|' + others);
  }

  /* ---- Card numbers follow the rank: factor (rank + 1) / (maxRank + 1) ---- */
  const zHeavy = '+165% Damage\r\n-55% Accuracy';
  add('Rank text: Heavy Caliber at rank 1 shows +30% Damage and -10% Accuracy', '+30% Damage\r\n-10% Accuracy', scaleRankText(zHeavy, 1, 10, [1.65]));
  add('Rank text: Heavy Caliber at rank 10 is the original text', zHeavy, scaleRankText(zHeavy, 10, 10, [1.65]));
  add('Rank text: no rank given is the original text', zHeavy, scaleRankText(zHeavy, null, 10, [1.65]));
  add('Rank text: Serration at rank 5 shows +90%', '+90% Damage', scaleRankText('+165% Damage', 5, 10, [1.65]));
  add('Rank text: durations and stack limits stay at rank 0, the percents scale', '+7.3% Multishot\r\nOn Kill:\r\n+2.7% Multishot for 20s. Stacks up to 5x.', scaleRankText('+80% Multishot\r\nOn Kill:\r\n+30% Multishot for 20s. Stacks up to 5x.', 0, 10, [0.8]));
  add('Rank text: a flat number that is an effect value scales, one that is not stays', '+0.2 Punch Through, 10m, 3 targets', scaleRankText('+1.2 Punch Through, 10m, 3 targets', 0, 5, [1.2]));
  add('Rank text: a signed multiplier scales, "up to 2x" does not', '+0.1x Damage, up to 2x', scaleRankText('+0.6x Damage, up to 2x', 0, 5, []));
  const zHeavyMod = IDX.mod.get('Heavy Caliber');
  if (zHeavyMod) {
    add('Rank text: the card of Heavy Caliber at rank 1 shows +30%', true, effectLines(zHeavyMod.desc, 1, zHeavyMod.maxRank, modFlatValues(zHeavyMod)).join(' ').includes('+30%'));
    add('Rank text: the card of Heavy Caliber at its top rank shows +165%', true, effectLines(zHeavyMod.desc, zHeavyMod.maxRank, zHeavyMod.maxRank, modFlatValues(zHeavyMod)).join(' ').includes('+165%'));
  }

  /* ---- Manual stacks: the model, the breakdown and the status types count use what was typed ---- */
  const zManual = (mut) => {
    const keep = S; S = exampleFixture();
    try { S.enemy.dmode = 'manual'; mut(S); const r = solve(); return { model: r.model, res: r.res, uniq: S.cond.uniq }; } finally { S = keep; }
  };
  const zM = zManual((s) => { Object.assign(s.enemy.stacks, { viral: 4, corr: 3, slash: 2, toxin: 1 }); });
  const zAt = (t) => appliedStacks(zM.model, zM.res, t);
  add('Manual: the model carries the typed stacks', '4,3,2,1', [zM.model.enemy.stacks.viral, zM.model.enemy.stacks.corrosive, zM.model.enemy.stacks.slash, zM.model.enemy.stacks.toxin].join(','));
  add('Manual: the breakdown shows the typed stacks', '4,3,2,1', [zAt('Viral'), zAt('Corrosive'), zAt('Slash'), zAt('Toxin')].join(','));
  add('Manual: the damage uses exactly the typed Viral stacks', viralBonus(4), zM.res.viral, 1e-9);
  add('Manual: Status types on target counts the types with a stack (4 here)', 4, zM.uniq);
  add('Manual: a number typed into Status types on target is kept', 7, zManual((s) => { s.enemy.stacks.viral = 4; s.cond.uniq = 7; s.cond.uniqUser = true; }).uniq);
  const zM0 = zManual(() => {});
  add('Manual: with no stacks typed nothing of the weapon’s Auto estimate is used', '0,0', zM0.res.viral + ',' + zM0.uniq);
  add('Manual: the new status types count from 1 stack on', '2,0', zManual((s) => { s.enemy.stacks.slash = 1; s.enemy.stacks.impact = 5; s.enemy.stacks.gas = 0; }).uniq + ',' + zM0.uniq);
  const zMinModel = testModel({ enemy: { stacks: {} }, effects: [{ stat: 'enemyMinStacks:Puncture', value: 5, k: 1 }] });
  add('Manual: the minimum a buff sets counts as a stack', 1, manualStatusTypes(zMinModel, calculate(zMinModel)));

  /* ---- every status type has a stack field ---- */
  const zD = defaultState();
  add('Stacks: all 15 status types are in the default state and in FIELDS', true, STACK_TYPES.length === 15 && STACK_TYPES.every((t) => zD.enemy.stacks[t[1]] === 0 && FIELDS['enemy.stacks.' + t[1]] === 'num'));
  add('Stacks: the model holds all 15 keys', 15, Object.keys(zM.model.enemy.stacks).length);
  add('Stacks: Reset brings all 15 back to 0', 15, Object.keys(rs.enemy.stacks).filter((k) => rs.enemy.stacks[k] === 0).length);
  add('Stacks: the new types are Slash, Impact, Electricity, Toxin, Gas, Blast, Radiation, Void', 'impact,slash,electricity,toxin,gas,blast,radiation,void', ['impact', 'slash', 'electricity', 'toxin', 'gas', 'blast', 'radiation', 'void'].filter((k) => k in zD.enemy.stacks).join(','));

  /* ---- status chance per hit = status chance x the type's share ---- */
  const zSc = calculate(testModel({ attack: { damage: { Impact: 4.49, Puncture: 4.49, Gas: 91.02 }, sc: 2.494 }, cond: { quantize: false } }));
  const zChance = (t) => zSc.SC * zSc.status.find((s) => s.type === t).weight * 100;
  add('Status chance per hit: total 249.4%, Impact 11.2%', 11.2, zChance('Impact'), 0.05);
  add('Status chance per hit: Puncture 11.2%', 11.2, zChance('Puncture'), 0.05);
  add('Status chance per hit: Gas 227.0%', 227, zChance('Gas'), 0.05);
  add('Status chance per hit: the chances add up to the total', 249.4, zChance('Impact') + zChance('Puncture') + zChance('Gas'), 1e-6);

  /* data check: choices and when */
  const bad = [], badStat = [];
  for (const en of ALL_ENTRIES) {
    if (!en.choices) continue;
    const keys = {};
    for (const c of en.choices) {
      keys[c.key] = c.options;
      if (!c.options || c.options.indexOf(c.default) < 0) bad.push(en.id + ': default of ' + c.key);
    }
    for (const e of en.effects || []) {
      if (e.when) for (const k of Object.keys(e.when)) {
        if (!keys[k]) { bad.push(en.id + ': when key ' + k); continue; }
        for (const o of [].concat(e.when[k])) if (keys[k].indexOf(o) < 0) bad.push(en.id + ': when option ' + o);
      }
      let list = [e.stat];
      for (const m of String(e.stat).match(/\{\w+\}/g) || []) {
        const k = m.slice(1, -1);
        if (!keys[k]) { bad.push(en.id + ': placeholder ' + m); list = []; break; }
        list = [].concat.apply([], list.map((s) => keys[k].map((o) => s.split(m).join(o))));
      }
      for (const s of list) if (!knownStat(s)) badStat.push(en.id + ': ' + s);
    }
  }
  add('Data: every choice default is an option and every when key and option exists', '', bad.slice(0, 5).join('; '));
  add('Data: every effect stat of an entry with choices (with each option substituted) is known to the engine', '', badStat.slice(0, 5).join('; '));
  const fixedHeat = ['ability-cyte-09-resupply', 'augment-lavos-valence-formation'].map((id) => IDX.entry.get(resolveId(id))).filter(Boolean)
    .some((en) => en.effects.some((e) => /:Heat$/.test(e.stat)));
  add('Data: Resupply and Valence Formation have no fixed Heat stat left', false, fixedHeat);
  /* ---- engagement: falloff, range, spread, shot-by-shot kill, reloads, riven ranges ---- */
  {
    const run = (o) => calculate(testModel(o));
    const fo = { startRange: 10, endRange: 20, reduction: 0.8 };
    const hekAttack = { damage: { Impact: 100 }, falloff: fo, shotType: 'Hit-Scan' };
    add('Falloff Hek-like at 15 m: f = 0.6', 0.6, run({ attack: hekAttack, engage: { dist: 15 } }).falloff, 1e-9);
    add('Falloff Hek-like at 25 m: f = 0.2', 0.2, run({ attack: hekAttack, engage: { dist: 25 } }).falloff, 1e-9);
    add('Falloff Hek-like at 5 m: f = 1', 1, run({ attack: hekAttack, engage: { dist: 5 } }).falloff, 1e-9);
    add('Falloff acts on the damage: 100 x 0.6 per shot at 15 m', 60, run({ attack: hekAttack, engage: { dist: 15 } }).perShotHp, 1e-6);
    add('Falloff with +50% projectile speed at 15 m: start 15, end 30, f = 1', 1, run({ attack: hekAttack, engage: { dist: 15 }, effects: [{ stat: 'projSpeed', value: 0.5, k: 1 }] }).falloff, 1e-9);
    const hekW = IDX.weapon.get('primary|Hek'), hekA = hekW ? attackModels(hekW)[0] : null;
    add('Data: the Hek attack carries its falloff (10 to 20 m, 80%)', true, !!(hekA && hekA.falloff && hekA.falloff.startRange === 10 && hekA.falloff.endRange === 20 && hekA.falloff.reduction === 0.8));
    const brW = IDX.weapon.get('primary|Kuva Bramma'), brA = brW ? attackModels(brW).find((a) => a.name === 'Radial Attack') : null;
    add('Data: the Kuva Bramma Radial Attack is an AoE with falloff 0 to 8.3 m, 90%', true, !!(brA && brA.shotType === 'AoE' && brA.falloff && brA.falloff.endRange === 8.3 && brA.falloff.reduction === 0.9));
    if (brA) {
      const aoe = (dist, eff) => run({ weapon: { name: 'Kuva Bramma', slot: 'primary', class: 'Bow', isBow: true, magazine: 0, reload: 0 }, attack: Object.assign({}, brA, { damage: { Impact: 100 } }), engage: { blastDist: dist, dist: 99 }, effects: eff || [] });
      add('AoE falloff at blast distance 4.15 (0 to 8.3 m, 90%): f = 0.55', 0.55, aoe(4.15).falloff, 1e-9);
      add('AoE: +24% blast radius stretches the end to 10.292 m', 10.292, aoe(4.15, [{ stat: 'blastRadius', value: 0.24, k: 1 }]).engage.falloff.end, 1e-9);
      add('AoE: the distance to the target does not matter, only the blast distance', 0.55, aoe(4.15).falloff, 1e-9);
      add('AoE: every projectile lands (p = 1)', 1, aoe(4.15).engage.p, 1e-12);
    }
    const apW = IDX.weapon.get('primary|Arca Plasmor'), apA = apW ? attackModels(apW)[0] : null;
    if (apA) {
      const ap = (dist) => run({ weapon: { name: 'Arca Plasmor', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 }, attack: Object.assign({}, apA, { damage: { Impact: 100 } }), engage: { dist } });
      add('Range cut-off: Arca Plasmor at 35 m does no damage (range 30)', 0, ap(35).perShotHp, 1e-12);
      add('Range cut-off: Arca Plasmor at 20 m still hits', true, ap(20).perShotHp > 0);
      add('Arca Plasmor (wave pattern): p = 1 inside its range', 1, ap(20).engage.p, 1e-12);
    }
    /* cone */
    const cone = { damage: { Impact: 100 }, shotType: 'Hit-Scan', minSpread: 6, maxSpread: 16, ms: 7 };
    const shot = { name: 'Hek-like', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 };
    const c0 = run({ weapon: shot, attack: cone, engage: { dist: 10, size: 0.5, pellets: 'even' } });
    add('Cone: theta 16, d 10, r 0.5 gives c = 2.8675', 2.8675, c0.engage.c, 1e-3);
    add('Cone: p = (r / c)^2 = 0.03040 (4 significant figures)', 0.03040, c0.engage.p, 1e-5);
    add('Cone: 7 pellets, one always on the reticle: hits = 1 + 6 x p', 1 + 6 * c0.engage.p, c0.hitsExp, 1e-9);
    add('Cone: per shot damage = 100 x expected hits', 100 * c0.hitsExp, c0.perShotHp, 1e-6);
    add('Cone at distance 0: every pellet lands', 7, run({ weapon: shot, attack: cone, engage: { dist: 0 } }).hitsExp, 1e-9);
    add('Spread states: aimed first shot uses the min deviation (6 deg)', 6, run({ weapon: shot, attack: cone, engage: { dist: 10, spread: 'min' } }).engage.theta, 1e-12);
    add('Spread states: average is (6 + 16) / 2 = 11 deg', 11, run({ weapon: shot, attack: cone, engage: { dist: 10, spread: 'avg' } }).engage.theta, 1e-12);
    const acc = (v) => run({ weapon: shot, attack: cone, engage: { dist: 10 }, effects: [{ stat: 'accuracy', value: v, k: 1 }] });
    add('Accuracy +100%: theta′ = 0 and p = 1', 1, acc(1).engage.p, 1e-12);
    add('Accuracy -55%: theta x 1.55 = 24.8 deg', 24.8, acc(-0.55).engage.thetaP, 1e-9);
    add('Accuracy +40%: theta x 0.6 = 9.6 deg', 9.6, acc(0.4).engage.thetaP, 1e-9);
    add('Weapons with no spread data but an Accuracy value: spread = 100 / Accuracy', 10, run({ weapon: Object.assign({ accuracy: 10 }, shot), attack: { damage: { Impact: 100 }, ms: 1 }, engage: { dist: 10 } }).engage.theta, 1e-9);
    /* patterns */
    const lineP = run({ weapon: { name: 'Veldt', slot: 'primary', class: 'Rifle', magazine: 0, reload: 0 }, attack: Object.assign({}, cone, { ms: 1 }), engage: { dist: 10, size: 0.5 } });
    add('Line pattern (Veldt): p = r / c', 0.5 / lineP.engage.c, lineP.engage.p, 1e-9);
    add('Weapon variants share the pattern: Prisma Angstrum is geometric, Kuva Kohm is kohm, Tenora Prime is inverse', 'geometric|kohm|inverse', [spreadPattern({ name: 'Prisma Angstrum' }, {}), spreadPattern({ name: 'Kuva Kohm' }, {}), spreadPattern({ name: 'Tenora Prime' }, {})].join('|'));
    const inv = (state) => run({ weapon: { name: 'Tenora', slot: 'primary', class: 'Rifle', magazine: 0, reload: 0 }, attack: Object.assign({}, cone, { ms: 1 }), engage: { dist: 10, spread: state } }).engage.theta;
    add('Inverse pattern (Tenora): sustained fire uses the min deviation', 6, inv('max'), 1e-12);
    add('Inverse pattern (Tenora): aimed first shot uses the max deviation', 16, inv('min'), 1e-12);
    add('Inverse pattern (Tenora): average is unchanged', 11, inv('avg'), 1e-12);
    add('Under 1 degree of deviation always lands: p = 1', 1, run({ weapon: shot, attack: Object.assign({}, cone, { minSpread: 0.5, maxSpread: 0.9 }), engage: { dist: 50 } }).engage.p, 1e-12);
    add('Beam weapons (BEAM tag) have no spread', 1, run({ weapon: { name: 'Some Beam', slot: 'primary', class: 'Rifle', tags: ['BEAM'], magazine: 0, reload: 0 }, attack: cone, engage: { dist: 50 } }).engage.p, 1e-12);
    add('AoE attacks: p = 1', 1, run({ weapon: shot, attack: Object.assign({}, cone, { shotType: 'AoE' }), engage: { dist: 50, blastDist: 50 } }).engage.p, 1e-12);
    const geo = (ms) => run({ weapon: { name: 'Angstrum', slot: 'secondary', class: 'Pistol', magazine: 0, reload: 0 }, attack: { damage: { Impact: 100 }, shotType: 'Projectile', minSpread: 5, maxSpread: 15, ms }, engage: { dist: 20, size: 0.5 } });
    add('Geometric pattern (Angstrum): one rocket is accurate, it hits (expected hits = 1)', 1, geo(1).hitsExp, 1e-12);
    add('Geometric pattern (Angstrum): two rockets on a ring that misses the target, p = 0', 0, geo(2).engage.p, 1e-12);
    const kohm = (spread) => run({ weapon: { name: 'Kohm', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 }, attack: Object.assign({}, cone, { minSpread: 3, maxSpread: 16 }), engage: { dist: 10, spread } });
    add('Kohm: the first four shots use the min deviation (more pellets land than at sustained fire)', true, kohm('max').engage.kohmFirst > kohm('max').hitsExp);
    /* pellet distribution, Boar Prime star, on-reticle rule */
    const cCentre = run({ weapon: shot, attack: cone, engage: { dist: 10, size: 0.5 } });
    add('Pellets default (engage.pellets missing) is centre: p = r / c = 0.17437', 0.17437, cCentre.engage.p, 1e-5);
    add('Pellets even: p = (r / c)^2 = 0.03040', 0.03040, run({ weapon: shot, attack: cone, engage: { dist: 10, size: 0.5, pellets: 'even' } }).engage.p, 1e-5);
    add('Pellets centre: engage object reports it, even does too', 'centre|even', [cCentre.engage.pellets, run({ weapon: shot, attack: cone, engage: { dist: 10, pellets: 'even' } }).engage.pellets].join('|'));
    add('Centre q: rho 1.5, d 30, r 0.5 gives cr = 0.78557, q = 0.63648', '0.7856|0.6365', (() => { const h = hitChance('cone', 6, 0, 30, 0.5, 7, 1.5, 'centre'); return [(30 * Math.tan(1.5 * Math.PI / 180)).toFixed(4), h.q.toFixed(4)].join('|'); })());
    add('Even q: rho 1.5, d 30, r 0.5 gives 0.40510', 0.40510, hitChance('cone', 6, 0, 30, 0.5, 7, 1.5, 'even').q, 5e-5);
    add('Boar Prime is star, Boar is cone', 'star|cone', [spreadPattern({ name: 'Boar Prime' }, {}), spreadPattern({ name: 'Boar' }, {})].join('|'));
    const starRun = (pel) => run({ weapon: { name: 'Boar Prime', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 }, attack: cone, engage: { dist: 10, size: 0.5, pellets: pel } });
    add('Star pattern: p = r / c with centre and with even selected', '0.17437|0.17437', [starRun('centre').engage.p.toFixed(5), starRun('even').engage.p.toFixed(5)].join('|'));
    add('Star pattern trace mentions the 8-pointed star', true, /8-pointed star/.test(starRun('even').trace.join('\n')));
    const orr = (w, ms, shotType) => run({ weapon: Object.assign({ magazine: 0, reload: 0 }, w), attack: { damage: { Impact: 100 }, shotType, minSpread: 6, maxSpread: 16, ms }, engage: { dist: 10, size: 0.5, pellets: 'even' } });
    const pBase = c0.engage.p;
    add('On-reticle: Hek (hitscan shotgun) with 7 pellets: 1 + 6 x p', 1 + 6 * pBase, orr({ name: 'Hek', slot: 'primary', class: 'Shotgun' }, 7, 'Hit-Scan').hitsExp, 1e-9);
    add('On-reticle: Braton Prime (hitscan) with modded multishot 2: 1 + p', 1 + pBase, orr({ name: 'Braton Prime', slot: 'primary', class: 'Rifle' }, 2, 'Hit-Scan').hitsExp, 1e-9);
    add('On-reticle: hitscan rifle with multishot 1: p', pBase, orr({ name: 'Braton Prime', slot: 'primary', class: 'Rifle' }, 1, 'Hit-Scan').hitsExp, 1e-9);
    add('On-reticle: projectile rifle with multishot 2: 2 x p', 2 * pBase, orr({ name: 'Some Rifle', slot: 'primary', class: 'Rifle' }, 2, 'Projectile').hitsExp, 1e-9);
    add('On-reticle: Detron (projectile shotgun) with 7 pellets: 1 + 6 x p', 1 + 6 * pBase, orr({ name: 'Detron', slot: 'secondary', class: 'Shotgun Sidearm' }, 7, 'Projectile').hitsExp, 1e-9);
    /* shot by shot kill */
    const tw = (o) => run(Object.assign({ weapon: { name: 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 2, reload: 2 }, attack: { damage: { Impact: 100 }, fr: 1, ms: 1, trigger: 'Auto' }, enemy: { health: 250, shield: 0, armor: 0, faction: 'Anarchs', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 } }, o));
    add('Shot by shot: 100 damage, 250 HP, fire rate 1, magazine 2, reload 2: shots at 0, 1 and 1 + 1 + 2 = 4, so TTK 4', 4, tw().ttk, 1e-9);
    add('Shot by shot: that kill takes 3 shots', 3, tw().shotsToKill);
    add('Shot by shot: Count reloads off gives TTK 2', 2, tw({ engage: { reloads: false } }).ttk, 1e-9);
    add('Shot by shot: a charge attack fires its first shot after the charge time (0.5 s)', 0.5, tw({ attack: { damage: { Impact: 100 }, fr: 1, ms: 1, trigger: 'Charge', chargeTime: 0.5 }, enemy: { health: 100, shield: 0, armor: 0, faction: 'Anarchs', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 } }).ttk, 1e-9);
    const trav = (eff) => tw({ attack: { damage: { Impact: 100 }, fr: 1, ms: 1, trigger: 'Auto', shotType: 'Projectile', shotSpeed: 50 }, enemy: { health: 100, shield: 0, armor: 0, faction: 'Anarchs', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 }, engage: { dist: 100 }, effects: eff || [] });
    add('Travel time adds d / speed once: 100 m at 50 m/s = 2 s', 2, trav().ttk, 1e-9);
    add('Travel time with +100% projectile speed: 1 s', 1, trav([{ stat: 'projSpeed', value: 1, k: 1 }]).ttk, 1e-9);
    add('Sustained DPS = burst DPS x uptime (magazine 2 at 1 shot/s, gap 3 s: uptime 2 / (2 + 2))', 50, tw().sustDPS, 1e-9);
    add('Ammo efficiency rounds the magazine up: 10 rounds at 0.75 efficiency = 40 shots', 40, tw({ weapon: { name: 'Test', slot: 'primary', magazine: 10, reload: 2 }, effects: [{ stat: 'ammoEfficiency', value: 0.75, k: 1 }] }).magShots);
    add('Magazine of 1: the reload delay is 0, the gap is the reload time (2 s)', 2, tw({ weapon: { name: 'Test', slot: 'primary', magazine: 1, reload: 2 } }).reloadGap, 1e-9);
    add('Shield then health with Toxin skipping shields: 100 shield + 100 health, 100 damage shots take 2 shots', 2, tw({ enemy: { health: 100, shield: 100, armor: 0, faction: 'Corpus', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 } }).shotsToKill);
    add('A fight needing more than the shot limit is n/a', null, tw({ attack: { damage: { Impact: 0.0001 }, fr: 1, ms: 1, trigger: 'Auto' } }).ttk);
    add('Reload styles: a regular reload is Reload / (1 + reload speed)', 1, tw({ effects: [{ stat: 'reload', value: 1, k: 1 }] }).reloadTime, 1e-9);
    const regen = (eff) => tw({ weapon: { name: 'Test', slot: 'primary', magazine: 40, reload: 1.4, reloadStyle: 'Regenerate', reloadDelay: 0.2, reloadDelayEmpty: 2, reloadRate: 42 }, effects: eff || [] });
    add('Regenerate reload = max(0.5, delay) + magazine / rate = 2 + 40 / 42', 2 + 40 / 42, regen().reloadTime, 1e-9);
    add('Regenerate reload with +100% reload speed: 1 + 40 / 42', 1 + 40 / 42, regen([{ stat: 'reload', value: 1, k: 1 }]).reloadTime, 1e-9);
    add('Regenerate: the recharge delay is at least 0.5 s after reload speed', 0.5 + 40 / 42, regen([{ stat: 'reload', value: 9, k: 1 }]).reloadTime, 1e-9);
    add('ByRound reload uses the full reload time of the data: 2.3 / (1 + 0.5)', 2.3 / 1.5, tw({ weapon: { name: 'Test', slot: 'primary', magazine: 5, reload: 2.3, reloadStyle: 'ByRound' }, effects: [{ stat: 'reload', value: 0.5, k: 1 }] }).reloadTime, 1e-9);
    add('Data: reload fields of the Regenerate weapon Flux Rifle (rate 40, delay 1)', true, (() => { const w = IDX.weapon.get('primary|Flux Rifle'); return !!(w && w.reloadStyle === 'Regenerate' && w.reloadRate === 40 && w.reloadDelay === 1); })());
    add('Data: every weapon has disposition 1.2', true, DATA.weapons.every((w) => w.disposition === 1.2));
    /* Update 45 wiki flags: CalcIgnoresFireRate (Lanka) and CalcIgnoresReload (Epitaph) */
    const chg = (flags, eff) => tw({ weapon: Object.assign({ name: 'Test', slot: 'primary', magazine: 0, reload: 0 }, flags), attack: { damage: { Impact: 100 }, fr: 1, ms: 1, trigger: 'Charge', chargeTime: 1 }, effects: eff || [] });
    add('Charge attack without the flag: rate = 1 / (chargeT + 1 / fire rate) = 1 / (1 + 1)', 0.5, chg({}).effFR, 1e-9);
    add('CalcIgnoresFireRate, charge attack: rate = 1 / chargeT = 1', 1, chg({ calcIgnoresFireRate: true }).effFR, 1e-9);
    add('CalcIgnoresFireRate: +100% fire rate still shortens the charge: chargeT 0.5, rate 2', 2, chg({ calcIgnoresFireRate: true }, [{ stat: 'fr', value: 1, k: 1 }]).effFR, 1e-9);
    add('CalcIgnoresFireRate: the trace names the wiki flag', true, /CalcIgnoresFireRate/.test(chg({ calcIgnoresFireRate: true }).trace.join('\n')));
    const noFlagAuto = tw({ weapon: { name: 'Test', slot: 'primary', magazine: 2, reload: 2, calcIgnoresFireRate: true } });
    add('CalcIgnoresFireRate on an attack without a charge changes nothing (rate = fire rate 1)', 1, noFlagAuto.effFR, 1e-9);
    add('CalcIgnoresFireRate: no reload delay term in the reload gap (magazine 2, reload 2, chargeT 1: gap 2 + 1)', 3, tw({ weapon: { name: 'Test', slot: 'primary', magazine: 2, reload: 2, calcIgnoresFireRate: true }, attack: { damage: { Impact: 100 }, fr: 1, ms: 1, trigger: 'Charge', chargeTime: 1 } }).reloadGap, 1e-9);
    add('Reloads counted by default: magazine 2, reload 2 gives uptime 0.5', 0.5, tw().uptime, 1e-9);
    add('CalcIgnoresReload: reloads are not counted, uptime 1', 1, tw({ weapon: { name: 'Test', slot: 'primary', magazine: 2, reload: 2, calcIgnoresReload: true } }).uptime, 1e-9);
    add('CalcIgnoresReload: the trace names the wiki flag', true, /CalcIgnoresReload/.test(tw({ weapon: { name: 'Test', slot: 'primary', magazine: 2, reload: 2, calcIgnoresReload: true } }).trace.join('\n')));
    add('Data: Lanka carries CalcIgnoresFireRate with fire rate 1; Epitaph and Epitaph Prime carry CalcIgnoresReload', true, (() => { const l = IDX.weapon.get('primary|Lanka'), e1 = IDX.weapon.get('secondary|Epitaph'), e2 = IDX.weapon.get('secondary|Epitaph Prime'); return !!(l && l.calcIgnoresFireRate && l.attacks.every((a) => a.fireRate === 1) && e1 && e1.calcIgnoresReload && e2 && e2.calcIgnoresReload); })());
    /* Update 45 Bind, Marrow and Rend: an equipped Impact/Puncture/Slash mod + an equipped Tau mod take all of that physical type plus the Tau (measured, FORMULAS F11) */
    const mP = (t, v) => ({ stat: 'physical:' + t, value: v, k: 1, fromMod: true, label: t + ' mod' });
    const mT = (v) => ({ stat: 'element:Tau', value: v, k: 1, fromMod: true, label: 'Tau mod' });
    const rowOf = (r, t) => r.raw.find((x) => x.type === t);
    const bd = run({ attack: { damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)] });
    add('Bind: Impact 100 with an Impact mod 60% and a Tau mod 90% gives Bind 100 x 1.6 + 100 x 0.9 = 250', 250, rowOf(bd, 'Bind') ? rowOf(bd, 'Bind').value : null, 1e-9);
    add('Bind: all of the Impact goes into Bind (no Impact row left)', false, !!rowOf(bd, 'Impact'));
    add('Bind: no Tau row (the consumed Tau does not appear as Tau)', false, !!rowOf(bd, 'Tau'));
    add('Bind: the trace says the amount is measured and shows both parts', true, /Bind formed \(Update 45; amount measured[^]*= 160 \+ [^]*= 90, so Bind/.test(bd.trace.join('\n')));
    add('Bind: damage by type is Bind alone', 'Bind', bd.raw.map((x) => x.type).join('|'));
    const mr = run({ attack: { damage: { Puncture: 100 } }, effects: [mT(0.9), mP('Puncture', 0.5)] });
    add('Marrow: Puncture mod + Tau mod (the order of the slots does not matter) = 100 x 1.5 + 100 x 0.9', 240, rowOf(mr, 'Marrow') ? rowOf(mr, 'Marrow').value : null, 1e-9);
    const rd2 = run({ attack: { damage: { Slash: 100 } }, effects: [mP('Slash', 0.5), mT(0.5), mP('Slash', 0.25), mT(0.25)] });
    add('Rend: further mods of the same physical type and further Tau mods add into it: 100 x 1.75 + 100 x 0.75', 250, rowOf(rd2, 'Rend') ? rowOf(rd2, 'Rend').value : null, 1e-9);
    const mix = run({ attack: { damage: { Impact: 50, Puncture: 50 } }, effects: [mP('Impact', 0.5), mP('Puncture', 0.5), mT(0.5)] });
    add('Bind pairs with the first physical mod only: the Puncture mod keeps its normal effect (50 x 1.5 = 75)', 75, rowOf(mix, 'Puncture') ? rowOf(mix, 'Puncture').value : null, 1e-9);
    add('Bind pairs with the first physical mod only: Bind = 50 x 1.5 + 100 x 0.5 = 125, no Impact row', '125|false', [rowOf(mix, 'Bind').value, !!rowOf(mix, 'Impact')].join('|'));
    const neg = run({ attack: { damage: { Impact: 100 } }, effects: [mP('Impact', -0.3), mT(0.9)] });
    add('A negative physical value (riven negative) never combines: no Bind, Impact x0.7, Tau 90', '70|90|false', [rowOf(neg, 'Impact').value, rowOf(neg, 'Tau').value, !!rowOf(neg, 'Bind')].join('|'), 1e-9);
    const tauOnly = run({ attack: { damage: { Impact: 100 } }, effects: [mT(0.9)] });
    add('A Tau mod with only the weapon\u2019s base Impact (no Impact mod): no Bind, Tau 90', 'false|90', [!!rowOf(tauOnly, 'Bind'), rowOf(tauOnly, 'Tau').value].join('|'), 1e-9);
    const impOnly = run({ attack: { damage: { Impact: 100 } }, effects: [mP('Impact', 0.6)] });
    const impPlain = run({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'physical:Impact', value: 0.6, k: 1 }] });
    add('An Impact mod with no Tau mod is unchanged (Impact 160, same as an effect without the mod flag)', '160|160', [rowOf(impOnly, 'Impact').value, rowOf(impPlain, 'Impact').value].join('|'), 1e-9);
    add('An Impact mod with no Tau mod: the damage and the trace stay as before (no Bind line)', true, impOnly.perShotHp === impPlain.perShotHp && !/Bind formed/.test(impOnly.trace.join('\n')));
    const buffTau = run({ attack: { damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), { stat: 'element:Tau', value: 0.9, k: 1, label: 'Buff' }] });
    add('Tau from a buff (not a mod) with an Impact mod: no Bind, Impact 160, Tau 90', 'false|160|90', [!!rowOf(buffTau, 'Bind'), rowOf(buffTau, 'Impact').value, rowOf(buffTau, 'Tau').value].join('|'), 1e-9);
    const buffImp = run({ attack: { damage: { Impact: 100 } }, effects: [{ stat: 'physical:Impact', value: 0.6, k: 1, label: 'Buff' }, mT(0.9)] });
    add('Impact from a buff (not a mod) with a Tau mod: no Bind', false, !!rowOf(buffImp, 'Bind'));
    const innateTau = run({ attack: { damage: { Impact: 100, Tau: 50 } }, effects: [mP('Impact', 0.6)] });
    add('The weapon\u2019s own base Tau does not form Bind with an Impact mod', false, !!rowOf(innateTau, 'Bind'));
    add('Bind is x1 against every column (Sump Dazannah, Sentient, Anarchs)', '1|1|1', ['Sump Dazannah', 'Sentient', 'Anarchs'].map((c) => run({ attack: { damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)], enemy: { column: c } }).rows.find((x) => x.type === 'Bind').mod).join('|'));
    add('Status caps: Rend 10, Marrow 8, Bind 10 (patch notes)', '10|8|10', [STATUS_MAX.Rend, STATUS_MAX.Marrow, STATUS_MAX.Bind].join('|'));
    const bindSt = run({ attack: { damage: { Impact: 100 }, sc: 0.5 }, effects: [mP('Impact', 0.6), mT(0.9)] }), bindS = bindSt.status.find((x) => x.type === 'Bind');
    add('Bind: a proc share like any other type (all 250 of 250) and no DoT', '1.0|true', [bindS ? bindS.weight.toFixed(1) : 'none', !!bindS && bindS.tick == null].join('|'));
    /* Update 45 batch 2: rules the wiki and the patch notes confirm */
    const hasTrace = (r, re) => re.test(r.trace.join('\n'));
    const noPhys = run({ attack: { damage: { Tau: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)] });
    add('No combination without base physical damage (Haalvu, Grimoire): no Bind, Tau 100 + 90, the trace says why', 'false|190|true', [!!rowOf(noPhys, 'Bind'), Math.round(rowOf(noPhys, 'Tau').value), hasTrace(noPhys, /No Bind, Marrow or Rend: the attack has no base Impact/)].join('|'));
    const beamW = { name: 'Test Beam', slot: 'primary', isMelee: false, isBow: false, magazine: 0, reload: 0, tags: ['BEAM'] };
    const beamBind = run({ weapon: beamW, attack: { shotType: 'Hit-Scan', damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)] });
    add('Beam weapons are excluded from combining into Bind: no Bind, Impact 160, Tau 90, the trace says why', 'false|160|90|true', [!!rowOf(beamBind, 'Bind'), rowOf(beamBind, 'Impact').value, rowOf(beamBind, 'Tau').value, hasTrace(beamBind, /beam weapons are excluded/)].join('|'));
    const nonBeam = run({ weapon: Object.assign({}, beamW, { name: 'Test Rifle', tags: [] }), attack: { shotType: 'Hit-Scan', damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)] });
    add('A hit-scan weapon that is not a beam still forms Bind (250)', 250, rowOf(nonBeam, 'Bind') ? rowOf(nonBeam, 'Bind').value : null, 1e-9);
    const aoeBind = run({ attack: { shotType: 'AoE', damage: { Impact: 100 } }, effects: [mP('Impact', 0.6), mT(0.9)] });
    add('Area (AoE) attacks make no Bind (area damage causes Tau instead): no Bind, Impact 160, Tau 90', 'false|160|90|true', [!!rowOf(aoeBind, 'Bind'), rowOf(aoeBind, 'Impact').value, rowOf(aoeBind, 'Tau').value, hasTrace(aoeBind, /area damage causes Tau damage instead/)].join('|'));
    const bindMax = run({ attack: { damage: { Impact: 100 }, sc: 5, fr: 20 }, effects: [mP('Impact', 0.6), mT(0.9)] }).status.find((x) => x.type === 'Bind');
    add('Bind stacks cap at 10 (many procs per second reach exactly 10)', '10|10', [bindMax.max, bindMax.stacks].join('|'));
    /* Tau status vulnerability is multiplicative (wiki Damage/Tau_Damage) */
    const tauR = (stk, effects, sc) => run({ attack: { damage: { Impact: 100 }, sc: sc == null ? 2.1 : sc }, enemy: { stacks: { tau: stk } }, effects: effects || [] });
    add('Tau: 210% status chance with 5 stacks gives 315% (wiki example)', 3.15, tauR(5).SC, 1e-9);
    add('Tau: 210% status chance with 10 stacks gives 420% (wiki example)', 4.2, tauR(10).SC, 1e-9);
    add('Tau: no stacks leave the status chance alone (210%)', 2.1, tauR(0).SC, 1e-9);
    add('Tau: more than 10 stacks count as 10', 4.2, tauR(14).SC, 1e-9);
    add('Tau multiplies the whole status chance: (50% x (1 + 100%)) x 1.5 at 5 stacks = 150%', 1.5, tauR(5, [{ stat: 'sc', value: 1, k: 1 }], 0.5).SC, 1e-9);
    add('Tau multiplies after the flat terms: (50% + 20% target status vulnerability) x 1.5 = 105% (the vulnerability of other sources stays flat)', 1.05, tauR(5, [{ stat: 'statusVuln', value: 0.2, k: 1 }], 0.5).SC, 1e-9);
    add('Tau is not the old flat +10% per stack: 20% status chance with 5 stacks is 30%, not 70%', 0.3, tauR(5, [], 0.2).SC, 1e-9);
    const tauForcedA = tauR(0, [{ stat: 'forcedProc:Heat', value: 1, k: 1 }], 0.2), tauForcedB = tauR(5, [{ stat: 'forcedProc:Heat', value: 1, k: 1 }], 0.2);
    const perShotOf = (r, t) => r.status.find((x) => x.type === t).perShot;
    add('Tau: forced procs are not multiplied (Heat forced 1 per shot with 0 and 5 stacks), natural Impact procs are x1.5', '1|1|1.5', [perShotOf(tauForcedA, 'Heat'), perShotOf(tauForcedB, 'Heat'), +(perShotOf(tauForcedB, 'Impact') / perShotOf(tauForcedA, 'Impact')).toFixed(6)].join('|'));
    add('Tau: the trace shows the multiplication', true, /x 1\.5 for 5 Tau stacks/.test(tauR(5).trace.join('\n')));
    /* Primed Heavy Trauma (wiki page, Update 45: +275% at rank 10) */
    const pht = IDX.mod.get('Primed Heavy Trauma');
    add('Primed Heavy Trauma: +275% Impact (2.75), the card text says +275%', '2.75|true', [sumStat(expandEntry(pht, {}, testCtx({ tokens: new Set(['melee']) })), 'physical:Impact'), /\+275%/.test(pht.desc)].join('|'));
    /* Kinbound set (Update 45): one mod is set level 1, both equipped are set level 2 */
    const kinH = IDX.mod.get('Kinbound Hornet Strike'), kinG = IDX.mod.get('Kinbound Gunslinger');
    const kinFx = (m, count) => expandEntry(m, {}, testCtx({ tokens: new Set(['secondary', 'pistol']), setCounts: { Kinbound: count } }));
    add('Kinbound Hornet Strike alone (set level 1): +220% damage, +33% Sentient', '2.2|0.33', [sumStat(kinFx(kinH, 1), 'base'), sumStat(kinFx(kinH, 1), 'faction:Sentient')].join('|'));
    add('Kinbound Hornet Strike with Gunslinger (set level 2): +275% damage, x1.70 Sentient (0.70)', '2.75|0.7', [sumStat(kinFx(kinH, 2), 'base'), sumStat(kinFx(kinH, 2), 'faction:Sentient')].join('|'));
    add('Kinbound Gunslinger level 1: +132% fire rate, +33% Sentient; level 2: +165% fire rate, +70% Sentient', '1.32|0.33|1.65|0.7', [sumStat(kinFx(kinG, 1), 'fr'), sumStat(kinFx(kinG, 1), 'faction:Sentient'), sumStat(kinFx(kinG, 2), 'fr'), sumStat(kinFx(kinG, 2), 'faction:Sentient')].join('|'));
    add('Kinbound: no set count in the context means level 1', 2.2, sumStat(expandEntry(kinH, {}, testCtx({ tokens: new Set(['secondary', 'pistol']) })), 'base'));
    add('Kinbound data: Umbra, rank 10, drain 6, set Kinbound, fits pistols only', 'Umbra|10|6|Kinbound|Pistol', [kinH.polarity, kinH.maxRank, kinH.drain, kinH.modSet, kinH.type].join('|'));
    const kinRun = (n) => { const keep = S; S = defaultState(); try { S.weapon = 'secondary|Lex Prime'; S.slots[0] = newSlot('Kinbound Hornet Strike'); if (n > 1) S.slots[1] = newSlot('Kinbound Gunslinger'); const fx = buildModel().effects; const tot = (stat) => +fx.filter((x) => x.stat === stat).reduce((a, x) => a + x.value, 0).toFixed(6); return [tot('base'), tot('fr'), tot('faction:Sentient')].join(','); } finally { S = keep; } };
    add('Kinbound in the real model: Hornet Strike alone 2.2 base / 0.33 Sentient; both mods: 2.75 base, 1.65 fire rate, 0.7 + 0.7 Sentient', '2.2,0,0.33|2.75,1.65,1.4', kinRun(1) + '|' + kinRun(2));
    /* Primary Plated Round cannot be equipped on battery weapons (Update 45 fix) */
    const platedFit = (key) => { const keep = S; S = defaultState(); try { S.weapon = key; return entryState(IDX.entry.get('arcane-primary-primary-plated-round')); } finally { S = keep; } };
    add('Primary Plated Round: hidden for the battery weapons Haalvu and Flux Rifle, available for the Braton Prime', 'hide|hide|yes', [platedFit('primary|Haalvu'), platedFit('primary|Flux Rifle'), platedFit('primary|Braton Prime')].join('|'));
    /* Bind, Marrow and Rend show the wiki icons; a picture that fails to load falls back to the name */
    add('Signs: Bind, Marrow and Rend are wiki pictures, Impact is still the font glyph', 'true|true|true|true', [/IconBind/.test(sign('Bind')), /IconMarrow/.test(sign('Marrow')), /IconRend/.test(sign('Rend')), /wfic sign/.test(sign('Impact'))].join('|'));
    brokenArt.add(WIKI_SIGNS.bind);
    add('Signs: a Bind picture that failed to load gives no sign (the name stays)', '|true', [sign('Bind'), /Bind/.test(typeMark('Bind'))].join('|'));
    brokenArt.delete(WIKI_SIGNS.bind);
    /* Update 45 batch 2 data: weapons, mods, arcanes, augments */
    const vit = IDX.weapon.get('melee|Vitrica Prime'), vit0 = IDX.weapon.get('melee|Vitrica'), rautaP = IDX.weapon.get('primary|Rauta Prime');
    add('Data: Rauta Prime (shotgun) and Vitrica Prime (heavy blade, own name, Vitrica unchanged) exist', 'Shotgun|Heavy Blade|Vitrica|true', [rautaP && rautaP.class, vit && vit.class, vit0 && vit0.name, !!(vit && vit0 && vit !== vit0)].join('|'));
    add('Data: Vitrica Prime gets the 4 heavy blade stances; Vitrica has its own unique entry in the wiki stance data on top (5), Vitrica Prime has none', '4|5', stancesFor(vit).length + '|' + stancesFor(vit0).length);
    add('Data: pictures for Rauta Prime, Vitrica Prime and the new mods', true, ['weapon|Rauta Prime', 'weapon|Vitrica Prime', 'mod|Overkill', 'mod|Caustic Ravage', 'mod|Kinbound Hornet Strike', 'mod|Sensate Edge'].every((k) => !!art(k.split('|')[0], k.split('|')[1])));
    const effOf = (name) => (IDX.mod.get(name) || { effects: [] }).effects.map((x) => x.stat + '=' + x.value).join(',');
    add('Data: Caustic Ravage (shotgun) +60% Corrosive +40% crit damage, rank 3', 'Shotgun|3|element:Corrosive=0.6,cd=0.4', [IDX.mod.get('Caustic Ravage').type, IDX.mod.get('Caustic Ravage').maxRank, effOf('Caustic Ravage')].join('|'));
    add('Data: Caustic Trigger (rifle) +60% Corrosive +40% fire rate', 'Rifle|element:Corrosive=0.6,fr=0.4', [IDX.mod.get('Caustic Trigger').type, effOf('Caustic Trigger')].join('|'));
    const ok = IDX.mod.get('Overkill');
    add('Data: Overkill (shotgun, rank 5, drain 6, Naramon as in the game export) +180% weak point damage +60% Toxin', 'Shotgun|5|6|Naramon|weakPoint=1.8,element:Toxin=0.6', [ok.type, ok.maxRank, ok.drain, ok.polarity, effOf('Overkill')].join('|'));
    add('Data: Focus Fire (rifle) and Crack Shot (pistol) +180% weak point damage with +60% Electricity / Cold', 'Rifle|weakPoint=1.8,element:Electricity=0.6|Pistol|weakPoint=1.8,element:Cold=0.6', [IDX.mod.get('Focus Fire').type, effOf('Focus Fire'), IDX.mod.get('Crack Shot').type, effOf('Crack Shot')].join('|'));
    add('Data: Exploitation (rifle), Death Sender (shotgun), Final Mercy (pistol): +300% weak point damage on Mercy Kill enemies, conditional', 'Rifle|Shotgun|Pistol|true', [IDX.mod.get('Exploitation').type, IDX.mod.get('Death Sender').type, IDX.mod.get('Final Mercy').type, ['Exploitation', 'Death Sender', 'Final Mercy'].every((n) => { const e = IDX.mod.get(n).effects; return e.length === 1 && e[0].stat === 'weakPoint' && e[0].value === 3 && e[0].conditional && /Mercy Kill/.test(e[0].condition); })].join('|'));
    add('Data: Sensate Edge (archmelee) and Sensate Barrel (archgun) +120% Tau', 'Archmelee|Archgun|element:Tau=1.2|element:Tau=1.2', [IDX.mod.get('Sensate Edge').type, IDX.mod.get('Sensate Barrel').type, effOf('Sensate Edge'), effOf('Sensate Barrel')].join('|'));
    add('Data: Caustic Scope (pistol, +40% crit chance), Reach (melee), Furor (claws, +10% attack speed), Edge (archmelee, +40% melee damage), Ammo Chain (archgun)', 'Pistol|element:Corrosive=0.6,cc=0.4|Melee|Claws|element:Corrosive=0.6,fr=0.1|Archmelee|element:Corrosive=0.6,base=0.4|Archgun', [IDX.mod.get('Caustic Scope').type, effOf('Caustic Scope'), IDX.mod.get('Caustic Reach').type, IDX.mod.get('Caustic Furor').type, effOf('Caustic Furor'), IDX.mod.get('Caustic Edge').type, effOf('Caustic Edge'), IDX.mod.get('Caustic Ammo Chain').type].join('|'));
    add('Data: Point Attraction is a shotgun mod with no modelled damage effect (forced Void on weak points)', 'Shotgun|0', (() => { const m = DATA.mods.find((x) => x.name === 'Point Attraction'); return m ? m.type + '|' + (m.effects || []).length : 'missing'; })());
    const byName = (n) => DATA.buffs.find((e) => e.name === n);
    const thermo = byName('Arcane Thermodynamic');
    add('Data: Arcane Thermodynamic: Cold 0.24 and Heat 0.24 per stack, each up to 10 stacks, own conditions', 'element:Cold=0.24/10|element:Heat=0.24/10|true', [thermo.effects[0].stat + '=' + thermo.effects[0].value + '/' + thermo.effects[0].maxStacks, thermo.effects[1].stat + '=' + thermo.effects[1].value + '/' + thermo.effects[1].maxStacks, thermo.effects[0].condition !== thermo.effects[1].condition].join('|'));
    add('Data: Primary Darkshot (primary, +300% crit chance, 24 s), Arcane Rapport (companion, +300% base damage, 5 s)', 'primary|cc=3|24|companion|base=3|5', [byName('Primary Darkshot').appliesTo[0], byName('Primary Darkshot').effects[0].stat + '=' + byName('Primary Darkshot').effects[0].value, byName('Primary Darkshot').duration, byName('Arcane Rapport').appliesTo[0], byName('Arcane Rapport').effects[0].stat + '=' + byName('Arcane Rapport').effects[0].value, byName('Arcane Rapport').duration].join('|'));
    add('Data: the non-damage arcanes (Excision, Glacier, Barricade, Investment, Magus Phase, Secondary Targe) have no weapon damage effects (ability damage only)', true, ['Arcane Excision', 'Arcane Glacier', 'Arcane Barricade', 'Arcane Investment', 'Magus Phase', 'Secondary Targe'].every((n) => byName(n) && (byName(n).effects || []).every((e) => e.stat === 'abilityDamage')));
    add('Data: Arcane Transposition has its wiki page', 'https://wiki.warframe.com/w/Arcane_Transposition', byName('Arcane Transposition').wiki);
    add('Data: Elemental Focus aura: +12% status chance', 'aura|sc=0.12', [byName('Elemental Focus').source, byName('Elemental Focus').effects[0].stat + '=' + byName('Elemental Focus').effects[0].value].join('|'));
    const augOf = (id, key) => { const en = IDX.entry.get(id); return { en, aug: en && (en.augments || []).find((a) => a.key === key) }; };
    const bg = augOf('ability-jade-glory-on-high', 'blazing-glory'), ur = augOf('passive-inaros-passive', 'undying-rampage'), rb = augOf('ability-gauss-redline', 'redline-barrage');
    add('Data: Blazing Glory (+10% melee Heat) and Undying Rampage (+20% melee damage) are augments with a weapon effect, Redline Barrage has none', 'element:Heat=0.1|base=0.2|true|false', [bg.en.effects.filter((x) => x.aug === 'blazing-glory').map((x) => x.stat + '=' + x.value).join(','), ur.en.effects.filter((x) => x.aug === 'undying-rampage').map((x) => x.stat + '=' + x.value).join(','), !!bg.aug && !!ur.aug && bg.aug.weaponEffect && ur.aug.weaponEffect, !!rb.aug && rb.aug.weaponEffect].join('|'));
    /* Update 45 columns: Fornax Drowners (Sentient sub-faction) and Sump Dazannah (Anarchs sub-faction) */
    const colMod = (type, column) => run({ attack: { damage: { [type]: 100 } }, enemy: { column } }).rows.find((x) => x.type === type).mod;
    add('Fornax Drowners: Cold x1.5, Electricity x1.5, Toxin x0.5', '1.5|1.5|0.5', [colMod('Cold', 'Fornax Drowners'), colMod('Electricity', 'Fornax Drowners'), colMod('Toxin', 'Fornax Drowners')].join('|'));
    add('Sump Dazannah: Tau x1.5, Impact x1.5, Radiation x0.5', '1.5|1.5|0.5', [colMod('Tau', 'Sump Dazannah'), colMod('Impact', 'Sump Dazannah'), colMod('Radiation', 'Sump Dazannah')].join('|'));
    add('The two new columns are listed after Anarchs', 'Anarchs|Fornax Drowners|Sump Dazannah', COLUMNS.slice(COLUMNS.indexOf('Anarchs')).join('|'));
    add('Fornax Drowners mirror Sentient: health and shield groups', 'true', String(healthGroup('Fornax Drowners') === healthGroup('Sentient') && shieldGroup('Fornax Drowners') === shieldGroup('Sentient') && BANE_GROUP['Fornax Drowners'] === 'Sentient'));
    add('Sump Dazannah: Corrupted health and shield curves (Update 45 lab), no bane group', 'corrupted|corrupted|true', [healthGroup('Sump Dazannah'), shieldGroup('Sump Dazannah'), !BANE_GROUP['Sump Dazannah']].join('|'));
    /* settings */
    const dS = defaultState();
    add('Engagement defaults: distance 0, blast distance 0, target radius 0.5, sustained fire, reloads counted', '0|0|0.5|max|true', [dS.eng.dist, dS.eng.blast, dS.eng.size, dS.eng.spread, dS.eng.reloads].join('|'));
    add('Engagement settings are in FIELDS', true, ['eng.dist', 'eng.blast', 'eng.size', 'eng.spread', 'eng.reloads'].every((k) => FIELDS[k]));
    add('Settings: pellets default centre, in FIELDS', 'centre|true', [dS.eng.pellets, !!FIELDS['eng.pellets']].join('|'));
    /* mods */
    const modEff = (name, stat) => { const m = IDX.mod.get(name); return m ? (m.effects || []).filter((e) => e.stat === stat).map((e) => e.value) : []; };
    add('Data: Heavy Caliber has -55% accuracy', '-0.55', modEff('Heavy Caliber', 'accuracy').join());
    add('Data: Terminal Velocity +60% projectile speed, Firestorm +24% blast radius, Primed Firestorm +44%', '0.6|0.24|0.44', [modEff('Terminal Velocity', 'projSpeed'), modEff('Firestorm', 'blastRadius'), modEff('Primed Firestorm', 'blastRadius')].join('|'));
    add('Data: Directed Convergence and Focused Acceleration are conditional on Aiming', true, ['Directed Convergence', 'Focused Acceleration'].every((n) => { const m = IDX.mod.get(n); return !!m && m.effects.length === 1 && m.effects[0].condKey === 'aim' && m.effects[0].conditional === true; }));
    add('Data: Split Flights loses 180% accuracy per hit (4 stacks)', '-1.8', modEff('Split Flights', 'accuracy').join());
    add('Aiming applies Directed Convergence (+100% accuracy)', 1, (() => { const m = IDX.mod.get('Directed Convergence'); return m ? expandEntry(m, { c: {} }, testCtx({ aim: true, weaponName: 'Supra' })).filter((e) => e.stat === 'accuracy').reduce((a, e) => a + e.value * e.k, 0) : -1; })(), 1e-9);
    add('Riven options offer Projectile Speed for guns', true, rivenOptions(false).some((o) => o.id === 'projSpeed') && !rivenOptions(true).some((o) => o.id === 'projSpeed'));
    add('Riven: no Murmur faction trait; Projectile Speed is not offered on an Archgun', 'false|false|true', [rivenOptions(false).some((o) => o.id === 'faction:The Murmur'), rivenOptionsFor(false, 'Archgun').some((o) => o.id === 'projSpeed'), rivenOptionsFor(false, 'Rifle').some((o) => o.id === 'projSpeed')].join('|'));
    add('Riven: counts come from the rows (non-zero; negative = curse)', '3|1', (() => { const c = rivenCounts([{ stat: 'cc', val: 100 }, { stat: 'cd', val: 90 }, { stat: 'base', val: 120 }, { stat: 'sc', val: -50 }], false); return c.buffs + '|' + c.curses; })());
    add('Riven: a value is used as typed, however large (+200% critical chance)', 2, rivenEffects([{ stat: 'cc', val: 200 }], false)[0].value, 1e-12);
    add('Riven layout: an old four-row slot reads as 3 positive, 1 negative; a new slot starts there', '3|1|3|1', [rivenLayoutOf({ riven: [{}, {}, {}, {}] }), rivenLayoutOf(newSlot('__riven'))].join('|'));
    add('Riven layout: rows follow the layout, the negative row stays last, dropped rows come back', 'cc,cd,-40 | cc,cd,base | cc,cd,base,-40', (() => {
      const keepS = S, keepBooted = booted;
      const show = () => S.slots[0].riven.map((r) => (r.val < 0 ? r.val : r.stat)).join(',');
      try {
        S = exampleFixture(); booted = false;
        S.slots[0] = Object.assign(newSlot('__riven'), { riven: [{ stat: 'cc', val: 100 }, { stat: 'cd', val: 90 }, { stat: 'base', val: 80 }, { stat: 'sc', val: -40 }] });
        const out = [];
        setRivenLayout(0, '2|1'); out.push(show());
        setRivenLayout(0, '3|0'); out.push(show());
        setRivenLayout(0, '3|1'); out.push(show());
        return out.join(' | ');
      } finally { S = keepS; booted = keepBooted; }
    })());
    /* recoil drift, DoT ramp-up, Angstrum rockets */
    const rbOf = (id) => { const w = IDX.weapon.get(id); return w ? recoilBase(w, attackModels(w)[0]) : null; };
    add('Recoil tiers: Braton Prime 0.5, Hek 1.5, Lex 1.5, Seer 2, Tiberon 0.25, Miter 0, Vulkar 0.5, Lanka 1.5 (sniper default), Latron Prime 1, Ignis Wraith (beam) 0', '0.5|1.5|1.5|2|0.25|0|0.5|1.5|1|0', ['primary|Braton Prime', 'primary|Hek', 'secondary|Lex', 'secondary|Seer', 'primary|Tiberon', 'primary|Miter', 'primary|Vulkar', 'primary|Lanka', 'primary|Latron Prime', 'primary|Ignis Wraith'].map(rbOf).join('|'));
    add('Recoil class defaults: melee 0, archgun 1, companion rifle 0.5, shotgun sidearm 1.5', '0|1|0.5|1.5', [recoilBase({ slot: 'melee', class: 'Sword' }, {}), recoilBase({ slot: 'archgun', class: 'Rifle' }, {}), recoilBase({ slot: 'companion', class: 'Rifle' }, {}), recoilBase({ slot: 'secondary', class: 'Shotgun Sidearm' }, {})].join('|'));
    add('Recoil tiers: Latron Incarnon Form attack 0, Lato Incarnon Form high 1.5, Dual Toxocyst Incarnon Form low 0.5', '0|1.5|0.5', [['primary|Latron', 'Incarnon Form'], ['secondary|Lato', 'Incarnon Form'], ['secondary|Dual Toxocyst', 'Incarnon Form']].map((x) => { const w = IDX.weapon.get(x[0]); const a = w ? attackModels(w).filter((m) => m.name === x[1])[0] : null; return w && a ? recoilBase(w, a) : 'missing'; }).join('|'));
    add('Recoil tiers: Lato Prime, Lato Vandal and Vasto Prime Incarnon Form 1.5; normal attack keeps the Pistol default 1', '1.5|1|1.5|1|1.5|1', ['secondary|Lato Prime', 'secondary|Lato Vandal', 'secondary|Vasto Prime'].map((id) => { const w = IDX.weapon.get(id); const ms = w ? attackModels(w) : []; const inc = ms.filter((m) => m.name === 'Incarnon Form')[0], nrm = ms.filter((m) => !/Incarnon/.test(m.name || ''))[0]; return w && inc && nrm ? recoilBase(w, inc) + '|' + recoilBase(w, nrm) : 'missing'; }).join('|'));
    add('Recoil trace names the wiki tier', true, /wiki: high recoil, Recoil page/.test(run({ weapon: { name: 'Hek', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 }, attack: cone, engage: { dist: 10, recoil: true } }).trace.join('\n')));
    const hekShot = { name: 'Hek', slot: 'primary', class: 'Shotgun', magazine: 0, reload: 0 };
    const rhoRun = (eg, eff, atk) => run({ weapon: hekShot, attack: Object.assign({}, cone, atk || {}), engage: Object.assign({ dist: 10, recoil: true, pellets: 'even' }, eg), effects: eff || [] });
    const rec = (v) => ({ stat: 'recoil', value: v, k: 1 });
    add('Recoil: Hek with Primed Stabilizer -85%: rho = 1.5 x 0.15 = 0.225', 0.225, rhoRun({}, [rec(-0.85)]).engage.rho, 1e-12);
    add('Recoil: Stabilizer + Vile Precision (-150%): rho = 0', 0, rhoRun({}, [rec(-0.6), rec(-0.9)]).engage.rho, 1e-12);
    add('Recoil: a typed drift replaces the class default', 3 * 0.4, rhoRun({ drift: 3 }, [rec(-0.6)]).engage.rho, 1e-12);
    add('Recoil off (engine default and false): rho = 0', '0|0', [run({ weapon: hekShot, attack: cone, engage: { dist: 10 } }).engage.rho, run({ weapon: hekShot, attack: cone, engage: { dist: 10, recoil: false } }).engage.rho].join('|'));
    add('Recoil: melee and area attacks have none', '0|0', [run({ weapon: { name: 'Sword', slot: 'melee', class: 'Sword', isMelee: true }, attack: cone, engage: { dist: 10, recoil: true } }).engage.rho, rhoRun({ blastDist: 5 }, [], { shotType: 'AoE' }).engage.rho].join('|'));
    const hcR = hitChance('cone', 6, 0, 10, 0.5, 7, 1.5, 'even');
    add('Recoil cone: theta′ 6 + rho 1.5 at 10 m, r 0.5: c = 10 x tan(7.5 deg) = 1.3165', 1.3165, hcR.c, 1e-3);
    add('Recoil cone: p = (0.5 / 1.3165)^2 = 0.1442', 0.1442, hcR.p, 1e-4);
    add('Recoil: reticle on target q = 1 at 10 m (10 x tan 1.5 deg = 0.262 m <= r)', 1, hcR.q, 1e-12);
    add('Recoil: at 30 m q = (0.5 / (30 x tan 1.5 deg))^2 = 0.4050', 0.4050, hitChance('cone', 6, 0, 30, 0.5, 7, 1.5, 'even').q, 5e-4);
    add('Recoil: theta′ under 1 degree counts as 0 and the drift still acts', Math.pow(0.5 / (30 * Math.tan(1.5 * Math.PI / 180)), 2), hitChance('cone', 0.5, 0, 30, 0.5, 1, 1.5, 'even').p, 1e-9);
    const rEng = rhoRun({ drift: 1.5, spread: 'min' });
    add('Recoil in the engine: hits = min(n, 1) x q + (n - 1) x p with p = 0.1442', 1 + 6 * 0.1442, rEng.hitsExp, 1e-3);
    add('Recoil exposes rho and q in the engage object', '1.5|1', [rEng.engage.rho, rEng.engage.q].join('|'));
    add('Recoil off gives exactly the previous expected hits', run({ weapon: hekShot, attack: cone, engage: { dist: 10, spread: 'min', pellets: 'even' } }).hitsExp, rhoRun({ drift: 1.5, spread: 'min', recoil: false }).hitsExp, 1e-12);
    add('Recoil on with a drift of 0 changes nothing', run({ weapon: hekShot, attack: cone, engage: { dist: 10, pellets: 'even' } }).hitsExp, rhoRun({ drift: 0 }).hitsExp, 1e-12);
    add('Recoil: line pattern multiplies by q (drift 3, 30 m)', 1, (() => { const a = hitChance('line', 6, 0, 30, 0.5, 1, 3), b = hitChance('line', 6, 0, 30, 0.5, 1, 0); return a.p / (b.p * a.q); })(), 1e-9);
    add('Recoil: beams (pattern none): p = q', true, (() => { const h = hitChance('none', 0, 0, 30, 0.5, 1, 3); return h.q < 1 && h.p === h.q; })());
    add('Recoil: wave and AoE are unaffected', '1|1', [hitChance('wave', 5, 0, 30, 0.5, 1, 3).p, hitChance('aoe', 5, 0, 30, 0.5, 1, 3).p].join('|'));
    add('Recoil trace explains the drift', true, /Recoil drift rho = base 1\.5 deg \(wiki: high recoil/.test(rhoRun({}, [rec(-0.5)]).trace.join('\n')));
    add('Data: Stabilizer, Steady Hands, Counterbalance -60%; the Primed ones -85%; Vile Precision -90% (and still -36% fire rate)', '-0.6|-0.6|-0.6|-0.85|-0.85|-0.85|-0.9|-0.36', [modEff('Stabilizer', 'recoil'), modEff('Steady Hands', 'recoil'), modEff('Counterbalance', 'recoil'), modEff('Primed Stabilizer', 'recoil'), modEff('Primed Steady Hands', 'recoil'), modEff('Primed Counterbalance', 'recoil'), modEff('Vile Precision', 'recoil'), modEff('Vile Precision', 'fr')].join('|'));
    add('Data: recoil is a known stat with a label', true, knownStat('recoil') && statLabel('recoil') !== 'recoil');
    const perkRec = (id) => { const en = IDX.entry.get(id); return en ? (en.effects || []).filter((e) => e.stat === 'recoil').map((e) => e.value + (e.condition ? '@' + e.condition : '')).join() : 'missing'; };
    add('Data: Soma Kinetic Battle -50%, Braton Void\'s Guidance -60%, Phenmor Void\'s Guidance -50% while Aiming', '-0.5|-0.6|-0.5@While Aiming', [perkRec('incarnon-soma-evo3-kinetic-battle'), perkRec('incarnon-braton-evo3-voids-guidance'), perkRec('incarnon-phenmor-evo2-voids-guidance')].join('|'));
    add('Data: Primary Deadhead and Pax Soar carry -50% recoil', '-0.5|-0.5', [perkRec('arcane-primary-primary-deadhead'), perkRec('arcane-kitgun-pax-soar')].join('|'));
    /* riven Weapon Recoil: negative is the buff, positive the curse */
    add('Riven Weapon Recoil: -100 counts as a buff, +60 as a curse', '1|0|0|1', (() => { const a = rivenCounts([{ stat: 'recoil', val: -100 }], false), b = rivenCounts([{ stat: 'recoil', val: 60 }], false); return [a.buffs, a.curses, b.buffs, b.curses].join('|'); })());
    add('Riven Weapon Recoil: the effect keeps the sign (-100% recoil)', -1, rivenEffects([{ stat: 'recoil', val: -100 }], false)[0].value, 1e-12);
    add('Riven Weapon Recoil: no melee trait, guns only', true, rivenOptions(false).some((o) => o.id === 'recoil') && !rivenOptions(true).some((o) => o.id === 'recoil'));
    /* DoT ramp-up in the shot by shot kill */
    const dotEnemy = (h) => ({ health: h, shield: 0, armor: 0, faction: 'Anarchs', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 });
    const dotRun = (h) => tw({ weapon: { name: 'Test', slot: 'primary', magazine: 0, reload: 0 }, attack: { damage: { Heat: 1 }, sc: 1, fr: 10, ms: 1, trigger: 'Auto' }, enemy: dotEnemy(h), effects: [{ stat: 'statusDamage', value: 1000, k: 1 }] });
    const dotBase = dotRun(1e9), dotDd = dotBase.dotDps;
    const dotShort = dotRun(dotDd * 2);
    add('DoT ramp-up: a DoT-driven kill within one status duration is slower than the old steady-state rule (2 s)', true, dotShort.ttk > 2.5 && dotShort.ttk < 6);
    /* Toxin here: Heat stacks refresh each other, so a long Heat fight keeps growing instead of settling */
    const toxRun = (h) => tw({ weapon: { name: 'Test', slot: 'primary', magazine: 0, reload: 0 }, attack: { damage: { Toxin: 1 }, sc: 1, fr: 10, ms: 1, trigger: 'Auto' }, enemy: dotEnemy(h), effects: [{ stat: 'statusDamage', value: 1000, k: 1 }] });
    const toxBase = toxRun(1e9), toxDd = toxBase.dotDps;
    const dotLongH = (toxBase.sustDPS + toxDd) * 2000, dotLong = toxRun(dotLongH);
    add('DoT ramp-up: a long fight approaches steady state (within 1% of health / (direct + DoT DPS))', true, Math.abs(dotLong.ttk / (dotLongH / (toxBase.sustDPS + toxDd)) - 1) < 0.01);
    const heatLongH = (dotBase.sustDPS + dotDd) * 2000;
    add('Heat: every proc refreshes all Heat stacks, so a long fight kills far sooner than the steady-state rate says', true, dotRun(heatLongH).ttk < 0.5 * heatLongH / (dotBase.sustDPS + dotDd));
    /* status caps (wiki): Impact and Puncture 5, Gas damage instances 10 */
    add('Status caps: Impact 5, Puncture 5, Gas 10, Viral 10; Slash, Heat, Toxin and Electricity uncapped', '5|5|10|10|0|0|0|0', [STATUS_MAX.Impact, STATUS_MAX.Puncture, STATUS_MAX.Gas, STATUS_MAX.Viral, STATUS_MAX.Slash || 0, STATUS_MAX.Heat || 0, STATUS_MAX.Toxin || 0, STATUS_MAX.Electricity || 0].join('|'));
    const gasRun = (fr, h) => tw({ weapon: { name: 'Test', slot: 'primary', magazine: 0, reload: 0 }, attack: { damage: { Gas: 1 }, sc: 1, fr, ms: 1, trigger: 'Auto' }, enemy: dotEnemy(h || 1e12), effects: [{ stat: 'statusDamage', value: 1000, k: 1 }] });
    const gas1 = gasRun(1), gas10 = gasRun(10), gasS = (r) => r.status.find((s) => s.type === 'Gas');
    add('Gas: 1 proc per second keeps 6 instances alive, under the cap: DoT DPS = damage per proc x procs per second', gasS(gas1).dotPerProc * gasS(gas1).perSec, gas1.dotDps, 1e-9);
    add('Gas: 10 procs per second would keep 60 alive; only 10 tick, so DoT DPS = 10 / 60 of the uncapped rate', gasS(gas10).dotPerProc * gasS(gas10).perSec * 10 / 60, gas10.dotDps, 1e-9);
    add('Gas: the stacks shown stop at 10', 10, gasS(gas10).stacks, 1e-9);
    const heatS = (r) => r.status.find((s) => s.type === 'Heat'), heatH10 = dotRun(1e12), heatH1 = tw({ weapon: { name: 'Test', slot: 'primary', magazine: 0, reload: 0 }, attack: { damage: { Heat: 1 }, sc: 1, fr: 1, ms: 1, trigger: 'Auto' }, enemy: dotEnemy(1e12), effects: [{ stat: 'statusDamage', value: 1000, k: 1 }] });
    add('Heat is not capped: 10 procs per second are 10 x the procs of 1, and the DoT DPS is damage per proc x procs per second (no cap factor)', '10|true', (heatS(heatH10).perSec / heatS(heatH1).perSec) + '|' + (Math.abs(heatH10.dotDps - heatS(heatH10).dotPerProc * heatS(heatH10).perSec) < 1e-6 * heatH10.dotDps));
    add('Heat: the consolidated "+1" is shared, so with seed 1 and status damage x1001 (seed 1001; the mod does not multiply the +1) the DoT DPS of 10 procs per second is 10 x (1001 + 1/60) / (1001 + 1/6) of that of 1 proc per second', 10 * (1001 + 1 / 60) / (1001 + 1 / 6), heatH10.dotDps / heatH1.dotDps, 1e-9);
    const gasLongH = (gasRun(10).sustDPS + gas10.dotDps) * 2000, gasLong = gasRun(10, gasLongH);
    add('Gas in the kill: a long fight approaches the capped steady state (within 1%)', true, Math.abs(gasLong.ttk / (gasLongH / (gas10.sustDPS + gas10.dotDps)) - 1) < 0.01);
    /* debuff build-up in the kill simulation (Auto mode: model.enemy.auto = true; the stacks given are the steady state the page feeds back) */
    const rEn = (extra) => Object.assign({ health: 1e9, shield: 0, armor: 0, faction: 'Anarchs', column: 'Tenno', level: 1, baseLevel: 1, stacks: {}, procResists: [], head: 3 }, extra);
    const rAtk = (o) => Object.assign({ damage: { Viral: 50, Impact: 50 }, sc: 0.3, fr: 10, ms: 1, trigger: 'Auto' }, o);
    const rW = { name: 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 0, reload: 0 };
    const rCalc = (o, opt) => calculate(testModel(Object.assign({ weapon: rW }, o)), opt);
    const rSteady = rCalc({ attack: rAtk(), enemy: rEn({ stacks: { viral: 9 } }) });
    const rNone = rCalc({ attack: rAtk(), enemy: rEn({ stacks: {} }) });
    const rRamp = rCalc({ attack: rAtk(), enemy: rEn({ auto: true, health: 2e5, stacks: { viral: 9 } }) }, { sampleAt: [0, 7] });
    add('Build-up: shot 1 does health damage without any Viral bonus', rNone.perShotHp, rRamp.ramp.samples[0].hp, 1e-9);
    add('Build-up: after 6 s the per-shot health damage is within 1% of the steady-state value', true, Math.abs(rRamp.ramp.samples[1].hp / rSteady.perShotHp - 1) < 0.01);
    add('Build-up: the steady state of the ramp is the steady-state per-shot damage', rSteady.perShotHp, rRamp.ramp.steady.hp, 1e-6);
    add('Build-up: damage per shot and DPS stay steady-state (Auto and Manual give the same)', rSteady.perShotHp + '|' + rSteady.burstDPS, rCalc({ attack: rAtk(), enemy: rEn({ auto: true, stacks: { viral: 9 } }) }).perShotHp + '|' + rCalc({ attack: rAtk(), enemy: rEn({ auto: true, stacks: { viral: 9 } }) }).burstDPS);
    add('Build-up: the trace says which numbers are steady-state and that the kill builds debuffs up shot by shot', true, /steady-state/.test(rRamp.trace.join('\n')) && /Debuff build-up/.test(rRamp.trace.join('\n')));
    const rMan = rCalc({ attack: rAtk(), enemy: rEn({ health: 400, stacks: { viral: 10 } }) });
    add('Build-up: Manual with 10 Viral stacks typed has x4.25 from shot 1 (a 100-damage hit kills 400 health in 1 shot)', '1|null', rMan.shotsToKill + '|' + rMan.ramp);
    add('Build-up: a fraction of a stack is a fraction of the bonus (0.5 Viral = half of x2; 2.5 Corrosive = halfway 2 and 3 stacks)', '0.50|0.35', lerpStacks(viralBonus, 0.5).toFixed(2) + '|' + lerpStacks((k) => corrosiveStrip(k, 0), 2.5).toFixed(2));
    const heatSam = (sd, fr, times) => rCalc({ attack: { damage: { Impact: 100 }, sc: 0, fr, ms: 1, trigger: 'Auto' }, enemy: rEn({ auto: true, armor: 2700, health: 1e4 }), effects: [{ stat: 'forcedProc:Heat', value: 1, k: 1 }].concat(sd ? [{ stat: 'statusDuration', value: sd, k: 1 }] : []) }, { sampleAt: times }).ramp.samples.map((x) => (x.heatStrip * 100).toFixed(1)).join('|');
    add('Heat armor strip ramp: forced Heat every shot, armor 2700: 0, 0.5, 1, 1.5, 2 s after the first proc = 0 / 15.9 / 29.3 / 40.5 / 50%', '0.0|15.9|29.3|40.5|50.0', heatSam(0, 2, [0, 0.5, 1, 1.5, 2]));
    add('Heat armor strip ramp with +100% status duration: the same steps one second apart, 50% at 4 s', '0.0|15.9|29.3|40.5|50.0', heatSam(1, 1, [0, 1, 2, 3, 4]));
    add('Heat ramp function: 0 before the first proc, 50% for ever after 2 s', '0|50.0', [heatRampStrip(-1, 0), (heatRampStrip(9, 0) * 100).toFixed(1)].join('|'));
    const rPunc = rCalc({ attack: rAtk({ damage: { Impact: 100 }, cc: 0.2, cd: 2, sc: 1, fr: 5 }), enemy: rEn({ auto: true, health: 1e5 }), effects: [{ stat: 'enemyMinStacks:Puncture', value: 5, k: 1 }] });
    add('Build-up: enemyMinStacks Puncture 5 is on the enemy from shot 1 (crit chance 20% + 25%)', 0.45, rPunc.ramp.samples[0].cc, 1e-9);
    const rKill = (auto, opt) => rCalc({ attack: rAtk(), enemy: rEn({ auto, health: 3000, stacks: { viral: 9 } }) }, opt).ttk;
    add('Build-up: the kill with the ramp is never shorter than the steady-state kill', true, rKill(true) >= rKill(true, { noRamp: true }) - 1e-9 && rKill(true) > rKill(true, { noRamp: true }));
    const rPlain = (opt) => rCalc({ attack: { damage: { Impact: 100 }, sc: 0, fr: 10, ms: 1, trigger: 'Auto' }, enemy: rEn({ auto: true, health: 3000 }) }, opt).ttk;
    add('Build-up: a build that applies no statuses kills in the same time with or without the ramp', rPlain({ noRamp: true }), rPlain(), 1e-12);
    const perfT0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    const rPerf = rCalc({ weapon: { name: 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 30, reload: 2 }, attack: rAtk(), enemy: rEn({ auto: true, health: 3.5e5, stacks: { viral: 9 } }) });
    const perfMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - perfT0;
    add('Build-up performance: a kill of about 1,000 shots takes under 200 ms', true, rPerf.shotsToKill > 500 && perfMs < 200);
    /* Angstrum: the first rocket is accurate, extra rockets sit on the ring */
    const geoR = (ms, eg) => run({ weapon: { name: 'Angstrum', slot: 'secondary', class: 'Pistol', magazine: 0, reload: 0 }, attack: { damage: { Impact: 100 }, shotType: 'Projectile', minSpread: 5, maxSpread: 15, ms: 1 }, engage: Object.assign({ dist: 20, size: 0.5 }, eg), effects: [{ stat: 'ms', value: ms - 1, k: 1 }] });
    add('Angstrum with modded multishot 2.2 and the ring off the target: hits = 1 (the accurate rocket), not 0', 1, geoR(2.2).hitsExp, 1e-9);
    add('Angstrum with recoil: hits = 1 x q', geoR(2.2, { recoil: true, drift: 3 }).engage.q, geoR(2.2, { recoil: true, drift: 3 }).hitsExp, 1e-9);
    add('Angstrum with recoil: q is below 1 for a drift of 3 degrees at 20 m', true, geoR(2.2, { recoil: true, drift: 3 }).engage.q < 1);
    add('Angstrum: when the ring is on the target the extra rockets hit too (hits = n)', 2.2, geoR(2.2, { dist: 1 }).hitsExp, 1e-9);
    const dR = defaultState();
    add('Recoil settings: on by default, drift empty, both in FIELDS', 'true|true|true', [dR.eng.recoil, dR.eng.drift === null, !!(FIELDS['eng.recoil'] && FIELDS['eng.drift'])].join('|'));
    /* Range and accuracy rows of the Weapon view, Beam Range, Incarnon Projectile Speed / Accuracy perks */
    {
      const gun = (o) => Object.assign({ name: 'Test', slot: 'primary', class: 'Rifle', isMelee: false, isBow: false, magazine: 0, reload: 0 }, o || {});
      const stats = (o, eff, eg) => { const m = testModel(Object.assign({ weapon: gun(), engage: eg || {}, effects: eff || [] }, o)); const res = calculate(m); return { res, rows: insightStats(res, m).rows }; };
      const rowOf = (s, key) => s.rows.find((r) => r.key === key);
      const kw = IDX.weapon.get('primary|Kohm');
      const kohmModel = (eff, eg) => stats({ weapon: gun({ name: 'Kohm', class: 'Shotgun', accuracy: kw ? kw.accuracy : 0, tags: kw ? kw.tags || [] : [] }), attack: kw ? attackModels(kw)[0] : {} }, eff, eg);
      const k0 = kohmModel([], { recoil: true });
      add('Kohm Single Pellet: shot type Hitscan, accuracy 8, range 300 m, punch through 1.5 m', 'Hitscan|8|300 m|1.5 m', ['shotType', 'accuracy', 'range', 'punchThrough'].map((k) => { const r = rowOf(k0, k); return k === 'shotType' || k === 'range' || k === 'punchThrough' ? r.nowText : r.baseText; }).join('|'));
      add('Kohm Single Pellet: spread 5° to 20° (with its pattern named), falloff 15 to 25 m with min 53%', '5°–20° (tight first 4 shots)|15–25 m, min 53%', [rowOf(k0, 'spread').baseText, rowOf(k0, 'falloff').baseText].join('|'));
      add('Kohm Single Pellet: recoil 1.5° (class default: the wiki names no tier for Kohm)', 'Class default, 1.5°|Class default, 1.5°', [rowOf(k0, 'recoil').baseText, rowOf(k0, 'recoil').nowText].join('|'));
      add('Recoil setting off: the recoil row shows the base and "(off)"', 'Class default, 1.5°|Class default, 1.5° (off)', (() => { const r = rowOf(kohmModel([], { recoil: false }), 'recoil'); return r.baseText + '|' + r.nowText; })());
      add('Hek (wiki tier High): the recoil row says High, 1.5°', 'High, 1.5°', rowOf(stats({ weapon: gun({ name: 'Hek', class: 'Shotgun' }), attack: { shotType: 'Hit-Scan', damage: { Impact: 100 } } }, [], { recoil: true }), 'recoil').baseText);
      add('Hek, no recoil mods: the recoil row now text shows High and 1.5°; Primed Stabilizer -85%: base High, now 0.23°', 'High, 1.5°|High, 1.5°|High, 1.5°|0.23°', (() => { const hk = (eff) => rowOf(stats({ weapon: gun({ name: 'Hek', class: 'Shotgun' }), attack: { shotType: 'Hit-Scan', damage: { Impact: 100 } } }, eff, { recoil: true }), 'recoil'); const a = hk([]), b = hk([{ stat: 'recoil', value: -0.85, k: 1 }]); return [a.baseText, a.nowText, b.baseText, b.nowText].join('|'); })());
      add('Recoil -60%: High 1.5° becomes 0.6°', '0.6°', rowOf(kohmModel([{ stat: 'recoil', value: -0.6, k: 1 }], { recoil: true }), 'recoil').nowText);
      add('Accuracy +100%: the accuracy row says Perfect and counts as better', 'Perfect|better', (() => { const r = rowOf(kohmModel([{ stat: 'accuracy', value: 1, k: 1 }]), 'accuracy'); return r.nowText + '|' + r.trend; })());
      add('Accuracy -55%: the spread widens x1.55 (5° to 20° becomes 7.75° to 31°) and the row is worse', '7.75°–31° (tight first 4 shots)|worse', (() => { const r = rowOf(kohmModel([{ stat: 'accuracy', value: -0.55, k: 1 }]), 'spread'); return r.nowText + '|' + r.trend; })());
      add('Accuracy -55%: accuracy 8 becomes 100 / (12.5 x 1.55) = 5.2', '5.2', rowOf(kohmModel([{ stat: 'accuracy', value: -0.55, k: 1 }]), 'accuracy').nowText);
      /* projectile with falloff */
      const proj = { shotType: 'Projectile', shotSpeed: 90, range: 0, falloff: { startRange: 10, endRange: 20, reduction: 0.5 }, damage: { Impact: 100 } };
      const p1 = stats({ attack: proj }, [{ stat: 'projSpeed', value: 0.5, k: 1 }]);
      add('Projectile with +50% projectile speed: falloff 10 to 20 m becomes 15 to 30 m, speed 90 becomes 135 m/s', '10–20 m, min 50%|15–30 m, min 50%|90 m/s|135 m/s', [rowOf(p1, 'falloff').baseText, rowOf(p1, 'falloff').nowText, rowOf(p1, 'projSpeed').baseText, rowOf(p1, 'projSpeed').nowText].join('|'));
      add('Projectile with unlimited range: no range row', undefined, rowOf(p1, 'range'));
      add('Projectile with no falloff but a speed: the falloff row says None', 'None', rowOf(stats({ attack: { shotType: 'Projectile', shotSpeed: 90, damage: { Impact: 100 } } }), 'falloff').nowText);
      /* area attack */
      const blast = { shotType: 'AoE', falloff: { startRange: 0, endRange: 3, reduction: 0.1 }, damage: { Blast: 100 } };
      const b1 = stats({ attack: blast }, [{ stat: 'blastRadius', value: 0.24, k: 1 }]);
      add('AoE: blast falloff row shows the radius and the edge damage; +24% blast radius stretches the radius', 'radius 3 m, edge 90%|radius 3.72 m, edge 90%', [rowOf(b1, 'blastFalloff').baseText, rowOf(b1, 'blastFalloff').nowText].join('|'));
      add('AoE without falloff data: no blast row, no falloff row', '|', [rowOf(stats({ attack: { shotType: 'AoE', damage: { Blast: 100 } } }), 'blastFalloff'), rowOf(stats({ attack: { shotType: 'AoE', damage: { Blast: 100 } } }), 'falloff')].join('|'));
      add('AoE: shot type Area (AoE)', 'Area (AoE)', rowOf(b1, 'shotType').nowText);
      /* beam range */
      const beamW = gun({ name: 'Test Beam', tags: ['BEAM'] });
      const beamA = { shotType: 'Hit-Scan', range: 20, falloff: { startRange: 5, endRange: 15, reduction: 0.5 }, damage: { Heat: 100 } };
      const bm = (eff) => stats({ weapon: beamW, attack: beamA }, eff);
      const bm0 = bm([]), bm1 = bm([{ stat: 'beamRange', value: 12, k: 1 }]), bm2 = bm([{ stat: 'beamRangePct', value: 0.3, k: 1 }, { stat: 'beamRange', value: 8, k: 1 }]);
      add('Beam: shot type Beam, range 20 m', 'Beam|20 m', rowOf(bm0, 'shotType').nowText + '|' + rowOf(bm0, 'range').nowText);
      add('Beam: +12 m Beam Range gives 32 m (engine range and row)', '32|32 m|20 m', [bm1.res.engage.rangeM, rowOf(bm1, 'range').nowText, rowOf(bm1, 'range').baseText].join('|'));
      add('Beam: the falloff is not stretched by Beam Range', '5–15 m, min 50%', rowOf(bm1, 'falloff').nowText);
      add('Beam: +30% and +8 m Beam Range: 20 x 1.3 + 8 = 34 m', 34, bm2.res.engage.rangeM, 1e-9);
      add('Beam Range does nothing for a weapon that is not a beam', 20, stats({ attack: beamA }, [{ stat: 'beamRange', value: 12, k: 1 }]).res.engage.rangeM, 1e-9);
      add('Beam: a target beyond the lengthened range is still hit (18 m after +12 m; none out of the old 20 m range at 25 m)', '1|0', [stats({ weapon: beamW, attack: beamA, engage: { dist: 25 } }, [{ stat: 'beamRange', value: 12, k: 1 }]).res.engage.inRange ? 1 : 0, stats({ weapon: beamW, attack: beamA, engage: { dist: 25 } }, []).res.engage.inRange ? 1 : 0].join('|'));
      add('Beam Range trace names the assumed order', true, /percent first/.test(bm1.res.trace.join('\n')));
      /* melee */
      const mm = testModel({ weapon: { name: 'Sword', slot: 'melee', class: 'Sword', isMelee: true } });
      add('Melee weapons have no range rows', 0, insightStats(calculate(mm), mm).rows.filter((r) => r.group === 'range').length);
      /* data */
      const modFx = (name, stat) => modEff(name, stat).join();
      add('Data: Ruinous Extension +8 m, Sinister Reach +12 m, Sequence Burn +20 m Beam Range', '8|12|20', [modFx('Ruinous Extension', 'beamRange'), modFx('Sinister Reach', 'beamRange'), modFx('Sequence Burn', 'beamRange')].join('|'));
      add('Data: Galvanized Acceleration +30% Beam Range, plus +30% On Kill (2 stacks)', '0.3,0.3', modFx('Galvanized Acceleration', 'beamRangePct'));
      add('Data: Beam Range stats are known and labelled', true, knownStat('beamRange') && knownStat('beamRangePct') && statLabel('beamRange') !== 'beamRange' && statLabel('beamRangePct') !== 'beamRangePct');
      const perkFx = (id, stat) => { const en = IDX.entry.get(id); return en ? (en.effects || []).filter((e) => e.stat === stat).map((e) => e.value + (e.condition ? '@' + e.condition : '') + (e.mode ? '#' + e.mode : '')).join() : 'missing'; };
      add('Data: Torid Swift Deliverance +50% projectile speed, Phenmor +80%, Stug +50% (normal attack only)', '0.5|0.8|0.5#normal', [perkFx('incarnon-torid-evo3-swift-deliverance', 'projSpeed'), perkFx('incarnon-phenmor-evo2-swift-deliverance', 'projSpeed'), perkFx('incarnon-stug-evo3-swift-deliverance', 'projSpeed')].join('|'));
      add('Data: Felarx Frictionless Flight +50% projectile speed and Attuned Accuracy +40% accuracy, both while aiming', '0.5@While Aiming|0.4@While Aiming', [perkFx('incarnon-felarx-evo2-frictionless-flight', 'projSpeed'), perkFx('incarnon-felarx-evo2-attuned-accuracy', 'accuracy')].join('|'));
      add('Data: Braton Void\'s Guidance +60% accuracy next to -60% recoil, Cestra Slayer\'s Nerve +6% accuracy per stack', '0.6|-0.6|0.06@On Hit (6s)', [perkFx('incarnon-braton-evo3-voids-guidance', 'accuracy'), perkFx('incarnon-braton-evo3-voids-guidance', 'recoil'), perkFx('incarnon-cestra-evo3-slayers-nerve', 'accuracy')].join('|'));
      add('Aiming applies the Felarx Attuned Accuracy perk (+40% accuracy)', 0.4, (() => { const en = IDX.entry.get('incarnon-felarx-evo2-attuned-accuracy'); return en ? expandEntry(en, { on: true, c: {} }, testCtx({ aim: true, weaponName: 'Felarx' })).filter((e) => e.stat === 'accuracy').reduce((a, e) => a + e.value * e.k, 0) : -1; })(), 1e-9);
      add('Without aiming the Felarx Attuned Accuracy perk does nothing', 0, (() => { const en = IDX.entry.get('incarnon-felarx-evo2-attuned-accuracy'); return en ? expandEntry(en, { on: true, c: {} }, testCtx({ aim: false, weaponName: 'Felarx' })).filter((e) => e.stat === 'accuracy').length : -1; })());
      add('Data: no Incarnon perk line "+X% Projectile Speed / Accuracy" is left without an effect', '', DATA.incarnon.filter((en) => !/evo1-incarnon-form$/.test(en.id) && /\+\d+% (Projectile Speed|Accuracy)|Increase Accuracy by/.test((en.notModelled || []).join(' ')) && !(en.effects || []).some((e) => e.stat === 'projSpeed' || e.stat === 'accuracy')).map((en) => en.id).join(', '));
    }
    add('Riven columns: a shotgun is a Shotgun, a bow a Rifle, a shotgun sidearm a Pistol, an archgun an Archgun, melee Melee', 'Shotgun|Rifle|Pistol|Archgun|Melee', [rivenColumn({ slot: 'primary', class: 'Shotgun' }), rivenColumn({ slot: 'primary', class: 'Bow' }), rivenColumn({ slot: 'secondary', class: 'Shotgun Sidearm' }), rivenColumn({ slot: 'archgun', class: 'Archgun' }), rivenColumn({ slot: 'melee', class: 'Nikana' })].join('|'));
  }
  /* ---- augments inside an ability, Invigorations, old ids (abilities v3) ---- */
  {
    const augE = (o) => testEntry(Object.assign({ augments: [{ key: 'x', name: 'Shock Trooper', weaponEffect: true }] }, o));
    const aOn = { on: true, aug: { x: true } }, aOff = { on: true, aug: {} };
    const vals = (en, st, strength) => expandEntry(en, st, testCtx({ strength })).map((x) => x.value).join(',');
    /* 1: an augment effect next to a base effect */
    const f1 = augE({ scaling: 'strength', effects: [{ stat: 'faction', value: 0.5 }, { stat: 'faction', value: 0.2, aug: 'x', scaling: 'none' }] });
    add('Augment off: only the base faction 0.5', '0.5', vals(f1, aOff, 1));
    add('Augment on: base 0.5 and augment 0.2', '0.5,0.2', vals(f1, aOn, 1));
    add('Augment on at 200% strength: base 1, the augment (scaling none) stays 0.2', '1,0.2', vals(f1, aOn, 2));
    add('Augment text starts with the augment name and a colon', true, summarize(f1, 'Braton Prime', aOn).split('; ')[1].indexOf('Shock Trooper: ') === 0);
    add('A new state has an empty augment list, and "aug.x" stores a boolean', '{}|true', JSON.stringify(newSt({}).aug) + '|' + (() => { const o = { aug: {} }; setIn(o, 'aug.x', stValue('aug.x', 1)); return o.aug.x; })());
    /* 2: augOff */
    const f2 = augE({ effects: [{ stat: 'base', value: 0.3, augOff: 'x' }] });
    add('augOff: the effect is there while the augment is off, gone while it is on', '1,0', expandEntry(f2, aOff, testCtx()).length + ',' + expandEntry(f2, aOn, testCtx()).length);
    /* 3: the entry's stacks belong to the base effects; the augment has its own condition */
    const f3 = augE({ scaling: 'stacks', maxStacks: 6, stackLabel: 'shields', effects: [{ stat: 'elementAdd:Electricity', value: 0.5 }, { stat: 'base', value: 0.4, aug: 'x', condition: 'Augment condition', scaling: 'none' }] });
    const an3 = analyze(f3);
    const r3 = (aug, cond) => {
      const r = expandEntry(f3, { on: true, aug: aug ? { x: true } : {}, c: cond ? { 'Augment condition': true } : {}, s: { [an3.stacks[0].key]: 3 } }, testCtx());
      return sumStat(r, 'elementAdd:Electricity') + '|' + sumStat(r, 'base');
    };
    add('Stacks 3, augment off: base 1.5, no augment effect', '1.5|null', r3(false, true));
    add('Stacks 3, augment on, its condition on: base stays 1.5, augment effect 0.4', '1.5|0.4', r3(true, true));
    add('Stacks 3, augment on, its condition off: augment effect absent', '1.5|null', r3(true, false));
    add('Augment effects do not change the base stack: exactly one stack item, a base one', '1|null', an3.stacks.length + '|' + an3.stacks[0].aug);
    add('The augment condition is recorded with its augment key', 'x', an3.conds.map((c) => c.aug).join());
    /* 4: a choice that belongs to an augment, and the chips text */
    const f4 = augE({ choices: [{ key: 'version', label: 'Version', options: ['Warframe', 'Helminth'], default: 'Warframe' }, { key: 'element', label: 'Element', options: ['Heat', 'Cold'], default: 'Heat', aug: 'x' }], effects: [{ stat: 'base', value: 1 }] });
    add('Choice text: the choice of an augment is left out while it is off, "+ augment" absent', ' (Warframe)', choiceText(f4, aOff));
    add('Choice text: with the augment on, its choice and "+ <augment>" show', ' (Warframe, Heat, + Shock Trooper)', choiceText(f4, aOn));
    add('Choice text: an entry without choices still shows an augment that is on', ' (+ Shock Trooper)', choiceText(f1, aOn));
    add('Choice text: nothing for an entry with no choices and no augment on', '', choiceText(f1, aOff));
    /* 5: aug and when on one effect: both must match */
    const f5 = augE({ choices: [{ key: 'm', label: 'M', options: ['a', 'b'], default: 'a' }], effects: [{ stat: 'base', value: 1, aug: 'x', when: { m: 'b' } }] });
    const w5 = (aug, m) => whenOk(f5.effects[0], f5, { aug: aug ? { x: true } : {}, ch: { m } });
    add('whenOk with aug and when: only augment on AND option matching applies', 'true,false,false,false', [w5(true, 'b'), w5(true, 'a'), w5(false, 'b'), w5(false, 'a')].join());
    add('activeAugments lists the augments that are on', 'Shock Trooper|', activeAugments(f1, aOn).map((a) => a.name).join() + '|' + activeAugments(f1, aOff).map((a) => a.name).join());
    /* 6: old ids */
    const fake = { id: 'fake-new-id', name: 'Fake', source: 'ability', group: 'Fake', appliesTo: ['all'], effects: [], formerIds: ['old-id'], augments: [{ key: 'k', name: 'Zzyzx Charge', weaponEffect: false }] };
    IDX.entry.set(fake.id, fake); IDX.former.set('old-id', fake.id); ALL_ENTRIES.push(fake);
    try {
      add('Favorites: an old id gives the new id, once', 'fake-new-id', parseFavorites(JSON.stringify(['old-id', 'fake-new-id', 'old-id'])).join(','));
      add('An old id resolves to the entry that replaced it; a live or unknown id stays', 'fake-new-id|fake-new-id|nothing', [resolveId('old-id'), resolveId('fake-new-id'), resolveId('nothing')].join('|'));
      if (typeof S !== 'undefined' && S) add('Search: an augment name finds its ability', true, searchEntries('zzyzx charge').indexOf(fake) >= 0);
    } finally { IDX.entry.delete(fake.id); IDX.former.delete('old-id'); ALL_ENTRIES.pop(); }
    /* 7: the loaded data (skipped while it has no v3 fields) */
    const hasV3 = DATA.buffs.some((en) => en.augments || (en.choices || []).some((c) => c.aug) || (en.effects || []).some((e) => e && (e.aug || e.augOff)));
    const v3Check = (name, bad) => add(hasV3 ? name : name + ' (skipped: the data has no v3 fields yet)', '', hasV3 ? bad.slice(0, 5).join('; ') : '');
    const badRef = [], dupKey = [], badInv = [], former = new Map(), badFormer = [];
    for (const en of DATA.buffs) {
      const keys = (en.augments || []).map((a) => a.key);
      if (new Set(keys).size !== keys.length) dupKey.push(en.id);
      for (const e of en.effects || []) for (const k of [e && e.aug, e && e.augOff]) if (k != null && keys.indexOf(k) < 0) badRef.push(en.id + ': ' + k);
      for (const c of en.choices || []) if (c.aug != null && keys.indexOf(c.aug) < 0) badRef.push(en.id + ': choice ' + c.aug);
      if (en.source === 'invigoration' && !(en.choices && en.choices.length)) badInv.push(en.id);
      for (const old of en.formerIds || []) { if (former.has(old) || IDX.entry.has(old)) badFormer.push(old); former.set(old, en.id); }
    }
    v3Check('Data: every aug, augOff and choice aug names an augment key of its entry', badRef);
    v3Check('Data: augment keys are unique within an entry', dupKey);
    v3Check('Data: no entry has the source "augment"', DATA.buffs.filter((en) => en.source === 'augment').map((en) => en.id));
    v3Check('Data: every Invigoration entry has choices', badInv);
    v3Check('Data: an old id is in the formerIds of one entry and is not a live id', badFormer);
    add('Data: every id of the common buffs exists, directly or through formerIds', '', COMMON.filter((c) => !IDX.entry.has(resolveId(c[1]))).map((c) => c[1]).join(', '));
    /* 8: an Invigoration shaped like the research entry */
    const inv = testEntry({
      source: 'invigoration', group: 'Helminth',
      choices: [{ key: 'offense', label: 'Offense', options: ['Primary Damage +250%', 'Melee Damage +250%'], default: 'Primary Damage +250%' }],
      effects: [{ stat: 'base', value: 2.5, when: { offense: 'Primary Damage +250%' }, appliesTo: ['primary'] }]
    });
    const invSt = { on: true, ch: { offense: 'Primary Damage +250%' } };
    add('Invigoration: Primary Damage +250% applies to a primary weapon', 2.5, sumStat(expandEntry(inv, invSt, testCtx()), 'base'), 1e-9);
    add('Invigoration: it does not apply to a melee weapon', 0, expandEntry(inv, invSt, testCtx({ tokens: new Set(['melee']), isMelee: true })).length);
  }

  /* ---- melee stances and combos ---- */
  {
    const swordW = { name: 'Test', slot: 'melee', class: 'Sword', isMelee: true };
    const stRun = (o, combo, extra) => calculate(testModel(Object.assign({ weapon: swordW, attack: { name: 'Normal Attack', kind: 'normal', damage: { Impact: 100 }, fr: 1 }, stance: { stance: 'Test', key: 'Neutral', combo } }, o || {}, extra || {})));
    const h = (dmg, o) => Object.assign({ dmg, count: 1, procs: [] }, o || {});
    const cb1 = { name: 'Test combo', key: 'Neutral', duration: 2, hits: [h(1), h(2)] };
    const plain = calculate(testModel({ weapon: swordW, attack: { name: 'Normal Attack', kind: 'normal', damage: { Impact: 100 }, fr: 1 } }));
    const s1 = stRun(null, cb1);
    add('Stance: hits 1.0 and 2.0 in 2 s at speed 1 = 1 hit per second', 1, s1.effFR, 1e-9);
    add('Stance: average hit multiplier (1 + 2) / 2 = 1.5', 1.5, s1.stance.avgMult, 1e-9);
    add('Stance: damage per second = 1.5 x the hit at 100%', 1.5 * plain.perShotHp, s1.burstDPS, 1e-9);
    add('Stance: damage per hit stays the hit at 100%', plain.perShotHp, s1.perShotHp, 1e-9);
    add('Stance: +100% attack speed = 2 hits per second', 2, stRun({ effects: [{ stat: 'attackSpeed', value: 1, k: 1 }] }, cb1).effFR, 1e-9);
    const cb3 = { name: 'Slash combo', key: 'Neutral', duration: 2, hits: [h(1), h(2, { typeMult: { Slash: 2 } })] };
    const s3 = stRun({ attack: { name: 'Normal Attack', kind: 'normal', damage: { Slash: 100 }, fr: 1 } }, cb3);
    const p3 = calculate(testModel({ weapon: swordW, attack: { name: 'Normal Attack', kind: 'normal', damage: { Slash: 100 }, fr: 1 } }));
    add('Stance: typeMult Slash 2 on the 2.0 hit, Slash-only weapon: factor (1 + 2 x 2) / 3', 5 / 3, s3.stance.typeF.Slash, 1e-9);
    add('Stance: that factor multiplies the Slash damage of the combo (DPS = avg hit 1.5 x 5/3 x hit)', 1.5 * 5 / 3 * p3.perShotHp, s3.burstDPS, 1e-9);
    const cb4 = { name: 'Bleed combo', key: 'Neutral', duration: 2, hits: [h(1, { procs: ['Bleed'] }), h(2, { procs: ['Knockdown'] })] };
    const s4 = stRun(null, cb4);
    add('Stance: a forced Bleed on one of two hits = 1 / hitCount forced Slash procs per hit', 0.5, (s4.forcedRows.find((x) => x.name === 'Slash') || { count: 0 }).count, 1e-9);
    add('Stance: a Knockdown proc is not a damage status (listed, not modelled)', 'Knockdown', s4.stance.ignoredProcs.join(','));
    const nm = (r) => [r.perShotHp, r.burstDPS, r.sustDPS, r.effFR, r.dotDps, r.ttk, r.shotsToKill].join('|');
    const noneRun = calculate(testModel({ weapon: swordW, attack: { name: 'Normal Attack', kind: 'normal', damage: { Impact: 100 }, fr: 1 }, stance: { none: true } }));
    add('Stance: None gives exactly the numbers without a stance', nm(plain), nm(noneRun));
    add('Stance: a combo without a length gives exactly the numbers without a stance', nm(plain), nm(stRun(null, { name: 'x', key: 'Heavy', duration: null, hits: [h(3)] })));
    add('Stance: the result says there is no combo length in the wiki data', true, /no combo length in the wiki data/i.test(stRun(null, { name: 'x', key: 'Heavy', duration: null, hits: [h(3)] }).stance.note));
    add('Stance: a heavy attack keeps the plain model', nm(calculate(testModel({ weapon: swordW, attack: { name: 'Heavy Attack', kind: 'heavy', damage: { Impact: 100 }, fr: 1 } }))), nm(stRun({ attack: { name: 'Heavy Attack', kind: 'heavy', damage: { Impact: 100 }, fr: 1 } }, cb1)));
    if (DATA.stances && DATA.stances.length && IDX.weapon.size) {
      const classes = new Set(DATA.weapons.filter((w) => w.slot === 'melee').map((w) => w.class));
      const exalted = new Set(['Valkyr Talons', 'Iron Staff', 'Desert Wind', 'Shadow Claws']);
      const badType = DATA.stances.filter((s) => !(classes.has(s.weaponType) || exalted.has(s.weaponType))).map((s) => s.name + ' (' + s.weaponType + ')');
      add('Stances data: every weaponType is a melee class of weapons.json or one of the four Exalted names', '', badType.join(', '));
      const exMissing = [...exalted].filter((n) => !DATA.weapons.some((w) => w.class === 'Exalted Weapon' && stanceTypeOf(w) === n));
      add('Stances data: each of the four Exalted stance types maps from a weapon of weapons.json', '', exMissing.join(', '));
      const skana = IDX.weapon.get('melee|Skana');
      if (skana) {
        const ds = defaultStanceFor(skana, DATA.stances), best = ds ? bestCombo(stanceCombosFor(skana, ds, DATA.stances)) : null;
        add('Stances data: the default stance of Skana (Sword) has a combo with a duration', true, !!(ds && best && best.duration > 0));
        add('Stances data: the default stance of Skana is a stance mod, not the stanceless entry', false, !!(ds && ds.stanceless));
        const sm = stanceModelFor(skana, normalizeStanceChoice(skana, null, DATA.stances), DATA.stances);
        add('Stances data: Skana with the default combo has a stance model that the engine uses', true, !!(sm && sm.combo && sm.combo.duration > 0));
      }
      const badUnique = DATA.stances.filter((s) => s.uniqueToWeapon && !DATA.weapons.some((w) => w.name === s.name && w.class === s.weaponType)).map((s) => s.name);
      add('Stances data: every weapon-unique entry names a weapon of the same class', '', badUnique.join(', '));
    }
  }

  /* ---- audit fixes F1-F28 (research/CALCULATION-AUDIT.md section 7) ---- */
  {
    const withS = (fn) => { const keep = S; S = exampleFixture(); try { return fn(); } finally { S = keep; } };
    const eff = (o) => testExpand([o[0]].map((x) => x), o[1]);
    const tickOn = (cond) => ({ c: { [cond]: true } });
    /* F1: Galvanized Aptitude / Savvy / Shot keep "On Kill" and the kill stacks; only Condition Overload is exempt */
    const gAp = testEntry({ name: 'Galvanized Aptitude', source: 'mod', effects: [{ stat: 'sc', value: 0.8 }, { stat: 'coPerStatus', value: 0.4, condition: 'On Kill (20s)', conditional: true, maxStacks: 2, stackLabel: 'kills' }] });
    const gAv = (st) => testExpand([[gAp, st]]).filter((x) => x.stat === 'coPerStatus');
    add('F1 Galvanized Aptitude: no kill, no per-status bonus', 0, gAv({}).length);
    add('F1 Galvanized Aptitude: On Kill ticked = 2 kill stacks x 0.4', 0.8, gAv(tickOn('On Kill (20s)'))[0].value, 1e-9);
    add('F1 Galvanized Aptitude: 1 typed kill stack = 0.4', 0.4, gAv({ c: { 'On Kill (20s)': true }, s: { 'k:kills|2': 1 } })[0].value, 1e-9);
    const gaB = calculate(testModel({ attack: { damage: { Impact: 35 } }, cond: { uniqueStatuses: 2 }, effects: gAv(tickOn('On Kill (20s)')) }));
    add('F1 Braton Prime + Galvanized Aptitude, 2 kills, 2 statuses: modded base 91', 91, gaB.S, 1e-9);
    const co0 = testEntry({ name: 'Condition Overload', source: 'mod', effects: [{ stat: 'coPerStatus', value: 0.8, condition: 'Per unique Status Effect type on the target', conditional: true, maxStacks: 16 }] });
    add('F1 Condition Overload keeps its exemption: on without a tick, no stacks, value 0.8', '1|0.8', [testExpand([co0]).length, testExpand([co0])[0].value].join('|'), 1e-9);
    add('F1 Cull the Weak (co flag) is exempt too', 1, testExpand([testEntry({ name: 'Cull the Weak', source: 'mod', effects: [{ stat: 'coPerStatus', value: 0.6, co: true, conditional: false }] })]).length);
    const gReal = (n, st) => { const m = IDX.mod.get(n); return m ? expandEntry(m, st, testCtx({ tokens: new Set(['primary', 'rifle', 'secondary', 'pistol', 'shotgun']) })).filter((x) => x.stat === 'coPerStatus').map((x) => x.value) : null; };
    add('F1 real data: Galvanized Aptitude 0 kills = 0, 2 kills = 0.8 per status (max rank)', '0|0.8', [gReal('Galvanized Aptitude', {}).length, gReal('Galvanized Aptitude', tickOn('On Kill (20s)'))[0]].join('|'));
    add('F1 real data: Galvanized Savvy 2 kills = 0.8, Galvanized Shot 3 kills = 1.2', '0.8|1.2', [gReal('Galvanized Savvy', tickOn('On Kill (20s)'))[0], gReal('Galvanized Shot', tickOn('On Kill (14s)'))[0]].map((x) => fmtNum(x, 3)).join('|'));
    /* F2: Overguard no longer blocks status; Cold stacks cap at 4 while it is up */
    const ogM = (ig, extra) => testModel(Object.assign({ attack: { damage: { Impact: 100 }, sc: 1 }, enemy: { eximus: true, overguardIntact: ig, stacks: { cold: 10 } } }, extra || {}));
    const ogOn = calculate(ogM(true)), ogOff = calculate(ogM(false));
    add('F2 Overguard intact: statuses still proc (same procs per shot as without)', true, ogOn.status.length > 0 && Math.abs(ogOn.status[0].perShot - ogOff.status[0].perShot) < 1e-12 && ogOn.status[0].perShot > 0);
    add('F2 Overguard intact: Cold stacks capped at 4, Cold crit bonus 0.25 (not the frozen +1.0)', '4|0.25', [ogOn.coldCap, ogOn.cdAbs].join('|'), 1e-9);
    add('F2 No Overguard toggle: Cold cap 10 and frozen bonus 1.0', '10|1', [ogOff.coldCap, ogOff.cdAbs].join('|'));
    /* F3: the riven splice "Melee Damage on Heavy Attack" is a base bonus on heavy attacks only */
    const hRv = rivenEffects([{ stat: 'heavyDamage', val: 120 }], true, { heavy: true });
    add('F3 riven Melee Damage on Heavy Attack: base +120% on a heavy attack', 'base|1.2', hRv.map((x) => x.stat + '|' + x.value).join(','), 1e-9);
    add('F3 riven Melee Damage on Heavy Attack: nothing on a normal attack', 0, rivenEffects([{ stat: 'heavyDamage', val: 120 }], true, { heavy: false }).length);
    const kb = IDX.mod.get('Killing Blow');
    if (kb) {
      const kbFx = expandEntry(kb, tickOn('On Heavy Attack'), testCtx({ tokens: new Set(['melee']), heavy: true, isMelee: true }));
      const pp = testEntry({ name: 'Primed Pressure Point', source: 'mod', effects: [{ stat: 'base', value: 1.65 }] });
      add('F3 Killing Blow is a base bonus (on heavy attacks only)', 'base', kbFx[0].stat);
      add('F3 Killing Blow + Pressure Point on a heavy attack: 1 + 1.65 + 1.2', 3.85, calculate(testModel({ weapon: { name: 'T', slot: 'melee', isMelee: true }, attack: { kind: 'heavy', name: 'Heavy Attack', damage: { Slash: 100 } }, effects: kbFx.concat(testExpand([pp])) })).BaseMult, 1e-9);
    }
    /* F4 */
    add('F4 msBase 2 on multishot 7: (7 + 2) x 1', 9, calculate(testModel({ attack: { ms: 7 }, effects: [{ stat: 'msBase', value: 2, k: 1 }] })).ms, 1e-9);
    add('F4 msBase is added before the multishot mods: (7 + 2) x 1.5', 13.5, calculate(testModel({ attack: { ms: 7 }, effects: [{ stat: 'msBase', value: 2, k: 1 }, { stat: 'ms', value: 0.5, k: 1 }] })).ms, 1e-9);
    add('F4 multishotShotFlat 20 on 2 projectiles of 100: 100 + (100 + 20)', 220, calculate(testModel({ attack: { damage: { Impact: 100 }, ms: 2 }, effects: [{ stat: 'multishotShotFlat', value: 20, k: 1 }] })).perShotHp, 1e-9);
    add('F4 multishotShotFlat is not changed by base damage mods: S 265, flat 20, 2 projectiles', 265 + 285, calculate(testModel({ attack: { damage: { Impact: 100 }, ms: 2 }, effects: [{ stat: 'multishotShotFlat', value: 20, k: 1 }, { stat: 'base', value: 1.65, k: 1 }] })).perShotHp, 1e-6);
    /* F5 / F6 */
    add('F5 headcrit default: Corpus, Corpus Amalgam, The Murmur, Techrot off; Grineer on', '0,0,0,0,1', ['Corpus', 'Corpus Amalgam', 'The Murmur', 'Techrot', 'Grineer'].map((f) => (defaultHeadCrits(f) ? 1 : 0)).join(','));
    add('F5 an enemy picked from the data gets its faction default', 'false|true', [enemyFromData({ name: 'x', faction: 'Corpus' }).headCrits, enemyFromData({ name: 'x', faction: 'Grineer' }).headCrits].join('|'));
    add('F5 the default state (Heavy Gunner, Grineer) has headcrits on', true, defaultState().enemy.headCrits);
    add('F6 head default: 1.5 for The Murmur and Techrot, 3 otherwise', '1.5,1.5,3', [enemyFromData({ name: 'x', faction: 'The Murmur' }).head, enemyFromData({ name: 'x', faction: 'Techrot' }).head, enemyFromData({ name: 'x', faction: 'Grineer' }).head].join(','));
    add('F6 a data head of 0 stays 0 (Undying Flyer), in the enemy and in the model', '0|0', withS(() => { S.enemy.head = 0; return [enemyFromData({ name: 'x', faction: 'Grineer', head: 0 }).head, buildModel().enemy.head].join('|'); }));
    add('F6 the engine takes 1.5 for a Murmur enemy with no head value', 1.5, calculate(testModel({ enemy: { head: undefined, faction: 'The Murmur', column: 'The Murmur' }, cond: { hit: 'head', headCrits: false } })).HS);
    /* F7: a 1x head weapon gets no headcrit bonus */
    const hc1 = (xh) => calculate(testModel({ attack: { cc: 1, cd: 2, extraHeadshot: xh }, cond: { hit: 'head' } }));
    add('F7 a 1x head weapon (extraHeadshot -2): head average = 1 x (1 + 1 x (CD - 1))', quantCD(2), hc1(-2).headAvg, 1e-9);
    add('F7 a normal weapon: head average = 3 x (1 + (2 CD - 1))', 3 * 2 * quantCD(2), hc1(0).headAvg, 1e-9);
    /* Blast detonation: 0.3 x modded base, no faction (lab U45, FORMULAS F43, vectors u45-blast, u45-blast-armor900) */
    const bl = calculate(testModel({ attack: { damage: { Impact: 100 }, sc: 1 }, effects: [{ stat: 'element:Heat', value: 1, k: 1 }, { stat: 'element:Cold', value: 1, k: 1 }, { stat: 'faction', value: 0.55, k: 1 }] })).status.find((s) => s.type === 'Blast');
    add('F43 Blast detonation = 0.3 x S with no faction bonus (S = 100, Bane +55%)', 30, bl.tick, 1e-9);
    const blG = (armor) => calculate(testModel({ attack: { damage: { Impact: 1000 }, sc: 0 }, enemy: { column: 'Grineer', faction: 'Grineer', armor }, effects: [{ stat: 'element:Cold', value: 0.15, k: 1 }, { stat: 'element:Heat', value: 0.15, k: 1 }, { stat: 'forcedProc:Blast', value: 1, k: 1 }] }));
    add('u45-blast: Impact 1000 + Cryo Rounds + Hellfire r0 on a Grineer: hit 1813 (1500 + 312.5 Blast), detonation 300', '1813|300', (() => { const r = blG(0); return Math.round(r.perShotHp) + '|' + Math.round(r.status.find((s) => s.type === 'Blast').tick); })());
    add('u45-blast-armor900: the same at 900 armour: hit 871, detonation 144', '871|144', (() => { const r = blG(900); return Math.round(r.perShotHp) + '|' + Math.round(r.status.find((s) => s.type === 'Blast').tick); })());
    /* F10 */
    const vigE = testEntry({ id: 'set-vigilante', name: 'Vigilante Set Bonus', source: 'set', setOf: 'Vigilante', maxStacks: 6, scaling: 'stacks', stackLabel: 'set mods equipped from this set', effects: [{ stat: 'critTierUp', value: 0.05 }] });
    const vigK = (cnt, st) => testExpand([[vigE, st || {}]], testCtx({ setCounts: { Vigilante: cnt } }))[0].value;
    add('F10 set bonus: 3 equipped Vigilante mods, no Warframe pieces = 0.15', 0.15, vigK(3), 1e-9);
    add('F10 set bonus: 3 equipped + 2 typed Warframe pieces = 0.25', 0.25, vigK(3, { s: { 'k:set mods equipped from this set|6': 2 } }), 1e-9);
    add('F10 set bonus is capped at the set size (6)', 0.3, vigK(5, { s: { 'k:set mods equipped from this set|6': 4 } }), 1e-9);
    const vigR = IDX.entry.get('set-vigilante-set-vigilante-set-bonus');
    if (vigR) add('F10 real data: Vigilante set bonus with 3 weapon pieces = 0.15', 0.15, expandEntry(vigR, { on: true }, testCtx({ setCounts: { Vigilante: 3 } }))[0].value, 1e-9);
    const vigMods = DATA.mods.filter((m) => m.modSet === 'Vigilante').length, gladMods = DATA.mods.filter((m) => m.modSet === 'Gladiator').length;
    add('F10 data: Vigilante and Gladiator weapon mods carry a modSet', true, vigMods >= 4 && gladMods >= 3);
    /* F11 */
    add('F11 condKind: weak point + aiming texts are aimhead; aim gliding and plain aim stay aim', 'aimhead,aimhead,aim,null', ['On Weak Point Hit, while aiming (12s)', 'On Weak Point Kill, while aiming (12s)', 'On Ability Cast', 'while aim gliding'].map((t, i) => condKind(t, i === 2 ? 'aim' : undefined) || 'null').join(','));
    const scopeE = testEntry({ name: 'Galvanized Scope', source: 'mod', effects: [{ condition: 'On Weak Point Hit, while aiming (12s)', conditional: true, stat: 'cc', value: 1.2 }, { condition: 'On Weak Point Kill, while aiming (12s)', conditional: true, maxStacks: 5, stackLabel: 'weak point kills', stat: 'cc', value: 0.4 }] });
    const scopeN = (ctx, st) => testExpand([[scopeE, st || {}]], testCtx(ctx)).length;
    add('F11 weak point + aiming: Aiming alone, body hit, no tick = off', 0, scopeN({ aim: true }));
    add('F11 weak point + aiming: Aiming and Hit location Head = on (both effects)', 2, scopeN({ aim: true, head: true }));
    add('F11 weak point + aiming: Aiming and the condition ticked = on', 2, scopeN({ aim: true }, { c: { 'On Weak Point Hit, while aiming (12s)': true, 'On Weak Point Kill, while aiming (12s)': true } }));
    add('F11 weak point + aiming: Head without Aiming = off', 0, scopeN({ head: true }));
    const gs = IDX.mod.get('Galvanized Scope');
    if (gs) add('F11 real data: Braton Prime + Galvanized Scope, Aiming on, body hit, no tick: CC 0.12', 0.12, withS(() => { S.slots = S.slots.map(() => newSlot('')); S.slots[0] = newSlot('Galvanized Scope'); S.cond.aim = true; S.enemy.dmode = 'manual'; return solve().res.CC; }), 1e-9);
    /* F14 / F15 */
    const am = (e) => calculate(testModel({ weapon: { name: 'T', slot: 'primary', isMelee: false, magazine: 75, reload: 2.15 }, attack: { damage: { Impact: 35 }, fr: 9.58 }, effects: e }));
    const am1 = am([{ stat: 'ammoEfficiency', value: 1.15, k: 1 }]);
    add('F14 ammo efficiency is capped at 75%: 300 shots per magazine', 300, am1.shotsPerMag, 1e-9);
    add('F14 uptime with the 75% cap = 300 / (300 + 9.58 x 2.15)', 300 / (300 + 9.58 * 2.15), am1.uptime, 1e-6);
    const am2 = am([{ stat: 'infiniteAmmo', value: 1, k: 1 }]);
    add('F15 infiniteAmmo: endless magazine, uptime 1', 'Infinity|1', am2.shotsPerMag + '|' + am2.uptime);
    const piE = testEntry({ name: 'Arcane Pistoleer', source: 'arcane', maxRank: 5, effects: [{ stat: 'infiniteAmmo', value: 1 }] });
    add('F15 infiniteAmmo is not rank-scaled (rank 0 keeps 1)', 1, testExpand([[piE, { rank: 0 }]])[0].value, 1e-9);
    const pis = IDX.entry.get('arcane-warframe-arcane-pistoleer');
    if (pis) add('F15 real data: Arcane Pistoleer is an infiniteAmmo effect', 'infiniteAmmo', pis.effects[0].stat);
    /* F16 */
    add('F16 status durations: Impact 6 s', 6, STATUS_DURATION.Impact);
    /* F17 */
    const outE = testEntry({ name: 'Secondary Outburst', source: 'arcane', scaling: 'combo', appliesTo: ['secondary'], effects: [{ stat: 'cc', value: 0.2, comboScale: 'full' }, { stat: 'cd', value: 0.2, comboScale: 'full' }] });
    const tanE = testEntry({ name: 'Tandem Bond', source: 'arcane', scaling: 'combo', appliesTo: ['companion'], effects: [{ stat: 'cc', value: 0.2 }] });
    add('F17 comboScale full: Secondary Outburst at 12x = +240%', 2.4, testExpand([outE], testCtx({ tokens: new Set(['secondary', 'pistol']), comboMult: 12 }))[0].value, 1e-9);
    add('F17 comboScale full on a mult effect (Tandem Bond 0.3): 0.3 x 12', 3.6, testExpand([testEntry({ name: 'Tandem Bond', scaling: 'combo', effects: [{ stat: 'mult', value: 0.3, comboScale: 'full' }] })], testCtx({ comboMult: 12 }))[0].value, 1e-9);
    add('F17 other combo-scaled effects use (combo - 1): 0.2 x 11', 2.2, testExpand([tanE], testCtx({ tokens: new Set(['companion']), comboMult: 12 }))[0].value, 1e-9);
    add('F17 the combo hits typed count on a rifle (220 hits = x12)', 12, withS(() => { S.cond.hits = 220; return buildCtx().comboMult; }));
    add('F17 initial combo is added to the hits (Corrupt Charge: 0 hits + 10 initial = x1 + floor(10 / 20) = x1; 40 + 20 = x4)', 4, withS(() => { S.cond.hits = 40; const ini = { stat: 'initialCombo', value: 20, k: 1 }; return comboMultiplier(S.cond.hits + ini.value); }));
    /* F18 */
    const prvE = testEntry({ name: 'Provoke', source: 'ability', scaling: 'strength', effects: [{ stat: 'strength', value: 0.2, cap: 0.5 }] });
    const prv = (st, ctx) => testExpand([[prvE, st]], testCtx(ctx))[0].value;
    add('F18 Provoke cast by an ally at 250%: +50% (capped)', 0.5, prv({ who: 'ally', as: 250 }), 1e-9);
    add('F18 Provoke cast by an ally at 150%: 0.2 x 1.5', 0.3, prv({ who: 'ally', as: 150 }), 1e-9);
    add('F18 Provoke cast by yourself: your strength without its own contribution (1.5 total, 0.1 own)', 0.28, prv({}, { strength: 1.5, ownStrength: { t: 0.1 } }), 1e-9);
    add('F18 a strength buff without a cap or own scaling stays fixed (Arcane Crepuscular +30%)', 0.3, testExpand([testEntry({ name: 'Crep', scaling: 'strength', effects: [{ stat: 'strength', value: 0.3 }] })], testCtx({ strength: 2 }))[0].value, 1e-9);
    /* F19 */
    const cpR = calculate(testModel({ enemy: { armor: 1000, cpCount: 4 }, effects: [{ stat: 'armorStrip', value: 0.18, k: 1, cpAura: true }] }));
    add('F19 Corrosive Projection: field 4 + aura 1 copy = 72%, not 90%', 0.72, cpR.cpStrip, 1e-9);
    const cpR2 = calculate(testModel({ enemy: { armor: 1000, cpCount: 2 }, effects: [{ stat: 'armorStrip', value: 0.18, k: 1, cpAura: true }, { stat: 'armorStrip', value: 0.1, k: 1 }] }));
    add('F19 field 2 + aura 1 copy = 54%, other strips add: net armor 1000 x (1 - 0.64)', 360, cpR2.netArmor, 1e-9);
    const cpE = IDX.entry.get('aura-aura-corrosive-projection');
    if (cpE) add('F19 real data: the aura entry marks its armorStrip as cpAura', true, !!expandEntry(cpE, { s: { 'k:squad members with this aura|4': 1 } }, testCtx({ tokens: new Set(['primary']) }))[0].cpAura);
    /* F20 */
    const dhE = testEntry({ name: 'Primary Deadhead', source: 'arcane', maxRank: 5, effects: [{ stat: 'headshotMult', value: 0.3, flat: true, rankMaxOnly: true }, { stat: 'base', value: 1.2 }] });
    add('F20 rankMaxOnly: rank 4 gives no headshot bonus, the other effect stays', 'base', testExpand([[dhE, { rank: 4 }]]).map((x) => x.stat).join(','));
    add('F20 rankMaxOnly: max rank gives the full 0.3', 0.3, testExpand([[dhE, {}]]).find((x) => x.stat === 'headshotMult').value, 1e-9);
    const dhR = IDX.entry.get('arcane-primary-primary-deadhead');
    if (dhR) add('F20 real data: Primary Deadhead at rank 4 has no headshot effect', 0, expandEntry(dhR, { rank: 4, c: tickOn('On Weak Point Kill').c }, testCtx({ tokens: new Set(['primary']), head: true })).filter((x) => x.stat === 'headshotMult').length);
    /* F22 */
    const atkM = attackModels({ slot: 'secondary', attacks: [{ name: 'Alt', ammoCost: 4, reload: 1.4, reloadDelay: 0.5, reloadRate: 10, accuracy: 20 }] })[0];
    add('F22 attackModels keeps the attack-level ammoCost, reload, reloadDelay, reloadRate and accuracy', '4|1.4|0.5|10|20', [atkM.ammoCost, atkM.reload, atkM.reloadDelay, atkM.reloadRate, atkM.accuracy].join('|'));
    const rl = calculate(testModel({ weapon: { name: 'T', slot: 'secondary', isMelee: false, magazine: 24, reload: 1.6, ammoCost: 1 }, attack: { ammoCost: 4, reload: 1.4 } }));
    add('F22 the attack ammoCost (24 / 4 = 6 shots) and reload (1.4 s) win over the weapon', '6|1.4', rl.shotsPerMag + '|' + rl.reloadTime);
    add('F22 reloadTimeBase is the same formula with no reload speed bonus', 1.4, calculate(testModel({ weapon: { name: 'T', slot: 'secondary', isMelee: false, magazine: 24, reload: 1.6 }, attack: { reload: 1.4 }, effects: [{ stat: 'reload', value: 1, k: 1 }] })).reloadTimeBase, 1e-9);
    /* F23 */
    const hsl = (nm) => calculate(testModel({ weapon: { name: 'T', slot: 'melee', isMelee: true, windUp: 1.2 }, attack: { kind: 'heavy', name: nm, fr: 1 } })).effFR;
    add('F23 heavy slam has no wind-up (rate 1), a heavy attack does (1 / 1.2)', '1|0.8333333333', [hsl('Heavy Slam Attack'), fmtNum(hsl('Heavy Attack'), 10)].join('|'));
    /* F24 */
    const nag = calculate(testModel({ enemy: { armor: 2700 }, attack: { damage: { Impact: 1.7, Puncture: 15.6, Slash: 155.7 } }, effects: [{ stat: 'base', value: 1.65, k: 1 }] }));
    add('F24 a type that quantizes to 0 gets no armor minimum of 1 (Nagantaka Impact)', 0, nag.rows.find((r) => r.type === 'Impact').health, 1e-12);
    add('F24 the per-projectile damage is Puncture + Slash only (no +1)', nag.rows.filter((r) => r.type !== 'Impact').reduce((a, r) => a + r.health, 0), nag.hpPerProj, 1e-9);
    /* F26 */
    add('F26 Condition Overload status count is at most 16 (Auto estimate)', 16, withS(() => { applyEstimate({ status: Array.from({ length: 20 }, (_, i) => ({ type: 'T' + i, stacks: 1 })), B: { minStacks: {}, corrosionMaxStacks: 0 }, coldCap: 10 }); return S.cond.uniq; }));
    add('F26 Auto status count includes the types a buff forces (Piercing Roar Puncture 5) once', 2, withS(() => { applyEstimate({ status: [{ type: 'Heat', stacks: 1 }, { type: 'Puncture', stacks: 0.6 }], B: { minStacks: { Puncture: 5 }, corrosionMaxStacks: 0 }, coldCap: 10 }); return S.cond.uniq; }));
    add('F26 Auto estimate caps Cold at the Overguard limit', 4, withS(() => { applyEstimate({ status: [{ type: 'Cold', stacks: 9 }], B: { minStacks: {}, corrosionMaxStacks: 0 }, coldCap: 4 }); return S.enemy.stacks.cold; }));
    const fl = testEntry({ id: 't-flens', name: 'Flensing Spikes', source: 'ability', scaling: 'none', effects: [{ stat: 'armorStrip', value: 0.2, perPunctureStatus: true }] });
    const pr = testEntry({ id: 't-roar', name: 'Piercing Roar', source: 'ability', scaling: 'none', effects: [{ stat: 'enemyMinStacks:Puncture', value: 5 }] });
    add('F26 Flensing Spikes counts the Puncture stacks buffs force (Piercing Roar 5): 0.2 x 5', 1, withS(() => {
      IDX.entry.set('t-flens', fl); IDX.entry.set('t-roar', pr);
      try { S.sel['t-flens'] = { on: true, c: {}, s: {}, ch: {}, aug: {} }; S.sel['t-roar'] = { on: true, c: {}, s: {}, ch: {}, aug: {} }; return buildModel().effects.filter((x) => x.stat === 'armorStrip').reduce((a, x) => a + x.value, 0); } finally { IDX.entry.delete('t-flens'); IDX.entry.delete('t-roar'); }
    }), 1e-9);
    const compW = DATA.weapons.find((w) => w.slot === 'companion' && /^(Glaive|Melee)/.test(w.class || ''));
    if (compW) add('F26 a companion Glaive / Melee weapon gets the Melee riven traits', true, withS(() => { S.weapon = compW.slot + '|' + compW.name; return rivenIsMelee(); }));
    /* F27 */
    add('F27 base critical multiplier quantized: 2.0 becomes 2.000488', 2.000488, quantCD(2), 1e-6);
    add('F27 quantCD clamps to 0..32', '0|32', [quantCD(-1), quantCD(99)].join('|'));
    add('F27 Braton Prime base 2.0 plus mods: CD = quantCD(2) x (1 + 1.2)', quantCD(2) * 2.2, calculate(testModel({ attack: { cc: 1, cd: 2 }, effects: [{ stat: 'cd', value: 1.2, k: 1 }] })).CD, 1e-9);
    /* F28 */
    const hg = IDX.enemy.get('Heavy Gunner|Grineer');
    if (hg) {
      const sc100 = scaleEnemy(hg, { level: 100 });
      add('F28 Heavy Gunner L100 health 83,817.547 (binary32 order)', 83817.547, sc100.health, 5e-4);
      add('F28 Heavy Gunner L100 Steel Path (level 200): health 355,373.40, armor 2700', '355373.4|2700', [fmtNum(scaleEnemy(hg, { level: 100, steelPath: true }).health, 1), scaleEnemy(hg, { level: 100, steelPath: true }).armor].join('|'));
      const ex100 = scaleEnemy(hg, { level: 100, eximus: true });
      add('F28 Eximus Heavy Gunner L100: health 502,905.28, Overguard 195,098.06', '502905.28|195098.06', [fmtNum(ex100.health, 2), fmtNum(ex100.overguard, 2)].join('|'));
    }
    /* frLock, baseNonCrit, comboDurationPct, result fields */
    const fr1 = calculate(testModel({ attack: { fr: 2 }, effects: [{ stat: 'fr', value: 1, k: 1 }, { stat: 'frLock', value: 1, k: 1 }] }));
    add('frLock: fire-rate bonuses are ignored (rate 2, not 4), frLocked true', '2|true', fr1.effFR + '|' + fr1.frLocked);
    add('frLock: without the lock the bonus applies (rate 4)', 4, calculate(testModel({ attack: { fr: 2 }, effects: [{ stat: 'fr', value: 1, k: 1 }] })).effFR, 1e-9);
    const nc = calculate(testModel({ attack: { damage: { Impact: 100 }, cc: 0.5, cd: 2 }, effects: [{ stat: 'baseNonCrit', value: 2.4, k: 1 }] }));
    add('baseNonCrit 240% at CC 50%: average multiplier 1 + 0.5 (CD - 1) + 0.5 x 2.4', 1 + 0.5 * (quantCD(2) - 1) + 1.2, nc.bodyAvg, 1e-9);
    add('baseNonCrit: no bonus at CC 100%', 1 + (quantCD(2) - 1), calculate(testModel({ attack: { damage: { Impact: 100 }, cc: 1, cd: 2 }, effects: [{ stat: 'baseNonCrit', value: 2.4, k: 1 }] })).bodyAvg, 1e-9);
    const cdp = calculate(testModel({ weapon: { name: 'T', slot: 'melee', isMelee: true }, effects: [{ stat: 'comboDuration', value: 12, k: 1 }, { stat: 'comboDurationPct', value: 0.5, k: 1 }] })).arsenal;
    add('comboDurationPct: combo duration = (5 + 12) x 1.5', '25.5|12|0.5', [cdp.comboDurTotal, cdp.comboDur, cdp.comboDurPct].join('|'));
    const rf = calculate(testModel({ attack: { shotType: 'AoE' }, effects: [{ stat: 'coPerStatus', value: 0.4, k: 1 }], cond: { uniqueStatuses: 2 } }));
    add('result fields: isAoE true, galv and coAdd 0 on an area attack', 'true|0|0', [rf.isAoE, rf.galv, rf.coAdd].join('|'));
    const rf2 = calculate(testModel({ effects: [{ stat: 'coPerStatus', value: 0.4, k: 1 }, { stat: 'coPerStatus', value: 0.8, k: 1, co: true }], cond: { uniqueStatuses: 2 } }));
    add('result fields: galv = 0.4 x 2 and coAdd = 0.8 x 2', '0.8|1.6', [fmtNum(rf2.galv, 3), fmtNum(rf2.coAdd, 3)].join('|'));
    /* labels and box values (F29, rules.js) */
    add('labels: the new stats have a label', true, ['msBase', 'multishotShotFlat', 'infiniteAmmo', 'frLock', 'baseNonCrit', 'comboDurationPct'].every((s) => statLabel(s) !== s));
    add('box values: a multiplier shows x0 (King’s Gambit), cdMult x2', 'x0|x2', fmtStatValue('ccBodyshotMult', 0) + '|' + fmtStatValue('cdMult', 2));
    add('box values: a set effect shows "set to 20%" (Overhand), a plain one "+20%"', 'set to 20%|+20%', fmtStatValue('heavyEfficiency', 0.2, { set: true }) + '|' + fmtStatValue('heavyEfficiency', 0.2));
    add('box values: msBase is a flat number (+2), baseNonCrit a percent (+240%)', '+2|+240%', fmtStatValue('msBase', 2) + '|' + fmtStatValue('baseNonCrit', 2.4));
  }

  /* ---- display pass (audit section 8, items 33-37): the views read the engine's own result fields ---- */
  {
    const mel = { name: 'T', slot: 'melee', isMelee: true };
    const fo = { startRange: 10, endRange: 20, reduction: 0.8 };
    const coFx = { stat: 'coPerStatus', value: 0.8, k: 1, co: true, label: 'Condition Overload' };
    const ledgerBuilds = {
      plain: testModel({ attack: { damage: { Impact: 100 }, cc: 0.3, cd: 2, ms: 2 }, effects: [{ stat: 'base', value: 1.65, k: 1 }, { stat: 'ms', value: 0.6, k: 1 }] }),
      heavy: testModel({ weapon: mel, attack: { kind: 'heavy', damage: { Slash: 100 }, cc: 0.25, cd: 2 }, cond: { comboHits: 40 }, effects: [{ stat: 'heavyDamage', value: 0.5, k: 1 }] }),
      coAdd: testModel({ cond: { uniqueStatuses: 3 }, effects: [coFx] }),
      coSep: testModel({ cond: { uniqueStatuses: 3, coMode: 'separate' }, effects: [coFx] }),
      aoe: testModel({ attack: { shotType: 'AoE', damage: { Blast: 100 } }, cond: { uniqueStatuses: 3 }, effects: [coFx] }),
      falloff: testModel({ attack: { damage: { Impact: 100 }, falloff: fo, shotType: 'Hit-Scan' }, engage: { dist: 15 }, enemy: { armor: 300 } }),
      vuln: testModel({ enemy: { armor: 300 }, attack: { damage: { Impact: 60, Heat: 40 } }, effects: [{ stat: 'vuln:Heat', value: 0.5, k: 1, label: 'Fire vuln' }, { stat: 'vulnAdd:Impact', value: 0.2, k: 1, label: 'Imp vuln' }] })
    };
    for (const k of Object.keys(ledgerBuilds)) {
      const m = ledgerBuilds[k], res = calculate(m), sh = insightShot(res, m);
      const prod = sh.rows[0].after * sh.rows.slice(1).reduce((a, r) => a * r.factor, 1);
      add('Insights ledger (' + k + '): the base times every step factor is the engine perShotHp', res.perShotHp, prod, 1e-9 * Math.max(1, res.perShotHp));
      add('Insights ledger (' + k + '): every step names its parts', true, sh.rows.every((r) => r.parts && r.parts.length > 0));
    }
    const fm = ledgerBuilds.falloff, fres = calculate(fm), fsh = insightShot(fres, fm);
    add('Insights Enemy step names falloff and armor, and their product is the factor', true, /Falloff ×0\.6/.test(fsh.rows[7].parts) && /Armor/.test(fsh.rows[7].parts) && Math.abs(fsh.rows[7].factor - 0.6 * fres.DM) < 1e-9);
    const vm = ledgerBuilds.vuln, vsh = insightShot(calculate(vm), vm);
    add('Insights Enemy step names the type-specific vulnerability (Heat, Impact)', true, /Heat vulnerability ×1\.5/.test(vsh.rows[7].parts) && /Impact vulnerability ×1\.2/.test(vsh.rows[7].parts));
    /* Condition Overload text: from res.galv / res.coAdd, nothing on AoE, no "for each of 0" */
    const coShot = (m) => insightShot(calculate(m), m).rows[1].parts;
    add('Insights Damage mods: Condition Overload additive names +80% for each of 3 status types', true, /Condition Overload \+80% for each of 3 status types/.test(coShot(ledgerBuilds.coAdd)));
    add('Insights Damage mods: Condition Overload on an AoE attack is not listed', 'No damage mod', coShot(ledgerBuilds.aoe));
    add('Insights Damage mods: Condition Overload set to separate is not in the additive pool', 'No damage mod', coShot(ledgerBuilds.coSep));
    add('Insights Damage mods: no "for each of 0" with no status on the target', true, !/for each of 0/.test(coShot(testModel({ effects: [coFx] }))));
    /* crit text reproduces res.CC and res.CD */
    const critOf = (m) => { const res = calculate(m), sh = insightShot(res, m); return { res, sh }; };
    const crb = {
      bloodRush: testModel({ weapon: mel, attack: { cc: 0.25, cd: 2 }, cond: { comboHits: 40 }, effects: [{ stat: 'ccCombo', value: 0.4, k: 1, label: 'Blood Rush' }] }),
      weakBody: testModel({ attack: { cc: 0.25, cd: 2 }, effects: [{ stat: 'ccWeakPoint', value: 1.5, k: 1, label: 'Kings' }] }),
      weakHead: testModel({ attack: { cc: 0.25, cd: 2 }, cond: { hit: 'head' }, effects: [{ stat: 'ccWeakPoint', value: 1.5, k: 1, label: 'Kings' }] }),
      slideOff: testModel({ attack: { cc: 0.25, cd: 2 }, effects: [{ stat: 'slideCC', value: 1, k: 1, label: 'SlideMod' }] }),
      slideOn: testModel({ weapon: mel, attack: { cc: 0.25, cd: 2, kind: 'slide' }, effects: [{ stat: 'slideCC', value: 1, k: 1, label: 'SlideMod' }] }),
      doughty: testModel({ weapon: mel, attack: { damage: { Puncture: 100 }, cc: 0.25, cd: 2, sc: 1 }, effects: [{ stat: 'cdAbs', value: 0, special: 'doughty', cap: 50, k: 1, label: 'Melee Doughty' }] }),
      cdMods: testModel({ attack: { cc: 0.3, cd: 2.4 }, effects: [{ stat: 'cd', value: 1.2, k: 1, label: 'Vital Sense' }, { stat: 'cdAbs', value: 0.5, k: 1, label: 'Flat' }] })
    };
    for (const k of Object.keys(crb)) {
      const { res, sh } = critOf(crb[k]);
      add('Crit text (' + k + ') adds up to res.CC and res.CD', res.CC + '|' + res.CD, sh.critCheck.CC + '|' + sh.critCheck.CD, 1e-9);
    }
    const ct = (k) => critOf(crb[k]).sh.rows[5].detail[0];
    add('Crit text: Blood Rush at combo 3 shows 40% x (combo 3 - 1), 80% in all', true, /Blood Rush 40% × \(combo 3 − 1\) = 80%/.test(ct('bloodRush')));
    add('Crit text: weak point chance is left out on a body hit and shown on a head hit', '|true', [/Kings/.test(ct('weakBody')) ? 'x' : '', /Kings 150%/.test(ct('weakHead'))].join('|'));
    add('Crit text: slide chance only on a slide attack', 'false|true', [/SlideMod/.test(ct('slideOff')), /SlideMod 100%/.test(ct('slideOn'))].join('|'));
    const dgT = critOf(crb.doughty).sh.rows[5].detail[1];
    add('Crit text: Melee Doughty (+10) and the quantized base 2.00049 are named', true, /Melee Doughty 10/.test(dgT) && /2\.00049/.test(dgT));
    add('Crit text: res.CD of the Doughty build is the quantized 2 + 10', quantCD(2) + 10, critOf(crb.doughty).res.CD, 1e-9);
    /* head label */
    const hm = testModel({ attack: { cc: 0.3, cd: 2 }, cond: { hit: 'head' }, effects: [{ stat: 'headshotMult', value: 0.6, k: 1 }] }), hres = calculate(hm);
    add('Head label shows res.headMult (4.8), not the plain head multiplier (3)', true, /head ×4\.8$/.test(insightShot(hres, hm).rows[5].parts) && Math.abs(hres.headMult - 4.8) < 1e-9);
    /* Overguard: the engine does not block status any more; the view shows the Cold cap from res.coldCap */
    {
      const ogM = (ig) => testModel({ attack: { damage: { Impact: 100 }, sc: 1 }, enemy: { eximus: true, overguardIntact: ig, stacks: { cold: 10 } } });
      const og = calculate(ogM(true)), ogI = insightEnemy(og, ogM(true));
      add('Overguard up: the Enemy view reports ogUp and the Cold cap 4, no "blocked" field', 'true|4|false', [ogI.ogUp, ogI.coldCap, 'blocked' in ogI].join('|'));
      const ogK = insightKill(og, ogM(true));
      add('Overguard up: the kill ledger has no "no status applies" text', true, !/Overguard is intact/.test(JSON.stringify(ogK.rows.map((r) => [r.parts, r.detail]))));
    }
    /* AoE: no Puncture or Cold crit bonus text */
    {
      const am = testModel({ attack: { shotType: 'AoE', damage: { Blast: 100 }, sc: 1 }, enemy: { stacks: { puncture: 5, cold: 5 } } }), ares = calculate(am), ai = insightEnemy(ares, am);
      const pt = ai.statuses.map((s) => s.effect).join(' | ');
      add('AoE: the enemy statuses name no critical bonus from Puncture or Cold', true, ares.isAoE && !/\+\d+% critical chance|Critical multiplier \+/.test(pt));
    }
    /* Heat tick text: reduced by armor, like the other non-Slash DoTs */
    {
      const hm2 = testModel({ attack: { damage: { Heat: 100 }, sc: 1 }, enemy: { armor: 600 } }), hr2 = calculate(hm2);
      const heat = insightEnemy(hr2, hm2).statuses.find((s) => s.type === 'Heat');
      add('Heat tick text says "reduced by armor" on an armored target', true, !!heat && /reduced by armor/.test(heat.effect));
    }
    /* Result name per hit for melee */
    add('Result name is "Per hit" for a melee weapon, "Per shot" for a gun', 'Per hit|Per shot', [insightShot(calculate(crb.bloodRush), crb.bloodRush).result.name, insightShot(calculate(ledgerBuilds.plain), ledgerBuilds.plain).result.name].join('|'));
    /* Weapon view: every weapon with no mods shows base = modded (the battery weapons used to show a worse reload) */
    {
      const keepS = S; const bad = [];
      try {
        for (const w of DATA.weapons) {
          S = defaultState(); S.weapon = w.slot + '|' + w.name;
          const na = attackModels(w).length;
          for (let a = 0; a < na; a++) {
            S.attack = a;
            const r = solve();
            const rows = insightStats(r.res, r.model).rows.filter((x) => x.group !== 'range' && x.base != null && x.trend !== 'same');
            if (rows.length) bad.push(w.name + '#' + a + ' ' + rows.map((x) => x.key).join(','));
          }
        }
      } finally { S = keepS; }
      add('Weapon view: no weapon without mods shows a change (reload, crit damage, ...)', '', bad.slice(0, 5).join('; '));
      const cyn = DATA.weapons.find((w) => w.name === 'Cyngas');
      if (cyn) add('Weapon view: Cyngas with no mods shows the same reload as base', 'same', (() => { const k = S; try { S = defaultState(); S.weapon = cyn.slot + '|' + cyn.name; const r = solve(); return insightStats(r.res, r.model).rows.find((x) => x.key === 'reload').trend; } finally { S = k; } })());
    }
    /* arsenal status chance includes derived base status chance (Wiseman's Regard style: 30% of CC as base SC), like crit chance does */
    {
      const dm = testModel({ attack: { cc: 0.2, sc: 0.1 }, effects: [{ stat: 'baseSC', value: 0.3, k: 1, derivedFrom: 'critChance', ratio: 0.3, cap: 0.4 }] });
      const dres = calculate(dm);
      add('Arsenal status chance includes derived base status chance (0.1 + 0.3 x 0.2)', 0.16, dres.arsenal.sc, 1e-9);
    }
    /* Combo duration: (5 + seconds) x (1 + percent) */
    {
      const cm = testModel({ weapon: mel, effects: [{ stat: 'comboDuration', value: 12, k: 1 }, { stat: 'comboDurationPct', value: 0.5, k: 1 }] });
      const row = insightStats(calculate(cm), cm).rows.find((x) => x.key === 'comboDur');
      add('Weapon view combo duration: 12 s and +50% show (5 + 12) x 1.5 = 25.5 s', '25.5 s', row && row.nowText);
    }
    /* Combo label equals res.comboMult (initial combo from Corrupt Charge) */
    {
      const keepS = S, kl = last, km = lastModel, kc = calcError;
      try {
        S = defaultState();
        const mw = DATA.weapons.find((w) => w.slot === 'melee');
        S.weapon = mw.slot + '|' + mw.name; S.slots[0] = newSlot('Corrupt Charge');
        const r = solve(); last = r.res; lastModel = r.model; calcError = '';
        const html = VIEWS.get('weapon').render();
        add('Weapon view combo label equals res.comboMult (Corrupt Charge initial combo)', true, r.res.comboMult > 1 && html.indexOf('Multiplier ×' + fmtNum(r.res.comboMult, 2) + '<') >= 0);
      } finally { S = keepS; last = kl; lastModel = km; calcError = kc; }
    }
    /* Rail: net armor next to the damage reduction */
    {
      const rm = testModel({ enemy: { armor: 2700 }, effects: [{ stat: 'armorStrip', value: 0.5, k: 1 }] }), rr = calculate(rm);
      const keepS = S; let html = '';
      try { S = defaultState(); html = railVitals(rr, rm); } finally { S = keepS; }
      add('Rail armor line shows the net armor next to the damage reduction', true, /Armor 2\.7k \(net 1\.35k\)|Armor 2,?700 \(net 1,?350\)/.test(html) || /\(net /.test(html));
    }
    /* Card text at a low rank: multipliers scale above 1 */
    add('Card rank text: Primed Bane of Grineer rank 0 reads x1.05', 'x1.05 Damage to Grineer', scaleRankText('x1.55 Damage to Grineer', 0, 10, [0.55]));
    add('Card rank text: a multiplier at the top rank is unchanged', 'x1.55 Damage to Grineer', scaleRankText('x1.55 Damage to Grineer', 10, 10, [0.55]));
    /* punch through unlimited */
    {
      const pm = testModel({ weapon: { name: 'T', slot: 'primary', class: 'Rifle', isMelee: false, magazine: 0, reload: 0 }, attack: { punchThrough: 999, shotType: 'Hit-Scan' } }), pr = calculate(pm);
      const row = insightStats(pr, pm).rows.find((x) => x.key === 'punchThrough');
      add('Punch through 999 shows as unlimited', true, !row || row.nowText === 'unlimited');
    }
  }


  /* ---- engine fixes from the in-game measurements (FORMULAS.md, FINDINGS.md) ---- */
  {
    const Q2 = 8192 / 4095;
    const calc = (o, opt) => calculate(testModel(o), opt);
    add('Critical multiplier 2.0 is stored as Q(2.0) = 2.000488 (steps of 32/4095)', Q2, calc({ attack: { cc: 1, cd: 2 } }).CD, 1e-12);
    add('Critical multiplier 1.5 is stored as 1.500366', 6144 / 4095, calc({ attack: { cc: 1, cd: 1.5 } }).CD, 1e-12);
    add('Golden build gold1: Q(2.0) x (1 + 20%) = 2.4006, then Cold adds after it', Q2 * 1.2 + 0.1, calc({ attack: { cc: 1, cd: 2 }, enemy: { stacks: { cold: 1 } }, effects: [{ stat: 'cd', value: 0.2, k: 1 }] }).CD, 1e-12);
    add('Primary Acuity weak point damage 3.5 on head value 3 (attenuation 2): 1.5 x (2 + 3.5) = 8.25', 8.25, calc({ cond: { hit: 'head' }, effects: [{ stat: 'weakPoint', value: 3.5, k: 1 }] }).HS, 1e-12);
    add('The Extra weak point bonus field counts x1.5 too: 3 + 1.5 x 1', 4.5, calc({ cond: { hit: 'head', weakExtra: 1 } }).HS, 1e-12);
    add('5 Tau stacks multiply the status chance: 30% x 1.5 = 45%', 0.45, calc({ attack: { sc: 0.3 }, enemy: { stacks: { tau: 5 } } }).SC, 1e-12);
    add('Tau stacks do not add status chance where there is none (0% stays 0%)', 0, calc({ attack: { sc: 0 }, enemy: { stacks: { tau: 10 } } }).SC, 1e-12);
    add('Tau stacks leave forced procs alone: 1 forced Slash per hit', 1, calc({ attack: { damage: { Slash: 100 }, sc: 0, forced: ['Slash'] }, enemy: { stacks: { tau: 10 } } }).status.find((s) => s.type === 'Slash').perShot, 1e-12);
    add('DoT tick keeps the +1 (lab: bleeds 701 and 823, Electricity 5005): Slash seed 1000 = 0.35 x 1001', 350.35, dotTick({ type: 'Slash', seedBase: 1000, faction: 0 }), 1e-9);
    add('Golden build gold1 bleed: 0.35 x (1150 x 2.4006 x 1.05 + 1) x 1.05 = 1065.6 (measured 1066)', 0.35 * (1150 * Q2 * 1.2 * 1.05 + 1) * 1.05, dotTick({ type: 'Slash', seedBase: 1150 * Q2 * 1.2, faction: 0.05 }), 1e-9);
    /* U45 lab census and weapon tests (u45lab FINDINGS3, census.jsonl levels 1 / 50 / 100) */
    add('FINDINGS3 status damage: +100% on Electricity 1000 seed, +900% Electricity: 1 stack ticks 10,005 (the mod does not multiply the +1; 10,010 if it did)', 10005, dotTick({ type: 'Electricity', seedBase: 1000, faction: 0, elemBonus: 9, statusDamage: 1 }), 1e-9);
    add('FINDINGS3 status damage: 2 live Electricity stacks share one +1: 10,000 n + 5 = 20,005', 20005, 2 * dotTick({ type: 'Electricity', seedBase: 1000, faction: 0, elemBonus: 9, statusDamage: 1, plusOne: 0.5 }), 1e-9);
    add('FINDINGS3 status damage on Heat: 10,005 per stack as on Electricity', 10005, dotTick({ type: 'Heat', seedBase: 1000, faction: 0, elemBonus: 9, statusDamage: 1 }), 1e-9);
    add('FINDINGS3 DoT x faction still matches: +30% faction, +900% Electricity on a 1000 seed ticks 8,457 (0.5 x 10 x (1300 + 1) x 1.3)', 8456.5, dotTick({ type: 'Electricity', seedBase: 1000, faction: 0.3, elemBonus: 9 }), 1e-9);
    add('FINDINGS3 F41 Magnetic on shields: x2 at 1 stack, +0.25 per stack (21,000 / 23,625 / 42,000 at 1 / 2 / 9 stacks)', '1.125|2', [1, 2, 9].map((k) => calc({ enemy: { shield: 1e7, stacks: { magnetic: k } } }).perShotSh).map((x, i, a) => x / a[0]).slice(1).map((x) => Math.round(x * 1e6) / 1e6).join('|'));
    add('Faction names are compared without case: infested, orokin, zariman, narmer', 'Infested|Orokin|Zariman|Narmer|Fornax Drowners', ['infested', 'orokin', 'zariman', 'NARMER', 'tau sentient'].map(canonFaction).join('|'));
    add('Lower-case Underframe factions take their own curves: infested -> infested, orokin -> corrupted (not the Murmur default)', 'infested|corrupted', [healthGroup('infested'), healthGroup('orokin')].join('|'));
    add('FINDINGS3 census: Charger (faction infested, 80 health) at level 50 / 100: 6,974 / 35,298', '6974|35298', [50, 100].map((L) => Math.round(scaleEnemy({ faction: 'infested', baseLevel: 1, health: 80 }, { level: L }).health)).join('|'));
    add('FINDINGS3 census: Corrupted Heavy Gunner (faction orokin, 700 health, base level 8) at level 100: 167,050', 167050, scaleEnemy({ faction: 'orokin', baseLevel: 8, health: 700, armor: 500 }, { level: 100 }).health, 167050 * 5e-4);
    add('Armor above 2700 stays at 90% damage reduction (3000 and 100000 armor)', '0.9|0.9', [armorReduction(3000), armorReduction(100000)].join('|'));
    add('Anarchs use the Murmur health curve', 'murmur', healthGroup('Anarchs'));
    add('Anarch at level 100 has the health of a Murmur unit with the same base', scaleEnemy({ faction: 'The Murmur', baseLevel: 1, health: 175 }, { level: 100 }).health, scaleEnemy({ faction: 'Anarchs', baseLevel: 1, health: 175 }, { level: 100 }).health, 1e-9);
    add('Impact status lasts 6 s', 6, STATUS_DURATION.Impact);
    add('Extra Puncture stacks +1: 6 stacks give +30% critical chance', 0.3, calc({ enemy: { stacks: { puncture: 6 } }, effects: [{ stat: 'punctureMaxStacks', value: 1, k: 1 }] }).CC, 1e-12);
    add('Without extra stacks 6 Puncture stacks stay at +25%', 0.25, calc({ enemy: { stacks: { puncture: 6 } } }).CC, 1e-12);
    add('Puncture stack cap with one extra stack: 6', 6, calc({ attack: { damage: { Puncture: 100 }, sc: 1, fr: 10 }, effects: [{ stat: 'punctureMaxStacks', value: 1, k: 1 }] }).status.find((s) => s.type === 'Puncture').max);
    add('punctureMaxStacks is a known stat with a label', true, knownStat('punctureMaxStacks') && statLabel('punctureMaxStacks') !== 'punctureMaxStacks');
    add('Tau Sentient: Cold x1.5, Electricity x1.5, Toxin x0.5', '1.5|1.5|0.5', ['Cold', 'Electricity', 'Toxin'].map((t) => typeModifier('Tau Sentient', t)).join('|'));
    add('Dazannah: Impact x1.5, Tau x1.5, Radiation x0.5', '1.5|1.5|0.5', ['Impact', 'Tau', 'Radiation'].map((t) => typeModifier('Dazannah', t)).join('|'));
    const tauFx = (phys) => [{ stat: 'physical:' + phys, value: 0.25, k: 1, label: 'IPS', fromMod: true }, { stat: 'element:Tau', value: 0.15, k: 1, label: 'Sensate', fromMod: true }];
    add('U45 lab: Impact 1000 + Tau mod on a Grineer stays Impact x1.5 + Tau: 1656.25', 1656.25, calc({ attack: { damage: { Impact: 1000 } }, enemy: { column: 'Grineer', faction: 'Grineer' }, effects: [tauFx('Impact')[1]] }).perShotHp, 1e-6);
    add('U45 lab: Impact 1000 + Rupture + Tau mod on a Grineer is all Bind, neutral: 1406.25', 1406.25, calc({ attack: { damage: { Impact: 1000 } }, enemy: { column: 'Grineer', faction: 'Grineer' }, effects: tauFx('Impact') }).perShotHp, 1e-6);
    add('U45 lab: Slash 1000 + Sawtooth + Tau mod on a Dazannah is all Rend, neutral: 1406.25', 1406.25, calc({ attack: { damage: { Slash: 1000 } }, enemy: { column: 'Dazannah', faction: 'Dazannah' }, effects: tauFx('Slash') }).perShotHp, 1e-6);
    add('U45 lab: Slash 1000 + Tau mod on a Dazannah: Tau x1.5 = 1234.375', 1234.375, calc({ attack: { damage: { Slash: 1000 } }, enemy: { column: 'Dazannah', faction: 'Dazannah' }, effects: [tauFx('Slash')[1]] }).perShotHp, 1e-6);
    const ipsFx = (t) => ({ stat: 'physical:' + t, value: 0.25, k: 1, label: t + ' mod', fromMod: true });
    const u45blast = calc({ attack: { damage: { Impact: 1000 }, sc: 1, cc: 0 }, enemy: { column: 'Grineer', faction: 'Grineer' }, effects: [{ stat: 'element:Cold', value: 0.15, k: 1 }, { stat: 'element:Heat', value: 0.15, k: 1 }] });
    add('U45 lab: Impact 1000 + Cryo + Hellfire on a Grineer: hit 1812.5, each Blast proc detonates for 300 (0.3 x the modded base)', '1812.5|300', [u45blast.perShotHp, (u45blast.status.find((s) => s.type === 'Blast') || {}).tick].map((x) => Math.round(x * 1000) / 1000).join('|'));
    const corpus = { column: 'Corpus', faction: 'Corpus' };
    add('U45: the first IPS mod picks the combination; Sawtooth first: Rend 781.25 + Puncture 625 x1.5 on Corpus', 1718.75, calc({ attack: { damage: { Puncture: 500, Slash: 500 } }, enemy: corpus, effects: [ipsFx('Slash'), ipsFx('Puncture'), tauFx('Slash')[1]] }).perShotHp, 1e-6);
    add('U45: Piercing first: Marrow 781.25 (no Puncture x1.5) + Slash 625 on Corpus', 1406.25, calc({ attack: { damage: { Puncture: 500, Slash: 500 } }, enemy: corpus, effects: [ipsFx('Puncture'), ipsFx('Slash'), tauFx('Slash')[1]] }).perShotHp, 1e-6);
    add('Tau Sentient Cold hit: 100 x 1.5', 150, calc({ attack: { damage: { Cold: 100 } }, enemy: { column: 'Tau Sentient', faction: 'Tau Sentient' } }).perShotHp, 1e-9);
    add('Tau Sentient and Dazannah are other names for the Fornax Drowners and Sump Dazannah columns', 'Fornax Drowners|Sump Dazannah|true', [canonFaction('Tau Sentient'), canonFaction('Dazannah'), COLUMNS.includes('Fornax Drowners') && COLUMNS.includes('Sump Dazannah')].join('|'));
    const kin = [{ stat: 'faction:Sentient', value: 0.33, k: 1, label: 'Kinbound' }, { stat: 'faction:Tau Sentient', value: 0.33, k: 1, label: 'Kinbound' }];
    add('Kinbound against a Sentient: +33%', 133, calc({ enemy: { column: 'Sentient', faction: 'Sentient' }, effects: kin }).perShotHp, 1e-9);
    add('Kinbound against a Tau Sentient: +33%, counted once', 133, calc({ enemy: { column: 'Tau Sentient', faction: 'Tau Sentient' }, effects: kin }).perShotHp, 1e-9);
    add('Kinbound against a Grineer: nothing', 100, calc({ enemy: { column: 'Grineer', faction: 'Grineer' }, attack: { damage: { Puncture: 100 } }, effects: kin }).perShotHp, 1e-9);
    add('Bane of Grineer still applies to Kuva Grineer (Bane group): 100 Puncture x 1.3', 130, calc({ enemy: { column: 'Kuva Grineer', faction: 'Kuva Grineer' }, attack: { damage: { Puncture: 100 } }, effects: [{ stat: 'faction:Grineer', value: 0.3, k: 1, label: 'Bane of Grineer' }] }).perShotHp, 1e-9);
    const hm = calc({ attack: { damage: { Impact: 1000 }, cc: 0.5, cd: 2 }, effects: [{ stat: 'slashOnCrit', value: 0.5, k: 1 }] });
    add('Hunter Munitions bleed is 35% of the crit hit: 0.35 x (1000 x Q(2.0) + 1), not of the average hit', 0.35 * (1000 * Q2 + 1), hm.status.find((s) => s.type === 'Slash').tick, 1e-9);
    const ogEn = (o) => Object.assign({ eximus: true, overguard: 1000, overguardIntact: true, health: 10 }, o);
    add('Overguard intact: status procs still apply (1 Slash proc per shot)', 1, calc({ attack: { damage: { Slash: 100 }, sc: 1 }, enemy: ogEn() }).status.find((s) => s.type === 'Slash').perShot, 1e-12);
    add('Overguard intact: Cold holds at most 4 stacks', 4, calc({ attack: { damage: { Cold: 100 }, sc: 1, fr: 10 }, enemy: ogEn() }).status.find((s) => s.type === 'Cold').max);
    add('Overguard intact: 10 Cold stacks typed count as 4 (+0.25 critical damage)', 0.25, calc({ enemy: ogEn({ stacks: { cold: 10 } }) }).cdAbs, 1e-12);
    const ogKill = (sc) => calc({ attack: { damage: { Slash: 100 }, sc, fr: 1 }, enemy: ogEn() }).ttk;
    add('Slash bleeds hit Overguard: the kill is faster with status chance 100% than with 0%', true, ogKill(1) < ogKill(0));
    const shKill = (shield, health) => calc({ attack: { damage: { Electricity: 1 }, sc: 1, fr: 1 }, enemy: { shield, health, column: 'Tenno', faction: 'Anarchs' }, effects: [{ stat: 'statusDamage', value: 100, k: 1 }] }).ttk;
    add('Electricity ticks hit shields: 1000 shield + 100 health dies as fast as 1100 health', shKill(0, 1100), shKill(1000, 100), 1e-6);
    const snW = { name: 'Lanka', slot: 'primary', class: 'Sniper Rifle', isMelee: false, isBow: false, magazine: 0, reload: 0 };
    add('Sniper combo x1.5 multiplies the hit: 100 x 1.5', 150, calc({ weapon: snW, engage: { sniperCombo: 1.5 } }).perShotHp, 1e-9);
    add('Sniper combo does nothing on a weapon that is not a Sniper Rifle', 100, calc({ engage: { sniperCombo: 2 } }).perShotHp, 1e-9);
    const snTick = (x) => calc({ weapon: snW, attack: { damage: { Slash: 100 }, forced: ['Slash'] }, engage: { sniperCombo: x } }).status.find((s) => s.type === 'Slash').tick;
    add('Sniper combo carries into the procs: the bleed seed doubles at combo x2 (the +1 is not scaled)', 2, (snTick(2) / 0.35 - 1) / (snTick(1) / 0.35 - 1), 1e-9);
    add('Settings: sniper combo default x1.5, in FIELDS', '1.5|true', [defaultState().eng.sniper, !!FIELDS['eng.sniper']].join('|'));
    /* Blast on the lab's Vectis rig (FINDINGS E38, E40): pure Blast 1000, status 1.0, sniper combo */
    const blastS = (o) => calc(Object.assign({ weapon: snW, attack: { damage: { Blast: 1000 }, sc: 1 }, engage: { sniperCombo: 1.5 } }, o || {}));
    const blastOf = (r) => r.status.find((s) => s.type === 'Blast');
    const bs15 = blastS();
    add('E38 Blast with sniper combo x1.5: hit 1500, detonation 450 (30% of that hit)', '1500|450', fmtNum(bs15.perShotHp, 6) + '|' + fmtNum(blastOf(bs15).tick, 6));
    add('E38 Blast with sniper combo x2: hit 2000, detonation 600', '2000|600', (() => { const r = blastS({ engage: { sniperCombo: 2 } }); return fmtNum(r.perShotHp, 6) + '|' + fmtNum(blastOf(r).tick, 6); })());
    const dm500 = 1 - 0.9 * Math.sqrt(500 / 2700);
    const bsA = blastS({ enemy: { armor: 500 } });
    add('E40 Blast against 500 armor: hit 1500 x 0.6127 = 919.1 (measured 919)', 1500 * dm500, bsA.perShotHp, 1e-9);
    add('E40 Blast against 500 armor: detonation 450 x 0.6127 = 275.7 (measured 276), reduced like the hit', 450 * dm500, blastOf(bsA).tick, 1e-9);
    const bsS = blastS({ enemy: { shield: 1e6 } });
    add('E40 Blast against shields: the detonation puts 450 into shields, the same as on health (no shield multiplier)', 450, blastOf(bsS).tick * blastOf(bsS).shK, 1e-9);
    add('E40 Blast against shields with 500 armor: still 450 on shields (armor only reduces health damage)', 450, (() => { const b = blastOf(blastS({ enemy: { shield: 1e6, armor: 500 } })); return b.tick * b.shK; })(), 1e-9);
    /* Puncture (FINDINGS E40, E45; FORMULAS F42 from the U45 proc handler) */
    add('E40 Puncture: +5% flat crit chance per active stack, 2 stacks on a 0% crit weapon give 10%', 0.1, calc({ enemy: { stacks: { puncture: 2 } } }).CC, 1e-12);
    add('E40 Puncture crit chance is flat after the percent mods: 20% x (1 + 150%) + 3 x 5% = 65%', 0.65, calc({ attack: { cc: 0.2, cd: 2 }, enemy: { stacks: { puncture: 3 } }, effects: [{ stat: 'cc', value: 1.5, k: 1 }] }).CC, 1e-12);
    add('F42 U45 data: Puncture lasts 10 s (Duration=10, E45 measured about 10 s; E40 fitted 6-7 s) and holds 5 stacks (MaxStacks=5; E40 fitted 10)', '10|5', [STATUS_DURATION.Puncture, STATUS_MAX.Puncture].join('|'));
    add('F42 Puncture at 10 procs/s: the 100 procs of a 10 s window are held to 5 stacks', 5, calc({ attack: { damage: { Puncture: 100 }, sc: 1, fr: 10 } }).status.find((s) => s.type === 'Puncture').stacks, 1e-12);
    const puncGap = (gap) => calc({ weapon: { name: 'Test', slot: 'primary', isMelee: false, isBow: false, magazine: 1, reload: gap }, attack: { damage: { Puncture: 100 }, cc: 0.2, cd: 2, sc: 1, fr: 1 }, enemy: { auto: true, health: 1e5 } }, { sampleAt: [0, gap] }).ramp.samples.map((x) => fmtNum(x.cc * 100, 3)).join('|');
    add('F42/E45 Puncture lasts 10 s in the kill simulation: a shot 9 s after the first still sees 1 stack (20% + 5%), a shot 11 s after sees none', '20|25 / 20|20', puncGap(9) + ' / ' + puncGap(11));
    /* Pellets (FINDINGS E35): the status chance of the shot is split over its pellets; the weapon data already stores the per-pellet chance */
    const pelW = { name: 'Test', slot: 'primary', class: 'Shotgun', isMelee: false, isBow: false, magazine: 0, reload: 0 };
    const pel = (ms, sc) => calc({ weapon: pelW, attack: { damage: { Slash: 1000 }, ms, sc } });
    add('E35 pellets: 5 pellets, status 1.0 for the shot (0.2 per pellet in the data): 1.0 Slash proc per shot, not 5 (measured 0.99 when all 5 land)', 1, pel(5, 1 / 5).status.find((s) => s.type === 'Slash').perShot, 1e-12);
    add('E35 pellets: 7 pellets, status 0.5 for the shot (0.5 / 7 per pellet): 0.5 procs per shot (measured 0.54 when all 7 land)', 0.5, pel(7, 0.5 / 7).status.find((s) => s.type === 'Slash').perShot, 1e-12);
    add('E35 pellets: the status trace says the chance is per pellet and that Condition Overload per pellet is not modelled', true, (() => { const tr = calc({ weapon: pelW, attack: { damage: { Slash: 1000 }, ms: 5, sc: 0.2 }, effects: [{ stat: 'coPerStatus', value: 1, co: true, k: 1 }] }).trace.join('\n'); return /per pellet/.test(tr) && /E35/.test(tr) && /Not modelled: later pellets/.test(tr); })());
    /* ---- U45 lab, pass 2 (u45lab/vectors2.json, FINDINGS2, XREF-sim); each test names its vector ids ---- */
    /* Level curves follow the unit, not the faction it fights for: f = [faction, health group, shield group] (empty = the faction's own curves) */
    const lvl = [
      {id:'u45-level-tausentient-*-maxHp',f:['Tau Sentient'],stat:'maxHp',base:175,bl:1,pts:[[1,175],[10,388],[30,2383],[50,6478],[80,16861],[100,18864],[150,23103],[200,26672],[300,32654],[500,42133],[1000,59543]]},
      {id:'u45-level-tausentient-*-maxSh',f:['Tau Sentient'],stat:'maxSh',base:200,bl:1,pts:[[1,200],[10,387],[30,1650],[50,3830],[80,8677],[100,10243],[150,13847],[200,17155],[300,23209],[500,33985],[1000,57062]]},
      {id:'u45-level-tausentient-*-armor',f:['Tau Sentient'],stat:'armor',base:25,bl:1,pts:[[1,200],[10,200],[30,200],[50,200],[80,289],[100,338],[150,451],[200,554],[300,744],[500,1080],[1000,1801]]},
      {id:'u45-level-dazannah-*-maxHp',f:['Dazannah'],stat:'maxHp',base:100,bl:1,pts:[[1,100],[10,251],[30,1867],[50,5415],[80,21316],[100,25088],[150,33164],[200,40413],[300,53380],[500,75771],[1000,121839]]},
      {id:'u45-level-dazannah-*-armor',f:['Dazannah'],stat:'armor',base:35,bl:1,pts:[[1,200],[10,200],[30,200],[50,200],[80,405],[100,474],[150,632],[200,776],[300,1041],[500,1513],[1000,2522]]},
      {id:'u45-level-narmer-*-maxHp',f:['Narmer','corpus','corpus'],stat:'maxHp',base:90,bl:1,pts:[[1,90],[10,232],[30,1791],[50,5261],[80,13468],[100,15208],[150,19019],[200,22285],[300,27855],[500,36889],[1000,53997]]},
      {id:'u45-level-narmer-*-maxSh',f:['Narmer','corpus','corpus'],stat:'maxSh',base:120,bl:1,pts:[[1,120],[10,235],[30,1020],[50,2384],[80,6725],[100,8007],[150,10881],[200,13527],[300,18389],[500,27083],[1000,45816]]},
      {id:'u45-level-narmerlancer-*-maxHp',f:['Narmer'],stat:'maxHp',base:100,bl:1,pts:[[1,100],[10,258],[30,1990],[50,5845],[80,24791],[100,29449],[150,39493],[200,48618],[300,65145],[500,94151],[1000,155130]]},
      {id:'u45-level-narmerlancer-*-armor',f:['Narmer'],stat:'armor',base:100,bl:1,pts:[[1,200],[10,200],[30,281],[50,553],[80,1159],[100,1355],[150,1805],[200,2219],[300,2700],[500,2700],[1000,2700]]},
      {id:'u45-level-narmerbombard-*-maxHp',f:['Narmer'],stat:'maxHp',base:300,bl:4,pts:[[1,300],[10,501],[30,4797],[50,15375],[80,62848],[100,86416],[150,116762],[200,144271],[300,194023],[500,281230],[1000,464385]]},
      {id:'u45-level-narmerbombard-*-armor',f:['Narmer'],stat:'armor',base:500,bl:4,pts:[[1,500],[10,557],[30,1248],[50,2531],[80,2700],[100,2700],[150,2700],[200,2700],[300,2700],[500,2700],[1000,2700]]},
      {id:'u45-level-narmermoa-*-maxHp',f:['Narmer','corpus','corpus'],stat:'maxHp',base:60,bl:1,pts:[[1,60],[10,155],[30,1194],[50,3507],[80,8978],[100,10138],[150,12680],[200,14857],[300,18570],[500,24593],[1000,35998]]},
      {id:'u45-level-narmermoa-*-maxSh',f:['Narmer','corpus','corpus'],stat:'maxSh',base:200,bl:1,pts:[[1,200],[10,391],[30,1699],[50,3974],[80,11208],[100,13344],[150,18134],[200,22545],[300,30649],[500,45138],[1000,76361]]},
      {id:'u45-level-narmerosprey-*-maxHp',f:['Narmer','corpus','corpus'],stat:'maxHp',base:35,bl:1,pts:[[1,35],[10,90],[30,696],[50,2046],[80,5237],[100,5914],[150,7396],[200,8666],[300,10833],[500,14346],[1000,20999]]},
      {id:'u45-level-narmerosprey-*-maxSh',f:['Narmer','corpus','corpus'],stat:'maxSh',base:25,bl:1,pts:[[1,25],[10,49],[30,212],[50,497],[80,1401],[100,1668],[150,2267],[200,2818],[300,3831],[500,5642],[1000,9545]]},
      {id:'u45-level-archonamar-*-maxHp',f:['Narmer','murmur'],stat:'maxHp',base:18000,bl:1,pts:[[1,18000],[10,39870],[30,245070],[50,666270],[80,1734279],[100,1940292],[150,2376277],[200,2743387],[300,3358699],[500,4333707],[1000,6124395]]},
      {id:'u45-level-archonamar-*-armor',f:['Narmer','murmur'],stat:'armor',base:350,bl:1,pts:[[1,350],[10,431],[30,984],[50,1938],[80,2700],[100,2700],[150,2700],[200,2700],[300,2700],[500,2700],[1000,2700]]},
      {id:'u45-eximus-grineer-*-health',f:['Grineer'],stat:'health',ex:[100,0,100],pts:[[50,65758],[1,250],[10,645],[15,1258],[20,2449],[25,4266],[30,9326],[35,17171],[40,28826],[45,44783],[60,103406],[100,441728],[150,592400],[200,729271],[300,977172],[500,1412259],[1000,2326954],[9999,12213000]]},
      {id:'u45-eximus-grineer-*-overguard',f:['Grineer'],stat:'overguard',ex:[100,0,100],pts:[[50,103623],[1,12],[10,130],[15,703],[20,2358],[25,5984],[30,12743],[35,24066],[40,41654],[45,67478],[60,122451],[100,195098],[150,281865],[200,365709],[300,527556],[500,836460],[1000,1562124],[9999,12582924]]},
      {id:'u45-eximus-corpus-*-health',f:['Corpus'],stat:'health',ex:[90,120,0],pts:[[1,247],[10,638],[15,1246],[20,2425],[25,4223],[30,9233],[35,16999],[40,28537],[50,65101],[60,102372],[80,199993],[100,250924],[150,313818],[200,367699],[300,459611],[500,608670],[1000,890947],[9999,3158595]]},
      {id:'u45-eximus-corpus-*-shield',f:['Corpus'],stat:'shield',ex:[90,120,0],pts:[[1,132],[10,258],[15,407],[20,616],[25,956],[30,1912],[35,3275],[40,5178],[50,10730],[60,15647],[80,36313],[100,48040],[150,65283],[200,81163],[300,110336],[500,162498],[1000,274898],[9999,1579410]]},
      {id:'u45-eximus-corpus-*-overguard',f:['Corpus'],stat:'overguard',ex:[90,120,0],pts:[[1,12],[10,130],[15,703],[20,2358],[25,5984],[30,12743],[35,24066],[40,41654],[50,103623],[60,122451],[80,159240],[100,195098],[150,281865],[200,365709],[300,527556],[500,836460],[1000,1562124],[9999,12582924]]},
      {id:'u45-eximus-leaper-*-health',f:['Infested'],stat:'health',ex:[100,0,0],pts:[[50,147113],[1,375],[10,1264],[15,2644],[20,5300],[25,9364],[30,20632],[35,38167],[40,64264],[45,100044],[60,231764],[80,752027],[100,992763],[150,1331777],[200,1639734],[300,2197511],[500,3176459],[1000,5234519],[9999,27477000]]},
      {id:'u45-eximus-leaper-*-overguard',f:['Infested'],stat:'overguard',ex:[100,0,0],pts:[[50,103623],[1,12],[10,130],[15,703],[20,2358],[25,5984],[30,12743],[35,24066],[40,41654],[45,67478],[60,122451],[80,159240],[100,195098],[150,281865],[200,365709],[300,527556],[500,836460],[1000,1562124],[9999,12582924]]},
      {id:'u45-eximus-infancient-*-health',f:['Infested'],stat:'health',ex:[400,0,0],pts:[[50,191247],[1,487],[10,1644],[20,6891],[30,26822],[40,83544],[60,301294],[100,1290592],[300,2856765],[1000,6804875],[9999,35720100]]},
      {id:'u45-eximus-infancient-*-overguard',f:['Infested'],stat:'overguard',ex:[400,0,0],pts:[[50,103623],[1,12],[10,130],[20,2358],[30,12743],[40,41654],[60,122451],[100,195098],[300,527556],[1000,1562124],[9999,12582924]]}
    ];
    for (const g of lvl) {
      const bad = [];
      for (const [L, want] of g.pts) {
        const en = g.ex ? { faction: g.f[0], baseLevel: 1, health: g.ex[0], shield: g.ex[1], armor: g.ex[2] } : { faction: g.f[0], baseLevel: g.bl, health: g.stat === 'maxHp' ? g.base : 0, shield: g.stat === 'maxSh' ? g.base : 0, armor: g.stat === 'armor' ? g.base : 0, healthGroup: g.f[1] || null, shieldGroup: g.f[2] || null };
        const r = scaleEnemy(en, { level: L, eximus: !!g.ex });
        const got = { maxHp: r.health, maxSh: r.shield, armor: r.armor, health: r.health, shield: r.shield, overguard: r.overguard }[g.stat];
        if (!(Math.abs(got - want) <= Math.max(1.5, want * 5e-4))) bad.push('L' + L + ' ' + fmtNum(got, 0) + ' vs ' + want);
      }
      add(g.id.replace('-*-', ' ') + ': ' + g.pts.length + ' lab levels within 0.05% (' + g.id + ')', '', bad.join(', '));
    }
    add('u45-level-narmer-L100-maxHp: a Narmer Crewman (90 hp) on the Corpus curve has 15,208 health at level 100 (the Grineer curve gave 29,449)', 15208, scaleEnemy({ faction: 'Narmer', baseLevel: 1, health: 90, healthGroup: 'corpus' }, { level: 100 }).health, 1.5);
    add('Without a unit curve group a Narmer unit keeps the Grineer curves', 'grineer|grineer', (() => { const r = scaleEnemy({ faction: 'Narmer', baseLevel: 1, health: 100 }, { level: 10 }); return r.healthGroup + '|' + r.shieldGroup; })());
    add('An unknown curve group falls back to the faction curves', 'grineer', scaleEnemy({ faction: 'Grineer', baseLevel: 1, health: 100, healthGroup: 'nope' }, { level: 10 }).healthGroup);
    const grn = (o) => Object.assign({ column: 'Grineer', faction: 'Grineer', health: 1e9, shield: 0, armor: 0 }, o || {});
    const magFx = [{ stat: 'element:Magnetic', value: 9, k: 1 }];   // the lab's +900% Magnetic on a 1000 base, so quantization keeps whole parts
    const ogG = (o) => grn(Object.assign({ eximus: true, overguard: 1e6, overguardIntact: true }, o || {}));
    /* Overguard: no armour, no faction row, Void x1.5, Toxin does not bypass, Viral does not amplify, Magnetic x(2 + 0.25 per further stack) */
    add('u45-og-impact-armor: Impact 1000 on a Grineer\'s Overguard at armour 900 is 1000 (no armour, no faction row)', 1000, calc({ attack: { damage: { Impact: 1000 } }, enemy: ogG({ armor: 900 }) }).perShotOg, 1e-9);
    add('u45-og-slash: Slash 1000 on Overguard is 1000', 1000, calc({ attack: { damage: { Slash: 1000 } }, enemy: ogG() }).perShotOg, 1e-9);
    add('u45-og-void: Impact 1000 + Void 1000 on Overguard is 2500 (Void x1.5)', 2500, calc({ attack: { damage: { Impact: 1000, Void: 1000 } }, enemy: ogG() }).perShotOg, 1e-9);
    add('u45-og-toxin: Impact 1000 + Toxin 1000 on Overguard is 2000 (Toxin does not bypass it)', 2000, calc({ attack: { damage: { Impact: 1000, Toxin: 1000 } }, enemy: ogG() }).perShotOg, 1e-9);
    add('u45-og-viral: Impact 1000 + Viral 9000 with 10 Viral stacks on Overguard is 10000 (no amplification)', 10000, calc({ attack: { damage: { Impact: 1000, Viral: 9000 } }, enemy: ogG({ stacks: { viral: 10 } }) }).perShotOg, 1e-9);
    add('u45-magnetic-og-1stack: Impact 1000 + Magnetic 9000, 1 stack: 20000 on Overguard', 20000, calc({ attack: { damage: { Impact: 1000 } }, effects: magFx, enemy: ogG({ stacks: { magnetic: 1 } }) }).perShotOg, 1e-9);
    add('u45-magnetic-og-6stack: 6 stacks: 32500 on Overguard', 32500, calc({ attack: { damage: { Impact: 1000 } }, effects: magFx, enemy: ogG({ stacks: { magnetic: 6 } }) }).perShotOg, 1e-9);
    add('u45-magnetic-shield-1stack: 1 stack on Grineer shields: (1500 + 9000) x 2 = 21000', 21000, calc({ attack: { damage: { Impact: 1000 } }, effects: magFx, enemy: grn({ shield: 1e9, stacks: { magnetic: 1 } }) }).perShotSh, 1e-9);
    add('u45-magnetic-shield-7stack: 7 stacks: 10500 x 3.5 = 36750', 36750, calc({ attack: { damage: { Impact: 1000 } }, effects: magFx, enemy: grn({ shield: 1e9, stacks: { magnetic: 7 } }) }).perShotSh, 1e-9);
    add('u45-shield-grineer-impact: Impact 1000 on Grineer shields at armour 900 is 1500 (faction row, no armour)', 1500, calc({ attack: { damage: { Impact: 1000 } }, enemy: grn({ shield: 1e9, armor: 900 }) }).perShotSh, 1e-9);
    add('u45-shield-corpus-impact: Impact 1000 on Corpus shields is 1000', 1000, calc({ attack: { damage: { Impact: 1000 } }, enemy: { column: 'Corpus', faction: 'Corpus', shield: 1e9 } }).perShotSh, 1e-9);
    add('u45-shield-toxin-bypass: Impact 1000 + Toxin 1000 on Grineer shields: 1500 on shields', 1500, calc({ attack: { damage: { Impact: 1000, Toxin: 1000 } }, enemy: grn({ shield: 1e9 }) }).perShotSh, 1e-9);
    /* Overflow: the unspent fraction of the hit is re-evaluated against health (5750 = (1 - 9500 / 21000) x 10500); no shield gate on a Lancer */
    /* with 1 Magnetic stack the break adds 9500 / 150 = 63.3 and a first tick of 32.2 (95.5 in all); the next tick comes 1 s later */
    const ovf = (health) => calc({ attack: { damage: { Impact: 1000 }, sc: 0, fr: 0.01 }, effects: magFx, enemy: grn({ shield: 9500, health, stacks: { magnetic: 1 } }) }).ttk;
    add('u45-shield-overflow: 9500 shields left, a 21000 shield hit puts 5750 on health (+ 95.5 Magnetic break): 5845 health dies to the shot, 5846 to the tick 1 s later', '0|1', ovf(5845) + '|' + ovf(5846));
    add('u45-shield-no-gate-lancer: 100 shields + 1400 health die to one Impact 1000 hit on a Grineer (1500 - 100 overflow, no gate)', 1, calc({ attack: { damage: { Impact: 1000 }, fr: 1 }, enemy: grn({ shield: 100, health: 1399 }) }).shotsToKill);
    add('Overguard overflow: 10000 Overguard left, a 20000 Overguard hit puts half the hit (5250 of 10500) on health (+ 100.5 Magnetic break)', '0|1', [5350, 5351].map((h) => calc({ attack: { damage: { Impact: 1000 }, fr: 0.01 }, effects: magFx, enemy: grn({ eximus: true, overguard: 10000 / overguardMult(1), overguardIntact: true, health: h / 1.1, stacks: { magnetic: 1 } }) }).ttk).join('|'));
    /* Magnetic break (FINDINGS4 §3): D = max x k / 150 (k = Magnetic stacks after the breaking shot's procs, at most 10); one Electricity hit of D,
       then ticks of (D + 1) x 0.5, one with the break and one per second, 6 x (1 + status duration); armour reduces both. Manual mode: k = the typed stacks. */
    const brk = (max, k, en, extra) => calc(Object.assign({ attack: { damage: { Impact: 1e6 }, sc: 0, fr: 1 }, enemy: grn(Object.assign({ shield: max, health: 1e9, stacks: { magnetic: k } }, en || {})) }, extra || {}));
    const brkOf = (r) => { const b = r.magBreaks[0]; return b ? [fmtNum(b.k, 2), fmtNum(b.hit, 1), fmtNum(b.tickH, 1), fmtNum(b.ticks, 2)].join('|') : 'none'; };
    add('u45 mag-n1-M300k: 1 stack, 300,000 max shields: hit 2,000 and 6 ticks of 1,000.5 (measured 1001)', '1|2000|1000.5|6', brkOf(brk(300000, 1)));
    add('u45 mag-n3-M300k (k = 4): hit 8,000, ticks 4,000.5 (measured 8000 / 4001)', '4|8000|4000.5|6', brkOf(brk(300000, 4)));
    add('u45 pure-n10-M300k: 10 stacks: hit 20,000, ticks 10,000.5 (measured 20000 / 10001; FINDINGS3 10001)', '10|20000|10000.5|6', brkOf(brk(300000, 10)));
    add('u45 pure-n5-M600k: 5 stacks at 600,000: hit 20,000, ticks 10,000.5 (measured 20000 / 10001)', '5|20000|10000.5|6', brkOf(brk(600000, 5)));
    add('u45 mag-n3-M300k-a900: 3 stacks, armour 900: hit 6,000 x 0.4804 = 2,882, ticks 1,441 (measured 2882 / 1441)', '2882|1441', (() => { const x = brk(300000, 3, { armor: 900 }).magBreaks[0]; return x ? Math.round(x.hit) + '|' + Math.round(x.tickH) : 'none'; })());
    add('FINDINGS2: break on hit 2 (k = 2) at 20,000 and 200,000 max shields: ticks 134 and 1,334', '134|1334', [20000, 200000].map((m) => Math.round((brk(m, 2).magBreaks[0] || {}).tickH)).join('|'));
    add('u45 mag-n3-M300k-og: the same on Overguard: 3 stacks, 300,000 max Overguard: ticks 3,000.5 (measured 3001)', 'Overguard|3000.5', (() => { const x = calc({ attack: { damage: { Impact: 1e6 }, sc: 0, fr: 1 }, enemy: ogG({ overguard: 300000 / overguardMult(1), health: 1e9, stacks: { magnetic: 3 } }) }).magBreaks[0]; return x ? x.pool + '|' + fmtNum(x.tickH, 1) : 'none'; })());
    add('Magnetic break: +100% status duration gives 12 ticks', 12, (brk(300000, 1, null, { effects: [{ stat: 'statusDuration', value: 1, k: 1 }] }).magBreaks[0] || {}).ticks, 1e-9);
    add('Magnetic break: no Magnetic stacks, no break damage', 0, brk(300000, 0).magBreaks.length);
    add('Magnetic break in Auto mode: a first shot that breaks the shields counts its own proc (k = 1, as mag-n1-M300k)', '1|2000|1000.5|6', brkOf(calc({ attack: { damage: { Magnetic: 1e6 }, sc: 1, fr: 1 }, enemy: grn({ auto: true, shield: 300000, health: 1e9 }) })));
    /* 15,000 shields, 1 typed stack: Impact 10,000 is 30,000 on Grineer shields, so half the hit (7,500) goes to health; D = 100, ticks 50.5 */
    const brkKill = (health) => calc({ attack: { damage: { Impact: 10000 }, sc: 0, fr: 0.1 }, enemy: grn({ shield: 15000, health, stacks: { magnetic: 1 } }) });
    add('Magnetic break in the kill: overflow 7,500 + hit 100 + first tick 50.5 kill 7,650 health with the breaking shot; 7,750 dies to the tick 2 s later', '1|0|1|2', [brkKill(7650).shotsToKill, brkKill(7650).ttk, brkKill(7750).shotsToKill, brkKill(7750).ttk].map((x) => fmtNum(x, 6)).join('|'));
    add('Magnetic break: the breakdown names it with its stacks and the lab source', true, brk(300000, 4).trace.some((x) => /Magnetic break \(U45 lab, FINDINGS4; FORMULAS F41\): the shields \(max 300,?000\) break at .* with 4 Magnetic stacks/.test(x)));
    add('Magnetic break: no setting left to turn it off (engage.unverifiedMagneticBreak is gone)', 1, brk(300000, 1, null, { engage: { unverifiedMagneticBreak: false } }).magBreaks.length);
    /* Cold (FINDINGS4 §5): +0.10, then +0.05 per stack to +0.50 at 9 stacks; the next proc freezes (+1.0, stack 10 here); Overguard holds 4 */
    const coldHit = (stacks, en) => calc({ attack: { damage: { Slash: 1000, Cold: 9000 }, cc: 1, cd: 2 }, cond: { quantize: false }, enemy: Object.assign(grn({ column: 'Tenno', faction: 'Anarchs', stacks: { cold: stacks } }), en || {}) }).perShotHp;
    add('u45-cold-crit-1stack: Slash 1000 + Cold 9000, CC 1, CD 2, 1 Cold stack: 21000 (measured 21005)', 21005, coldHit(1), 6);
    add('u45-cold-crit-8stack: 8 Cold stacks: CD 2.45, 24500 (measured 24505)', 24505, coldHit(8), 6);
    add('u45-cold-crit-9stack: 9 Cold stacks: CD 2.5, 25000 (measured 25005, never 25505)', 25005, coldHit(9), 6);
    add('u45-cold-frozen: the proc after 9 stacks freezes: CD 3.0, 30000 (measured 30005)', 30005, coldHit(10), 6);
    add('u45-cold-og-cap4: with Overguard up the crit bonus stops at 4 stacks: 22500 (measured 22505)', 22505, calc({ attack: { damage: { Slash: 1000, Cold: 9000 }, cc: 1, cd: 2 }, cond: { quantize: false }, enemy: ogG({ column: 'Tenno', faction: 'Anarchs', stacks: { cold: 10 } }) }).perShotOg, 6);
    add('Cold: 9 stacks then frozen (10 here); the old 9-stack setting is gone', '10|1|false|false', (() => { const r = calc({ enemy: { stacks: { cold: 10 } } }); return [r.coldCap, r.cdAbs, 'coldCap' in defaultState().eng, !!FIELDS['eng.coldCap']].join('|'); })());
    add('u45-bleed-with-cold: bleed seed takes the Cold crit bonus: 0.35 x (1000 x 2.35 + 1) = 822.85 (measured 823)', 823, calc({ attack: { damage: { Slash: 1000 }, cc: 1, cd: 2, forced: ['Slash'] }, cond: { quantize: false }, enemy: { stacks: { cold: 6 } } }).status.find((x) => x.type === 'Slash').tick, 0.5);
    add('Steel Path is labelled provisional in the breakdown', true, calc({ enemy: { steelPath: true } }).trace.some((x) => /Steel Path \+100 levels, x2\.5 health and shields \(provisional/.test(x)));
  }

  /* ---- Update 45 weapons and enemies from research/u45-extra.json ---- */
  if (IDX.weapon.size && DATA.enemies.length) {
    const u45 = ['primary|Vondar', 'melee|Dabormu', 'melee|Rain & Shine', 'secondary|Corecracker'];
    add('U45 data: Vondar, Dabormu, Rain & Shine and Corecracker are in the weapon list', '', u45.filter((k) => !IDX.weapon.get(k)).join(', '));
    /* enemies.json merged by tools/merge_enemies.cjs: U45 lab > lab census > Underframe presets (game export) > wiki */
    {
      const enOf = (k) => IDX.enemy.get(k);
      const atL = (k, L, sp) => { const e = enOf(k); return e ? scaleEnemy(enemyFromData(e), { level: L, steelPath: !!sp }) : null; };
      const nc = enOf('Narmer Crewman|Narmer');
      add('Data u45-level-narmer-L1: Narmer Crewman 90 health, 120 shield on the Corpus curves (lab, re-read in pass 4)', '90|120|corpus|corpus|lab4', nc ? [nc.health, nc.shield, nc.healthGroup, nc.shieldGroup, nc.statsFrom].join('|') : 'missing');
      add('Data u45-level-narmer-L100-maxHp/maxSh: Narmer Crewman at level 100: 15,208 health, 8,007 shield', '15208|8007', (() => { const r = atL('Narmer Crewman|Narmer', 100); return r ? Math.round(r.health) + '|' + Math.round(r.shield) : 'missing'; })());
      add('Data u45-level-narmerbombard-L50: Narmer Bombard base level 4, 15,375 health and 2,531 armour at level 50', '4|15375|2531', (() => { const r = atL('Narmer Bombard|Narmer', 50); return r ? enOf('Narmer Bombard|Narmer').baseLevel + '|' + Math.round(r.health) + '|' + Math.round(r.armor) : 'missing'; })());
      add('Data u45-level-narmerlancer-L100: Narmer Lancer stays on the Grineer curves: 29,449 health', 29449, (atL('Narmer Lancer|Narmer', 100) || {}).health, 1.5);
      add('Data u45-level-narmerosprey-L1-maxSh: Narmer Shield Osprey 35 health, 25 shield (wiki had 50)', '35|25', (() => { const e = enOf('Narmer Shield Osprey|Narmer'); return e ? e.health + '|' + e.shield : 'missing'; })());
      add('Data u45-level-archonamar-L50: Archon Amar (ArchonAmarAgent) 18,000 health, 350 armour: 666,270 health and 1,938 armour at level 50', '666270|1938', (() => { const r = atL('Archon Amar (ArchonAmarAgent)|Narmer', 50); return r ? Math.round(r.health) + '|' + Math.round(r.armor) : 'missing'; })());
      add('Data u45-level-tausentient / dazannah: Drowner Soldato 175/200/25 and Dazannah Archer 100/35 carry their lab agents', '175|200|25|100|35|true', (() => { const a = enOf('Drowner Soldato|Tau Sentient'), b = enOf('Dazannah Archer|Dazannah'); return a && b ? [a.health, a.shield, a.armor, b.health, b.armor, /TscSoldato/.test(a.agent) && /DaxArcher/.test(b.agent)].join('|') : 'missing'; })());
      add('Data: base level offsets Commander 3, Brachiolyst 10 (XREF-sim)', '3|10', [(enOf('Commander|Grineer') || {}).baseLevel, (enOf('Brachiolyst|Sentient') || {}).baseLevel].join('|'));
      /* verification gate (tools/unverified.json): only measured units get their own curves; the Corpus curves inferred for unmeasured Narmer units are held back */
      add('Data: the Narmer units on the Corpus curves are the measured ones (lab Crewman, Disc MOA, Shield Osprey; census curve fit Narmer Militant)', 'Narmer Crewman, Narmer Disc MOA, Narmer Militant, Narmer Shield Osprey', DATA.enemies.filter((e) => e.faction === 'Narmer' && e.healthGroup === 'corpus').map((e) => e.name).sort().join(', '));
      add('Data, unverified: an unmeasured Narmer unit with a Corpus agent keeps the Grineer curves (Narmer Corpus Tech)', 'grineer|grineer', (() => { const r = atL('Narmer Corpus Tech|Narmer', 50); return r ? r.healthGroup + '|' + r.shieldGroup : 'missing'; })());
      add('Data: every unit curve group is a curve the engine has', '', DATA.enemies.filter((e) => (e.healthGroup && !HEALTH_CURVES[e.healthGroup]) || (e.shieldGroup && !SHIELD_CURVES[e.shieldGroup])).map((e) => e.name).join(', '));
      add('Data: no two enemies share name and faction', '', (() => { const seen = new Set(), d = []; for (const e of DATA.enemies) { const k = e.name + '|' + e.faction; if (seen.has(k)) d.push(k); seen.add(k); } return d.join(', '); })());
      add('Data: every merged record names its source (lab, census, underframe) and keeps the wiki values it replaced', '', DATA.enemies.filter((e) => (e.wiki && !e.statsFrom) || (e.added && !e.statsFrom && e.added !== 'lab')).map((e) => e.name).join(', '));
      add('Data: Underframe presets added the units the wiki lacks (more than 1,000 enemies in all)', true, DATA.enemies.length > 1000 && DATA.enemies.some((e) => e.added === 'underframe'));
      add('Data: Underframe faction spellings are folded into the app\'s (no zariman, infested, orokin or Spectral Thrax faction)', '', DATA.enemies.filter((e) => ['zariman', 'infested', 'orokin', 'Spectral Thrax'].includes(e.faction)).map((e) => e.name).join(', '));
      add('Innate Overguard (Thrax): base x the Overguard curve without Eximus, none when the field is absent', '15|0', [scaleEnemy({ faction: 'Zariman', baseLevel: 1, health: 100, innateOverguard: 15 }, { level: 1 }).overguard, scaleEnemy({ faction: 'Zariman', baseLevel: 1, health: 100 }, { level: 1 }).overguard].join('|'));
      add('Data: Thrax Centurion has innate Overguard', true, (enOf('Thrax Centurion|Zariman') || {}).innateOverguard > 0);
      /* final lab census (u45lab enemies-census.json, FINDINGS3): levels 1 / 50 / 100 from census.jsonl */
      const lvl = (k, L) => { const r = atL(k, L); return r ? Math.round(r.health) + '|' + Math.round(r.shield) : 'missing'; };
      add('Data FINDINGS3: Narmer Militant (faction Narmer) is on the Corpus health curve: 50,692 at level 100', '50692|0', lvl('Narmer Militant|Narmer', 100));
      add('Data FINDINGS3: Amalgam Kucumatz (a Narmer unit) on the Corpus curves: 84,486 health, 6,672 shield at level 100', '84486|6672', lvl('Amalgam Kucumatz|Corpus Amalgam', 100));
      add('Data FINDINGS3: Archon Amar (damageable phase) on the default curve: 3,233,820 at level 100', 3233820, (atL('Archon Amar (damageable phase)|Narmer', 100) || {}).health, 3233820 * 5e-4);
      add('Data FINDINGS3: Charger and Corrupted Heavy Gunner at level 100: 35,298 and 167,050', true, (() => { const a = atL('Charger|Infested', 100), b = atL('Corrupted Heavy Gunner|Orokin', 100); return !!a && !!b && Math.abs(a.health - 35298) < 20 && Math.abs(b.health - 167050) < 90; })());
      add('Data FINDINGS3: Penta Ranger health on the Grineer curve: 29,449 at level 100', 29449, (atL('Penta Ranger|Corpus', 100) || {}).health, 29449 * 5e-4);
      add('Data FINDINGS3 factions: Syzygy units Infested; Ranger, Penta Ranger, The Raptor and The Hyena Pack Corpus', '', ['Syzygy Prod Crewman|Infested', 'Syzygy Attack Drone|Infested', 'Ranger|Corpus', 'Penta Ranger|Corpus', 'The Raptor|Corpus', 'The Hyena Pack|Corpus'].filter((k) => !enOf(k)).join(', '));
      add('Data FINDINGS3: a faction correction keeps the old curves unless the census fitted them (Syzygy on the Corpus curves)', 'corpus|corpus', (() => { const e = enOf('Syzygy Prod Crewman|Infested'); return e ? e.healthGroup + '|' + e.shieldGroup : 'missing'; })());
      add('Data FINDINGS3 census: Acolyte 2,500 health, 1,500 shield (Underframe 3,500 / 500)', '2500|1500', (() => { const e = enOf('Acolyte|Zariman'); return e ? e.health + '|' + e.shield : 'missing'; })());
      add('Data FINDINGS3 census: Thumpers 1.5 x Underframe: Tusk Thumper 13,500, Bull 18,000, Doma 22,500, Narmer Doma 22,500', '13500|18000|22500|22500', ['Tusk Thumper|Grineer', 'Tusk Thumper Bull|Grineer', 'Tusk Thumper Doma|Grineer', 'Narmer Thumper Doma|Narmer'].map((k) => (enOf(k) || {}).health).join('|'));
      add('Data FINDINGS4: Scavenger Drones spawn with 25 shield (the census 925 caught a random jump), Vivisect / Armaments / Sentient Research Director 0 shield', '25|25|0|0|0', ['Scavenger Drone|Corpus', 'Narmer Scavenger Drone|Corpus', 'Vivisect Director|Corpus', 'Armaments Director|Corpus', 'Sentient Research Director|Corpus'].map((k) => (enOf(k) || {}).shield).join('|'));
      /* lab pass 4 (research/lab4.json, FINDINGS4) */
      const ex = (k) => { const e = enOf(k + '|Grineer'); return e ? [e.health, e.shield, e.armor].join('/') : 'missing'; };
      add('Data FINDINGS4: Executioners (non-event agents read the same as the event ones): Garesh, Reth, Nok, Dok Thul, Dhurnam, Gorth', '175/600/100 125/350/50 125/500/100 125/500/75 400/600/225 250/800/250', ['Garesh', 'Reth', 'Nok', 'Dok Thul', 'Dhurnam', 'Gorth'].map((x) => ex('Executioner ' + x)).join(' '));
      add('Data FINDINGS4: Harkonar, Zura and Vay Molta are the Sniper, Beastmaster and Jetpack agents the wiki names', '100/500/50 125/500/50 225/750/150', ['Harkonar', 'Zura', 'Vay Molta'].map((x) => ex('Executioner ' + x)).join(' '));
      add('Data FINDINGS4: armour read above the floor: Tusk Reaver, Ghoul Devourer, Lt Lech Kril 50; Acolyte 50', '50|50|50|50', ['Tusk Reaver|Grineer', 'Ghoul Devourer|Grineer', 'Lt Lech Kril|Grineer', 'Acolyte|Zariman'].map((k) => (enOf(k) || {}).armor).join('|'));
      add('Data FINDINGS4: Tusk Reaver armour reads 209 / 373 / 682 at levels 41 / 61 / 101', '209|373|682', [41, 61, 101].map((L) => Math.round((atL('Tusk Reaver|Grineer', L) || {}).armor)).join('|'));
      add('Data FINDINGS4: Drowner Brachiolyst armour 20 scales from its base level 10 (the lab\'s level 11 fits the reads worse): 255 / 347 / 431 at 101 / 151 / 201', 'none|255|347|431', (() => { const e = enOf('Drowner Brachiolyst|Tau Sentient'); return e ? [e.armorBaseLevel || 'none'].concat([101, 151, 201].map((L) => Math.floor(atL('Drowner Brachiolyst|Tau Sentient', L).armor))).join('|') : 'missing'; })());
      add('Armour base level: armour scales from armorBaseLevel, health from baseLevel', true, (() => { const a = scaleEnemy({ faction: 'Grineer', baseLevel: 10, armorBaseLevel: 11, health: 100, armor: 20 }, { level: 101 }), b = scaleEnemy({ faction: 'Grineer', baseLevel: 11, health: 100, armor: 20 }, { level: 101 }), c = scaleEnemy({ faction: 'Grineer', baseLevel: 10, health: 100, armor: 20 }, { level: 101 }); return a.armor === b.armor && a.health === c.health && a.armor < c.armor; })());
      add('Data FINDINGS4: Kuva Trokarian innate Overguard 2 from level 1 reads 117 / 4011 / 18845 / 25023 / 36918 at levels 15 / 35 / 55 / 75 / 115', '2|117|4011|18845|25023|36918', (() => { const e = enOf('Kuva Trokarian|Kuva Grineer'); return e ? [e.innateOverguard].concat([15, 35, 55, 75, 115].map((L) => Math.round(atL('Kuva Trokarian|Kuva Grineer', L).overguard))).join('|') : 'missing'; })());
      add('Data FINDINGS4: Narmer Thumper Bull and Doma on the default health curve; Mutalist Cannon Battery has no shield (its flat 100 two seconds after spawn is not modelled)', 'murmur|murmur|0', [(enOf('Narmer Thumper Bull|Narmer') || {}).healthGroup, (enOf('Narmer Thumper Doma|Narmer') || {}).healthGroup, (enOf('Mutalist Cannon Battery|Infested') || {}).shield || 0].join('|'));
      add('Data: every lab pass 4 record names its source', '', DATA.enemies.filter((e) => e.statsFrom === 'lab4' && !(e.health > 0)).map((e) => e.name).join(', '));      add('Data: a census row of another agent with the same name is not merged (Battalyst 1,150, not the Guilt Battalyst 500; Gruzzling 5,000)', '1150|5000', [(enOf('Battalyst|Sentient') || {}).health, (enOf('Gruzzling|The Murmur') || {}).health].join('|'));
    }
    const soldato = DATA.enemies.find((e) => e.name === 'Drowner Soldato' && e.faction === 'Tau Sentient');
    add('U45 data: Drowner Soldato is a Tau Sentient', true, !!soldato);
    if (soldato) {
      const bad = [];
      for (const k of u45) {
        const w = IDX.weapon.get(k);
        if (!w) continue;
        for (const a of attackModels(w)) {
          const r = calculate(testModel({ weapon: { name: w.name, slot: w.slot, class: w.class, isMelee: w.slot === 'melee', isBow: false, magazine: w.magazine || 0, reload: w.reload || 0 }, attack: a, enemy: enemyFromData(soldato) }));
          if (!(Number.isFinite(r.perShotHp) && r.perShotHp > 0)) bad.push(w.name + ' / ' + a.name);
        }
      }
      add('U45 data: every attack of the four new weapons does damage to a Drowner Soldato', '', bad.join(', '));
    }
    const vo = IDX.weapon.get('primary|Vondar'), voA = vo ? attackModels(vo)[0] : null;
    add('U45 data: Vondar normal attack is 128 per pellet (102.4 Impact, 25.6 Puncture), 6 pellets', '128|6', voA ? [Object.values(voA.damage).reduce((s, v) => s + v, 0), voA.ms].join('|') : '');
    const scShot = (k) => { const w = IDX.weapon.get(k), a = w ? attackModels(w)[0] : null; return a ? (a.sc * a.ms).toFixed(3) : ''; };
    add('E35 data: shotgun status chance is stored per pellet: Hek 0.107 x 7, Sobek 0.162 x 5, Strun 0.05 x 12 = 0.749, 0.810, 0.600 for the shot', '0.749|0.810|0.600', ['primary|Hek', 'primary|Sobek', 'primary|Strun'].map(scShot).join('|'));
    const newEn = DATA.enemies.filter((e) => e.faction === 'Tau Sentient' || e.faction === 'Dazannah');
    add('U45 data: 27 Tau Sentient and Dazannah enemies', 27, newEn.length);
    add('U45 data: each uses its own damage column (the Bloom Drone takes neutral damage)', '', newEn.filter((e) => enemyFromData(e).column !== (e.name === 'Bloom Drone' ? 'Tenno' : canonFaction(e.faction))).map((e) => e.name).join(', '));
    add('U45 data: every one has a head value (1 where the unit has no head)', '', newEn.filter((e) => e.head == null).map((e) => e.name).join(', '));
  }

  /* ---- Breakdown: rifle, shotgun, melee, AoE and Tau weapons against Grineer, Corpus, Infested, Tau Sentient and an Eximus, at levels 1 and 100 and on the Steel Path ---- */
  {
    const keepS = S, kl = last, km = lastModel, kc = calcError;
    const weapons = [['primary|Braton Prime', 0, ['Serration', 'Split Chamber', 'Point Strike', 'Vital Sense', 'Infected Clip', 'Cryo Rounds']], ['primary|Hek', 0, []], ['melee|Skana', 0, []], ['primary|Ogris', 1, []], ['primary|Haalvu', 0, []]];
    const enemies = [['Heavy Gunner|Grineer', false], ['Crewman|Corpus', false], ['Charger|Infested', false], ['Drowner Soldato|Tau Sentient', false], ['Heavy Gunner|Grineer', true]];
    const levels = [[1, false], [100, false], [100, true]];
    const bad = { render: [], timeline: [], levels: [], pools: [], marks: [] };
    const dump = [];
    let count = 0;
    try {
      for (const [wk, ai, mods] of weapons) {
        if (!IDX.weapon.get(wk)) { bad.render.push(wk + ' missing'); continue; }
        for (const [ek, exi] of enemies) {
          const ed = IDX.enemy.get(ek);
          if (!ed) { bad.render.push(ek + ' missing'); continue; }
          for (const [lv, sp] of levels) {
            const tag = wk.split('|')[1] + ' / ' + ek.split('|')[0] + (exi ? ' Eximus' : '') + ' / L' + lv + (sp ? ' SP' : '');
            S = defaultState();
            S.weapon = wk; S.attack = ai;
            mods.forEach((n, i) => { S.slots[i] = newSlot(n); });
            S.enemy = Object.assign({}, S.enemy, enemyFromData(ed), { level: lv, sp, exi });
            const r = solve(); last = r.res; lastModel = r.model; calcError = '';
            const html = VIEWS.get('breakdown').render();
            count++;
            const text = html.replace(/<[^>]+>/g, ' ');
            if (!/Enemy at level/.test(text) || !/Kill timeline/.test(text) || !/Time to kill by level/.test(text) || /NaN|undefined|\[object/.test(text)) bad.render.push(tag);
            const res = r.res, tl = res.timeline;
            if (res.ttk != null) {
              const lastP = tl.points[tl.points.length - 1];
              if (!lastP || Math.abs(lastP.t + res.travel - res.ttk) > 1e-6 || lastP.hp !== 0 || lastP.shot !== res.shotsToKill) bad.timeline.push(tag);
              const kinds = tl.marks.map((x) => x.kind);
              if (kinds[kinds.length - 1] !== 'kill' || (res.enemy.shield > 0 && kinds.indexOf('shield') < 0 && !res.rows.some((x) => x.type === 'Toxin')) || (res.enemy.overguard > 0 && kinds.indexOf('overguard') < 0)) bad.marks.push(tag + ' [' + kinds.join(',') + ']');
            }
            const lr = insightLevels(r.model, [1, 100]).find((x) => x.selected);
            if (!lr || lr.ttk !== res.ttk || lr.hp !== res.enemy.health) bad.levels.push(tag);
            const pr = insightPools(res, r.model).rows;
            const hpRow = pr.find((x) => x.key === 'health');
            if (!hpRow || hpRow.scaled !== res.enemy.health || (res.enemy.shield > 0) !== pr.some((x) => x.key === 'shield') || (res.enemy.overguard > 0) !== pr.some((x) => x.key === 'overguard')) bad.pools.push(tag);
            dump.push({ tag, perShot: res.perShotHp, burst: res.burstDPS, sust: res.sustDPS, dot: res.dotDps, hp: res.enemy.health, sh: res.enemy.shield, og: res.enemy.overguard, armor: res.enemy.armor, net: res.netArmor, ttk: res.ttk, shots: res.shotsToKill, marks: tl.marks.map((x) => x.kind + '@' + fmtNum(x.t, 2)).join(' ') });
          }
        }
      }
    } finally { S = keepS; last = kl; lastModel = km; calcError = kc; }
    window.__breakdownDump = dump;
    add('Breakdown: ' + count + ' scenarios (5 weapons x 5 enemies x level 1, 100 and Steel Path) render the enemy, timeline and level sections with no NaN', '', bad.render.join('; '));
    add('Breakdown: the timeline ends at the kill (time + travel = time to kill, health 0, shots to kill)', '', bad.timeline.join('; '));
    add('Breakdown: the timeline marks end with the kill and name the shield and Overguard breaks', '', bad.marks.join('; '));
    add('Breakdown: the selected row of the level table is the result shown (same time to kill and health)', '', bad.levels.join('; '));
    add('Breakdown: the pool table has exactly the pools the enemy has, health as scaled', '', bad.pools.join('; '));
  }
  /* ---- Breakdown: the timeline and level helpers on small fixtures ---- */
  {
    const sh = testModel({ attack: { damage: { Impact: 100 }, fr: 1 }, enemy: { health: 250, shield: 150, faction: 'Corpus', column: 'Tenno' } }), shr = calculate(sh), stl = insightTimeline(shr, sh, 10);
    add('Timeline: shield 150 then health 250 at 100 per shot: shield gone by shot 2 at 1 s, kill by shot 4 at 3 s', 'shield@1/2|kill@3/4', shr.timeline.marks.map((x) => x.kind + '@' + x.t + '/' + x.shot).join('|'));
    add('Timeline: the first row is shot 1 with 50 shield left, the last the kill', '1|50|250|4|0', stl ? [stl.rows[0].shot, stl.rows[0].sh, stl.rows[0].hp, stl.rows[stl.rows.length - 1].shot, stl.rows[stl.rows.length - 1].hp].join('|') : 'none');
    const long = testModel({ attack: { damage: { Impact: 1 }, fr: 10 }, enemy: { health: 5000 } }), lr = calculate(long);
    add('Timeline: a 5,000-shot fight is thinned to at most 241 points, the last one the kill', true, lr.timeline.points.length <= 241 && lr.timeline.points[lr.timeline.points.length - 1].shot === 5000);
    const rl = testModel({ weapon: { name: 'T', slot: 'primary', isMelee: false, magazine: 2, reload: 2 }, attack: { damage: { Impact: 100 }, fr: 1 }, enemy: { health: 450 }, engage: { reloads: true } }), rlr = calculate(rl);
    add('Timeline: the first reload is marked after the last shot of the magazine', 'reload@2', rlr.timeline.marks.filter((x) => x.kind === 'reload').map((x) => x.kind + '@' + x.shot).join(''));
    const og = testModel({ attack: { damage: { Impact: 100 }, fr: 1 }, enemy: { health: 100, faction: 'Zariman', column: 'Tenno', innateOverguard: 150 } }), ogr = calculate(og);
    add('Timeline: innate Overguard 150 breaks on shot 2, the kill comes on shot 3', 'overguard@2|kill@3', ogr.timeline.marks.map((x) => x.kind + '@' + x.shot).join('|'));
    const lv = insightLevels(testModel({ enemy: { health: 100, faction: 'Grineer', column: 'Grineer', level: 50 } }), [1, 100]);
    add('Levels: rows for 1, 50 and 100, each without and with the Steel Path, the selected one marked', '1N 1Y 50N* 50Y 100N 100Y', lv.map((x) => x.level + (x.steelPath ? 'Y' : 'N') + (x.selected ? '*' : '')).join(' '));
    add('Levels: Steel Path is 100 levels higher and x2.5 health', true, lv[1].effective === 101 && Math.abs(lv[1].hp / scaleEnemy({ faction: 'Grineer', health: 100, baseLevel: 1 }, { level: 101 }).health - 2.5) < 1e-9);
    const pm = testModel({ enemy: { health: 300, armor: 500, baseLevel: 8, faction: 'Grineer', column: 'Grineer', level: 100, statsFrom: 'census' } }), pp = insightPools(calculate(pm), pm);
    add('Pools: health on the Grineer curve, armor with its net value, source named', 'Grineer health|true|true', [pp.rows[0].curve, pp.armor && pp.armor.net > 0, /^Base stats from the Update 45 lab census/.test(pp.notes[0])].join('|'));
  }
  return out;
}
window.__selfTest = selfTest;
