# Abilities v3, batch 8 notes

Frames: Rhino, Saryn, Sevagoth (with Sevagoth's Shadow), Sirius & Orion, Stalker, Styanax, Temple. 45 entries in `abilities-v3-8.json`.
Pages read: each ability page, each augment page, `<Frame>_Patch_History` (Rhino, Saryn, Sevagoth, Styanax, Temple, Sirius & Orion by grep), `Stalker_(Playable)/Patch_History` and `/Abilities/Passive` (fetched with curl, since `Stalker_Patch_History.txt` and `Stalker_Abilities.txt` in the snapshot are empty or transclusion shells), `Status_Effect` (Puncture 33.6), `Module_Mods_data.json` for augment descriptions.
Game-data stat lines (`Module_Ability_data_stats.json`) exist only for Rhino, Saryn and Sevagoth abilities; they were not found for Sirius & Orion, Stalker, Styanax or Temple (searched by InternalName and last path part). For those frames the page is the only numeric source and no page-vs-module conflict could be checked.

## Rhino
- 3 Roar: `ability-rhino-roar` (Faction 50% / Helminth 30%, version choice kept). Piercing Roar: in `debuff-rhino-roar` (weapon effect yes: 5 Puncture stacks give +25% crit chance via enemyMinStacks).
- 1 Rhino Charge: `ability-rhino-rhino-charge`, info only. Ironclad Charge: host that entry, weapon effect no.
- 2 Iron Skin: `ability-rhino-iron-skin`, info only. Iron Shrapnel: no weapon effect.
- 4 Rhino Stomp: `ability-rhino-rhino-stomp`, info only. Reinforcing Stomp: no weapon effect.
- Passive: `passive-rhino-passive` info only.
- Old ids: `augment-rhino-piercing-roar-puncture` replaced by `debuff-rhino-roar`; `ability-rhino-roar-helminth` stays in replaces.
- Change: Piercing Roar patch note (Update 32) says "10 stacks of Puncture Status"; Update 33.6 "Reduced the maximum amount of stacks from 10 to 5". Used 5 (conflicts file, resolved).
- Page vs game data: Roar 50%, Charge 650, Stomp 800, Iron Skin 1200 / 2.5x: all agree.

## Saryn
- 1 Spores: `ability-saryn-spores` (new). Venom Dose: weapon effect yes (elementAdd:Corrosive 1, strength). Revealing Spores: no.
- 2 Molt: `ability-saryn-molt` info (subsumable). Regenerative Molt: no.
- 3 Toxic Lash: `ability-saryn-toxic-lash-guns` (Contagion Cloud: no weapon effect, listed here) and `ability-saryn-toxic-lash-melee`.
- 4 Miasma: `ability-saryn-miasma` info only.
- Passive: `passive-saryn-passive-status-duration` (25%).
- Old id `augment-saryn-venom-dose` replaced by `ability-saryn-spores`.
- Page vs game data: Toxic Lash 30% / 60% agree; Spores, Molt, Miasma numbers agree. No conflicts.
- Not modelled: the Toxic Lash "Spore-afflicted enemy takes two Extra Hits" interaction.

## Sevagoth (and Sevagoth's Shadow)
- 1 Reap: `debuff-sevagoth-reap-deaths-harvest-debuff` (vuln 0.5). Shadow Haze: weapon effect yes (ccAbs 0.5, strength), toggled in this entry; it also applies to Death's Harvest enemies but only the Reap entry lists the augment.
- 2 Sow: `ability-sevagoth-sow` info; Dark Propagation no.
- 3 Gloom: `ability-sevagoth-gloom` info (subsumable).
- 4 Exalted Shadow: `ability-sevagoth-exalted-shadow` info.
- Shadow form: 1 Embrace `ability-sevagoth-shadow-embrace`, 2 Consume `ability-sevagoth-shadow-consume`, 3 Death's Harvest `debuff-sevagoth-deaths-harvest` (vuln 0.5), 4 Reunite `ability-sevagoth-shadow-reunite`; all form Shadow, slots shadow1..4.
- Passive: `passive-sevagoth-passive` info.
- Old id `augment-sevagoth-shadow-haze` replaced by the Reap entry.
- Page vs game data: Reap and Death's Harvest vuln 50% and 10 s max agree (the pages list 5 / 7 / 10 / 10 and 5 / 7 / 8 / 10 s by rank). No conflicts.
- Could not find: Embrace's armor strip (Reap's tips mention "armor strips such as Embrace and Pillage" but the Embrace page lists no defense reduction), so Embrace is info only.

