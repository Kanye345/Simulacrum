# Abilities v3, batch 1 (Ash, Atlas, Banshee, Baruuk, Caliban, Chroma, Citrine)

Output: `research/abilities-v3-1.json` (39 entries), `abilities-v3-1-conflicts.json` (4 entries: 2 resolved, 2 unresolved).
Sources: snapshot pages (frame, `<Frame>_Abilities`, `<Frame>_Patch_History`, every ability and augment page of the 7 frames, Universal_Weapon_Bonuses, Damage_Vulnerability, Status_Effect, Helminth), `Module_Ability_data(.stats)`, `Module_Mods_data`. All 28 abilities, 7 passives and 16 augments are covered; every v2 id (32) appears as an `id` or in `replaces`. Nothing removed.
Module stat lines do not exist for Caliban's and Citrine's abilities (newer than the module), so those values come from the pages and patch histories only.

## Ash
- 1 Shuriken: `ability-ash-shuriken-receives-universal-buffs` (info, subsumable). Seeking Shuriken (weapon effect, armorStrip 0.7, cap 1, strength): host `debuff-ash-shuriken` (new; replaces `augment-ash-seeking-shuriken`).
- 2 Smoke Screen: `ability-ash-smoke-screen` (new). Smoke Shadow (weapon yes: cc 1.5 per Ash player, stacks 4, not strength scaled): same entry (replaces `augment-ash-smoke-shadow`).
- 3 Teleport: `ability-ash-teleport` (finisherDamage 2, strength, melee). Teleport Rush: no weapon effect, same entry.
- 4 Blade Storm: `ability-ash-blade-storm` (info). Rising Storm (weapon yes: comboDuration +10 s, melee): same entry (replaces `augment-ash-rising-storm`).
- Passive: `passive-ash-passive-bleed` (statusDamage:Slash 0.25, statusDuration 0.5).
- Changes: Smoke Screen gets its own entry and Smoke Shadow becomes a toggle ("Added +150% Critical Hit Chance buff while the player is in stealth", Update 31.2). Names lose "(receives universal buffs)".
- Not modelled: Shuriken 750 Slash (module says 500: Update 38.5 "Base damage increased from 500 to 750", module stale); Blade Storm 1500 Finisher (module 2000: Update 38.5 "reduced from 2000 to 1500"); Smoke Screen 12 s (module 8 s, Update 38.5 "from 8s to 12s"). Rising Storm page table says 1-4 combo per attack, Update 38.5 says 3 per attack (Ability Combo Counter only, not modelled). Passive +50% duration is Slash only but `statusDuration` is not type specific (kept as v2).

## Atlas
- 1 Landslide: `ability-atlas-landslide` (info). Path of Statues: no weapon effect.
- 2 Tectonics: `ability-atlas-tectonics` (new, info). Tectonic Fracture: no weapon effect.
- 3 Petrify: `debuff-atlas-petrify` (vulnAdd 0.5, additive group per Damage_Vulnerability). Ore Gaze: no weapon effect. Update 36: "Petrified enemies have their Damage type modifiers increased by +50%".
- 4 Rumblers: `ability-atlas-rumblers` (new, info). Rumbled (old `augment-atlas-rumbled`, info) and Titanic Rumbler: no weapon effect.
- Passive: `passive-atlas-passive` (new, info; the module text is only the Knockdown immunity, Rubble is not modelled).
- Not found: whether enemies petrified by Path of Statues also get the +50% vulnerability (the wiki does not say), so not modelled. Module Petrify FOV 60 vs page 120, Tectonics health 3750 vs page 1500: not modelled.

## Banshee
- 1 Sonic Boom: `debuff-banshee-sonic-boom` (armorStrip 0.7, cap 1). Sonic Siphon: no weapon effect. Conflict resolved (Update 44).
- 2 Sonar: `debuff-banshee-sonar` (vuln 4). Resonance: no weapon effect. Strength scaling of the multiplier is unresolved (conflicts file).
- 3 Silence: `ability-banshee-silence` (new, info) plus `debuff-banshee-silence` (new) hosting Savage Silence (weapon yes: vuln:Finisher 3, strength, melee; replaces `augment-banshee-savage-silence`).
- 4 Sound Quake: `ability-banshee-sound-quake` (new, info). Gaseous Quake (old `augment-banshee-gaseous-quake`): no weapon effect.
- Passive: `passive-banshee-passive-puncture-on-cast`: `forcedProc:Puncture` 5 changed to `enemyMinStacks:Puncture` 5. Reason: 5 is a stack count, not a chance; the engine handles it with enemyMinStacks (same fix as Rhino Piercing Roar). Page: "inflicting 5 Puncture Status Effects to all enemies within 20 m".
- Update 44 note: Sonar spots now count as Weak Points (not modelled separately).

