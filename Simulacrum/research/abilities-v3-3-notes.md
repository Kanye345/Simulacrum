# Abilities v3, batch 3 (Follie, Frost, Gara, Garuda, Gauss, Grendel, Gyre)

37 entries. Pages fetched myself (missing from snapshot): Biting_Frost, Gastroparesis, and the seven `<Frame>_Abilities_Passive` pages. The stats module has no lines for Follie and Gyre; Follie and Gyre values come from pages only.

## Follie
- Passive Inkblot: `passive-follie-inkblot` (info)
- 1 Forced Perspective: `ability-follie-forced-perspective` (info)
- 2 Shadowgraph: `ability-follie-shadowgraph` (info)
- 3 Self Portrait (subsumable): `ability-follie-self-portrait` (info)
- 4 Plein Air: `debuff-follie-plein-air` (armorStrip 0.5, cap 1; unchanged). Quote: "fully removed at 200%".

## Frost
- Passive Fortifying Freeze: `passive-frost-fortifying-freeze` (info) with augment Biting Frost (weapon yes: cc 2, cd 2, no strength scaling). Replaces `augment-frost-biting-frost`. Biting Frost is a passive augment, so the module lists it under no ability.
- 1 Freeze: `ability-frost-freeze`; augment Freeze Force (weapon yes, elementAdd:Cold 1, strength). Replaces `augment-frost-freeze-force`.
- 2 Ice Wave (subsumable): `ability-frost-ice-wave` (info); Ice Wave Impedance (no).
- 3 Snow Globe: `ability-frost-snow-globe` (info; new); Chilling Globe (no), Cold Front (no).
- 4 Avalanche: `debuff-frost-avalanche` (armorStrip 0.6); Icy Avalanche (no).
- Conflict: Avalanche armor 40% module vs 60% page; Update 32 "from 40% to 60%". Resolved.

## Gara
- Passive Glass Body: `passive-gara-passive` (info; blind only exposes to finishers, no number)
- 1 Shattered Lash: `debuff-gara-shattered-lash` (replaces `ability-gara-shattered-lash`); augment Shattered Storm (weapon yes, vuln 0.35 modelled as Splinter Storm at 100% strength, rank 3; lower ranks 25/50/75% of that).
- 2 Splinter Storm: `debuff-gara-splinter-storm` (vuln 0.35); Mending Splinters (no).
- 3 Spectrorage (subsumable): `ability-gara-spectrorage` (info, new); Spectrosiphon (no).
- 4 Mass Vitrify: `debuff-gara-mass-vitrify` (vuln 0.5).
- Page and module agree on all numbers.

## Garuda
- Passive Death's Gate: `passive-garuda-passive-deaths-gate` (mult 0.05 x 20 stacks, unchanged; Update 32.x passive rework: "5% up to 100%").
- 1 Dread Mirror: `ability-garuda-dread-mirror` (info; replaces the v2 "receives universal buffs" entry); Dread Ward (no).
- 2 Blood Altar (subsumable): `ability-garuda-blood-altar` (info, new).
- 3 Bloodletting: `ability-garuda-bloodletting` (info); Blood Forge (no stat; instant reload). Replaces `augment-garuda-blood-forge`.
- 4 Seeking Talons: `ability-garuda-seeking-talons` (info); Blending Talons (no stat; combo count chance). Replaces `augment-garuda-blending-talons`.

## Gauss
- Passive Battery: `passive-gauss-passive` (info, new)
- 1 Mach Rush: `ability-gauss-mach-rush` (info, new); Mach Crash (no).
- 2 Kinetic Plating: `ability-gauss-kinetic-plating-redline-melee` (base 1 with Redline above 80%); renamed, id kept.
- 3 Thermal Sunder (subsumable): `ability-gauss-thermal-sunder` (new, holds augment Thermal Transfer: Cold/Heat/Blast elementAdd, plus statusDamage:Heat 0.75 for the Heat field per page "Heat bonus is additive with other Heat damage bonuses" and Update 38.5.11 status damage fix) and `debuff-gauss-thermal-sunder-blast-zone-with-redline` (armorStrip, unchanged). Replaces `augment-gauss-thermal-transfer`.
- 4 Redline: `ability-gauss-redline` (fr 0.75, reload 0.5), `ability-gauss-redline-melee` (attackSpeed 0.4). Page and module agree (15-75, 8-40, 10-50). The "50% projectile accuracy" is the arcing bolts, not a weapon stat; casting and holster speed not modelled.

## Grendel
- Passive Gut Armor: `passive-grendel-passive` (new; info) with augment Gastroparesis (weapon yes: extraHit:Gas 0.15 per enemy, max 5, forced Gas). Replaces `augment-grendel-gastroparesis`.
- 1 Feast: `ability-grendel-feast` (info); Gourmand (no).
- 2 Nourish (subsumable): `ability-grendel-nourish` (version choice kept: 0.75 / 0.45 Viral); Hearty Nourishment (no). Replaces `ability-grendel-nourish-helminth`, `augment-grendel-hearty-nourishment`.
- 3 Pulverize: `debuff-grendel-pulverize` (armorStrip 0.5, cap 1); Catapult (no).
- 4 Regurgitate: `debuff-grendel-regurgitate` (armorStrip 0.75, cap 1); Gastro (no).
- Conflicts resolved against module (Nourish, Feast, Pulverize, Regurgitate) by Update 32.2 and 35.5; see conflicts file.

## Gyre
- Passive Electric Critical Chance: `passive-gyre-passive-electric-critical-chance` (info; abilities only)
- 1 Arcsphere: `ability-gyre-arcsphere` (new; holds Conductive Sphere: elementAdd:Electricity 0.75, statusDamage:Electricity 0.75, forcedProc 1; weapon yes). Replaces `augment-gyre-conductive-sphere`.
- 2 Coil Horizon (subsumable): `ability-gyre-coil-horizon` (info, new); Coil Recharge (no).
- 3 Cathode Grace: `ability-gyre-cathode-grace` (cc 0.5); Cathode Current (no).
- 4 Rotorswell: `ability-gyre-rotorswell` (info); Reverse Rotorswell (no).
- Unresolved: Cathode Grace infobox shows "x 25-50%" for weapon crit chance while the notes say additive; additive used.

## Not found / not modelled
- Gara blind finisher bonus: no number on the page.
- Whether Redline and Thermal Transfer reach archguns/companions: not stated.
- Removed: none; every v2 id is an id or in a `replaces`.
