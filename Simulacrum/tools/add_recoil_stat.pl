#!/usr/bin/perl
# One-off patch: gives the "Weapon Recoil" lines of mods, arcanes and Incarnon perks a real effect (stat recoil; -0.6 = -60% Weapon Recoil)
# in site/data/mods.json and in the research sources merge_research.pl reads (research/mods-audit.json, arcanes.json, incarnon.json).
# After it, regenerate buffs.json and incarnon.json with merge_research.pl (see README), mods.json is patched here directly as add_engagement_stats.pl did.
# Usage: perl tools/add_recoil_stat.pl   (from the project root; safe to run twice)
use strict; use warnings;
use JSON::PP;
local $/;
sub rd { open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $t = <$f>; close $f; return $t }
sub wr { open my $f, '>:raw', $_[0] or die; print $f $_[1]; close $f }
# writes a file the way it was read (compact or pretty, ASCII-escaped or UTF-8) so only the patched entries differ
sub load_file { my $t = rd($_[0]); my $d = decode_json($t); my $enc;
  for my $e (map { my $x = JSON::PP->new->canonical; $x->ascii if $_->[0]; $x->pretty if $_->[1]; $x->utf8 unless $_->[0]; $x } ([1, 0], [1, 1], [0, 0], [0, 1])) { if ($e->encode($d) eq $t) { $enc = $e; last } }
  $enc ||= JSON::PP->new->canonical->ascii->pretty;
  return ($d, $enc) }
sub ef { my ($v, %o) = @_; my $e = { stat => 'recoil', value => $v, conditional => JSON::PP::false };
  if ($o{cond}) { $e->{conditional} = JSON::PP::true; $e->{condition} = $o{cond}; $e->{condKey} = $o{key} if $o{key}; $e->{maxStacks} = $o{max} if $o{max}; $e->{stackLabel} = $o{label} if $o{label}; }
  return $e }

# ---- weapon mods (mods.json and mods-audit.json)
my %mod = (
  'Stabilizer' => -0.6, 'Steady Hands' => -0.6, 'Counterbalance' => -0.6,
  'Primed Stabilizer' => -0.85, 'Primed Steady Hands' => -0.85, 'Primed Counterbalance' => -0.85,
  'Vile Precision' => -0.9,
);
sub patch_mod {
  my ($m) = @_; my $v = $mod{ $m->{name} } or return 0;
  $m->{effects} ||= [];
  push @{ $m->{effects} }, ef($v) unless grep { $_->{stat} eq 'recoil' } @{ $m->{effects} };
  delete $m->{notModelled};
  if ($m->{unparsed}) { @{ $m->{unparsed} } = grep { !/Weapon Recoil/i } @{ $m->{unparsed} }; delete $m->{unparsed} unless @{ $m->{unparsed} }; }
  return 1;
}
for my $f ('site/data/mods.json', 'research/mods-audit.json') {
  my ($d, $enc) = load_file($f); my @done;
  for my $m (@$d) { push @done, $m->{name} if patch_mod($m) }
  print "$f patched: ", join(', ', sort @done), "\n";
  wr($f, $enc->encode($d));
}