## Baruuk
- 1 Elude: `ability-baruuk-elude` (new, info). Elusive Retribution (weapon yes: attackSpeed 0.05 and cd 0.05 per stack, strength scaled, 6 stacks, melee; replaces `augment-baruuk-elusive-retribution`). Change: `fr` -> `attackSpeed` (wiki says Melee Attack Speed; melee adds both), stacks moved from the entry onto the effects.
- 2 Lull: `debuff-baruuk-lull` (vuln:Finisher 1, no strength). Endless Lullaby: no weapon effect.
- 3 Desolate Hands: `ability-baruuk-desolate-hands-receives-universal-buffs` (info). No augments.
- 4 Serene Storm: `ability-baruuk-serene-storm` (new, info). Reactive Storm (weapon yes: sc 2.5, strength, exalted only; replaces `augment-baruuk-reactive-storm`).
- Passive: `passive-baruuk-passive` (new, info, Restraint).
- Not modelled: Reactive Storm damage type change of Desert Wind (ability weapon, so no `convert`).

## Caliban
- 1 Razor Gyre: `ability-caliban-razor-gyre` (new, info) hosting Razor Mortar (no weapon effect; replaces `augment-caliban-razor-mortar`) and `debuff-caliban-razor-gyre-tau` (statusVuln 0.1 per stack, 10 stacks; Status_Effect: "+10% per stack, up to a maximum of +100%").
- 2 Sentient Wrath: `debuff-caliban-sentient-wrath` (vuln 0.35, strength). Helminth version: frontal cone, no Tau, values not listed as changed.
- 3 Lethal Progeny: `ability-caliban-lethal-progeny` (new, info).
- 4 Fusion Strike: `debuff-caliban-fusion-strike` (armorStrip 0.5, cap 1).
- Passive: `passive-caliban-passive` (new, info).
- Page disagreement, not modelled: Razor Gyre says Tau damage to Wrath-raised enemies is 700-1,000 per second, Sentient Wrath says 400-1,000.

## Chroma
- 1 Spectral Scream: `ability-chroma-spectral-scream-receives-universal-buffs` (info). Afterburn (old `augment-chroma-afterburn`): no weapon effect.
- 2 Elemental Ward: `ability-chroma-elemental-ward` (Toxin: base 0.35 on strength, reload 0.35 on duration, choice Heat/Electricity/Toxin/Cold). Everlasting Ward: no weapon effect. Choice label corrected to the emission colour. Holster damage scaling is unresolved (conflicts file).
- 3 Vex Armor: `ability-chroma-vex-armor-fury` (base 2.75, strength, variable). Guardian Armor and Vexing Retaliation (old `augment-chroma-vexing-retaliation`): no weapon effect. Update 39 reworked Guardian Armor (75% damage reduction for squadmates).
- 4 Effigy: `ability-chroma-effigy-receives-universal-buffs` (info). Guided Effigy: no weapon effect.
- Passive: `passive-chroma-passive` (new, info).
- Not modelled: Heat Health bonus module 200% vs page 55% (Update 34.0.2: "Was: 50% / 75% / 100% / 200% Now: 15% / 20% / 30% / 55%", module stale); not a weapon stat.

## Citrine
- 1 Fractured Blast: `ability-citrine-fractured-blast` (new, info). 2 Preserving Shell: `ability-citrine-preserving-shell` (new, info).
- 3 Prismatic Gem: `ability-citrine-prismatic-gem-status-chance` (sc 1, strength) and `ability-citrine-prismatic-gem-status-duration` (statusDuration 1, duration), kept as two entries so their ids survive. Prismatic Companion: no weapon effect (listed in the status chance entry).
- 4 Crystallize: `ability-citrine-crystallize` (ccSet 3, cdMult 2 for hitscan). Recrystalize: no weapon effect.
- Passive: `passive-citrine-passive` (new, info).

## Other notes
- Smoke Shadow's stack count defaults to 4 in the engine (stack default = max); a solo Ash would set it to 1.
- Passive names for the info entries are taken from the wiki where it names them (Immovable, Dragon's Flight, Geoluminesence, Restraint); Caliban's is descriptive.
- Helminth: no new version choices added. Helminth page lists no value changes for Shuriken, Petrify, Silence, Lull, Elemental Ward (element follows the Warframe's primary emission colour) or Fractured Blast; Sentient Wrath is the exception above.
- Could not find: nothing beyond the items marked not modelled or unresolved above.
