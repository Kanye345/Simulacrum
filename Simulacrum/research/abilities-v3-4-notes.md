# Abilities v3, batch 4: Harrow, Hildryn, Hydroid, Inaros, Ivara, Jade, Khora

Sources: snapshot pages for every ability, augment and frame patch history; `Module_Ability_data(_stats)`, `Module_Mods_data`. 38 entries, 22 augments (5 with a weapon effect), 22 info-only entries. All 28 abilities have an entry; all 7 passives have an entry.

Engine note: `fr` already covers melee attack speed (engine.js line 754: melee fire rate pool = fr + attackSpeed), so "Fire Rate and Attack Speed" bonuses are given as `fr` only; adding `attackSpeed` would count them twice.
Engine caveat: an entry with `variable: true` multiplies ALL its effects by the slider, including augment effects (rules.js line 360). This affects Ivara Navigator + Piercing Navigator (the +50% per hit is also scaled by the Navigator slider; correct only at slider 1) and Hydroid Plunder + Rousing Plunder (intended: the slider then runs to the augmented maximum).

## Harrow
- 1 Condemn: `ability-harrow-condemn` (info). Augment Tribunal (no weapon effect).
- 2 Penance: `ability-harrow-penance` fr 0.35, reload 0.7 (page 30.7 patch: "Increased Fire Rate from 25% to 35%", reload 50% to 70%; module agrees). Lifesteal not modelled.
- 3 Thurible: `ability-harrow-thurible` (info). Augment Warding Thurible (no weapon effect).
- 4 Covenant: `ability-harrow-covenant` ccAbs 0.5 + ccAbsHeadshot 1.5 (unchanged from v2). Augment Lasting Covenant (extends buff duration only; weaponEffect false).
- Passive: `passive-harrow-passive` info (double Overshield capacity, start at full energy).
- No conflicts: module and pages agree.

## Hildryn
- 1 Balefire: `ability-hildryn-balefire` (info). Augment Balefire Surge (no).
- 2 Pillage: `ability-hildryn-pillage` (info, new, hosts Blazing Pillage: no weapon effect) and `debuff-hildryn-pillage` armorStrip 0.25 cap 1 (unchanged; module 25% matches).
- 3 Haven: `ability-hildryn-haven` (info). 4 Aegis Storm: `ability-hildryn-aegis-storm` (info), augment Aegis Gale (no; alt fire of the ability weapon).
- Passive: `passive-hildryn-passive` info.

## Hydroid
- 1 Tempest Barrage: `ability-hydroid-tempest-barrage` (info), augment Viral Tempest (no).
- 2 Tidal Surge: `ability-hydroid-tidal-surge` (info), augment Tidal Impunity (no; old id `augment-hydroid-tidal-impunity` in replaces).
- 3 Plunder: `ability-hydroid-plunder-corrosive-bonus` (elementAdd:Corrosive 2, cap 2 scales) now hosts Rousing Plunder (weapon effect yes): aug effect elementAdd:Corrosive +1.0, scaling none. Page note: "Increases max Corrosive damage buff by a flat 100%, applied after Ability Strength"; mod card says 50% max Corrosive Damage (50% of the 200% cap = 100%), consistent. Also +375 armor and heal (not modelled). `debuff-hydroid-plunder-armor-removal` unchanged.
- 4 Tentacle Swarm: `ability-hydroid-tentacle-swarm` (info), augment Pilfering Swarm (no).
- Passive: `passive-hydroid-passive-corrosive-vulnerability` unchanged.
- Module has no stat lines for Plunder (InternalName not found); page values used. Page's Tentacle Swarm tentacles 8/12/16/20 vs module 10/20 not modelled, not recorded.

## Inaros
- 1 Desiccation: `ability-inaros-desiccation` (info, new), augment Desiccation's Curse (no).
- 2 Sandstorm: `ability-inaros-sandstorm-receives-universal-buffs` (info, id kept), augment Elemental Sandstorm (no; old augment id in replaces).
- 3 Scarab Shell: `ability-inaros-scarab-shell` (info, new), augment Negation Armor (no).
- 4 Scarab Swarm: `debuff-inaros-scarab-swarm` armorStrip 0.8 (unchanged), debuff-only (no augment on this ability in the module).
- Passive: `passive-inaros-passive` info (Undying).
- Module oddity: `SandmanSwarmAbility` stat lines (Total Health Cost 2900, Armor Bonus Cap) look like Scarab Shell lines (page says 2500 HP). Not weapon-relevant; ignored.

## Ivara
- 1 Quiver: `ability-ivara-quiver` (info + Empowered Quiver cd 1.0 scaling strength, aug). Augment Power of Three (no).
- 2 Navigator: `ability-ivara-navigator` mult 4 (unchanged) + Piercing Navigator ccAbs 0.5 per hit, max 5 stacks, flat after mods, not strength scaled ("Critical Chance bonus is not affected by Ability Strength"; Update 40 made it additive).
- 3 Prowl: `ability-ivara-prowl-headshot-bonus` headshotMult 0.4 (unchanged), augment Infiltrate (no).
- 4 Artemis Bow: `ability-ivara-artemis-bow` (new, info base) hosts Concentrated Arrow: baseCC 0.25 on full charge, ccAbsHeadshot 0.5 on weak points (page table: 25% / 20-50%).
- Passive: `passive-ivara-passive` info.
- Not found: Navigator maximum-multiplier formula above 100% strength.

## Jade
- 1 Light's Judgment: `ability-jade-lights-judgment` (info, new), augment Jade's Judgment (no). The Judgments vulnerability stays in the passive entry.
- 2 Symphony of Mercy: `ability-jade-symphony-of-mercy` (choices unchanged: Deathbringer base 1.0, Power of The Seven strength 0.25 cap 1.5, Spirit none).
- 3 Ophanim Eyes: `debuff-jade-ophanim-eyes` unchanged (debuff only).
- 4 Glory on High: `ability-jade-glory-on-high` (info, new).
- Passive: `passive-jade-passive-judgments` vulnAdd 0.5, description now mentions the two Aura slots.
- Module has no stat lines for any Jade ability (not found), so no value comparison was possible; no patch notes change values.

## Khora
- 1 Whipclaw: `ability-khora-whipclaw` (info + Accumulating Whipclaw mult 0.35 per stack, max 10, aug). Rank table: 10/15/20/35%; cap 350%.
- 2 Ensnare: `ability-khora-ensnare` (info). 3 Venari: `ability-khora-venari` (info), augment Venari Bodyguard (no).
- 4 Strangledome: `ability-khora-strangledome` (info, new, hosts Pilfering Strangledome: no) + `debuff-khora-strangledome` vuln 1 (unchanged).
- Passive: `passive-khora-passive` info (15% movement speed with Venari).

## Removed
None. Merged: `augment-ivara-empowered-quiver`, `augment-ivara-piercing-navigator`, `augment-ivara-concentrated-arrow`, `augment-khora-accumulating-whipclaw`, `augment-hydroid-tidal-impunity`, `augment-inaros-elemental-sandstorm` (all in `replaces` of their host entry).

## Conflicts
One recorded (Strangledome misc "200%" vs text "+100%"): patch history silent; text, module (2x) and tips agree that the total is 2x, so +100% vulnerability. No other page vs module differences in modelled numbers (Penance 35/70, Covenant 1.5 per 100, Pillage 25%, Navigator 5x, Prowl 40%).
