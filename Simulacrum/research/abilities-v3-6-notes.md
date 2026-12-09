# Abilities v3, batch 6 (Mirage, Narin, Nekros, Nezha, Nidus, Nokko, Nova)

37 entries, 28 abilities, 7 passives, 21 augments (2 with a weapon effect: Total Eclipse, Teeming Virulence; 19 info only), 25 info-only entries. Conflicts: see `abilities-v3-6-conflicts.json` (12 records: 8 resolved, 4 unresolved: Null Star max damage, Teeming Virulence max crit, Hakchum landing Cold count, Sangodae duration).
Snapshot pages used: each ability and augment page, `<Frame>_Patch_History`, `Helminth`, `Status_Effect`, `Module_Ability_data(_stats)`, `Module_Mods_data`. Fetched myself: `Narin_Abilities_Passive.txt` (Narin/Abilities/Passive, missing from the snapshot).

## Mirage
- Passive: `passive-mirage-passive` (info, new).
- 1 Hall of Mirrors: `ability-mirage-hall-of-mirrors` (info, new). Augment Hall of Malevolence: host this entry, weaponEffect no (only boosts the holograms).
- 2 Sleight of Hand: `ability-mirage-sleight-of-hand` (info, new). Augment Explosive Legerdemain: host this entry, no.
- 3 Eclipse (subsumable): `ability-mirage-eclipse` (mult 2 Warframe / 0.3 Helminth, mode and version choices kept). Augment Total Eclipse: host this entry, weaponEffect yes. Modelled as two extra `mult` effects with `aug: total-eclipse`, `appliesTo: ["companion"]` so it adds companions only and never doubles the caster's own Eclipse (page: "will only benefit from her own Eclipse"). Replaces `augment-mirage-total-eclipse`.
- 4 Prism: `ability-mirage-prism` (info, new). Augment Prism Guard: host this entry, no.
- Conflicts: Helminth Solar 150 (module) vs 30 (page), cap 95 vs 90; both settled by Update 35.5.

## Narin
- Passive Sangodae: `passive-narin-passive-sangodae` (unchanged values; slot added). Page: Extra Hit 50% Cold + forced Cold, 15 s. Module passive text says 10 s (unresolved, not an effect value).
- 1 Neote (subsumable): `debuff-narin-neote` (new): `enemyMinStacks:Cold` 10 and `enemyMinStacks:Puncture` 5. Quote: "for a total of ... 10 Cold and 5 Puncture status effects". Page tip says these stacks raise weapon crit chance and crit damage; Status_Effect page: bonuses do not apply to area damage or abilities. No Helminth values listed, so no version choice.
- 2 Naraemagi: `ability-narin-naraemagi` (info, new).
- 3 Hakchum: `debuff-narin-hakchum` (vuln:Cold 1.5, strength; unchanged). Page numbers for Cold statuses on landing disagree (5/6/7), unresolved, not modelled.
- 4 Nurinarim: `debuff-narin-nurinarim-armor` (unchanged, armorStrip 0.05 per Cold stack, maxStacks 10) and `ability-narin-nurinarim-receives-universal-buffs` (info, unchanged).
- Augments: none in Module:Ability/data for Narin.
- Module has no stat lines for Narin's abilities (InternalName not found), so nothing to compare.

## Nekros
- Passive: `passive-nekros-passive` (info, new).
- 1 Soul Punch: `ability-nekros-soul-punch-receives-universal-buffs` (info, unchanged). Augment Soul Survivor: this entry, no.
- 2 Terrify (subsumable): `debuff-nekros-terrify` (armorStrip 0.6, cap 1; unchanged). Augment Creeping Terrify: this entry, no. Conflict armor 20% (module) vs 60% (page): Update 32 "Increase Nekros' Terrify armor reduction from 20% to 60%".
- 3 Desecrate: `ability-nekros-desecrate` (info, new). Augment Despoil: this entry, no.
- 4 Shadows of the Dead: `ability-nekros-shadows-of-the-dead` (info, new). Augment Shield of Shadows: this entry, no; replaces `augment-nekros-shield-of-shadows`.

