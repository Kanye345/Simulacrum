# Ability audit v2, letter C: notes

Groups: Mag, Mesa, Mirage, Narin, Nekros, Nezha, Nidus, Nokko, Nova, Nyx, Oberon, Octavia, Oraxia, Orion, Sirius, Protea, Qorvex.
Output: `research/abilities-v2-C.json` (57 entries). Old entries: 53. All old ids are either kept or listed in a `replaces` (no "Removed").

Counts: 57 entries; 5 new; 1 merge (2 old -> 1); 19 with a real value/scaling/stat/cap/choice change; about 22 more with description-only fixes; 0 removed.

## Pages read

Cached (research_abilities/pages): Eclipse, Total_Eclipse, Metronome, Amp_(Ability), Parasitic_Link, Teeming_Virulence, Shooting_Gallery, Ballistic_Battery, Ballistic_Bullseye, Peacemaker, Shatter_Shield, Smite, Smite_Infusion, Reckoning, Renewal, Hallowed_Ground, Silken_Stride, Webbed_Embrace, Widows_Brood, Mercys_Kiss, Molecular_Prime, Null_Star, Antimatter_Drop, Wormhole, Absorb, Assimilate, Mind_Control, Mind_Freak, Psychic_Bolts, Chaos, Magnetize, Pull, Polarize, Crush, Fracturing_Crush, Hakchum, Neote, Naraemagi, Nurinarim, Terrify, Desecrate, Shadows_of_the_Dead, Soul_Punch, Fire_Walker, Blazing_Chakram, Warding_Halo, Divine_Spears, Virulence, Ravenous, Larva, Stinkbrain, Brightbonnet, Reroot, Sporespring, Hall_of_Mirrors, Sleight_of_Hand, Prism, Hall_of_Malevolence, Grenade_Fan, Blaze_Artillery, Dispensary, Temporal_Anchor, Temporal_Erosion, Chyrinka_Pillar, Containment_Wall, Disometric_Guard, Crucible_Blast, Wrecking_Wall, Jade_Stars, Astral_Shell, Coronal_Ejection, Gravitic_Slash, Event_Horizon, Lights_Sanctuary, Celestial_Clash, every `<Frame>_Abilities` and `<Frame>_Abilities_Passive` page of the 17 groups, Sirius___Orion_Abilities(_Passive), augments.txt, Module_Ability_data/stats.
Overview (wiki_raw2): Universal_Weapon_Bonuses, p_Buffing_Fields, p_Damage_Vulnerability, Damage_Vulnerability.
Other (research_abilities2): Extra_Hit, Helminth.
Not fetched fresh: nothing needed (all pages were cached). Pages not in the cache and not read: Muzzle Flash, Greedy Pull, Reaping Chakram, Pyroclastic Flow, Safeguard, Parasitic Vitality, Insatiable, Abundant Mutation, Molecular Fission, Antimatter Absorb/Mine, Escape Velocity, Brood's Oversurge, Conductor, Partitioned Mallet, Reroot Rampage, Hallowed Eruption/Reckoning, Pacifying Bolts, Chaos Sphere, Singularity, Counter Pulse etc. For these the one-line augment text in `augments.txt` was used (none changes weapon damage, crit, status, rate or enemy damage taken); see the checklist.

## Checklist per Warframe

**Mag**
- Passive (vacuum 8 m): no weapon effect.
- Pull (Helminth: range halved to 7.5-12.5 m): no weapon effect.
- Magnetize: `debuff-mag-magnetize`. Augment Magnetized Discharge: no weapon effect.
- Polarize: `debuff-mag-polarize`. Augments Counter Pulse, Shield Overload, Shield Transference: no weapon effect.
- Crush: `ability-mag-crush` (info). Augment Fracturing Crush: `augment-mag-fracturing-crush`.
- Augments Greedy Pull, Sapping Reach: no weapon effect.

