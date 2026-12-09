# Ability audit B (Gara to Loki): notes

Output: `research/abilities-v2-B.json` (64 entries; 59 before). Counts: 25 entries changed (4 of them are merges), 9 added, 0 removed.
Every old id appears as an `id` or in `replaces`. Merged: Thermal Transfer (2 -> 1), Nourish (2 -> 1), Symphony of Mercy (2 -> 1), Wrathful Advance (2 -> 1).

New fields used besides the brief: `alsoScalesWith: "strength"` on the Rift Torrent entry (a stacks entry whose value also scales with strength; the brief has no way to say both). `{element}` placeholders and `when` are used as in the brief.

## Pages read
Ability pages (cached): Mass Vitrify, Splinter Storm, Shattered Lash, Spectrorage, Gara passive; Garuda passive, Dread Mirror, Seeking Talons; Redline, Kinetic Plating, Thermal Sunder, Gauss passive; Nourish, Pulverize, Regurgitate, Feast; Gyre passive, Cathode Grace; Covenant, Penance, Thurible; Pillage; Hydroid passive, Plunder, Tempest Barrage, Tidal Surge, Tentacle Swarm; Sandstorm, Scarab Swarm, Desiccation; Navigator, Prowl, Artemis Bow; Symphony of Mercy, Jade passive, Ophanim Eyes; Whipclaw, Strangledome, Ensnare, Venari; Koumei passive, Kumihimo, Bunraku, Omikuji; Wrathful Advance, Recompense, Storm of Ukko, Collective Curse; Lavos passive (Elemental Imbuement); Banish, Stasis, Rift Surge, Cataclysm; Loki passive, Invisibility, Radial Disarm. Lua dump `dump.txt` and `augments.txt` for the other ability stats and augment texts.
Fetched fresh (saved in `research_abilities2/pages/`): Thermal Transfer, Valence Formation, Conductive Sphere, Elemental Sandstorm, Gastroparesis, Hearty Nourishment, Plunder (cached copy used), Concentrated Arrow, Piercing Navigator, Empowered Quiver, Rift Torrent, Blending Talons, Blood Forge, Extra Hit, Damage, Damage/Viral Damage, Damage/Corrosive Damage, Enemy Body Parts (Weak Point redirect), Helminth (subsumed values).
Overview pages: Universal Weapon Bonuses, Buffing Fields, Damage Vulnerability, Ability Strength list.

## Per-Warframe checklist
Format: item -> entry id, or "no weapon effect".

**Gara**
- Passive (blind chance) -> no weapon effect.
- Shattered Lash -> ability-gara-shattered-lash (info, ability combo counter). Augment Shattered Storm -> no weapon effect.
- Splinter Storm -> debuff-gara-splinter-storm (vuln 0.35). Augment Mending Splinters -> no weapon effect.
- Spectrorage (subsumable, no different values) and augment Spectrosiphon -> no weapon effect.
- Mass Vitrify -> debuff-gara-mass-vitrify (vuln 0.5).

**Garuda**
- Passive Death's Gate -> passive-garuda-passive-deaths-gate (mult 0.05 per kill, 20 stacks).
- Dread Mirror -> ability-garuda-dread-mirror-receives-universal-buffs (info). Augment Dread Ward -> no weapon effect.
- Blood Altar (subsumable) -> no weapon effect.
- Bloodletting -> no weapon effect; augment Blood Forge -> augment-garuda-blood-forge (new, info: instant reload).
- Seeking Talons -> ability-garuda-seeking-talons (info); augment Blending Talons -> augment-garuda-blending-talons (new, info: combo count chance for Garuda Talons only).

**Gauss**
- Passive (battery, shields) -> no weapon effect.
- Mach Rush, augment Mach Crash -> no weapon effect.
- Kinetic Plating -> no direct effect; with Redline it gives melee damage: ability-gauss-kinetic-plating-redline-melee (new).
- Thermal Sunder (subsumable; Helminth values only change ability damage) -> debuff-gauss-thermal-sunder-blast-zone-with-redline; augment Thermal Transfer -> augment-gauss-thermal-transfer (merged, choice).
- Redline -> ability-gauss-redline (ranged) + ability-gauss-redline-melee (new split).

