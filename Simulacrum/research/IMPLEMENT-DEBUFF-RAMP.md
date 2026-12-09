# Implementation brief: enemy debuffs build up shot by shot (part 2 of 3)

The user approved this on 2026-12-09 (review item 1 and item 2 of `research/CALCULATION-LOGIC.md` Part 4: "Ramp them shot by shot"). Part 1 (`research/IMPLEMENT-LOGIC-FIXES.md`) is already in the code: read its report lines in `research/CALCULATION-LOGIC.md` (items marked FIXED) and keep everything it did working, including the Blast detonation it added to the kill simulation.

## The problem

Today the kill simulation (`calculate`, step 13 "kill", engine.js) carries one fixed expected damage per shot. Everything that depends on the enemy's status stacks (armor strip from Corrosive and Heat, Viral on health, Magnetic on shields and Overguard, Puncture's flat crit chance, Cold's crit damage, Tau, the number of different statuses for Condition Overload / Galvanized-style bonuses) is the steady-state average from the first shot on (Auto mode feeds steady-state stacks back through `solve` / `applyEstimate` in state.js). Only damage over time ramps up. A short kill can come out about twice too fast.

## What to build

1. **Only the time-to-kill simulation changes.** Damage per shot, DPS, the crit tiers, the damage-by-type numbers and the arsenal view stay the steady-state values (the user's choice: "Damage-per-shot numbers stay steady-state"). Say in the trace which numbers are steady-state and that the kill simulation builds debuffs up shot by shot.
2. **Baseline and own procs.** Stacks on the enemy at time t = baseline + the weapon's own procs that are alive at t, capped by the stack limits (`STATUS_MAX`, `corrosionMaxStacks`).
   - Baseline: what does not come from this weapon's procs: stacks the user typed in Manual mode, `enemyMinStacks` (Piercing Roar...), and anything else the enemy panel holds as an outside source. Baseline is present from t = 0.
   - Own procs (Auto mode only): each shot that lands adds its expected procs per type (procs per shot x type share, plus forced procs), alive for that type's duration x (1 + status duration). In Manual mode there are no own procs on top of what the user typed (the user typed the state they want).
   - Expected values: stack counts are fractional. Evaluate every stack-dependent bonus by linear interpolation between whole stack counts (0.5 Viral stacks = half of the one-stack bonus; 2.5 Corrosive stacks = halfway between the 2- and 3-stack strip). The number of different statuses on the enemy = the sum over types of min(1, expected stacks of that type).
3. **Heat's armor strip ramps** (Damage/Heat Damage on the wiki, section "Armor Stripping", quote: "Every 0.5 seconds after the initial proc ... reduced by" the fourth root of 0.5): after the first Heat proc, the strip steps 0% / 15.9% / 29.3% / 40.5% / 50% at intervals of 0.5 s x (1 + status duration); more Heat procs do not speed it up; it lasts while a Heat proc is alive (then it returns over 6 s in 1.5 s steps: only matters when Heat procs stop, e.g. a long reload; model it if it is simple, else note it). With expected values: the chance that the first Heat proc landed on shot j is `q_j x product of (1 - q_i) for i < j` (q = chance of at least one Heat proc on that shot); the expected strip at t is the sum over j of that chance x the ramp value at (t - time of shot j). Baseline Heat stacks (Manual or minimum) mean the full 50% from t = 0.
   - The wiki's armor formula for Heat stays multiplicative with Corrosive and the other strips (as the engine has it).
4. **Recompute the shot's damage as the stacks change.** Factor the per-projectile enemy handling (faction, armor with strips, Viral, Magnetic, vulnerability, shields, Overguard, minimum damage, crit chance with the Puncture bonus and crit damage with the Cold bonus, Condition Overload with the status count) into a function of the enemy stack state, so the simulation can ask "what does one shot do now". DoT seeds follow the same rule (a DoT proc's damage uses the debuffs at the time it ticks where the engine already models per-tick armor/Viral; keep what the engine does today for DoT and say so if you change it).
5. **Performance.** Memoize the per-shot evaluation on a rounded stack state (for example stacks to 0.05 and the Heat strip to 0.1%), and stop recomputing once every own-proc type has reached its steady state. Target: a kill of 1,000 shots in under 50 ms on a normal PC; the existing limits (1,000,000 shots, 100,000 s) stay.
6. **Trace.** The kill trace lists, for a few points of the fight (first shot, 1 s, 2 s, steady state), the stacks and the health damage per shot, so the user sees the ramp.

## Self-tests (all existing tests must still pass, or change a test whose rule this brief changes and say so)

1. Auto mode, a Viral-heavy weapon at 10 shots/s, 30% status: shot 1 does health damage without any Viral bonus; after 6 s the per-shot health damage is within 1% of the steady-state per-shot value.
2. Manual mode with 10 Viral stacks typed: shot 1 already has the x4.25 bonus.
3. Heat ramp: a forced Heat proc every shot, no status duration, against armor 2700: the armor strip at t = 0, 0.5, 1, 1.5, 2 s after the first proc is 0 / 15.9 / 29.3 / 40.5 / 50% (to 0.1%); with +100% status duration the 50% comes at 4 s.
4. `enemyMinStacks:Puncture` 5 is present from shot 1.
5. The kill time with the ramp is never shorter than the steady-state kill time for the same build (and is equal when the build applies no statuses).
6. Performance: a 1,000-shot kill completes in under 200 ms in the test (generous for slow machines).

Files you may change: `site/js/engine.js`, `site/js/state.js`, `site/js/insights.js`, `site/js/rail.js`, `site/js/views/*.js`, `site/js/selftest.js`, `research/CALCULATION-LOGIC.md` (mark items 1 and 2 FIXED with one line each), `README.md` (one line). No data files. No node or python; you cannot open a browser (the main session runs `__selfTest()`); re-read every edit and check bracket balance (checker: `C:/Users/bagos/AppData/Local/Temp/claude/s/867403907317/scratchpad/jslint.pl`, adapt a copy there). Report under 300 words: the structure you chose, the tests, the timing you expect, anything left out.