**Mesa**
- Passive: `passive-mesa-passive-sidearm-proficiency-fire-rate`, `...-reload` (+50 health: no weapon effect).
- Ballistic Battery: `ability-mesa-ballistic-battery` (new, info). Augment Ballistic Bullseye: `augment-mesa-ballistic-bullseye`.
- Shooting Gallery (Helminth: same values): `ability-mesa-shooting-gallery`. Augment Muzzle Flash: no weapon effect.
- Shatter Shield (damage reduction only), augment Staggering Shield: no weapon effect.
- Peacemaker (Exalted Regulators, own 50 base damage +100-150%): no entry; Shooting Gallery affects the Regulators.

**Mirage**
- Passive (slide, maneuver speed): no weapon effect.
- Hall of Mirrors (doppelganger damage), augment Hall of Malevolence (+5% per kill on clones only): no weapon effect.
- Sleight of Hand, augment Explosive Legerdemain: no weapon effect.
- Eclipse (both casts, Helminth): `ability-mirage-eclipse`. Augment Total Eclipse: `augment-mirage-total-eclipse`.
- Prism (Eclipse doubles its per-hit bonus: ability damage), augment Prism Guard: no weapon effect.

**Narin**
- Passive Sangodae: `passive-narin-passive-sangodae`.
- Neote (Helminth), Naraemagi: no weapon effect.
- Hakchum: `debuff-narin-hakchum`.
- Nurinarim: `ability-narin-nurinarim-receives-universal-buffs` (info), `debuff-narin-nurinarim-armor` (new).
- No augments.

**Nekros**
- Passive (heal on nearby kill): no weapon effect.
- Soul Punch: `ability-nekros-soul-punch-receives-universal-buffs`. Augments Soul Survivor, Discharge Strike: no weapon effect.
- Terrify (Helminth, same values): `debuff-nekros-terrify`. Augment Creeping Terrify: no weapon effect.
- Desecrate, augment Despoil: no weapon effect.
- Shadows of the Dead: no weapon effect; augment `augment-nekros-shield-of-shadows` (info).

**Nezha**
- Passive (slide): no weapon effect.
- Fire Walker (Helminth), augment Pyroclastic Flow: no weapon effect.
- Blazing Chakram: `debuff-nezha-blazing-chakram`. Augment Reaping Chakram: ability damage only, no weapon effect.
- Warding Halo: `ability-nezha-warding-halo-receives-universal-buffs`. Augments Safeguard, Ward Recovery: no weapon effect.
- Divine Spears: no weapon effect; augment `augment-nezha-divine-retribution` (info, status spread not modelled).

**Nidus**
- Passive (Mutation, Undying), augment Abundant Mutation: no weapon effect.
- Virulence: no weapon effect; augment `augment-nidus-teeming-virulence`.
- Larva (Helminth): no weapon effect; augment `augment-nidus-larva-burst` (info).
- Parasitic Link: `ability-nidus-parasitic-link`. Augment Parasitic Vitality: no weapon effect.
- Ravenous, augment Insatiable: no weapon effect.

**Nokko**
- Passive Vital Decay: no weapon effect.
- Stinkbrain: `ability-nokko-stinkbrain-receives-universal-buffs` (info), `debuff-nokko-stinkbrain` (new).
- Brightbonnet (Helminth): `ability-nokko-brightbonnet`.
- Reroot: no weapon effect (no listed augment on the cached page; augment text Reroot Rampage = ability damage).
- Sporespring: `ability-nokko-sporespring` (info).

**Nova**
- Passive (orb drops): no weapon effect.
- Null Star (Helminth, damage reduction cap 75%): `ability-nova-null-star-receives-universal-buffs`; augment `augment-nova-neutron-star` (info).
- Antimatter Drop, augments Antimatter Absorb, Antimatter Mine: ability damage only, no weapon effect.
- Wormhole, augment Escape Velocity: no weapon effect.
- Molecular Prime: `debuff-nova-molecular-prime`. Augment Molecular Fission: no weapon effect.

**Nyx**
- Passive Thrive in Chaos: `passive-nyx-passive-thrive-in-chaos`.
- Mind Control (Helminth): `debuff-nyx-mind-control` (info). Augment Mind Freak: enemy attack damage only.
- Psychic Bolts: `debuff-nyx-psychic-bolts`. Augment Pacifying Bolts: no weapon effect.
- Chaos (10 Radiation statuses: feeds Thrive in Chaos), augment Chaos Sphere: no weapon effect.
- Absorb: `ability-nyx-absorb`. Augments Assimilate: `augment-nyx-assimilate`; Singularity: no weapon effect.