**Grendel**
- Passive (250 armor per enemy) -> no weapon effect; augment Gastroparesis -> augment-grendel-gastroparesis.
- Feast -> ability-grendel-feast (info); augment Gourmand -> no weapon effect.
- Nourish + Helminth -> ability-grendel-nourish (merged, version choice); augment Hearty Nourishment -> augment-grendel-hearty-nourishment (info).
- Pulverize -> debuff-grendel-pulverize; augment Catapult -> no weapon effect.
- Regurgitate -> debuff-grendel-regurgitate; augment Gastro -> no weapon effect.

**Gyre**
- Passive -> passive-gyre-passive-electric-critical-chance (info; abilities only).
- Arcsphere -> augment-gyre-conductive-sphere. Coil Horizon (subsumable) and augment Coil Recharge -> no weapon effect.
- Cathode Grace -> ability-gyre-cathode-grace; augment Cathode Current -> no weapon effect.
- Rotorswell -> ability-gyre-rotorswell (info); augment Reverse Rotorswell -> no weapon effect.

**Harrow**
- Passive (overshield, energy) -> no weapon effect.
- Condemn (subsumable), augment Tribunal -> no weapon effect.
- Penance -> ability-harrow-penance. Thurible -> ability-harrow-thurible (info); augment Warding Thurible -> no weapon effect.
- Covenant -> ability-harrow-covenant; augment Lasting Covenant (duration on headshot kills) -> no weapon effect.

**Hildryn**
- Passive, Balefire (augment Balefire Surge), Haven, Aegis Storm (augment Aegis Gale) -> no weapon effect.
- Pillage (subsumable; same strip values, costs 50 energy) -> debuff-hildryn-pillage; augment Blazing Pillage -> no weapon effect.

**Hydroid**
- Passive -> passive-hydroid-passive-corrosive-vulnerability.
- Tempest Barrage (subsumable), Tidal Surge, Tentacle Swarm -> info entries kept; augments Viral Tempest / Corroding Barrage, Tidal Impunity, Pilfering Swarm -> no weapon effect.
- Plunder -> ability-hydroid-plunder-corrosive-bonus, debuff-hydroid-plunder-armor-removal.

**Inaros**
- Passive -> no weapon effect.
- Desiccation (subsumable), augment Desiccation's Curse -> no weapon effect.
- Sandstorm -> ability-inaros-sandstorm-receives-universal-buffs; augment Elemental Sandstorm -> augment-inaros-elemental-sandstorm (info).
- Scarab Shell, augments Negation Armor / Negation Swarm -> no weapon effect.
- Scarab Swarm -> debuff-inaros-scarab-swarm (new).

**Ivara**
- Passive (sense) -> no weapon effect.
- Quiver (subsumable, tap/hold only) -> ability-ivara-quiver (info); augments Empowered Quiver -> augment-ivara-empowered-quiver; Power of Three -> no weapon effect.
- Navigator -> ability-ivara-navigator; augment Piercing Navigator -> augment-ivara-piercing-navigator.
- Prowl -> ability-ivara-prowl-headshot-bonus; augment Infiltrate -> no weapon effect.
- Artemis Bow augment Concentrated Arrow -> augment-ivara-concentrated-arrow. Artemis Bow itself is an exalted weapon.

**Jade**
- Passive Auras -> no weapon effect; passive Judgments -> passive-jade-passive-judgments.
- Light's Judgment, augment Jade's Judgment -> no weapon effect (Judgments come from the passive).
- Symphony of Mercy -> ability-jade-symphony-of-mercy (merged, song choice).
- Ophanim Eyes (subsumable; only reviving differs) -> debuff-jade-ophanim-eyes.
- Glory on High -> no weapon effect.

