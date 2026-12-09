# Helminth version switches (2026-12-09)

Sources: scratchpad pages `Helminth.txt` (Subsumable Ability Checklist, Power Scaling, Patch History), each ability page's `helminth =` block, `<Frame>_Patch_History.txt`. Output: `abilities-v3-helminth-versions.json` (2 replacement entries). Newest-patch-wins check: no patch note changes any listed subsumed value after the checklist text (only Sentient Wrath U37 frontal cone, Thermal Sunder U34 heat cap, Smite caps).

## Switch added (2)
- **Nokko Brightbonnet** (`ability-nokko-brightbonnet`, file 6): Warframe 15/20/25/30% strength, cap 150% (300% Invigorated). Helminth 10/13/17/20% (max 0.2), cap 100%, "still doubled" when Invigorated: 0.4, cap 200%. Quote: "bonus is diminished to 10% / 13% / 17% / 20%". Cap quote: "cap is diminished to 100%, which is still doubled". Sources: Helminth.txt checklist row "ALTERED: Reduced Strength buff and Energy Restoration"; Brightbonnet.txt `helminth` block. Existing `invigorated` choice kept; effects split 2x2 with multi-key `when` (version + invigorated).
- **Voruna Lycath's Hunt wolf passive** (`ability-voruna-lycaths-hunt-passive`, file 9): Warframe +100% heavy attack efficiency. Helminth: none. Quote: "cannot activate the Heavy Attack Efficiency passive" (Helminth.txt "ALTERED: Passive Removed"); Lycaths_Hunt.txt: "cannot activate the passive". Also fixed `subsumable` "T" -> true.

## Same values (no switch, 15)
- Atlas Petrify: only "Petrified enemies do not drop Rubble." (Helminth.txt). +50% vulnAdd unchanged.
- Baruuk Lull: checklist notes "—". Page lists no changes.
- Caliban Sentient Wrath: "frontal cone" and no Tau status only (Helminth U37, Caliban history). Vulnerability not listed as changed.
- Chroma Elemental Ward: version follows primary emission colour; no value change listed (Helminth.txt, Elemental_Ward.txt).
- Equinox Rage: "Rest or Rage versions ... determined by ... primary emission color"; no value change.
- Hildryn Pillage: "uses 50 energy instead of shields"; strip values same.
- Jade Ophanim Eyes: "Cannot revive allies." only.
- Mesa Shooting Gallery: checklist notes "—"; page lists no change.
- Narin Neote: checklist notes "—".
- Nekros Terrify: checklist notes "—" (Terrify.txt has no helminth block values).
- Oberon Smite (strip, and Smite Infusion): "percentage damage cap is reduced to 50%"; percentage damage is not a weapon stat; armor strip same.
- Oraxia Webbed Embrace: "range is reduced to 6.67 meters" only; vulnerability same.
- Styanax Tharros Strike: checklist notes "—".
- Wisp Surge Sparks: only Critical Surge augment unavailable (Wisp-only Reservoirs); sparks same.
- Xaku Xata's Whisper: only "Limited to 1 damage buffing ability per Warframe"; 26% Void unchanged.

## Unresolved / judgement (1)
- **Gauss Thermal Sunder (Blast zone with Redline)** (`debuff-gauss-thermal-sunder-blast-zone-with-redline`): the wiki lists the Helminth change as damage only ("equivalent to 50% of Gauss's battery"; heat scaling capped 10x). It never says the Redline armor strip is missing when subsumed. Redline has no `Subsumable` flag in Module:Ability/data, and the entry's own condition already requires Redline active, so a non-Gauss frame cannot meet it. No switch added. Would settle it: in-game test of Helminth Thermal Sunder on another frame, or a wiki line about Redline bonuses when subsumed.
