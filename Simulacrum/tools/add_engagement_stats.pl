#!/usr/bin/perl
# One-off patch: gives the Accuracy, Projectile Speed and Blast Range lines of weapon mods real effects
# (stats accuracy, projSpeed, blastRadius) in site/data/mods.json and in research/mods-audit.json (the source merge_research.pl reads).
# Usage: perl tools/add_engagement_stats.pl   (from the project root; safe to run twice)
use strict; use warnings;
use JSON::PP;
local $/;
sub rd { open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $t = <$f>; close $f; return $t }
sub wr { open my $f, '>:raw', $_[0] or die; print $f $_[1]; close $f }
my $compact = JSON::PP->new->canonical->ascii;
my $pretty  = JSON::PP->new->canonical->ascii->pretty;

my $AIM = 'when Aiming';
my $HIT_AIM = 'On Hit, when Aiming (9s)';
sub ef { my ($stat, $v, %o) = @_; my $e = { stat => $stat, value => $v, conditional => JSON::PP::false }; if ($o{cond}) { $e->{conditional} = JSON::PP::true; $e->{condition} = $o{cond}; $e->{condKey} = $o{key} if $o{key}; $e->{maxStacks} = $o{max} if $o{max}; $e->{stackLabel} = $o{label} if $o{label}; } return $e }
my $hitAimNote = ['The 9 s window after a hit is not tracked: the bonus is on whenever the Aiming toggle is on.'];
my %patch = (
  'Directed Convergence'    => { add => [ef('accuracy', 1.0, cond => $AIM, key => 'aim')], notModelled => undef },
  'Guided Ordnance'         => { add => [ef('accuracy', 0.3, cond => $HIT_AIM, key => 'aim')], notModelled => $hitAimNote },
  'Narrow Barrel'           => { add => [ef('accuracy', 0.3, cond => $HIT_AIM, key => 'aim')], notModelled => $hitAimNote },
  'Targeting Subsystem'     => { add => [ef('accuracy', 0.3, cond => $HIT_AIM, key => 'aim')], notModelled => $hitAimNote },
  'Resolute Focus'          => { add => [ef('accuracy', 0.5, cond => $AIM, key => 'aim')], notModelled => ['Chance to resist staggers and knockdowns is not modelled.'] },
  'Heavy Caliber'           => { add => [ef('accuracy', -0.55)] },
  'Magnum Force'            => { add => [ef('accuracy', -0.55)] },
  'Vicious Spread'          => { add => [ef('accuracy', -0.6)] },
  'Tainted Shell'           => { add => [ef('accuracy', 0.77)] },
  'Split Flights'           => { add => [ef('accuracy', -1.8, cond => 'On Hit (2s, Non-AOE bows)', max => 4, label => 'hits')], notModelled => undef },
  'Fatal Acceleration'      => { add => [ef('projSpeed', 0.4)], notModelled => undef },
  'Lethal Momentum'         => { add => [ef('projSpeed', 0.4)], notModelled => undef },
  'Terminal Velocity'       => { add => [ef('projSpeed', 0.6)], notModelled => undef },
  'Whirlwind'               => { add => [ef('projSpeed', 1.8)], notModelled => undef },
  'Entropy Flight'          => { add => [ef('projSpeed', 1.4)] },
  'Focused Acceleration'    => { add => [ef('projSpeed', 0.8, cond => $AIM, key => 'aim')], notModelled => undef },
  'Galvanized Acceleration' => { add => [ef('projSpeed', 0.3), ef('projSpeed', 0.3, cond => 'On Kill (10s)', key => 'kill', max => 2, label => 'kills')], notModelled => ['Beam range is not modelled.'] },
  'Firestorm'               => { add => [ef('blastRadius', 0.24)], notModelled => undef },
  'Fulmination'             => { add => [ef('blastRadius', 0.24)], notModelled => undef },
  'Primed Firestorm'        => { add => [ef('blastRadius', 0.44)], notModelled => undef },
  'Primed Fulmination'      => { add => [ef('blastRadius', 0.44)], notModelled => undef },
);
sub apply {
  my ($m, $p, $stripUnparsed) = @_;
  $m->{effects} ||= [];
  my %have = map { ($_->{stat} . '|' . ($_->{condition} // '')) => 1 } @{ $m->{effects} };
  for my $e (@{ $p->{add} }) { push @{ $m->{effects} }, $e unless $have{ $e->{stat} . '|' . ($e->{condition} // '') } }
  if (exists $p->{notModelled}) { if (defined $p->{notModelled}) { $m->{notModelled} = $p->{notModelled} } else { delete $m->{notModelled} } }
  if ($stripUnparsed && $m->{unparsed}) {
    @{ $m->{unparsed} } = grep { !/Accuracy|Projectile Speed|Blast Range/i } @{ $m->{unparsed} };
    delete $m->{unparsed} unless @{ $m->{unparsed} };
  }
}
my $mods = decode_json(rd('site/data/mods.json'));
my $audit = decode_json(rd('research/mods-audit.json'));
my (%doneM, %doneA);
for my $m (@$mods)  { my $p = $patch{ $m->{name} } or next; apply($m, $p, 1); $doneM{ $m->{name} } = 1 }
for my $m (@$audit) { my $p = $patch{ $m->{name} } or next; apply($m, $p, 0); $doneA{ $m->{name} } = 1 }
print "mods.json patched: ", join(', ', sort keys %doneM), "\n";
print "not found in mods.json: ", join(', ', grep { !$doneM{$_} } sort keys %patch), "\n";
print "mods-audit.json patched: ", join(', ', sort keys %doneA), "\n";
wr('site/data/mods.json', $compact->encode($mods));
wr('research/mods-audit.json', $pretty->encode($audit));
