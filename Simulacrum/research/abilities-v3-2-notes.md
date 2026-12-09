# Abilities v3, batch 2 notes (Cyte-09, Dagath, Dante, Ember, Equinox, Excalibur, Excalibur Umbra)

Output: `research/abilities-v3-2.json` (39 entries: 25 ability, 7 debuff, 7 passive; 15 info-only), conflicts in `research/abilities-v3-2-conflicts.json` (2 unresolved, 1 resolved).
Sources: snapshot pages for every ability, augment, `<Frame>_Patch_History`, plus fetched `Warriors_Rest`, `<Frame>_Abilities_Passive` pages (Ember, Excalibur, Dagath, Dante, Equinox, Cyte-09; Umbra's passive page is empty). `Module_Ability_data_stats.json` has stat lines only for Ember, Equinox, Excalibur (Cyte-09, Dagath, Dante, Umbra: none, so no module side to compare). Excalibur_Umbra_Abilities / _Patch_History snapshot files are empty (0 bytes); Umbra info comes from `Excalibur_Umbra`, `Radial_Howl`, `Excalibur_Abilities_Passive`.

## Cyte-09
- Passive Practiced Aim: `passive-cyte-09-passive-practiced-aim` (unchanged, 1% per weak point kill, 300 max).
- 1 Seek: `ability-cyte-09-seek`. CHANGED: added `punchThrough` 10 m (scaling range, primary and secondary). Quote: "weapon punch through against enemy bodies" (10 m). Entry no longer conditional (punch through is not tied to scanned enemies); weak point bonus only applies to scanned enemies.
- 2 Resupply: `ability-cyte-09-resupply` (+ the two old merged ids). CHANGED: appliesTo now includes exalted (Neutralizer gets the doubled bonus). Update 41: the extra instance applies twice on headshot/weak point hits (in notModelled).
- 3 Evade: `ability-cyte-09-evade`, info only (new). Subsumable.
- 4 Neutralize: `ability-cyte-09-neutralize` (unchanged; how strength scales the 0.25 is undocumented).
- Augments: none.

## Dagath
- Passive Abundant Abyss: `passive-dagath-passive`, info only (new).
- 1 Wyrd Scythes (subsumable): NEW `debuff-dagath-wyrd-scythes`, `enemyMinStacks:Viral` 1 per sickle, max 7 as a user input. Quote: "Viral status per sickle". Judgement: the wiki does not state how many sickles hit one enemy; flagged.
- 2 Doom: `ability-dagath-doom-phantom-wrath` (unchanged values, 35% stored, cap 100%).
- 3 Grave Spirit: `ability-dagath-grave-spirit` with augment Spectral Spirit inside (weaponEffect no; replaces `augment-dagath-spectral-spirit`).
- 4 Rakhali's Cavalry: `debuff-dagath-rakhalis-cavalry` (35% armor strip per hit, cap 1).
- Patch history: no value changes for any modelled number.

## Dante
- Passive Chronicler's Mark: `passive-dante-chroniclers-mark` (statusVuln 0.5; passive page: "multiplicative to a weapon's total status chance").
- 1 Noctua: `ability-dante-noctua`, info; Noctua Swarm inside (no weapon effect). New.
- 2 Light Verse: info (new). 3 Dark Verse: info (new, subsumable).
- 4 Final Verse: `debuff-dante-final-verse-pageflight` (statusVuln 0.5, statusDamageMult 0.5). Triumph, Tragedy, Wordwarden: no weapon effect (in notModelled).
- Conflict (resolved): Pageflight status damage removed in 35.5.3, returned in 35.5.6 ("Returned the Status Damage increase"). Page is current.

## Ember
- Passive: `passive-ember-passive-heat-strength` (5% per burning enemy). Not found: the cap ("up to a cap" in Update 26.0, no number anywhere), so maxStacks stays null.
- 1 Fireball: `ability-ember-fireball-receives-universal-buffs` (id kept), info + Fireball Frenzy inside (weaponEffect yes: `elementAdd:Heat` 1, strength, primary/secondary/melee; page: "does not combine with other elements"). Replaces `augment-ember-fireball-frenzy`.
- 2 Immolation: `ability-ember-immolation`, info + Immolated Radiance (no weapon effect).
- 3 Fire Blast (subsumable): `debuff-ember-fire-blast` (armor strip; CHANGED: new Immolation heat choice 0/50/100% = 50/75/100% since "scales linearly with Immolation's heat level"; Helminth value 1 -> 0.75 with cap 0.75 since "capped at 75%, achievable with 100% Ability Strength") plus `ability-ember-fire-blast` info entry hosting Healing Flame and Purifying Flames (no weapon effect; replaces `augment-ember-purifying-flames`).
- 4 Inferno: `ability-ember-inferno`, info + Exothermic (no weapon effect). New.
- Page vs module: Fireball impact/area damage 800/300 (page) vs 400/150 (module); Fire Blast, Inferno max values agree. Not weapon values, not logged as conflicts. Armor-strip scaling disagreement logged (unresolved).

## Equinox
- Passive Equilibrium: `passive-equinox-passive`, info (new).
- 1 Metamorphosis: `ability-equinox-metamorphosis-day-form`, `base` 0.25 primary/secondary; Duality inside (no weapon effect). Page 25% = module 25%.
- 2 Rest & Rage (subsumable): `debuff-equinox-rest-and-rage-rage` (vuln 0.5, page = module); new info entry `ability-equinox-rest-and-rage` hosting Calm & Frenzy (no weapon effect).
- 3 Pacify & Provoke: `ability-equinox-pacify-and-provoke-provoke`; Peaceful Provocation inside (weaponEffect yes: strength 0.15, cap 0.3). CHANGED: the 0.5 cap on Provoke now applies only with the augment off (augOff) and the augment-on copy is uncapped. Quote: "cannot exceed 50%, unless Peaceful Provocation is equipped". Whether a total cap exists with the augment is not documented.
- 4 Mend & Maim: `ability-equinox-mend-and-maim`, info + Energy Transfer (no weapon effect). New.

## Excalibur
- Passive Swordsmanship: unchanged (+10% base damage, +10% fr; melee + exalted).
- 1 Slash Dash: info + Purging Slash, Surging Dash (no weapon effect).
- 2 Radial Blind (subsumable): `ability-excalibur-radial-blind` info + Signal Flare (no weapon effect); `debuff-excalibur-radial-blind` with Radiant Finish inside (`vuln:Finisher` 3, strength). Radiant Finish page now covers Radial Howl too.
- 3 Radial Javelin: info + Furious Javelin inside (mult 0.15 per enemy, strength, appliesTo melee + exalted: "The damage bonus applies to Exalted Blade"). Stack limit 50 is only an input limit: the wiki says Radial Javelin has no enemy cap.
- 4 Exalted Blade: new `ability-excalibur-exalted-blade`, info + Chromatic Blade inside (sc 3 strength, convert:{element} 1, exalted; element choice only with the augment on).
- Checked, no conflicts: Furious Javelin 15% (Update 31.2), Chromatic Blade 300%, Radiant Finish 300%, Radial Javelin 1000, Exalted Blade 250 (page and module agree at max).

## Excalibur Umbra (form "Umbra")
- Passive: `passive-excalibur-umbra-passive-swordsmanship` with Warrior's Rest inside (weaponEffect yes, strength +0.15 = rank 5, flat). Weapon list conflict logged (unresolved); appliesTo now melee + exalted.
- 1 Slash Dash, 3 Radial Javelin (Furious Javelin inside, same values), 4 Exalted Blade (Chromatic Blade inside): entries copied from Excalibur's. The module lists these only under Excalibur, the Umbra page says Exalted Umbra Blade stats are identical and lists no differences. Known Umbra bug: Furious Javelin bonus is not carried over when his Sentience casts.
- 2 Radial Howl: `ability-excalibur-umbra-radial-howl` info + Signal Flare; `debuff-excalibur-umbra-radial-howl` with Radiant Finish inside (same value as Excalibur; Radiant Finish page names Radial Howl).
- Removed ids: none. All v2 ids are an `id` or in a `replaces`.

## Could not find
- Ember passive cap number; Dagath/Ember passive names (Ember's name kept from v2); how many Wyrd Scythes sickles hit one enemy; total Provoke cap with Peaceful Provocation; Umbra's Swordsmanship weapon list.
