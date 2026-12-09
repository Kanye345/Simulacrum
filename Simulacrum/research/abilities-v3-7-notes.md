# Abilities v3, batch 7: Nyx, Oberon, Octavia, Oraxia, Protea, Qorvex, Revenant

38 entries, 28 abilities, 7 passives, 21 augments (5 with a weapon effect, 16 info only). Conflicts file: 2 entries, both unresolved.
Sources: wiki ability and augment pages, `<Frame>_Patch_History`, `Module_Ability_data(_stats)`, `Module_Mods_data`, `Universal_Weapon_Bonuses`, `Damage_Vulnerability`.
Game data (`Module_Ability_data_stats`) has no lines at all for Oraxia and Qorvex abilities, so those could only be checked against the wiki pages and patch history.

## Nyx
- Passive Thrive in Chaos: `passive-nyx-passive-thrive-in-chaos` (cc 0.4 per confused enemy, max 5). Unchanged.
- 1 Mind Control (subsumable): `debuff-nyx-mind-control`, info. Augment Mind Freak: no weapon effect (enemy attack damage +1000%, +25% enemy speed).
- 2 Psychic Bolts: `debuff-nyx-psychic-bolts` (armorStrip 0.8, cap 1; page 80% = game data 80%). Augment Pacifying Bolts: no weapon effect (stun, Radiation status).
- 3 Chaos: NEW `ability-nyx-chaos`, info. Augment Chaos Sphere: no weapon effect.
- 4 Absorb: `ability-nyx-absorb` (base 4 cap, variable). Augment Assimilate: weapon effect, now an aug effect cdMult 2 on ally shots (replaces `augment-nyx-assimilate`). Augment Singularity: no weapon effect.
- Conflict (unresolved): Absorb conversion 0.025% (page) vs 0.03% (game data, which also still shows the old channel cost). No patch note gives the rate; page used.

## Oberon
- Passive Righteous Negation: NEW `passive-oberon-passive`, info.
- 1 Smite (subsumable): `debuff-oberon-smite` (armorStrip 1; update 40: "completely stripped of Overguard and Armor"). NEW `ability-oberon-smite` hosts Smite Infusion (weapon effect: elementAdd:Radiation 1, strength, melee/primary/secondary; replaces `augment-oberon-smite-infusion`).
- 2 Hallowed Ground: `ability-oberon-hallowed-ground`, info. Augment Hallowed Eruption: no weapon effect. Module shows 15% status chance; Update 40 made it guaranteed, so the page (100%) is right (not a modelled number, no conflict entry).
- 3 Renewal: NEW `ability-oberon-renewal`, info. Augment Phoenix Renewal: no weapon effect.
- 4 Reckoning: `debuff-oberon-reckoning` (armorStrip 0.6, cap 1). Augments Hallowed Reckoning, Defiled Reckoning: no weapon effect.
- Conflict (unresolved): Reckoning armor strip. Page 60%, game data 30% (stale: Update 32 "from 30% to 50%"), Update 40 text says 50%. Page value kept.

## Octavia
- Passive Replenish: NEW `passive-octavia-passive`, info.
- 1 Mallet: NEW `ability-octavia-mallet`, info. Augment Partitioned Mallet: no weapon effect.
- 2 Resonator (subsumable): NEW `ability-octavia-resonator`, info. Augment Conductor: no weapon effect.
- 3 Metronome: `ability-octavia-metronome-opera` (ms 0.3, ranged) and `ability-octavia-metronome-forte` (base 0.3, melee). Page and game data agree at max rank. Vivace is movement speed only (not modelled).
- 4 Amp: `ability-octavia-amp` (base 2 max / 0.25 min).

## Oraxia
- Passive Predator's Lurk: NEW `passive-oraxia-passive`, info.
- 1 Mercy's Kiss: NEW `ability-oraxia-mercys-kiss`, info.
- 2 Webbed Embrace (subsumable): `debuff-oraxia-webbed-embrace` (vuln 0.5, strength; Update 39.0.5 fixed it not scaling with strength).
- 3 Widow's Brood: `ability-oraxia-widows-brood-receives-universal-buffs`, info. Augment Brood's Oversurge: no weapon effect.
- 4 Silken Stride: `ability-oraxia-silken-stride` (extraHit:Toxin 0.4 / 0.8 wall latched, forcedProc:Toxin). Update 39.0.1: "from 25% to 40%", matches the page. Wiki page says hotkey 1 and subsumable; game data says key 4, not subsumable (used).
- The wiki pages mark Mercy's Kiss, Widow's Brood and Silken Stride subsumable; game data says false for all three; game data used (Helminth page names only Webbed Embrace).

## Protea
- Passive every 4th cast: `passive-protea-passive-every-4th-cast` (strength 1).
- 1 Grenade Fan: `ability-protea-grenade-fan`, info (no augment in game data).
- 2 Blaze Artillery: `ability-protea-blaze-artillery`, info. Augment Temporal Artillery: no weapon effect.
- 3 Dispensary (subsumable): NEW `ability-protea-dispensary`, info. Augment Repair Dispensary: no weapon effect.
- 4 Temporal Anchor: `ability-protea-temporal-anchor`, info; NEW `debuff-protea-temporal-anchor` hosts Temporal Erosion (armorStrip 0.1 per strike, strength, cap 1; replaces `augment-protea-temporal-erosion`). The number of strikes is not modelled.

## Qorvex
- Passive Core Exposure: `passive-qorvex-passive-core-exposure` CHANGED info -> punchThrough 3 (metres; Universal Weapon Bonuses: "Qorvex's Passive - 3m").
- 1 Chyrinka Pillar (subsumable): NEW `ability-qorvex-chyrinka-pillar`, info.
- 2 Containment Wall: `debuff-qorvex-containment-wall` (vulnAdd 0.25, strength, additive group). Augment Wrecking Wall: weapon effect, aug effect armorStrip 0.5, strength, cap 1 (replaces `augment-qorvex-wrecking-wall`). Shield strip not modelled.
- 3 Disometric Guard: NEW `ability-qorvex-disometric-guard`, info.
- 4 Crucible Blast: NEW `ability-qorvex-crucible-blast`, info. Augment Fused Crucible: no weapon effect.

## Revenant
- Passive Shield Shockwave: NEW `passive-revenant-passive`, info.
- 1 Enthrall: `ability-revenant-enthrall-receives-universal-buffs`. Augment Thrall Pact: weapon effect, aug effect base 0.25 per Thrall, strength, maxStacks 7 on the effect, primary only (replaces `augment-revenant-thrall-pact`).
- 2 Mesmer Skin: NEW `ability-revenant-mesmer-skin`, info. Augment Mesmer Shield: no weapon effect.
- 3 Reave (subsumable): NEW `ability-revenant-reave`, info. Augment Blinding Reave: no weapon effect.
- 4 Danse Macabre: NEW `ability-revenant-danse-macabre`, info.

## Removed
Nothing. Every v2 id is an id or in a `replaces`.

## Not found / open
- Absorb conversion rate and Reckoning max-rank armor strip (see conflicts).
- Temporal Erosion strike count; Wrecking Wall shield strip (no stat for a percentage of current shields).
- No game-data stat lines for Oraxia and Qorvex.
