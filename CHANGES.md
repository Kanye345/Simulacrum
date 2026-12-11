# Simulacrum: build breakdown engine (branch kanye345/feat-build-breakdown)

What this branch changes against `main`, and the measurements behind each change.
The lab evidence lives in `Korp\_scratch\damage\` (FORMULAS.md, CATALOGUE.md,
`u45lab\FINDINGS2.md`, `u45lab\XREF-sim.md`, `u45lab\vectors2.json`,
`u45lab\enemies-census.json`). Self-test: **862 / 862** pass.

## Commits

| Commit | Title |
| --- | --- |
| 9acc95c | feat: update simulacrum for update 45 |
| d7e7fb3 | feat: model blast per proc and per-pellet status from lab measurements |
| 26e33da | feat: combine tau with a physical mod into bind, marrow and rend |
| 7475d0b | feat: apply u45 lab rules for unit curves, magnetic break and cold cap |
| 5c23292 | feat: merge underframe presets, lab census and lab units into enemies |
| d307e0b | feat: show the enemy, kill timeline and level table in the breakdown |
| (last) | chore: rebuild simulacrum app and dist |

## 1. Update 45 data and engine (cherry-picked: 9acc95c, d7e7fb3, 26e33da)

- U45 mod rework (physical damage mods, weak point, Caustic, Sensate, Kinbound), 13 U45
  arcanes, Elemental Focus aura, Vondar, Dabormu, Rain & Shine, Corecracker, and 27 Tau
  Sentient and Dazannah enemies.
- Critical multiplier stored in 32/4095 steps, weak point x1.5, Tau stacks multiply status
  chance, 90% armour cap, DoT tick keeps its +1 (lab: bleeds 701 and 823, Electricity 5005).
- Blast: each proc detonates on its own 1.5 s later for 0.3 x the modded base, armour
  reduced, no faction (FORMULAS F43; vectors `u45-blast`, `u45-blast-armor900`: 300 after a
  1813 hit, 144 at 900 armour). Shotgun status chance is per pellet (E35).
- Tau + a physical (IPS) mod becomes Bind, Marrow or Rend, neutral to every faction (lab:
  Impact 1000 + Rupture + Tau on a Grineer = 1406).

## 2. Lab rules (7475d0b)

- **Unit curves.** An enemy may carry `healthGroup` / `shieldGroup`; the curve follows the
  unit, not the faction it fights for. Narmer MOAs, Ospreys and Crewmen scale on the Corpus
  curves, Narmer Grineer on the Grineer curves (FINDINGS2, XREF-sim; vectors `u45-level-*`).
- **Eximus.** Health, shield and Overguard at level checked against `u45-eximus-*`
  (tolerance max(1.5, 0.05%)).
- **Magnetic break.** When a shot with a Magnetic proc empties shields or Overguard, the
  enemy takes 8 Electricity instances of max / 150 (3 at the break, then 1 per second for
  5 s). Measured on an unarmoured Grineer: 134 per instance at 20,000 max, 1,334 at 200,000
  (FORMULAS F41). The kill simulation adds them as expected values, scaled by the chance that
  the breaking shot carried a proc.
- **Cold cap.** 10 stacks by default (wiki: the 10th freezes); 9 selectable as in the U45
  data (Enemy view, advanced: "Cold stack limit (untested)"); Overguard holds Cold at 4
  (measured).
- **Overflow.** Overguard and shields pass the rest of the breaking shot on (vectors
  `u45-og-*`, `u45-overflow-*`); the engine already did this, now tested.
- **Steel Path** is marked provisional in the trace: measured before U45, not retested.

## 3. Enemy data (5c23292)

`Simulacrum\tools\merge_enemies.cjs` (Node; run after `convert.pl` and `merge_research.pl`;
re-runnable with identical output) merges, most trusted first:

1. **Lab table** (13 units measured in the U45 lab): Narmer Crewman 90 / 120 on the Corpus
   curves (15,208 health and 8,007 shield at level 100), Narmer Disc MOA, Narmer Shield
   Osprey 35 / 25, Narmer Lancer, Narmer Bombard (base level 4), Archon Amar 18,000 / 350
   (added), Drowner Soldato, Dazannah Archer, Commander (base level 3), Brachiolyst (base
   level 10), Lancer, Crewman, Corrupted Crewman.
2. **Lab census** (`enemies-census.json`, 483 records at the time of the merge): the game's
   own values read per agent at base level. Only rows without a mismatch, not Eximus, below
   10,000,000 health (50,000,000 is the lab's invulnerable setting); armour only above 200
   (200 is a read floor).
3. **Underframe presets** (`underframe\raw\data.json`, 752 dummy presets, the game export):
   matched by name and faction; 111 units the wiki lacks are added.
4. **Wiki** values as before.

Result: 1,035 enemies (923 from the wiki, 111 from Underframe, 1 from the lab). Stats from
the census 456, Underframe 289, wiki 277, lab 13; 39 units on their own curves. Every
replaced wiki value is kept under `wiki`; new fields: `agent`, `statsFrom`, `resist` (game
health keyword, informational), `healthGroup` / `shieldGroup`, `innateOverguard`, `added`.
The engine scales innate Overguard (Thrax and similar units without Eximus) on the
Overguard curve (assumed).

## 4. Breakdown view (d307e0b)

The Breakdown tab now shows, in the app's existing ledger and table style:

- **One shot** ledger (unchanged structure): base per type, mod buckets, element combination
  order, faction, separate multipliers, crit chance and multiplier with average, multishot,
  enemy (falloff, armour, Viral, type modifiers, vulnerability).
- **From shot to kill** ledger: fire rate to burst DPS, reload to sustained DPS, DoT DPS,
  pools to shots.
- **Enemy at level N** (new): per pool the base, curve, level factor, Steel Path factor, value
  now, damage per shot and per second, shots without DoT; armour with its curve, strips, net
  value and reduction; notes on the stat source, unit curves, Steel Path, Overguard rules
  (no faction row, armour or Viral; Magnetic counts; Cold held at 4; overflow), shield rules
  (Toxin skips; overflow) and the Magnetic break of this fight.
- **Critical tiers**, **Per damage type** (now named by attack / fire mode) and **Status**
  (chance per hit, weights, procs per second, stacks, DoT tick and DPS), as before.
- **Kill timeline** (new): pools left over time as bars (Overguard, shield, health), with the
  moments Overguard and shields broke (by shot, by DoT or by a Blast / Magnetic break
  instance), the first reload and the kill. The kill simulation records this (`res.timeline`,
  at most 240 points).
- **Time to kill by level** (new): the same build at level 1, 100 and the selected level,
  each with and without Steel Path: pools, armour (net), damage per shot, shots and time.

## 5. Validation

- Self-test 862 / 862 (`__selfTest` in the WebView2 harness). New: 16 merged-data tests,
  timeline and level helper tests, and a 75-scenario breakdown matrix: Braton Prime (rifle,
  modded), Hek (shotgun), Skana (melee), Ogris rocket explosion (AoE), Haalvu (Tau) against
  Heavy Gunner (Grineer), Crewman (Corpus), Charger (Infested), Drowner Soldato (Tau
  Sentient) and an Eximus Heavy Gunner, each at level 1, 100 and 100 on the Steel Path. Each
  renders every section with no NaN, the timeline ends at the kill, the level table's selected
  row equals the shown result, and the pool table has exactly the enemy's pools.
- Visual check in headless Chrome of the built page (Braton Prime against a level 100 Heavy
  Gunner): the new sections render in the app's style; no page errors.

## Open questions

- Cold cap 9 or 10 without Overguard: the lab saw at most 8 stacks.
- Magnetic break on armoured or non-Grineer units: armour, faction row and Viral are assumed
  to apply to the Electricity instances.
- Innate Overguard scaling (assumed: the Eximus Overguard curve) and whether faction mods
  count against Overguard.
- Steel Path factors were measured before Update 45.
- Underframe-added units have no `head` or `type`; they use the faction defaults.

## Waiting for the census

`enemies-census.json` was built from a census that was still running (483 records; the
census log had grown to 1,031 lines when this branch was finished). When it is rebuilt, run
`node Simulacrum\tools\merge_enemies.cjs`, check the change list, run the self-test and
rebuild the app.
