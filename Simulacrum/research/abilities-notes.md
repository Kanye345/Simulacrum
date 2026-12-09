# Abilities / Passives / Warframe Augments - research notes

Output: research/abilities.json (249 entries: ability 111, augment 65, debuff 45, passive 28). Validated with JSON::PP; ids unique; all stat names are from SCHEMA.md (plus an extra boolean field `variable` on every entry, true for variable buffs).

## Pages fetched (wiki.warframe.com, ?action=raw)
Local data (given): Module:Warframes/data, Module:Ability/data, Module:Ability/stats, Module:Mods/data (IsAbilityAugment = 226 mods), Universal Weapon Bonuses, Buffing Fields, Damage Vulnerability, Critical Hit, Fire Rate, Multishot, Attack Speed, Melee Combo, Status Effect, Armor.
Fetched (~560 pages, saved under scratchpad/research_abilities/pages): every ability page of every non-Prime Warframe (e.g. Roar, Eclipse, Elemental Ward, Vex Armor, Shooting Gallery, Metronome, Amp (Ability), Symphony of Mercy, Absorb, Metamorphosis, Parasitic Link, Minelayer, Navigator, Prowl, Reservoirs, Covenant, Penance, Thurible, Redline, Warcry, Speed, Electric Shield, Xata's Whisper, Toxic Lash, Nourish, Plunder, Prismatic Gem, Grave Spirit, Doom, Rakhali's Cavalry, Seek, Resupply, Final Verse, etc.), every `<Frame>/Abilities` and `<Frame>/Abilities/Passive` page, and ~60 augment mod pages (Biting Frost, Empowered Quiver, Valence Formation, Thrall Pact, ...). Octavia/Abilities was used to find the page title "Amp (Ability)".

## Conflicts between sources (which won)
- Eclipse Helminth: stats module HelminthValues = 150, Universal Weapon Bonuses and the Eclipse page both say 30% (2/9/15/30%). 30% used.
- Volt Speed: stats module 50% speed / 17% reload; ability page and its worked examples say 75% melee attack speed/move speed and 25% reload. Page used.
- Volt Electric Shield: stats module crit damage 200%; ability page and Buffing Fields say +100%. 100% used. The wiki calls it multiplicative; schema has no multiplicative crit stat, so it is stored as `cd` with a note.
- Frost Avalanche armor reduction: module 40%; ability page and Armor page 60%. 60% used.
- Nekros Terrify armor reduction: module 20%; ability page and Armor page 60% (30-60% by rank). 60% used.
- Oberon Reckoning armor reduction: module 30%; ability page 10/20/30/60% and Armor page 60%. 60% used.
- Ember Fire Blast: module lists 50-100 with no strength scaling; Armor page treats it as strength-scaled. Entry uses scaling strength, variable.
- Grendel Nourish: module lists "Nourished Strike Toxin Damage Multiplier 1.5x"; page and Universal Weapon Bonuses say +75% Viral (45% subsumed). Page used.
- Saryn Toxic Lash: page text 20/24/26/30% gun and 40/48/52/60% melee; module agrees at max (30 / 60).
- Mass Vitrify and Splinter Storm: module 50% / 35%, pages agree at max.
- Nyx Absorb: module "damage converted 0.03%", page 0.025% and cap 400%; page used.
- Harrow Covenant: module says 1.5% per 100 damage; page adds 5% base, caps 50% body / 200% weak point; page used.
- Stats module marks Redline's buff scaling as Duration (not Strength); kept as scaling "duration".
- Strangledome: ability page misc line says "200%" but text says +100% (2x total); +100% used.

