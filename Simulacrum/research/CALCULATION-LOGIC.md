# Simulacrum: how the damage calculation works, and where it differs from the wiki

Written for a Warframe player, not a programmer. Everything here was read from the code (`site/js/engine.js`, `site/js/rules.js`, `site/js/state.js`) and checked against the wiki copies in `research/wiki_raw/` and the page snapshot of 2026-12-08. No code or data was changed.

How to read it:

- Part 1 follows one shot from base damage to time to kill, step by step.
- Part 2 explains how a ticked buff (a mod, an ability, an arcane) turns into the numbers Part 1 uses.
- Part 3 is the one-page table of what adds and what multiplies.
- Part 4 is the review list: every place where the engine differs from the wiki, guesses, simplifies, or is unclear, ordered by impact. This is the part to go through together.

Notation: `+x%` is written as the fraction x/100 in formulas. "Pool" means a bucket of bonuses that are added together before they multiply anything else. Code locations are `file: function (lines)`.

---

## Part 1. The calculation in order

The engine computes the **average** shot (crits, multishot and status are expected values, not dice rolls). It runs once per change of the build. Two preparations come first.

**Preparation A: collecting pools.** Every ticked mod, riven row, buff and custom row is turned into a list of effects (Part 2). `aggregate` (engine.js 217-267) sorts them into pools by stat name (Part 3 lists them). Mods go first, in slot order; buffs follow. Order only matters for elements (step 3).

**Preparation B: the enemy.** `scaleEnemy` (engine.js 176-192) scales health, shields, armor and Overguard to the chosen level. Armor is clamped to 200..2700. Steel Path adds +100 levels and x2.5 health and shields, but not armor. Eximus use their own formulas. The curves are the wiki's Enemy Level Scaling formulas (checked, they match). Anarchs use the Murmur health curve (measured, FINDINGS E15), as do Sentients, Tau Sentients and Dazannah (the default curve).

### Step 1. Base damage

Formula: `B = sum of the attack's damage types` (after conversion) `+ progenitor element`; then `B' = B + flat base`, shared out in proportion to the types so the damage split never changes.

- Conversion (`convert:<Type>`, e.g. Exalted Blade): moves a fraction of each physical type to the new type, before any bonus is applied.
- Progenitor (Kuva/Tenet Lich or Sister weapons): the chosen element is added as a percent of the total base damage and is later treated as the weapon's innate element.
- Flat base damage: `flatBase` (Incarnon "+X base damage", Fragile Vanity). Added to the pool first, so Serration then multiplies it.
- Primary Plated Round: adds `0.15 x sqrt(5 x magazine)` as a percent into the base-damage pool.
- Switches: which attack is picked (Incarnon Form attacks are separate attacks); melee heavy and slide attacks are derived from the wiki's total with the normal attack's split.

Code: engine.js `calculate`, "1-2 base damage" (483-516).

### Step 2. Base multiplier and the "modded base" S

Formula: `S = B' x (1 + base%) + B x perStatusBonus`

- `base%` is one additive pool: Serration, Hornet Strike, Pressure Point, Amar's Contempt, Chroma's Vex Armor, the Helminth Invigoration "Primary Damage +250%", riven damage rows. A negative mod (Anemic Agility) subtracts in the same pool.
- `perStatusBonus` is Condition Overload and the Galvanized mods: `bonus per status type x number of different statuses on the enemy`. It is added to the **original** base B, so Serration does not multiply it. Separate multipliers (step 6) do not multiply it either (changed 2026-12-09), and it is 0 on area (AoE) attacks. In the Weapon view you can switch Condition Overload to "Separate multiplier": then it moves to step 6.
- The number of statuses ("unique statuses") comes from the Enemy view: typed by you, counted from the manual stacks, or estimated from the weapon in Auto mode.
- `S` ("modded base damage") is the number every elemental and physical bonus is measured against, and the scale for quantization.

Code: engine.js `calculate` (505-516).

### Step 3. Physical and elemental bonuses, and element combining

Formulas:

- Physical type: `value = B_type x (1 + physical bonus of that type) x (1 + base%)`. A physical mod does nothing if the weapon has none of that type.
- Element mod: `value = S x element%`. It uses the **full** modded base, so +90% Heat adds 0.9 x S.
- Combining: two different primary elements merge into the combined element (Heat + Cold = Blast, and so on). They are taken **in slot order** (mods in slots 1 to 8, then riven/buffs/arcanes in the order they are listed), and the weapon's innate element and the progenitor element go **last**. A second mod of an element that already sits in a pair only adds to that pair. An innate secondary element (Blast on an Ogris) never combines with mod elements.
- `elementAdd:<Type>` (Volt's Electric Shield, Fireball, Nourish) is a separate damage type that never combines with anything. It also uses S.
- Void and True are never combined. True damage ignores every enemy modifier later.
- Tau (Update 45): Tau from mods stays Tau unless an Impact, Puncture or Slash mod is also equipped. Then the first such mod in slot order turns **all** of that physical type (the weapon's own and the mod's) plus the mod Tau into Bind (Impact), Marrow (Puncture) or Rend (Slash), quantized as one type and neutral to every faction column. Measured on the U45 client: Impact 1000 + Rupture (+25%) + a Tau mod (+15%) hit a Grineer for 1406 (Bind 1250 + 156.25, no x1.5 on the Impact), Slash 1000 + Sawtooth Clip + Tau mod hit a Dazannah for 1406 (no x1.5 on the Tau), and without the physical mod the hits were 1656 and 1234. Marrow was not measured and follows the same rule. Bind, Marrow and Rend procs (pull, redirect, orbs) are not modelled.

Sources: Hellfire, Stormbringer, Infected Clip, Valence Formation (Lavos), Piercing Caliber (physical), Smite Infusion, Electric Shield (added).

Code: engine.js `combineElements` (55-77), `calculate` "3 physical and elemental" (518-538).

### Step 4. Quantization

Formula: for each damage type, `x = value / S`, then `Q(x) = sign(x) x floor(|x| x 32 + 0.5) / 32`, and `type damage = Q(x) x S`. The sum of the types is the "Arsenal total" (no faction).

- Switch: "Quantize" in the Weapon view (on by default).
- Effect: each type is rounded to the nearest 1/32 of S. A type under 1/64 of S disappears (the wiki's Nagantaka Prime Impact example).

Code: `quantize` (47), `calculate` "4 quantization" (540-544).

### Step 5. Faction

Formula: `F = 1 + faction%`, applied to every type, **after** quantization.

- One additive pool: Bane/Cleanse/Expel/Smite mods (only if the enemy's faction group matches: Kuva Grineer counts as Grineer, Corpus Amalgam as Corpus, Infested Deimos as Infested; Narmer, Corrupted and Techrot do not count; `faction:<X>` also matches the enemy's own damage-type column, so Kinbound's `faction:Tau Sentient` works against Tau Sentients, and one effect that names two factions counts once), riven faction rows, **Rhino's Roar (+50% x your strength)**, blessings. Unconditional sources (`faction`) work on every enemy.
- F is applied a second time to damage-over-time (step 17). That is the wiki's "double dip".

Code: engine.js `calculate` (546-548), `aggregate` (252-253), `BANE_GROUP` (39).

### Step 6. Separate multipliers

Formula: `sepMult = product of (1 + value) over every entry`. Each one multiplies on its own.

- Sources: Eclipse (solar), Parasitic Link, Overdriver, Lasting Purity, Power Throw, Spring-Loaded Broadhead, and Condition Overload when set to "Separate multiplier".
- Several copies of the same source (Overdriver pads) are raised to a power: `(1 + v)^pads`.

Code: engine.js (550-555); pad power in rules.js `expandEntry` (413-416).

### Step 7. Attack-kind multipliers and melee combo

- Heavy attack damage, slam damage, finisher damage: `kindMult = (1 + heavy%) x (1 + slam%) x (1 + finisher%)`, each only on that kind of attack. Finisher is the "Finisher" switch in the Weapon view.
- Melee combo: `combo multiplier = min(12, 1 + floor((hits + initial combo) / 20))`. You enter hits. Only **heavy attacks** use it; normal melee hits are not multiplied. Buffs that add combo multiplier (`combo`: Primary/Secondary Dexterity, Swift Momentum) add to it. A heavy attack's DPS is shown "as if the combo were kept".
- The same combo multiplier feeds `ccCombo` (Blood Rush) and `scCombo`, as `bonus x (combo multiplier - 1)`.

Code: `comboMultiplier` (79), `calculate` (427-430, 557-563, 687-689).

### Step 8. Status chance, then critical hit

Status chance is calculated first because some effects are derived from it.

- Status chance per projectile: `SC = ((weapon SC + baseSC) x (1 + sc + scCombo x (combo - 1)) + flat) x (1 + 10% x Tau stacks)`, where flat = `scAbs` + status-vulnerability on the target. Tau stacks (max 10) multiply the rolled chance (measured, FORMULAS F29); forced procs are not rolled and are not affected. It is not capped; above 100% the whole part always procs.
- Critical chance: `CC = (weapon CC + baseCC + derived) x (1 + cc + ccCombo x (combo - 1) + headshot-only ccWeakPoint + slide-only slideCC) x (body-hit multiplier) + ccAbs + (headshot-only ccAbsHeadshot) + Puncture stacks x 5%` (5 stacks, plus `punctureMaxStacks` extra stacks). The +5% per active stack, flat after the percent mods, is measured (FINDINGS E40); the cap and duration come from the U45 data (step 16).
  - Relative: Point Strike, Critical Delay, True Steel, Primary Acuity (weak point only), Blood Rush. All add together.
  - Flat after mods: Arcane Avenger, Covenant, Cat's Eye, Puncture "Weakened".
  - `ccSet` (Crystallize crystal hit) overrides everything.
  - Some effects derive one chance from the other (crit chance from status chance or the reverse), with a cap.
- Critical damage: `CD = Q(weapon CD + baseCD) x (1 + cd) x (product of cdMult) + cdAbs + Cold bonus + Doughty bonus`, with `Q(x) = floor(x x 4095 / 32 + 0.5) x 32 / 4095`: the game stores the base multiplier in steps of 32/4095, so 2.0 is 2.000488 and 1.5 is 1.500366 (measured, FORMULAS F2, FINDINGS E5/E17). A multiplier set by an effect (`set baseCD`) is stored the same way.
  - `cd`: Vital Sense, Organ Shatter; `cdMult`: Electric Shield "+100%", Absorb, Tornado (multiplies the whole modded value); `cdAbs`: Arcane Crepuscular +3.0x, Tenacious Bond.
  - Cold stacks add +0.1 for the first stack, +0.05 per further stack, +1.0 at 10 stacks. While Overguard is intact Cold holds at most 4 stacks (+0.25).
- Tiers: with `CC = 2.5`, the hit is a tier-2 crit 50% of the time and tier-3 crit 50% of the time. A hit of tier t multiplies damage by `1 + t x (CD - 1)`. The average is `1 + CCe x (CD - 1)` where `CCe = CC + tierUpChance x min(1, CC)` (Vigilante set: each piece 5% to raise a crit by one tier).
- Switches: Hit location (body or head), Aiming, Heavy/Slide attack.

Code: `critTable` (82-100), `calculate` (565-600).

### Step 9. Headshot and weak points

Formulas:

- Head multiplier: `HS = max(1, enemy head multiplier (3 by default) + weapon extra + 1.5 x (weakPoint bonus + "Extra weak point" field))`; then `x (1 + headshotMult)`. The head value is already 1.5 x the hit proxy's damage attenuation (3 = 1.5 x 2), and weak point damage adds to the attenuation, so it counts x1.5: Primary Acuity 3.5 on a head of 3 gives 1.5 x (2 + 3.5) = 8.25 (measured, FINDINGS E11/E31). The weapon's own extra headshot value (-2 on Arca Plasmor, Fulmin, Nataruk...) stays x1.
- Body hit: `hit factor = 1 + CCe x (CD - 1)`.
- Head hit with "Head crits" on: `HS x (1 + t x (2 x CD - 1))` per tier (the wiki's headshot critical formula); off: `HS x (1 + t x (CD - 1))`.
- `weakPoint` is Target Acquired, Primary/Pistol Acuity, Meticulous Aim: it adds 1.5 x its value to the 3x. `headshotMult` (Prowl) multiplies.
- Switches: Hit location, Head crits (Corpus humanoids and some body parts do not get head crits).

Code: engine.js (602-611), `critTable` (87).

### Step 10. Multishot

Formula: `ms = weapon ms x (1 + ms%)`; damage per shot is multiplied by `ms` (a fraction is a chance of one more projectile). Munitions Grit-style `multishotShotMult` makes only the extra shots stronger: `1 + (ms - 1) x (1 + bonus)`.

Code: engine.js (613-616).

### Step 11. Engagement: range, falloff, spread, recoil, hits that land

At distance 0 (the default) every projectile lands and nothing here changes a number. With a distance:

- Falloff: `f = 1 - R x clamp((d - start) / (end - start), 0, 1)`, with the ranges stretched by projectile speed mods (blast radius for explosions). It multiplies every type and the DoT seed. The additive Condition Overload part ignores falloff.
- Range: attacks past their range deal nothing; beam attacks get their range from Beam Range mods.
- Spread: the attack's min/max spread angle, shrunk by accuracy mods, gives a cone; the chance one pellet lands is `target radius / cone radius` (a choice in the Enemy view: "centre" or "even"). Special patterns exist for Veldt, Kohm, Tenora, Aksomati, Angstrum, Boar Prime and beams.
- Recoil drift: a number of degrees (class default or what you type) moves the reticle; the chance the reticle is on the target follows the same radius ratio. On by default in the page.
- Result: `hits expected` out of `ms` projectiles, which scales damage per shot and status procs. Shotguns and multishot hit-scan always keep one pellet on the reticle.

Code: engine.js 294-362 and 618-685 (`falloffFactor`, `hitChance`, `spreadPattern`, `recoilInfo`).

### Step 12. Extra hits

Formula (per projectile): `extra = extra% x (sum of the hit after base, element and faction) x F`. It is a separate damage instance with its own type: it does not combine with elements, does not change the status weights, and gets crit, headshot, separate multipliers, enemy modifiers and falloff like the main hit. `Weapon` extra hits copy the weapon's own types. Faction therefore appears twice, as on the wiki's Extra Hit page.

Sources: Xata's Whisper, Toxic Lash-style abilities, Exodia Force, Secondary Irradiate, Resupply.

Code: engine.js (705-738).

### Step 13. What the enemy does to each damage type

For each damage type of each projectile (engine.js 691-704, 738-748):

1. Faction column modifier (Damage Overview Table, as of the wiki's version 36): vulnerable x1.5, resistant x0.5. True ignores it. Two U45 columns are added (FORMULAS F46): Tau Sentient (Cold and Electricity x1.5, Toxin x0.5) and Dazannah (Impact and Tau x1.5, Radiation x0.5).
2. **Armor** (health only): `DR = 0.9 x sqrt(min(net, 2700) / 2700)`: the reduction stops at 90% from 2700 armor up (measured, FINDINGS E39). `DM = 1 - DR`. Each type keeps a minimum of 1.
   - `net = (armor - flat strip) x (1 - total strip) x (1 - Corrosive) x (1 - Heat)`.
   - total strip: ability/mod `armorStrip` added together, the Enemy view "Armor removed" field, and Corrosive Projection aura 18% per copy (max 4 copies). Clamped 0..100%.
   - Corrosive: 26% for the first stack, +6% each, 80% at 10 stacks (extra maximum stacks from Hydroid or Archon Emerald lift the cap to 100%). Heat: 50% when any Heat stack is present.
   - Slash damage over time ignores armor.
3. **Viral** multiplies health damage by `1 + (1 + 0.25 x (stacks - 1))`: x2 at one stack, x4.25 at ten. **Magnetic** does the same to shields and Overguard.
4. **Vulnerability** `V = (product of multiplicative vulnerabilities) x (1 + sum of additive ones) x (finisher-only vulnerability if Finisher is on)`, times `(1 + type-specific vulnerability)` for that type. It applies to health, shields and Overguard.
5. **Shields**: no armor; Toxin skips shields (goes to health).
6. **Overguard**: no armor and no faction modifier, Viral does not amplify it; Void does x1.5 to it. Status procs still apply while it is up (measured, FINDINGS E34); only Cold is held to 4 stacks while "Overguard intact" is on.

Sources of enemy-side numbers: Molecular Prime (x2), Sonar (x5 at 100% strength), Petrify, Magus Accelerant, Theorem Contagion, Corrosive Projection, Viral and Corrosive procs from the weapon.

### Step 14. Per shot

Formula: `per shot to health = (sum over types of the step 13 result) x sepMult x critHeadFactor x heavyComboMultiplier x kindMult x sniperCombo x shotFactor x (hits that land / ms)`.

Sniper combo (Sniper Rifle class only): a separate multiplier on the whole hit and on the procs it applies, chosen in the Enemy view's Engagement group: x1, x1.5 (default: the start of a string of hits) or x2 (after about 5 hits in a row; it falls back after about 6 s without a hit). Measured in FINDINGS E38.

The same is computed against Overguard and shields. The per-projectile value is the number shown as "per shot".

### Step 15. Fire rate, reload, DPS

- Fire rate: `modFR = weapon rate x (1 + fr + attackSpeed)` (attack speed applies to melee only). One additive pool.
- Effective rate by trigger: auto, held, spooled, semi = `modFR` (no 10/s cap since 2026-12-09); charge = `1 / (charge time / (1 + fr + chargeRate) + 1 / modFR)`; burst = `count / (1/modFR + (count - 1) x delay)`; melee = `modFR`; heavy melee = `(1 + fr + attackSpeed + windUpSpeed) / wind-up time`.
- Magazine: `round(mag x (1 + mag%)) + flat`. Shots per magazine: `mag / (ammo per shot x (1 - ammo efficiency))`, rounded up.
- Reload: `reload time / (1 + reload%)`; batteries recharge differently. After an empty magazine the next shot waits `1/modFR + reload time`.
- `burst DPS = per shot x rate`; `sustained DPS = burst x time shooting / (time shooting + reload)`. Incarnon Form attacks and "Count reloads" off have no reload gap.

Code: engine.js (753-794).

### Step 16. Status procs

Formulas:

- Procs per shot = `hits that land x SC + forced procs (+ slash on crit)`. The weapon data stores a shotgun's status chance per pellet: the chance for the whole shot divided by its pellets, the way the game data and PE+ list it (Hek 0.107 = 0.75 / 7). That is what the lab measured: 5 pellets at 1.0 for the shot gave about 1 proc per shot, not 5 (FINDINGS E35). Each extra pellet from multishot rolls the same per-pellet chance. Condition Overload per pellet inside one shot is not modelled (Review item 28).
- Type shares = each type's quantized damage divided by the total (enemy immunities removed; enemy weaknesses do not change shares). `Added elements` take part.
- Stacks on the enemy at steady state = `procs per second x duration`, capped by the stack limits (Impact 5, Puncture 5 plus `punctureMaxStacks`, Cold 10 (4 while Overguard is intact), Corrosive 10, Viral 10, Magnetic 10, Radiation 10, Gas 10, Blast 10, Tau 10). Blast stacks only count as a status on the enemy: every Blast proc detonates on its own (step 17). Duration = base (Slash 6 s, Impact 6 s, Puncture 10 s, Corrosive 8 s...) x (1 + status duration). Impact lasts 6 s (FORMULAS F44), not 1 s.
- Puncture: 5 stacks (plus `punctureMaxStacks` from Piercing Caliber, Bore, Auger Strike and Breach Loader) for 10 s. Taken from the U45 Puncture proc handler, `MaxStacks=5` and `Duration=10` (`_scratch\tau\openwf\pkgtext\all.txt` lines 5777416 and 5777453, with `MaxStacksWithOverguard=5` at 5777417 and the +5% crit chance per stack, `AVATAR_CRIT_CHANCE_VULNERABILITY` / `ADD`, at 5777436-5777439; FORMULAS F42). The lab agrees on the duration: the Puncture damage reduction lasted about 10 s (FINDINGS E45). The 6-7 s and 10 stacks of FINDINGS E40 were a maximum-likelihood fit of crit counts (medium confidence) that the data and E45 contradict, so they are not used.
- In **Auto** mode these steady-state stacks are fed back into step 13 and step 8 (two passes), and the number of statuses on the enemy feeds step 2. In **Manual** you type them.
- Forced procs (Resupply, Secondary Encumber, Arcsphere) ignore status chance. `enemyMinStacks` (Roar with Piercing Roar: 5 Puncture) raises the stacks to at least that.

Code: engine.js (795-822); state.js `solve`, `applyEstimate` (664-698).

### Step 17. Damage over time

Formula per proc: `tick = seed x (1 + faction) x C x M x (1 + faction)`, with `seed = S x average crit multiplier of the body hit x sepMult x falloff x sniperCombo`. There is no "+1": the in-game ticks match without it (FORMULAS F31; the +1 seen on displayed numbers is display rounding).

- Hunter Munitions bleeds come only from crits, so their seed uses the average multiplier of a crit hit (`E[1 + t x (CD - 1) | t >= 1]`) instead of the average of all hits: 0.35 x the full crit hit (measured, FINDINGS E36).

- `C = 0.35` for Slash, `0.5` for Heat, Electricity, Toxin, Gas.
- Blast is not a tick: every proc detonates on its own `1.5 s x (1 + status duration)` after its hit, for `0.3 x seed x (1 + faction) x status damage` (faction once). It is reduced by armor like the hit, it has no extra shield multiplier, and it carries the hit's sniper combo (measured, FINDINGS E38 and E40: 450 after a 1500 hit, 600 after a 2000 hit, 276 against 500 armor, 450 into shields; two procs 0.67 s apart detonate separately). Stacks never merge into a bigger blast on the target: the game data's 10-stack and death explosion (`DeathRadialPercentBaseDamage=3`, radius 5 m, all.txt 5777015-5777016) is radial and the handler sets `RadialDamageIgnoreSelf=1` (5776994), read as: it skips the target that holds the stacks. Not measured, so assumed: the 1.5 s delay grows with status duration like other procs, and procs beyond 10 live stacks still detonate (`ExplodeAtMaxStacks=1`, 5777004). The lab weapon was pure Blast, so it cannot show whether the 30% is of the modded base S (used here, like every other proc) or of the whole hit including damage that elemental mods add.
- `M = (1 + that element's bonus from mods and added elements) x (1 + status damage) x (1 + status damage of that type)` for Heat, Electricity, Toxin, Gas only; other types use status damage only. `statusDamageMult` buffs multiply on top.
- Number of ticks = `6 x (1 + status duration)`. Viral multiplies health ticks; vulnerability applies once to a tick (no double dip). Slash ignores armor, other DoT is reduced by it. Gas keeps at most 10 live instances.
- DoT is not quantized and does not use elemental/physical bonuses except the matching element.

Code: `dotTick` (195-202), `calculate` "12 DoT" (824-866).

### Step 18. Time to kill, shot by shot

The kill is simulated shot by shot (engine.js 868-955):

- Shot 1 leaves after the charge time, then every `1 / rate` seconds; after an empty magazine the next shot waits for the reload.
- Each shot carries its expected damage: first Overguard, then shields (Toxin skips them), then health. Damage that is not needed for one pool carries over to the next.
- DoT builds up: every shot that lands adds the procs of that shot, each spread evenly over its duration. The DoT rate therefore climbs toward the steady value over about one status duration, and a short fight only sees the part built so far.
- DoT ticks follow the same pools: Overguard first (no faction row, armor or Viral; Toxin does not bypass it), then shields (Slash, Heat, Electricity, Gas and Blast hit shields with the shield multipliers, Toxin skips them), then health (FINDINGS E14, E25, E34, E40).
- Blast: each proc is one instant hit of its detonation, 1.5 s x (1 + status duration) after the shot that applied it, on Overguard, then shields, then health (FINDINGS E38, E40). There is no 10-stack blast.
- Heat stacks share one timer: every Heat proc refreshes all Heat stacks still burning, so with steady fire the Heat damage keeps growing (FINDINGS E36). The steady-state Heat DoT DPS shown elsewhere does not include this growth; the time to kill does.
- Output: time to kill, shots to kill, reloads, and the trace text shown in the formula view. The limit is 1,000,000 shots or 100,000 s.
- In Auto mode the debuffs (armor strip from Corrosive and Heat, Viral, Magnetic, Puncture and Cold crit bonuses, unique status count) build up shot by shot: baseline stacks (enemyMinStacks) from the start plus the weapon's own procs alive at that time; Heat strips 0 / 15.9 / 29.3 / 40.5 / 50% over 2 s x (1 + status duration). Manual mode keeps the typed stacks from shot 1. Damage per shot and DPS stay steady-state. See Review items 1 and 2.

---

## Part 2. How a buff becomes numbers

Everything selectable (mods, abilities, arcanes, auras, Incarnon perks, Invigorations, decrees, blessings...) is an "entry". `expandEntry` (rules.js 349-431) turns one entry and its row state into effects `{stat, value}`. The effects are sorted into the pools of Part 3 by `aggregate`.

For one effect, the final value is:

```
value = base value
        x stacks (or per-status-type count, or per-metre count)
        x Ability Strength factor (if it scales with strength)
        x Amount slider (only if the entry has one)
        x override ratio (only if you typed an override)
        x mod rank factor (only for ranked entries)
```

then the cap, then the Incarnon multiplier, then the pad power, in that order.

### 2.1 Does the entry apply at all

1. Weapon scope: the entry's `appliesTo` (all, primary, secondary, melee, archgun, companion, rifle, shotgun, pistol, bow, sniper, beam, thrown, exalted...) is matched against the weapon. An `excludes` list can hide it. Amp, Operator, Exalted, Kitgun and Zaw only entries are grey (shown, not applied). Individual effects can have their own `appliesTo`: Total Eclipse's companion effect only works on a companion weapon. Mods also need the right weapon type and no incompatible tag; augments name their weapons.
2. The row must be ticked on. Entries come from the Buffs view; mods from slots.

Code: rules.js `weaponTokens`, `modFits`, `entryFit`, `effectFits` (60-142).

### 2.2 Choices

An entry can have `choices` (drop-downs). An effect with `when: {key: option}` applies only if the choice is that option (several keys must all match). Examples: Roar `version`: Warframe (+50% faction) or Helminth (+30%); Eclipse `mode`: Solar Eclipse (hold) or Lunar Eclipse (tap, no weapon effect); an option can also be written into the stat name (`element:{element}` for Valence Formation). If you never picked, the default option is used. The "Copy build" text lists every choice.

Code: rules.js `choiceOf`, `whenOk`, `resolveStat` (209-241).

### 2.3 Augments

An ability's augment mods are toggles inside the ability's box. An effect tagged `aug: "<key>"` exists only while that augment is on; `augOff: "<key>"` exists only while it is off (the augment replaces the base behaviour). An augment effect never inherits the entry's condition, stack limit or Amount slider; it carries its own. A choice can also be tied to an augment (Valence Formation's element). Augments with no weapon effect are listed but change nothing.

Code: rules.js `augOn`, `whenOk` (217-236); `analyze` (158-207).

### 2.4 Conditions

An effect or entry can carry a condition text. The engine switches it on automatically for four kinds, and by a manual per-row switch for everything else:

| Kind | Turned on by |
|---|---|
| aim | the Aiming switch in the Weapon view |
| heavy | the selected attack being a heavy attack |
| slam | the selected attack being a slam attack |
| slide | the selected attack being a slide attack |
| anything else ("on kill", "on headshot", "while linked", "on status") | the switch of that row, off by default |

A condition that is off removes the effect completely. The "Incarnon" and "Normal" modes of an effect work the same way: they depend on whether the selected attack is an Incarnon Form attack. `incarnonFormStats` (the Incarnon Form innate bonuses) only apply to a melee attack and when the row is on.

Code: rules.js `condKind`, `condActive` (146-154, 344-347), `expandEntry` (373-377).

### 2.5 Stacks

A stacking effect has a maximum and a label ("kills", "enemies hit", "Heat status effects"). The row shows a stack counter; the **default is the maximum** (1 for auras and shards, which are counted by copies). The value is multiplied by the count, never above the maximum. Special counters:

- `perStatusType`: multiplied by the number of different statuses on the enemy (Step 2).
- `perPunctureStatus`: Puncture stacks, 0..5.
- `perMeterRadiusLost`: a field in metres.
- `flat`: ignores stacks.
- Auras: copies of the same aura in the squad. "My Aura" and Coaction Drift change the weight of each copy: with Coaction Drift on you, every aura on you is x1.15, your own copy x1.15 more, allies who have it x1.15 on their copy. Power Donation is the -30% penalty copy; enemy auras only count Aura Strength.

Code: rules.js `analyze` (184-196), `stackCount` (317-322), `auraParts` (328-343).

### 2.6 Ability Strength

**Where your total comes from** (state.js `buildModel`, 638-645): `total strength = (base field + sum of every strength effect) x product of every strengthMult`. The base field in the Buffs view is 100% by default. Additive (`strength`): Intensify, Transient Fortitude, Blind Rage, Archon shards, the Invigoration "Ability Strength +200%". Multiplicative (`strengthMult`): Parasitic Link.

**Which effects scale** (`strengthScaled`, 252-255): an effect scales if its own scaling is `strength`, or it has no scaling of its own and the entry says `alsoScalesWith: strength`. Effects with scaling `none`, `duration`, `range`, `stacks`, `combo` do not. There are no Ability Duration or Range inputs, so duration- and range-scaling values are used exactly as the wiki lists them. `strength`, `strengthMult`, `strengthSelf` and `forcedProc:` effects never scale.

A scaling effect is `value x strength`. Examples: Roar 0.5 x 1.3 = +65% faction; Eclipse 2.0 x 1.3 = +260% (x3.6).

**Own, ally and caster:**

- **Own** (the default "Me"): the entry uses your total strength.
- **An entry's own `strengthMult` never scales its own values** (`casterStrength`, 261-277): its own factor is divided out before its numbers are scaled. Example: Parasitic Link's weapon-damage bonus uses your strength without Link's 1.25.
- **Ally** (the "Caster" switch on a row): the ally's strength is the row's "Caster strength" field (percent), or 100% if empty. None of your own strength mods apply to an ally's buff. This is how you model Roar cast by a teammate.
- **`strengthSelf`**: strength that only this entry's own effects get, added to the caster's strength (The Relentless Lost's +35% per stack applies to The Lost, not to your other abilities).
- **`scalesWhole`**: strength multiplies the whole factor, not only the bonus: `(1 + v x stacks) x strength - 1`. Sonar: x5 at 100%, x6.5 at 130%. Without it, Sonar would be `1 + 4 x 1.3 = x6.2`.

### 2.7 Caps

An effect may carry a `cap`. If `value > cap` the value is clipped to the cap. With `capScales` the cap itself is multiplied by the strength factor (a cap in the wiki's "at 100% strength" units).

### 2.8 The Amount slider

Entries marked `variable` (21 of them) get a 0..100% slider. It multiplies the base effects. Augment effects ignore it unless they are also marked `variable` (Rousing Plunder, Ballistic Bullseye, Champion's Blessing). Use it for buffs that vary in play (Redline, Covenant, Ballistic Battery, Metamorphosis Day-Form, Ripper's Wail).

### 2.9 Value override

A "Value override" field shows the entry's first effect value as the placeholder (its "headline"). If you type a number, it is the in-game value (already at the caster's strength): every effect in the same group (the base effects, or that one augment's effects) is multiplied by `typed / (headline x caster strength)`, so the headline comes out as typed (changed 2026-12-09; before, the strength factor was applied on top). For entries flagged as multiplier entries (Overdriver) the field is "In-game multiplier": you type what the game shows on the buff icon (for example 1.25), and that is used as the final per-pad number with no further strength scaling.

### 2.10 Mod rank

A mod or arcane with a stored rank scales every effect by `(rank + 1) / (max rank + 1)`. No rank stored means max rank (factor 1). The factor applies to all effects of that entry, including ones that in the game do not scale with rank.

### 2.11 Special cases

- **Riven rows**: percent traits `value/100`; "x1.45" faction traits are entered as 1.45 and stored as 0.45; Weapon Recoil is inverted (negative is the good one); fire rate counts x2 on bows; melee crit chance counts x2 on heavy attacks.
- **Custom rows**: any pool from the Part 3 table, as `value/100`.
- **Overdriver pads**: with the stacking switch on, `(1 + value)^pads`.
- **Condition Overload** is flagged so the Weapon view can switch it between additive and separate.
- **Invigorations** (source `invigoration`, one Helminth entry): two choices, Offense and Utility. Offense picks the stat: Primary/Secondary/Melee Damage +250% go into the `base` pool; Primary/Secondary/Melee Crit Chance +200% go into `cc`; Ability Strength +200% adds to `strength`; Reload Speed +75% to `reload`. They are always `scaling: none` (not scaled by strength) and never get a Caster or ally strength. Each applies only to the matching weapon slot.

---

## Part 3. Stacking buckets at a glance

"Adds" means the percentages are summed, then multiplied once. "Multiplies" means each source is its own factor.

| Bucket (stat names) | How it combines | Examples |
|---|---|---|
| Base damage (`base`) | Adds, one pool, multiplies the base | Serration, Hornet Strike, Pressure Point, Vex Armor, Invigoration damage |
| Flat base damage (`flatBase`) | Adds a number before the pool | Incarnon "+X base damage" |
| Per-status damage (`coPerStatus`) | Adds to the original base, per status type; not multiplied by the base pool | Condition Overload, Galvanized mods |
| Physical (`physical:<Type>`) | Adds per type; only on types the weapon has | Piercing Caliber, Fanged Fusillade, Maim |
| Element mods (`element:<Type>`) | Adds per element, then combine by slot order; uses full modded base | Hellfire, Cryo Rounds, Stormbringer, Valence Formation |
| Added element (`elementAdd:<Type>`) | Own damage type, never combines | Electric Shield, Smite Infusion, Nourish |
| Faction (`faction`, `faction:<Group or column>`) | Adds, one pool; applies twice to DoT | Bane of Grineer, Primed Bane, Roar, rivens, Kinbound |
| Separate multiplier (`mult`) | Multiplies, each source separately | Eclipse, Parasitic Link, Overdriver, Lasting Purity |
| Heavy / slam / finisher (`heavyDamage`, `slamDamage`, `finisherDamage`) | Adds within the kind; multiplies the rest; only on that attack | Killing Blow, Finishing Touch, Covert Lethality |
| Melee combo (`combo`, `initialCombo`) | Added to the combo counter / multiplier; heavy attacks only | Dexterity arcanes, Swift Momentum, Ready Steel |
| Crit chance (`cc`, `ccCombo`, `ccWeakPoint`, `slideCC`) | Adds, relative to base chance | Point Strike, Blood Rush, Primary Acuity |
| Base crit chance (`baseCC`) | Adds to the weapon's base before the pool | Incarnon "+X% base crit chance" |
| Body-hit crit multiplier (`ccBodyshotMult`) | Multiplies the modded chance on body hits | few sources |
| Flat crit chance (`ccAbs`, `ccAbsHeadshot`) | Adds after the relative pool | Arcane Avenger, Covenant, Cat's Eye |
| Set crit chance (`ccSet`) | Overrides everything | Crystallize crystal hit |
| Crit damage (`cd`, `baseCD`) | Adds, relative to the base multiplier | Vital Sense, Organ Shatter |
| Crit damage multiplier (`cdMult`) | Multiplies the modded value | Electric Shield, Absorb, Tornado |
| Flat crit damage (`cdAbs`) | Adds to the final value | Arcane Crepuscular, Tenacious Bond |
| Tier-up (`critTierUp`) | Chance to upgrade a crit by one tier | Vigilante set |
| Status chance (`sc`, `baseSC`, `scCombo`) | Adds, relative | Rifle Aptitude, Malignant Force |
| Flat status chance (`scAbs`, `statusVuln`) | Adds after | Shroud of Dynar |
| Tau stacks | Multiply the rolled status chance, 1 + 10% per stack | Tau procs |
| Status duration / status damage | Adds; `statusDamage:<Type>` is its own factor; `statusDamageMult` multiplies | Elementalist mods, Final Verse |
| Multishot (`ms`) | Adds, one pool | Split Chamber, Galvanized Chamber |
| Headshot (`weakPoint`) | Adds 1.5 x its value to the 3x | Target Acquired, Primary Acuity |
| Headshot damage (`headshotMult`) | Multiplies the head multiplier | Prowl |
| Fire rate, attack speed (`fr`, `attackSpeed`) | Adds, one pool for melee | Speed Trigger, Fury, Volt Speed |
| Reload, magazine (`reload`, `mag`, `magFlat`) | Adds; flat magazine added after the percent | Fast Hands, Stinging Truth |
| Engagement (`accuracy`, `projSpeed`, `blastRadius`, `recoil`, `beamRange`, `punchThrough`) | Each adds | Directed Convergence, Blast radius mods |
| Vulnerability (`vuln`) | Multiplies, each source | Molecular Prime, Magnetize, Sonar |
| Additive vulnerability (`vulnAdd`) | Adds into one group, then multiplies | Petrify, Containment Wall, Jade |
| Type vulnerability (`vuln:<Type>`) | Adds within the type, multiplies the rest | Magus Accelerant (Heat), Vast Untime (Void) |
| Finisher vulnerability (`vuln:Finisher`) | Multiplies, only with Finisher on | Lull, Savage Silence |
| Armor strip (`armorStrip`) | Adds (percent of total), clamped 0..100% | Corrosive Projection, Sonic Boom |
| Flat armor strip (`armorStripFlat`) | Subtracts before the percent | Shattering Impact |
| Corrosive, Heat armor strip | Multiply (each takes a share of what is left) | procs |
| Viral, Magnetic | Multiply health / shields | procs |
| Ability Strength (`strength`, `strengthMult`, `strengthSelf`) | `strength` adds, `strengthMult` multiplies the sum, `strengthSelf` only for its own entry | Intensify, Parasitic Link |
| Extra hits (`extraHit:<Type>`) | Adds per type; separate damage instance | Xata's Whisper |

---

## Part 4. Review list

Ordered by impact, high first. Each item: what the engine does, what the wiki says, the impact, a suggested decision. "(a)" differs from the wiki, "(b)" is an assumption the wiki does not state, "(c)" simplifies, "(d)" is ambiguous. Impact is for the numbers a typical build shows, not a worst case.

Count: **5 high, 12 medium, 11 low (28 items).** Items 27 and 28 (added 2026-12-10) are at the end.

### HIGH

**1. (c) Enemy debuffs act at their full strength from the first shot.**
FIXED (2026-12-09): the kill simulation now builds the enemy's debuffs up shot by shot in Auto mode (baseline stacks from the start, the weapon's own procs alive for their duration, fractional stacks interpolated, per-state damage memoized); damage per shot, DPS and the other numbers stay steady-state. (engine.js `calculate` kill block, `opts.lite`, `lerpStacks`; `model.enemy.auto` in state.js.)

Engine: armor strip from Corrosive, Viral, Magnetic, Heat, Puncture crit bonus, Cold crit bonus, Tau and the "unique status count" are fixed numbers for the whole fight (steps 13 and 8). In Auto mode they are the steady-state average of the weapon's own procs (`procs per second x duration`, rounded), so they are present before the first proc has even landed. Only DoT ramps up (step 18).
Wiki: the Status Effect page gives per-proc stack rules and durations. It says nothing about a ramp, but stacks obviously build one proc at a time.
Impact: high on short kills and low-level enemies. Example: 10 shots/s, 30% status chance, Viral is half the damage. Steady state is 1.5 procs/s x 6 s = 9 stacks, so health takes x4.0 from shot 1. In the game the first second is x1 to x2. A 2-second kill is understated by close to a factor 2. For a 30-second fight it is a few percent.
Decision: (1) accept and label it "steady-state debuffs" in the result; or (2) apply the same ramp used for DoT to Viral/Corrosive/Magnetic/Heat in the kill simulation. Option 2 is a bigger change in `calculate` step 18.

**2. (a) Heat takes the full 50% of armor as soon as there is one Heat stack.**
FIXED (2026-12-09): in the kill simulation the Heat armor strip ramps 0 / 15.9 / 29.3 / 40.5 / 50% at steps of 0.5 s x (1 + status duration) after the first Heat proc (expected value over the chance each shot landed it; wiki Damage/Heat Damage, Armor Stripping). The steady-state numbers keep 50%. The 6 s decay after Heat lapses is not modelled (the strip restarts at the next proc). (engine.js `heatRampStrip`.)

Engine: `heatStrip = 0.5` whenever `heat stacks > 0`, then multiplied with Corrosive (engine.js 462, 464). In Auto mode any weapon that averages 0.5 Heat stack counts.
Wiki: Status Effect, Heat: "gradually stripping up to 50% Armor". Armor page: "remove 50% of a target's current armor amount temporarily".
Impact: high against capped armor. At armor 2700 (a level 100 Grineer), no strip gives 90% reduction (x0.10 damage taken); the full 50% gives `0.9 x sqrt(0.5) = 63.6%` (x0.364). That is 3.6 times the health damage from a single Heat proc.
Decision: ask what "gradually" means (probably a per-second slide to 50%); until known, scale the Heat strip by stacks or by time since the first Heat proc, or label it "up to 50%".

**3. (a) Separate multipliers (Eclipse, Parasitic Link, Overdriver...) also multiply the additive Condition Overload bonus.**
FIXED (2026-12-09): The per-status share of S (Condition Overload additive, Galvanized-style) is no longer multiplied by separate multipliers: every type gets coShare + (1 - coShare) x sepMult, where coShare = (B x coBonus) / S. Wiki example 100 x 1.5 + 100 x 0.8 = 230. The trace says it. Separate Condition Overload mode is unchanged. (engine.js `calculate`: coShare, sepEff.)

Engine: the Condition Overload term is inside S (step 2) and `sepMult` multiplies the whole of S later (engine.js 513, 743). Switching Condition Overload to "Separate multiplier" is a different formula, not a fix.
Wiki: Parasitic Link: "Damage bonus does not affect the damage gained from additive Condition Overload sources." Eclipse: "Base damage is multiplied separately and then added together." (The Condition Overload mechanic page itself is not in the snapshot.)
Impact: high for melee Condition Overload builds with Eclipse or Link. Example: base 100, base mods +200%, CO +80% x 3 statuses = +240%, Eclipse x3. Engine: `(100 x 3 + 100 x 2.4) x 3 = 1620`. Wiki reading: `100 x 3 x 3 + 100 x 2.4 = 1140`. The engine is 42% too high. With one status it is 16%.
Decision: take the additive CO (and Galvanized-style per-status bonus) out of S for `mult` entries: `final = (B' x (1 + base%)) x sepMult + B x coBonus`, then crit, head and faction on the sum. Check the Condition Overload page first for which multipliers it excludes (Eclipse and Link are stated; crit and headshot clearly do apply).

**4. (b) The DoT seed includes separate multipliers and excludes headshot, heavy-attack and slam/finisher multipliers.**
FIXED (2026-12-09): Not changed, but now marked "assumed" in the DoT trace and in the Weapon view status note: separate multipliers count in the seed, headshot, heavy-attack, slam and finisher multipliers do not.

Engine: `seed = S x average body crit x sepMult x falloff` (engine.js 825); the trace says "(assumed; headshot excluded)". Combo multiplier, heavy/slam/finisher multipliers and the head multiplier are not in the seed.
Wiki: Damage Calculation: "A proc is calculated from the attack's modded base damage". Critical DoTs use the crit multiplier of the hit. Nothing on Eclipse, headshots or heavy attacks.
Impact: high for DoT builds. If Eclipse does not count, every Slash/Heat/Toxin tick is 3x too high. If a heavy attack's combo multiplier does count, a x6 heavy attack's bleeds are 6x too low. Both can swing a DoT-heavy TTK by a factor.
Decision: test in the game (Simulacrum, one Slash proc, with and without Eclipse, and with a heavy attack at combo x1 and x6), then fix `seedBase`. Until then show the DoT with a note.

**5. (c) Melee DPS is `per hit x listed attack speed`; stance combos and animation lengths are not modelled.**
Engine: melee rate = weapon attack speed x (1 + attack speed mods) (engine.js 754-760; the trace says so). Heavy attacks use `(1 + speed + wind-up speed) / wind-up time` and ignore the swing.
Wiki: Damage Calculation: "Average DPS = Avg Hit x Modded Attack Speed / Base Combo Length" with the stance's combo multiplier and combo length. Attack Speed: "Karyst's actual speed is faster than the Fragor's", although both list 0.8. It also says attack speed does not shorten the wind-up of a heavy attack.
Impact: high for absolute melee DPS and time to kill. Weapons with the same listed speed can differ by 2x in real hits per second, and a stance's average combo multiplier changes damage per hit. The comparison between mods on the same weapon is fine; weapon-to-weapon comparison and kill times are not.
Decision: either label melee DPS as "hit x listed speed" and keep per-hit as the headline, or add per-class animation length and a stance choice (needs new data).

FIXED (2026-12-09): the Weapon view has a Stance and a Combo choice for melee weapons (data/stances.json). With a combo that has a length, hits per second = modded attack speed x hits / combo length (the length is at attack speed 1), the average hit = direct damage multiplier / hits, the physical combo bonuses (damage-weighted per type) are included (the wiki formula leaves them out), and forced Bleed, Slash and Puncture procs of the combo hits feed the status and DoT steps (instead of the wiki's flat x2.1). Damage per hit and the arsenal numbers stay a hit at 100%. Heavy, slide, slam and Incarnon attacks, combos without a length, weapons without stance data and arch-melee keep "hit x listed attack speed". Lengths are approximate (wiki: precise to the tenths place). (engine.js `comboNumbers`, `calculate`: `ST`, `stAvg`, `hpK`; rules.js stance helpers; state.js `S.melee`.)

### MEDIUM

**6. (a) Type-specific vulnerabilities (Magus Accelerant, Magus Destruct, Theorem Contagion) multiply the additive group instead of joining it.**
FIXED (2026-12-09): Magus Accelerant, Magus Destruct and Theorem Contagion are now `vulnAdd:<Type>`: the additive group factor for that type is `1 + vulnAdd + vulnAdd:<Type>`. Vast Untime, Hakchum and `vuln:Finisher` stay multiplicative. (engine.js `aggregate`, `vulnOf`; arcanes.json.)

Engine: `vulnOf(type) = vulnAll x (1 + type vulnerability)`, where `vulnAll` already contains `(1 + additive group)` (engine.js 466-472).
Wiki (Damage Vulnerability): these three "stack additively" with Petrify, Containment Wall, Atomi-Barrage, Jade and Prey of Dynar.
Impact: medium. Heat damage with Petrify +50% and Magus Accelerant +65%: wiki `1 + 0.5 + 0.65 = 2.15`; engine `1.5 x 1.65 = 2.475` (+15%). Larger with Theorem Contagion (+200% per stack).
Decision: put `vuln:Heat` from those three sources into the additive group for that type. Vast Untime, Hakchum and Finisher vulnerabilities are not in the additive list and stay multiplicative.

**7. (c) Blast only deals its 1.5-second expiry hit; detonation is missing.**
REPLACED (2026-12-10) by the lab measurement: every Blast proc detonates on its own 1.5 s after its hit for 30% of the seed (the modded base; the U45 lab showed Impact 1000 + Cryo + Hellfire hitting a Grineer for 1813 with 300 detonations, so it is not 30% of the whole hit), armor-reduced like the hit, with no shield multiplier and with the sniper combo (FINDINGS E38, E40). The 10-stack detonation below is removed: the data's 10-stack and death explosion is radial and skips the target holding the stacks (`RadialDamageIgnoreSelf=1`). `blastDetonation` is gone; steady state is one detonation per proc, and the kill simulation fires each proc's detonation at its own time. See step 17.
FIXED (2026-12-09): Blast now detonates: 10 live stacks combine into one blast of 3 x the sum of their damage, applied to the target (the two wiki pages disagree on whether the main target takes it; the trace says so). Steady state uses the expected share of procs that end in a detonation (`blastDetonation`, Poisson procs assumed); the kill simulation tracks live Blast stacks, expiry hits (0.3 x) and detonations over time. A death detonation does not change the kill time and is not counted.

Engine: one `0.3 x seed x (1 + faction)` per proc; no detonation (engine.js 834, 840).
Wiki: Status Effect: "On maximum 10 stacks or when the target dies, premature detonation occurs". Damage Calculation (newer text): the stacks combine into one 5 m blast of 3 x the sum of their damage; at 10 stacks, or on death. The older Status page says the extra damage does not hit the initial target.
Impact: medium for Blast builds (a detonation is up to 10x the expiry hit of one stack), low otherwise. The two wiki texts disagree on whether the main target is hit.
Decision: model the 3x detonation at 10 stacks and at the kill, or document "Blast = expiry only".

**8. (a) Head hits are allowed on area-of-effect attacks.**
FIXED (2026-12-09): An attack with `shotType: AoE` is a body hit whatever Hit location says: head multiplier 1, no `ccWeakPoint` / `ccAbsHeadshot` / headshot crit bonus. The trace says so when Hit location is Head. (engine.js `calculate`: isAoE.)

Engine: the head multiplier applies whenever Hit location is "Head", including attacks of shot type AoE (engine.js 603-610).
Wiki: Damage Calculation: "AoE damage also cannot headshot."
Impact: medium, only when an AoE attack is selected with Head on (Ogris, Kuva Bramma explosions, Torid cloud): x3 or more too high. Edge: a 1x head body part with "Head crits" on still gets the +2x headshot crit bonus in the engine, which the wiki denies.
Decision: force the head multiplier to 1 (and no head crits) on AoE attacks.

**9. (d) Invigoration crit chance bonuses are added like Point Strike.**
SETTLED (2026-12-09): kept additive. On the Helminth page Secondary and Melee Crit Chance carry the "additively stacks" mark; Primary's missing mark looks like an editing slip.
Engine: Primary/Secondary/Melee Crit Chance +200% go into the `cc` pool (additive with mods).
Wiki (Helminth): the buff list marks Damage, Strength, Reload and others as "Additively stacks with bonuses of the same type"; the Crit Chance lines carry no such mark.
Impact: medium. Base 20% crit, Point Strike +150% and Invigoration +200%. Engine (additive): `0.2 x (1 + 1.5 + 2) = 90%`. If multiplicative: `0.2 x 2.5 x 3 = 150%`.
Decision: ask the wiki editors or test in the game. The description in `buffs.json` says "crit chance like Point Strike", so it was a deliberate reading, but the wiki marker suggests otherwise.

**10. (d) A typed value override is multiplied by Ability Strength again.**
FIXED (2026-12-09): The typed number is the in-game value: the override factor is typed / (headline x caster strength) (scalesWhole headlines handled), so the headline comes out as typed. The field is labelled "Value override (as shown in game)" and its placeholder shows the value at the caster strength. (rules.js `expandEntry`, `headlineShown`; views/buffs.js.)

Engine: a percent override replaces the headline value at 100% strength, then the strength factor is applied (rules.js 363, 401). A multiplier override ("In-game multiplier") is final.
Wiki: no rule. The in-game icon shows the strength-scaled number.
Impact: medium, only for people who type what the icon shows into a strength-scaling percent entry (a 130% strength player types the shown +65% Roar, gets +84.5%).
Decision: say in the field label "at 100% strength", or make every override final.

**11. (b) Stack counters default to the maximum.**
Engine: every stacking entry starts at its maximum stack count (1 for auras and shards).
Wiki: no default. Examples: Arcane Hot Shot 50 stacks = +300% crit chance; Cascadia Flare 40 stacks.
Impact: medium. A buff ticked "on" assumes the best case. Fine for an optimiser, misleading as a "what I get normally".
Decision: keep, but show the stack count next to the buff in the summary; or default to half.

**12. (a) Parasitic Link's strength bonus does not scale with strength.**
FIXED (2026-12-09): `strengthMult` effects flagged `scalesWithStrength` (Parasitic Link) are worth `1 + v x (base + additive strength)`; `casterStrength` removes the entry's own factor the same way. At 145%: 1.45 x (1 + 0.25 x 1.45) = 1.976. (rules.js `strengthFrom`, `casterStrength`; abilities-v3-6.json.)

Engine: total strength `= (1 + add) x (1 + 0.25)` (`strengthMult` is a plain multiplier).
Wiki (Parasitic Link): "Modified Strength Bonus = Strength Bonus x (1 + Ability Strength)", total `1.45 x (1 + 0.3625)`.
Impact: medium for Nidus' other strength-scaling buffs. At 145% strength: wiki `1.45 x 1.3625 = 1.976`; engine `1.45 x 1.25 = 1.8125` (-8%). Link's own damage bonus is already correct.
Decision: for `strengthMult` effects that the wiki says scale with strength (Link only, as far as known), use `(1 + v x (1 + strength))`.

**13. (b) Recoil drift degrees are assumed.**
FIXED (2026-12-09): Not changed, now marked "assumed" in the recoil trace and in the Enemy view (field label "Recoil drift (degrees assumed)").

Engine: the wiki names a recoil tier per weapon but gives no degrees; engine.js 369 and 403 assign 0.25 / 0.5 / 1 / 1.5 / 2 degrees by tier and class defaults when none is listed. The engine says "ASSUMED". The Recoil switch is on by default in the page.
Wiki: Recoil page (listed in the code comment): tiers only.
Impact: medium, only at distance above 0. A Hek (1.5 deg) at 30 m: reticle drift radius 0.79 m against a 0.5 m target: only 64% of the aimed pellet lands. Rifles at 0.5 deg are barely affected under 50 m.
Decision: keep it off by default, or keep on and show "assumed" in the result.

**14. (b) Pellet distribution inside the spread cone is a guess.**
FIXED (2026-12-09): Not changed, now marked "assumed" in the spread trace and in the Enemy view (field label "Pellet distribution (assumed)").

Engine: "centre" (default): pellets bunch toward the middle, hit chance `r / c`. "even": `(r / c)^2`. The wiki: only "random trajectories within the spread cone".
Impact: medium for shotguns at range. With `r / c = 0.5`, centre gives 50% of pellets, even gives 25%.
Decision: keep the switch; consider labelling the default as an assumption in the Enemy view.

**15. (c) Incarnon Form has no reload and no charge limit.**
Engine: attacks with `incarnonCharges` skip the reload gap (burst = sustained) and are not limited to the number of charges (engine.js 784).
Wiki (Damage Calculation): "For Incarnon Form, use Max Incarnon Charge. Ammo Cost is 1 per shot."
Impact: medium for kill times that need more shots than the Incarnon charges.
Decision: cap the shots at max charge and add the cost to leave and re-enter the form, or state it.

**16. (c) The melee combo counter is "number of hits" and nothing else.**
Engine: `x = 1 + floor((hits + initial combo) / 20)`, up to 12.
Wiki (Melee Combo): combo points follow the stance attack's damage multiplier and Additional Combo Count Chance; Venka Prime reaches 13x and Dex Nikana ties its step to 11 hits.
Impact: medium for heavy-attack builds, which depend on the number being right. The user types the count they expect.
Decision: label the field "combo count", not "hits".

### LOW

**17. (a) Semi-automatic weapons are capped at 10 shots per second.**
FIXED (2026-12-09): The 10 shots/s cap is removed; the trace says the wiki assumes the player reaches the modded fire rate.

Engine: `eff = min(modFR, 10)` for semi triggers.
Wiki: "we assume the player is able to achieve the modded Fire Rate" for Semi and Duplex triggers.
Impact: low. Only weapons whose modded rate exceeds 10/s (fast semi pistols with large fire rate mods) lose the excess.
Decision: keep the cap but name it in the result, or follow the wiki.

**18. (a) Cold and Puncture crit bonuses apply to every attack.**
FIXED (2026-12-09): No Puncture flat crit chance and no Cold crit damage on `shotType: AoE` attacks. The +1.0 at 10 Cold stacks is kept, and the trace says it is the frozen state (3 seconds).

Engine: Puncture +5% per stack flat crit chance and Cold +0.1..+0.5 crit multiplier, and +1.0 at 10 stacks, for all attacks and always.
Wiki: both "do not apply to area of effect damage"; the +1.0 at ten Cold stacks lasts "for 3 seconds" (frozen solid).
Impact: low (+0.5 on a 2.4 crit multiplier lifts a crit hit by about 20%); the +1.0 case is overstated.
Decision: skip them on AoE attacks; apply +1.0 only as a proportion of time.

**19. (a) Condition Overload applies to area-of-effect hits.**
FIXED (2026-12-09): The per-status bonus (additive and separate Condition Overload, Galvanized-style) is 0 on `shotType: AoE` attacks; the trace says so.

Wiki (Damage Calculation): "bonuses that only affect direct hit and not AoE such as Condition Overload".
Impact: low (only AoE attacks with Condition Overload). Decision: ignore the CO term on `shotType: AoE`.

**20. (a) Several buffing fields can stack.**
Engine: Electric Shield, Conductive Sphere, and others add together when ticked.
Wiki (Buffing Fields): a field "will prevent the projectile from receiving benefits of buffing fields from other sources".
Impact: low (rare combination). Decision: warn when two fields are ticked.

**21. (b) Small rules the checked wiki pages do not state.**
Overguard: Void does x1.5, no faction modifier, no armor (engine.js 702). Flat armor strip is subtracted before the percent strips (464). The minimum damage of 1 per type is applied before crit and multishot (698). Damage that overflows from a depleted pool carries into the next (kill simulation). The progenitor element is a percent of the base damage and multiplied by base mods (503). None is flagged as assumed in the code.
Impact: low each. Decision: mark them in the trace as "assumed", or check the Overguard, Armor and Kuva Lich pages.

**22. (b) Beam Range: percent first, then flat metres.**
Engine: `range = base x (1 + percent) + flat` ("ASSUMED", engine.js 637). Wiki: states both kinds of mod, not the order.
Impact: low (affects whether a beam reaches a far target). Decision: keep.

**23. (c) Quantization details.**
Engine: scale = S (the modded base). The wiki page has an open "Conflicting info" note on whether Serration changes the scale. The base critical multiplier is also quantized in the game (`4095/32` steps): FIXED (2026-12-10), the engine stores it the same way (step 8). Impact: under 1.5% on any type, under 0.1% on crit. Decision: keep, note in the trace.

**24. (c) DoT detail.**
FIXED (2026-12-10): the "+1" is gone (the game's ticks match without it). Before: the engine added the "+1" to every proc; the wiki adds it once per consolidated tick (Heat, Electricity and Gas pool the active seeds; Slash and Toxin tick separately). Engine spreads each proc evenly over its duration instead of discrete one-second ticks.
Impact: low (the +1 matters only for seeds under about 100; the spread shifts a few hundred milliseconds). Decision: keep.

**25. (c) Duration and range have no input; mod rank is linear.**
Engine: effects with scaling `duration` or `range` use their wiki value; every ranked entry scales by `(rank + 1) / (max rank + 1)`.
Impact: low (few weapon-relevant effects scale with those). Decision: keep; add a note in the Buffs view.

**26. (d) "On headshot" buffs are separate switches.**
FIXED (2026-12-09): Conditions whose text says headshot, head shot or weak point (not "non-weak point", not "not a weak point") are now the kind `head`: on automatically while Hit location is Head (and the attack is not AoE), like Aiming. The toggle label says "(also automatic with Hit location Head)". (rules.js `condKind`, `AUTO_LABEL`; state.js `buildCtx`.)

Engine: conditions other than aim, heavy, slam and slide are row switches. They are not tied to the Hit location setting, so ticking a headshot-only buff without choosing Head does nothing wrong, but the user must set both. Exceptions: `ccWeakPoint` and `ccAbsHeadshot` follow the Hit location automatically.
Impact: low. Decision: link "on headshot / weak point" conditions to Hit location.

### Added 2026-12-10 (lab findings that are not modelled)

**27. (c) MEDIUM. Enemy shield gating: a shield-breaking hit passes its whole overflow to health on every enemy.**
Engine: damage left over when the shields break goes to health in full, for every enemy (kill simulation).
Lab (FINDINGS E16, E16b): units whose damage controller has `EnableShieldGating=1` pass only 5% of the overflow of a shield-breaking body hit; a head hit passes the hit minus the shields (an extra -100 on the Corpus Crewman and Techrot). Later hits are full; there is no invulnerability window. Grineer, Techrot and Amalgams do not gate.
Why not modelled: `site/data/enemies.json` has no gating flag. The flag sits in the client's damage-controller metadata, PE+ does not export it, and it is inherited through controller parents that the metadata dump does not record (E16b: Fusion Moa, Anti Moa and the Detron Crewman gate without the flag in their own file; the Corpus melee crewman does not). A faction rule ("Corpus gates") would be wrong for the measured exceptions.
Impact: one breaking body hit against a gating unit loses up to 95% of its overflow. High for one-shot burst against shielded Corpus infantry and robots, low for sustained fire.
Decision: add a per-enemy flag once a list resolved through the parent chain exists.

**28. (c) LOW. Condition Overload per pellet inside one shot.**
Engine: every pellet of a shot uses the number of statuses on the enemy before the shot.
Lab (FINDINGS E35): the pellets of one shot are applied one after another; once an early pellet procs, the later pellets of the same shot get the Condition Overload bonus for it, and their bleeds snapshot the boosted damage (5 pellets, CO +100%: 9000 = 1000 + 4 x 2000).
Why not modelled: the gain depends on which statuses are already on the enemy (only a new type counts), which neither Manual mode (a typed count) nor the Auto estimate (expected stacks) knows; and every pellet would need its own modded base S, which also sets the quantization scale.
Impact: shotguns with Condition Overload or Galvanized mods, mostly on the first shots against a clean target; small once the statuses are up.
Decision: keep; the status trace names it when a multi-pellet attack has a per-status bonus.

---

## What was verified as matching the wiki (so it is not on the list)

Quantization formula; elemental bonuses on the full modded base; element combining order and "second mod of the same element only adds"; faction after quantization and applied twice to DoT; extra hit faction twice; DoT tick formula (without the +1, see step 17); Roar's `1 + 0.5 x (1 + strength)` example; crit tier formula and the headshot crit formula; crit chance relative/flat split; Blood Rush formula; armor formula and the 200..2700 clamp (90% reduction at most), minimum damage of 1; Steel Path x2.5 health/shields with no armor; enemy scaling curves and smoothstep bounds; Viral x4.25, Magnetic and Corrosive values; burst, charge, sustained-DPS and Vectis reload formulas; combo tiers 1x to 12x at 20 hits per step; status weights by damage share and immunity removal; vulnerability does not double-dip on DoT and applies to shields and Overguard.
