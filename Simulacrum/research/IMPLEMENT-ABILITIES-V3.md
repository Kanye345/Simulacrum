# Implementation brief: abilities v3 (augment toggles inside the ability, Invigorations, the v3 data pipeline)

The user approved this work (2026-12-08). Research agents are writing the v3 data in parallel: `research/abilities-v3-1.json` .. `-10.json`, `research/abilities-v3-helminth.json`, and the main session writes `research/abilities-v3-vehicles.json`. Their format is `research/ABILITIES-V3-BRIEF.md` ("The v3 entry format"), on top of `research/SCHEMA.md` and `research/ABILITY-AUDIT.md`. Read those three first, then this.

The v3 files may not exist yet while you work. Build and test against the current data plus synthetic entries in the self-tests. Do NOT regenerate `site/data/buffs.json` and do not edit any `research/*.json`: the main session merges the data when the research is done.

Files you may change: `tools/merge_research.pl`, `site/js/rules.js`, `site/js/state.js`, `site/js/views/buffs.js`, `site/js/rail.js`, `site/js/app.js`, `site/js/engine.js` (only if needed), `site/js/selftest.js`, `site/css/views/buffs.css` (only if needed), `research/SCHEMA.md` (document the new fields and the `invigoration` source), `README.md` (one line per new thing, in its style). Nothing else.

There is no node or python on this machine; perl (JSON::PP) and PowerShell are available. You cannot open the page; the main session tests it in a browser and runs `__selfTest()`. A syntax error breaks the whole app, so re-read every edit. A crude bracket checker for an HTML page with one `<script>` is at `C:/Users/bagos/AppData/Local/Temp/claude/s/867403907317/scratchpad/jslint.pl`; copy and adapt it for plain `.js` files if you want to use it (keep your copy in that scratchpad folder).

The code style: comments are plain sentences, no new dependencies, small helpers, `esc()` for all text put into markup.

## 1. Data pipeline (`tools/merge_research.pl`)

