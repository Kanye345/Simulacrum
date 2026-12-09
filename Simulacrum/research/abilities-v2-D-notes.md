# Ability audit D: notes

Groups: Revenant, Rhino, Saryn, Sevagoth, Stalker, Styanax, Temple, Titania, Trinity, Uriel, Valkyr, Vauban, Volt, Voruna, Wisp, Wukong, Xaku, Yareli, Zephyr, Atomicycle, Bonewidow, Odonata, Voidrig.
Result: 76 entries (75 before). 44 carry changes, 3 merged entries (7 old ids), 5 added, 0 removed.

New fields used: `choices`, `when`, per-effect `scaling`, `cap`, `cdMult`, `changes`, `replaces`. Existing extra field `variable` kept as in the current data.

Pages read (cache in research_abilities/pages unless noted): Roar, Warcry, Piercing_Roar, Toxic_Lash, Venom_Dose, Spores, Miasma, Molt, Xatas_Whisper, The_Lost, The_Vast_Untime, Grasp_of_Lohk, Untime_Rift, Demonium, Infernalis, Brimstone, Uriel_Abilities_Passive, Electric_Shield, Shock_Trooper, Speed, Shock, Discharge, Volt_Abilities_Passive, Reservoirs, Breach_Surge, Sol_Gate, Wil-O-Wisp, Critical_Surge, Fused_Reservoir (fetched fresh into research_abilities2/pages), Wisp_Abilities_Passive, Rippers_Wail, Pyrotechnics, Overdrive, Temple_Abilities_Passive, Enthrall, Mesmer_Skin, Reave, Danse_Macabre, Thrall_Pact, Revenant_Abilities_Passive, Rhino passives and abilities (Iron_Skin, Rhino_Charge, Rhino_Stomp), Gloom, Sow, Reap, Deaths_Harvest, Shadow_Haze, Sevagoth_Abilities_Passive, Stalker_Abilities, Marked, Punishment, Stalker (Playable)/Abilities/Passive (fetched fresh), Styanax passive and abilities, Tharros_Lethality, Spellbind, Tribute, Lantern, Razorwing, Beguiling_Lantern, Razorwing_Blitz, Titania passive, Link, Blessing, Energy_Vampire, Well_of_Life, Abating_Link, Champions_Blessing, Paralysis, Hysteria, Enraged, Valkyr passive, Vauban passive, Minelayer, Bastille, Tesla_Nervos, Photon_Strike, Voruna passive and four abilities, Prey_of_Dynar, Sea_Snares, Riptide, Aquablades, Merulina, Merulina_Guardian, Yareli passive, Airburst, Airburst_Rounds, Tornado, Turbulence, Tail_Wind, Zephyr passive, Wukong passive and abilities, Primal_Rage, Energy_Shell, Atomi-Barrage, Firing_Line, and overview pages Damage_Vulnerability, p_Buffing_Fields, p_Status_Effect.

## Checklist per Warframe

### Revenant
- Passive (Blast pulse when shield empties): no weapon effect.
- Enthrall: info entry `ability-revenant-enthrall-receives-universal-buffs` (pillars/projectiles are weapon-coded). No weapon buff.
- Mesmer Skin: no weapon effect. Reave: no weapon effect. Danse Macabre: no weapon effect (ability damage).
- Augments: Thrall Pact -> `augment-revenant-thrall-pact` (changed). Mesmer Shield, Blinding Reave: no weapon effect.
- Helminth: Enthrall/Mesmer Skin/Reave/Danse Macabre are not subsumable in the pages read (Enthrall page has no subsumable flag).

### Rhino
- Passive (Hard Landing shockwave): no weapon effect.
- Rhino Charge, Iron Skin, Rhino Stomp: no weapon effect (Overguard, damage).
- Roar -> `ability-rhino-roar` (merged with helminth entry). Helminth values differ: 2/9/15/30%.
- Augments: Piercing Roar -> new `augment-rhino-piercing-roar-puncture`. Iron Shrapnel, Ironclad Charge, Reinforcing Stomp: no weapon effect.

### Saryn
- Passive: `passive-saryn-passive-status-duration` (unchanged).
- Spores, Molt, Miasma: no weapon effect (Corrosive/Toxin/Viral ability damage; Miasma Spores multiplier is ability damage).
- Toxic Lash -> `ability-saryn-toxic-lash-guns`, `-melee` (forcedProc added).
- Augments: Venom Dose -> `augment-saryn-venom-dose` (changed). Contagion Cloud, Regenerative Molt, Revealing Spores: no weapon effect.
- Helminth: only Molt is subsumable; no weapon effect.

