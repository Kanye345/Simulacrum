# Calculation audit (2026-12-10, second pass)

Every number the app shows was checked for **structure** (where it comes from and in what order values combine) and **logic** (whether the formula is right under the latest rules).

- **Reference:** wiki.warframe.com, pages read as raw wikitext on 2026-12-10. Page revisions are given in the rows.
- **Patch history:** `PATCH-HISTORY.md` (1,570 versions; 2,136 damage-relevant changes, newest Hotfix 45.0.1 of 2026-12-09).
- **App:** branch `feat/u45-tau-damage` as it is on disk, with uncommitted changes. Self-tests: **572 of 572 pass**.
- **No app code or data was changed.**

Verdicts:

- **OK**: matches the wiki and the latest patch.
- **FIX**: the app differs from the wiki or the latest patch.
- **APP**: an approximation the app chose on purpose; the row says what it costs.
- **UNVERIFIED**: neither the wiki nor the patch notes say; the row names what would settle it.
- **CONFLICT**: wiki pages, or a wiki page and a patch note, disagree. It is flagged and neither side is picked.

File references are `file:line` in `Simulacrum/site/js/` unless another folder is named.

## Status (2026-12-11)

All FIX findings F1 to F29 were approved and implemented. Section 7 keeps the findings as they were found, for reference.

- **Data pipeline:** tools/convert.pl, luaparse.pm and merge_research.pl, the research JSON, and site/data regenerated.
- **Logic:** engine.js, rules.js, state.js.
- **Display:** insights.js, the views, rail.js, cards.js.
- **Self-tests:** 707 of 707 pass, 135 of them new.
- **Bundled page:** rebuilt with `desktop\build.ps1 -PageOnly`. `Simulacrum.exe --check` reports it loaded with 4 tabs on the desktop host.

All worked examples now agree with the wiki: E1 per shot 56.9094 (the base crit multiplier is now quantized), E3 procs restored, E4 91, E6 3.82, E7 45.845, E8 7.488, E11 300 shots.

Still open:
- the CONFLICT items, in particular the Blast 10-stack detonation on the target (unchanged);
- the UNVERIFIED items;
- the APP items.

The Galvanized mods' "On Kill" condition now starts off in a slot, like every other slot condition: tick it and set the kills.

## Re-verification of the fixes recorded in the first pass

| # | First-pass finding | Re-checked against | Result |
|---|---|---|---|
| 1 | Weak point damage x1.5 on heads (engine.js:750-756) | Enemy Body Parts (rev 2026-11-27): "(3 + 1.5 x (3.5 + 0.75)) = 9.375x"; Primary Acuity (rev 2026-09-28) | Holds. Self-test "Extra weak point bonus ... 4.5" passes |
| 2 | Headshot damage bonuses form their own group; Cernos Prime separate | Enemy Body Parts "(...) x (1 + 0.3 + 0.4) = 15.9375x"; Target Acquired (rev 2026-07-26) "stacks additively with other sources of headshot damage bonuses"; Primary Deadhead (rev 2026-09-24) "Cernos Prime's headshot bonus ... stacks multiplicatively" | Holds. **CONFLICT inside the wiki**: Damage/Calculation (rev 2026-11-04) "Weak Point Damage bonuses include Target Acquired" still adds it to the weak point multiplier. Three pages say otherwise |
| 3 | DoT seed takes the head multiplier on head hits | Slash, Heat, Toxin, Electricity and Gas pages: "Additional Multipliers include ... multipliers on Enemy Body Parts" | Holds. Whether the 2x headcrit bonus enters the seed is still UNVERIFIED. Primary Deadhead adds that Electricity and Gas ticks can headshot on their own (1.69x with Deadhead); the engine does not model that |
| 4 | The "+1" counts once per consolidated tick (Heat, Electricity, Gas) | Damage/Calculation DoT section, worked Gas and Heat examples | Holds. The engine's 1/n split per proc is an APP stand-in with negligible cost |
| 5 | Enemy scaling binary32 order (tiny) | Enemy Level Scaling (rev 2026-12-08) | Still open: 83,817.545 vs 83,817.547 at L100 (E1). Tiny |
| 6 | Kinbound Sentient damage summed per mod (x2.4 with both) | Kinbound Hornet Strike / Gunslinger (rev 2026-12-10): x1.33 per mod at set level 1, x1.7 at set level 2 (rank 10); faction bonuses add (Faction Damage Mods, Roar) | The app follows the general faction rule (E12). Still UNVERIFIED for this pair: settled by an in-game number for both mods against a Sentient |

The first pass also marked two rows OK that this pass finds wrong:

- "Overguard blocks status while intact". The Overguard page says Overguarded enemies still receive status effects (finding F2).
- Impact's status duration. It is not in the first-pass table, but the engine has 1 s where the wiki has 6 s (finding F16).

## Worked examples

Each example was run in the app (localhost:8765, the real data files, through `buildModel()` and `solve()`). The same setup was then computed by hand from the wiki formulas, with a separate perl implementation of the wiki's binary32 level-scaling order (scratch script, not in the repo). Common settings: Debuffs Manual with no stacks unless stated, body hits, quantization on, Recoil off.

| # | Build vs enemy | Wiki (hand) | App | Agrees? |
|---|---|---|---|---|
| E1 | Braton Prime (35 dmg: 1.75 I / 12.25 P / 21 S, CC 12%, CD 2.0, FR 9.58, mag 75, reload 2.15) + Serration, Split Chamber, Point Strike, Vital Sense, Primed Bane of Grineer vs Heavy Gunner L100 | S = 92.75. Quantized: I 5.796875, P 31.8828125, S 55.0703125. Health 83,817.547 (f32 order); armor 2700 so DR 0.9. CC 0.30, CD 4.4 (4.401074 with the quantized base CD). Per projectile 14.825508; per shot 56.9094 (56.9003 without CD quantization). Uptime 75 / (75 + 9.58 x 2.15) = 0.784543. Slash tick (92.75 x 2.02 x 1.55 + 1) x 0.35 x 1.55 = 158.0846 | health 83,817.545; per projectile 14.825508; per shot 56.9003; uptime 0.784543; Slash tick 158.0846 | Yes, except CD quantization (-0.016%) and a 0.002 HP float-order difference |
| E2 | Braton Prime + Hammer Shot, 5 Tau stacks | SC = 0.26 x 1.8 x 1.5 = 0.702 | 0.702 | Yes |
| E3 | Eximus Heavy Gunner L100, Overguard intact, Braton Prime + Hammer Shot | Overguard 12 x f(99) = 195,098.06; Eximus health 1800 x 279.39 = 502,905.28. Status procs per shot unchanged (Overguard page: Overguarded enemies still receive status effects): I 0.029, P 0.161, S 0.278 | Overguard 195,098.10; health 502,905.27; **procs per shot 0 / 0 / 0** | Scaling yes; **status no** |
| E4 | Braton Prime + Galvanized Aptitude (2 kill stacks), 2 statuses on the target | 35 x (1 + 2 x 0.4 x 2) = 91 | **63** (stacks ignored: 35 x (1 + 0.4 x 2)) | **No** |
| E5 | Braton Prime + Serration + Galvanized Aptitude, Debuffs Auto, Heavy Gunner L100 | Impact lasts 6 s: 0.22 procs/s x 6 = 1.32 stacks, so 3 statuses; S = 35 x (2.65 + 0.4 x 3) = 134.75 (176.75 with the 2 stacks of E4) | Impact lasts 1 s: 0.22 stacks, so **2 statuses; S = 120.75** | **No** |
| E6 | Arca Plasmor (1x head) + Target Acquired, Point Strike, Vital Sense, head hit, Heavy Gunner L1 | head 1 x 1.6 = 1.6; no headcrit bonus (Critical Hit): 1.6 x (1 + 0.55 x 2.52) = 3.8176 | **6.9152** (1.6 x (1 + 0.55 x (2 x 3.52 - 1))) | **No** |
| E7 | Nagantaka Prime (1.7 I / 15.6 P / 155.7 S) + Serration vs Heavy Gunner L100 | Impact quantizes to 0 and "will not register"; per projectile P 4.2980 + S 41.5470 = 45.845 | **46.845** (Impact row gets the armor minimum of 1) | **No** (+2.2%) |
| E8 | Braton Prime + Serration, Hellfire, Cryo Rounds, Primed Bane of Grineer vs Heavy Gunner L100; one Blast proc on health | 0.3 x (92.75 x 1.55) x 1.55 x 1.12 crit x 0.1 DR = 7.487 (6.685 without crit, as the Blast page writes it) | **4.830** (faction applied once) | **No** (-35%) |
| E9 | Gram Prime heavy attack (1800: 360 I / 90 P / 1350 S, CC 32%, CD 2.6) + Blood Rush, Pressure Point, Organ Shatter, 220 hits, Heavy Gunner L100 | CC 0.32 x (1 + 0.4 x 11) = 1.728; CD 4.94; quantized 742.5 / 247.5 / 2970; Grineer Impact x1.5; x0.1 DR = 433.125; x (1 + 1.728 x 3.94) x 12 = 40,583.74 | 40,583.74 | Yes |
| E10 | Lanka charged shot + Serration (CalcIgnoresFireRate) | eff FR 1 / 1 s; uptime 10 / (1 x 2 + 10) = 0.8333 | 1; 0.8333 | Yes |
| E11 | Braton Prime + Serration + Energized Munitions (75%) + Void Fuel (40%, active) | ammo efficiency capped at 75% (Hotfix 44.1.3): 300 shots per magazine, uptime 300 / (300 + 9.58 x 2.15) = 0.9357, sustained 97.34 | **100%, unlimited magazine, uptime 1, sustained 104.03** | **No** (+6.9%) |
| E12 | Lex Prime + Kinbound Hornet Strike + Kinbound Gunslinger vs Battalyst | each mod x1.7 at set level 2 (Kinbound pages); faction bonuses add (Faction Damage Mods, Roar): x2.4 | x2.4 (one mod: x1.33) | Follows the general rule; the pair itself is not documented |
| E13 | Heavy Gunner L100 Steel Path | level 200: health 300 x f(192) x 2.5 = 355,373.40; armor 2700, not multiplied | 355,373.38; 2700 | Yes |
| E14 | Braton Prime + Serration, 10 Cold stacks | CD 2.0 + 1.0 (the Cold bonus doubles while Frozen) = 3.0 | 3.0 | Yes |

