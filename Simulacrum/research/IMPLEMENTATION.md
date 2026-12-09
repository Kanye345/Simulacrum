# Implementation brief: every buff in the calculator

The research in this folder is complete and checked: arcanes.json (145), incarnon.json (509), abilities.json (249),
other.json (263), mods-audit.json (206). Each has a `*-notes.md` with caveats. SCHEMA.md defines the format; the
research files also use a few extra keys, listed at the end. Implement ALL of it. Every entry must be selectable
in the UI, and every stat must change the numbers exactly as below. Entries whose effects are only `info` are shown
as "not modelled" with their wiki text.

## 1. Data pipeline (Perl, reproducible)

Write `tools/merge_research.pl` that runs after `tools/convert.pl` and writes into `site/data/`:
- `mods.json`: apply `mods-audit.json`. For a mod already present, replace its `effects` with the audit's (keep
  description). Add missing mods, including the 73 weapon-specific augments. Restrict augments to their weapon:
  find the weapon from the Lua (`Module_Mods_data.lua` fields such as Incompatible/compat tags) or from the augment's
  wiki text, and store `weapons: [names]`. Also add companion weapon mods: Lua Type `Claws` mods for beast claw
  weapons. Sentinel/robotic weapons accept normal Rifle/Shotgun/Pistol/Melee mods except those whose
  IncompatibilityTags contain SENTINEL_WEAPON. Check the weapons' CompatibilityTags in the weapon modules and
  implement the real rule you find.
- `buffs.json`: arcanes.json + abilities.json + other.json, one array. Dedupe by name against mods.json: weapon mods
  stay in mods.json. Keep set bonuses (source `set`) even when the set's pieces are mods. Keep every field the UI or
  engine needs; drop `variantsRaw`.
- `incarnon.json`: incarnon.json as is, minus `variantsRaw`.
- Keep `site/data/arcanes.json` only if still used; otherwise stop generating it and remove the old arcane UI.
Validate every output with JSON::PP and print counts.

## 2. Engine rules (pure functions; extend the existing engine, keep every existing self-test passing)

Notation: B_t is the weapon's base damage by type, B = sum(B_t). The selected buffs contribute to the pools below.
Values are fractions unless noted. Scaled values: `scaling: "strength"` means value x caster strength.
`scaling: "stacks"` means value x stacks (user input, capped at maxStacks). `scaling: "combo"` means value x
(comboMult - 1). `variable: true` means a slider from 0 to the value. Variant references ("X", "Y") resolve from
`variants[selectedWeaponName]`.

Damage, in order:
1. `flatBase` (number): F = sum. B'_t = B_t x (1 + F / B). This is Incarnon base damage; it keeps the damage split.
2. Base multiplier: S = B' x (1 + sum(base)) + B x coBonus. coBonus is the per-status bonus (Condition Overload,
   Galvanized, `coPerStatus`) x unique statuses. Per the wiki, it applies to the ORIGINAL base B only, not to
   flatBase. Distribute S over types in proportion to B'_t.
3. `physical:<T>` adds B'_t x (1 + sum(base)) x bonus. `element:<T>` combines by mod slot order as today, with
   buff/arcane elements considered after mods and before innate. `elementAdd:<T>` adds S x value as its own type
   and never combines.