### Sevagoth
- Passive (Tombstone/Shadow): no weapon effect.
- Gloom: life steal and slow (no weapon stat). Sow: True damage, no weapon effect (interacts with Reap vulnerability). Reap -> `debuff-sevagoth-reap-deaths-harvest-debuff`. Death's Harvest (Shadow) -> `debuff-sevagoth-deaths-harvest`.
- Augments: Shadow Haze -> `augment-sevagoth-shadow-haze` (changed). Dark Propagation: no weapon effect.
- Helminth: not subsumable (Sevagoth abilities in the pages read have no subsumable flag).

### Stalker
- Passive -> `passive-stalker-passive-unaware-critical-chance` (bucket not stated by wiki).
- Teleport, Smoke Screen: no weapon effect. Marked: spreads damage (ability). Punishment: ability damage. No augments.

### Styanax
- Passive Hoplite -> `passive-styanax-passive-hoplite` (changed, Speargun choice).
- Axios Javelin, Final Stand: info entries (receive universal buffs). Rally Point: no weapon effect. Tharros Strike -> `debuff-styanax-tharros-strike` (cap added).
- Augments: Tharros Lethality -> `augment-styanax-tharros-lethality` (changed). Axios Javelineers: info. Intrepid Stand: no weapon effect.
- Helminth: Tharros Strike subsumable, same values.

### Temple
- Passive Backbeat: Ability Efficiency +50%, Lizzie ammo, extra effects per ability; the Ripper's Wail growth is `ability-temple-rippers-wail-backbeat`; Overdrive doubling is a choice on the debuff entry.
- Pyrotechnics: info entry (weapon-coded damage, 0% crit). Ripper's Wail -> `ability-temple-rippers-wail`. Overdrive -> `debuff-temple-overdrive-crit-vulnerability`. Exalted Solo (Lizzie): exalted weapon, no buff.
- Augment Rhythm Guard: no weapon effect.
- Helminth: Pyrotechnics subsumable (damage only). Roar can replace Ripper's Wail on Temple.

### Titania
- Passive (bullet jump distance, Upsurge healing): no weapon effect.
- Spellbind: no weapon effect. Tribute: Full Moon -> new `ability-titania-tribute-full-moon` (companion damage); other buffs (Thorns, Dust, Entangle): no weapon effect.
- Lantern: no weapon buff itself. Razorwing: `ability-titania-razorwing-razorfly-vulnerability`.
- Augments: Beguiling Lantern -> `augment-titania-beguiling-lantern` (changed). Razorwing Blitz -> `augment-titania-razorwing-blitz` (changed). Spellbound Harvest: no weapon effect.

### Trinity
- Passive Lifegiver: no weapon effect. Well of Life: lifesteal, no weapon effect. Energy Vampire: no weapon effect. Blessing: damage reduction, no weapon effect. Link -> `ability-trinity-link` (info, description rewritten).
- Augments: Abating Link -> `augment-trinity-abating-link` (cap). Champion's Blessing -> `augment-trinity-champions-blessing` (unchanged). Pool of Life, Vampire Leech: no weapon effect.

### Uriel
- Passive (Vythelas runes) -> `passive-uriel-passive-vythelas-runes` (changed).
- Demonium -> `debuff-uriel-demonium` (changed). Infernalis, Brimstone, Remedium: ability damage, no weapon effect.
- Augment Infernum: info entry.
- Helminth: Demonium subsumable, no different values listed; replaced Demonium leaves the rune at base 30%/10 s (choice `demonium`).

### Valkyr
- Passive Rage -> `passive-valkyr-passive-rage` (unchanged). Nimble: no weapon effect.
- Rip Line: no weapon effect. Warcry -> `ability-valkyr-warcry` (merged, attackSpeed). Paralysis -> `debuff-valkyr-paralysis`. Hysteria: exalted weapon, buffed by Enraged.
- Augments: Enraged -> `augment-valkyr-enraged` (appliesTo exalted). Eternal War, Hysterical Assault, Prolonged Paralysis, Swing Line: no weapon stat.
- Helminth: Warcry values differ (9/12/15/30%).

### Vauban
- Passive -> `passive-vauban-passive-incapacitated-damage`. Minelayer Overdrive Pad -> `ability-vauban-minelayer-overdriver`; flechette orb info entry. Bastille -> `debuff-vauban-bastille`; vortex info entry. Tesla Nervos, Photon Strike: ability damage only.
- Augments Enduring Bastille, Photon Repeater, Tesla Bank: no weapon effect.
- Helminth: Tesla Nervos subsumable (damage only).