## Nezha
- Passive: `passive-nezha-passive` (info, new). (Controlled Slide, a Nezha passive augment in the Nezha patch history, is not in Module:Ability/data, so not listed.)
- 1 Fire Walker (subsumable): `ability-nezha-fire-walker` (info, new). Augment Pyroclastic Flow: this entry, no.
- 2 Blazing Chakram: `debuff-nezha-blazing-chakram` (vuln 1, strength; unchanged). Augment Reaping Chakram: this entry, no.
- 3 Warding Halo: `ability-nezha-warding-halo-receives-universal-buffs` (info, unchanged). Augment Safeguard: this entry, no.
- 4 Divine Spears: `ability-nezha-divine-spears` (info, new). Augment Divine Retribution: this entry, no; replaces `augment-nezha-divine-retribution`.

## Nidus
- Passive: `passive-nidus-passive` (info, new).
- 1 Virulence: `ability-nidus-virulence` (new, info base plus augment effect). Augment Teeming Virulence: this entry, weaponEffect yes: `cc` 2, scaling strength, appliesTo primary, condition 4 enemies, 9-15 s. Replaces `augment-nidus-teeming-virulence`. Unresolved: Update 43 says "from 120% to 150%", page and Mods module say 200% at max rank; 200% kept.
- 2 Larva (subsumable): `ability-nidus-larva` (info, new). Augment Larva Burst: this entry, no; replaces `augment-nidus-larva-burst`.
- 3 Parasitic Link: `ability-nidus-parasitic-link` (mult 0.25 + strengthMult 0.25 unchanged). Augment Parasitic Vitality: this entry, no. Module lists no weapon damage line (only strength bonus and redirection); page value kept. Energy cost 25 (Update 43), infobox/module 0.
- 4 Ravenous: `ability-nidus-ravenous` (info, new). Augment Insatiable: this entry, no.

## Nokko
- Passive Vital Decay: `passive-nokko-passive` (info, new).
- 1 Stinkbrain: `debuff-nokko-stinkbrain` (vuln:Finisher 1, melee) and `ability-nokko-stinkbrain-receives-universal-buffs` (info). No augment.
- 2 Brightbonnet (subsumable): `ability-nokko-brightbonnet` (strength 0.3 / 0.6 with cap 1.5 / 3, Invigorated choice; unchanged). No augment. The wiki now lists Helminth values (strength bonus 10 / 13 / 17 / 20%, cap 100%, doubled when Invigorated) that v2 said did not exist. No `version` choice exists in v2 and the brief forbids adding one, so they are only in the description and notModelled. FOR THE MAIN SESSION: decide whether to add a Warframe/Helminth choice (Helminth value 0.2, cap 1.0 / 2.0).
- 3 Reroot: `ability-nokko-reroot` (info, new). Augment Reroot Rampage: this entry, no.
- 4 Sporespring: `ability-nokko-sporespring` (info, unchanged).
- Subsumable: only Brightbonnet per Module:Ability/data and the Helminth page; the Stinkbrain, Reroot and Sporespring infoboxes say true (recorded as a resolved conflict).
- Module has no stat lines for Nokko's abilities; Nokko patch history has no value changes.

## Nova
- Passive: `passive-nova-passive` (info, new; text already corrected by the wiki, the wiki text already has the orbs corrected).
- 1 Null Star (subsumable): `ability-nova-null-star-receives-universal-buffs` (info, unchanged). Augment Neutron Star: this entry, no; replaces `augment-nova-neutron-star`. Module line (Slash 200, 6 particles) is stale (Update 37: Blast, 12 particles). Max base damage 300 (page) vs 200 (module): Update 39 fix is ambiguous, unresolved.
- 2 Antimatter Drop: `ability-nova-antimatter-drop` (info, new). Augment Antimatter Absorb: this entry, no.
- 3 Wormhole: `ability-nova-wormhole` (info, new). Augment Escape Velocity: this entry, no (movement speed).
- 4 Molecular Prime: `debuff-nova-molecular-prime` (vuln 1, unchanged). Augment Molecular Fission: this entry, weaponEffect no: its Null Star priming applies the same vulnerability already modelled by this entry (an extra effect would double count). Slow 50% (page) vs 30% (module): Update 37.

## Removed
None. Every v2 id appears as an `id` or in a `replaces` (augment-mirage-total-eclipse, augment-nekros-shield-of-shadows, augment-nezha-divine-retribution, augment-nidus-teeming-virulence, augment-nidus-larva-burst, augment-nova-neutron-star).

## Could not find / not done
- Narin/Nokko module stat lines are absent, so their page values could not be compared.
- Passive pages were not in the snapshot except via the module `Passive` text; Narin's was fetched, the other passives use the module text.
- Mirage Eclipse: the in-game "no light-level dependence" statement relies on the 35.5 rework note.