## 1. Data pipeline (tools/convert.pl, tools/merge_research.pl)

The whole pipeline was regenerated into the scratchpad (`perl tools/convert.pl research/wiki_raw <tmp>`, then `perl tools/merge_research.pl <tmp> research`). It reproduces `site/data` byte for byte. The only difference is the effect order of Tainted Shell and Vile Precision, which research/u45-tau-notes-2.md:25 documents. So the files on disk are what the pipeline makes.

The live wiki `Module:Mods/data` (rev 2026-12-10 08:12) is byte-identical to `research/wiki_raw/Module_Mods_data.lua`. Rows marked verified were reproduced by the lead; the others come from the area review, with lines cited.

| Item | Where (file:line), inputs | Units, sign, rank, key | Wiki rule (page / patch) | Example: wiki vs app | Verdict |
|---|---|---|---|---|---|
| Ammo efficiency sources | buffs/mods/incarnon `ammoEfficiency`; engine.js:937 clamps to 0..1 | fraction, additive pool | capped at 75% since Hotfix 44.1.3 (2026-10-22) | Akstiletto Prime + Zazvat-Kar + Akimbo Slip Shot: sum 1.40, so the app shows an endless magazine; wiki 160 shots. E11 (verified) | **FIX** |
| Arcane Pistoleer | buffs.json `ammoEfficiency 1`, rank-scaled (rules.js:394) | infinite ammo faked as 100% | Hotfix 44.1.3: "60% (10% unranked) chance for Infinite Ammo, 12 s" | rank 0: app +16.7% permanent ammo efficiency; wiki 10% chance of infinite ammo | **FIX** (needs its own infinite-ammo flag, rank on the chance) |
| Killing Blow (and the riven splice "Melee Damage on Heavy Attack") | mods.json `heavyDamage 1.2`; engine.js:695 multiplies | separate multiplier | Melee page: "Melee Damage on Heavy Attack ... is additive with damage bonuses from mods like Pressure Point" | heavy attack with Primed Pressure Point: x5.83 vs x3.85 (verified in data and page) | **FIX** (+51%) |
| Galvanized Steel, Amalgam Ripkas True Steel | merge_research.pl:93 replaces the parsed effects (which carry `heavyX2`) with the audit's, which do not | x2 on heavy attacks lost | card "(x2 for Heavy Attacks)"; patches 26.1 (2019-11-22) and 37.0 (2024-10-02) | 20% base CC heavy attack: 42% vs 64% (Galvanized Steel); 57.4% vs 94.8% (Ripkas) (verified) | **FIX** |
| Critical Focus (archgun) | convert.pl:225 rewrites "X% Critical Chance and Damage", then :241 maps "Damage" to `base` | cc + base instead of cc + cd | "+60% Critical Chance and Damage when Aiming" (Module:Mods/data) | aiming archgun with CD 2.0: CD 2.0 and x1.6 base vs CD 3.2, no base (verified) | **FIX** |
| Stinging Truth | mods-audit.json `mag 40` | relative +4000% instead of flat +40 | "+40 Magazine Capacity" (Module:Mods/data) | Viper (14): 574 rounds vs 54 (verified) | **FIX** |
| Synth Charge | convert.pl:241 "Bonus Damage" -> `base`; merge_research.pl:199 drops the research entry (`mult 2`, "multiplicative with Hornet Strike per wiki") | additive vs separate | card "+200% Bonus Damage on final shot"; other.json cites the wiki | final shot with Hornet Strike: x5.2 (app) vs x9.6 (research) | UNVERIFIED-leaning FIX: settled by the Synth Charge page (not downloaded); the research note says multiplicative |
| Arcane rank-5-only passives | buffs.json `flat: true`; rules.js:394 scales every effect by rank | passive at every rank | Arcane Enhancement table: "- / - / - / - / - / +30%"; "Rank 5 bonuses are Passive" | Primary Deadhead rank 4: headshot +25% and recoil -41.7% vs 0 and 0 (verified in data) | **FIX** (same for Secondary Deadhead, both Merciless, both Dexterity) |
| Attack-level fields | convert.pl:102 reads only `AmmoCost`; :51-66 read Reload / ReloadDelay / ReloadRate / Accuracy at weapon level only | lost per attack | Module:Weapons/data | Coda Bassocyst alt-fire `Ammocost = 4` (lower-case in the Lua): 24 vs 6 shots per magazine; Zenith semi-auto reload 1.6 vs 1.4 s; Kuva Kraken alt-fire 1.5 vs 2.0 s; Tenet Plinx alt-fire battery replaced by the weapon's | FIX (small) |
| Child (AoE) attacks | convert.pl:87 writes `parent`; nothing reads it | no charge time, no Incarnon charges | Damage/Calculation (charge rate; Incarnon uses its charges) | Opticor Charged Shot AoE fires at 1/s vs 0.33/s; Braton Prime Incarnon Form AoE counts reloads of the 75-round magazine | APP (costs the AoE rows' DPS) |
| `math.huge` | luaparse.pm:89-95 | infinite becomes missing (0) | Module:Weapons/data | Fluctus punch through 0 vs infinite | FIX (small) |
| Tail conditions | convert.pl:199-210 knows "while Aiming", not "while Aim Gliding" | always on | card | Aero Agility +100% reload always on | FIX (small) |
| "Non-Critical hits deal +240% damage" (Cull the Weak) | convert.pl:241 | base on every hit | card | applied to crits too | FIX (companion only) |
| "Fire Rate cannot be modified" (Cannonade) | parsed line dropped | lock missing | card | Cannonade + Lethal Torrent: +60% vs 0 | FIX (small) |
| Latent parser phrases | convert.pl:242 "slam attack damage" -> base; :256 "weak point critical chance" -> cc; :241 "throw damage" -> base | wrong keys for future unaudited mods | Melee: Slam Damage is multiplicative | nothing ships wrong today | FIX (latent) |
| Enemy head 0 | state.js:684 `Number(e.head) \|\| 3` | 0 becomes 3 | Lua "Head: 0.0x" | Undying Flyer head hit x3 vs x0 | FIX (small) |
| Enemy dedupe | convert.pl:354 keeps the first table per name and faction | — | — | Cannon Battery, Condor Dropship (Orb Vallis), Senta Turret, Rogue Voidrig (Deimos) variants cannot be chosen | APP |
| Steel Path health bonus field | convert.pl:378-380 stores `SteelPathHealthBonus` (14 units), never read | — | The Steel Path | Juggernaut +1800 on Steel Path ignored | UNVERIFIED (the unit pages would settle it) |
| U45 factions | enemies.json from 2026-12-05 | no Fornax Drowners or Sump Dazannah units | Update 45 | only as Custom enemy | APP (data not yet on the wiki modules) |
| Impact, Puncture and Slash mods after Update 45 | Module:Mods/data: Heavy Trauma +90%, Fanged Fusillade +120%, Sawtooth Clip +90% (pre-U45) | — | Update 45: "IPS mods reworked", values only in collapsed spoilers of the official notes | — | UNVERIFIED (settled by the reworked values on the wiki) |
| Primed Heavy Trauma | app 2.75 from the wiki page | — | **CONFLICT inside the wiki**: Module:Mods/data says +165%, the mod page +275% | — | flagged; the app follows the page |
| Kinbound values | mods-audit setLevel 1/2 | x1.33 / x1.7 per mod | Kinbound pages | — | OK (pair: UNVERIFIED) |
| Faction mods, weapon stats, charge/burst storage, calc flags, slam 2x/3x data, extraHeadshot, falloff, Incarnon attacks and variants, enemy stats | convert.pl, merge_research.pl | spot-checked against the Lua and the wiki: Serration, Point Strike, Vital Sense, Primed Bane, Galvanized Aptitude data, Condition Overload, Blood Rush, Weeping Wounds, Arcane Avenger, Target Acquired, Sensate mods, Enough for Everyone, Crimson Overture, Braton Prime, Lanka, Epitaph, Heavy Gunner, Nikana Prime slams | — | — | OK |
| Card text of x-multipliers at low rank | cards.js:101 | display | Primed Bane rank 0 = x1.05 | card shows x0.1 | FIX (display) |
| Combo duration units | convert.pl:258 | seconds and fractions in one pool | Melee Combo | Body Count + Corrupt Charge "+11.5" | FIX (display) |
| Heavy slam rate | rules.js:676 makes Heavy Slam kind `heavy`; engine.js:922 divides by wind-up | — | Melee: "Heavy Slams do not have any wind up" | heavy slam DPS too low | FIX (small) |

## 2. Selection and stacking (state.js, rules.js)

How a ticked mod, arcane or buff becomes engine effects: `selections()` (state.js), then `expandEntry` (rules.js:367-458) with conditions (`condKind`/`condActive`, rules.js:148-157, :362-365), stack counts (`stackCount` :335-340), rank (:392-394), strength (`casterStrength` :265-289), auras (`auraParts` :346-361) and set levels (:374). After that, `aggregate()` (engine.js:298-349) puts each effect into its pool. Rows marked verified were reproduced by the lead in the app; the rest come from the area review (a perl re-implementation of analyze/expandEntry run on the real data), with code lines cited.

| Item | Where (file:line), inputs | Wiki rule (page) | Stacking group and order | Example: wiki vs app | Caps, edge cases | Verdict |
|---|---|---|---|---|---|---|
| Galvanized Aptitude / Savvy / Shot per-status bonus | rules.js:181 skips the condition for `coPerStatus`; :189 marks it `noStack`; :413-420 then k = 1. Data: 0.4, maxStacks 2 / 2 / 3, "On Kill" | +40% per status per kill stack, up to 2 (Galvanized Aptitude table "@ 2 Stacks +80%"); Galvanized Shot 3 stacks | base damage pool on the original base (correct group, engine.js:612-616) | E4: 91 vs 63 (verified); with Serration and 3 statuses 176.75 vs 134.75; Galvanized Shot 3 statuses: 35 x 4.6 = 161 vs 77 (verified) | with 0 kills the app still gives +40% per status | **FIX**. selftest.js:100-102 uses a synthetic entry with the 2 stacks baked into 0.8 and must change with the fix |
| Condition Overload status cap | data maxStacks 16 ignored; state.js:702, :727 clamp to 20 | at most 16 unique statuses | — | Manual 20: +1600% vs +1280% | Auto reaches at most 15 | FIX (minor) |
| Vigilante / Gladiator set bonus | buffs.json set entries, maxStacks 6, default = max (rules.js:194-197); `equippedSets` (state.js:616-623) counts only `modSet` (Kinbound) | 5% tier-up per Vigilante piece, 30% with six (Critical Hit, Vigilante Set) | critTierUp / ccCombo pools | 3 Vigilante mods: 0.30 vs 0.15 tier-up (verified); body average at CC 50%, CD 2: 1.650 vs 1.575 | pieces on the Warframe cannot be seen by the app, so a typed count is still needed | **FIX** (default to the equipped weapon pieces) |
| Kinbound set level | rules.js:374, :398; state.js:616-623 | x1.33 per mod at set level 1, x1.7 at set level 2 (Kinbound pages) | one faction pool | E12: x2.4 (verified) | x1.7 once per set would make the app 41% high | UNVERIFIED |
| Compound conditions | `condKind` rules.js:148-157: the first keyword wins (aim > heavy > slam > slide > head) | Galvanized Scope / Crosshairs: "On Weak Point Hit, while aiming" (Update 44.0 weak point standardization) | — | Aiming on, body hit: CC 0.504 vs 0.12 (verified: +320% from both effects at default max stacks) | the 12 s buff after a weak point hit is real, so "on with Aiming" is right only after a weak point hit | **FIX** (the gate drops the weak point half; allow all-of conditions) |
| Combo-scaled buffs on guns and companions | state.js:629 `comboMult: isMelee ? comboMultiplier(hits) : 1`; rules.js:423 | Secondary Outburst: +240% at 12x (entry note); Tandem Bond per combo multiplier | cc / cd / base pools | Secondary Outburst on Lex Prime, 220 hits: 0 vs +240% (verified in code) | ctx.comboMult also ignores initial combo (engine.js:525-526 does not) | **FIX** |
| Strength-type buffs not scaled by the caster's strength | rules.js:159 `NO_STRENGTH_SCALE`, :256-259 | Provoke: the 50% cap "is reached at 250% Ability Strength" (entry note, Provoke) | additive strength pool | Provoke cast at 250%: +50% vs +20% | the data caps (0.5, 1.5, 3) can never be reached | **FIX** |
| Corrosive Projection entered twice | Enemy view field (state.js:689, enemy.js:114) and the aura entry (rules.js:419) both feed engine.js:560 | 18% per copy, at most 4 copies (72%) | additive strip | field 4 + aura 1 copy: 90% (verified); field 4 + aura 4: 100% vs 72% max | — | **FIX** (one input, or cap the copies at 4 in total) |
| Headshot crits default | state.js:140 `headCrits: true`, kept across enemy picks; engine.js:759 | Corpus humanoids and most Murmur and Techrot heads do not headcrit (Enemy Body Parts) | — | Corpus Crewman, head, tier 1, CD 2: 12 vs 6 | — | **FIX** (default per faction, reset on enemy pick) |
| Overguard intact | state.js:685; enemy.js:147; engine.js:973 | Overguard page | — | E3 | — | **FIX** (see Enemy) |
| Unique status count, Auto vs Manual | state.js:702 (>= 0.5 stacks, weapon procs only) vs :725 (>= 1, buff minimum stacks included) | — | consumers rules.js:415, engine.js:610 | Piercing Roar (5 Puncture) + CO on a Heat-only weapon: Auto misses Puncture (-0.8 x base) | — | FIX (minor) |
| Flensing Spikes (per Puncture stack) | rules.js:416 reads the typed stacks only | — | additive strip | ignores Puncture from buff minimum stacks (engine.js:556 uses them) | — | FIX (minor) |
| Booleans stored as text | buffs.json `"capScales": "JSON::PP::false"` (Pillage, Symphony of Mercy), `"JSON::PP::true"`, `"variable": "T"` | — | — | JavaScript reads all of them as true; Pillage's cap becomes 1 x strength (masked by the total clamp engine.js:560) | — | FIX (data, merge script output) |
| Riven traits for companion melee weapons | views/weapon.js:265-270, state.js:653 vs rules.js:648-653 | Riven Mods: robotic weapons use their class's values (Deconstructor = Melee) | — | 5 companion Glaive / Melee weapons get gun traits | — | FIX (minor) |
| Riven values after 44.1.3 / Update 45 | rules.js:552-621 | dispositions retired (all 1.2); IPS x1.5; no Tau trait | same pools as mods, fromMod true | typed values from the game already include both | — | OK |
| Rank scaling | rules.js:392-394 `(rank + 1) / (maxRank + 1)` | linear for mods (Serration, Galvanized) | — | — | arcanes with non-linear rank rows or rank-dependent max stacks are scaled linearly | APP |
| Stack defaults | rules.js:335-340, :197 | — | — | fully stacked by default | fractional typed stacks pass unrounded | APP |
| Level field with Steel Path | state.js:685, enemy.js:31-36 | +100 levels | — | typing the in-mission level and ticking Steel Path adds 100 twice | — | APP (label) |
| Shotgun sidearms get Pistol and Shotgun Amp and the Shotgun arcanes | rules.js:74-75 | Shotgun Amp, Shotgun Vendetta pages | — | Kuva Brakk | — | UNVERIFIED |
| Checked, OK | Roar / Primed Bane / blessings in one faction pool, two Roars impossible (one entry), Eclipse x strength as a separate multiplier, Xata's Whisper extra hit, Blood Rush 12x = +440%, CP aura x4 = 72%, aura Coaction arithmetic, Parasitic Link strength, riven pools, duplicate mod refusal, Incarnon tier exclusivity, selection order (slots, then buffs) | — | — | — | — | OK |

## 3. Engine (site/js/engine.js), step by step

Every row is a variable or formula of `calculate()` and its helpers.

### 3.1 Enemy

| Variable | Where computed, inputs | Wiki formula (page, read 2026-12-10) | Last change (PATCH-HISTORY) / follows? | Example: wiki vs app | Stacking and order | Caps, rounding, edge cases | Verdict |
|---|---|---|---|---|---|---|---|
| Level, Steel Path | `scaleEnemy` engine.js:248-264. Inputs: enemy level, Steel Path toggle (state.js:685) | +100 levels; x2.5 health and shields; armor not multiplied (The Steel Path) | 36.0 (2024-06-18) armor no longer multiplied, shield double application fixed; 45 (2026-12-09) Tau Steel Path keeps it / yes | E13: 355,373.40 vs 355,373.38 | Steel Path multiplies after the level curve | level >= 1 (state.js:685) | OK |
| Health, shield and armor curves | `smoothMult` :191-196, `HEALTH_CURVES` :197-204, `SHIELD_CURVES` :205-210, `ARMOR_CURVE` :211 | f1/f2 per faction group, smoothstep from 70 to 80; g-terms in binary32 (Enemy Level Scaling, rev 2026-12-08) | 36.0 (2024-06-18) faster growth after 75-80 / yes | E1: 83,817.547 vs 83,817.545 | multiplier x base value | q = level - base level, floored at 0 by `pw` :59; level 1 gives x1 | FIX (tiny): the engine sums f1 + (f2 - f1) x s with f1/f2 already holding the 1, where the wiki adds the 1 last; it also skips f32 on the base x multiplier. 0.002 HP at L100 |
| Faction groups | `healthGroup` :212-221, `shieldGroup` :222-229 | Health tabs "Anarchs, Corrupted", "Murmur, Sentient, and Unaffiliated" | 45 (2026-12-09) new factions / yes, by mirroring (code comment :41-44) | — | — | Fornax Drowners -> Sentient group, Sump Dazannah -> Anarchs group: the wiki has no curve tab for them yet | UNVERIFIED (U45 factions): settled by an Enemy Level Scaling tab for them |
| Armor | :260 `clamp(armor x mult, 200, 2700)` | initial armor clamped 200..2700 (Armor) | 36.0 (2024-06-18) / yes | E1: 6,442 raw -> 2,700 | — | enemies with 0 base armor stay 0 (:260) | OK |
| Net armor | :560-564 `(armor - flat) x (1 - strip) x (1 - corrosive) x (1 - heat)`; strip = ability strips + Enemy-tab % + 0.18 x Corrosive Projection count (max 4) | Heat x Corrosive x (1 - 18% x CP) multiply; CP adds with ability strips (Corrosive Projection, Damage/Heat Damage, Armor) | 32.0 (2022-09-07) ability strips on total; 36.0 / yes | — | additive pool (abilities + CP), then x Corrosive, then x Heat | clamped to [0, 1]; flat strip subtracted first: the wiki gives no order for flat strip | OK; the order of flat strip is UNVERIFIED (settled by a flat-strip source page) |
| Corrosive strip | `corrosiveStrip` :164-170 | 26% + 6% per stack, 80% at 10; +2 (+3 Tauforged) max stacks; 14 stacks = 100% (Damage/Corrosive Damage) | 27.2 (2020-03-05) / yes | 10 stacks 0.80; 13 stacks 0.98 | multiplicative | fractional stacks interpolated (:172) | OK |
| Heat strip | :562 steady state 0.5 when Heat stacks > 0; ramp `heatRampStrip` :178-183 in the kill simulation | 0 / 15.9 / 29.3 / 40.5 / 50% every 0.5 s x (1 + status duration) (Damage/Heat Damage) | 26.0 (2019-10-31) / yes | — | multiplicative | the 6 s recovery after Heat ends is not modelled (:1141) | OK (steady state is APP: costs the ramp in the per-shot figures only; the kill simulation ramps) |
| Damage reduction | `armorReduction` :184-187 | 0.9 x sqrt(A / 2700); above 2700 A / (A + 300) (Armor) | 36.0 / yes | E1: 0.9 | — | A <= 0 gives 0 | OK |
| Minimum 1 damage per type | :851, :870 `max(1, h x DM)` | "each damage type has a minimum damage of 1" (Armor); a type that quantizes to 0 "will not register" (Damage/Calculation) | — | E7: 45.845 vs 46.845 | per type, per projectile | applied to types with q = 0 too | **FIX**: skip the minimum when the quantized value is 0 |
| Type modifiers | `TYPE_MOD_TABLE` :24-40, `typeModifier` :188 | x1.5 / x0.5 per faction (Damage/Overview Table rev 2026-12-10; Damage/Tau Damage x1.5 vs Sump Dazannah) | 36.0; 45 / yes | E1: Impact x1.5 vs Grineer | after faction, before armor | Bind, Marrow, Rend x1 (no cells on the wiki) | OK |
| Viral / Magnetic | `viralBonus` :162 used at :559 | +100%, +25% per stack, 325% (Damage/Viral, Damage/Magnetic) | 27.2; 31.6 (Viral not on Overguard); 36.0 (Magnetic on Overguard) / yes | — | multiplies health (Viral) or shield and Overguard (Magnetic) | stacks clamped 0..10 | OK |
| Toxin through shields | :854 | Toxin bypasses shields (Damage/Calculation, Damage/Toxin) | 27.2 / yes | — | — | special units (Hounds) not modelled | OK |
| Overguard | :262, `overguardMult` :243-246, :855 (Void x1.5) | 12 x f(level - 1), smoothstep 45-50; neutral except Void x1.5 (Overguard, Enemy Level Scaling) | 31.5, 31.6, 36.0, 37.0 / yes | E3: 195,098.06 vs 195,098.10 | Overguard first, then shield, then health (kill simulation :1251-1261) | Magnetic applies; Viral does not | OK |
| Overguard blocks status | :973 `blockedByOG`, :992 | enemies with Overguard still receive status effects; they ignore crowd control and take at most 4 Cold stacks (Overguard rev 2026-12-02) | 31.5 (2022-04-27); player-only proc immunity 33.6 (2023-07-27) / **no** | E3: 0 procs vs 0.029 / 0.161 / 0.278 per shot | — | the Enemy tab toggle "Overguard intact" | **FIX**: keep procs; cap Cold at 4 while Overguard is up |
| Eximus health and shields | `eximusGrowth` :230-237, `eximusHealthBase` :238-241, `eximusShieldBase` :242 | the Eximus tabs (Enemy Level Scaling) | 36.0 (2024-06-18) / yes | E3: 502,905.28 vs 502,905.27 | — | Entropic Eximus 90% non-melee damage reduction (44.0.1) not modelled | OK (Entropic Eximus: APP gap) |
| Vulnerability | :566-574 | ability pages; vulnerability applies to shields and Overguard since 37.0 | 37.0 (2024-10-02) / yes | — | multiplicative sources x (1 + additive group) x (1 + per type) | — | OK |

### 3.2 Build: base, elements, multishot

| Variable | Where computed, inputs | Wiki formula (page) | Last change / follows? | Example | Stacking and order | Caps, rounding, edge cases | Verdict |
|---|---|---|---|---|---|---|---|
| Base damage, conversion | :586-601 (`Bt` from the attack's damage; `convert:`) | Damage/Calculation | — | E1: 35 | conversion before any bonus | conversion fraction clamped to [0, 1] | OK |
| Progenitor | :602-606 | Kuva/Tenet element added as innate base | — | — | part of B, so it takes base mods and Condition Overload | — | OK |
| Flat base | :607-609 | added before mods, keeping the split (Incarnon pages) | — | — | before the base multiplier | B = 0 keeps gFlat = 1 | OK |
| Modded base S | :615-616 `S = B' x (1 + base) + B x per-status bonus` | Condition Overload: base x [1 + damage mods + CO x n] x (1 + elemental mods) | 30.5 (2021-07-06) CO 120% -> 80% / yes | E1: 92.75; E9: 3,960 | one additive pool with Serration / Pressure Point | per-status term off for AoE (:612-613) | OK |
| Galvanized per-status bonus | :612 `B.perStatus x uniq`; the value comes from rules.js | +40% per status per kill stack, up to 2 stacks (Galvanized Aptitude) | 30.5 / **no** (see stacking) | E4: 91 vs 63 | same pool as CO | — | **FIX** (in rules.js, see Selection) |
| Plated Round | :578-583 `0.15 x sqrt(5 x mag)` added to base | Primary Plated Round: bonus additive to base damage; scales with the reloaded amount | — | — | base pool | full magazine assumed | APP: assumes a full reload |
| Elements | `combineElements` :69-91, :657-662 | slot order, innate last; each combined sum quantized once (Damage/Calculation) | 26.0; 37.0.7; 38.0 parallel elements / yes | Damage/Calculation Nagantaka example reproduced by self-test | S x bonus | negative element values skip combining (:72) | OK |
| Physical mods | :650-655 | scale only the weapon's own type (Damage/Calculation) | 33.6 (IPS mods to 90%); 45 rework | — | (1 + physical) on that type | below -100% the type is removed | OK |
| Bind / Marrow / Rend | :627-649, :663 `S x (physical + Tau)` | made only from an IPS mod + a Tau mod on a weapon with base physical damage; beams cannot form Bind; Bind only from direct damage (Damage/Bind, Marrow, Rend pages; U45 notes). The amount is not given anywhere | 45 (2026-12-09) / partly | — | like an elemental mod | caps 10/8/10 (`STATUS_MAX` :49), durations 6 s placeholder (:45-46) | UNVERIFIED: the amount formula and durations. Settled by arsenal numbers of an IPS + Sensate build, or by the wiki adding the formula |
| Quantization | `quantize` :61, :673-677 | sign x floor(abs(x) x 32 + 0.5) / 32 of modded base (Damage/Calculation) | — | E1 | per type | Off switch (C.quantize) | OK |
| Faction | :679-681, `aggregate` :333-334 | one additive pool, x(1 + f) on the hit (Faction Damage Mods, Roar) | 34.0 (2023-10-18) shown as multipliers, values unchanged / yes | E1: x1.55 | after quantization, before type modifiers | — | OK |
| Separate multipliers | :683-690 | product; the per-status share of S is not multiplied (Damage/Calculation, Parasitic Link example) | — | — | product | — | OK |
| Multishot | :766-769 | base x (1 + mods); fraction = chance (Multishot) | 27.2 / yes | E1: 1.9 | — | — | OK |

### 3.3 Crit and headshots

| Variable | Where computed, inputs | Wiki formula (page) | Last change / follows? | Example | Stacking and order | Caps, rounding, edge cases | Verdict |
|---|---|---|---|---|---|---|---|
| Crit chance | :710-720 | base x (1 + relative + BR x (combo - 1)) + flat; Puncture +5%/stack flat, not on AoE (Critical Hit, Blood Rush, Damage/Puncture) | 30.5 Blood Rush 40%; 33.6 Puncture / yes | E1 0.30; E9 1.728 | weak point CC joins the relative group on head hits (Enemy Body Parts) | floored at 0; `ccSet` overrides | OK |
| Crit damage | :724-739 | base x (1 + relative) x multipliers + flat (Cold, Crepuscular); base CDM quantized to 32/4095 (Critical Hit) | 33.6 / 36.0 Cold / yes | E1: 4.4 vs 4.401074; E14: 3.0 | flat terms after | no quantization of the base | **FIX (tiny)**: quantize base CD (+0.016% in E1) |
| Cold crit bonus | `coldCritBonus` :147 | +0.1, +0.05 per stack, 0.5 at 9; doubles while Frozen; not on AoE (Damage/Cold) | 36.0 (2024-06-18) / yes | E14 | flat | Overguard/bosses 4 stacks not enforced | OK; CONFLICT (wording) with the 36.0 note "double critical damage", see PATCH-HISTORY Part C |
| Crit tiers | `critTable` :127-145 | tier = floor(CC), next with frac; tier multiplier 1 + tier x (CD - 1); Vigilante +5% tier-up each (Critical Hit, Vigilante Set) | 13.5; 21.0 / yes | — | — | tier-up only on crits (min(1, CC)) | OK |
| Head multiplier | :743-758 | (part + 1.5 x weak point damage) x (1 + headshot bonuses); Cernos Prime multiplicative (Enemy Body Parts, Primary Acuity, Target Acquired, Primary Deadhead) | 32.0 (3x); 44.0 / yes | E6: 1.6 | — | AoE cannot headshot (:518) | OK. CONFLICT inside the wiki: Damage/Calculation still adds Target Acquired to the weak point multiplier |
| Default head multiplier | state.js:122 `e.head != null ? e.head : 3` | Murmur and Techrot heads are usually about 1.5x (Enemy Body Parts) | — | 23 of 26 Murmur and 10 of 13 Techrot units have no head value, so they get 3 | — | — | **FIX** (data default) |
| Headshot crit | :759-762, `critTable` :132 | HS x (1 + tier x (2 CD - 1)); no headcrit for weapons with a 1x default head multiplier, even when raised; none on Corpus humanoids (Critical Hit, Enemy Body Parts) | — / **no** for 1x weapons | E6: 3.8176 vs 6.9152 | — | "Headshots can crit" is a manual toggle (enemy.js:148), on by default for every enemy | **FIX** for 1x weapons; APP for the per-enemy headcrit flag (the user must switch it off for Corpus) |

### 3.4 Status and damage over time

| Variable | Where computed, inputs | Wiki formula (page) | Last change / follows? | Example | Stacking and order | Caps, rounding, edge cases | Verdict |
|---|---|---|---|---|---|---|---|
| Status chance | :704-708, :723 | (base + base adds) x (1 + mods) + flat, x (1 + 0.1 Tau); forced procs not multiplied (Status Effect, Damage/Tau) | 37.0 / yes | E2 0.702 | Tau last | Tau stacks clamped 0..10 | OK |
| Procs and weights | :972-998 | weights follow the damage distribution of the hit; > 100% gives extra procs (Status Effect; 27.2) | 27.2 / yes | E1 Slash 0.2933/shot | — | immune types excluded | OK |
| Status durations | `STATUS_DURATION` :45-46 | Impact (Stagger) 6 s (Status Effect duration table, Damage/Impact Damage) | 33.6 / **no** | E5 | — | the engine has Impact 1 s. The Status Effect summary line says "flinches for 1 second": that is the stagger animation, and both tables say 6 s | **FIX** |
| Stack caps | `STATUS_MAX` :49-50 | Impact 5, Puncture 5, Cold 10, others 10; Marrow 8 | 33.6; 36.0; 45 / yes | — | — | Cold 4 under Overguard and on bosses not modelled | OK (Cold under Overguard: FIX, together with the Overguard row) |
| DoT tick | `dotTick` :269-276, :1001-1059 | (sum of seeds + 1) x C x M; C 0.35 / 0.5; M = (1 + element) x (1 + faction) x (1 + status damage); seed = modded base x (1 + faction) x crit x body part (Damage/Calculation DoT, type pages) | 36.0 status damage; 38.5.1/38.6 augments / yes | E1: 158.0846 | faction twice | the "+1" split 1/n for consolidated types (APP, negligible) | OK |
| Blast proc | :1029-1031 `0.3 x seed x (1 + faction) x (1 + status damage)` | 0.3 x modded base x (1 + faction) x (1 + faction) x (1 + status damage) (Damage/Blast Damage) | 36.0 (2024-06-18) / **no** | E8: 7.487 vs 4.830 | faction must apply twice, like the other procs | crit: the Blast page formula has no crit term while Damage/Calculation says each stack records the hit's damage H | **FIX** (second faction factor); crit term: UNVERIFIED |
| Blast detonation on the target | `blastDetonation` :152-160, kill simulation :1191-1203 | Damage/Blast Damage: "The detonating enemy only receives the single target damage and is not dealt this AoE damage" (10 x 0.3H). Status Effect agrees. Damage/Calculation: the stacks combine into one 3 x sum(H) blast "centered on the enemy" | 36.0 / CONFLICT | a build that reaches 10 stacks gains up to x10 on Blast in the app | — | the engine applies the 3 x sum(H) to the target (its own trace says the pages disagree) | CONFLICT inside the wiki, flagged. The type's own page and Status Effect both say the target takes only 10 x 0.3H |
| Gas instance cap | `DOT_INSTANCE_CAP` :52 | 10 instances, the oldest replaced (Damage/Gas) | 27.3 / yes | — | — | — | OK |
| DoT seed on head hits | :1004-1005 | "Additional multipliers include ... multipliers on Enemy Body Parts" (Slash, Heat, Toxin, Electricity, Gas pages) | — | — | x head multiplier | whether the 2x headcrit bonus enters the seed is not stated; Electricity and Gas ticks can land headshots themselves (Primary Deadhead: 1.69x with Deadhead), not modelled | OK; 2x headcrit in the seed UNVERIFIED |
| Slash on crit (Hunter Munitions) | :982 `slashOnCrit x min(1, CC) x hits` | 30% chance of a forced Slash on a critical hit, independent of status chance (Hunter Munitions) | — / yes | — | added to Slash procs per shot | Internal Bleeding and Hemorrhage are `info` only in mods.json (not modelled), so their Impact-to-Slash procs are missing | OK; Internal Bleeding / Hemorrhage: APP gap |

### 3.5 Rate, magazine and kill

| Variable | Where computed, inputs | Wiki formula (page) | Last change / follows? | Example | Stacking and order | Caps, rounding, edge cases | Verdict |
|---|---|---|---|---|---|---|---|
| Effective fire rate | :913-935 | auto/semi/held = modded; charge 1 / (charge + 1/FR); burst N / (1/FR + (N - 1) x delay) (Damage/Calculation) | 17.4.3 / yes | E10 | attack speed joins fire rate for melee | heavy: (1 + FR + wind-up speed) / wind-up (APP) | OK |
| CalcIgnoresFireRate / CalcIgnoresReload | :929-930, :950 | Lanka: wiki calc ignores fire rate; Epitaph: ignore reload (Damage/Calculation note) | 45 data / yes | E10 | — | — | OK |
| Ammo efficiency | :937 `clamp(B.ammoEfficiency, 0, 1)` | capped at 75% since Hotfix 44.1.3 (2026-10-22); former 100% sources became "Infinite Ammo" | 44.1.3 / **no** | E11: uptime 0.9357 vs 1.0 | additive pool | — | **FIX**: cap at 0.75; model Infinite Ammo sources (Arcane Pistoleer, now a chance for Infinite Ammo) as a separate flag |
| Shots per magazine, uptime | :945-957 | shots / (shots + eff x reload); Vectis -1; Epitaph ignores reload (Damage/Calculation) | — | E1, E10 | — | `Math.ceil` of fractional shots per magazine (:947): the wiki divides without rounding | OK (ceil: APP, negligible) |
| Melee combo | `comboMultiplier` :93 | 1 + floor(hits / 20), 2x..12x; only heavy attacks (Melee Combo) | 26.0 / yes | E9: 12 | — | Venka Prime 13x and Dex Nikana 11 hits per tier not modelled | OK (two weapon passives: APP gap) |
| Heavy, slam, finisher | :692-698, :840-842 | Slam Damage multiplies other melee damage; slams 2x / heavy slams 3x with falloff to 50% / 70% (Melee) | 35.5; 39.0 / yes in data (Gram Prime slam 600 Impact, heavy slam 900 Blast) | — | x kind multiplier | slam height scaling (39.0) not modelled | OK (height: APP) |
| Falloff | `falloffFactor` :489-495, :778-781 | 1 - R x clamp((d - start) / (end - start)) (Damage Falloff) | 27.2 / yes | — | the CO share ignores falloff | — | OK |
| Stance combos, kill simulation, spread, recoil, travel | :902-909, :1064-1296, :376-487 | no wiki formula (the wiki melee DPS formula leaves physical combo bonuses out) | — | — | — | — | APP |

## 4. Weapon-class special cases

| Class / case | Where (file:line) | Wiki rule (page) | Last change / follows? | Example | Verdict |
|---|---|---|---|---|---|
| Melee combo multiplier | engine.js:93, :525-526 | 1 + floor(hits / 20), 2x to 12x, heavy attacks only (Melee Combo) | 26.0 (2019-10-31) / yes | E9: 12 | OK; Venka Prime 13x and Dex Nikana 11-hit tiers: APP gap |
| Heavy attacks | engine.js:692-698, :840-842; rate :922 `(1 + FR + wind-up speed) / wind-up` | x combo; "Melee Damage on Heavy Attack" adds to base damage (Melee) | 26.0 / no for Killing Blow (F3) | E9: 40,583.74 | OK, except F3 and F8 (x2 heavy crit lost) |
| Slams and heavy slams | weapon data (Slam 2x Impact, falloff to 50%; Heavy Slam 3x Blast, to 70%) | Melee: 2x / 3x, falloff 50% / 70%, Slam Damage multiplicative, heavy slams have no wind-up | 35.5 (2024-03-27); 39.0 height scaling / yes in data | Gram Prime: 600 / 900 | OK; heavy slam rate F23; height scaling APP |
| Stances | engine.js:103-124, :902-909, :923; stances.json | the wiki melee DPS formula uses the average combo multiplier and the combo length (Damage/Calculation) | — | 423 of 423 combos agree on the combo rate | APP (physical combo bonuses and forced procs modelled beyond the wiki formula) |
| Beams | engine.js:396-399, :790-797 | continuous weapons: ramp-up assumed full in the wiki DPS; beams cannot form Bind (Bind page) | 22.13.3 to 22.15; 45 / yes | — | OK; percent-then-flat Beam Range order: APP (stated as assumed in the trace) |
| AoE and falloff | engine.js:489-495, :516-518, :612-613, :717-718 | AoE cannot headshot; CO and Galvanized not on AoE; Puncture CC and Cold CD not on AoE (Damage/Calculation, Status Effect, Galvanized Aptitude) | 32.0 (2022-09-07) / yes | — | OK |
| Charged weapons and bows | engine.js:924-930, :954 | 1 / (charge + 1/FR); Lanka ignores fire rate | — / yes | E10 | OK; AoE child rows of charged attacks lack the charge time (APP, Opticor AoE 1/s vs 0.33/s) |
| Incarnon | engine.js:951 (Incarnon charges, no reload); incarnon.json; views/incarnon.js | shots = Max Incarnon Charge (Damage/Calculation) | 31.5; 44.1.3 values / yes | Braton Prime Incarnon Form: 200 charges | OK, except F4 (base multishot units) and the chance perks (APP) |
| Companion weapons | state.js:653, rules.js:648-653 | robotic and companion melee use their class's riven traits (Riven Mods) | — | 5 companion Glaive / Melee weapons offered gun traits | FIX (minor, F26); Tandem Bond 0 (F17) |
| Ability damage | engine.js:318 (`abilityDamage` ignored, listed as "Not modelled") | — | — | — | APP (stated in the trace: weapons only) |
| CalcIgnoresFireRate / CalcIgnoresReload | engine.js:929-930, :950; weapons.json flags (Lanka; Epitaph, Epitaph Prime) | wiki calc flags; Damage/Calculation Epitaph note | 45 data / yes | E10 | OK |

## 5. Outputs: views, Insights and the result column

Checked: `views/breakdown.js`, `enemy.js`, `weapon.js`, `buffs.js`, `incarnon.js`, `insights.js` and `rail.js` against the object `calculate()` returns (engine.js:1315-1324, arsenal :1299-1304). The rows marked "verified" were reproduced by the lead in the code or the running app. The others come from the area review, with the code lines cited.

| Shown item | Where (file:line), source field | Rule it claims or should follow | Edge cases | Verdict |
|---|---|---|---|---|
| "Overguard intact (blocks status)" toggle and its notes | enemy.js:147 label; enemy.js:55 "none of them applies"; insights.js:358-367 and :671 (copies of engine.js:973); breakdown.js:119 chance per hit next to 0 procs/s; rail.js:60-62 no statuses; state.js:694-702 Auto stacks and status count 0 | Overguard page: statuses still apply, crowd control is ignored, Cold max 4 | — | **FIX** (verified, E3; time to kill 1,038 s with the toggle vs 97 s without, Eximus Heavy Gunner L100) |
| Head multiplier label | insights.js:241 `head x res.HS`; breakdown.js:91 `(head multiplier r.HS)` | the engine uses `res.headMult` = HS x (1 + headshot bonuses) x Cernos (engine.js:756-758) | — | **FIX** (verified): with Target Acquired the label says x3 while 4.8 is used |
| Crit chance formula text | insights.js:210-212 | Blood Rush counts 0.4 x (combo - 1); weak point CC only on head hits; slide CC only on slides (engine.js:714) | the final number `res.CC` is right | **FIX** (text, verified): Blood Rush at 12x shows "+40%" where 440% is used |
| Crit damage formula text | insights.js:221-228 | engine.js:739 adds Melee Doughty (`cdSpecial`) | — | FIX (text) |
| Condition Overload line on area attacks | insights.js:146-151 | the engine gives 0 on AoE (engine.js:612-613) | uniq 0 still prints "for each of 0" | FIX (text) |
| Enemy row parts | insights.js:255-279 | the factor includes falloff and per-type vulnerability, but no part names them | — | FIX (text) |
| Weapon view: Reload on battery weapons | insights.js:522: base `W.reload` (data) vs now = engine `reloadTime` (engine.js:942-944, 0.5 s floor + mag / rate) | base and modded must use one formula | Cyngas 1.25 -> 1.5 s, Dual Decurion, Prisma Dual Decurions, Imperator, Imperator Vandal, Phaedra show "worse" with no mods | **FIX** (verified in code). Whether the 0.5 s floor applies to an innate delay under 0.5 s is UNVERIFIED: settled by the in-game arsenal reload of Cyngas |
| Weapon view: Total under "Damage / Projectile" | weapon.js:48, insights.js:534-535 (`Q x ms`) | per shot under a per-projectile header | — | FIX (label) |
| Combo multiplier label | weapon.js:101 `comboMultiplier(S.cond.hits)` | engine.js:525-526 adds initial combo and combo buffs | Corrupt Charge, 0 hits: label x1, heavy attack uses x2 | FIX (label) |
| Arsenal status vs crit | engine.js:1300 `cc` includes derived CC, `sc` excludes derived SC | treat both the same | Cestra Wiseman's Regard does not move SC; Dera High Ground moves CC | FIX (consistency); which one the in-game arsenal shows is UNVERIFIED |
| Combo duration row | insights.js:542 sums seconds (Body Count 12) and fractions (Corrupt Charge -0.5) in one pool | Melee Combo: base 5 s | display only | FIX (display) |
| Rail armor line | rail.js:66 armor before strip next to DR after strip | show net armor | — | FIX (label) |
| Eximus "own base health" note | enemy.js:166-168, insights.js:612-613 | the number is the Eximus base at this level (engine.js:257) | — | FIX (label) |
| Puncture and Cold texts on AoE | insights.js:644-645 | not on AoE (Damage/Puncture, Damage/Cold) | — | FIX (text) |
| Heat tick text | insights.js:653 omits "reduced by armor" | engine.js:1017 Heat ticks take armor | — | FIX (text) |
| Kill ledger per-pool shots | insights.js:372-386 direct hits only | the result row is the engine's shot-by-shot count | lines do not add up when DoT helps | APP: say "direct hits only" |
| "Per shot" for melee | rail.js:166, insights.js:301 | melee hits | — | FIX (wording) |
| Box values | rules.js:51-59 `fmtStatValue`: King's Gambit "0" instead of "x0"; Overhand "+20%" though it sets 20% | — | — | FIX (display) |
| Incarnon perk units (shown here and used by the engine) | incarnon.json: Bronco Rain of Lead `ms 2`, Strun Blazing Barrel `ms 0.05` per stack, Burston Forceful Finality `ms 5`, Miter Plentiful Mayhem `multishotShotMult 20` | "+2 Base Multishot" adds to the base (9 pellets, not 21); Burston: "added before mods, and is thus multiplied by multishot mods"; Miter "+20" (Torid's same perk +60% is stored 0.6) | Burston agrees only without multishot mods | **FIX** (data, verified: Bronco 7 x 3 = 21 instead of 9) |
| Incarnon chance perks | Felarx, Laetum, Phenmor evolution 5 `mult 20, chance 0.5`, counted as always on when ticked | "50% chance to deal +2000% on non-critical hits" | expected x8 at 30% CC vs x21 | APP (documented behind "?"): put the chance on the plate |
| Everything else checked | the type table columns, Overguard column, status table, DoT note, Insights base, mods, elements, faction, separate, multishot, Bind text, fire rate, burst, sustained, range group, enemy pools, Viral, Magnetic, Corrosive, Cold texts, Steel Path note, rail pools, stance labels (423 of 423 combos agree) | — | — | OK |

## 6. Formulas kept in two places (drift risk)

| # | First place | Second place | Agree today? |
|---|---|---|---|
| 1 | Overguard blocks status: engine.js:973 | insights.js:358, :671 | yes (both wrong per the wiki) |
| 2 | Condition Overload / Galvanized sum: engine.js:612-614 | insights.js:146 | no on AoE |
| 3 | Crit chance: engine.js:711-720 | insights.js:210-218 (text) | no (Blood Rush, weak point, slide) |
| 4 | Crit damage: engine.js:724-739 | insights.js:221-228 (text) | no (Melee Doughty) |
| 5 | Head multiplier: engine.js:756-758 | insights.js:241, breakdown.js:91 (`res.HS`) | no with headshot bonuses |
| 6 | Combo multiplier: engine.js:525-526 | state.js:629 (ctx), weapon.js:101 (label) | no with initial combo or combo buffs |
| 7 | Armor strip: engine.js:560-563 | insights.js:617-623 | yes |
| 8 | Unique status count: state.js:702 (Auto, >= 0.5 stacks) | state.js:725 (Manual, >= 1, buff minimum stacks); engine kill simulation :1117 (sum of min(1, stacks)) | no (three rules) |
| 9 | Puncture stacks: engine.js:556 (with buff minimum) | rules.js:416, state.js:629 (typed only) | no with Piercing Roar |
| 10 | Tau factor: engine.js:705 | insights.js:646 | yes |
| 11 | Reload: engine.js:942-944 | insights.js:522 base `W.reload` | no on 6 battery weapons |
| 12 | Mod effects: convert.pl:144-281 (parser) | mods-audit.json (replaces it wholesale, merge_research.pl:88-98) | lost `heavyX2` on 2 mods; `co` patched back by name at rules.js:446 |
| 13 | Rank factor: rules.js:394 | cards.js:90-101 | no on x-multipliers (card text) |
| 14 | Stack rule: rules.js:189-199 | views/weapon.js:198-208 | yes, but the Galvanized fix must change both |
| 15 | "Melee Damage on Heavy Attack": `heavyDamage` (Killing Blow, riven splice rules.js:586) | `base` (Melee Assimilation) | no: same wiki term, two groups |
| 16 | Weapon type lists: convert.pl:302, merge_research.pl:135, :37-49 | rules.js:643 | yes |
| 17 | Faction names: convert.pl:130-133 | engine.js `BANE_GROUP` | yes |
| 18 | Ammo cost fallback: engine.js:936 | insights.js:337 | yes |
| 19 | Attack kind by name: rules.js:676 (`/heavy/`) | engine.js:513-514 (`/slam/`) | yes |
| 20 | Strength-scaled display value: rules.js:317, :333, :430, :497, :508 | — | yes |

## 7. Findings, ranked by how much they change real numbers

Each finding gives an example in the form "<build> vs <enemy>: app says A, wiki/patch says B (version, date)" and a proposed fix. Nothing has been changed.

### Large: changes common builds by 30% or more

**F1. Galvanized Aptitude, Savvy and Shot ignore their kill stacks and are on without a kill.** rules.js:181, :189.
- Example: Braton Prime + Galvanized Aptitude (2 kills), 2 statuses, vs any enemy. App modded base 63, wiki 91 (Galvanized Aptitude; Update 30.5, 2021-07-06).
- With Galvanized Shot at 3 stacks and 3 statuses the app gives 77, the wiki 161.
- Proposed fix: in `analyze`/`expandEntry`, skip the condition and stack exemption only for Condition Overload (`e.co`), so the Galvanized mods get their "On Kill" toggle and kill stacks (default max). Update selftest.js:100-102, which bakes 2 stacks into 0.8.

**F2. "Overguard intact" blocks every status for the whole fight.** engine.js:973, :992, plus the UI text (enemy.js:55, :147) and insights.js:358, :671.
- Example: Braton Prime + Serration, Split Chamber, Point Strike, Vital Sense, Primed Bane, Hammer Shot vs Eximus Heavy Gunner L100, Auto. App time to kill 1,038 s, wiki rule 97 s.
- Source: the Overguard page says Overguarded enemies still receive status and ignore only crowd control (Update 31.5, 2022-04-27; player-only immunity Update 33.6, 2023-07-27).
- Proposed fix: remove `blockedByOG`. While Overguard is up, cap Cold stacks at 4 (and Cold's crit bonus with it). Relabel the toggle "Overguard up: crowd control ignored, Cold max 4", and fix the two insights.js copies and the enemy.js note.

**F3. Killing Blow (and the riven "Melee Damage on Heavy Attack") multiplies instead of adding to base damage.** mods.json `heavyDamage`, engine.js:695.
- Example: Gram Prime heavy attack + Primed Pressure Point + Killing Blow vs any enemy. App x5.83, wiki x3.85 (Melee page, "Melee Damage on Heavy Attack").
- Proposed fix: store Killing Blow and the riven splice as `base` effects gated to heavy attacks (as Melee Assimilation already is). Keep `heavyDamage` only for sources the wiki calls multiplicative.

**F4. Incarnon "Base Multishot" perks are stored as relative multishot; Miter's +20 is stored as x21.** incarnon.json.
- Examples:
  - Bronco + Rain of Lead vs any enemy: app 21 pellets, wiki 9 ("+2 Base Multishot"; Incarnon).
  - Strun + Blazing Barrel x5: app 15, wiki 12.25.
  - Miter Plentiful Mayhem: extra shots deal x21 in the app; the description says +20.
- Proposed fix: a new stat `msBase` that adds to the attack's multishot before `(1 + mods)`, used by Rain of Lead, Blazing Barrel (Strun) and Forceful Finality. Store Miter as 0.2 if the perk page confirms +20%.

**F5. Headshot crits are on for every enemy by default.** state.js:140, kept across enemy picks.
- Example: any crit build vs Corpus Crewman, head hit, tier-1 crit, CD 2. App 12x, wiki 6x (Enemy Body Parts: Corpus humanoids, most Murmur and much of Techrot do not headcrit).
- Proposed fix: set the default per enemy faction when an enemy is picked (off for Corpus humanoids, Murmur and Techrot), and keep the toggle for exceptions.

**F6. Murmur and Techrot heads default to 3x.** state.js:122, :684; enemies.json has no head value for 23 of 26 Murmur and 10 of 13 Techrot units.
- Example: any head-hit build vs a Murmur unit with no data. App head x3, wiki about x1.5 (Enemy Body Parts).
- Proposed fix: default head 1.5 for The Murmur and Techrot when the data has none. Also keep a head value of 0 as 0: Undying Flyer is now 3 through `Number(e.head) || 3`.

**F7. Weapons with a 1x head still get the 2x headcrit bonus.** engine.js:759-762.
- Example: Arca Plasmor + Target Acquired, Point Strike, Vital Sense vs Heavy Gunner, head hit. App 6.915, wiki 3.818 (Critical Hit: "If a weapon defaults to a 1x headshot multiplier it will not benefit from the critical bonus").
- Proposed fix: no headcrit when `A.extraHeadshot <= -2` (the 1x-head weapons).

**F8. Galvanized Steel and Amalgam Ripkas True Steel lost "x2 for Heavy Attacks".** merge_research.pl:93.
- Example: melee with 20% CC, heavy attack, Galvanized Steel. App 42% CC, wiki 64% (card; Update 37.0, 2024-10-02). Ripkas: 57.4% vs 94.8% (Update 26.1, 2019-11-22).
- Proposed fix: add `heavyX2: true` to both entries in mods-audit.json, and a data test that every "(x2 for Heavy Attacks)" card has the flag.

**F9. Blast procs apply faction damage once.** engine.js:1030.
- Example: Braton Prime + Serration, Hellfire, Cryo Rounds, Primed Bane of Grineer vs Heavy Gunner L100, one Blast proc on health. App 4.83, wiki 7.49 (Damage/Blast Damage; Update 36.0, 2024-06-18).
- Proposed fix: multiply the Blast tick by (1 + faction) a second time, as `dotTick` does.
- Linked **CONFLICT**: the app applies the 10-stack detonation (3 x the sum of H) to the target itself, up to x10 on Blast. Damage/Blast Damage and Status Effect say the target takes only the 10 x 0.3H, while Damage/Calculation says the blast is "centered on the enemy". Your call; the type's own page argues for 10 x 0.3H on the target.

**F10. Vigilante and Gladiator set bonuses default to 6 pieces.** buffs.json set entries, rules.js:197.
- Example: Braton Prime with 3 Vigilante mods vs any enemy. App 30% tier-up chance, wiki 15% (Critical Hit; Vigilante Set).
- Proposed fix: give the set mods a `modSet` and default the bonus to the equipped weapon pieces, plus a typed count for Warframe pieces.

**F11. Galvanized Scope and Crosshairs switch on with Aiming alone.** rules.js:148-157.
- Example: Braton Prime + Galvanized Scope, Aiming on, body hits only. App CC 50.4%, wiki 12% until a weak point hit lands (Update 44.0 weak point standardization, 2026-09-23).
- Proposed fix: let a condition need both keywords: aim plus a "weak point hit / kill" toggle.

**F12. Critical Focus gives +60% base damage instead of +60% crit damage.** convert.pl:225, :241.
- Example: aiming archgun with CD 2.0 + Critical Focus. App CD 2.0 and x1.6 damage; card CD 3.2 and x1 damage.
- Proposed fix: the rewrite at convert.pl:225 should produce "Critical Damage", or add an audit entry.

**F13. Stinging Truth gives +4000% magazine.** mods-audit.json `mag 40`.
- Example: Viper + Stinging Truth. App 574 rounds, card 54.
- Proposed fix: `magFlat 40`, plus a data test that no relative `mag` value is above 3.

### Medium: about 5-30%, or large but narrow

**F14. Ammo efficiency has no 75% cap.** engine.js:937.
- Example: Braton Prime + Serration + Energized Munitions + Void Fuel vs Heavy Gunner L100. App: endless magazine, sustained 104.03. Patch: 75% cap, 300 shots, sustained 97.34 (Hotfix 44.1.3, 2026-10-22).
- Proposed fix: clamp to 0.75. Add an `infiniteAmmo` flag for Arcane Pistoleer (rank on its chance) and the other Infinite Ammo sources, then F15 goes with it.

**F15. Arcane Pistoleer is a rank-scaled 100% ammo efficiency.** Example: rank 0 gives a permanent +16.7%; the patch gives a 10% chance of infinite ammo (Hotfix 44.1.3). Proposed fix: see F14.

**F16. Impact status lasts 1 s instead of 6 s.** engine.js:45.
- Example: Braton Prime + Serration + Galvanized Aptitude, Auto, vs Heavy Gunner L100. App counts 2 statuses (S 120.75), wiki 3 (S 134.75) (Status Effect duration table; Update 33.6, 2023-07-27).
- Proposed fix: `Impact: 6`.

**F17. Secondary Outburst and Tandem Bond are 0 on guns and companions.** state.js:629.
- Example: Lex Prime + Secondary Outburst, 220 melee hits typed. App +0% CC/CD, entry note +240% at 12x.
- Proposed fix: one combo count for the whole loadout, so ctx.comboMult applies to non-melee slots (and adds initial combo as the engine does).

**F18. Buffs that raise Ability Strength are never scaled by the caster's strength.** rules.js:159.
- Example: Provoke cast by an ally at 250% strength. App +20%, entry note +50% (cap).
- Proposed fix: scale strength-type buffs by the caster's strength (ally: the typed strength; self: base + other adds), then apply their caps.

**F19. Corrosive Projection can be counted twice.** state.js:689 + aura entry.
- Example: Heavy Gunner L100 with CP 4 in the Enemy view plus the CP aura. App 90-100% strip, wiki at most 72% (Corrosive Projection).
- Proposed fix: one input, or cap aura copies plus the field at 4.

**F20. Arcane rank-5-only passives apply at every rank.** rules.js:394 with `flat` effects.
- Example: Primary Deadhead rank 4 head hit. App headshot +25%, wiki +0% (Arcane Enhancement: rank 5 passives).
- Proposed fix: a `rankMaxOnly` marker on those effects (Deadheads, Merciless, Dexterity).

**F21. Synth Charge is additive base damage; the research entry (multiplicative) is dropped.** merge_research.pl:199.
- Example: final shot with Hornet Strike. App x5.2, research x9.6.
- Proposed fix: confirm on the Synth Charge page first. If it is multiplicative, move the research value into mods-audit.json.

**F22. Attack-level data is dropped.** convert.pl:51-66, :102.
- Example: Coda Bassocyst alt-fire. App 24 shots per magazine, Lua 6. Zenith semi-auto reload 1.6 vs 1.4 s.
- Proposed fix: read `AmmoCost` case-insensitively and read Reload / ReloadDelay / ReloadRate / Accuracy per attack.

**F23. Heavy slam DPS is divided by the heavy wind-up.** engine.js:922. Example: any heavy slam: rate 1 / wind-up instead of the attack speed (Melee: "Heavy Slams do not have any wind up"). Proposed fix: skip the wind-up for slams.

### Small: under 5%, or rare

**F24. A damage type that quantizes to 0 still deals the armor minimum of 1.** engine.js:851, :870.
- Example: Nagantaka Prime + Serration vs Heavy Gunner L100. App 46.845 per projectile, wiki 45.845 (Damage/Calculation, Armor).
- Proposed fix: skip the minimum when `q == 0`.

**F25. Small data parses.**
- Fluctus punch through lost (`math.huge`).
- Aero Agility always on.
- Cannonade fire-rate lock missing.
- Cull the Weak applies to crits.
- Proposed fix: one parser rule each.

**F26. Small stacking items.**
- Condition Overload status count not capped at 16.
- Auto status count misses statuses that only a buff forces (Piercing Roar).
- Flensing Spikes ignores buff Puncture.
- Booleans stored as text in buffs.json (`"JSON::PP::false"`).
- Companion melee weapons offered gun riven traits.

**F27. Base critical multiplier not quantized to 32/4095.** engine.js:725.
- Example: E1. App 56.900 per shot, wiki 56.909 (Critical Hit, rev 2026-09-02).
- Proposed fix: `Math.floor(clamp(cd, 0, 32) * 4095 / 32 + 0.5) * 32 / 4095` on the base before mods.

**F28. Enemy scaling evaluation order (first-pass finding 5).** Example: E1, 83,817.545 vs 83,817.547 at L100. Proposed fix: add the 1 after interpolating the g-terms, in binary32, and round base x multiplier to f32.

### Display only: the shown text differs from the computed number

**F29.**
- Head multiplier label shows `res.HS` instead of `res.headMult` (insights.js:241, breakdown.js:91).
- Crit chance text: Blood Rush, weak point and slide (insights.js:210).
- Crit damage text misses Melee Doughty (insights.js:221-228).
- Condition Overload listed on AoE (insights.js:146).
- Enemy row parts miss falloff and per-type vulnerability (insights.js:255).
- Battery weapon Reload base vs modded (insights.js:522: Cyngas 1.25 -> 1.5 s with no mods).
- "Total" per shot under "Damage / Projectile" (weapon.js:48).
- Combo label ignores initial combo (weapon.js:101).
- Arsenal SC skips derived SC while CC includes derived CC (engine.js:1300).
- Combo duration adds seconds and fractions (insights.js:542).
- Rail armor before strip next to DR after strip (rail.js:66).
- Eximus "own base" note (enemy.js:166-168).
- Puncture and Cold texts on AoE (insights.js:644-645).
- Heat tick text misses armor (insights.js:653).
- Melee "Per shot" (rail.js:166).
- Box values for x-multipliers and set effects (rules.js:51-59).
- Primed Bane card at low rank (cards.js:101).
- Proposed fix: read the engine's own fields (`headMult`, `comboMult`, `isAoE`, `netArmor`, a base reload from the same formula) instead of re-deriving them.

### APP (chosen approximations, with their cost)

- Steady-state Heat strip at 50% in the per-shot figures; the kill simulation ramps it.
- "+1" split 1/n for consolidated ticks.
- Plated Round assumes a full reload.
- Ceil of fractional shots per magazine.
- AoE child attacks without parent charge time or Incarnon charges (Opticor AoE 1/s vs 0.33/s).
- Incarnon chance perks counted as always on when ticked (x21 vs about x8 expected at 30% CC).
- Hydroid passive as a flat 50% strip: 10% armor left at 10 Corrosive stacks vs 0%.
- Internal Bleeding and Hemorrhage not modelled.
- Entropic Eximus 90% damage reduction not modelled.
- Slam height scaling not modelled.
- Venka Prime 13x and Dex Nikana combo tiers not modelled.
- Stance combos, the kill simulation, spread, recoil and travel time: the app's own model.

### UNVERIFIED: what would settle each

- Bind, Marrow and Rend amount formula and durations: arsenal numbers of an IPS + Sensate build, or a wiki formula.
- Reworked Update 45 Impact, Puncture and Slash mod values: the wiki mod pages once updated.
- Kinbound pair x2.4 or x1.7: an in-game hit on a Sentient with one and with both mods.
- Whether the 2x headcrit bonus enters the DoT seed: a wiki statement or an in-game Slash tick on a headcrit.
- Blast crit term (the Blast page has none; Damage/Calculation records the hit's damage H): the same.
- Health and shield curves of Fornax Drowners and Sump Dazannah: an Enemy Level Scaling tab.
- 0.5 s battery floor on innate delays under 0.5 s: the in-game reload of Cyngas.
- Flat armor strip order; Steel Path health bonus field; Cull the Weak stacking; shotgun sidearm amps; perStatusType multipliers (Fatal Affliction); arsenal derived SC vs CC.

### CONFLICTS flagged (neither side picked)

- Damage/Calculation adds Target Acquired to the weak point multiplier. Enemy Body Parts, Target Acquired and Primary Deadhead treat it as a separate headshot multiplier. The app follows the three pages.
- Blast detonation on the target (see F9).
- Marrow: the page says 15% + 5% per stack (50% at 8 from one enemy); the Update 45 note says 15% per stack up to 80%. No damage effect in the app.
- Cold Frozen: the Update 36.0 note says "double Critical Damage"; the Cold page says the Cold bonus doubles. The app follows the page.
- Primed Heavy Trauma: Module:Mods/data +165% vs the mod page +275%. The app follows the page.
- Impact: the Status Effect summary line says "1 second" (the stagger animation); its duration table and Damage/Impact Damage say 6 s.

## 8. Self-tests that should exist but don't

All 572 existing self-tests pass (run in the app on 2026-12-10). None of the cases below has a test (checked by searching `selftest.js`).

Enemy scaling has no test at all: `scaleEnemy`, `overguardMult` and `eximusHealthBase` are never called from `selftest.js`.

**Enemy**
1. Health at level: Heavy Gunner (300, base level 8) at L100 = 83,817.547; at L100 Steel Path = 355,373.40; armor capped at 2700 and not raised by Steel Path.
2. Eximus: Heavy Gunner Eximus L100 health 502,905.28 and Overguard 195,098.06; Eximus shield steps at levels 15, 25, 35, 50 and 100.
3. Overguard: with Overguard up, procs per shot are unchanged and Cold stacks cap at 4.
4. Head defaults: a Murmur or Techrot enemy without data gets 1.5; a head of 0 stays 0 (Undying Flyer); headcrit off by default for a Corpus humanoid.
5. Damage type table: every cell of `TYPE_MOD_TABLE` against the wiki Overview Table (0 differences today; a test catches drift).

**Engine**

6. Status durations against the wiki table: Impact 6, Puncture 10, Corrosive 8, Radiation 12, Blast 1.5, Tau 8, others 6.
7. Ammo efficiency: a pool of 1.15 or 1.40 gives 4x the magazine, not endless. An Infinite Ammo source stays infinite.
8. 1x-head weapons: Arca Plasmor + Target Acquired head hit has no headcrit bonus (3.8176 in E6).
9. A zero-quantized type deals 0 against armor (Nagantaka Prime Impact, E7).
10. A Blast proc applies faction twice: 0.3 x 92.75 x 1.55 x 1.55 x crit (E8).
11. Base critical multiplier quantization: 2.0 becomes 2.000488 before mods.
12. Killing Blow + Pressure Point on a heavy attack = 1 + 1.65 + 1.2 (wiki Melee).
13. Heavy slam rate does not use the wind-up.
14. A Kinbound pair vs a Sentient gives x2.4: this pins down the current choice until the wiki says how the pair combines.

**Selection and stacking**
15. Real-data Galvanized Aptitude, Savvy and Shot: 0 kills = no bonus; 2 / 2 / 3 kills x 0.4 per status.
16. Vigilante and Gladiator set bonus count follows the equipped set mods.
17. Compound conditions: "On Weak Point Hit, while aiming" is off with Aiming alone on a body hit.
18. Secondary Outburst on a secondary and Tandem Bond on a companion with combo hits > 0 give a bonus.
19. A strength-type buff cast by an ally at 250% (Provoke) gives +50%.
20. Corrosive Projection aura x4 plus the Enemy view CP 4 stays at 72%.
21. Auto vs Manual unique status count with a buff minimum stack (Piercing Roar); Condition Overload count capped at 16.
22. Riven bowX2 (bow) and heavyX2 (heavy attack) doubling. No test exists.
23. Blood Rush through the real mod at 12x = +440%.

**Data**

24. Every effect stat in mods, buffs and incarnon is `knownStat`. The existing test covers only entries with choices.
25. Every mod whose card says "(x2 for Heavy Attacks)" has `heavyX2` (fails today for Galvanized Steel and Amalgam Ripkas True Steel).
26. No relative `mag` above about 3; "+N Magazine" maps to `magFlat` (fails for Stinging Truth).
27. Critical Focus parses as cc + cd.
28. Arcane rank-5 passives: Primary Deadhead at rank 4 gives headshot 0.
29. Attack-level fields survive conversion: Coda Bassocyst alt-fire ammo cost 4; Zenith semi-auto reload 1.4.
30. Incarnon "Base Multishot" perks add to the base (Bronco Rain of Lead = 9 pellets); `multishotShotMult` values are fractions (catches Miter 20).
31. Booleans in buffs.json are JSON booleans (catches `"JSON::PP::false"` and `"T"`).
32. The card text of Primed Bane at rank 0 reads x1.05.

**Outputs**

33. Each Insights step's factors multiply to `res.perShotHp` for several builds (heavy with combo, CO additive and separate, AoE with CO, extra hit, falloff, stance combo), and every factor is named.
34. The crit text reproduces `res.CC` (Blood Rush at 12x, weak point CC on a body hit, slide CC off-slide), and the crit damage text reproduces `res.CD` with Melee Doughty.
35. The head label shows `res.headMult` (4.8 with Target Acquired).
36. The Weapon view shows base = modded for every weapon with no mods (catches the battery reload rows), and its combo label equals `res.comboMult`.
37. Arsenal: derived base SC (Wiseman's Regard) and derived base CC (High Ground) are treated the same.
