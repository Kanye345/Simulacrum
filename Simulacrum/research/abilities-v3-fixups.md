# Fixups applied to research/abilities-v3-*.json

Applied by the main session after reviewing the eleven research batches (tool: postfix.pl in the session scratchpad). Each change is also in the entry's `changes`.

- `ability-ash-shuriken-receives-universal-buffs`: augment(s) Seeking Shuriken moved in from `debuff-ash-shuriken` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-banshee-silence`: augment(s) Savage Silence moved in from `debuff-banshee-silence` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-excalibur-radial-blind`: augment(s) Radiant Finish moved in from `debuff-excalibur-radial-blind` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-excalibur-umbra-radial-howl`: augment(s) Radiant Finish moved in from `debuff-excalibur-umbra-radial-howl` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-gauss-thermal-sunder`: removed statusDamage:Heat from Thermal Transfer: the added Heat already raises Heat DoT (engine rule), so it was counted twice
- `ability-gyre-arcsphere`: elementAdd:Electricity gets noDot: the wiki says it does not raise Electricity status damage (Conductive Sphere has its own statusDamage:Electricity instead)
- `ability-hydroid-plunder-corrosive-bonus`: augment effect elementAdd:Corrosive (rousing-plunder) follows the Amount slider (variable: true)
- `ability-mag-crush`: augment(s) Fracturing Crush moved in from `debuff-mag-crush` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-mesa-ballistic-battery`: augment effect ccAbs (ballistic-bullseye) follows the Amount slider (variable: true)
- `ability-protea-temporal-anchor`: augment(s) Temporal Erosion moved in from `debuff-protea-temporal-anchor` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-rhino-roar`: augment(s) Piercing Roar moved in from `debuff-rhino-roar` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-titania-lantern`: augment(s) Beguiling Lantern moved in from `debuff-titania-lantern` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-trinity-link`: augment(s) Abating Link moved in from `debuff-trinity-link` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-voruna-shroud-of-dynar-melee-buff`: augment(s) Prey of Dynar moved in from `debuff-voruna-shroud-of-dynar` (an enemy-debuff entry made only for the augment), so the toggle sits inside the ability; that entry is gone
- `ability-trinity-blessing`: augment effect cc (champion-s-blessing) follows the Amount slider (variable: true)
- `ability-volt-electric-shield`: elementAdd:Electricity gets noDot: the wiki says it does not raise Electricity status damage
- `debuff-xaku-the-lost-gaze`: The Relentless Lost: strength -> strengthSelf (the wiki: "increases Ability Strength for The Lost"), so it no longer raises every other ability buff

Engine support added with these fixups (site/js): `strengthSelf` (Ability Strength for the entry's own effects only; rules.js casterStrength), `noDot` on `elementAdd:` effects (engine.js DoT), augment effects follow the Amount slider only with `variable: true` and a value override scales only its own group (rules.js expandEntry).

## Decisions of 2026-12-09 (user, main session)

The user chose: the newest patch note wins where it disagrees with the page; Sonar and Cathode Grace were settled from the wiki's own wording. Engine support: effect flag `scalesWhole` (rules.js expandEntry: the factor 1 + value is multiplied by Ability Strength).

- `debuff-banshee-sonar`: Sonar: Ability Strength scales the whole 5x (scalesWhole: 5 x strength, 6.5x at 130%): the page tags the whole "2x / 3x / 4x / 5x" with Ability Strength
- `debuff-yareli-sea-snares`: vulnerability 1.0 -> 2.0: the user chose the newest patch note (Update 32.2: 200% Damage Vulnerability)
- `ability-nidus-virulence`: Teeming Virulence primary crit chance 2.0 -> 1.5: the user chose the newest patch note (Update 43: "from 120% to 150%")
- `debuff-oberon-reckoning`: armor strip 0.6 -> 0.5: the user chose the newest patch note (Update 40: "Surviving enemies have 50% of their armor permanently removed")
- conflict Oberon / 7: resolved (50%)
- conflict Yareli / 10: resolved (200%)
- conflict Nidus / 6: resolved (150%)
- conflict Banshee / 1: resolved (5x x Ability Strength (whole multiplier))
- conflict Gyre / 3: resolved (+50% additive with mods (cc))

## Helminth switches (2026-12-09)

The user asked for a Warframe/Helminth switch on the 18 subsumable weapon-affecting abilities without one, where the values differ (research: helminth-switches-v3-notes.md (replacement entries: helminth-switches-v3.json, already swapped into abilities-v3-6 and -9)). Added: `ability-nokko-brightbonnet` (Helminth +20% strength, cap 100%; invigorated 40%, cap 200%) and `ability-voruna-lycaths-hunt-passive` (the subsumed version cannot activate the wolf passive). 15 have the same weapon values when subsumed; Gauss Thermal Sunder (Redline Blast zone) is not settled by the wiki.
