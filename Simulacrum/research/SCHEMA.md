# Buff research format (shared by all research files)

Each research agent writes one JSON file in this folder: an array of entries, one per buff source.
It also writes a notes file (`<name>-notes.md`) that lists every wiki page checked, every source found,
and why any source was left out. All values come from wiki.warframe.com (raw wikitext via `?action=raw`,
or its Lua data modules). Never guess a value: if the wiki does not give it, say so in `notModelled`.
Exception: Update 45 values the wiki does not have yet come from the game's own data (DE Public Export, U45 type dump);
`research/u45-notes.md` lists them. Mod audit entries may then carry the in-game text in `desc` (it replaces the wiki text)
and, for mods the wiki lacks, `polarity`, `drain` and `maxRank`.

## Entry

```json
{
  "id": "ability-nidus-parasitic-link",
  "name": "Parasitic Link",
  "source": "ability",
  "group": "Nidus",
  "appliesTo": ["all"],
  "target": "self",
  "scaling": "strength",
  "helminth": false,
  "conditional": false,
  "condition": null,
  "maxStacks": null,
  "stackLabel": null,
  "effects": [ { "stat": "mult", "value": 0.25 }, { "stat": "strengthMult", "value": 0.25 } ],
  "description": "Plain text from the wiki, tags removed.",
  "wiki": "https://wiki.warframe.com/w/Parasitic_Link",
  "notModelled": [],
  "variants": null
}
```

| Field | Meaning |
|---|---|
| id | Unique, lowercase, `<source>-<group>-<name>` with hyphens. |
| source | One of: `arcane`, `incarnon`, `ability`, `augment` (no longer written: augments are listed inside their ability, see below), `invigoration` (a Helminth Invigoration: group `Helminth`, always has `choices`, never gets a Caster or ally strength), `passive`, `debuff`, `aura`, `shard`, `set`, `companion`, `focus`, `decree`, `blessing`, `squad`, `mod`, `other`. |
| group | Warframe name, arcane type (Primary, Secondary, Melee, Warframe, Kitgun, Zaw, Operator, Tektolyst), weapon family for Incarnon, shard colour, set name, focus school, etc. |
| appliesTo | Weapon scope: any of `all`, `primary`, `secondary`, `melee`, `archgun`, `archmelee`, `companion`, `rifle`, `shotgun`, `pistol`, `bow`, `sniper`, `kitgun`, `zaw`, `beam`, `thrown`, `exalted`. |
| target | `self` (buffs the player/weapon), `ally` (cast by an ally on you), `enemy` (debuff on the enemy). Abilities that buff the whole squad are `self` (the user may be the caster) and the UI lets the user give separate ability strength for an ally caster. |
| scaling | `none`, `strength` (value is at 100% ability strength and scales linearly with strength), `duration`, `range`, `combo` (scales with melee combo multiplier), `stacks` (value is per stack). |
| helminth | `true` only for the subsumed (Helminth) version of an ability. Give the subsumed version its own entry when its values differ. |
| conditional / condition | `true` plus the wiki's condition text ("On Kill", "On Weak Point Hit", "While Aiming", "While Channeling", "Below 50% Critical Chance") when the effect is not always on. |
| maxStacks / stackLabel | For stacking effects: max stacks and what a stack is ("kills", "squadmates", "enemies hit", "statuses on target"). Effect values are per stack when `scaling` is `stacks`. |
| effects | List of `{stat, value}` using the stat names below. Values are fractions for percentages (+25% is 0.25, -20% is -0.2), at max rank. |
| variants | Incarnon only: per-weapon-variant values, e.g. `{"Braton": {"X": 24, "Y": 30}, "Braton Prime": {"X": 4, "Y": 38}}`, and effects use `"value": "X"` to refer to them. |
| notModelled | Text for parts the calculator cannot model (ammo, range, healing, CC, energy). Keep the source in the file anyway so the list is complete. |

## Augments inside an ability (abilities v3)

An ability's augment mods are listed in the ability's own entry and switched on in its box in the Buffs view. The old separate `augment` entries are gone: their ids are kept in `formerIds` of the host entry.

