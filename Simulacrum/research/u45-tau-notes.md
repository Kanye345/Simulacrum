# Update 45 ("Tau"): damage data notes

Written 2026-12-09. Scope: the damage-relevant parts of Update 45 that the wiki documents. Much of it is pre-release ("Upcoming") and may change.

## Sources

- https://wiki.warframe.com/w/Update_45:_Tau
- Damage/Bind_Damage, Damage/Marrow_Damage, Damage/Rend_Damage, Damage/Fornax_Drowners, Damage/Sump_Dazannah, Module:DamageTypes/data (revision of 2026-12-02)
- Module:Weapons/data/primary, revision 2827736 (2026-12-08T15:42Z), saved as `wiki_raw/Module_Weapons_data_primary.lua`
- Module:Weapons/data/secondary, revision 2827739 (2026-12-08T15:53Z), saved as `wiki_raw/Module_Weapons_data_secondary.lua`
- Module:Stances/data, revision 2827815 (2026-12-09T04:02Z), saved as `wiki_raw/Module_Stances_data.lua`

## What changed

### Weapon calc flags (data from the wiki, engine rule from the flag names)

- Lanka: both attacks `FireRate = math.huge` became `FireRate = 1`, and the weapon has `CalcIgnoresFireRate = true`. `convert.pl` writes `calcIgnoresFireRate` (weapon level, only when set). In the engine (`/* 10 fire rate */`) a charge attack of such a weapon fires once per charge time: rate = 1 / chargeT, no `1 / fire rate` term and no reload delay term. Fire-rate mods still shorten the charge (as before). Attacks without a charge time are not touched. The trace and the Kill insight name the flag. This is our reading of the flag name; the wiki module only carries the flag.
- Epitaph and Epitaph Prime: `CalcIgnoresReload = true` (`calcIgnoresReload`). Reloads are not counted for them (uptime 100%), like Count reloads off.
- Opticor: Quick Shot `ChargeTime = 0.8`; Opticor Vandal: Quick Shot `ChargeTime = 0.24`. The data needed no code: the charge path already handles any attack with a charge time. The "AoE" attacks of the Opticor (Charged Shot AoE, Quick Shot AoE) have no `AttackParentIndex` and no charge time in the wiki data, are separate entries of the Attack list in the app, and stay that way for both; Quick Shot AoE is therefore treated exactly like Charged Shot AoE.
- `weapons.json` was regenerated with `convert.pl`; only Lanka, Opticor, Opticor Vandal, Epitaph and Epitaph Prime differ from the committed file.

### Stances

`convert_stances.pl` re-run. Only changes: the Bayonet ground finisher (Gouging Lance combo, in the Bayonet and Harrowing Spire entries) 1 hit to 2 hits of 1200 damage; Valkyr Talons (Hysteria, Roaring Drums) finisher 5 x 250 to 5 x 1000 plus one new 1 x 400 hit.

### Bind, Marrow, Rend (PROVISIONAL)

Wiki facts (all marked Upcoming): Bind = Impact + Tau, Marrow = Puncture + Tau, Rend = Slash + Tau, called "secondary physical damage types". "Can only be acquired by using both an Impact damage mod and a Tau damage mod; it does not combine with a weapon's base damage types." Status effects (no damage of their own): Bind pulls others within 5 m (+1 m per stack) when a slain afflicted enemy dies; Marrow redirects 15% of damage onto the afflicted enemy, +5% per stack, 50% at 8 stacks from one enemy, 80% cap across enemies; Rend gives 20% health orb and 5% energy orb drop chance per stack, 10 stacks max. No faction modifiers are listed, so x1 against every column. Status duration is not stated.

Model in the engine (`engine.js`, `SECONDARY_PHYS`, section 3 "physical and elemental"):

- Only effects of equipped mods take part (`fromMod`, set in `state.js` `expandAll` for slot mods, rivens and augments). Buff, arcane, ability, innate and progenitor elements, custom rows and the weapon's own base types never form them.
- In slot order the first mod Tau entry pairs with the first positive mod physical entry. Further mods of that physical type and further Tau mods add into the combination. Other physical mods keep their normal effect. Negative physical values (riven negatives) never combine.
- Amount = S x (sum of consumed physical mod bonuses + sum of consumed Tau mod bonuses), S being the full modded base as for elemental mods. Consumed physical mods no longer scale the weapon's own physical type; consumed Tau does not show as Tau.
- No such pair: the numbers and the trace are exactly as before.
- Statuses: they take a proc share like any type and do nothing (the three effects are not modelled). STATUS_MAX: Rend 10, Marrow 8, Bind uncapped (no limit stated). STATUS_DURATION: placeholder 6 s for all three, "not stated on the wiki".
- Colours (`tokens.css`) are blends of the physical colour and Tau; there are no icons (the sign lookup falls back to no sign, as for other types without a glyph). Nothing was downloaded.
- Why provisional: pre-release pages, no numbers for the mods, and Update 45 announces a rework of the Impact, Puncture and Slash mods that is not documented yet. That rework may change which mods count and how the amount is made.

### New enemy columns

- Fornax Drowners: Cold +1, Electricity +1, Toxin -1 (Sentient sub-faction: bane group Sentient, same health and shield curves as Sentient).
- Sump Dazannah: Impact +1, Tau +1, Radiation -1 (Anarchs sub-faction: corrupted health and shield curves, no bane group). `TYPE_MOD_TABLE` got a Tau row.
- The wiki pages say "increased damage" / "resist" without numbers, so the standard x1.5 / x0.5 is used (provisional).
- Both are in `COLUMNS`, so they show in the custom enemy's "Damage-type column" select. No data enemy uses them yet.

## Already in the data

The five Sensate (Tau) mods (Sensate Claws, Rounds, Shell, Shot, Strike; `element:Tau` +90%) were already in `mods.json`.

## Not modelled yet (the wiki has no numbers)

- Weapons: Vondar, Rain & Shine, Dabormu, Rauta Prime, Vitrica Prime, Brysko's Corecracker.
- The 13 new arcanes.
- Augments for Dagath, Gauss, Inaros and Jade.
- The rework of the Impact, Puncture and Slash mods.
- Enemy stats of the Drowners, the Sump enemies and the Hokra Brothers (levels, health, armor).
- The status effects of Bind, Marrow and Rend (pull-in, damage redirection, orb drops) and their duration.

Batch 2 (2026-12-10, `u45-tau-notes-2.md`) confirms several of the rules above (Tau status chance is multiplicative, Bind needs base physical damage, no Bind for beams or area attacks, Bind stacks to 10) and removes the "provisional" mark from them.