### Volt
- Passive -> `passive-volt-passive-static-discharge` (info; flat Electricity).
- Shock, Discharge: no weapon effect. Speed -> `ability-volt-speed` (changed). Electric Shield -> `ability-volt-electric-shield` (changed).
- Augments: Shock Trooper -> `augment-volt-shock-trooper` (changed). Transistor Shield (Static Discharge), Recharge Barrier, Capacitance, Kinetic Collision, Shocking Speed: no weapon stat.
- Helminth: Shock subsumable (damage only).

### Voruna
- Passive: wolf passives, one active at a time. Lycath's -> new `ability-voruna-lycaths-hunt-passive`; Dynar: Parkour Velocity; Raksh: status resistance; Ulfrun: death save.
- Shroud of Dynar -> `ability-voruna-shroud-of-dynar-melee-buff` (changed). Lycath's Hunt (tap): no weapon effect. Fangs of Raksh -> info. Ulfrun's Descent -> info.
- Augments: Prey of Dynar -> `augment-voruna-prey-of-dynar`. Ulfrun's Endurance: no weapon effect.
- Helminth: Lycath's Hunt subsumable (no passive, orbs 50%); no weapon effect.

### Wisp
- Passive (invisibility): no weapon effect.
- Reservoirs -> `ability-wisp-reservoirs` (merged: Haste, Shock, Vitality, Fused). Wil-O-Wisp: no weapon effect. Breach Surge -> `ability-wisp-breach-surge-surge-sparks` (changed). Sol Gate: info entry.
- Augments: Critical Surge -> `augment-wisp-critical-surge` (changed). Fused Reservoir -> folded into the Reservoirs `mote` choice. Cataclysmic Gate: info.
- Helminth: Breach Surge subsumable, same values.

### Wukong
- Passive: new `passive-wukong-primal-forces` (info; Primal Forces 300% Elemental Damage, bucket unknown).
- Iron Staff (Primal Fury): exalted weapon, ability damage. Celestial Twin: info. Cloud Walker, Defy: no weapon effect.
- Augments: Primal Rage -> `augment-wukong-primal-rage` (changed). Celestial Stomp, Enveloping Cloud, Iron Vault: no weapon stat.
- Helminth: Defy subsumable (armor only).

### Xaku
- Passive (dodge): no weapon effect. Xata's Whisper -> `ability-xaku-xatas-whisper`. The Lost: Gaze -> `debuff-xaku-the-lost-gaze`; Accuse and Deny: no weapon effect. Grasp of Lohk: ability damage. The Vast Untime -> `debuff-xaku-the-vast-untime`.
- Augments: Untime Rift -> `augment-xaku-untime-rift` (changed). Relentless Lost, Vampiric Grasp: no weapon stat.
- Helminth: Xata's Whisper subsumable, same values.

### Yareli
- Passive Critical Flow -> `passive-yareli-passive-moving-secondary-crit`. Sea Snares -> `debuff-yareli-sea-snares`. Merulina: no weapon effect. Aquablades, Riptide: ability damage.
- Augments: Merulina Guardian -> `augment-yareli-merulina-guardian`. Loyal Merulina -> info entry. Surging Blades: no weapon effect.
- Helminth: Aquablades subsumable (damage only).

### Zephyr
- Passive -> `passive-zephyr-passive-airborne-critical-chance`. Airburst: info entry. Tornado -> `ability-zephyr-tornado` (changed). Turbulence, Tail Wind: no weapon effect.
- Augments: Airburst Rounds -> `augment-zephyr-airburst-rounds` (changed). Divebomb Vortex, Funnel Clouds, Jet Stream, Target Fixation: no weapon stat.
- Helminth: Airburst subsumable, same values.

### Non-Warframe
- Atomicycle: `debuff-atomicycle-atomi-barrage` (vulnAdd 2, unchanged).
- Bonewidow: `debuff-bonewidow-firing-line` (1.5x Lifted vulnerability), `ability-bonewidow-meathook` (info).
- Odonata: `augment-odonata-energy-shell` (changed), `augment-odonata-energy-field` (info).
- Voidrig: `ability-voidrig-gravemines` (info, description fixed).

## Changes with reasons

