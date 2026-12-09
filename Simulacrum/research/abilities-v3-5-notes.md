# Abilities v3, batch 5: Koumei, Kullervo, Lavos, Limbo, Loki, Mag, Mesa

37 entries (abilities-v3-5.json). All 28 abilities, 7 passives (Mesa has two entries), 24 augments covered.
Pages read: each frame's `/Abilities`, `_Patch_History`, ability pages, augment pages (snapshot). `Module_Ability_data_stats.json` has no lines for Koumei or Kullervo (no InternalName match, no Pax/Koumei key), so no module comparison was possible for them; their page values are used.

## Koumei
- Passive Five Fates: `passive-koumei-passive-five-fates-random-statuses` (info; random statuses, no type or chance on the wiki).
- 1 Kumihimo: `ability-koumei-kumihimo-receives-universal-buffs` (info). Augment Kumihimo Loading: no weapon effect.
- 2 Omikuji: `ability-koumei-omikuji` (info). Augment Omikuji's Fortune: no weapon effect.
- 3 Omamori (subsumable): `ability-koumei-omamori` NEW (info).
- 4 Bunraku: `ability-koumei-bunraku` (info).
- Patch history: nothing changes a number.

## Kullervo
- Passive: `passive-kullervo-passive-heavy-attack-efficiency`: CHANGED, added windUpSpeed +1 (passive text "+100% Heavy Attack Wind Up Speed"; windUpSpeed is in engine SUM_STATS).
- 1 Wrathful Advance (subsumable): `ability-kullervo-wrathful-advance` ccAbs 2 Warframe / 1 Helminth (unchanged; page "+50% / +100% / +150% / +200%", Helminth "25% / 50% / 75% / 100%"). Page says the Helminth version also affects Exalted Weapons; appliesTo left at melee.
- 2 Recompense: info. Augment Volatile Recompense: no weapon effect (Blast daggers, Overguard, combo).
- 3 Collective Curse: info (True damage spread).
- 4 Storm of Ukko: info. Augment Wrath of Ukko: no weapon effect.

## Lavos
- Passive: `passive-lavos-passive-valence-block-status-duration` (statusDuration +1, scaling duration, Universal Weapon Bonuses "Lavos's Passive - Ability Duration 100%"). Valence Formation is a PASSIVE augment (Module_Mods_data IsAbilityAugment, not listed by any ability), so it is now an augment toggle of this entry, with the element choice shown only while it is on. Old id `augment-lavos-valence-formation` is in `replaces`. Weapon effect: yes (elementAdd 2, forcedProc 1, 20 s after an imbued cast; quote "applies that Element as a 200% bonus to your weapons").
- 1 Ophidian Bite, 2 Vial Rush (subsumable), 3 Transmutation Probe, 4 Catalyze: all NEW info entries (ability damage only). Augments Swift Bite, Lingering Transmutation: no weapon effect.
- Conflict resolved: Transmutation Probe cooldown reduction 1.5 s page vs 1 s module (Update 29.10).

## Limbo
- Passive: `passive-limbo-passive` NEW (info). Old passive bonus (holster/reload speed in the Rift) is in old patch history only, not in the current passive text.
- 1 Banish (subsumable): `ability-limbo-banish` NEW (info). Augment Rift Haven: no weapon effect.
- 2 Stasis: `ability-limbo-stasis` NEW (info).
- 3 Rift Surge: `ability-limbo-rift-surge` NEW; hosts Rift Torrent (weapon effect: base 0.3 per enemy, scaling strength). Replaces `augment-limbo-rift-surge-rift-torrent`. The per-enemy stack uses the effect field `perUnit` (exists in site/js/rules.js, line 188: unlimited stack, default 1) because the wiki gives no cap and `maxStacks` would need an invented number; bonus x (1 + Ability Strength) x enemies is the page formula. Rift Torrent value 15/20/25/30% matches the game data and the patch history ("15/20/25/30%" for every enemy affected).
- 4 Cataclysm: `ability-limbo-cataclysm` NEW (info). Augment Cataclysmic Continuum: no weapon effect.
- Unresolved: Cataclysm collapse bonus 10% (page) vs 5% (module); ability damage, not modelled.

## Loki
- Passive: `passive-loki-passive` NEW (info).
- 1 Decoy (subsumable): `ability-loki-decoy` NEW (info). Augments Damage Decoy, Deceptive Bond, Savior Decoy: no weapon effect. Page duration line "7 / 15 / 20 / 25 s" looks like a rank 0 typo; rank 3 equals the module (25 s).
- 2 Invisibility: `ability-loki-invisibility` NEW (info). Augment Hushed Invisibility: weapon noise only.
- 3 Switch Teleport: `ability-loki-switch-teleport` NEW (info). Augment Safeguard Switch: no weapon effect. Replaces `augment-loki-safeguard-switch`.
- 4 Radial Disarm: `ability-loki-radial-disarm` NEW (info). Augment Irradiating Disarm: no weapon effect. In-game mod text says "Radiation Status", wiki page says Confusion, not Radiation procs (unmodelled, listed here only).

## Mag
- Passive: `passive-mag-passive` NEW (info).
- 1 Pull (subsumable): `ability-mag-pull` NEW (info). Augment Greedy Pull: no weapon effect.
- 2 Magnetize: `debuff-mag-magnetize` (vuln 1, unchanged). Augment Magnetized Discharge listed here (no weapon effect; debuff-only ability has no separate info entry).
- 3 Polarize: `debuff-mag-polarize` (armorStripFlat 400, unchanged; page "drained by up to 250 / 300 / 350 / 400"). Augment Counter Pulse listed here (no weapon effect).
- 4 Crush: `ability-mag-crush` (info) and NEW `debuff-mag-crush`, which hosts Fracturing Crush (armorStrip 0.75 x strength, cap 1; page "permanently lose 30% / 45% / 60% / 75% of their maximum Armor"). Replaces `augment-mag-fracturing-crush`. Armor strip needs an enemy target, so it cannot live in the self-target ability entry.
- Conflict resolved: Magnetize hold-cast angle 120 (page) vs 80 (module), Update 32.

## Mesa
- Passives: `passive-mesa-passive-sidearm-proficiency-fire-rate` (fr 0.15), `passive-mesa-passive-sidearm-proficiency-reload` (reload 0.25), unchanged.
- 1 Ballistic Battery: `ability-mesa-ballistic-battery` (info) now hosts Ballistic Bullseye (ccAbs 0.5, strength, own condition; replaces `augment-mesa-ballistic-bullseye`). Conflict resolved: max stored damage 5,000 page vs 1,600 module (Update 32).
- 2 Shooting Gallery (subsumable): `ability-mesa-shooting-gallery` base 0.25 strength, unchanged. Augment Muzzle Flash: no weapon effect.
- 3 Shatter Shield: NEW info. Augment Staggering Shield: no weapon effect.
- 4 Peacemaker: NEW info. Augment Mesa's Waltz: no weapon effect.

## Not found / notes
- No patch note for Koumei or Kullervo changes any modelled number.
- Ability and passive names for Limbo, Loki, Mag passives are descriptive labels (the wiki gives no passive names).
