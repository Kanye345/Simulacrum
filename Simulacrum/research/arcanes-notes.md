# Arcane research notes

Source: wiki.warframe.com raw wikitext. Module:Arcane/data re-fetched (96,371 bytes, identical to the supplied copy, so not stale). Category:Arcane_Enhancements has 190 members; every real arcane in it is in the module. Not arcanes: Arcane Enhancement (+ Patch History), Template:ArcaneArticle/ArcaneBox, 17 subcategory pages, Arcane Distiller, Vosfor.

## Counts by Type (module total = 166)

| Type | In module | In arcanes.json | of which with effects | notes-only |
|---|---|---|---|---|
| Amp | 13 | 4 | 4 | 9 |
| Bow | 1 | 1 | 1 | 0 |
| Kitgun | 8 | 8 | 6 | 0 |
| Melee | 12 | 12 | 10 | 0 |
| Operator | 22 | 3 | 3 | 19 |
| Primary | 14 | 14 | 12 | 0 |
| Secondary | 18 | 18 | 18 | 0 |
| Shotgun | 1 | 1 | 1 | 0 |
| Tektolyst Artifacts | 5 | 3 | 3 | 2 |
| Warframe | 64 | 73 (Theorem x3 split into 12 entries) | 37 | 0 |
| Zaw | 8 | 8 | 4 | 0 |

arcanes.json total: 145 entries (166 module arcanes - 30 notes-only + 9 extra from splitting Theorem Contagion/Demulcent/Infection into one entry per Residual element = 4 each instead of 1). Entries with non-empty effects: 99. Entries with effects []: 46.

Extra (non-schema) fields used: chance, duration, maxRank, stacking (wiki stacking statement), excludes (Arcane Acceleration excludes shotguns; Magus Aggress only Heavy Blades/Hammers). Effect objects sometimes carry extra keys: flat:true (not per-stack when scaling is stacks), formula, cap, per, perMeterRadiusLost, flatPerStatusProc, element, extraComboCountChance. value null = depends on weapon/Warframe stat; see formula and notModelled.

Conventions: x-multiplier arcanes are stored as bonus fractions (x8 = mult 7.0, x2.5 = mult 1.5). Stack-scaling entries have value per stack and maxStacks. appliesTo ['amp'] is used for four amp arcanes (Eternal Onslaught, Virtuos Shadow/Strike/Tempo) only because they are named in the stat-page galleries; 'amp' is not in the schema's appliesTo list. Theorem arcanes: 4 entries each (suffix -heat/-cold/-electricity/-toxin).

## Coverage check (stat-page galleries)

Gallery arcanes found in p_Critical_Hit, p_Fire_Rate, p_Multishot, p_Attack_Speed, p_Damage_Vulnerability, Universal_Weapon_Bonuses and p_Status_Effect: 42, all present in arcanes.json (Theorem Contagion appears as its 4 element entries). Not found: none.
List: Arcane Acceleration; Arcane Arachne; Arcane Avenger; Arcane Crepuscular; Arcane Deflection; Arcane Healing; Arcane Hot Shot; Arcane Ice; Arcane Nullifier; Arcane Resistance; Arcane Strike; Arcane Tempo; Arcane Velocity; Arcane Warmth; Cascadia Accuracy; Cascadia Overcharge; Conjunction Voltage; Eternal Onslaught; Exodia Contagion; Exodia Triumph; Exodia Valor; Magus Accelerant; Magus Aggress; Magus Destruct; Melee Animosity; Melee Crescendo; Melee Doughty; Pax Seeker; Primary Blight; Primary Dexterity; Primary Frostbite; Primary Overcharge; Secondary Dexterity; Secondary Enervate; Secondary Irradiate; Secondary Kinship; Secondary Outburst; Shotgun Vendetta; Theorem Contagion; Virtuos Shadow; Virtuos Strike; Virtuos Tempo

## Arcanes in arcanes.json with effects: []  (reason in each notModelled)

