# Simulacrum: build breakdown engine (branch kanye345/feat-build-breakdown)

What this branch changes against `main`, and the measurements behind each change.
The lab evidence lives in `Korp\_scratch\damage\` (FORMULAS.md, CATALOGUE.md,
`u45lab\FINDINGS2.md`, `u45lab\XREF-sim.md`, `u45lab\vectors2.json`,
`u45lab\FINDINGS3.md`, `u45lab\enemies-census.json`). Self-test: **887 / 887** pass. Values that clash with the wiki and are not yet matched by
OpenWF testing are held back by the verification gate (section 7, `VERIFY-AUDIT.md`).

## Commits

| Commit | Title |
| --- | --- |
| 9acc95c | feat: update simulacrum for update 45 |
| d7e7fb3 | feat: model blast per proc and per-pellet status from lab measurements |
| 26e33da | feat: combine tau with a physical mod into bind, marrow and rend |
| 7475d0b | feat: apply u45 lab rules for unit curves, magnetic break and cold cap |
| 5c23292 | feat: merge underframe presets, lab census and lab units into enemies |
| d307e0b | feat: show the enemy, kill timeline and level table in the breakdown |
| 64efff4 | chore: rebuild simulacrum app and dist |
| e2ed195 | feat: merge the final lab census and follow its engine findings |
| 464cbc1 | chore: rebuild simulacrum app and dist with the final census |
| 123dd06 | docs: record the final census in changes |
| cb5275e | fix: hold back enemy values and the magnetic break that openwf has not verified |
| f636f00 | chore: rebuild simulacrum app and dist with the verification gate |
| (last) | docs: record the verification gate commits in changes |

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

## 6. Final census (e2ed195, 464cbc1)

`enemies-census.json` is final (916 records, 902 with stats; `u45lab\FINDINGS3.md`). Re-running
`merge_enemies.cjs` on it, with these changes to the merge:

- **Same name, other agent.** A census row whose agent differs from the enemy's (or, for a
  game-only row, whose faction differs, or a Steel Path `HardMode` agent) is not merged. Without
  this, the Circuit of Hell Vor (3,400) and Gruzzling clone (1,000), the Guilt Battalyst and
  Conculyst (500), the Steel Path Choralyst (750) and Hunhullus (120,000) overwrote the units of
  the same name.
- **Confirmed rows.** Rows that saw other avatars and disagree with Underframe were skipped; the
  ones FINDINGS3 confirms across agents are now taken: every Thumper x1.5 (Tusk Thumper 13,500,
  Bull 18,000, Doma 22,500, Narmer Bull / Doma 18,000 / 22,500), both Scavenger Drones 925 shield,
  all three Venus Directors 0 shield, both Terra turrets 200 shield.
- **Armour floor.** A read of 200 (the read floor) now lowers a larger value: Tusk Reaver
  500 -> 200, Ghoul Devourer and Lt Lech Kril 250 -> 200.
- **Factions.** Census faction corrections the app has columns for: the eight Syzygy units and
  the Mutalist Cannon Battery become Infested, The Hyena Pack Corpus (Rangers, The Raptor, the
  Terra turrets and Sikula were already right). Their old curves are kept unless the census
  fitted them (the curve follows the unit).
- **Curves.** A shield fit to the "infested" table is the Grineer shield curve (one table). New
  unit curves: Narmer Militant (Corpus health), Penta Ranger (Grineer), Sikula (Corpus), Terra
  Auto Turret (Grineer).

Result against the previous merge: 1,035 enemies (no records added or dropped; nine renamed by
faction). Stats from census 710 (was 456), Underframe 50 (289), wiki 262 (277), lab 13; 52 units
on their own curves (39). 19 records changed values: Sentient Research / Vivisect Director
shield 1,200 -> 0 (Armaments Director was already 0), Scavenger Drone and Narmer Scavenger Drone
25 -> 925, Commandeered Trinity Prime shield 150 -> 50, Tusk Reaver armour 500 -> 200, Terra
Auto / Rocket Turret shield 100 -> 200, Terra Oxium Osprey shield 150 -> 250, the five Thumpers
x1.5, Ghoul Devourer and Lt Lech Kril armour 250 -> 200, and the four curve changes above. The
merge is still re-runnable (a second run gives a byte-identical file).

Engine:

- **Faction case.** Faction names are compared without case (`canonFaction`), so a lower-case
  Underframe faction (`infested`, `orokin`, `zariman`) gets its own curves instead of the default
  (Murmur) curve. FINDINGS3: the Charger (Infested curve) and Corrupted Heavy Gunner (Orokin
  curve) were wrong in origin/main.
- **Status damage.** Status damage multiplies the DoT seed, not the "+1": `(seed x (1 + faction)
  x (1 + status damage) + 1) x C x M x (1 + faction)`. Lab: +100% on Electricity or Heat gives
  10,000 n + 5 (10,005 for one stack); the old form gave 10,010.
- **Unit curves for Narmer.** Narmer units keep the Grineer curves only by default; Amalgam
  Kucumatz and Narmer Militant scale on the Corpus curves and Archon Amar on the default curve
  through their curve groups in the data (tested at level 100 against the census).

Self-test 884 / 884 (22 new, numbers from FINDINGS3 and `census.jsonl` levels: Electricity and
Heat 10,005 and 20,005, faction DoT 8,456.5, Magnetic x1.125 / x2 at 2 / 9 stacks vs 1, Charger
6,974 / 35,298, Corrupted Heavy Gunner 167,050, Narmer Militant 50,692, Amalgam Kucumatz
84,486 / 6,672, Archon Amar (damageable) 3,233,820, Penta Ranger 29,449, the faction
corrections, Acolyte, Thumpers, Directors, Scavenger Drone, Executioner Gorth, Cestra Target,
Tusk Reaver, Kuva Trokarian, and the same-name guard). Two older tests changed with the status
damage rule: the riven Status Damage +90% test is now (100 x 1.9 + 1) / 101, and the Heat "+1"
sharing test uses seed 1001.

## 7. Verification gate (cb5275e, f636f00)

Rule (user, 2026-12-11): a value that clashes with the wiki or any other source goes into Simulacrum only once OpenWF
testing matches it. A reading that is only a bound (armour read at the 200 floor), a test of a different unit or variant,
or a formula that does not fit every measured case is not a match. The full audit is in `VERIFY-AUDIT.md`.

- **Gate.** `Simulacrum/tools/unverified.json` lists 122 enemy fields (name, faction before any correction, field, the
  value kept, the candidate, its source, why it is unverified and what would verify it). `merge_enemies.cjs` lets no source
  change a gated field, so it keeps the wiki value. To apply a value once the lab verifies it, delete its entry and run
  `node tools/merge_enemies.cjs` again (a second run is still byte-identical). `--no-gate` gives the ungated merge (the
  same file as 123dd06); `--provenance <file>` writes which source gave each field.
- **Audit.** `Simulacrum/tools/audit_enemies.cjs` runs the merge without the gate, compares every changed value with the
  wiki (with Underframe for the 111 units only Underframe has), and classifies it. Verified: the 13-unit lab table; a census
  read of the agent the wiki describes (the wiki InternalName agent or avatar; where the wiki gives none, the agent
  Underframe links to the name) that is not an armour read of 200; a census curve fit of that agent; a census read
  confirms the base level it was taken at. Result: 253 changed values, 131 verified and kept, 122 unverified and
  reverted. `--write-gate` writes `unverified.json`, `--md` writes the audit.
- **Magnetic break off.** The break (8 Electricity instances of max / 150) fits the low-stack reads but not the 9-stack
  ones ((max / 15 + 1) x 0.5), so it is off by default, as on origin/main. `engage.unverifiedMagneticBreak: true` turns it
  on (the self-tests of the break use it); the breakdown says "Magnetic break: not applied (unverified)". The Magnetic
  shield and Overguard multiplier (x2 + 0.25 per stack, measured) stays.
- Self-test 887 / 887: the Executioner, armour floor and Narmer curve tests now assert the kept values; new tests for the
  break being off by default.

### Unverified, not applied

Each is a row in `VERIFY-AUDIT.md` and `tools/unverified.json`, and its WIKI-DIFFS.md row says what would verify it.

- **Armour read at the 200 floor** (a bound): Tusk Reaver 500 (not 200), Ghoul Devourer and Lt Lech Kril 250 (not 200).
- **Executioners**: the census read the `/Events/WFGrineerChampion*` agents, the wiki describes `GrineerChampion*`. Back
  to the wiki: Garesh 350 / 600 / 150, Reth 250 / 350 / 75, Nok 250 / 500 / 150, Dok Thul 600 / 600 / 300 (shield 500
  read on the event agent is held back too), Dhurnam 600 / 600 / 300, Gorth 500 / 800 / 325 (health / shield / armour).
- **Census of another agent**: Amalgam Alkonost 650 / 300 (census 500 / 100 of AmalgamCarrusAgent), Deimos Saxum 750
  health (census 350 of SplitterAgent), Terra Anti MOA 200 shield / 100 armour (census 0 / 0 of VenusBipedBaseAgent),
  Narmer Glaxion MOA 60 / 300 (census 150 / 210 of the Kahl's Garrison agent).
- **Underframe only** (no OpenWF read; armour reads of 200 are the floor): armour of the 16 Corpus Champions (50, not
  200), the four Corpus Target dummies (50, not 75), Deimos Saxum (70), Demolisher Juggernaut (50), Thermic Raknoid,
  Mite Raknoid, Remech Osprey (50), Oxium, Juno and Vapos Oxium Osprey (40), Gyre Hyena (50), Vay Hek Terra Frame (225),
  Executioners Garesh / Reth / Nok / Dok Thul (wiki), Narmer Power Carrier (none); health of the Demolisher and Deimos
  Rogue Bonewidow (1,880, not 4,500 / 3,800) and Demolisher Bonewidow shield (none, not 1,000); Remech Osprey and Terra
  Plasmor Crewman shield (200, not 100).
- **Unit curves inferred, not measured** (34 units): 29 Narmer units with Corpus agents or names (Corpus Tech, Detron,
  Elite, Nullifier, Prod, Sniper and Tech Crewmen and Rangers, MOAs, Ospreys, Raknoid, Jailer, Machinist, turrets,
  dropships) go back to the Grineer curves, and Archon Amar, Boreal and Nira (wiki records) and the Boreal and Nira
  damageable phases to the Narmer (Grineer) health curve. Measured curves stay: Narmer Crewman, Disc MOA, Shield Osprey
  (lab), Narmer Militant, Archon Amar (damageable phase), Penta Ranger, Sikula, Terra Auto Turret and the rest of the
  census curve fits.
- **Magnetic break** (above).
- Kept although unverified, because there is nothing older to go back to: Acolyte armour 50 (Underframe; the census
  read 200, the floor; the wiki has no armour for Acolytes).
## 8. Installer and updates (branch kanye345/feat-installer)

- `Simulacrum-setup-<version>.exe` (NSIS, `desktop\installer.nsi`, `build.ps1 -Installer`): per user, no admin,
  `%LOCALAPPDATA%\Programs\Simulacrum`, the same Desktop and Start Menu shortcuts as `install.ps1`, an
  Installed apps entry under HKCU, lzma, the app icon; closes a running copy; replaces only the app's own
  files; offers the WebView2 Runtime when it is missing; `/S`, `/S /RELAUNCH`, `/D=`. The uninstaller asks
  before deleting `%LOCALAPPDATA%\Simulacrum`.
- One version number in `desktop\version.txt` (1.0.0), compiled into the exe's file properties, the
  manifest and the window title ("Simulacrum 1.0.0").
- Update check in the launcher: GitHub's latest release of Kanye345/Simulacrum, once per start and at most
  every six hours; Install now / Later / Skip this version; the setup's SHA-256 (asset `digest` or a
  `.sha256` asset) is checked before it runs. Failures are quiet and go to `%LOCALAPPDATA%\Simulacrum\update.log`.
- `desktop\release.ps1` builds, checksums, refreshes the root copy and publishes with `gh release create`
  (`-DryRun` stops before publishing). Release notes in `desktop\release-notes\`.
- User data was already outside the install folder (`%LOCALAPPDATA%\Simulacrum\webview`); nothing moved.
## Where Simulacrum follows the game over the wiki

Each of these is also a row in `Korp\_scratch\damage\WIKI-DIFFS.md`.

- **Blast** (F43): each proc detonates on its own 1.5 s later for 0.3 x the modded base,
  armour-reduced, no faction; the wiki's 10-stack detonation for 3x the hit is not what hits the
  target.
- **Armour cap** (F48): damage reduction stops at 90% (2,700 armour); the wiki's A / (A + 300)
  keeps rising.
- **Bind, Marrow, Rend** (F11): Tau with a physical (IPS) mod takes the whole physical type plus
  the Tau and is neutral to every faction; the wiki gives no amount.
- **Magnetic** (F41): shields and Overguard take x2 + 0.25 per stack (x4 at 9 stacks). The break on
  health is not applied (unverified, section 7).
- **DoT +1** (F31, F36, F37): the tick keeps its "+1"; Heat, Electricity and Gas consolidate their
  live stacks into one tick with one "+1"; status damage does not multiply the "+1".
- **Cold** (F38): +0.1 for the first stack, then +0.05; Overguard holds Cold at 4.
- **Acolytes** (S48): 2,500 health and 1,500 shields at level 1 (wiki 5,500 / 2,500, Underframe
  3,500 / 500).
- **Enemy stats from the census**: Thumpers x1.5 (wiki 9,000 / 12,000 / 15,000), Venus Directors
  0 shield (wiki 1,200), Scavenger Drone 925 shield (wiki 25), Kuva Trokarian Overguard 117 (wiki 2), Corpus Target dummies 1,200 shield (the wiki
  agrees; Underframe 400), faction corrections (Syzygy Infested, The Hyena Pack Corpus).
- **Unit curves** (F53): the level curve follows the unit, not the faction, for the measured units
  (Narmer Crewman, Disc MOA, Shield Osprey, Militant, Archon Amar, Penta Ranger, Sikula).
- **Shield gate** (F52): no gate on a Grineer Lancer (not modelled as a gate in Simulacrum).
## Open questions

- Cold cap 9 or 10 without Overguard: the lab saw at most 8 stacks.
- Magnetic break on armoured or non-Grineer units: armour, faction row and Viral are assumed
  to apply to the Electricity instances.
- Innate Overguard scaling (assumed: the Eximus Overguard curve) and whether faction mods
  count against Overguard.
- Steel Path factors were measured before Update 45.
- Underframe-added units have no `head` or `type`; they use the faction defaults.
- Magnetic break at high stacks: the break seed grows with stacks (9 stacks: ticks of (max / 15 + 1) x 0.5 for over 9 s); the low-stack 8 x max / 150 does not fit, so the break is off until one form fits every measured case.
- Executioners: the census read the `/Events/WFGrineerChampion*` agents (Underframe's link), the wiki describes the Rathuum `GrineerChampion*` agents; their health (125-400 vs the wiki's 250-600) may belong to the event variants only. Wiki values kept until the Rathuum agents are read.
- Faction-corrected units (Syzygy, Mutalist Cannon Battery, The Hyena Pack) keep their old curves: not measured.
- Terra Rocket Turret has no census curve fit; it stays on the Corpus curves while the Auto Turret fitted the Grineer ones.
- 174 U45 units the census measured that neither the wiki nor Underframe has (Tau Primes, Uriel, Circuit of Hell units) are not added.