- Volt Electric Shield: crit damage `cd 1` -> `cdMult 2`. Quote: "multiplicative to all other sources of critical damage, effectively doubling the damage of critical hits". Electricity `elementAdd:Electricity 0.5` per shield, now `scaling stacks`, max 6 ("firing through 3 shields will grant a 150% ... bonus"; crit bonus "does not stack with additional shields"). Same fix for Odonata Energy Shell (`cdMult 2`, "multiplied by 2x"). Buffing Fields page lists both as "(multiplicative)".
- Valkyr Warcry: stat `fr` -> `attackSpeed` (the wiki bonus is Attack Speed: "additive to mods (e.g., Fury)"); merged with the Helminth entry (0.5 / 0.3).
- Rhino Roar: merged with Helminth (0.5 / 0.3). Quote: "considered Faction Damage Bonus, additive with other sources of Faction Damage".
- Wisp Reservoirs: one entry, `mote` choice Haste / Shock / Vitality / Fused (all three). Fused comes from the Fused Reservoir augment page.
- Uriel passive: `element:Heat` -> `extraHit:Heat`, plus `forcedProc:Heat`; strength-scaled; `demonium` choice (replaced Demonium = unscaled). Quote: "grants an Extra Hit of 30% Heat damage with a guaranteed Heat status effect".
- Uriel Demonium vulnerability: `scaling none` -> `strength` (infobox strength line).
- Xaku Xata's Whisper: stays `extraHit:Void 0.26` ("1 Extra Hit per damage instance", "separate damage instance, does not dilute weapon elements").
- Saryn Toxic Lash: added `forcedProc:Toxin 1`. Venom Dose: `scaling strength` and primary/secondary/melee only ("does not increase the damage of ... Exalted Weapons"). Shock Trooper same.
- Voruna Fangs of Raksh: `forcedProc:Random` was not a valid stat -> info. Shroud of Dynar: only cdAbs scales with strength. Prey of Dynar: strength scaled. New Lycath's Hunt passive entry (heavyEfficiency 1).
- Voruna question "which wolf": passive wolf selection is mutually exclusive; the only weapon-relevant wolf passive is Lycath (Heavy Attack Efficiency). Dynar, Raksh, Ulfrun passives have no weapon effect.
- Vauban Overdriver: unchanged (mult 0.25, multiplicative per page). Vauban passive: unchanged (mult 0.25, "Damage bonus applies multiplicatively to total damage"), plus note that it applies again to status ticks.
- Temple Ripper's Wail: strength scaled, new Backbeat entry (0.05 per stack, max 135). Overdrive: Backbeat choice doubles ccAbs.
- Titania: Razorwing Blitz only affects Dex Pixia/Diwata -> exalted. Beguiling Lantern strength scaled. New Tribute Full Moon (companions +75%).
- Sevagoth Shadow Haze: strength scaled, target enemy (additive after mods, "like Arcane Avenger").
- Styanax Tharros Lethality: strength scaled, now an enemy debuff, Speargun choice. Hoplite: Speargun choice. Tharros Strike cap 1.
- Wisp Critical Surge: changed from the cap (2.5) to 0.1 per meter with cap 2.5, 25 stacks, strength-scaled.
- Wisp Surge Sparks: choice for 10% chance on hit (expected 0.2) or every hit (2.0).
- Zephyr Tornado: info -> `cdMult 2` ("Critical damage dealt to enemies trapped within a tornado is multiplied by 2x"). Airburst Rounds: cap 5 and strength-scaled.
- Wukong Primal Rage: cap 1.5, strength-scaled per kill. New Primal Forces info entry.
- Xaku Untime Rift: info -> `vuln:Void 0.5` (second instance, "enemies take 125% more Void damage instead of 100%").
- Rhino Piercing Roar: new enemy entry `ccAbs 0.25` (Puncture 5 stacks).
- Armor strips (Gaze, Bastille, Tharros Strike, Abating Link): `cap 1`.
- Volt Speed: appliesTo all (reload is for all weapons).
- Valkyr Enraged: appliesTo exalted only.
- Description fixes: Trinity Link, Voidrig Gravemines (previous descriptions belonged to other abilities).

## Conflicts between pages

- Volt Speed: Module:Ability/stats lists 50% / 17%, the ability page with worked examples says 75% / 25% (page used).
- Electric Shield crit damage: stats module lists 200%; ability page and Buffing Fields say +100% multiplicative (cdMult 2 used).
- Tribute Full Moon: misc line 75%, bug note says only 50% currently (75% used, noted).
- Demonium: strength line says explosion damage scales, bug note says it does not; the vulnerability scales.

## Could not find / not stated

- Stalker passive bucket (before or after mods) is not stated.
- Whether Uriel's up to 3 runes stack, and whether Primal Forces' 300% Elemental Damage adds to elemental mods or is added in parallel.
- Ripper's Wail decay rate ("?") and whether the 750% cap scales with strength.
- Wisp Critical Surge cap scaling (modelled as not scaling).
- Whether Reap's and Death's Harvest's vulnerabilities stack with each other (kept as two entries).
- Fangs of Raksh statuses are random (no selectable list); not modelled.
- Reservoirs: `fr` plus `attackSpeed` on the Haste mote might double-count melee if the calculator applies `fr` to melee; the wiki gives melee 20% and ranged 30% (flagged in notModelled).
