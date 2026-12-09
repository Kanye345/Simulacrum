# Abilities v3, batch 9: Titania, Trinity, Uriel, Valkyr, Vauban, Volt, Voruna

Files: `abilities-v3-9.json` (42 entries, 24 augments), `abilities-v3-9-conflicts.json` (8: 6 resolved, 2 unresolved).
Sources: snapshot pages (frame page, `<Frame>_Abilities`, each ability and augment page, each `<Frame>_Patch_History`), `Module_Ability_data(.stats)`, `Module_Mods_data`. The `<Frame>/Abilities/Passive` pages were not in the snapshot; I fetched them from wiki.warframe.com (`<Frame>_Abilities_Passive.txt` in the snapshot folder, 7 requests).
Module stats are missing for Uriel, Voruna and Valkyr's Rip Line (no InternalName match), so those frames were checked page against patch history only.
Note for the engine: Razorwing Blitz uses an effect-level `maxStacks: 4` with `scaling: "strength"` (value 0.25 per stack, scaled by strength); Champion's Blessing keeps `variable: true` on the entry (0 to 350%).

## Titania
- Passive (health on cast): `passive-titania-passive`, info.
- 1 Spellbind (subsumable): `ability-titania-spellbind`, info. Augment Spellbound Harvest: no weapon effect.
- 2 Tribute: `ability-titania-tribute-full-moon` (companion `mult` 0.75, kept). Thorns, Dust, Entangle, debuff: no weapon effect.
- 3 Lantern: `ability-titania-lantern` (info) and `debuff-titania-lantern` (hosts Beguiling Lantern: `vuln` 1, strength scaled; weapon effect yes).
- 4 Razorwing: `ability-titania-razorwing` (info; hosts Razorwing Blitz `fr` 0.25 x4 stacks exalted only, weapon effect yes; Ironclad Flight no weapon effect) and `ability-titania-razorwing-razorfly-vulnerability` (kept, `vuln` 1).
- Replaces: augment-titania-beguiling-lantern, augment-titania-razorwing-blitz.
- Added: passive, Spellbind, Lantern info, Razorwing host entry, Spellbound Harvest, Ironclad Flight.
- Unresolved: Full Moon 75% vs the page's own bug note "currently only 50%" (see conflicts). Razorfly vulnerability was added in Update 38.5 ("added Damage Vulnerability to their attacks") without a number; page says 100%.