**Khora**
- Passive (Venari speed) -> no weapon effect.
- Whipclaw -> ability-khora-whipclaw (info); augment Accumulating Whipclaw -> augment-khora-accumulating-whipclaw.
- Ensnare (subsumable) -> ability-khora-ensnare (new, info).
- Venari -> ability-khora-venari (info); augment Venari Bodyguard -> no weapon effect.
- Strangledome -> debuff-khora-strangledome; augment Pilfering Strangledome -> no weapon effect.

**Koumei**
- Passive Five Fates -> passive-koumei-passive-five-fates-random-statuses (now info).
- Kumihimo -> ability-koumei-kumihimo-receives-universal-buffs; augment Kumihimo Loading -> no weapon effect.
- Omikuji -> ability-koumei-omikuji (new, info); augment Omikuji's Fortune -> no weapon effect.
- Omamori (subsumable, Helminth gives 10-20 charms) -> no weapon effect.
- Bunraku -> ability-koumei-bunraku (new, info).

**Kullervo**
- Passive -> passive-kullervo-passive-heavy-attack-efficiency (wind up speed +100% not modelled).
- Wrathful Advance (subsumable) -> ability-kullervo-wrathful-advance (merged, version choice).
- Recompense -> ability-kullervo-recompense (info); augment Volatile Recompense -> no weapon effect.
- Collective Curse -> ability-kullervo-collective-curse (new, info).
- Storm of Ukko -> ability-kullervo-storm-of-ukko (info); augment Wrath of Ukko -> no weapon effect.

**Lavos**
- Passive Valence Block (status immunity, status duration) -> passive-lavos-passive-valence-block-status-duration; elemental imbuement -> augment-lavos-valence-formation.
- Ophidian Bite, Vial Rush (subsumable; costs 0 energy, 5 s cooldown), Transmutation Probe, Catalyze; augments Swift Bite, Lingering Transmutation -> no weapon effect.

**Limbo**
- Passive, Banish (subsumable) with augment Rift Haven, Stasis, Cataclysm with augment Cataclysmic Continuum -> no weapon effect.
- Rift Surge augment Rift Torrent -> augment-limbo-rift-surge-rift-torrent.

**Loki**
- Passive, Decoy (subsumable) with augments Damage Decoy / Deceptive Bond / Savior Decoy, Invisibility with Hushed Invisibility, Radial Disarm with Irradiating Disarm (Radiation status on enemies, no damage change) -> no weapon effect.
- Switch Teleport augment Safeguard Switch -> augment-loki-safeguard-switch (info).

## Changes with reasons