## Sirius & Orion (one group "Sirius & Orion")
- Sirius 1 Coronal Ejection `ability-sirius-coronal-ejection` info; 2 Jade Stars `ability-sirius-jade-stars-receives-universal-buffs` info (subsumable); 3 Light's Sanctuary `ability-sirius-lights-sanctuary` info.
- Orion 1 Gravitic Slash `debuff-orion-gravitic-slash` (armorStrip 0.5, cap 1); 2 Astral Shell `ability-orion-astral-shell` info (subsumable); 3 Event Horizon `ability-orion-event-horizon-receives-universal-buffs` info.
- Shared 4 Celestial Clash `ability-sirius-orion-celestial-clash` info, no form. Passive `passive-sirius-orion-passive` info.
- No augments in the module for these abilities.
- Not found: game-data stat lines (see top). Gravitic Slash 35 / 40 / 45 / 50% from the page only.
- The page of Event Horizon lists duration 10 / 12 / 16 / 18 s in the strength block but 12 / 14 / 16 / 18 s in the text; not a weapon value, left alone.

## Stalker
- 1 Teleport `ability-stalker-teleport` (new weapon effect: finisherDamage +2, strength scaling, conditional on the Teleport's own finisher, melee). 2 Marked info. 3 Smoke Screen `ability-stalker-smoke-screen` info. 4 Punishment info.
- Passive `passive-stalker-passive-unaware-critical-chance` (cc 3).
- Unresolved: the passive's crit bucket (conflicts file). The finisherDamage bucket for Teleport's +200% is also my reading of "200% damage bonus"; confirm in game.
- No augments exist.

## Styanax
- 1 Axios Javelin `ability-styanax-axios-javelin-receives-universal-buffs` info; Axios Javelineers listed (weapon effect no), old augment id replaced.
- 2 Tharros Strike `debuff-styanax-tharros-strike` (armorStrip 0.5 cap 1); Tharros Lethality: weapon effect yes (cd +1, Speargun +2, strength, aug-only choice "weapon").
- 3 Rally Point `ability-styanax-rally-point` info (new).
- 4 Final Stand `ability-styanax-final-stand-receives-universal-buffs` info; Intrepid Stand no.
- Passive `passive-styanax-passive-hoplite` unchanged.
- Page values (Hoplite 1% per 40 shield, doubled for Speargun; Lethality 100%) match game-data descriptions.

## Temple
- 1 Pyrotechnics `ability-temple-pyrotechnics-receives-universal-buffs` info (subsumable). 2 Overdrive `debuff-temple-overdrive-crit-vulnerability` (ccAbs 0.25 / 0.5 Backbeat). 3 Ripper's Wail `ability-temple-rippers-wail` + `ability-temple-rippers-wail-backbeat`. 4 Exalted Solo `ability-temple-exalted-solo` info (new).
- Passive `passive-temple-passive` info; passive augment Rhythm Guard (Update 43, weapon effect no) listed there. Rhythm Guard page is not in the snapshot; its description comes from `Module_Mods_data.json`.
- Change: Ripper's Wail and its Backbeat entry now apply to primary, secondary and melee only (Update 38.5.3: "Heat damage bonus applying to Abilities instead just to Primary, Secondary, and Melee").
- Not found: the decay rate of Wail's bonus after the ability ends (page shows "?"), and whether the 750% cap scales with strength.
- Update 38.5.11 fixed Ripper's Wail Heat not applying to status damage; recorded as a context note only.

## Removed
None; every v2 id appears as an id or in a `replaces`.
