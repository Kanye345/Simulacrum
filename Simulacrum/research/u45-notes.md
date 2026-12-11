# Update 45 data (research/u45-notes.md)

The wiki modules lag behind Update 45 (45.0, build 2026.12.08). This file lists what the calculator takes from the game's own data instead, and where.

## Sources

- DE Public Export for U45 (`ExportUpgrades_en.json`, `ExportWeapons_en.json`, fetched 2026-12-09): max-rank mod and arcane text, polarity, drain, rank limit.
- The U45 type dump from a running U45 client (2026-12-09): upgrade operations (`UpgradeType`, `OperationType`, `Value`, `DamageType`), enemy health, shields, armour and faction keywords, weapon attack data.
- In-game measurements on 43.5.4 (no U44/U45 change found to these mechanics) for how stats combine: headshot multiplier mods multiply the whole head hit; weak point damage adds to the head factor.

## Wiki refresh (research/wiki_raw)

Refreshed 2026-12-10: Mods (adds Caustic Ravage, Caustic Trigger), melee (adds Vitrica Prime), primary (adds Rauta Prime; Lanka and Opticor fire rate and charge time fixes), secondary, stances, Status_Effect, Enemy_Level_Scaling. One wiki bug fixed by hand: the Vitrica Prime entry had `Name = "Vitrica"`; it is `"Vitrica Prime"` in the local copy. Damage_Calculation and Damage_Overview_Table were not refreshed (the download came back empty).

## tools/add_u45.pl (mods, arcanes, aura)

Writes into `mods-audit.json`, `arcanes.json` and `other.json`; run it before `merge_research.pl`. Safe to run twice.

- U45 physical damage mod rework (58 changed upgrades in the export; the ones the calculator has): single-type mods +90% to +150%; Primed Heavy Trauma +275%; the event mods +120% to +180% with a second stat: Slash mods +45% Status Duration, Impact mods +60% Damage (Collision Force: Melee Damage), Puncture mods +1 Puncture max stacks (new stat `punctureMaxStacks`). Accelerated Blast Puncture +90%; Saxum, Jugulus and Carnis mods +120%; Amar's Contempt Slash +60%; Rending Strike +90% Slash / +110% Puncture; Archwing Zodiac Shred, Quasar Drill, Comet Blast, Astral Slash, Nebula Bore, Meteor Crash +150%. The audit entries carry the in-game text in `desc`, which replaces the out-of-date wiki text.
- Not in the calculator, so not patched: the unnamed `Expert` Slash/Puncture/Impact variants (no player-facing name), the Flawed (Beginner) mods (removed by the merge), Umbral mods and the text-only changes (Amalgam Furax Body Count, Infernum).
- Headshot multiplier mods (`WEAPON_HEADSHOT_MULTIPLIER`: Target Acquired, Amalgam Daikyu Target Acquired, Meticulous Aim) now use `headshotMult` (multiplies the whole head hit) instead of `weakPoint`. `tools/convert.pl` maps the wiki phrase "headshot multiplier" the same way.
- New mods: Death Sender, Exploitation, Final Mercy (+300% weak point damage on enemies open to a Mercy Kill, conditional); Overkill, Focus Fire, Crack Shot (+180% weak point damage and +60% Toxin / Electricity / Cold; the dump shows `WEAPON_DAMAGE_WEAKPOINT` / `ADD`); Point Attraction (forced Void on weak point hits, not modelled); Caustic Furor, Scope, Reach, Ammo Chain, Edge (+60% Corrosive and a second stat); Sensate Barrel and Sensate Edge (+120% Tau); Kinbound Hornet Strike and Kinbound Gunslinger (+220% Damage / +132% Fire Rate and x1.33 faction damage; the dump's `GAMEPLAY_FACTION_DAMAGE` applies to both Sentient and Tau Sentient, so each has a `faction:Sentient` and a `faction:Tau Sentient` effect; the Kinbound set bonus has no published value and is not modelled).
- Not added: Warframe, Parazon and aura mods without a weapon effect (Evasive Recovery, Regenerating Vitality, Sentient Training, Detonation Injector, Essence Siphon) and the four ability augments (Undying Rampage, Redline Barrage, Rakhali's Charge, Blazing Glory), which belong in the ability research files.
- Arcanes (13, max rank 5): Primary Darkshot (+300% crit chance, assumed additive with crit mods), Secondary Dauntless (modelled as +36 flat base damage: 200% of the 18 Overguard consumed per hit), Shotgun Chipflip (+200% status chance and +200% weak point damage, both switched on together), Arcane Thermodynamic (+24% Cold and +24% Heat per stack, 10 stacks; one stack count for both), Arcane Rapport (+300% companion weapon damage, assumed additive with base damage mods), Arcane Glacier (ability damage); Melee Scourge, Arcane Barricade, Secondary Targe, Arcane Excision, Magus Phase, Arcane Transposition and Arcane Investment are listed without weapon effects.
- Aura: Elemental Focus, squad +12% status chance (assumed additive with status chance mods, like the other weapon auras).

## research/u45-extra.json (weapons, enemies)

Weapon and enemy records in the `site/data` format for items the wiki does not have yet, built from the U45 type dump and the Public Export. `merge_research.pl` adds a record only while the wiki data has no record of the same name. Value sources per record are in `u45-extra-notes.md`.

## Factions

Two U45 resistance rows (from the game's resistance keywords): Tau Sentient (`RK_TAU_SENTIENT_FACTION`: Cold x1.5, Electricity x1.5, Toxin x0.5) and Dazannah (`RK_DAZANNAH_FACTION`: Impact x1.5, Tau x1.5, Radiation x0.5). Tau damage is neutral against every older faction. Tau Sentients use the default health scaling curve.
