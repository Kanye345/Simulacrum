# Fixups applied to research/abilities-v2-*.json

Applied by hand after the audit (brief: IMPLEMENT-ABILITIES-V2.md, part A). Nothing else in these files was changed.

1. Finisher-only vulnerabilities now use `vuln:Finisher` instead of `vuln` (the engine applies it only while the Finisher condition is on):
   - `augment-banshee-savage-silence` (abilities-v2-A.json)
   - `debuff-baruuk-lull` (A)
   - `augment-excalibur-radiant-finish` (A)
   - `augment-excalibur-umbra-radiant-finish` (A)
   - (Stinkbrain already used `vuln:Finisher`.)
2. `augment-rhino-piercing-roar-puncture` (abilities-v2-D.json): the `ccAbs` 0.25 effect is replaced by `{"stat": "enemyMinStacks:Puncture", "value": 5}`; the enemy Puncture stacks already give the crit bonus, so a separate +25% would count it twice.
3. `ability-citrine-crystallize` (A): `ccAbs` 3 became `ccSet` 3 (Set Critical Chance ignores all other modifiers).
4. `ability-wisp-reservoirs` (D): the `fr` effect now has `"appliesTo": ["primary", "secondary", "archgun"]`, because the calculator adds `fr` to melee attack rate too and melee would otherwise get fire rate and attack speed.
5. Stat check: every effect stat in the four files, with every `{key}` placeholder replaced by each option of its choice, was compared with the stats the engine handles after part C (SUM_STATS, mult, vuln, vuln:<Type>, vuln:Finisher, cdMult, ccSet, statusDamageMult, statusDamage:<Type>, enemyMinStacks:<Type>, convert:<Type>, faction, physical:/element:/elementAdd:/extraHit:/forcedProc:, info, strength, strengthMult, abilityDamage). All of them are handled; no stat had to be changed.
