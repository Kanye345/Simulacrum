# Update 45 ("Tau"): damage data notes, batch 2

Written 2026-12-10. Continues `u45-tau-notes.md` (2026-12-09).

## Sources

- https://wiki.warframe.com/w/Update_45:_Tau (patch notes, revision of 2026-12-10)
- Wiki pages: Overkill, Kinbound Hornet Strike, Kinbound Gunslinger, Primed Heavy Trauma, Arcane Transposition, Damage/Tau_Damage, Damage/Bind_Damage, DamageTypes/data
- Lua modules (saved in `wiki_raw/`, SHA-256 checked): Module:Weapons/data/primary rev 2828649 (adds Rauta Prime), Module:Weapons/data/melee rev 2828648 (adds Vitrica Prime), Module:Mods/data rev 2828667 (adds Caustic Ravage, Caustic Trigger)
- Pictures: wiki.warframe.com/images (listed in `tools/art/wiki-item-art.json`; the three damage type icons are in `site/js/cards.js`, `WIKI_SIGNS`)

## A. Wiki-confirmed

### Weapons
- Rauta Prime (primary shotgun) and Vitrica Prime (heavy blade) come from `convert.pl`; only these two weapons were added to `weapons.json`.
- Wiki data bug: the table `["Vitrica Prime"]` (Link "Vitrica Prime") has `Name = "Vitrica"`. `convert.pl` now uses the table key as the name when Name differs from the key and the Link equals the key. It is the only table in the weapon modules where Name differs from the key, so no other weapon changed.
- Vitrica Prime has the four heavy blade stances (Cleaving Whirlwind, Heavy Blade, Rending Crane, Tempo Royale). Vitrica additionally has a weapon-unique entry (`Vitrica`, "Vitrica Air (unofficial)") in `Module:Stances/data`; the module has none for Vitrica Prime, so it does not get it (not copied by hand).
- Pictures: `tools/art/add_wiki_item_art.pl` adds weapon and mod pictures from `tools/art/wiki-item-art.json` to `art-items.json` (run it again after `tools/art/items.cjs`). The existing Sensate mods (Claws, Rounds, Shell, Shot, Strike) have no picture; their names are not in the list given, so they were left alone. A picture for Point Attraction is listed but the mod is not added (see below).

### Mods
- Caustic Ravage (Shotgun) and Caustic Trigger (Rifle): from Module:Mods/data via `convert.pl` (drain 4, rank 3, Madurai, Rare). Parsed effects: Corrosive 0.6 with critical damage 0.4 / fire rate 0.4.
- Overkill (Shotgun), Kinbound Hornet Strike and Kinbound Gunslinger (Pistol): not in the Lua module yet. They are entries of `mods-audit.json` with a new optional `mod` object (type, maxRank, drain, polarity, modSet, desc) that `merge_research.pl` copies onto a mod it adds (see SCHEMA.md). Overkill: rank 5, cost 6 to 11, Madurai, Rare, +180% weak point damage (`weakPoint`) and +60% Toxin. Kinbound: set "Kinbound", Umbra, rank 10, cost 6 to 16, rarity not stated (left unset, so the card uses the common frame).
- Kinbound set levels: the mods carry `modSet: "Kinbound"` and effects tagged `setLevel` 1 or 2. `rules.js` `expandEntry` keeps the effects whose `setLevel` equals the number of equipped mods of that set (`ctx.setCounts`, from `state.js` `equippedSets`), at most the highest level the mod lists; no count means level 1. Hornet Strike: level 1 +220% damage and x1.33 Sentient, level 2 +275% and x1.70. Gunslinger: level 1 +132% fire rate and x1.33 Sentient, level 2 +165% and x1.70. "x1.33 / x1.70 damage" is `faction:Sentient` 0.33 / 0.70 (Fornax Drowners count through `BANE_GROUP`). Assumptions: the pages list the Sentient multiplier on each mod, so with both equipped the two multipliers are summed (+0.70 + 0.70); whether the game applies it once per set is not stated. The pages give rank 10 only, so lower ranks scale linearly like every mod.
- Primed Heavy Trauma: the Lua module still has +165%; the wiki page says +275% at rank 10 (+25% per rank). `mods-audit.json` overrides the effect (`physical:Impact` 2.75) and, through the new `mod.desc`, the card text. It is the only Impact, Puncture or Slash rework value on the wiki so far.
- `mods.json` was merged from the converter output, but only the intended entries were taken over: the 16 new mods and Primed Heavy Trauma. (A fresh merge also reorders the two effects of Tainted Shell and Vile Precision, because the committed file carries the patch of `tools/add_engagement_stats.pl`; those two were left as they are.)