## Unsure / assumptions
- Stacking bucket is not stated on the wiki for: Nyx Absorb, Equinox Metamorphosis (page says additive with base damage: used `base`), Limbo Rift Torrent, Valkyr passive Rage, Revenant Thrall Pact, Excalibur passive (all treated as additive `base`). Garuda passive, Eclipse, Parasitic Link, Vauban passive/Overdriver, Navigator are `mult` (Universal Weapon Bonuses "Damage Multipliers").
- Roar is `faction` (additive with Bane/Smite), per its page and Universal Weapon Bonuses.
- Augment elemental buffs (Freeze Force, Fireball Frenzy, Shock Trooper, Smite Infusion, Venom Dose, Thermal Transfer, Valence Formation) are `elementAdd` because the wiki says they are added in parallel and do not combine (patch note quoted on Freeze Force/Thermal Transfer pages). Lavos Valence Formation's and Cyte-09 Resupply's element is player-selectable; placeholders (Heat) are used in the stat name.
- Stalker passive page is empty on the wiki; text taken from Module:Warframes/data. Brysko is "Upcoming" with placeholder pages (no data); no entries.
- Sonar is stored as `vuln` 4.0 (5x on the highlighted body part); the Damage Vulnerability page does not list it.
- Mind Control, Ulfrun's Descent, Voruna/Koumei random status effects, Hydroid Plunder's exact armor removal and Uriel's Vythelas rune stacking have no clear numbers on the wiki; entries use `info` / upper bounds with notes.
- Per-rank values are max rank (rank 3); percentages as fractions. Helminth entries only exist where the wiki states a reduced value (Roar, Eclipse, Warcry, Nourish, Wrathful Advance); other subsumable buffs (Shooting Gallery, Elemental Ward, Xata's Whisper, Rest & Rage, Blazing... etc.) list no reduction.
- "Weapon damage abilities" listed in Universal Weapon Bonuses / Buffing Fields (Shuriken, Fireball, Null Star, ...) are targets of buffs, not sources; they are included as info-only entries so every named ability is covered.
- Non-Warframe entries included for completeness: Atomicycle Atomi-Barrage, Bonewidow Firing Line/Meathook, Voidrig Gravemines, Odonata Energy Shell / Energy Field (Archwings/Necramechs are not Warframes in Module:Warframes/data).
- Archived abilities (Ember Accelerant/Overheat etc., in Module:Ability/data "Archived") are removed from the game and have no entries.
- Gallery coverage check (script cov.pl): every {{A|}} / ability-augment {{M|}} in the Universal, Buffing Fields, Damage Vulnerability, Critical Hit, Fire Rate, Multishot, Attack Speed, Melee Combo, Status Effect pages and the Armor page strip list has an entry. Only unmatched token was a parse artifact ("nchor" from an {{Anchor}} template). Mods in galleries that are not Warframe augments (e.g. Lohk Canticle, Strain Infection) are out of scope.

# Abilities / Passives / Warframe Augments research notes

## Per-Warframe checklist
'Entry' = has at least one entry in abilities.json (weapon/enemy effect or info-only entry). 'No weapon effect' = checked, nothing that changes weapon damage, so no entry. Primes share the base frame's kit.

### Ash
- Passive: entry
- Shuriken: entry (ability-ash-shuriken-receives-universal-buffs)
- Smoke Screen: no weapon effect
- Teleport: no weapon effect
- Blade Storm: entry (ability-ash-blade-storm)
- Augments with entries: Seeking Shuriken, Rising Storm, Smoke Shadow

### Atlas
- Passive: no weapon effect (Becomes immune to Knockdown effects while on the ground.)
- Landslide: entry (ability-atlas-landslide)
- Tectonics: no weapon effect
- Petrify: entry (debuff-atlas-petrify)
- Rumblers: no weapon effect
- Augments with entries: Rumbled

### Banshee
- Passive: entry
- Sonic Boom: entry (debuff-banshee-sonic-boom)
- Sonar: entry (debuff-banshee-sonar)
- Silence: no weapon effect
- Sound Quake: no weapon effect
- Augments with entries: Savage Silence

### Baruuk
- Passive: no weapon effect (Each projectile dodged, each enemy lulled or disarmed, erodes Baruuk's)
- Elude: no weapon effect
- Lull: entry (debuff-baruuk-lull)
- Desolate Hands: entry (ability-baruuk-desolate-hands-receives-universal-buffs)
- Serene Storm: no weapon effect
- Augments with entries: Reactive Storm, Elusive Retribution

### Brysko
- Passive: no weapon effect (Brysko passive goes here)
- Deadman's Hand: no weapon effect
- Takedown: no weapon effect
- Blood Gambit: no weapon effect
- Corecracker: no weapon effect

### Caliban
- Passive: no weapon effect (Allies within Affinity range gain increased resistance to the types of)
- Razor Gyre: no weapon effect
- Sentient Wrath: entry (debuff-caliban-sentient-wrath)
- Lethal Progeny: no weapon effect
- Fusion Strike: entry (debuff-caliban-fusion-strike)

### Chroma
- Passive: no weapon effect (Wings sprout for an additional jump and bullet jump.)
- Spectral Scream: entry (ability-chroma-spectral-scream-receives-universal-buffs)
- Elemental Ward: entry (ability-chroma-elemental-ward-toxin; ability-chroma-elemental-ward-heat; ability-chroma-elemental-ward-electricity)
- Vex Armor: entry (ability-chroma-vex-armor-fury)
- Effigy: entry (ability-chroma-effigy-receives-universal-buffs)
- Augments with entries: Vexing Retaliation, Afterburn

### Citrine
- Passive: no weapon effect (Citrine grants nearby allies 5 health regeneration per second. Pick up)
- Fractured Blast: no weapon effect
- Preserving Shell: no weapon effect
- Prismatic Gem: entry (ability-citrine-prismatic-gem-status-chance; ability-citrine-prismatic-gem-status-duration)
- Crystallize: no weapon effect

### Cyte-09
- Passive: entry
- Seek: entry (ability-cyte-09-seek)
- Resupply: entry (ability-cyte-09-resupply-elemental-extra-hit; ability-cyte-09-resupply-sniper)
- Evade: no weapon effect
- Neutralize: no weapon effect

### Dagath
- Passive: no weapon effect (There is a 35% chance that Energy and Health Orbs will be 300% more ef)
- Wyrd Scythes: no weapon effect
- Doom: entry (ability-dagath-doom-phantom-wrath)
- Grave Spirit: entry (ability-dagath-grave-spirit-critical-damage; ability-dagath-grave-spirit-vs-doomed-enemies)
- Rakhali's Cavalry: entry (debuff-dagath-rakhalis-cavalry)

### Dante
- Passive: no weapon effect (Noctua scans targets, recording information for your Codex. Status Cha)
- Noctua: no weapon effect
- Light Verse: no weapon effect
- Dark Verse: no weapon effect
- Final Verse: entry (debuff-dante-final-verse-pageflight)

### Ember
- Passive: entry
- Fireball: entry (augment-ember-fireball-frenzy; ability-ember-fireball-receives-universal-buffs)
- Immolation: entry (ability-ember-immolation)
- Fire Blast: entry (debuff-ember-fire-blast)
- Inferno: no weapon effect
- Augments with entries: Fireball Frenzy, Purifying Flames

### Equinox
- Passive: no weapon effect (10% of Health Orbs are converted into Energy, and 10% of Energy Orbs a)
- Metamorphosis: entry (ability-equinox-metamorphosis-day-form)
- Rest & Rage: entry (debuff-equinox-rest-and-rage-rage)
- Pacify & Provoke: entry (ability-equinox-pacify-and-provoke-provoke)
- Mend & Maim: no weapon effect
- Augments with entries: Peaceful Provocation

### Excalibur
- Passive: entry
- Slash Dash: entry (ability-excalibur-slash-dash)
- Radial Blind: no weapon effect
- Radial Javelin: entry (ability-excalibur-radial-javelin)
- Exalted Blade: no weapon effect
- Augments with entries: Radiant Finish, Furious Javelin, Chromatic Blade, Purging Slash

### Excalibur Umbra
- Passive: entry
- Slash Dash: no weapon effect
- Radial Howl: no weapon effect
- Radial Javelin: no weapon effect
- Exalted Blade: no weapon effect

### Follie
- Passive: no weapon effect (INKBLOT: Follie's abilities coat enemies in ink that slows their movem)
- Forced Perspective: no weapon effect
- Shadowgraph: no weapon effect
- Self Portrait: no weapon effect
- Plein Air: entry (debuff-follie-plein-air)

### Frost
- Passive: no weapon effect (Cold Status Effects from Frost's Abilities last 100% longer. Frost gai)
- Freeze: entry (augment-frost-freeze-force)
- Ice Wave: entry (ability-frost-ice-wave)
- Snow Globe: no weapon effect
- Avalanche: entry (debuff-frost-avalanche)
- Augments with entries: Biting Frost, Freeze Force

### Gara
- Passive: no weapon effect (A chance to create a radial blind lasting 10s when Gara casts abilitie)
- Shattered Lash: entry (ability-gara-shattered-lash)
- Splinter Storm: entry (debuff-gara-splinter-storm)
- Spectrorage: no weapon effect
- Mass Vitrify: entry (debuff-gara-mass-vitrify)

### Garuda
- Passive: entry
- Dread Mirror: entry (ability-garuda-dread-mirror-receives-universal-buffs)
- Blood Altar: no weapon effect
- Bloodletting: no weapon effect
- Seeking Talons: entry (ability-garuda-seeking-talons)

### Gauss
- Passive: no weapon effect (Moving generates an electrical current that fills Gauss' battery. Shie)
- Mach Rush: no weapon effect
- Kinetic Plating: no weapon effect
- Thermal Sunder: entry (debuff-gauss-thermal-sunder-blast-zone-with-redline)
- Redline: entry (ability-gauss-redline)
- Augments with entries: Thermal Transfer (Cold), Thermal Transfer (Heat)

### Grendel
- Passive: no weapon effect (Each enemy consumed grants 250 bonus armor.)
- Feast: entry (ability-grendel-feast)
- Nourish: entry (ability-grendel-nourish; ability-grendel-nourish-helminth)
- Pulverize: entry (debuff-grendel-pulverize)
- Regurgitate: entry (debuff-grendel-regurgitate)
- Augments with entries: Gastroparesis, Hearty Nourishment

### Gyre
- Passive: entry
- Arcsphere: no weapon effect
- Coil Horizon: no weapon effect
- Cathode Grace: entry (ability-gyre-cathode-grace)
- Rotorswell: entry (ability-gyre-rotorswell)
- Augments with entries: Conductive Sphere

### Harrow
- Passive: no weapon effect (Overshield capacity doubled.\r Start missions at maximum energy.)
- Condemn: no weapon effect
- Penance: entry (ability-harrow-penance)
- Thurible: entry (ability-harrow-thurible)
- Covenant: entry (ability-harrow-covenant)

### Hildryn
- Passive: no weapon effect (Hildryn's full Shield Gate is high. After her Shields are depleted, sh)
- Balefire: no weapon effect
- Pillage: entry (debuff-hildryn-pillage)
- Haven: no weapon effect
- Aegis Storm: no weapon effect

### Hydroid
- Passive: entry
- Tempest Barrage: entry (ability-hydroid-tempest-barrage)
- Tidal Surge: entry (ability-hydroid-tidal-surge)
- Plunder: entry (ability-hydroid-plunder-corrosive-bonus; debuff-hydroid-plunder-armor-removal)
- Tentacle Swarm: entry (ability-hydroid-tentacle-swarm)
- Augments with entries: Tidal Impunity

### Inaros
- Passive: no weapon effect (When Inaros takes lethal damage, he entombs himself in a sarcophagus a)
- Desiccation: no weapon effect
- Sandstorm: entry (ability-inaros-sandstorm-receives-universal-buffs)
- Scarab Shell: no weapon effect
- Scarab Swarm: no weapon effect
- Augments with entries: Elemental Sandstorm

### Ivara
- Passive: no weapon effect (Senses nearby enemies within 50m.)
- Quiver: entry (ability-ivara-quiver)
- Navigator: entry (ability-ivara-navigator)
- Prowl: entry (ability-ivara-prowl-headshot-bonus)
- Artemis Bow: no weapon effect
- Augments with entries: Empowered Quiver, Piercing Navigator, Concentrated Arrow

### Jade
- Passive: entry
- Light's Judgment: no weapon effect
- Symphony of Mercy: entry (ability-jade-symphony-of-mercy-deathbringer; ability-jade-symphony-of-mercy-power-of-the-seven)
- Ophanim Eyes: entry (debuff-jade-ophanim-eyes)
- Glory on High: no weapon effect

### Khora
- Passive: no weapon effect (The ferocious kavat, Venari, fights by Khora's side and provides her w)
- Whipclaw: entry (ability-khora-whipclaw)
- Ensnare: no weapon effect
- Venari: entry (ability-khora-venari)
- Strangledome: entry (debuff-khora-strangledome)
- Augments with entries: Accumulating Whipclaw

### Koumei
- Passive: entry
- Kumihimo: entry (ability-koumei-kumihimo-receives-universal-buffs)
- Omikuji: no weapon effect
- Omamori: no weapon effect
- Bunraku: no weapon effect

### Kullervo
- Passive: entry
- Wrathful Advance: entry (ability-kullervo-wrathful-advance; ability-kullervo-wrathful-advance-helminth)
- Recompense: entry (ability-kullervo-recompense)
- Collective Curse: no weapon effect
- Storm of Ukko: entry (ability-kullervo-storm-of-ukko)

### Lavos
- Passive: entry
- Ophidian Bite: no weapon effect
- Vial Rush: no weapon effect
- Transmutation Probe: no weapon effect
- Catalyze: no weapon effect
- Augments with entries: Valence Formation

### Limbo
- Passive: no weapon effect (Dodge to enter and exit the Rift. Entering leaves behind a small Rift )
- Banish: no weapon effect
- Stasis: no weapon effect
- Rift Surge: entry (augment-limbo-rift-surge-rift-torrent)
- Cataclysm: no weapon effect
- Augments with entries: Rift Surge (Rift Torrent)

### Loki
- Passive: no weapon effect (Able to hang from walls 10x longer than normal.)
- Decoy: no weapon effect
- Invisibility: no weapon effect
- Switch Teleport: no weapon effect
- Radial Disarm: no weapon effect
- Augments with entries: Safeguard Switch

### Mag
- Passive: no weapon effect (Nearby items gravitate towards Mag for easy collection.)
- Pull: no weapon effect
- Magnetize: entry (debuff-mag-magnetize)
- Polarize: entry (debuff-mag-polarize)
- Crush: entry (ability-mag-crush)
- Augments with entries: Fracturing Crush

### Mesa
- Passive: entry
- Ballistic Battery: no weapon effect
- Shooting Gallery: entry (ability-mesa-shooting-gallery)
- Shatter Shield: no weapon effect
- Peacemaker: no weapon effect
- Augments with entries: Ballistic Bullseye

### Mirage
- Passive: no weapon effect (Sliding lasts 85% longer and acrobatic maneuvers are 50% faster.)
- Hall of Mirrors: no weapon effect
- Sleight of Hand: no weapon effect
- Eclipse: entry (ability-mirage-eclipse-solar-eclipse; ability-mirage-eclipse-solar-eclipse-helminth)
- Prism: no weapon effect
- Augments with entries: Total Eclipse

### Narin
- Passive: entry
- Neote: no weapon effect
- Naraemagi: no weapon effect
- Hakchum: entry (debuff-narin-hakchum)
- Nurinarim: entry (ability-narin-nurinarim-receives-universal-buffs)

### Nekros
- Passive: no weapon effect (Restore 5 Health with every enemy death within 10m.)
- Soul Punch: entry (ability-nekros-soul-punch-receives-universal-buffs)
- Terrify: entry (debuff-nekros-terrify)
- Desecrate: no weapon effect
- Shadows of the Dead: no weapon effect
- Augments with entries: Shield of Shadows

### Nezha
- Passive: no weapon effect (Slide 60% faster and go 35% farther.)
- Fire Walker: no weapon effect
- Blazing Chakram: entry (debuff-nezha-blazing-chakram)
- Warding Halo: entry (ability-nezha-warding-halo-receives-universal-buffs)
- Divine Spears: no weapon effect
- Augments with entries: Divine Retribution

### Nidus
- Passive: no weapon effect (If Nidus is killed with at least 15 stacks of Mutation, those 15 stack)
- Virulence: no weapon effect
- Larva: entry (augment-nidus-larva-burst)
- Parasitic Link: entry (ability-nidus-parasitic-link)
- Ravenous: no weapon effect
- Augments with entries: Teeming Virulence, Larva Burst

### Nokko
- Passive: no weapon effect (Upon receiving fatal damage, Nokko reverts to his Sprodling form and h)
- Stinkbrain: entry (ability-nokko-stinkbrain-receives-universal-buffs)
- Brightbonnet: entry (ability-nokko-brightbonnet)
- Reroot: no weapon effect
- Sporespring: entry (ability-nokko-sporespring)

### Nova
- Passive: no weapon effect (Enemies killed while slowed down have 15% to drop health orbs. Enemies)
- Null Star: entry (ability-nova-null-star-receives-universal-buffs)
- Antimatter Drop: no weapon effect
- Wormhole: no weapon effect
- Molecular Prime: entry (debuff-nova-molecular-prime)
- Augments with entries: Neutron Star

### Nyx
- Passive: entry
- Mind Control: entry (debuff-nyx-mind-control)
- Psychic Bolts: entry (debuff-nyx-psychic-bolts)
- Chaos: no weapon effect
- Absorb: entry (ability-nyx-absorb)
- Augments with entries: Assimilate

### Oberon
- Passive: no weapon effect (Oberon grants Righteous Negation to himself and his allies in <AFFINIT)
- Smite: entry (debuff-oberon-smite; augment-oberon-smite-infusion)
- Hallowed Ground: entry (ability-oberon-hallowed-ground)
- Renewal: no weapon effect
- Reckoning: entry (debuff-oberon-reckoning)
- Augments with entries: Smite Infusion

### Octavia
- Passive: no weapon effect (Replenish 30 energy over 30s for Octavia and allies within 15m when ab)
- Mallet: no weapon effect
- Resonator: no weapon effect
- Metronome: entry (ability-octavia-metronome-opera; ability-octavia-metronome-forte)
- Amp: entry (ability-octavia-amp)

### Oraxia
- Passive: no weapon effect (Wall Latching grants Predator's Lurk, rendering Oraxia invisible for 8)
- Mercy's Kiss: no weapon effect
- Webbed Embrace: entry (debuff-oraxia-webbed-embrace)
- Widow's Brood: entry (ability-oraxia-widows-brood-receives-universal-buffs)
- Silken Stride: no weapon effect

### Orion
- Passive: no weapon effect (Swapping between them grants 45% Ability Efficiency for the next 2 cas)
- Gravitic Slash: no weapon effect
- Astral Shell: no weapon effect
- Event Horizon: entry (ability-orion-event-horizon-receives-universal-buffs)
- Celestial Clash: no weapon effect

### Protea
- Passive: entry
- Grenade Fan: entry (ability-protea-grenade-fan)
- Blaze Artillery: entry (ability-protea-blaze-artillery)
- Dispensary: no weapon effect
- Temporal Anchor: entry (ability-protea-temporal-anchor)
- Augments with entries: Temporal Erosion

### Qorvex
- Passive: entry
- Chyrinka Pillar: no weapon effect
- Containment Wall: entry (debuff-qorvex-containment-wall)
- Disometric Guard: no weapon effect
- Crucible Blast: no weapon effect
- Augments with entries: Wrecking Wall

### Revenant
- Passive: no weapon effect (Shield depletion smashes enemies within 7.5m with a 100 Damage knockdo)
- Enthrall: entry (ability-revenant-enthrall-receives-universal-buffs)
- Mesmer Skin: no weapon effect
- Reave: no weapon effect
- Danse Macabre: no weapon effect
- Augments with entries: Thrall Pact

### Rhino
- Passive: no weapon effect (Emit a shockwave dealing 100 damage after landing from a great height.)
- Rhino Charge: no weapon effect
- Iron Skin: no weapon effect
- Roar: entry (ability-rhino-roar; ability-rhino-roar-helminth)
- Rhino Stomp: no weapon effect

### Saryn
- Passive: entry
- Spores: no weapon effect
- Molt: no weapon effect
- Toxic Lash: entry (ability-saryn-toxic-lash-guns; ability-saryn-toxic-lash-melee)
- Miasma: no weapon effect
- Augments with entries: Venom Dose

### Sevagoth
- Passive: no weapon effect (On death, become Sevagoth's Shadow and fight to resurrect him by colle)
- Reap: entry (debuff-sevagoth-reap-deaths-harvest-debuff)
- Sow: no weapon effect
- Gloom: no weapon effect
- Exalted Shadow: no weapon effect
- Augments with entries: Shadow Haze

### Sevagoth Prime's Shadow
- Passive: no weapon effect (None)
- Embrace: no weapon effect
- Consume: no weapon effect
- Death's Harvest: no weapon effect
- Reunite: no weapon effect

### Sevagoth's Shadow
- Passive: no weapon effect (None)
- Embrace: no weapon effect
- Consume: no weapon effect
- Death's Harvest: no weapon effect
- Reunite: no weapon effect

### Sirius
- Passive: no weapon effect (Swapping between them grants 45% Ability Efficiency for the next 2 cas)
- Coronal Ejection: no weapon effect
- Jade Stars: entry (ability-sirius-jade-stars-receives-universal-buffs)
- Light's Sanctuary: no weapon effect
- Celestial Clash: no weapon effect

### Sirius & Orion
- Passive: no weapon effect (Swapping between them grants 45% Ability Efficiency for the next 2 cas)
- Coronal Ejection: no weapon effect
- Gravitic Slash: no weapon effect
- Jade Stars: no weapon effect
- Astral Shell: no weapon effect
- Light's Sanctuary: no weapon effect
- Event Horizon: no weapon effect
- Celestial Clash: no weapon effect

### Stalker
- Passive: entry
- Teleport (Stalker): no weapon effect
- Marked: no weapon effect
- Smoke Screen (Stalker): no weapon effect
- Punishment: no weapon effect

### Styanax
- Passive: entry
- Axios Javelin: entry (ability-styanax-axios-javelin-receives-universal-buffs; augment-styanax-axios-javelineers)
- Tharros Strike: entry (debuff-styanax-tharros-strike)
- Rally Point: no weapon effect
- Final Stand: entry (ability-styanax-final-stand-receives-universal-buffs)
- Augments with entries: Tharros Lethality, Axios Javelineers

### Temple
- Passive: no weapon effect (Play abilities in sync with the Backbeat metronome to invigorate abili)
- Pyrotechnics: entry (ability-temple-pyrotechnics-receives-universal-buffs)
- Overdrive: entry (debuff-temple-overdrive-crit-vulnerability)
- Ripper's Wail: entry (ability-temple-rippers-wail)
- Exalted Solo: no weapon effect

### Titania
- Passive: no weapon effect (Titania generates Health for herself and nearby allies every time she )
- Spellbind: no weapon effect
- Tribute: no weapon effect
- Lantern: no weapon effect
- Razorwing: entry (ability-titania-razorwing-razorfly-vulnerability; augment-titania-razorwing-blitz)
- Augments with entries: Beguiling Lantern, Razorwing Blitz

### Trinity
- Passive: no weapon effect (Allies in Affinity Range gain 50% of Trinity's Max Energy as Health.)
- Well of Life: no weapon effect
- Energy Vampire: no weapon effect
- Link: entry (ability-trinity-link)
- Blessing: no weapon effect
- Augments with entries: Abating Link, Champion's Blessing

### Uriel
- Passive: entry
- Infernalis: no weapon effect
- Remedium: no weapon effect
- Demonium: entry (debuff-uriel-demonium)
- Brimstone: no weapon effect
- Augments with entries: Infernum

### Valkyr
- Passive: entry
- Rip Line: no weapon effect
- Warcry: entry (ability-valkyr-warcry; ability-valkyr-warcry-helminth)
- Paralysis: entry (debuff-valkyr-paralysis)
- Hysteria: no weapon effect
- Augments with entries: Enraged

### Vauban
- Passive: entry
- Tesla Nervos: no weapon effect
- Minelayer: entry (ability-vauban-minelayer-overdriver; ability-vauban-minelayer-tether-flechette-orb-receives-universal-buffs)
- Photon Strike: no weapon effect
- Bastille: entry (debuff-vauban-bastille; ability-vauban-bastille-vortex-receives-universal-buffs)

### Volt
- Passive: entry
- Shock: entry (augment-volt-shock-trooper)
- Speed: entry (ability-volt-speed)
- Electric Shield: entry (ability-volt-electric-shield)
- Discharge: no weapon effect
- Augments with entries: Shock Trooper

### Voruna
- Passive: no weapon effect (Voruna never fights alone. In mission, hold Abilities to call upon eac)
- Shroud of Dynar: entry (ability-voruna-shroud-of-dynar-melee-buff)
- Fangs of Raksh: entry (ability-voruna-fangs-of-raksh)
- Lycath's Hunt: no weapon effect
- Ulfrun's Descent: entry (ability-voruna-ulfruns-descent)
- Augments with entries: Prey of Dynar

### Wisp
- Passive: no weapon effect (Flowing between dimensions Wisp becomes invisible to enemies while in )
- Reservoirs: entry (ability-wisp-reservoirs-haste-mote; ability-wisp-reservoirs-shock-mote; ability-wisp-reservoirs-vitality-mote)
- Wil-O-Wisp: no weapon effect
- Breach Surge: entry (ability-wisp-breach-surge-surge-sparks)
- Sol Gate: entry (ability-wisp-sol-gate-receives-universal-buffs)
- Augments with entries: Critical Surge, Cataclysmic Gate

### Wukong
- Passive: no weapon effect (After taking fatal damage Wukong automatically uses one of his mastere)
- Celestial Twin: entry (ability-wukong-celestial-twin)
- Cloud Walker: no weapon effect
- Defy: no weapon effect
- Primal Fury: no weapon effect
- Augments with entries: Primal Rage

### Xaku
- Passive: no weapon effect (25% Damage Reduction on AOE attacks and chance to avoid incoming weapo)
- Xata's Whisper: entry (ability-xaku-xatas-whisper)
- Grasp of Lohk: no weapon effect
- The Lost: entry (debuff-xaku-the-lost-gaze)
- The Vast Untime: entry (debuff-xaku-the-vast-untime)
- Augments with entries: Untime Rift

### Yareli
- Passive: entry
- Sea Snares: entry (debuff-yareli-sea-snares)
- Merulina: entry (augment-yareli-merulina-guardian)
- Aquablades: no weapon effect
- Riptide: no weapon effect
- Augments with entries: Merulina Guardian, Loyal Merulina

### Zephyr
- Passive: entry
- Tail Wind: no weapon effect
- Airburst: entry (augment-zephyr-airburst-rounds; ability-zephyr-airburst-receives-universal-buffs)
- Turbulence: no weapon effect
- Tornado: entry (ability-zephyr-tornado)
- Augments with entries: Airburst Rounds

## Augment mods (IsAbilityAugment, 226 in Module:Mods/data) with no entry (no weapon-damage effect; checked via description)
Mods,DefaultUpgrades,Sets
Abating Link (Trinity)

