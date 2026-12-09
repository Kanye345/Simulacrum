# Stances (melee combos) - data notes

Source: wiki.warframe.com `Module:Stances/data` (CC BY-SA), kept as `research/wiki_raw/Module_Stances_data.lua`. Read as text only, never run. `tools/convert_stances.pl` cuts out the `StanceData` table literal (the file has a `SHARED_COMBOS` table and `addSharedCombos` before it), parses it with `tools/luaparse.pm` and writes `site/data/stances.json`.
Other pages read (saved in the scratchpad `wiki/` folder): `Module:Stances/data/doc`, `Module:Stances`, `Stance`, `Attack Speed`, and `research/wiki_raw/Damage_Calculation.wiki`.

Run: `perl tools/convert_stances.pl research/wiki_raw/Module_Stances_data.lua site/data`

## Output format (`site/data/stances.json`)

Array of 113 stances (21 Conclave-only and `__Legend` skipped):

- `name`: the key of the module's table (see "Wiki mistakes"), `weaponType`, `uniqueToWeapon` (only if true), `stanceless` (bool).
- `combos[]`: `key` (Neutral, Forward, Block, Forward Block, Heavy, Slide, Aerial, Wall, Finisher, Slam), `name`, `duration` (seconds or null), `hits[]`, `attackCount`, `totalDmg`, `directDmg`, `forcedSlashDmg`, `hitCount`, `shared` (true if copied from the weapon-type entry).
- `hits[]`: `attack` (1-based index of the attack = one press of the melee key), `dmg` (fraction, 1 = 100 %), `count`, `procs` (forced procs, wiki names, may be empty), optional `type`, `shape`, `typeMult` ({Slash|Impact|Puncture: factor}, only factors other than 1), `note`.
- `totalDmg` = sum of dmg x count over all hits (what the task asked for). `directDmg` = same without hits whose `type` is "Slam" (the wiki's own "Total damage multiplier" skips them: they are the radial part and do not hit the epicentre). `forcedSlashDmg` = sum of dmg x count of hits with a "Bleed" proc (the wiki's "Total Slash Proc Multiplier" is this x 0.35 x 6 ticks = x 2.1). `hitCount` = sum of count.
- Shared combos: the module's `addSharedCombos` copies Heavy, Slide, Aerial, Wall, Finisher, Slam from the weapon-type entry (e.g. `Polearm`) into every stance of that weapon type that lacks them. Done the same here (`shared: true`). Ravenous Wraith is exempt in the module (no shared combos, so it has no Wall or Finisher); Hysteria, Primal Fury, Serene Storm define all of them themselves.

## Field meanings (module doc page, `Module:Stances/data/doc`)

- Stance: `StanceName`, `WeaponType` ("Melee class that stance is compatible with"), `ConclaveOnly`, `UniqueToWeapon` ("combos that are unique to a certain weapon, overriding the default combos or combos provided by the stance mod"), `StancelessStance` ("default stance when no stance mod is equipped").
- Combo keys: Neutral, Forward, Forward Block ("Forward while blocking"), Block are required; Aerial, Finisher, Heavy, Slide, Wall optional ("will use stanceless ... combo if omitted"). Slam exists in the data but not in the doc table.
- Combo: `Name`, `Image`, `Attacks`, `Duration` = "Approximate length of combo in seconds when melee's Attack Speed is at 1, precise to the tenths place".
- Attack (one press of the melee key; parallel arrays, one entry per hit group): `Dmg` = "Damage multipliers of each hit ... as a percentage, with 100 representing 100%"; `Hits` = number of hits (the hit group repeats `Dmg` this many times); `Procs` = forced procs (100 % chance regardless of status chance; "" none; a table = two procs); `Types` = Sweep (default), Thrust, 360, Direct, Slam, Ranged; `Shape` = icon shape ("Heavy"); `SlashMultiplier`/`ImpactMultiplier`/`PunctureMultiplier` = "Additional ... damage multiplier on hit" (commonly 1.1, 1.25, 1.5, 2); `Note`.
- The doc says Hits, Dmg, Procs must have matching lengths; in the data Hits/Procs/Types may be missing (treated as 1 hit / none).
- The Stance page on physical bonuses: they stack multiplicatively with mods: Physical = Base Physical x (1 + Stance Physical Bonus) x (1 + Modded Physical Bonus) x Combo Damage Multiplier On Hit.
- The doc lists "Complex Combos" (e.g. Rending Crane Lashing Tempest, Bullet Dance all combos) whose extra effects the schema cannot hold; their numbers are an approximation.

