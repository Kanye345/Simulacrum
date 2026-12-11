#!/usr/bin/perl
# One-off patch: Update 45 mod, arcane and aura changes that the wiki modules do not have yet.
# Values are the game's own max-rank text from DE's Public Export for U45 (ExportUpgrades_en.json, build 2026.12.08);
# Kinbound's two factions and the weak point mod stats are from the U45 type dump (see research/u45-notes.md).
# Writes research/mods-audit.json (merge_research.pl uses it to replace the wiki-parsed effects and to add new mods),
# research/arcanes.json and research/other.json. Run tools/merge_research.pl afterwards.
# Usage: perl tools/add_u45.pl   (from the project root; safe to run twice)
use strict; use warnings;
use JSON::PP;

sub rd { open my $f, '<:raw', $_[0] or die "$_[0]: $!"; local $/; my $t = <$f>; close $f; return $t }
sub wr { open my $f, '>:raw', $_[0] or die "$_[0]: $!"; print $f $_[1]; close $f }
my $pretty = JSON::PP->new->canonical->ascii->pretty;
my $F = JSON::PP::false; my $T = JSON::PP::true;
my %POL = (AP_ATTACK => 'Madurai', AP_TACTIC => 'Naramon', AP_DEFENSE => 'Vazarin', AP_UMBRA => 'Umbra');