# ---- arcanes (research/arcanes.json): every effect is -50% Weapon Recoil
{
  my ($d, $enc) = load_file('research/arcanes.json'); my @done;
  for my $a (@$d) {
    if ($a->{id} eq 'arcane-kitgun-pax-soar') {
      next if grep { ($_->{stat} // '') eq 'recoil' } @{ $a->{effects} };
      push @{ $a->{effects} }, ef(-0.5);   # the entry is already conditional: While airborne
      $a->{notModelled} = ['Accuracy and aim glide / wall latch duration only.']; push @done, $a->{id};
    } elsif ($a->{id} =~ /^arcane-(primary|secondary)-\1-deadhead$/) {
      next if grep { ($_->{stat} // '') eq 'recoil' } @{ $a->{effects} };
      push @{ $a->{effects} }, { flat => JSON::PP::true, stat => 'recoil', value => -0.5 };   # passive at rank 5 like the headshot bonus, so flat (not per stack)
      delete $a->{notModelled}; push @done, $a->{id};
    }
  }
  print "research/arcanes.json patched: ", join(', ', @done), "\n";
  wr('research/arcanes.json', $enc->encode($d));
}

# ---- Incarnon perks (research/incarnon.json). [value, replacement for a notModelled line that also names accuracy (undef: drop the recoil line), condition, stacks]
my %perk = (
  'incarnon-ballistica-evo3-voids-guidance'    => [-0.4],
  'incarnon-braton-evo3-voids-guidance'        => [-0.6],
  'incarnon-bronco-evo3-kinetic-battle'        => [-0.5],
  'incarnon-burston-evo3-kinetic-battle'       => [-0.5],
  'incarnon-dual-toxocyst-evo3-marksmans-hand' => [-0.5],
  'incarnon-felarx-evo2-kinetic-baffle'        => [-0.5, undef, 'While Aiming'],
  'incarnon-gorgon-evo3-voids-guidance'        => [-0.5],
  'incarnon-laetum-evo2-marksmans-hand'        => [-0.4],
  'incarnon-lato-evo3-voids-guidance'          => [-0.5],
  'incarnon-latron-evo3-marksmans-hand'        => [-0.6],
  'incarnon-onos-evo2-marksmans-hand'          => [-0.3],
  'incarnon-phenmor-evo2-voids-guidance'       => [-0.5, '+50% Accuracy while Aiming', 'While Aiming'],
  'incarnon-soma-evo3-kinetic-battle'          => [-0.5],
  'incarnon-sybaris-evo3-marksmans-hand'       => [-0.6],
  'incarnon-vasto-evo3-marksmans-hand'         => [-0.5],
  'incarnon-vectis-evo3-marksmans-hand'        => [-0.6],
  'incarnon-zylok-evo3-voids-guidance'         => [-0.6],
  'incarnon-cestra-evo3-slayers-nerve'         => [-0.06, 'On Hit: +6% Accuracy for 6s. Stacks up to 10x.', 'On Hit (6s)', 10],
  'incarnon-lex-evo3-lex-talionis'             => [-0.2, 'On Headshot: +20% Accuracy for 4s. Stacks up to 4x.', 'On Headshot (4s)', 4],
);
{
  my ($d, $enc) = load_file('research/incarnon.json'); my @done;
  for my $e (@$d) {
    my $p = $perk{ $e->{id} } or next;
    my ($v, $repl, $cond, $max) = @$p;
    next if grep { ($_->{stat} // '') eq 'recoil' } @{ $e->{effects} };
    @{ $e->{effects} } = grep { ($_->{stat} // '') ne 'info' } @{ $e->{effects} };
    my $f = { stat => 'recoil', value => $v };
    if ($cond) { $f->{condition} = $cond; $e->{conditional} = JSON::PP::true; $e->{condition} = $cond; }
    if ($max)  { $f->{maxStacks} = $max; $e->{maxStacks} = $max; $e->{stackLabel} = 'stacks'; $e->{scaling} = 'stacks'; }
    push @{ $e->{effects} }, $f;
    if ($e->{notModelled}) {
      my @keep;
      for my $l (@{ $e->{notModelled} }) { if ($l =~ /recoil/i) { push @keep, $repl if defined $repl } else { push @keep, $l } }
      $e->{notModelled} = \@keep;
    }
    push @done, $e->{id};
  }
  print "research/incarnon.json patched (", scalar(@done), "): ", join(', ', @done), "\n";
  my %d = map { $_ => 1 } @done; my @miss = grep { !$d{$_} } sort keys %perk; print "not found or already patched: @miss\n" if @miss;
  wr('research/incarnon.json', $enc->encode($d));
}