- Arcane Aegis (Warframe): Shield recharge only.
- Arcane Agility (Warframe): Parkour velocity only.
- Arcane Barrier (Warframe): Instant shield restore only (defensive).
- Arcane Battery (Warframe): Max energy from armor; no direct weapon effect (can fuel Primary Overcharge/Secondary Surge).
- Arcane Blessing (Warframe): Max health only.
- Arcane Bodyguard (Warframe): Companion healing only.
- Arcane Circumvent (Warframe): Steals defenses from enemies; no weapon effect.
- Arcane Concentration (Warframe): Ability duration only.
- Arcane Consequence (Warframe): Parkour velocity only.
- Arcane Deflection (Warframe): Slash status resistance (player defence); listed on Status Effect page.
- Arcane Double Back (Warframe): Damage resistance only.
- Arcane Energize (Warframe): Energy restore to allies only.
- Arcane Eruption (Warframe): Knockdown on energy pickup; crowd control only.
- Arcane Escapist (Warframe): Revive/invulnerability only.
- Arcane Expertise (Warframe): Converts ability strength to shields; no weapon effect.
- Arcane Grace (Warframe): Health regeneration only.
- Arcane Guardian (Warframe): Armor buff only.
- Arcane Healing (Warframe): Radiation status resistance (player defence).
- Arcane Ice (Warframe): Heat status resistance (player defence).
- Arcane Intention (Warframe): Max health from channeled abilities only.
- Arcane Nullifier (Warframe): Magnetic status resistance (player defence).
- Arcane Persistence (Warframe): Damage cap protection only.
- Arcane Phantasm (Warframe): Movement speed on block only.
- Arcane Pulse (Warframe): Ally healing only.
- Arcane Reaper (Warframe): Health regen and armor only.
- Arcane Resistance (Warframe): Toxin status resistance (player defence).
- Arcane Steadfast (Warframe): Free ability energy only (efficiency).
- Arcane Sculptor (Warframe): Ability efficiency only.
- Arcane Tanker (Warframe): Armor only.
- Arcane Trickery (Warframe): Invisibility on finisher kill; no direct damage numbers (invisibility enables Arcane Crepuscular but is not itself a buff).
- Arcane Ultimatum (Warframe): Armor only.
- Arcane Universal Fallout (Warframe): Universal Orb drops only.
- Arcane Victory (Warframe): Health regen only.
- Arcane Warmth (Warframe): Cold status resistance (player defence).
- Exodia Brave (Zaw): Energy regeneration only.
- Exodia Epidemic (Zaw): Suspends enemies (wave deals 10 Blast then Viral in ~7m); not scaled by weapon mods.
- Exodia Hunt (Zaw): Pulls enemies in 12m; crowd control only.
- Exodia Might (Zaw): Life steal only.
- Melee Fortification (Melee): Armor buff only (+210 per kill).
- Melee Vortex (Melee): Pulls enemies within 18m; crowd control only.
- Molt Efficiency (Warframe): Ability duration only.
- Molt Reconstruct (Warframe): Healing only.
- Pax Charge (Kitgun): Converts magazine to battery; recharge delay -50%. No damage effect.
- Pax Soar (Kitgun): Accuracy/recoil/aim glide only.
- Primary Exhilarate (Primary): Energy regen only (+1.2 Energy/s per stack); no weapon effect.
- Primary Obstruct (Primary): Jams enemy weapons within 15m (10s cooldown); crowd control only.

## Excluded from arcanes.json (Amp/Operator/Tektolyst arcanes that only affect the Operator or amps; notes only)

