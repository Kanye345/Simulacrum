# abilities-v3 helminth (agent 11) notes

Pages read: Helminth.txt (Helminth Abilities, Invigoration, Possible Buffs, Patch History), the 13 ability pages. `Module_Ability_data_stats.json` has no stat lines for any Helminth ability (checked by InternalName and last path part), so there is no module side to conflict with; only page vs patch history was checked.

## Helminth-exclusive abilities (13)
Included (damage oriented):
- Empower: `ability-helminth-empower`. Additive Ability Strength +50% at max rank (20/30/40/50), `strength`, scaling none, conditional (next cast only). Quote: "additive Ability Strength bonus".
- Energized Munitions: `ability-helminth-energized-munitions`. `ammoEfficiency` +0.75 (misc line, not strength scaled), duration 3/3.5/4/5 s noted in notModelled. Weapon stat.
- Expedite Suffering: `ability-helminth-expedite-suffering`, info only (deals burst damage from Slash/Toxin procs). Update 36 was a description change only.
- Marked For Death: `ability-helminth-marked-for-death`, info only (shares 35/45/60/75% of your next hit as AoE, cap 150%). Update 29.2: "start its base Damage at 75%, which will cap at 150%": matches the page (75% max rank), no conflict.
- Sickening Pulse: `ability-helminth-sickening-pulse`, info only (adds status stacks). The snapshot has the page (pageExists flag was stale).

Left out (not damage oriented):
- Infested Mobility: sprint speed and parkour velocity only.
- Perspicacity: automatic hack.
- Parasitic Armor: converts Shields to Armor (defence).
- Hideous Resistance: status immunity charges.
- Master's Summons: heals and teleports the companion.
- Golden Instinct: locates loot.
- Voracious Metastasis: heals self and shares Energy.
- Rebuild Shields: restores shields.

All five entries have `helminth: false` (they are the Helminth ability itself, not a subsumed copy of a Warframe ability) and `subsumable: true`; no augments exist for any of them in the module.

## Invigoration: `invigoration-helminth-invigoration`
Options as the wiki names them. Offense: Ability Duration +100%, Ability Range +100%, Ability Strength +200%, Primary/Secondary/Melee Crit Chance +200%, Primary/Secondary/Melee Damage +250%. Utility: Armor +1000, Energy Max +200%, Energy Regen +2, Health +1000, Health Regen +25/s, Jump Resets 5, Sprint Speed +75%, Parkour Velocity +75%, Ability Efficiency +75%, Reload Speed +75%, Status Immunity.
Effects: Ability Strength -> `strength` 2.0; crit chance -> `cc` 2.0 (class appliesTo); damage -> `base` 2.5 (class appliesTo); Reload Speed -> `reload` 0.75. Footnote: "Additively stacks with bonuses of the same type" for all of these, so the buckets are the additive ones.
Not modelled (no effect): Ability Duration, Ability Range, Armor, Energy Max, Energy Regen, Health, Health Regen, Jump Resets, Sprint Speed, Parkour Velocity, Ability Efficiency, Status Immunity.

Exalted weapons: `site/js/rules.js` `weaponTokens` adds the weapon's `slot` plus `exalted` when class is "Exalted Weapon". weapons.json gives Artemis Bow slot primary, Balefire Charger secondary, Exalted Blade melee, so the class token covers the wiki's note (footnote dagger) with no extra work. `GREY_ONLY` lists `exalted`; that only affects entries whose appliesTo is exactly exalted, which is not the case here. Primary Crit Chance also covers primary shotguns (Patch History fix: "Primary Critical Chance Helminth Invigorations not buffing Primary Shotguns"); shotguns get the `primary` token.

Patch history: no change to any Invigoration value found. Launch examples (200% Power Strength, 250% Melee Damage, 75% power Efficiency, 200% Primary Critical Chance, +1000 Armor) match the current table. Energy-based rolls were removed for Lavos and Hildryn.

Could not find: whether Reload Speed +75% excludes any weapon class (wiki silent).