### Engine
- Tau status vulnerability is multiplicative (wiki Damage/Tau_Damage: 210% status chance with 5 stacks gives 315%, with 10 stacks 420%): `engine.js` now multiplies the finished status chance by 1 + 0.10 x stacks (max 10). It was a flat +0.10 per stack in `scAbs`. `statusVuln` (other sources) stays a flat term. Forced procs are not multiplied (wiki). Trace text and the Tau line of the status insight were updated.
- Bind, Marrow, Rend: confirmed by the wiki and the patch notes, so no longer marked provisional: no combination without base Impact/Puncture/Slash damage (Haalvu, Grimoire), none for beam attacks (`isBeamAttack`), none on area (AoE) attacks; in all three cases the IPS mod and the Tau mod keep their normal effects and the trace says why. Bind stacks to 10 (`STATUS_MAX.Bind`), Marrow 8, Rend 10. Still provisional: the amount formula S x (physical mod + Tau mod), the status duration (6 s placeholder), and the effects themselves (not modelled).
- Riven Impact, Puncture and Slash bonuses got x1.5 in the game. Riven values are typed in from the game, so nothing changes.
- Factions: Tau against Sump Dazannah is confirmed as x1.5 (Damage/Tau_Damage); the other new faction modifiers still have no numbers on the wiki (standard x1.5 / x0.5). Fornax Drowners lack the adaptation abilities of Sentients (comment only).
- Primary Plated Round cannot be equipped on battery weapons (patch notes fix): `weaponTokens` gives battery weapons (reload style Regenerate) the token `battery`, and the arcane has `excludes: ["battery"]`, so it is hidden for them (Haalvu, Flux Rifle, Basmu, Bubonico, Fulmin, Shedu and the other Regenerate weapons).
- Icons: Bind, Marrow and Rend show the wiki icons (`IconBind(xWhite).png` etc., white on transparent) where other types show a sign; a picture that fails to load is dropped by the existing `onError` and the type keeps its name.

## B. Patch notes only (no wiki page or data yet, checked 2026-12-10)

Every entry says so in its `notModelled`.

Mods (values are rank-max; cost, rank, polarity and rarity assumed from the named sister):
- Sensate Edge (Archmelee) and Sensate Barrel (Archgun), +120% Tau: sister Sensate Rounds (drain 6, rank 5, Naramon, Uncommon).
- Focus Fire (Rifle, +180% weak point damage, +60% Electricity) and Crack Shot (Pistol, +180% weak point damage, +60% Cold): sister Overkill (drain 6, rank 5, Madurai, Rare).
- Exploitation (Rifle), Death Sender (Shotgun), Final Mercy (Pistol): +300% weak point damage against enemies open to a Mercy Kill (conditional `weakPoint` 3.0, condition "Enemy open to a Mercy Kill"): sister Overkill for the card fields.
- Caustic Scope (Pistol, +60% Corrosive, +40% critical chance), Caustic Reach (Melee, +60% Corrosive, +1 range), Caustic Furor (Claws, +60% Corrosive, +10% attack speed as `fr`), Caustic Edge (Archmelee, +60% Corrosive, +40% melee damage as `base`), Caustic Ammo Chain (Archgun, +60% Corrosive, +40% ammo maximum): sister Caustic Trigger (drain 4, rank 3, Madurai, Rare). Range and ammo have no damage effect and are in `notModelled`.
- Elemental Focus (aura, +12% status chance as `sc`): in `other.json` like the other auras (maxStacks 4, squad members). Aura polarity, drain and rank are not stated. Sentient Training (overshields, not damage) was not added.
- NOT added: Point Attraction ("Weakpoint hits apply Void Status Effect with a duration of 2 sec"): the weapon type is not stated, so no mod `type` can be chosen. Its picture is in the picture list only.

Arcanes (`arcanes.json`, `wiki: null`):
- Primary Darkshot (primary): +300% critical chance (`cc` 3.0, bucket assumed), 24 s, conditional.
- Arcane Thermodynamic (all weapons): two effects, `element:Cold` 0.24 on Energy Pickup and `element:Heat` 0.24 on Health Pickup, each up to 10 stacks for 20 s. The patch notes write both "Thermodynamic" and "Thermodynamics"; the name used is Arcane Thermodynamic.
- Arcane Rapport (companion weapons): +300% damage for 5 s, stored as `base` (additive like Serration; bucket assumed).
- Without weapon effect (`effects` empty): Arcane Excision, Arcane Glacier (ability damage), Arcane Barricade, Arcane Investment, Magus Phase, Secondary Targe.
- Arcane Transposition: wiki page set (rank 0 to 5 = 1 to 6 energy/s, health drain fixed at 9/s); the "no wiki page yet" remark was dropped.
- Arcane maxRank is not given in the patch notes, so it is left unset (full values).

Augments (inside their ability entry, `abilities-v3-3/4.json`):
- Jade, Glory on High: Blazing Glory, +10% melee Heat (`element:Heat` 0.10, melee only, condition after Glory on High ends, 25 s). Whether it stacks per kill is not stated (one 10%); the Glory fire rate part is not modelled.
- Inaros, passive: Undying Rampage, +20% melee damage (`base` 0.20, condition "On Melee Kill"); stacking and duration not stated; the 2% max health sacrifice is not modelled.
- Gauss, Redline: Redline Barrage (ability bolts), listed without weapon effect.
- NOT added: Dagath's Rakhali's Charge (max health, life steal): the patch notes do not say which ability it belongs to, so there is no ability entry to put it into.

## Still missing (no wiki data yet)

- Weapons: Vondar, Rain & Shine, Dabormu, Brysko's Corecracker (stats).
- The Impact, Puncture and Slash mod rework, except Primed Heavy Trauma; the amount formula of Bind, Marrow and Rend.
- Enemy stats of Fornax Drowners, Sump Dazannah and the Hokra Brothers; numbers for the new faction modifiers other than Tau against Sump Dazannah.
- Point Attraction (weapon type), Rakhali's Charge (ability), Sentient Training.