4. Quantize (existing toggle).
5. Faction: x (1 + sum(faction) + sum(faction:<F> matching the enemy's faction column)). Roar is in this pool.
6. Separate multipliers: x product(1 + mult_i). Eclipse, Parasitic Link, Overdriver, Vauban passive, etc.
   `abilityDamage` is ignored for weapons (list it as not modelled).
7. `heavyDamage`, `slamDamage`, `finisherDamage`: extra multiplier x (1 + sum) only on that attack kind.
   Heavy = the selected heavy attack.

Critical:
- CCbase = weapon CC + sum(baseCC).
- CC = CCbase x (1 + sum(cc) + sum(ccCombo) x (combo-1) + (weak point hit ? sum(ccWeakPoint) : 0) + (slide attack ? slideCC : 0)) x (body hit && ccBodyshotMult ? ccBodyshotMult : 1) + sum(ccAbs) + (head ? sum(ccAbsHeadshot) : 0) + Puncture stacks.
- CDbase = weapon CD + sum(baseCD).
- CD = CDbase x (1 + sum(cd)) x product(cdMult) + sum(cdAbs) + Cold stacks.
- `critTierUp` p (Vigilante): average crit multiplier = 1 + (CC + p x min(1, CC)) x (CD - 1). Show enhanced tiers in the tier table.

Multishot and rate:
- MS = baseMS x (1 + sum(ms)).
- `multishotShotMult` m: per-shot damage factor = 1 + (MS - 1) x (1 + m), instead of MS.
- Fire rate pool = sum(fr) + (melee ? sum(attackSpeed) : 0).
- reload, mag, `magFlat` (added to the magazine after the % bonus), chargeTime, ammoEfficiency (shots per mag = mag / (ammoCost x (1 - eff)), capped).
- `punchThrough`: info.

Status:
- SC = (weapon SC + sum(baseSC)) x (1 + sum(sc) + sum(scCombo) x (combo-1)) + sum(scAbs) + Tau stacks + sum(statusVuln).
- statusDuration as today.
- `statusDamage` (additive pool) and `statusDamage:<T>` multiply DoT ticks.
- `forcedProc:<T>` chance per hit, and `slashOnCrit`, are added to proc rates.

Headshot:
- HS = (enemy head multiplier or 3) + sum(weakPoint); if `headshotMult` is present, apply it as its description says.

Melee:
- `combo` adds to the combo multiplier. `initialCombo` adds hits. comboDuration and heavyEfficiency are shown in stats.

Extra hits:
- `extraHit:<T>` is a separate instance = value x (full hit after faction, multipliers and crit), of type T, with faction applied again (Xata's Whisper rule). Use the existing Xata code path for all of them. `extraHit:Weapon` uses the weapon's own type mix.

Enemy (target `enemy`):
- Vulnerability: x product(1 + vuln_i) x (1 + sum(vulnAdd)) x (1 + vuln:<T>) on matching types. Applies to health, shields and Overguard, and to DoT ticks.
- Armor: netArmor = max(0, (A - sum(armorStripFlat)) x max(0, 1 - sum(armorStrip) - corrosiveProjection) x (1 - corrosive%) x (1 - heat%)).
- `corrosionMaxStacks` n raises the Corrosive cap to 10 + n stacks, each extra stack +6%, capped at 100%.

Strength:
- self strength = (1 + sum(strength from selected mods, shards, arcanes)) x product(1 + strengthMult).
- Show it with an editable base field "Ability strength (%)" (already exists) plus the computed bonus.
- An "Ally caster strength (%)" field is used for entries the user marks as cast by an ally.
- Every ability entry gets a caster switch, Me or Ally.

Scope:
- `appliesTo` filters entries by the selected weapon's slot and class (rifle, shotgun, pistol, bow, sniper, beam, thrown, archgun, archmelee, companion, kitgun, zaw).
- Entries for amp/operator/exalted (and kitgun/zaw when no such weapon is selected) are shown greyed with "does not apply to this weapon".
- `excludes` removes classes.

Conditions:
- An entry with `conditional` gets an "active" toggle.
- An effect with its own `condition` gets its own toggle.
- Chance-based triggers (`chance`) are treated as active when toggled on; show the chance.

Incarnon (incarnon.json):
- When the selected weapon is in some entry's `variants`, show an Incarnon panel: per evolution tier, a radio group "None / perk A / perk B / ...".
- Effects apply by `mode`: "incarnon" only when the selected attack is the Incarnon Form attack (attack name contains "Incarnon"), "normal" only otherwise, "both" always.
- `incarnonFormStats` (melee Evo I) applies when the melee weapon's Incarnon form is on (add a toggle).
- Evo I entries are info.

Formula trace:
- List each pool with its contributing buff names and values, so every number can be audited.

## 3. UI

- Replace the old fixed Roar/Eclipse/Xata/Vex controls and the old arcane pickers with a "Buffs" section of tabs:
  - Warframe abilities: grouped by Warframe; includes passives, augments and the Helminth versions.
  - Enemy debuffs
  - Arcanes: by type. Note the usual slots: 2 Warframe arcanes, 1 weapon arcane, 1 Kitgun/Zaw. Warn when exceeded, don't block.
  - Incarnon: auto for the selected weapon.
  - Other: Auras (count 1-4 squad members), Archon shards (count 1-5 per option, normal or Tauforged), Mod sets (pieces), Companions, Focus, Decrees, Blessings and mission buffs.
- Keep the custom modifier rows.
- One search box across all buffs.
- Groups render only when opened. Search shows at most 100 results. Never render more than about 300 rows at once.
- Each row has:
  - checkbox, name, a one-line effect summary
  - a stacks input where relevant, a slider where `variable`, and an editable value override
  - the condition text and a wiki link
  - "not modelled" text where relevant
- Results get an "Active buffs" chip list with remove buttons and a "Clear all".
- Persist selections in localStorage, with try/catch.
- Keep the existing look; keep fonts and sizes within the existing four sizes.
- Every value from data is text (textContent), never markup.

## 4. Tests (add to window.__selfTest, through the real engine)

- Roar 50% + Primed Bane 55% are additive: x2.05.
- Eclipse 200% and Parasitic Link 25% are multiplicative: x3 x1.25.
- Arcane Avenger is flat: 12% base, 150% cc mods, +45% = 75%.
- Arcane Crepuscular is flat crit damage: 2.0 x (1 + 1.2) + 3 = 7.4.
- Vulnerability: Molecular Prime (vuln 1) with Petrify (vulnAdd 0.5) and Jade Judgement (vulnAdd) is x2 x (1 + sum).
- Incarnon Braton Prime Daring Reverie: base 35 + 4 flat; Serration then multiplies 39.
- Galvanized Aptitude with flatBase: the per-status bonus uses B = 35, not 39.
- Corrosion with corrosionMaxStacks 3: 13 stacks = 98% strip.
- Vigilante critTierUp 0.25 at CC 0.5, CD 2: average 1 + (0.5 + 0.125) x 1 = 1.625.
- multishotShotMult 0.6 with MS 1.2: factor 1 + 0.2 x 1.6 = 1.32.
- All existing tests still pass.

## 5. Build

- Update desktop/build.ps1 to embed EVERY `site/data/*.json` file (generic loop, `<script type="application/json" id="data-<name>">`), and the page loader to read any embedded block before falling back to fetch.
- Run tools/convert.pl, then tools/merge_research.pl, then desktop/build.ps1.
- Do not run install.ps1, do not launch the exe or Edge, do not use browsers, do not publish. The coordinator tests.

## Extra keys the research files use (handle them)

- Entry: chance, duration, maxRank, stacking (wiki stacking text: show it), excludes, evolution, mode, variantUnits, incarnonFormStats, variable, rarity.
- Effect: condition, conditional, maxStacks, stackLabel, chance, duration, perStatusType, perProjectile, cap (clamp), formula / derivedFrom / perArmorOver1000 / perEnemyWithinMeters / perMeterRadiusLost / perShell / perPunctureStatus / flatPerStatusProc / extraProjectiles / extraComboCountChance / radiusM / aoeRadiusM / overguardDamageMult / incarnonMultiplier / onlyOnTier / set / flat / per / note / effectNote / element / appliesTo / mode.
  - Where a key needs an input the calculator lacks (enemy count, armor value, distance), add a small input to that buff row, or treat the effect at its stated cap and say so in the row.
  - `value: null` means it depends on another stat: use `formula`/`derivedFrom` if you can compute it, otherwise show it as not modelled.
- appliesTo values: all, amp, archgun, archmelee, bow, companion, exalted, kitgun, melee, operator, pistol, primary, rifle, secondary, shotgun, sniper, thrown, zaw.
- Stats used, all must be handled: abilityDamage, ammoEfficiency, armorStrip, armorStripFlat, attackSpeed, base, baseCC, baseCD, baseSC, cc, ccAbs, ccAbsHeadshot, ccBodyshotMult, ccCombo, ccWeakPoint, cd, cdAbs, cdMult, coPerStatus, comboDuration, corrosionMaxStacks, critTierUp, element:*, elementAdd:*, extraHit:*, faction(:*), finisherDamage, flatBase, forcedProc:*, fr, headshotMult, heavyDamage, heavyEfficiency, info, initialCombo, mag, magFlat, ms, mult, multishotShotMult, physical:*, punchThrough, reload, sc, scAbs, slamDamage, slideCC, statusDamage(:*), statusDuration, statusVuln, strength, strengthMult, vuln, vuln:*, vulnAdd, weakPoint.