- Emergence Dissipate (Operator): While in Void Sling: Press to dissipate the endpoint in a 10m radius. Enemies hit create a short lived Void Mote that replenishes 10 Energy on pick up.
- Emergence Renewed (Operator): On Energy Depleted: Increase Energy Regeneration by 300% over 5s. Cooldown: 30s
- Emergence Savior (Operator): On Lethal Damage: Become invulnerable for 5s and recover 60% Health. Cooldown: 90s
- Eternal Eradicate (Amp): On Operator Ability: +60% Damage to Amps for 8s
- Eternal Logistics (Amp): On Void Sling: +75% Amp Ammo Efficiency for 8s
- Magus Anomaly (Operator): On Transference In: Enemies within 30m are pulled towards Warframe.
- Magus Cadence (Operator): On Void Sling: +90% Sprint Speed for 12s
- Magus Cloud (Operator): On Void Mode: +300% Void Sling Radius for 6s
- Magus Drive (Operator): On Transference In: Increase K-Drive Speed by 150% for 30s.
- Magus Elevate (Operator): On Transference In: 95% chance to restore 300 Health to Warframe
- Magus Firewall (Operator): On Void Mode: Generate Void Particles every 1s up to 6 particles, each granting 12.5% Damage Reduction for 60s. Taking damage consumes a particle.
- Magus Glitch (Operator): On Transference Static: 102% chance to negate Transference Static.
- Magus Husk (Operator): On Transference Out: +300 Armor
- Magus Lockdown (Operator): On Void Sling: Drop a mine that tethers up to 10 enemies in 15m for 4s.
- Magus Melt (Operator): On Void Sling: Increase Heat Damage in Operator Mode by 30% for 15s, stacking up to 7x.
- Magus Nourish (Operator): While An Operator: Restores 35 Health/s to Warframe.
- Magus Overload (Operator): On Void Sling: Stun robotic enemies for 3s, which then discharge Electricity Damage dealing 80% of their Max Health to anyone within 25m.
- Magus Repair (Operator): On Void Mode: Heal Warframes within 30m by 25% Health/s.
- Magus Replenish (Operator): On Void Sling: Heal 30% Health
- Magus Revert (Operator): On Void Sling: Use again within 3s, to return the Operator to their original position at no energy cost. Restores 60 Health. 3s cooldown.
- Magus Vigor (Operator): On Transference Out: +600 Health
- Virtuos Forge (Amp): On Hit: Converts 98% Void Damage to Heat Damage.
- Virtuos Fury (Amp): On Status Effect: 20% chance for +30% Damage for 4s
- Virtuos Ghost (Amp): On Headshot: 40% chance for +60% Status Chance for 12s
- Virtuos Null (Amp): On Kill: +20% Amp Energy Regeneration for 4s
- Virtuos Spike (Amp): On Hit: Converts 98% Void Damage to Puncture Damage.
- Virtuos Surge (Amp): On Hit: Converts 98% Void Damage to Electricity Damage.
- Virtuos Trojan (Amp): On Hit: Converts 98% Void Damage to Viral Damage.
- Zid-An Osbok (Tektolyst Artifacts): Void Sling strips 30% of enemy Overguard. When Overguard is stripped: +3.0x Amp Critical Damage for 15s.
- Zid-An Sek-Eel (Tektolyst Artifacts): Gain invisiblity for 30s after activating Tauron Strike +9% Tauron Strike Charge Rate

Not arcanes (excluded): Arcane Distiller (obsolete device page, Archived), Vosfor (resource used to dissolve arcanes), Arcane Enhancement (overview), templates and subcategories.

## Operator/Amp arcanes with some enemy-damage effect still excluded (notes only, per instructions)
- Magus Melt: +30% Heat damage to Operator attacks per Void Sling, up to 7 stacks at rank 5 (15s); Operator only, additive stacks, can combine with Virtuos Surge to Radiation.
- Magus Overload: Void Sling on Robotic enemies, then discharge dealing 80% of the enemy's max Health as Electricity to anyone within 25m; Operator ability, not a weapon.
- Virtuos Fury (+30% amp damage, 20% chance on status, 4s, additive before multipliers), Eternal Eradicate (+60% amp damage on Operator ability, 8s, additive with Virtuos Fury and Madurai bonuses), Virtuos Ghost (+60% status chance on headshot, 40%, 12s), Virtuos Forge/Spike/Surge/Trojan (convert 96% of Void to Heat/Puncture/Electricity/Viral), Zid-An Osbok (+3.0x amp crit damage on Overguard strip), Eternal Logistics, Virtuos Null: amp-only.
- Warframe-weapon-affecting Tektolyst arcanes are in the JSON: Zid-An Asheir, Zid-An Haras, Zid-An Uskos.

