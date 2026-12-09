#!/usr/bin/perl
# One-off patch: gives the Beam Range lines of mods a real effect (stat beamRange = flat metres, beamRangePct = fraction, 0.3 = +30% Beam Range)
# in site/data/mods.json and research/mods-audit.json (the file merge_research.pl reads). Beam attacks only: the engine adds them to the beam's range.
# Usage: perl tools/add_beam_range_stat.pl   (from the project root; safe to run twice)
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
sub has { my ($m, $stat) = @_; return scalar grep { ($_->{stat} // '') eq $stat } @{ $m->{effects} || [] } }

# name => sub that adds the effects and returns the replacement notModelled lines (or undef to drop them)
my %mod = (
  'Ruinous Extension' => sub { my ($m) = @_; push @{ $m->{effects} }, { stat => 'beamRange', value => 8, conditional => JSON::PP::false } unless has($m, 'beamRange'); return undef },
  'Sinister Reach'    => sub { my ($m) = @_; push @{ $m->{effects} }, { stat => 'beamRange', value => 12, conditional => JSON::PP::false } unless has($m, 'beamRange'); return undef },
  'Sequence Burn'     => sub { my ($m) = @_; push @{ $m->{effects} }, { stat => 'beamRange', value => 20, conditional => JSON::PP::false } unless has($m, 'beamRange'); return ["The +1 'Sequence' radial effect is not modelled."] },
  # +30% Projectile Speed and +30% Beam Range, and the same again On Kill (10 s, up to 2 stacks): the Beam Range lines copy the projSpeed lines
  'Galvanized Acceleration' => sub {
    my ($m) = @_;
    unless (has($m, 'beamRangePct')) {
      my @add;
      for my $e (@{ $m->{effects} }) { next unless ($e->{stat} // '') eq 'projSpeed'; my %c = %$e; $c{stat} = 'beamRangePct'; push @add, \%c; }
      push @{ $m->{effects} }, @add;
    }
    return undef;
  },
);
sub patch_mod {
  my ($m) = @_; my $fn = $mod{ $m->{name} } or return 0;
  my $nm = $fn->($m);
  if ($nm) { $m->{notModelled} = $nm } else { delete $m->{notModelled} }
  return 1;
}
for my $f ('site/data/mods.json', 'research/mods-audit.json') {
  my ($d, $enc) = load_file($f); my @done;
  for my $m (@$d) { push @done, $m->{name} if patch_mod($m) }
  print "$f patched: ", join(', ', sort @done), "\n";
  wr($f, $enc->encode($d));
}