1. **Lavos Valence Formation** (augment-lavos-valence-formation): Heat placeholder replaced by a choice `element` with Toxin, Cold, Electricity, Heat, Blast, Corrosive, Gas, Magnetic, Radiation, Viral; effects use `elementAdd:{element}` 2 and `forcedProc:{element}` 1. The Lavos passive page lists 4 primary elements on the ability keys and 6 combined ones ("Blast (2+4), Corrosive (1+3), Gas (1+4), Magnetic (2+3), Radiation (3+4), Viral (1+2)"). Parallel, not combined: "will NOT combine with elements on the weapon". Only one element at a time. Value 200% is on the rank table (not strength-scaled). Not granted by Helminth abilities.
2. **Gauss Thermal Transfer** merged: one entry, choice `field` = Cold, Heat, Both = Blast. Quote: "they combine into a Blast buff, equaling the sum of Cold and Heat damage". Blast = 0.75 + 0.75 = 1.5. Scaling none -> strength ("Elemental Damage bonus scales with Ability Strength"). appliesTo: non-exalted scopes ("Does not affect exalted weapons or warframe abilities"). Bucket stays `elementAdd` ("does not combine with modded elements").
3. **Grendel Nourish** merged with its Helminth entry (version choice 0.75 / 0.45). Viral: the wiki says "additive with existing elemental and IPS mods ... like adding a +75% Viral mod"; the Extra Hit page calls it "an already combined Elemental Bonus". Viral is a secondary element, so nothing is left to combine with; changed `element:Viral` to `elementAdd:Viral`. Damage is the same either way (added Viral sums with mod Viral); this avoids the calculator trying to combine it. Judgment call, flagged.
4. **Hydroid Plunder**: same reasoning, `elementAdd:Corrosive`. Added `cap` 2 with `capScales` true: the 200% cap is on the strength line ("200% (Corrosive bonus damage cap)"; Universal page "Up to Ability Strength 200%"). Per-enemy values (5/6/7.5/10% per enemy and per consumed status) are folded into the slider.
5. **Harrow Covenant**: two fixes. (a) scaling strength -> none: the 50% / 200% caps are on the misc line and fixed; strength only changes how fast the cap is reached. (b) ccAbsHeadshot 2 -> 1.5: the calculator adds ccAbs and ccAbsHeadshot on a weak point hit, and the wiki cap is 200% total ("Arcane Avenger ... +95% bodyshot and +245% on weak point"). The old data gave 250%.
6. **Garuda passive**: confirmed. "Damage bonus is multiplicative to all other damage multipliers"; 5% per kill, max 100%, applies to weapon and melee damage; unchanged (`mult`, 20 stacks).
7. **Inaros Elemental Sandstorm**: no weapon effect (status procs on enemies hit by Sandstorm, chance scales with strength, one proc of one type per 100%). Kept as info with a clearer description. Added Scarab Swarm (see 12).
8. **Hydroid Plunder armor removal** and **passive**: wiki gives no amount for Plunder's permanent armor removal ("consuming any active Corrosive status to permanently remove their armor"); kept the upper bound 1 and the note. Passive: first Corrosive stack 50%, "fully remove all armor at 10 stacks"; kept armorStrip 0.5 with a note that it cannot be combined exactly with the calculator's own Corrosion stacks.
9. **Koumei passive**: `forcedProc:Random` is not a valid status type and the wiki gives no types, count or chance ("randomized Status Effects"). Changed to info. Found no other Koumei weapon effect. Omikuji (grants a Decree) and Bunraku (random statuses on enemies) added as info.
10. **Gauss Redline**: split. The calculator's fire rate pool counts `fr` and (for melee) `attackSpeed` together, so the old single entry gave melee fr 0.75 + attackSpeed 0.4. Ranged entry: fr 0.75, reload 0.5 (primary, secondary). Melee entry: attackSpeed 0.4. Values scale with Ability Duration and battery (page: duration line "6 - 30% / 9 - 45% / 12 - 60% / 15 - 75% (fire rate buff)").
11. **Gauss Kinetic Plating + Redline**: added melee `base` 1.0: "Melee Damage bonus is additive with other source of Melee Damage such as Pressure Point". Not strength-scaled (misc line).
12. **Inaros Scarab Swarm**: added debuff armorStrip 0.8 (10 Corrosive stacks reach 80%; swarm gives a guaranteed Corrosive per 0.5 s for 6-15 s). The 80% comes from the Corrosive rules, not from the Scarab Swarm page; flagged in the entry.
13. **Ivara Piercing Navigator**: `cc` -> `ccAbs`. "The Critical Chance bonus is flat, applying after mods" with example 10% x (1 + 150%) + 250%; "not affected by Ability Strength" (so no strength scaling; stacks 5, +0.5 each).
14. **Ivara Concentrated Arrow**: `ccWeakPoint` -> `ccAbsHeadshot`: "Weakpoint hits (including headshots) will add a flat +50% critical chance to the weapon's final critical chance"; neither bonus scales with strength. baseCC 0.25 unchanged.
15. **Jade Symphony of Mercy** merged (song choice: Deathbringer, Power of The Seven, Spirit of Resilience). Power of The Seven gets `cap` 1.5 not scaled ("capped at 150%, achievable with 600% Ability Strength"). Deathbringer `base` 1.0: "additive to the damage increase from mods such as Serration".
16. **Jade Ophanim Eyes**: the strip is 4/6/8/10% per second and accumulates ("permanently lose ... of their Armor and Shields per second"), so the old fixed 0.1 only represented one second. Now value 1 with a slider, scaling none.
17. **Khora Accumulating Whipclaw**: `base` -> `mult`. Whipclaw page: "Ability Strength and Accumulating Whipclaw are additive with each other and multiplicative to base damage (e.g. Pressure Point...)". Exact only at 100% strength (it is additive with strength).
18. **Limbo Rift Torrent**: bucket now confirmed `base` ("additive to mods like Serration and Hornet Strike"). The wiki also scales it with strength (formula bonus x (1 + Ability Strength) x enemies); recorded as `alsoScalesWith`.
19. **Gyre Conductive Sphere**: target ally -> self. The buffing field affects Gyre's own weapons; the page only excludes Gyre's abilities ("Does not buff abilities of the original caster"). Values unchanged (elementAdd:Electricity 0.75, statusDamage:Electricity 0.75, forcedProc 1, strength-scaled): "Bonus Electricity does not combine with other elements".
20. **Caps added**: Grendel Pulverize and Regurgitate, Hildryn Pillage armorStrip cap 1 (full removal at 200% / 134% / 400% strength). Pillage now conditional (shields must be broken first).
21. **Ivara Empowered Quiver**: description only; value 1.0 `cd` is correct ("stacks additively with critical damage mods", scales with strength).
22. **Gauss Thermal Sunder blast zone**: only text (linear 0% at 80% battery to 100% at 100%).