## Wiki pages fetched (raw, from action=raw, all 168 saved under research_arcanes/pages)
Akimbo Slip Shot, Arcane Acceleration, Arcane Aegis, Arcane Agility, Arcane Arachne, Arcane Avenger, Arcane Awakening, Arcane Barrier, Arcane Battery, Arcane Bellicose, Arcane Blade Charger, Arcane Blessing, Arcane Bodyguard, Arcane Camisado, Arcane Circumvent, Arcane Concentration, Arcane Consequence, Arcane Crepuscular, Arcane Deflection, Arcane Double Back, Arcane Energize, Arcane Eruption, Arcane Escapist, Arcane Expertise, Arcane Fury, Arcane Grace, Arcane Guardian, Arcane Healing, Arcane Hot Shot, Arcane Ice, Arcane Ice Storm, Arcane Impetus, Arcane Intention, Arcane Momentum, Arcane Nullifier, Arcane Persistence, Arcane Phantasm, Arcane Pistoleer, Arcane Power Ramp, Arcane Precision, Arcane Primary Charger, Arcane Pulse, Arcane Rage, Arcane Reaper, Arcane Resistance, Arcane Rise, Arcane Steadfast, Arcane Sculptor, Arcane Strike, Arcane Tanker, Arcane Tempo, Arcane Trickery, Arcane Truculence, Arcane Ultimatum, Arcane Universal Fallout, Arcane Velocity, Arcane Victory, Arcane Warmth, Cascadia Accuracy, Cascadia Empowered, Cascadia Flare, Cascadia Overcharge, Conjunction Voltage, Emergence Dissipate, Emergence Renewed, Emergence Savior, Eternal Eradicate, Eternal Logistics, Eternal Onslaught, Exodia Brave, Exodia Contagion, Exodia Epidemic, Exodia Force, Exodia Hunt, Exodia Might, Exodia Triumph, Exodia Valor, Fractalized Reset, Longbow Sharpshot, Magus Accelerant, Magus Aggress, Magus Anomaly, Magus Cadence, Magus Cloud, Magus Destruct, Magus Drive, Magus Elevate, Magus Firewall, Magus Glitch, Magus Husk, Magus Lockdown, Magus Melt, Magus Nourish, Magus Overload, Magus Repair, Magus Replenish, Magus Revert, Magus Vigor, Melee Afflictions, Melee Animosity, Melee Assimilation, Melee Careen, Melee Crescendo, Melee Doughty, Melee Duplicate, Melee Exposure, Melee Fortification, Melee Influence, Melee Retaliation, Melee Vortex, Molt Augmented, Molt Efficiency, Molt Reconstruct, Molt Vigor, Pax Bolt, Pax Charge, Pax Seeker, Pax Soar, Primary Blight, Primary Bulwark, Primary Compression, Primary Crux, Primary Deadhead, Primary Debilitate, Primary Dexterity, Primary Exhilarate, Primary Frostbite, Primary Merciless, Primary Obstruct, Primary Overcharge, Primary Plated Round, Residual Boils, Residual Malodor, Residual Shock, Residual Viremia, Secondary Cryogenic, Secondary Deadhead, Secondary Dexterity, Secondary Encumber, Secondary Enervate, Secondary Fortifier, Secondary Irradiate, Secondary Kinship, Secondary Merciless, Secondary Outburst, Secondary Shiver, Secondary Surge, Shotgun Vendetta, Theorem Contagion, Theorem Demulcent, Theorem Infection, Virtuos Forge, Virtuos Fury, Virtuos Ghost, Virtuos Null, Virtuos Shadow, Virtuos Spike, Virtuos Strike, Virtuos Surge, Virtuos Tempo, Virtuos Trojan, Zid-An Asheir, Zid-An Haras, Zid-An Osbok, Zid-An Sek-Eel, Zid-An Uskos, Arcane Distiller, Vosfor. Also fetched: Module:Arcane/data (fresh copy), api.php categorymembers for Category:Arcane_Enhancements and Primary/Secondary/Melee/Warframe/Operator/Amp/Kitgun/Zaw/Theorem/Zariman/Residual_Arcanes. Previously downloaded and read: p_Critical_Hit, p_Fire_Rate, p_Multishot, p_Attack_Speed, p_Damage_Vulnerability, Universal_Weapon_Bonuses, p_Status_Effect.

## Values I am unsure about