**Oberon**
- Passive Righteous Negation: no weapon effect.
- Smite (Helminth): `debuff-oberon-smite`. Augment Smite Infusion: `augment-oberon-smite-infusion`.
- Hallowed Ground: `ability-oberon-hallowed-ground` (info). Augment Hallowed Eruption: no weapon effect.
- Renewal (armor buff, heal), augment Phoenix Renewal: no weapon effect.
- Reckoning: `debuff-oberon-reckoning`. Augments Hallowed Reckoning, Defiled Reckoning: no weapon effect.

**Octavia**
- Passive (Inspiration energy, Mandachord): no weapon effect.
- Mallet, Resonator (Helminth), augments Partitioned Mallet, Conductor: no weapon effect.
- Metronome: `ability-octavia-metronome-opera`, `ability-octavia-metronome-forte` (Vivace speed, Nocturne invisibility and the armor aura: no weapon effect).
- Amp: `ability-octavia-amp`.

**Oraxia**
- Passive Predator's Lurk: no weapon effect.
- Mercy's Kiss (Helminth): no weapon effect.
- Webbed Embrace (Helminth): `debuff-oraxia-webbed-embrace`.
- Widow's Brood: `ability-oraxia-widows-brood-receives-universal-buffs` (info). Augment Brood's Oversurge: ability damage only.
- Silken Stride: `ability-oraxia-silken-stride` (new).

**Orion**
- Passive (shared Sirius & Orion): efficiency +45% on switch, unchosen son 0.25x damage: no weapon effect.
- Gravitic Slash: `debuff-orion-gravitic-slash` (new).
- Astral Shell (Helminth): no weapon effect.
- Event Horizon: `ability-orion-event-horizon-receives-universal-buffs` (info).
- Celestial Clash (ability damage): no weapon effect.

**Sirius**
- Coronal Ejection, Light's Sanctuary (damage reduction): no weapon effect.
- Jade Stars (Helminth): `ability-sirius-jade-stars-receives-universal-buffs` (info).
- Celestial Clash: no weapon effect.

**Protea**
- Passive: `passive-protea-passive-every-4th-cast`.
- Grenade Fan, Blaze Artillery, Temporal Anchor: info entries `ability-protea-grenade-fan`, `ability-protea-blaze-artillery`, `ability-protea-temporal-anchor`.
- Dispensary (Helminth), augment Repair Dispensary: no weapon effect.
- Augments Temporal Erosion: `augment-protea-temporal-erosion`; Temporal Artillery: no weapon effect.

**Qorvex**
- Passive Core Exposure: `passive-qorvex-passive-core-exposure` (info).
- Chyrinka Pillar (Helminth), Disometric Guard, Crucible Blast (augment Fused Crucible): no weapon effect.
- Containment Wall: `debuff-qorvex-containment-wall`. Augment Wrecking Wall: `augment-qorvex-wrecking-wall`.

## Changes, with reasons and quotes

### Mirage Eclipse (merged, choices)
- `ability-mirage-eclipse-solar-eclipse` + `...-helminth` -> `ability-mirage-eclipse` with two choices: `mode` (Solar hold / Lunar tap) and `version` (Warframe / Helminth). Solar Warframe `mult` 2 (strength), Solar Helminth `mult` 0.3, Lunar = info (damage reduction 25/40/60/75%, cap 90%, no weapon effect).
- Quote for `mult` bucket: "multiplicative with almost all other flat damage buffs" (Eclipse); UWB lists it under "Damage Multipliers" ("All sources are multiplicative to each other and to base damage bonuses").
- Quote for Helminth value: "Solar Eclipse has a base 30% increased Weapon Damage." (Helminth patch note); Eclipse page "reduced to 2% / 9% / 15% / 30%"; UWB "30% for the subsumed version".
- Light level: the current Eclipse page and the Helminth rework note say the buff is guaranteed ("fixing its unreliability related to light sources and making its buffs guaranteed"), so no light-level selectable. Old entry text did not mention this.
- Conflicts: Module:Ability/stats says Max damage bonus Helminth 150 and damage reduction cap 95 (Helminth 75). The page says reduction cap 90% (75% Helminth) and Helminth bonus 30%. Used the page (stats module is stale on several abilities: also Terrify 20%, Reckoning 30%, Molecular Prime slow 30%).
- The two choices must be matched together in `when` (AND). If the calculator only allows one key per `when`, replace them with one choice of three options ("Solar", "Solar (Helminth)", "Lunar").
- Total Eclipse: same choices; appliesTo adds `companion` ("Companions ... will gain that bonus with the Total Eclipse augment"). "A Mirage under both her own Eclipse and an allied Total Eclipse benefits from only her own": the two entries must not be stacked for the same player. Range 8/10/12/15 m scales with range.