| Field | Where | Meaning |
|---|---|---|
| `slot` | entry | `1` to `4`, `"passive"`, `"helminth"`; Sevagoth's Shadow `"shadow1"`..`"shadow4"`. |
| `form` | entry | `Sirius`, `Orion`, `Shadow`, `Umbra` for frames with forms. |
| `subsumable` | entry | `true` when the wiki module lists the ability as subsumable. |
| `augments` | entry | `[{key, name, wiki, description, weaponEffect, notModelled}]`, one per augment mod of the ability (also those without a weapon effect). `key` is the augment name lowercased, non-alphanumerics to `-`; unique within the entry. |
| `aug` | effect | `"<augment key>"`: the effect applies only while that augment is on. It never inherits the entry's `condition`, `conditional`, `maxStacks` or `stackLabel`; give it its own `condition`, `maxStacks`, `stackLabel` and `scaling`. |
| `augOff` | effect | `"<augment key>"`: the effect applies only while that augment is off (the augment replaces it). |
| `aug` | choice | The choice is shown and used only while that augment is on. |
| `formerIds` | entry | Old ids this entry took over (the merge writes it from `replaces`, without the entry's own id). Used for the favourites list. |

The row state keeps `aug: {<key>: true}`. Choice text (chips, Copy build) adds `+ <augment name>` for each augment that is on.


## Stat names (and how each stacks)

Damage
- `base`: base damage bonus, additive with Serration/Hornet Strike/Pressure Point.
- `flatBase`: flat base damage added before any mods (Incarnon "Increase Base Damage by +X"). Value is a number, not a fraction.
- `faction`: faction damage, additive with Bane/Cleanse/Expel/Smite and Roar. Use `faction:<Faction>` when it only works on one faction.
- `mult`: a separate multiplier (multiplicative with everything, e.g. Eclipse, Parasitic Link, Overdriver). Each entry multiplies separately.
- `multishotShotMult`: damage multiplier that only applies to extra shots generated by multishot (Munitions Grit).
- `physical:<Impact|Puncture|Slash>`, `element:<Heat|Cold|Electricity|Toxin|Blast|Corrosive|Gas|Magnetic|Radiation|Viral|Void>`: like the matching mods (use full base damage, combine by slot order).
- `elementAdd:<Type>`: added element that does NOT combine with other elements (e.g. Volt Electric Shield). Uses full base damage.
- `extraHit:<Type>`: a separate extra damage instance as a fraction of the hit (Xata's Whisper style).
- `statusDamage`: status (DoT) damage bonus, additive with Elementalist mods. `statusDamage:<Type>` for one type.
- `abilityDamage`: ability damage (only for completeness; the calculator models weapons).

Critical hits
- `baseCC`: added to the weapon's base crit chance before mods (fraction; Incarnon "+X% base critical chance").
- `cc`: modded crit chance, additive with Point Strike. `ccCombo`: per combo multiplier (Blood Rush style).
- `ccAbs`: flat crit chance added after mods (Arcane Avenger, Smeeta Charm, Covenant).
- `ccWeakPoint` / `ccAbsHeadshot`: only on weak point / headshot hits.
- `baseCD`: added to base crit multiplier (number, e.g. +0.5x is 0.5).
- `cd`: modded crit damage, additive with Vital Sense. `cdAbs`: flat added to the final multiplier (Arcane Crepuscular +3.0x is 3).
- `critTierUp`: chance to upgrade a crit by one tier (Vigilante set).

Status
- `baseSC`, `sc`, `scCombo`, `scAbs`, `statusDuration`, `forcedProc:<Type>` (chance 0-1 per hit), `slashOnCrit`.

Rate and ammo
- `ms`, `fr` (fire rate; also melee attack speed), `attackSpeed` (melee only), `reload`, `mag`, `chargeTime`, `ammoEfficiency`.

Melee
- `combo` (added combo multiplier), `comboDuration`, `initialCombo`, `heavyEfficiency`, `heavyDamage`, `slamDamage`, `slideCC`, `finisherDamage`.

Weak points
- `weakPoint`: added weak point / headshot multiplier bonus (Target Acquired style, additive with the 3x).
- `headshotMult`: multiplies the whole head hit by `1 + value` (mods with the game's `WEAPON_HEADSHOT_MULTIPLIER`: Target Acquired, Meticulous Aim). Weak point damage bonuses (`WEAPON_DAMAGE_WEAKPOINT`) are `weakPoint`.

Enemy debuffs (target `enemy`)
- `vuln`: damage vulnerability, multiplicative with other vulnerabilities (Molecular Prime 2x is 1.0).
- `vulnAdd`: vulnerability in the wiki's additive group (Petrify, Jade Judgement, Prey of Dynar, Atomi-Barrage, Containment Wall).
- `vulnAdd:<Type>`: additive group, for that damage type only (Magus Accelerant, Magus Destruct, Theorem Contagion): the group factor for that type is `1 + vulnAdd + vulnAdd:<Type>`.
- `vuln:<Type>`: multiplicative, only for one damage type (Vast Untime Void, Hakchum).
- `armorStrip`: percent of total armor removed (fraction). `armorStripFlat`: flat armor removed.
- `statusVuln`: increased status chance against the target. `corrosionMaxStacks`: added max Corrosion stacks.
- `punctureMaxStacks`: added max Puncture stacks (a count, e.g. 1; U45 Piercing Caliber, Bore, Auger Strike, Breach Loader). Default cap 5.

Ability strength (so ability buffs scale)
- `strength`: ability strength bonus (fraction, additive with Intensify).
- `strengthMult`: multiplier on ability strength (Parasitic Link).
- `strengthSelf`: Ability Strength that only this entry's own effects get, added to the caster's strength (The Relentless Lost: +35% per stack for The Lost alone). It never changes the global strength.

Effect flags added with the v3 review
- `noDot: true` on an `elementAdd:<Type>` effect: the added element does not raise that type's DoT (Electric Shield; Conductive Sphere, which has its own `statusDamage:Electricity`). Without it, an added element raises the matching DoT like an elemental mod.
- `scalesWhole: true`: Ability Strength scales the whole factor 1 + value, not only the bonus (Sonar: x5 at 100%, x6.5 at 130%).
- `scalesWithStrength: true` on a `strengthMult` effect: its bonus scales with the strength before any multiplier, worth `1 + value x (base + additive strength)` (Parasitic Link, wiki: Modified Strength Bonus = Strength Bonus x (1 + Ability Strength)). Without it a `strengthMult` is a plain `1 + value`.
- `variable: true` on an augment effect: it follows the entry's Amount slider. Augment effects without it ignore the slider; a value override only rescales effects of its own group (the base effects, or that one augment).

Anything else: `info` with value null, explained in `notModelled`.
