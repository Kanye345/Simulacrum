# Implementation brief: per-ally strength, Overdriver pad stacking, in-game multiplier override

The user approved these three changes. Files you change: `research/abilities-v2-D.json` (one entry), `site/data/buffs.json` (regenerated), `site/index.html`. Nothing else.

Same rules as before: no node or python (perl / PowerShell only), you cannot run the page, run the bracket checker
`perl C:/Users/bagos/AppData/Local/Temp/claude/s/298019060307/scratchpad/jslint.pl site/index.html`, re-read your edits. Keep the code style (el() helper, plain functions).

## 1. Separate ability strength for every ally-cast ability

- The caster select ("Cast by me" / "Cast by an ally", `buildControls` ~2657) is shown for sources `ability`, `augment`, `passive` and now also `debuff` (every debuff entry comes from a Warframe ability, Archwing or Necramech).
- When the row's caster is "ally" AND the entry has at least one strength-scaled effect (use the same test as `strengthScaled`, over the effects that match the current choices), show right after the select a number field "Caster's ability strength (%)" (id `<idp>-as`, min 0, max 1000, step 1, matching `<label for>`). Its value is stored in `st.as` (number, or null when empty). Empty means "use the default": its placeholder shows the default value. Changing the caster select rebuilds the row's controls so the field appears or disappears.
- `casterStrength`: when `st.who === 'ally'`, the strength is `st.as / 100` if `st.as` is a finite number, else `ctx.allyStrength` (the shared field) as now. Everything that uses `casterStrength` (values, summaries, the strength shown in each row's text) follows automatically: check `summarize` / `refreshSummaries` use it with the row's state.
- Rename the shared field's label (index.html ~393, `bAlly`) to "Default ally strength (%)". When it changes, the placeholders of rendered per-row fields must show the new default (refreshing them in `refreshSummaries`, or re-rendering, is fine).
- Defaults stay: `newSt` keeps `who` 'ally' for target `ally` entries and Parasitic Link, 'me' otherwise; add `as: null`.
- The chips and "Copy build summary" show an ally row's strength, e.g. `Roar (Warframe, ally 280%)`. Only for ally-cast rows; use the effective value (row value, or the default).

## 2. Overdriver pad stacking (multiplicative, a known game bug)

Wiki (Minelayer page, bugs): stacking Vector-Overdrive Pads on top of each other multiplies the damage buff; at 100% strength 4 pads give 1.25^4 = 2.44x; Vauban can have at most 4 pads out.

- Data: in `research/abilities-v2-D.json`, entry `ability-vauban-minelayer-overdriver`:
  - add `"overrideAs": "multiplier"` (see part 3),
  - add `"powerStack": {"toggle": "Stack pads (multiplies, known game bug)", "label": "Pads launched over at once", "max": 4, "default": 4}`,
  - remove the `notModelled` line about stacking pads (it is modelled now); keep the movement speed line.
  Then regenerate only `site/data/buffs.json` exactly as last time (copy `site/data` to `C:/Users/bagos/AppData/Local/Temp/claude/s/298019060307/scratchpad/merge_tmp`, run `perl tools/merge_research.pl <tmp> research`, copy back only `buffs.json`; `mods.json` and `incarnon.json` must stay byte-identical: check with md5). Make sure `tidy` in merge_research.pl keeps `overrideAs` and `powerStack` (it only drops empty values and `changes`/`replaces`, so it should).
- Engine (generic, driven by `powerStack`): state `st.ps` (bool, default false) and `st.pn` (number, default `powerStack.default`). When `st.ps` is true, n = clamp(round(st.pn), 1, max); every `mult` effect of the entry becomes `(1 + val)^n - 1`, where `val` is the single-pad value after strength, override, slider and caps. Other stats are unchanged. When `st.ps` is false nothing changes (the counter value is kept but ignored).
- UI (in `buildControls`, after the condition checkboxes): a checkbox with the `toggle` text (id `<idp>-ps`), and a number field with the `label` text (id `<idp>-pn`, min 1, max `max`, step 1) that is disabled while the checkbox is off.
- The row text adds, when stacking is on: `; x2.44 with 4 stacked pads` (use the label's noun generically: "with <n> stacked" + " pads" is fine to hard-code from a `powerStack.unit` field if you prefer: add `"unit": "pads"` to the data then).
- Trace: the separate-multiplier line already lists the entry with its value; that value is the stacked one. Add "(4 pads stacked: 1.25^4)" to its label in the trace.

## 3. Override in the game's own format (`overrideAs: "multiplier"`)

The game's buff icon shows Overdriver as e.g. "1.25x Weapon damage", already including the caster's ability strength.

- For entries with `overrideAs === 'multiplier'`, the override field label is "In-game multiplier (x):", its placeholder is the multiplier at the caster's strength `1 + value x casterStrength` (2 decimals, e.g. `1.25`, `1.58` at 230%), `min="1"`, `step="0.01"`, and the aria-label says "In-game multiplier shown by <name>".
- A typed value X sets the headline effect (the first `mult` effect) to exactly `X - 1`: no strength, slider or rank factor is applied on top (it is the final per-pad value). Pad stacking (part 2) still applies afterwards: (X)^n - 1.
- Placeholders must follow the strength: refresh them where the summaries are refreshed.
- Every other entry keeps today's override behaviour (value at 100% strength, scaled by strength).

## 4. Self-tests (add; all 130 existing must still pass). Use the real Overdriver entry by id.

1. Overdriver cast by me at 100% strength: `mult` 0.25; at 230%: 0.575.
2. Overdriver cast by an ally with row strength 200 and default 100: 0.5; ally with row strength empty and default 150: 0.375.
3. Pads stacking on, 4 pads, 100%: `mult` 1.44140625 (1.25^4 - 1); ally at 200% with 4 pads: 4.0625 (1.5^4 - 1); stacking off with the counter at 4: 0.25; counter 9 is clamped to 4.
4. Override 1.58 at 230% strength: `mult` 0.58 (no strength added on top); same with 4 pads stacked: 1.58^4 - 1.
5. A strength-scaled debuff (use `debuff-banshee-sonar` if it scales with strength, else any debuff entry whose effects scale with strength) cast by an ally with row strength 150: its value is 1.5x the 100% value.
6. Two ally rows with different row strengths in one build give each its own strength (e.g. Roar at 200% -> faction 1.0 and Eclipse at 150% -> mult 3.0... use the real entries; Eclipse Solar Warframe value 2 x 1.5 = 3).
7. Summary text of Overdriver at 230% contains `x1.25` and `x1.58`; with 4 stacked pads it contains `with 4 stacked`.

Reply with a short report (under 200 words): what changed, merge counts and md5 check, new tests.