### Octavia
- Metronome: kept as two entries (Opera: ranged, `ms`; Forte: melee, `base`) instead of one choice. Reason: the wiki says sync buffs "can be active simultaneously" and they apply to different weapon classes, so they are not mutually exclusive, and one entry would need per-effect `appliesTo`. Vivace (movement speed) and Nocturne (invisibility) have no weapon effect. There is no "Marching" buff on the wiki (the only Metronome buffs are Vivace, Nocturne, Opera, Forte).
- Quote Opera: "Multishot bonus stacks additively with multishot mods such as Split Chamber." Quote Forte: "Damage bonus stacks additively with base damage mods like Pressure Point." Values unchanged (30% each at rank 3, strength line).
- Amp: choice `sound` (Maximum 200% / Minimum 25% at rank 3), two `base` values with `when`. Quote: "Amp's weapon damage buff stacks additively with base damage mods like Serration." UWB: "25% - 200% based on environmental sound level". Intermediate levels are not selectable (notModelled). Not Helminth-subsumable.

### Nidus Parasitic Link
- `mult` 0.25 + `strengthMult` 0.25, both strength. Quote: "multiplicative to other damage bonus sources such as Serration" and UWB "Also gives a 25% multiplier to Ability Strength". At 200% strength damage +50%. Does not affect additive Condition Overload damage. Only the ally link gives the bonus (enemy link = redirection only). Values unchanged.
- Teeming Virulence: scaling none -> strength. Quote: "Critical chance bonus is affected by Ability Strength", additive with crit mods; primary only (archguns excluded).

### Nova Molecular Prime
- Unchanged value/bucket: `vuln` 1.0, fixed (misc: "+100% (Damage Vulnerability)"), multiplicative. The additive-vulnerability list on the wiki (Atomi-Barrage, Containment Wall, Petrify, Jade, Prey of Dynar, Magus x2, Theorem) does not contain it. Not subsumable. Description clarified: shield/Overguard since update 37; explosions count as weapon hits.

### Mesa
- Shooting Gallery: unchanged (25% `base`, "Weapon damage bonus stacks additively with other damage mods"). Helminth: no different value on the page.
- Ballistic Bullseye: scaling none -> strength ("Scales with Ability Strength"); `ccAbs` 0.5 confirmed ("applied after mods, the same way as Arcane Avenger"). Applies to all projectiles fired and to melee (with exceptions).
- Ballistic Battery added as info: stored damage is added after base mods ("not affected by base damage mods"); no matching stat.

### Oberon
- Smite Infusion: `elementAdd:Radiation` 1.0 (was scaling none). Quote: "Does not merge with Heat or Electricity"; "Damage bonus is affected by Ability Strength"; duration 40 s scales. appliesTo reduced to primary/secondary/melee ("Does not increase the damage of ... Exalted Weapons"; Helminth page: not added to Exalted or pseudo-exalted weapons). Archguns/companions are not mentioned.
- Smite: armor strip fixed 100% (no scaling); Helminth only changes percentage damage caps. Reckoning: 60% at rank 3 (page 10/20/30/60%), cap 1 (167%); stats module says 30%, page used.

