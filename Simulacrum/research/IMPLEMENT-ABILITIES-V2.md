# Implementation brief: Warframe ability choices, strength scaling and multipliers

The user approved this work. The research is done: `research/abilities-v2-A.json` to `-D.json` (266 entries, all Warframe ability, augment, passive and debuff entries) replace `research/abilities.json` as the source for those entries. Their format is `research/SCHEMA.md` plus the new fields in `research/ABILITY-AUDIT.md` ("New fields you may use"). Read both first.

Files you change: `research/abilities-v2-*.json` (only the fixups in part A), `tools/merge_research.pl`, `site/data/buffs.json` (regenerated), `site/index.html`. Do not change `site/data/mods.json`, `weapons.json`, `enemies.json`, `incarnon.json`, the desktop folder or anything else.

There is no node or python here; perl (with JSON::PP) and PowerShell are available. You cannot run the page; the main session tests it in a browser. A crude JS bracket checker exists: `perl C:/Users/bagos/AppData/Local/Temp/claude/s/298019060307/scratchpad/jslint.pl site/index.html`. Re-read your edits carefully: a syntax error breaks the whole app.

## A. Data fixups (edit the research files, then list each fixup in a new file `research/abilities-v2-fixups.md`)

1. Finisher-only vulnerabilities use the new stat `vuln:Finisher` instead of `vuln`: ids `augment-banshee-savage-silence`, `debuff-baruuk-lull`, `augment-excalibur-radiant-finish`, `augment-excalibur-umbra-radiant-finish` (Stinkbrain already uses it).
2. `augment-rhino-piercing-roar-puncture`: replace the `ccAbs` 0.25 effect with `{"stat": "enemyMinStacks:Puncture", "value": 5}` (the enemy Puncture stacks already give the crit bonus; a separate +25% would count it twice).
3. `ability-citrine-crystallize`: replace `ccAbs` 3 with `ccSet` 3 (the wiki: Set Critical Chance ignores all other modifiers).
4. `ability-wisp-reservoirs`: give the `fr` effect `"appliesTo": ["primary", "secondary", "archgun"]` (the calculator adds `fr` to melee attack rate as well, so melee would get fire rate and attack speed).
5. Check every effect stat in the four files (after replacing `{key}` placeholders with each option of that choice) is one the engine understands after part C. Report any you had to change.

## B. Data pipeline

1. `tools/merge_research.pl`: build `buffs.json` from `arcanes.json`, the four `abilities-v2-A..D.json` (in that order) and `other.json`, instead of `abilities.json`. `research/abilities.json` stays on disk untouched. In `tidy`, also drop the research-only fields `changes` and `replaces`. Keep `choices`, `when`, `scaling` (effect level), `cap`, `capScales`, `alsoScalesWith`.
2. Regenerate only `site/data/buffs.json`: copy `site/data` to a temp folder in the scratchpad (`C:/Users/bagos/AppData/Local/Temp/claude/s/298019060307/scratchpad/merge_tmp`), run `perl tools/merge_research.pl <tmp> research` there, then copy only the new `buffs.json` back to `site/data/buffs.json`. Report the record counts it prints. `mods.json` and `incarnon.json` in `site/data` must stay byte-identical.

## C. Engine and UI (`site/index.html`)

Relevant functions: `analyze` (~1296), `resolveValue`, `headlineOf`, `expandEntry` (~1364), `summarize` (~1430), `aggregate` (~715), `calculate` (~784, DoT at ~1075), `dotTick` (~698), `newSt` (~1856), `buildControls` (~2327), `buildRow` (~2423), `renderChips` (~2638), `buildSummary` (~2901), `selfTest` (~1616), `update` (~2860).

### 1. Choices
- Entry field `choices: [{key, label, options: [string], default}]`. Selection state lives in the entry's state object as `st.ch = {key: option}` (`newSt` adds `ch: {}`; `getSt` makes sure it exists). Helper `choiceOf(entry, st, key)`: `st.ch[key]` if it is one of the options, else `default` if it is one of the options, else `options[0]`.
- Effect field `when: {key: option | [options]}`: the effect applies only if, for every key in `when`, the chosen option equals it (string) or is in it (array). All keys must match (AND).
- Placeholder `{key}` inside an effect's `stat` (e.g. `extraHit:{element}`, `forcedProc:{element}`, `elementAdd:{element}`, `convert:{element}`) is replaced by the chosen option of that key.
- `expandEntry` skips effects whose `when` does not match and outputs the resolved stat name.
- `buildControls`: for each choice, first in the box, a labelled `<select>` (label text = choice `label` + ":"; option text = the option string). On change: set `st.ch[key]`, rebuild the row (so the summary and override placeholder match the option) and call `update()`. Give each select an id and a matching `<label for>`.
- `headlineOf` (used by the value override) uses the first numeric effect that matches the current choices, so it needs the state: pass `st`.
- `summarize` lists only the effects that match the current choices, with placeholders resolved.
- The active-buff chips and the "Copy build summary" text show the chosen options after the name, e.g. `Resupply (Viral, Sniper rifle (includes Neutralizer))`. Always show every chosen option, defaults included.

