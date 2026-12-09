# Ability audit notes, letter A

Output: `research/abilities-v2-A.json` (69 entries; 62 current ids all covered). Wiki: wiki.warframe.com only (cached pages plus fresh fetches of Helminth, Extra_Hit, Excalibur/Umbra, Ash passive, Tau damage and 36 augment pages).

Pages read: all `<Frame>_Abilities`, `<Frame>_Abilities_Passive` and every ability page of the 17 frames, augment pages (Smoke Shadow, Seeking Shuriken, Rising Storm, Savage Silence, Gaseous Quake, Elusive Retribution, Reactive Storm, Chromatic Blade, Furious Javelin, Radiant Finish, Warrior's Rest, Razor Mortar, Biting Frost, Freeze Force, Fireball Frenzy, Peaceful Provocation, Spectral Spirit, Surging Dash, Fatal Teleport, Path of Statues, Rubble Heap, Rumbled, Titanic Rumbler, Everlasting Ward, Guardian Armor, Vexing Retaliation, Guided Effigy, Afterburn, Duality, others fetched but with no weapon effect), Helminth, Extra_Hit, Damage_Vulnerability, Universal_Weapon_Bonuses, p_Status_Effect, Damage/Tau_Damage, `Module_Ability_stats.json` (strength/duration modifiers).

## Checklist per Warframe

Format: item: entry id(s) / "no weapon effect".

### Ash
- Passive Bleed: `passive-ash-passive-bleed` (Slash status damage +25%, duration +50% Slash only)
- Shuriken: `ability-ash-shuriken-receives-universal-buffs` (info). Helminth Shuriken: no value change listed.
- Seeking Shuriken: `augment-ash-seeking-shuriken`
- Smoke Screen: no weapon effect. Smoke Shadow: `augment-ash-smoke-shadow`. Tear Gas: no weapon effect.
- Teleport: `ability-ash-teleport` (new, finisher damage). Teleport Rush: no weapon effect. Fatal Teleport: archived (succeeded by Teleport Rush), folded into Teleport.
- Blade Storm: `ability-ash-blade-storm` (info). Rising Storm: `augment-ash-rising-storm` (comboDuration 10).

### Atlas
- Passive (Immovable, Rubble): no weapon effect. Rubble Heap (passive augment): Landslide damage only, no weapon effect.
- Landslide: `ability-atlas-landslide` (info). Path of Statues: no weapon effect.
- Tectonics / Tectonic Fracture: no weapon effect.
- Petrify: `debuff-atlas-petrify` (Helminth: same values, no Rubble). Ore Gaze: no weapon effect.
- Rumblers: no weapon effect. Rumbled: `augment-atlas-rumbled` (info). Titanic Rumbler: no weapon effect.

### Banshee
- Passive: `passive-banshee-passive-puncture-on-cast`
- Sonic Boom: `debuff-banshee-sonic-boom`. Sonic Siphon: no weapon effect.
- Sonar: `debuff-banshee-sonar`. Resonance: no weapon effect.
- Silence (Helminth capable): Savage Silence `augment-banshee-savage-silence`.
- Sound Quake: no weapon effect. Gaseous Quake: `augment-banshee-gaseous-quake` (info). Resonating Quake: no weapon effect.

### Baruuk
- Passive (Restraint): no weapon effect.
- Elude: no weapon effect. Elusive Retribution: `augment-baruuk-elusive-retribution`.
- Lull (Helminth capable): `debuff-baruuk-lull`. Endless Lullaby: no weapon effect.
- Desolate Hands: `ability-baruuk-desolate-hands-receives-universal-buffs` (info).
- Serene Storm: no weapon effect itself (Desert Wind stats only). Reactive Storm: `augment-baruuk-reactive-storm`.

### Brysko
- Brysko pages are placeholders (Upcoming, "[PH]" names, blank numbers). Passive Laika: no weapon effect. Deadman's Hand, Takedown, Blood Gambit (multishot on abilities, no number), Corecracker: values not on the wiki; no entries (noted in notModelled-equivalent here). Nothing existed before.

### Caliban
- Passive Adaptive Armor: no weapon effect.
- Razor Gyre: `debuff-caliban-razor-gyre-tau` (new, Tau status chance vulnerability). Razor Mortar: `augment-caliban-razor-mortar` (info, Ortholysts only).
- Sentient Wrath (Helminth capable): `debuff-caliban-sentient-wrath`.
- Lethal Progeny: no weapon effect (summons).
- Fusion Strike: `debuff-caliban-fusion-strike`.

### Chroma
- Passive wings: no weapon effect.
- Spectral Scream: `ability-chroma-spectral-scream-receives-universal-buffs` (info). Afterburn: `augment-chroma-afterburn` (info).
- Elemental Ward (Helminth capable): `ability-chroma-elemental-ward` (merged). Everlasting Ward: no weapon effect.
- Vex Armor: `ability-chroma-vex-armor-fury`. Guardian Armor: no weapon effect. Vexing Retaliation: `augment-chroma-vexing-retaliation` (info).
- Effigy: `ability-chroma-effigy-receives-universal-buffs` (info). Guided Effigy: no weapon effect.

### Citrine
- Passive Geoluminesence: no weapon effect.
- Fractured Blast (Helminth capable), Preserving Shell: no weapon effect.
- Prismatic Gem: `ability-citrine-prismatic-gem-status-chance`, `ability-citrine-prismatic-gem-status-duration`. Prismatic Companion: no weapon effect.
- Crystallize: `ability-citrine-crystallize` (new). Recrystalize: no weapon effect.

### Cyte-09
- Passive Practiced Aim: `passive-cyte-09-passive-practiced-aim`
- Seek: `ability-cyte-09-seek`
- Resupply: `ability-cyte-09-resupply` (merged)
- Evade (Helminth capable): no weapon effect.
- Neutralize: `ability-cyte-09-neutralize` (new)

### Dagath
- Passive Abundant Abyss: no weapon effect.
- Wyrd Scythes (Helminth capable): no weapon effect (Viral ability damage, slow).
- Doom: `ability-dagath-doom-phantom-wrath`
- Grave Spirit: `ability-dagath-grave-spirit` (merged). Spectral Spirit: `augment-dagath-spectral-spirit` (info).
- Rakhali's Cavalry: `debuff-dagath-rakhalis-cavalry`

### Dante
- Passive Chronicler's Mark: `passive-dante-chroniclers-mark` (new)
- Noctua: no entry (exalted weapon definition). Noctua Swarm: no weapon effect.
- Light Verse: no weapon effect. Dark Verse (Helminth capable): no weapon effect (ability Slash).
- Final Verse: Pageflight `debuff-dante-final-verse-pageflight`; Triumph, Tragedy, Wordwarden: no weapon effect.

### Ember
- Passive: `passive-ember-passive-heat-strength`
- Fireball: `ability-ember-fireball-receives-universal-buffs` (info). Fireball Frenzy: `augment-ember-fireball-frenzy`.
- Immolation: `ability-ember-immolation` (info). Immolated Radiance: no weapon effect.
- Fire Blast (Helminth capable): `debuff-ember-fire-blast` (Helminth folded in as a choice). Healing Flame: no weapon effect. Purifying Flames: `augment-ember-purifying-flames` (info).
- Inferno: no weapon effect. Exothermic: no weapon effect.

### Equinox
- Passive orb conversion: no weapon effect.
- Metamorphosis: `ability-equinox-metamorphosis-day-form` (Night-Form: armor and shield only). Duality: `augment-equinox-duality` (info). Push & Pull: no weapon effect.
- Rest & Rage (Helminth capable): Rage `debuff-equinox-rest-and-rage-rage`; Rest: no weapon effect. Calm & Frenzy: no weapon effect.
- Pacify & Provoke: Provoke `ability-equinox-pacify-and-provoke-provoke`; Pacify: no weapon effect. Peaceful Provocation: `augment-equinox-peaceful-provocation`.
- Mend & Maim: no weapon effect. Energy Transfer: no weapon effect.

### Excalibur
- Passive Swordsmanship: `passive-excalibur-passive-swordsmanship`
- Slash Dash: `ability-excalibur-slash-dash` (info). Purging Slash: `augment-excalibur-purging-slash` (info). Surging Dash: `augment-excalibur-surging-dash` (info).
- Radial Blind (Helminth capable): no direct effect. Radiant Finish: `augment-excalibur-radiant-finish`. Signal Flare: no weapon effect.
- Radial Javelin: `ability-excalibur-radial-javelin` (info). Furious Javelin: `augment-excalibur-furious-javelin`.
- Exalted Blade: no entry (weapon). Chromatic Blade: `augment-excalibur-chromatic-blade`.

### Excalibur Umbra
- Passive Swordsmanship: `passive-excalibur-umbra-passive-swordsmanship`. Warrior's Rest: `augment-excalibur-umbra-warriors-rest` (new).
- Radial Howl: no direct effect. Radiant Finish: `augment-excalibur-umbra-radiant-finish` (new).
- Slash Dash, Radial Javelin, Exalted Blade: no separate entries (same as Excalibur; select Excalibur's info entries if wanted).

### Follie
- Passive Inkblot: no weapon effect (slow, orbs).
- Forced Perspective, Shadowgraph, Self Portrait (Helminth capable): no weapon effect.
- Plein Air: `debuff-follie-plein-air`

### Frost
- Passive: no weapon effect.
- Freeze: no weapon effect. Freeze Force: `augment-frost-freeze-force`.
- Ice Wave (Helminth capable): `ability-frost-ice-wave` (info). Ice Wave Impedance: no weapon effect.
- Snow Globe, Chilling Globe, Cold Front: no weapon effect.
- Avalanche: `debuff-frost-avalanche`. Icy Avalanche: no weapon effect. Biting Frost: `augment-frost-biting-frost`.

## Removed
None. Merged ids: the four `ability-chroma-elemental-ward-*` -> `ability-chroma-elemental-ward`; `ability-cyte-09-resupply-elemental-extra-hit` + `ability-cyte-09-resupply-sniper` -> `ability-cyte-09-resupply`; `ability-dagath-grave-spirit-critical-damage` + `ability-dagath-grave-spirit-vs-doomed-enemies` -> `ability-dagath-grave-spirit`. `ability-dagath-doom-phantom-wrath` keeps its id.

## Changes with reasons and quotes (value-affecting)

- Cyte-09 Resupply: one entry; `choices` element (Heat, Cold, Electricity, Toxin, Blast, Radiation, Gas, Magnetic, Viral, Corrosive, from "Hold the ability ... select the elemental damage type") and weapon (sniper doubling). Effects `extraHit:{element}` 0.25 or 0.5 plus `forcedProc:{element}` 1. Quote (conversion): "triggering an Extra Hit of ... that applies a forced status effect". Applies to primary and secondary ("primary weapon, secondary weapon, or Neutralize's"); Extra Hit page: not archguns, no Incarnon forms. "Randomized" is not an option.
- Chroma Elemental Ward: one entry, element choice Heat/Electricity/Toxin/Cold (the only four on the page). Only Toxin affects weapons: `base` 0.35 (holster, 3 s, strength line, "additive with Vex Armor's Fury and mods like Serration") and `reload` 0.35 (duration line, so effect scaling `duration`, previously strength). Element source: "determined by Chroma's primary emissive color or the selected element of Spectral Scream" (so it is the emission colour, not the energy colour; the user picks it).
- Chroma Vex Armor: 2.75 `base` at max rank confirmed ("Fury ... up to 200% / 225% / 250% / 275%"), scaling strength ("Fury ... conversion percentages are linearly affected"), cap also scales. Unchanged. Spectral Scream and Effigy have no weapon effect (info entries kept).
- Equinox Metamorphosis: appliesTo all -> primary, secondary ("Does not work on melee weapons"). Day-Form only has a weapon effect; Night-Form is armor and shield. Decay: "bonuses decay linearly every second until they equal zero". Value 0.25 `base` additive confirmed.
- Savage Silence, Radiant Finish, Lull: `finisherDamage` -> `vuln` on the enemy, scaling strength for the two augments and none for Lull (misc line). Quotes: "Damage vulnerability is multiplicative to Finishing Touch" (Savage Silence); "Final multiplier is calculated as (1 + ...Vulnerability)" (Radiant Finish, 4x at 100%); Damage Vulnerability page: "Lull only applies to Finisher damage" and lists Lull in the multiplicative group. Teleport's own bonus is a separate additive `finisherDamage` ("stacks additively with Finishing Touch and Covert Lethality").
- Excalibur Chromatic Blade: choice Cold/Electricity/Heat/Toxin (page mapping from primary emission colour; page says the energy colour has no effect). `convert:{element}` 1 ("elemental damage replaces the innate physical elements") and `sc` 3 scaling strength ("affected by Ability Strength"). Brief limits `convert` to non-exalted weapons; see Conflicts.
- Furious Javelin: `base` -> `mult` ("stacks multiplicatively with other sources of Melee Damage"), and the value scales with strength, per enemy hit. Entry scaling stays `stacks` and the effect carries `scaling: strength`; the calculator must apply both.
- Elusive Retribution: attack speed and crit damage are "affected by Ability Strength" (effect scaling added). 6 stacks of 5% at max rank.
- Reactive Storm: `sc` 2.5 scaling strength ("additive ... affected by Ability Strength"). Damage type change to enemy weakness is not modelled.
- Freeze Force, Fireball Frenzy: scaling none -> strength ("Damage bonus is affected by Ability Strength"); appliesTo now primary, secondary, melee ("Does not affect Exalted Weapons or Warframe abilities"). Added in parallel: "does not combine with other elements" (`elementAdd`, as before).
- Dagath: Grave Spirit merged with a Doomed/Not Doomed choice (0.5 / 1.0 `cd`, "stacks additively with critical damage mods such as Vital Sense"). Phantom Wrath: removed `forcedProc:Viral` (the wiki gives Viral only to Doom's own ability damage); now `extraHit:True` 0.35 (0.7 with Grave Spirit: "double the damage stored by Phantom Wrath"), cap 1 ("capped at 100%, achievable with 286% Ability Strength"). Rakhali's Cavalry: cap 1.
- Armor strip caps (strength scales, cap 1): Seeking Shuriken (143%), Sonic Boom (about 143%), Fusion Strike (200%), Plein Air (200%), Avalanche (167%), Fire Blast (100%; Helminth cap 0.75 via version choice), Rakhali's Cavalry (286%).
- Smoke Shadow: stacks per Ash player, "up to 600% bonus critical chance from 4 players"; not strength scaled.
- Equinox Provoke and Peaceful Provocation: caps 0.5 and 0.3.
- Pageflight: status damage increase is multiplicative: proposed new stat `statusDamageMult` (value 0.5 = x1.5). Status chance `statusVuln` unchanged.
- Added: Ash Teleport finisher bonus; Citrine Crystallize (set crit chance 300%, hitscan x2 crit damage); Caliban Tau status (+10% status chance per stack, 10 stacks, 8 s); Cyte-09 Neutralizer (+25% `base`); Dante Chronicler's Mark (+50% status chance, multiplicative); Umbra Warrior's Rest (+15% strength) and Radiant Finish; info entries for Gaseous Quake, Razor Mortar, Spectral Spirit, Duality, Surging Dash.
- Excalibur Swordsmanship: added rapiers and Exalted Blade (Excalibur passive page list), appliesTo melee + exalted.

## Conflicts between sources

- Elemental Ward Toxin: infobox puts "Holster damage" on the strength line; Lua stats list "Holster Rate Bonus" and "Reload Speed Bonus" as AVATAR_ABILITY_DURATION. Used infobox for damage (strength), duration for reload.
- Avalanche armor reduction: Lua 40%, page strength line 60% (consistent with "fully removed at 167%"). Used 60%.
- Umbra passive weapon list: Warframes data says "swords"; Excalibur page lists more for Excalibur. Umbra's own page has no list.
- Radiant Finish for Radial Howl: Module:Ability/data lists it; the mod page text only names Radial Blind.
- Freeze Force / Fireball Frenzy vs abilities: Landslide page says Landslide benefits from them; the mod pages say they do not affect exalted weapons or abilities. Used the mod pages.
- Dagath Grave Spirit vs Doomed: wording reads as total 70-100%; treated as replacing the base 35-50%.

## Could not find or not modelled

- Brysko ability numbers (placeholders). Sonar: whether strength scales the whole 5x or only the +4. Neutralizer multiplier: how strength scales the 0.25. Crystallize sets (not adds) crit chance to 300%. Doom Phantom Wrath mapping to `extraHit:True` is a judgement (the wiki does not use the term). Spectral Spirit Doom chance table. Helminth versions: no stat differences listed for Shuriken, Petrify, Silence, Lull, Elemental Ward, Rest & Rage, Radial Blind (only Sentient Wrath loses Tau and is frontal; Ember Fire Blast capped at 75%).
- Banshee passive `forcedProc:Puncture` value 5 is a stack count, not a chance; per stack +5% crit chance additive after mods, not for AoE or abilities.
- Ash status duration +50% is Slash only; the stat `statusDuration` is not type specific.
