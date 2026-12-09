# Implementation brief: seven fixes in Simulacrum (user approved)

Project root: `C:\Users\bagos\AppData\Local\Programs\Simulacrum\Simulacrum`. The app is `site/` (index.html, css/, js/ modules: engine.js, rules.js, state.js, ui.js, insights.js, views/*.js, selftest.js, app.js; data/*.json). Change only files under `site/js/` and `site/css/` (and add tests in `site/js/selftest.js`). Do not touch data, desktop/, dist/, tools/ or anything outside the project.

No node or python here (perl in Git Bash, PowerShell). You cannot run the page; the main session tests it on the local server. Re-read your edits: a syntax error breaks the app. Keep each module's existing style and helpers (numberField, field, control, toggle, segment, table, esc, fmtNum...). Read the functions you touch first.

## 1. Riven physical below -100%
`engine.js` ~394: a physical type's value is `Bt[t] * gFlat * Ffac * (1 + B.phys[t])`. When `1 + B.phys[t] < 0` (e.g. a -120% Slash riven) the type must be removed: use `Math.max(0, 1 + B.phys[t])`, and make sure a removed type adds no damage, gets no status weight (it is excluded from the quantized shares) and shows no row with negative numbers. Add a trace sentence: "<Type> is removed by <value>% (below -100%)". Test: an attack of 100 Slash + 100 Impact with `physical:Slash` -1.2 has no Slash damage, Slash status weight 0, Impact weight 1.

## 2. Default ally strength off the top bar
`views/buffs.js` `strengthMarkup()`: remove the "Default ally strength" field. Keep "Your ability strength", "Strength in use" and the search. Ally-cast rows keep their own "Caster strength" field (`st.as`); when empty it means 100%: show placeholder `100`, and make `ctx.allyStrength` always 1 (ignore any saved `S.buffs.ally`). Update any test that relied on the default ally field so it sets `st.as` instead.

## 3. Common becomes Favorites, user-editable
- Rename the section "Common" to "Favorites" everywhere it is shown (nav, headings, help text).
- The list starts as today's `COMMON` (state.js ~38) and is user-editable: every buff row/card (in every section and in search results) gets a star toggle button (aria-pressed, aria-label "Add <name> to Favorites" / "Remove <name> from Favorites"; a filled star when in Favorites). Removing from Favorites in the Favorites section removes the row.
- Save the list of ids in localStorage under its own key `simulacrum.favorites` (try/catch; if missing or broken, use the default list). It must survive Reset and app restarts. Favorites with ids that no longer exist are dropped silently.
- The section count ("n on") counts favorites that are switched on, as now.
- Empty state: "No favorites yet. Use the star on any buff to add it here."

## 4. Manual stacks shown in the breakdown
In Manual mode (`S.enemy.dmode === 'manual'`) the Status table in `views/breakdown.js` (and the enemy view's status list and insights, if they show stacks) must show the stacks the user typed for the types the enemy panel controls (use `appliedStacks(model, res, type)` in insights.js, which already includes enemyMinStacks), with the cap, e.g. `4 / 10`. Auto mode keeps the steady-state estimate. Change the note under the table to say which: "Stacks: as you entered them (Manual)" or "Stacks are steady-state at sustained fire (Auto)". Make sure the damage uses exactly those typed values (check the path from S.enemy.stacks into the model and engine; fix if Auto values leak into Manual).

## 5. Every status type in the manual list
`views/enemy.js` STACK_FIELDS: add Slash, Impact, Electricity, Toxin, Gas, Blast, Radiation and Void (keep Viral, Corrosive, Heat, Magnetic, Cold, Puncture, Tau). Add matching keys to the default stacks objects in state.js (~88 and ~111) and to the field type map (~454) so they are saved, reset and bound like the others. Caps: use the existing STATUS_MAX in engine.js where one exists, otherwise no max (or 99). The new types change no damage by themselves, but every type with at least 1 stack counts toward "Status types on target": in Manual mode compute that count from the entered stacks (all 15 types) unless the user typed the "Status types on target" field themselves; if the code already has a rule, keep it consistent and explain it in the field's help text. Order the fields like the game's damage types (Impact, Puncture, Slash, Cold, Electricity, Heat, Toxin, Blast, Corrosive, Gas, Magnetic, Radiation, Viral, Void, Tau).

## 6. Advanced fields show the value at the current level
`views/enemy.js` `advancedGroup()`: Base health, Base shield and Base armor are base-level inputs. Under each, show a small read-only line "Level <effective level>: <scaled value>" from the same insight the right-hand "At level" panel uses (Steel Path and Eximus included), so it changes as soon as the level changes. Check that changing the Level field re-renders the enemy view (fix if it does not).

## 7. Status chance per type
`views/breakdown.js` statusSection: replace the "Share" column with "Chance per hit" = total status chance per projectile (`r.SC`) x that type's weight, shown like the game's tooltip (e.g. total 249.4%: Impact 11.2%, Puncture 11.2%, Gas 227.1%). Keep a smaller "Share" column after it if room, or put the share in the cell's title. Above the table show "Status chance <r.SC>% per hit". Forced procs rows stay as they are. If the enemy view or rail shows status shares, use the same per-hit chance there. Test: a weapon attack with SC 2.494 whose quantized shares are Impact 0.0449, Puncture 0.0449, Gas 0.9102 shows 11.2%, 11.2%, 227.0% (within rounding).

## Tests
Add tests in `site/js/selftest.js` for 1, 2 (ally row with empty st.as uses 1.0), 3 (favorites load/save with a broken key falls back to the default; unknown ids dropped), 4 (manual stacks shown equal the typed values), 5 (new stack keys exist and count toward status types), 7. All existing tests must still pass.

Reply with a short report (under 200 words): files and functions changed, new tests, anything you could not do.