## The wiki's melee DPS formulas

Damage_Calculation.wiki, "Melee Damage Per Second":

- Average Hit = Average Combo Damage Multiplier x Total Damage x (1 + Modded Crit Chance x (Modded Crit Multiplier - 1)); "The average damage dealt on the first enemy hit by melee attack, not accounting Follow Through".
- Average DPS = Avg Hit x Modded Attack Speed / Base Combo Length.
- Normal Hit / Critical Hit use floor / ceiling of the crit chance (tiers).

Stance page, "Comparison" (the clearer statement, with the same Length):

- Average DPS = Modded Melee Damage x Modded Attack Speed x (Total Damage Multiplier + Total Slash Proc Multiplier) / Base Combo Length.
- Total Damage Multiplier = sum of the combo's damage multipliers (x hits) = our `directDmg` (wiki skips radial Slam parts). Total Slash Proc Multiplier = Damage Multiplier x Number of Hits x 0.35 x 6 ticks for hits with forced Slash = `forcedSlashDmg` x 2.1.
- Base Combo Length = `Duration`: "the base duration of a particular combo when melee attack speed is at 1.0". So Duration is at attack speed 1.0, but includes the weapon CLASS animation speed (Attack Speed page: "Polearms have a slower standard attack animation than Swords"). Real length = Duration / Modded Attack Speed.
- Modded Attack Speed = Base Weapon Attack Speed (the weapon's listed value, e.g. 0.8) x (1 + Attack Speed bonuses from mods and abilities) (Attack Speed page: Modified Animation Length = Base Animation Length / [Base Weapon Attack Speed x (1 + Bonuses)]). So the listed attack speed still enters, once, as a factor; it does not replace the combo data.
- "Average Combo Damage Multiplier" in the first page is not defined there. Read it as the total combo multiplier (sum over the combo), since it is then divided by the whole combo length. Dividing by Duration gives the wiki's own "Avg Dmg Multi/s" column (`Module:Stances` `calcAvgDmgMulti`: total multiplier / Duration, NaN if no Duration).
- Not in the formula: the physical combo multipliers (`typeMult`; the Stance page itself says the formula omits them), Follow Through, combo counter (Blood Rush, Weeping Wounds), heavy attack multiplier, status procs of the weapon. Heavy combos have Shape "Heavy", their 100 %-based multiplier is the data's, the heavy-attack multiplier and wind-up are separate.

## Coverage

Counts from the output (1038 combos in 113 stances):

- Durations: 423 of 1038 combos. Own combos by key: Neutral 75/91, Forward 75/90, Forward Block 75/90, Block 76/91. Shared combos almost never: Slide 80/113, Heavy 10, Slam 9, Wall 9, Aerial 7, Finisher 7.
- 28 stanceless entries: 15 have no Duration on any own combo (Claws, Dagger, Dual Daggers, Fist, Glaive, Hammer, Machete, Nikana, Polearm, Rapier, Sparring, Staff, Sword, Tonfa, Warfan; Bayonet has no own combos). Assault Saw has 3 of 4. Stanceless combos with durations: Blade and Whip, Dual Swords, Dual Nikanas, Gunblade, Heavy Blade, Heavy Scythe, Nunchaku, Scythe, Sword and Shield, Two-Handed Nikana, Whip. So no-stance DPS from combos is impossible for the first group.
- All regular (stance mod) stances have Durations on all own combos except Gleaming Talon (Block missing). Without a Block combo: Wise Razor and the stanceless Dagger; the stanceless Bayonet has no own combos at all.
- 22 `uniqueToWeapon` entries (e.g. Zenistar, Tenet Exec, Syam, Verdilac) have only the combos they override (usually only Heavy, sometimes Aerial or Block), the rest `shared`. They apply to that one weapon only; the entry name is the weapon name, matched by name (Zenistar, Syam, Tatsu, Caustacyst, Korumm, Edun, Jat Kusar, Keratinos, Sampotes, Telos Boltace, Verdilac, Vitrica, Azothane, Nepheri, Quassus, Arum Spinosa, Argo & Vel, Cobra & Crane, Sigma & Octantis, Tenet Agendus, Tenet Exec, Tenet Grigori). All 22 names exist in weapons.json with the same class. They have no Neutral/Forward/... so the weapon still uses a normal stance for those.
- Weapon classes (melee slot) without stance data: only `Exalted Weapon` by class, and of its 21 weapons only 8 map (below). Diwata, Exalted Blade (the stance mod "Exalted Blade" in the data is a Sword stance, but the Excalibur weapon has no entry), Landslide Fists, Shadow Clones, Shattered Lash, Whipclaw and the Umbra/Prime variants of those: no data. Non-melee-slot classes with melee-like weapons (Archmelee, companion Melee, Claws (Beast), companion Glaive) have none.

## weaponType to weapons.json `class` (melee slot)

28 of 32 weaponTypes are spelled exactly like a `class` (no plurals or renames): Assault Saw, Bayonet, Blade and Whip, Claws, Dagger, Dual Daggers, Dual Nikanas, Dual Swords, Fist, Glaive, Gunblade, Hammer, Heavy Blade, Heavy Scythe, Machete, Nikana, Nunchaku, Polearm, Rapier, Scythe, Sparring, Staff, Sword, Sword and Shield, Tonfa, Two-Handed Nikana, Warfan, Whip. Every melee class except Exalted Weapon has stance data.

Four weaponTypes are single Exalted Weapons, class "Exalted Weapon" in weapons.json, to be matched by weapon name:

| stance (weaponType) | weapons.json names |
| --- | --- |
| Hysteria (Valkyr Talons) | Valkyr Talons, Valkyr Prime Talons |
| Primal Fury (Iron Staff) | Iron Staff, Iron Staff Prime |
| Serene Storm (Desert Wind) | Desert Wind, Desert Wind Prime |
| Ravenous Wraith (Shadow Claws) | Shadow Claws, Shadow Claws Prime |

Careful: class "Claws" (melee, 6 weapons) differs from "Claws (Beast)" (companion); class "Glaive" exists in melee (12) and companion (2): filter by slot melee.

## Wiki mistakes and quirks

- The stanceless entry `["Dual Nikanas"]` has `StanceName = "Dual Swords"` (copy-paste). The converter uses the table key as name, so it is "Dual Nikanas"; it warns on this.
- `Slash` (5) and `Puncture` (13) appear as proc names next to the usual `Bleed` (297) and `Weakened`; the wiki's slash-proc formula counts only "Bleed". Proc names seen: Big Stagger, Bleed, Detonate, Disarmed, Finisher, Knockback, Knockdown, Lifted, Puncture, Ragdoll, Slash, Stagger, Stun, Tesla Chain, Weakened.
- Stance page says 58 stances; the data holds 63 regular (non-stanceless, non-unique) ones, including the 4 exalted ones.
- The module has a "UpdateMe: Add support for Slams and Heavy Slams" note: Slam and Heavy data are incomplete.

## Open questions

1. Duration is "approximate", within a few tenths of a second (module footer). Should DPS show a precision warning?
2. For combos without Duration (most Heavy, Aerial, Wall, Finisher, Slam and the 15 stanceless classes above) the engine needs a rule: no DPS, or fall back to hits x listed attack speed.
3. Which combo is the "DPS combo"? The wiki shows per combo; the user decides (best Avg Dmg Multi/s among Neutral/Forward/Block/Forward Block, or a selector).
4. How "Average Combo Damage Multiplier" is meant exactly (see above); this data supports both readings.
5. Whether `typeMult` (physical bonus per hit) should enter the engine (the wiki formula omits it).
6. Whether the forced Slash procs should add the wiki's Total Slash Proc Multiplier (x0.35 x6) to DPS (it ignores status duration and the real proc rate).
7. Exalted weapons without data and companion/arch melee: keep "hit x attack speed".
