# Implementation brief: melee stances and combos (part 3 of 3)

The user approved this on 2026-12-09 (review item 5 of `research/CALCULATION-LOGIC.md`: "Add stance data"). The data is done: `site/data/stances.json` (written by `tools/convert_stances.pl` from the wiki's Module:Stances/data). Read `research/stances-notes.md` first: it explains every field, the wiki's melee DPS formula, coverage and the class mapping. Parts 1 and 2 (logic fixes, debuffs building up in the kill simulation) are already in the code: keep them working.

## Model

Today a melee "shot" is one hit at 100% at `listed attack speed x (1 + attack speed bonuses)` hits per second. With a stance combo chosen:

- `AS` = modded attack speed = listed attack speed x (1 + bonuses) (unchanged).
- Hits per second = `AS x hitCount / duration` (the combo's hits at its real length `duration / AS`).
- Damage multiplier of an average hit = `directDmg / hitCount` (so damage per second = AS x directDmg / duration x hit damage at 100%, the wiki's Stance-page formula without the Slash-proc term).
- Physical combo bonuses (`typeMult`, e.g. Slash x1.5 on a hit): per physical type, the damage-weighted average factor over the combo (`sum(dmg x count x factor) / sum(dmg x count)`, factor 1 where none), multiplied onto that physical type's damage (the Stance page: "Base Physical x (1 + Stance Physical Bonus) x (1 + Modded Physical Bonus)"). The wiki's DPS formula leaves this out; say in the trace that Simulacrum includes it.
- Forced procs of combo hits (`procs`, wiki names such as "Bleed" = Slash, "Knockdown"/"Ragdoll"... map only the damage status types the engine knows; list the mapping in a comment): forced procs per hit of type t = (number of hits of the combo with that proc, x count) / hitCount; they feed the status and DoT steps like `forcedProc:<t>` (instead of the wiki's flat x2.1 Slash term, which ignores status duration and the real proc rate: say so in the trace).
- Status chance rolls once per hit (as now). The kill simulation and DoT follow from hits per second and the per-hit damage.
- Heavy attacks keep today's model (the heavy-attack combo data mostly has no duration).
- A combo without `duration`, a weapon class without stance data, an Exalted weapon without an entry, arch-melee and companion melee: today's "hit x listed attack speed", and the result says "no combo length in the wiki data: hits at listed attack speed".
- Durations are approximate ("precise to the tenths place"): one sentence in the trace.

## UI and state

- Weapon view, melee weapons only, next to the attack choice: "Stance" (a select of the stances whose `weaponType` matches the weapon's class, plus the weapon's own unique stance where `uniqueToWeapon` names it, plus "None (hits at listed attack speed)") and "Combo" (a select of that stance's combos that have a duration, each shown as `Name (key): x.xx damage per second at attack speed 1`, i.e. directDmg / duration). The Exalted mapping by name: Hysteria = Valkyr Talons, Primal Fury = Iron Staff, Serene Storm = Desert Wind, Ravenous Wraith = Shadow Claws (from the notes).
- Defaults when a melee weapon is chosen: the first stance by name that has at least one combo with a duration (a stance mod, not the stanceless entry, unless only the stanceless one has durations), and its combo with the highest directDmg / duration. A weapon-unique entry overrides only the combos it defines (see notes: it usually defines Heavy only).
- State: `S.melee = { stance, combo }` (strings; reset to the defaults when the weapon changes; old saved states without it get the defaults). Include them in "Copy build" text and the result column's attack line.
- The arsenal (no-enemy) numbers and damage per hit stay per hit at 100%; the combo changes the per-second and kill numbers, and the result shows the combo's average hit multiplier.

## Self-tests

1. A synthetic stance combo with hits [1.0 x1, 2.0 x1], duration 2, a weapon with listed speed 1 and no bonuses: hits/s = 1, average hit multiplier 1.5, damage per second = 1.5 x the 100% hit.
2. Same with +100% attack speed: hits/s 2.
3. `typeMult` Slash 2 on the 2.0 hit, a weapon with only Slash: per-hit Slash factor = (1 + 2 x 2) / 3.
4. A combo hit with a forced Bleed: forced Slash procs per hit = 1 / hitCount.
5. Real data: every stance `weaponType` maps to a melee class in weapons.json or one of the four Exalted names; the default stance of Skana (Sword) has a combo with a duration.
6. "None" gives exactly today's numbers.

Files you may change: `site/js/*.js`, `site/js/views/*.js`, `site/css/**` (only if needed), `site/index.html` (only to load the new data file, the way the other data files are loaded), `desktop/build.ps1` (only if the single-file build must embed `stances.json` like the other data files: check how it embeds them), `research/CALCULATION-LOGIC.md` (mark item 5 FIXED), `README.md`. No changes to data files. No node or python; you cannot open a browser (the main session runs `__selfTest()`); re-read every edit and check bracket balance (checker: `C:/Users/bagos/AppData/Local/Temp/claude/s/867403907317/scratchpad/jslint.pl`, adapt a copy there). Report under 300 words.