### 2. Per-effect scaling, stacks and caps
- Effective scaling of an effect: `e.scaling || entry.scaling`.
- Ability strength multiplies the effect when the effective scaling is `strength`, or when the effect has no own `scaling` and `entry.alsoScalesWith === 'strength'`. The existing exclusions stay (`strength`, `strengthMult`, `forcedProc:*` are never strength-scaled).
- Combo scaling: use the effective scaling instead of `entry.scaling`.
- Entry-level stacks (the existing rule: `!perEff && (entry.maxStacks != null || entry.scaling === 'stacks')`) apply to every effect EXCEPT effects whose own `scaling` is `none`, `duration` or `range`. An effect with own `scaling: 'strength'` inside a stacks entry gets both the stack count and strength (Furious Javelin, Thrall Pact, Primal Rage, Critical Surge, Airburst Rounds, Razorwing Blitz, Ripper's Wail, Elusive Retribution). Electric Shield: Electricity stacks per shield, its `cdMult` (own scaling `none`) does not. `analyze` caches per entry, so the per-effect exclusion must be decided per effect in `analyze` (fx.stack = null for those effects).
- `cap`: as now, the value after stacks, strength, slider and rank is limited to `cap`; when `capScales` is true the cap is multiplied by the same strength factor first.

### 3. Strength shown in each row
- Each row's summary shows, for every strength-scaled effect, the value at 100% strength and, when the strength that applies to this entry is not 100%, the value at that strength: `Extra hit (Viral) +25% (+57.5% at 230% ability strength)`. Effects that do not scale get ` (fixed)` when the entry itself scales with strength (so the user sees which parts do not scale).
- The strength that applies: the caster's strength, i.e. the ally strength field when the row's caster select is "Cast by an ally", otherwise the computed total strength (`lastModel.strength.total`), with the entry's own `strengthMult` excluded exactly as `expandEntry` does. Factor that rule into one helper used by both `expandEntry` and the summary.
- After every `update()`, refresh the summary text of the rows currently in the DOM (mark the summary `<p>` with the entry id) so the numbers follow the strength field. Keep it cheap: only rendered rows.

### 4. New stats (in `aggregate` and `calculate`; add each to the formula trace with a plain sentence)
- `cdMult` already exists: check it works for value 2 (x2 on the crit multiplier) and that several `cdMult` multiply.
- `convert:<Type>` (value 0 to 1): before base damage is summed, move that fraction of each physical type (Impact, Puncture, Slash) of the attack's base damage to `<Type>`. Several converts: apply in order, never more than all of it. Trace line: what was converted.
- `statusDamageMult`: a separate multiplier on every DoT tick (Slash, Heat, Electricity, Toxin, Gas, Blast): product of (1 + v).
- `vuln:Finisher`: a multiplicative vulnerability (each source x(1 + v), sources multiply) that applies to all damage only while the "Finisher" condition is on. It is not a damage type: keep it out of `vulnBy`.
- `ccSet`: after the final crit chance is computed (mods, flat, derived, weak point...), it is replaced by `ccSet` (the highest if several). Vigilante tier-up still applies on top.
- `enemyMinStacks:<Type>` for the enemy stack types the enemy panel has (Viral, Corrosive, Heat, Magnetic, Cold, Puncture, Tau): the stacks used in the calculation are `max(enemy panel value, v)` (highest v if several). Use it everywhere those stacks are read (armor strip, viral/magnetic bonus, Puncture crit bonus, Tau...).

### 5. DoT from added elements
- In the DoT step, the elemental bonus for status type `t` is the sum of `B.elem` of type `t` (as now) plus `B.elemAdd` of type `t` (new: Valence Formation, Thermal Transfer, Fireball Frenzy, Freeze Force, Shock Trooper...).
- `dotTick` applies `M = 1 + elemBonus` to Heat, Electricity, Toxin and now also Gas. Gas only gets a bonus from a direct Gas bonus (Valence Formation Gas); Heat and Toxin mods still do not raise Gas DoT, because `B.elem` stores mod elements under their own type.
- The existing DoT self-tests must still pass.

### 6. Self-tests (add to `selfTest`; all existing 87 must still pass)
Use the real entries from the data where named (look them up by id; fail the test with a clear name if the id is missing). At 100% strength unless stated:
1. Resupply with element Viral: expanded effects contain `extraHit:Viral` 0.25 and `forcedProc:Viral` 1; with the sniper option 0.5; at 200% strength 0.5 / 1.0 and the forced proc stays 1.
2. Valence Formation with Gas: `elementAdd:Gas` 2 and `forcedProc:Gas` 1.
3. Eclipse Solar + Helminth: `mult` 0.3; Solar + Warframe: 2; Lunar: no `mult`.
4. Thermal Transfer "Both = Blast": `elementAdd:Blast` 1.5 only.
5. Electric Shield with 3 shields: `elementAdd:Electricity` 1.5 and `cdMult` 2.
6. Furious Javelin with 2 stacks at 200% strength: `mult` 0.6 (0.15 x 2 x 2).
7. A synthetic entry with `cap` 1 and `capScales` true at 200% strength caps at 2; with `capScales` false at 1.
8. `ccSet` 3: final crit chance 3 whatever the mods.
9. `vuln:Finisher` 1: damage x2 with Finisher on, unchanged with it off.
10. `enemyMinStacks:Puncture` 5 gives the same crit chance as typing 5 Puncture stacks in the enemy panel.
11. DoT: a Heat proc tick with `elementAdd:Heat` 2 is 3x the tick without it (no mods); Gas tick with `elementAdd:Gas` 2 is 3x.
12. `statusDamageMult` 0.5: DoT ticks x1.5.
13. `convert:Cold` 1 on an all-physical attack: all damage is Cold.
14. Data check: for every buff entry with `choices`: each default is one of its options; every `when` key names a choice of that entry and every option named in `when` exists; every effect stat, with every option substituted, is a stat the engine handles (the SUM_STATS list or one of the prefixed or special stats); Resupply and Valence Formation have no fixed `Heat` stat left.

Report: what you changed (functions), the counts from the merge, the fixups, and the list of new tests.