## Checked and unchanged
- Gara Mass Vitrify 50% and Splinter Storm 35% vulnerability: strength-scaled; both are in the multiplicative vulnerability bucket (Damage Vulnerability page lists them as multiplicative; additive list is Petrify, Jade's Judgment, Prey of Dynar, Atomi-Barrage, Containment Wall, Magus arcanes, Theorem Contagion).
- Khora Strangledome vuln +1.0 (multiplicative).
- Jade Judgments vulnAdd 0.5 (in the additive group).
- Gyre Cathode Grace `cc` 0.5 ("additive to the bonus from mods such as Point Strike"). Gyre passive is ability-only.
- Harrow Penance fr 0.35 / reload 0.7 (strength). Duration is 4 s plus 1.54 s per 100 shields, up to 120 s.
- Grendel Gastroparesis: extraHit:Gas 0.15 per enemy, max 5; forced Gas proc; primary and secondary only ("Archguns, Melees, and Incarnon forms do NOT benefit").
- Kullervo Wrathful Advance ccAbs 2 / 1 melee, passive heavy efficiency 0.75.
- Ivara Navigator mult 4 (5x total) and Prowl headshotMult 0.4: "(3 + ...) * (1 + 0.3 + 0.4)" shows Prowl adds with other headshot multiplier bonuses.
- Lavos passive statusDuration 1 (scaling duration): kept as is; wiki only says status duration follows ability duration and is additive with other status duration.

## Conflicts between pages
- Strangledome: misc line "200% (damage vulnerability)" vs text "+100%". Used +100% (total 2x; "Strangledome dealing double damage per second innately").
- Mass Vitrify / Splinter Storm: Lua dump had older values (Splinter Storm 35% listed as "Damage Multiplier"); page strength lines used.
- Redline/Kinetic Plating dump text (older: melee bonus etc.) vs pages: pages used.
- Plunder 'Ability Strength 200%' (Universal page) vs 'cap': both agree, cap scales.
- Covenant: Lua module "1.5% per 100 damage"; page adds the 5% base and caps; page used.

## Not found / not modelled
- Plunder's exact permanent armor removal amount; Koumei passive statuses and counts; Navigator strength formula above 100% (5 x S or 1 + 4 x S).
- Valence Formation and Thermal Transfer DoT bonus (+200% DoT for Heat, Electricity, Toxin, Gas; Heat bonus for Heat status) is added to elemental bonuses and is multiplicative with status damage mods; the calculator's `statusDamage` is additive, so it is left in `notModelled`.
- Whether Gauss Redline / Thermal Transfer reach archguns and companions is not stated.
- Combo count chance (Blending Talons) and instant reload (Blood Forge) have no stat.
