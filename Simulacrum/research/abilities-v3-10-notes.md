# Abilities v3 batch 10 notes: Wisp, Wukong, Xaku, Yareli, Zephyr

Pages read: each ability page, each augment page, the frame's Patch_History, `Module_Ability_data(_stats)`, `Module_Mods_data`; passive pages `<Frame>/Abilities/Passive` were missing from the snapshot and were fetched (saved as `pages/<Frame>_Abilities_Passive.txt`). 26 entries, 20 abilities + 5 passives, 16 augments (8 with weapon effect: Fused Reservoir, Critical Surge, Primal Rage, Relentless Lost, Untime Rift, Merulina Guardian, Airburst Rounds, Jet Stream; 8 info only).

## Wisp
- [1] Reservoirs: `ability-wisp-reservoirs` (choice Haste/Shock/Vitality; Haste fr 0.3 ranged, attackSpeed 0.2 melee). Replaces the three v2 mote ids.
  - Augment Fused Reservoir: weapon effect yes (Haste values apply for any choice).
- [2] Wil-O-Wisp: `ability-wisp-wil-o-wisp`, info only.
- [3] Breach Surge: `ability-wisp-breach-surge` (new self host) + `ability-wisp-breach-surge-surge-sparks` (kept, enemy debuff).
  - Augment Critical Surge: weapon effect yes (host `ability-wisp-breach-surge`; folds `augment-wisp-critical-surge`).
- [4] Sol Gate: `ability-wisp-sol-gate-receives-universal-buffs` (info; renamed "Sol Gate").
  - Augment Cataclysmic Gate: no weapon effect (folds `augment-wisp-cataclysmic-gate`).
- Passive: `passive-wisp-passive` info only (new).
- No page/module conflicts: Reservoirs 20/20/30, Breach Surge multiplier 2x, spark 10%/100%/1.5x all agree. Wisp patch history only confirms Critical Surge (32.2: Primary, max 250%) and Breach Surge multiplier before cap (32.3).

## Wukong
- [1] Celestial Twin: `ability-wukong-celestial-twin` info. Augment Celestial Stomp: no weapon effect.
- [2] Cloud Walker: `ability-wukong-cloud-walker` info (new). Augment Enveloping Cloud: no weapon effect.
- [3] Defy: `ability-wukong-defy` info (new, subsumable). No augments.
- [4] Primal Fury: `ability-wukong-primal-fury` info + augment Primal Rage: weapon effect yes (cc 0.15 per kill, cap 1.5, Iron Staff only; folds `augment-wukong-primal-rage`). Patch 25.2 confirms 15% and 150% cap.
- Passive: `passive-wukong-primal-forces` info (page text: "300% Elemental Damage for 60 seconds"; bucket not stated, so not modelled).
- Not modelled discrepancies (no weapon effect): Defy min armor page 100 AP vs module 50 AP; Primal Fury staff damage page 300 vs module 250; no patch note.

## Xaku
- [1] Xata's Whisper: `ability-xaku-xatas-whisper` (extraHit:Void 0.26). No augments.
- [2] Grasp of Lohk: `ability-xaku-grasp-of-lohk` info (new). Augment Vampiric Grasp: no weapon effect.
- [3] The Lost: `debuff-xaku-the-lost-gaze` (Gaze armorStrip; Accuse and Deny described). Augment The Relentless Lost: weapon effect yes via `strength` 0.35 x 3 stacks (note: the engine treats it as general Ability Strength).
- [4] The Vast Untime: `debuff-xaku-the-vast-untime` (vuln:Void 0.5). Augment Untime Rift: weapon effect yes (second vuln:Void 0.5, folds `augment-xaku-untime-rift`).
- Passive: `passive-xaku-passive` info (new).
- Conflicts: slow cap resolved (update 40, page 95% right); Untime Rift 125% vs doubling unresolved. See conflicts file.

## Yareli
- [1] Sea Snares: `debuff-yareli-sea-snares` (vuln 1.0). No augments in the module. Conflict (unresolved): patch 32.2 says 200%, page says 100% at max.
- [2] Merulina: `ability-yareli-merulina` (new host). Augment Merulina Guardian: weapon effect yes (fr 2, reload 2, Secondary, 20 s; folds `augment-yareli-merulina-guardian`). Augment Loyal Merulina: no weapon effect (folds `augment-yareli-loyal-merulina`).
- [3] Aquablades: `ability-yareli-aquablades` info (new, subsumable). Augment Surging Blades: no weapon effect.
- [4] Riptide: `ability-yareli-riptide` info (new).
- Passive: `passive-yareli-passive-moving-secondary-crit` (cc 2, Secondary). Patch 32.2 added a 1 s grace delay (noted in condition).
- Not modelled discrepancies: Merulina redirect page 90% vs module 75%, Aquablades Slash page 750 vs module 75.

## Zephyr
- [1] Tail Wind: `ability-zephyr-tail-wind` info (new). Augment Target Fixation: no weapon effect.
- [2] Airburst: `ability-zephyr-airburst-receives-universal-buffs` (renamed). Augment Airburst Rounds: weapon effect yes (base 0.4 per enemy hit, cap 5, Secondary; patch 32.2 raised 25% to 40%, max still 500%; folds `augment-zephyr-airburst-rounds`).
- [3] Turbulence: `ability-zephyr-turbulence` (new). Augment Jet Stream: weapon effect yes, NEW: projSpeed +1.0 (strength-scaled). Movement speed +40% not modelled.
- [4] Tornado: `ability-zephyr-tornado` (cdMult 2). Augment Funnel Clouds: no weapon effect.
- Passive: `passive-zephyr-passive-airborne-critical-chance` (cc 1.5).
- Not modelled discrepancy: Tornado damage page 160 vs module 120.

## Removed
None. Every v2 id of these frames appears as an id or in a `replaces`.

## Could not find
Wukong Primal Forces damage bucket; whether Critical Surge's 250% cap scales with strength; the in-game Sea Snares vulnerability value.