- The ability files: if `research/abilities-v3-*.json` files exist (ignore `*-conflicts.json` and `*-notes*`), use them in this order: `abilities-v3-1` .. `abilities-v3-10` (numeric order), then `abilities-v3-helminth`, then `abilities-v3-vehicles`. Otherwise fall back to `abilities-v2-A` .. `-D` as now. Print which set was used. Order of all buff files stays: arcanes, the ability files, other.
- `tidy`: keep the new fields `slot`, `form`, `subsumable`, `augments` (with its objects' `key`, `name`, `wiki`, `description`, `weaponEffect`, `notModelled`), effect fields `aug`, `augOff`, choice field `aug`. Still drop `changes`. Instead of dropping `replaces`, write the ids it lists other than the entry's own id as `formerIds` (omit the field when empty).
- Fail loudly (die with the id) when: two entries share an id; an effect's `aug`/`augOff` or a choice's `aug` names no augment `key` of its entry; two augments of one entry share a key; an old id appears in the `formerIds` of two entries or is also a live id.

## 2. Augments in the engine (`rules.js`)

- Entry state gets `aug: {}` (`newSt`, and `getSt` makes sure it exists). `st.aug[key] === true` means the augment is on. `setEntryField` already handles paths: `aug.<key>` with a boolean value.
- `whenOk(e, entry, st)` (used by `expandEntry`, `summarize`, `headlineOf`, `hasStrengthEffect`, `casterStrength`): an effect with `aug` applies only when `st.aug[e.aug]` is on; an effect with `augOff` only when it is off. Then the existing `when` check.
- A choice with `aug` is in force only when its augment is on: `choiceText` leaves it out when off; the box hides its control when off. An effect whose `when` names such a choice simply follows `whenOk` (the effect also carries `aug`).
- `analyze(entry)`: decide `perEff` from the effects WITHOUT `aug` only, so adding an augment never changes how the base effects are gated. For an effect WITH `aug`: its condition is `e.condition` (else none) and its stack input comes only from `e.maxStacks`/`e.stackLabel` (never the entry's). Record on each `an.conds` and `an.stacks` item the augment key it belongs to (`aug: key`, or null for base items; a condition text used by a base effect and an augment effect is a base item).
- `effScaling`: unchanged (`e.scaling || entry.scaling`).
- `summarize`: an augment effect's text starts with the augment name and a colon, e.g. `Shock Trooper: Electricity (added) +100%`.
- `choiceText` (chips, Copy build): after the chosen options, one bit `+ <augment name>` per augment that is on, e.g. `Roar (Warframe, + Piercing Roar)`.
- A helper `activeAugments(entry, st)` returning the augment objects that are on, used by the views.

## 3. Augments in the Buffs view (`views/buffs.js`)

- In `buffControls`, after the choices and before the conditions: when the entry has `augments`, a group headed "Augments" with one `toggle` per augment (label = augment name, plus ` (no weapon effect)` when `weaponEffect` is false), action `entry-field`, path `aug.<key>`, key `${id}:aug:<key>`.
- Condition toggles and stack inputs that belong to an augment are shown only while that augment is on, directly after that augment's toggle. Choices with `aug`: the same.
- `buffDetail` (the "?" text): for each augment, a line `<name> (augment): <description>` and its notModelled as `Not modelled: ...` lines.
- The tile or box of an entry may show a small mark when an augment is on (optional; keep the existing look otherwise).
- Search (`searchEntries` in `state.js`): the haystack also contains every augment name, so typing "Shock Trooper" finds Volt's Shock.

## 4. Sources, groups, favourites

- Source `invigoration` (the Helminth Invigoration entry, group `Helminth`): it is listed in the Warframe abilities section (`SECTIONS` sources), `tabOf` in `state.js` puts it under `abilities`, `BUFF_WHERE` says `Helminth`. It gets no Caster segment and no ally strength (it is the user's own frame). The `Helminth` group tile sorts after the Warframes and before the vehicles (`framesFirst`).
- `source: "augment"` will no longer appear in the data; keep the code paths that mention it harmless (do not break if one appears).
- Old ids: build a map from every entry's `formerIds` to its id at start (`IDX`). `parseFavorites` and `toggleFavorite` map an old id to its new id (no duplicates). Anything else that looks up an entry by a stored id (e.g. `COMMON`) goes through the same map.
- Groups `Sirius` and `Orion` become one group `Sirius & Orion` in the data; nothing in the code should depend on the old names (check `art.js`/art lookups by group still fall back gracefully).

## 5. Self-tests (`selftest.js`; every existing test must still pass)

Synthetic entries unless stated (build them inline, run them through `expandEntry`/`summarize`/`analyze` with a context like the existing tests use):
1. An entry with a base `faction` 0.5 (strength) and an augment `x` with `{stat: "faction", value: 0.2, aug: "x", scaling: "none"}`: augment off -> one effect 0.5; on -> two effects 0.5 and 0.2; at 200% strength 1.0 and 0.2.
2. `augOff`: effect with `augOff: "x"` present with x off, absent with x on.
3. An entry with entry-level `maxStacks: 6, scaling: "stacks"` and base `elementAdd:Electricity` 0.5, plus an augment effect with its own `condition`: with 3 stacks and the augment off -> 1.5; augment on, its condition on -> base still 1.5 and the augment effect present; condition off -> augment effect absent. `analyze(...).stacks` has exactly one base stack item.
4. A choice with `aug: "x"`: `choiceText` leaves it out when x is off and shows it when on; `choiceText` shows `+ <augment name>` only when on.
5. `whenOk` with both `aug` and `when` on one effect: both must match.
6. Favourites: with a fake entry whose `formerIds` contains `old-id`, `parseFavorites('["old-id"]')` returns the new id once.
7. Data checks on the loaded data (skip each with a passed note when the data has no v3 fields yet): every `aug`/`augOff`/choice `aug` names an augment key of its entry; augment keys unique per entry; no entry has `source: "augment"`; every entry with `source: "invigoration"` has `choices`; each id in `COMMON` exists (directly or via `formerIds`).
8. Invigoration (synthetic, shaped like the brief's entry: choice Offense with options incl. "Primary Damage +250%", effect `{stat: "base", value: 2.5, when: {offense: "Primary Damage +250%"}, appliesTo: ["primary"]}`): with a primary weapon context the effect is there; with a melee one it is not.

## Report

What you changed, function by function; the new tests; anything in the briefs you could not do and why. Under 300 words.