## Trinity
- Passive (Lifegiver): `passive-trinity-passive`, info.
- 1 Well of Life (subsumable): `ability-trinity-well-of-life`, info; Pool of Life no weapon effect.
- 2 Energy Vampire: `ability-trinity-energy-vampire`, info; Vampire Leech no weapon effect.
- 3 Link: `ability-trinity-link` (info, kept) and `debuff-trinity-link` (hosts Abating Link `armorStrip` 0.6, cap 1; weapon effect yes). Replaces augment-trinity-abating-link. Abating Link 60% confirmed by Update 32 ("armor reduction from 45% to 60%").
- 4 Blessing: `ability-trinity-blessing` (info; hosts Champion's Blessing `cc` 3.5, primary and secondary, variable; weapon effect yes). Replaces augment-trinity-champions-blessing. Update 38 raised its duration 12 s to 30 s.
- Link range/duration: page 12-20 m, 14-20 s, module 20 m, 12 s; not weapon-relevant, not recorded as conflict.

## Uriel
- Passive: `passive-uriel-passive-vythelas-runes` (kept; `fr` 0.3, `extraHit:Heat` 0.3, `forcedProc:Heat` 1, choice Original/Replaced Demonium). Change: the extra hit and forced proc now `appliesTo` primary and secondary (passive page: "exclusive to primary and secondary weapons"). Quote for the forced status: "guaranteed Heat status effect on every hit". Catenach and Gulphagor: no weapon stat.
- 1 Infernalis: `ability-uriel-infernalis`, info; hosts Infernum (no weapon effect). Replaces augment-uriel-infernum.
- 2 Remedium (subsumable): `ability-uriel-remedium`, info.
- 3 Demonium: `debuff-uriel-demonium` (kept, `vuln` 0.5 strength scaled).
- 4 Brimstone: `ability-uriel-brimstone`, info.
- Infernalis and Brimstone pages say `subsumable = true`, the module says false: module flag used.
- Not found: any module stat lines for Uriel.

## Valkyr
- Passive: `passive-valkyr-passive-rage` (kept, `base` 3). Bucket now confirmed: "Bonus damage is additive with mods like Pressure Point". Nimble: no weapon effect.
- 1 Rip Line: `ability-valkyr-rip-line`, info; Swing Line no weapon effect.
- 2 Warcry (subsumable): `ability-valkyr-warcry` (kept, version choice 0.5 / 0.3 melee `attackSpeed`); Eternal War no weapon effect.
- 3 Paralysis: `debuff-valkyr-paralysis` (kept, melee `vuln` 0.5); Prolonged Paralysis (no weapon effect) hosted here, since there is no separate info entry.
- 4 Hysteria: new `ability-valkyr-hysteria` (info; hosts Enraged `base` 3.5 and `cc` 3.5 on exalted; Hysterical Assault no weapon effect). Replaces augment-valkyr-enraged. Enraged 350% confirmed (Update 39: "increased to 350% from 200%").
- Conflict: Paralysis module is the pre-Update 39 ability (resolved).

## Vauban
- Passive: `passive-vauban-passive-incapacitated-damage` (kept, `mult` 0.25).
- 1 Tesla Nervos (subsumable): `ability-vauban-tesla-nervos`, info; Tesla Bank no weapon effect.
- 2 Minelayer: `ability-vauban-minelayer-overdriver` (kept, `mult` 0.25, strength, pad stacking) and `ability-vauban-minelayer-tether-flechette-orb-receives-universal-buffs` (kept, info). Minelayer has no augments.
- 3 Photon Strike: `ability-vauban-photon-strike`, info; Photon Repeater no weapon effect.
- 4 Bastille: `debuff-vauban-bastille` (kept, `armorStrip` 0.1 per second, cap 1) and `ability-vauban-bastille-vortex-receives-universal-buffs` (kept, info; hosts Enduring Bastille, no weapon effect).
- Photon Strike energy: page 50, module 75; not weapon-relevant, not recorded.

## Volt
- Passive: `passive-volt-passive-static-discharge` (info; flat Electricity, no stat name). Page 10 per meter, max 1000 (Update 32: "from 5 to 10"); module text "1000 Damage per meter" is a garbled cap. Resolved.
- 1 Shock (subsumable): new `ability-volt-shock` (info; hosts Shock Trooper `elementAdd:Electricity` 1, strength scaled, primary/secondary/melee; weapon effect yes). Replaces augment-volt-shock-trooper. Shock Trooper also buffs Electricity status damage since 38.6 (noted, not modelled). Shock energy cost 15 vs module 25 (Update 32).
- 2 Speed: `ability-volt-speed` (melee `attackSpeed` 0.75, `reload` 0.25, both kept; attackSpeed effect now appliesTo melee). Resolved by Update 32: "Increased base speed from 50% to 75%"; reload "from 17.5% to 25%". Update 42 caps allies' movement speed at 150% (not a weapon effect, in notModelled). Shocking Speed: no weapon stat (300 Electricity near-range damage and proc on enemies).
- 3 Electric Shield: `ability-volt-electric-shield` (kept: `elementAdd:Electricity` 0.5 x6 stacks, `cdMult` 2). Recharge Barrier and Transistor Shield: no weapon effect. Unresolved: crit damage page +100% vs module 200%.
- 4 Discharge: `ability-volt-discharge`, info; Capacitance no weapon effect.

## Voruna
- Passive: `passive-voruna-passive` (new, info, wolf passives); Lycath's wolf passive entry kept separately.
- 1 Shroud of Dynar: `ability-voruna-shroud-of-dynar-melee-buff` (kept: `cdAbs` 2 strength, `ccAbs` 1, `scAbs` 1, `forcedProc:Slash` 1) and `debuff-voruna-shroud-of-dynar` (hosts Prey of Dynar `vulnAdd` 0.5, strength scaled; weapon effect yes). Replaces augment-voruna-prey-of-dynar. Update 40: critical and status chance are "a flat buff, additive after mods".
- 2 Fangs of Raksh: `ability-voruna-fangs-of-raksh`, info (kept).
- 3 Lycath's Hunt (subsumable): new `ability-voruna-lycaths-hunt` (info, tap-cast) and `ability-voruna-lycaths-hunt-passive` (kept, `heavyEfficiency` 1).
- 4 Ulfrun's Descent: `ability-voruna-ulfruns-descent` (kept, info); hosts Ulfrun's Endurance (no weapon effect).
- Not found: module stats for Voruna (none exist), exact wiki value for Ulfrun's Descent's bonus on statused enemies beyond the +100% ability-damage line.

## Removed
None. Every v2 id of these frames is an `id` or in a `replaces` (checked by script).