- Arcane Awakening / Arcane Velocity: module description says "Pistols" but the wiki pages say secondary weapons (Velocity also lists Regulators, Dex Pixia, Noctua). Modelled as secondary.
- Arcane Rise, Fractalized Reset, Shotgun Vendetta, Conjunction Voltage, Zid-An Asheir/Haras, Eternal Onslaught, Virtuos Tempo, Melee Careen, Melee Exposure (how Corrosive combines), Zid-An Uskos (Heat combination): wiki gives no stacking statement; bucket assumed from comparable arcanes and flagged "stacking not stated on wiki" in notModelled.
- Primary Compression: wiki says the damage bonus is multiplicative on projectile weapons (stored as mult, value null, perMeterRadiusLost 1.0). Depends on radius lost.
- Primary Plated Round: bonus formula 15*sqrt(5*mag) percent (additive, base) scaled by rounds loaded; value null with formula. Primary Bulwark/Secondary Surge/Primary Overcharge store the rank-5 cap with a formula field.
- Primary Blight / Primary Frostbite: wiki says "Critical Damage"; stored as cd (modded critical damage, additive like Vital Sense; wiki says Frostbite max = Vital Sense + Split Chamber). Ms additive like Split Chamber.
- Virtuos Strike: wiki says multiplicative (stored cd); Virtuos Shadow: wiki says multiplicative on final crit chance (stored cc). Neither maps exactly to schema stats. Both amp-only.
- Melee Doughty: stored as cdAbs (Critical Hit page lists it with absolute critical damage) with value 1.0 per 10% Puncture-weighted status chance, cap 50; actual value from wiki formula, weapon dependent.
- Magus Accelerant/Destruct: wiki wording is "reduce enemy resistance by 65%" per application, with stacking additive in the vulnerability group; modelled as vuln:Heat / vuln:Puncture +0.65 per stack with unlimited stacks (stored under vuln:<Type> per schema; wiki additive group noted in stacking field).
- Theorem Contagion: +200% vulnerability (rank 5) to the element of the globe for 6s; additive group. Demulcent module description says "weapon damage" but the page says it adds the zone's element (additive with that element's mods); stored as element:<Type> 0.12 per stack-second, max 15 stacks. Theorem Infection is for companions/summons (appliesTo companion).
- Secondary Kinship: per-buff value 20.04% at rank 5 (wiki table), max buffs not stated. Secondary Enervate: no hard cap; resets after 6 big crits at rank 5.
- Arcane Impetus: wiki gives no hard cap on stacks (max realistic 14); maxStacks null. Arcane Ice Storm stacks at rank 5 = 20; its +2% ability duration not modelled.
- Arcane Bellicose: stored per 250 health (6%, 12 stacks); real formula is continuous.
- Arcane Hot Shot: stored as cc (modded) per Universal Weapon Bonuses; stacks only from ability/companion Heat inflictions.
- Arcane Pistoleer: Infinite Ammo stored as ammoEfficiency 1.0 (no numeric value on wiki).
- Secondary Fortifier / Cascadia Empowered / Secondary Irradiate / Exodia Force / Melee Duplicate: extra damage instances stored with extraHit:Weapon or info because the schema's extraHit requires a damage type. Irradiate hits only OTHER enemies; Cascadia Empowered is flat 750 per status proc not affected by mods.
- Melee Assimilation: value (+150%) read from module description; wiki page has no effect table (Effect section missing in the fetched text); additive per Notes.
- Zid-An Uskos: 2.4% per kill, cap 250% (stored maxStacks 104 = floor(250/2.4)).
- Exodia Triumph/Valor (extra combo count chance) stored as info; schema has no stat for combo gain chance.
- Arcane Arachne appliesTo primary and secondary (module description). Universal Weapon Bonuses says it also works on abilities but not normal melee attacks.
- Warframe arcanes with ranks: all values are max rank (rank 5; Zaw/Kitgun/Amp rank 3; Tektolyst rank 5). Since 31.6 the other stats (chance, duration) are max-rank values at every rank and only the main stat scales.
- Update 45 (Tau) arcanes: Secondary Dauntless, Shotgun Chipflip and Melee Scourge have no wiki page or Module:Arcane/data entry yet (checked 2026-12-09; Arcane Transposition has its wiki page since 2026-12-10: rank 0 to 5 = 1 to 6 energy per second, health drain fixed at 9 per second). Their values come from the in-game arcane text (rank 5): Dauntless +36 flat base damage per hit (200% of 18 consumed Overguard, flatBase); Chipflip +200% status chance after a weak point hit and +200% weak point damage after a non-weak point hit (3 pellets, 4s; two separately conditioned effects); Melee Scourge 15% chance for 7 random statuses per hit below 5x combo count (forcedProc:Random 1.05); Arcane Transposition health to energy and +1 arcane revive (not modelled). No pictures yet. Recheck against the wiki once it documents them.
- Update 45 batch 2 (2026-12-10): nine more arcanes from the patch notes (Primary Darkshot, Arcane Thermodynamic, Arcane Rapport; Arcane Excision, Glacier, Barricade, Investment, Magus Phase, Secondary Targe without weapon effect); Primary Plated Round gets `excludes: ["battery"]`. See `u45-tau-notes-2.md`.