sub slug { my $s = lc shift; $s =~ s/[^a-z0-9]+/-/g; $s =~ s/^-|-$//g; return $s }
sub wiki { (my $n = shift) =~ s/ /_/g; return "https://wiki.warframe.com/w/$n" }
sub eff  { my ($stat, $v, %o) = @_; my $e = { stat => $stat, value => $v }; if ($o{cond}) { $e->{conditional} = $T; $e->{condition} = $o{cond}; $e->{maxStacks} = $o{max} if $o{max}; $e->{stackLabel} = $o{label} if $o{label}; } return $e }

# ------------------------------------------------------------------ changed mods (U45 physical damage mod rework)
my $SL = '<DT_SLASH_COLOR>Slash'; my $IM = '<DT_IMPACT_COLOR>Impact'; my $PU = '<DT_PUNCTURE_COLOR>Puncture';
my $PSTACK = "Increase max stacks of $PU Status by +1";
my %changed;
sub chg { my ($names, $set, $add, @lines) = @_; $changed{$_} = { set => $set, add => $add || [], desc => join("\r\n", @lines) } for @$names }
chg([qw(Shredder), 'Sawtooth Clip', 'Razor Shot', 'Jagged Edge', 'Zodiac Shred', 'Astral Slash'], { 'physical:Slash' => 1.5 }, undef, "+150% $SL");
chg([qw(Disruptor Rupture), 'Concussion Rounds', 'Heavy Trauma', 'Comet Blast', 'Meteor Crash'], { 'physical:Impact' => 1.5 }, undef, "+150% $IM");
chg([qw(Flechette), 'Piercing Hit', 'No Return', 'Sundering Strike', 'Quasar Drill', 'Nebula Bore'], { 'physical:Puncture' => 1.5 }, undef, "+150% $PU");
chg(['Sweeping Serration', 'Fanged Fusillade', 'Maim', 'Buzz Kill'], { 'physical:Slash' => 1.8 }, [eff('statusDuration', 0.45)], "+180% $SL", '+45% Status Duration');
chg(['Full Contact', 'Crash Course', 'Pummel'], { 'physical:Impact' => 1.8 }, [eff('base', 0.6)], "+180% $IM", '+60% Damage');
chg(['Collision Force'], { 'physical:Impact' => 1.8 }, [eff('base', 0.6)], "+180% $IM", '+60% Melee Damage');
chg(['Breach Loader', 'Piercing Caliber', 'Bore', 'Auger Strike'], { 'physical:Puncture' => 1.8 }, [eff('punctureMaxStacks', 1)], "+180% $PU", $PSTACK);
chg(['Accelerated Blast'], { 'physical:Puncture' => 0.9 }, undef, '+60% Fire Rate', "+90% $PU");
chg(['Saxum Thorax', 'Saxum Spittle'], { 'physical:Impact' => 1.2 }, undef, "+120% $IM", '+60% Status Chance');
chg(['Jugulus Spines', 'Jugulus Barbs'], { 'physical:Puncture' => 1.2 }, undef, "+120% $PU", '+60% Status Chance');
chg(['Carnis Stinger', 'Carnis Mandible'], { 'physical:Slash' => 1.2 }, undef, "+120% $SL", '+60% Status Chance');
chg(["Amar's Contempt"], { 'physical:Slash' => 0.6 }, undef, '+90% Melee Damage', "+60% $SL");
chg(['Rending Strike'], { 'physical:Slash' => 0.9, 'physical:Puncture' => 1.1 }, undef, "+90% $SL", "+110% $PU");
chg(['Primed Heavy Trauma'], { 'physical:Impact' => 2.75 }, undef, "+275% $IM");

# Headshot multiplier mods (WEAPON_HEADSHOT_MULTIPLIER) multiply the whole head hit; they are not weak point damage.
my %headshot = ('Meticulous Aim' => 1.05, 'Amalgam Daikyu Target Acquired' => 0.75);
my $hsNote = 'Multiplies the whole head hit, like Target Acquired (same upgrade type WEAPON_HEADSHOT_MULTIPLIER; measured in game).';
my %headshotNote = ('Meticulous Aim' => ['Also -45% bodyshot damage (not modelled).', $hsNote],
                    'Amalgam Daikyu Target Acquired' => ['Also +3% life steal on Nikanas and a 60% chance to pick up used arrows (not modelled).', $hsNote]);

# ------------------------------------------------------------------ new mods
my @new;
sub nm {
  my ($name, $applies, $pol, $rar, $drain, $maxRank, $effects, $desc, %o) = @_;
  my $e = { id => 'mod-' . slug($o{group} // $applies->[0]) . '-' . slug($name), name => $name, source => 'mod', group => $o{group} // ucfirst($applies->[0]),
            appliesTo => $applies, target => 'self', scaling => $o{scaling} // 'none', helminth => $F,
            conditional => $o{cond} ? $T : $F, condition => $o{cond}, maxStacks => undef, stackLabel => undef, variants => undef,
            effects => $effects, description => $desc =~ s/<[^>]+>//gr =~ s/\r\n/ /gr, desc => $desc, notModelled => $o{nm} || [],
            rarity => $rar, polarity => $POL{$pol}, drain => $drain, maxRank => $maxRank, wiki => wiki($name) };
  push @new, $e;
}
my $MERCY = 'Enemy open to a Mercy Kill';
my $mercyNote = ['Only on enemies open to a Mercy Kill: switch the effect on when the target is.'];
nm('Point Attraction', ['shotgun'], 'AP_TACTIC', 'Rare', 6, 3, [], 'Weak Point hits apply Void Status effect with a duration of 2 sec.', nm => ['A forced 2 s Void status on weak point hits is not modelled.']);
nm('Death Sender',  ['shotgun'], 'AP_TACTIC', 'Rare', 6, 3, [eff('weakPoint', 3.0, cond => $MERCY)], '+300% Weakpoint Damage to enemies open to Mercy Kills', nm => $mercyNote);
nm('Exploitation',  ['rifle'],   'AP_TACTIC', 'Rare', 6, 3, [eff('weakPoint', 3.0, cond => $MERCY)], '+300% Weakpoint Damage to enemies open to Mercy Kills', nm => $mercyNote);
nm('Final Mercy',   ['pistol'],  'AP_TACTIC', 'Rare', 6, 3, [eff('weakPoint', 3.0, cond => $MERCY)], '+300% Weakpoint Damage to enemies open to Mercy Kills', nm => $mercyNote);
nm('Overkill',      ['shotgun'], 'AP_TACTIC', 'Rare', 6, 5, [eff('weakPoint', 1.8), eff('element:Toxin', 0.6)], "+180% Weak Point Damage\r\n+60% <DT_POISON_COLOR>Toxin");
nm('Focus Fire',    ['rifle'],   'AP_TACTIC', 'Rare', 6, 5, [eff('weakPoint', 1.8), eff('element:Electricity', 0.6)], "+180% Weak Point Damage\r\n+60% <DT_ELECTRICITY_COLOR>Electricity");
nm('Crack Shot',    ['pistol'],  'AP_TACTIC', 'Rare', 6, 5, [eff('weakPoint', 1.8), eff('element:Cold', 0.6)], "+180% Weak Point Damage\r\n+60% <DT_FREEZE_COLOR>Cold");
nm('Caustic Furor', ['claws'],   'AP_ATTACK', 'Rare', 4, 3, [eff('element:Corrosive', 0.6), eff('fr', 0.1)], "+60% <DT_CORROSIVE_COLOR>Corrosive\r\n+10% Attack Speed");
nm('Caustic Scope', ['pistol'],  'AP_ATTACK', 'Rare', 4, 3, [eff('element:Corrosive', 0.6), eff('cc', 0.4)], "+60% <DT_CORROSIVE_COLOR>Corrosive\r\n+40% Critical Chance");
nm('Caustic Reach', ['melee'],   'AP_ATTACK', 'Rare', 4, 3, [eff('element:Corrosive', 0.6)], "+60% <DT_CORROSIVE_COLOR>Corrosive\r\n+1 Range", nm => ['+1 Range is not modelled.']);
nm('Caustic Ammo Chain', ['archgun'], 'AP_ATTACK', 'Rare', 4, 3, [eff('element:Corrosive', 0.6)], "+60% <DT_CORROSIVE_COLOR>Corrosive\r\n+40% Ammo Maximum", nm => ['+40% Ammo Maximum is not modelled.']);
nm('Caustic Edge',  ['archmelee'], 'AP_ATTACK', 'Rare', 4, 3, [eff('element:Corrosive', 0.6), eff('base', 0.4)], "+60% <DT_CORROSIVE_COLOR>Corrosive\r\n+40% Melee Damage");
nm('Sensate Barrel', ['archgun'],  'AP_TACTIC', 'Uncommon', 4, 5, [eff('element:Tau', 1.2)], '+120% <DT_SENTIENT_COLOR>Tau Damage');
nm('Sensate Edge',   ['archmelee'], 'AP_TACTIC', 'Uncommon', 4, 5, [eff('element:Tau', 1.2)], '+120% <DT_SENTIENT_COLOR>Tau Damage');
my $kinNote = ['The Kinbound set bonus ("Enhance mods in this set") has no published value and is not modelled. x1.33 is faction damage against both Sentients and Tau Sentients (U45 data: GAMEPLAY_FACTION_DAMAGE).'];
nm('Kinbound Hornet Strike', ['pistol'], 'AP_UMBRA', 'Legendary', 6, 10, [eff('base', 2.2), eff('faction:Sentient', 0.33), eff('faction:Tau Sentient', 0.33)], "+220% Damage\r\nx1.33 Damage to Sentients", group => 'Kinbound', nm => $kinNote);
nm('Kinbound Gunslinger',    ['pistol'], 'AP_UMBRA', 'Legendary', 6, 10, [eff('fr', 1.32), eff('faction:Sentient', 0.33), eff('faction:Tau Sentient', 0.33)], "+132% Fire Rate\r\nx1.33 Damage to Sentients", group => 'Kinbound', nm => $kinNote);

# ------------------------------------------------------------------ arcanes
my @arc;
sub ar {
  my ($name, $group, $applies, $effects, $desc, %o) = @_;
  push @arc, { id => 'arcane-' . slug($group) . '-' . slug($name), name => $name, source => 'arcane', group => $group, appliesTo => $applies,
               target => 'self', scaling => $o{scaling} // 'none', helminth => $F, conditional => $o{cond} ? $T : $F, condition => $o{cond},
               maxStacks => $o{max}, stackLabel => $o{label}, duration => $o{dur}, effects => $effects, description => $desc,
               notModelled => $o{nm} || [], maxRank => 5, variants => undef, wiki => wiki($name), ($o{stacking} ? (stacking => $o{stacking}) : ()) };
}
ar('Primary Darkshot', 'Primary', ['primary'], [eff('cc', 3.0)], 'On Player Invisible upon damaging Overguard: +300% Critical Chance for 24 seconds.',
   cond => 'While invisible, after damaging Overguard (24s)', dur => 24, stacking => 'Assumed additive with critical chance mods (Point Strike).');
ar('Secondary Dauntless', 'Secondary', ['secondary'], [eff('flatBase', 36)], "Consume 18 Overguard per hit to increase weapon's base damage by 200% of consumed Overguard.",
   cond => 'While you have Overguard', nm => ['Modelled as +36 flat base damage per hit (200% of the 18 Overguard consumed); the Overguard drain is not modelled.']);
ar('Shotgun Chipflip', 'Shotgun', ['shotgun'], [eff('sc', 2.0), eff('weakPoint', 2.0)],
   'Weak Point hits with 3 pellets: +200% Non-Weak Point Status Chance for 4s. Non-Weak Point hits with 3 pellets: +200% Weak Point Damage for 4s',
   cond => 'After weak point and body hits with 3 pellets (4s)', nm => ['Both halves are switched on together; the status chance half only applies to body (non weak point) hits in game.']);
ar('Arcane Thermodynamic', 'Warframe', ['all'], [eff('element:Cold', 0.24), eff('element:Heat', 0.24)],
   'On Energy Pickup: +24% Weapon Cold Damage. Stacks up to 10x. for 20s On Health Pickup: +24% Weapon Heat Damage. Stacks up to 10x. for 20s',
   cond => 'On Energy and Health Pickup (20s)', scaling => 'stacks', max => 10, label => 'pickups', dur => 20,
   nm => ['Cold stacks come from Energy pickups and Heat stacks from Health pickups; one stack count is used for both.']);
ar('Arcane Rapport', 'Warframe', ['companion'], [eff('base', 3.0)], 'On Ability Blast Damage: Companion Weapon damage increased by 300% for 5s.',
   cond => 'On Ability Blast Damage (5s)', dur => 5, stacking => 'Assumed additive with base damage mods.');
ar('Arcane Glacier', 'Warframe', ['all'], [eff('abilityDamage', 0.6)], 'On Ability Cold Status: +60% Ability Damage on targets affected by Cold Status for 7s.',
   cond => 'On Ability Cold Status (7s)', dur => 7, nm => ['Ability damage only.']);
ar('Melee Scourge', 'Melee', ['melee'], [], 'On Melee Hit: 15% chance to apply 7 random Status Effects as long as Combo Count is less than 5x',
   nm => ['Random status effects are not modelled.']);
ar('Arcane Barricade', 'Warframe', ['all'], [], 'While Exalted Weapon is equipped: Set Damage Reduction to 70%. Ignores other sources of Damage Reduction.', nm => ['Damage reduction only.']);
ar('Secondary Targe', 'Secondary', ['secondary'], [], 'On Shield Break: For 3s, Weak Point kills restore +48% of max Shields.', nm => ['Shield restore only.']);
ar('Arcane Excision', 'Warframe', ['all'], [], 'On Ability Slash Damage: Gain +12% Health Regeneration/s for 6s.', nm => ['Health regeneration only.']);
ar('Magus Phase', 'Operator', ['all'], [], 'On Void Sling: Each enemy passed through deals Damage equal to 6% of max Health per stack of Impact Status on the victim to other enemies within 15m.', nm => ['Operator Void Sling damage is not modelled.']);
ar('Arcane Transposition', 'Warframe', ['all'], [], 'When Health is Above 1000: Convert Health into Energy at a rate of 6/s.', nm => ['Energy only.']);
ar('Arcane Investment', 'Warframe', ['all'], [], 'On Energy Pickup: increases max Energy by 12, max 600.', nm => ['Energy only.']);

my $aura = { id => 'aura-aura-elemental-focus', name => 'Elemental Focus', source => 'aura', group => 'Aura', appliesTo => ['all'], target => 'self',
             scaling => 'none', helminth => $F, conditional => $F, condition => undef, maxStacks => 4, stackLabel => 'squad members with this aura',
             effects => [eff('sc', 0.12)], description => 'Squad receives +12% Status Chance', variants => undef, wiki => wiki('Elemental Focus'),
             notModelled => ['Assumed additive with status chance mods, like the other weapon auras. Auras of the same type stack additively per squad member (wiki Aura page).'] };

# ------------------------------------------------------------------ apply
my $audit = decode_json(rd('research/mods-audit.json'));
my $mods  = decode_json(rd('site/data/mods.json'));
my %A = map { $_->{name} => $_ } @$audit;
my %M = map { $_->{name} => $_ } @$mods;
my (@done, @missing);
for my $name (sort keys %changed) {
  my $c = $changed{$name};
  my $e = $A{$name};
  if (!$e) {
    my $m = $M{$name} or do { push @missing, $name; next };
    my $ap = ($m->{type} // '') eq 'Thrown Melee' ? 'thrown' : lc($m->{type} // 'rifle');
    $e = { id => 'mod-' . slug($ap) . '-' . slug($name), name => $name, source => 'mod', group => $m->{type}, appliesTo => [$ap], target => 'self',
           scaling => 'none', helminth => $F, conditional => $F, condition => undef, maxStacks => undef, stackLabel => undef, variants => undef,
           rarity => $m->{rarity}, notModelled => [], wiki => wiki($name),
           effects => [ map { { stat => $_->{stat}, value => $_->{value} } } grep { !$_->{conditional} } @{ $m->{effects} || [] } ] };
    push @$audit, $e; $A{$name} = $e;
  }
  for my $ef (@{ $e->{effects} }) { $ef->{value} = $c->{set}{ $ef->{stat} } if exists $c->{set}{ $ef->{stat} } && !$ef->{conditional} }
  my %have = map { $_->{stat} => 1 } @{ $e->{effects} };
  for my $s (keys %{ $c->{set} }) { push @{ $e->{effects} }, { stat => $s, value => $c->{set}{$s} } unless $have{$s} }
  for my $ad (@{ $c->{add} }) { push @{ $e->{effects} }, $ad unless $have{ $ad->{stat} } }
  $e->{desc} = $c->{desc};
  ($e->{description} = $c->{desc}) =~ s/<[^>]+>//g; $e->{description} =~ s/\r\n/ /g;
  push @done, $name;
}
for my $name (sort keys %headshot) {
  my $e = $A{$name} or do { push @missing, $name; next };
  for my $ef (@{ $e->{effects} }) { $ef->{stat} = 'headshotMult' if $ef->{stat} eq 'weakPoint' && $ef->{value} == $headshot{$name} }
  $e->{notModelled} = $headshotNote{$name};
  push @done, $name;
}
for my $n (@new) { if ($A{ $n->{name} }) { %{ $A{ $n->{name} } } = %$n } else { push @$audit, $n; $A{ $n->{name} } = $n } push @done, $n->{name} }
print "mods-audit.json: ", scalar(@done), " entries set\n";
print "not found: @missing\n" if @missing;
wr('research/mods-audit.json', $pretty->encode($audit));

my $arcanes = decode_json(rd('research/arcanes.json'));
my %AR = map { $_->{id} => $_ } @$arcanes;
for my $a (@arc) { if ($AR{ $a->{id} }) { %{ $AR{ $a->{id} } } = %$a } else { push @$arcanes, $a } }
wr('research/arcanes.json', $pretty->encode($arcanes));
print "arcanes.json: ", scalar(@arc), " U45 arcanes set (", scalar(@$arcanes), " total)\n";

my $other = decode_json(rd('research/other.json'));
my ($o) = grep { $_->{id} eq $aura->{id} } @$other;
if ($o) { %$o = %$aura } else { push @$other, $aura }
wr('research/other.json', $pretty->encode($other));
print "other.json: Elemental Focus aura set\n";