### Oraxia Silken Stride (new)
- `extraHit:Toxin` 0.4 ground / 0.8 wall latched (choice `stance`), `forcedProc:Toxin` 1, primary and secondary. Quote: "inflict an Extra Hit of ... Toxin damage ... with 100% status chance"; Extra_Hit table: "Toxin (guaranteed)", primary/secondary yes, Incarnon no, melee N/A. The buff overrides Resupply's element.
- Webbed Embrace: scaling none -> strength (strength line lists "35% / 40% / 45% / 50% Damage Vulnerability"). Old description said "module lists no strength scaling"; the page infobox is used. Bucket `vuln` multiplicative.
- Helminth: Silken Stride's infobox says subsumable, but the Helminth page lists Oraxia's subsumable ability as Webbed Embrace (Webbed Embrace Helminth: only range 6.67 m). Not modelled as a Helminth version.

### Narin
- Hakchum: scaling none -> strength ("Ability Strength +120% / +130% / +140% / +150% Cold Damage Vulnerability"). Boosts only uncombined Cold (not Blast, Magnetic, Viral) and also the Sangodae Extra Hit. Multiplicative bucket.
- Sangodae unchanged (`extraHit:Cold` 0.5, `forcedProc:Cold` 1). Quote: "Extra Hit deals 50% of the triggering hit's damage".
- Nurinarim armor reduction added: 5% per Cold status per slash at rank 3 (max 10 statuses), strength, cap 1. Value is per stack; the calculator must multiply by the status count (flagged in notModelled).

### Armor and defense strips
- Caps added (`cap` 1): Terrify (full at 167%), Psychic Bolts (full at 125%), Reckoning (167%), Fracturing Crush (134%), Wrecking Wall (200%), Gravitic Slash (200%, new entry), Temporal Erosion, Nurinarim.
- Wrecking Wall and Containment Wall: scaling none -> strength (Wrecking Wall page: "Ability Strength Armor and Shield Reduction"; Containment Wall: "+25% Damage Vulnerability" is on the strength line; bucket `vulnAdd` unchanged).
- Magnetize, Nezha's Chakram: `vuln` multiplicative, strength. The wiki does not state how a "2x" multiplier scales with strength; modelled as +100% x strength.
- Polarize: flat 400 (strength), shields must be drained first (condition added).
- Temporal Erosion: target self -> enemy.

### Other
- Nyx Absorb: scaling strength -> none, value 4 is the fixed 400% cap. Quote: "converted into an additive weapon damage bonus ... capped at 400%". Formula sqrt(0.025% x strength x absorbed) is non-linear, so strength scaling cannot be linear.
- Nyx Assimilate: `cd` 1 -> `cdMult` 2 ("critical damage doubled", Buffing Fields "+100% Critical Damage (multiplicative)"); target self -> ally ("Does not buff projectiles of the original caster").
- Nokko Brightbonnet: choice `invigorated`; buff 30% (cap 150%) normal, 60% (cap 300%) when invigorated ("original Ability Strength buff is doubled"). Stinkbrain Finisher vulnerability added with new stat `vuln:Finisher` (like Lull).
- Orion Gravitic Slash armor strip added (was missing).
- Descriptions copied from Hydroid on Mag Crush and the three Protea info entries were corrected; "Named in the Status Effect galleries" placeholder texts were replaced on Nidus Larva Burst, Nekros Shield of Shadows, Nezha Divine Retribution, Nova Neutron Star.

## Things I could not find or could not model

- How a damage-vulnerability multiplier like Magnetize "2x" scales with strength (wiki gives only the strength line).
- Brightbonnet, Terrify, Smite Infusion, Shooting Gallery: Helminth values are not given separately on the wiki (only Smite caps, Pull range, Null Star cap 75%, Eclipse). Used the Warframe values.
- Ballistic Battery stored damage has no stat; Absorb and Amp variable inputs (absorbed damage, sound level) are not modelled.
- Silken Stride: wiki does not state a duration cap on the Extra Hit; snapshot on cast.
- Pages for many augments were not in the cache; only the one-line description was used. None of them changes weapon damage.
- Module:Ability/stats is stale for several abilities in my set (Eclipse, Terrify, Reckoning, Molecular Prime, Null Star, Absorb); infobox pages were used instead.
