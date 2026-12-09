#!/usr/bin/perl
# One-off patch: gives the "+X% Projectile Speed" and "+X% Accuracy" lines of the Incarnon perks a real effect (stats projSpeed and accuracy,
# 0.5 = +50%) in research/incarnon.json, the source merge_research.pl reads. Same route as tools/add_recoil_stat.pl.
# After it, regenerate site/data/incarnon.json:  perl tools/merge_research.pl TEMP_DIR   (see README), then copy the changed data file back.
# Usage: perl tools/add_incarnon_speed_accuracy.pl   (from the project root; safe to run twice)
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

# Projectile Speed perks: id => [value, condition (undef = always), mode (undef = both), notModelled: 'drop' the line | 'keep' it | replacement text]
my %speed = (
  'incarnon-angstrum-evo3-swift-deliverance'  => [0.3],
  'incarnon-ballistica-evo3-swift-deliverance' => [0.5],
  'incarnon-boltor-evo3-swift-deliverance'    => [0.6],
  'incarnon-bronco-evo2-speeding-bullet'      => [0.6, 'With Sprint Speed 1.2 or Higher'],
  'incarnon-cestra-evo3-swift-deliverance'    => [0.5],
  'incarnon-dera-evo3-swift-deliverance'      => [0.5],
  'incarnon-despair-evo3-swift-deliverance'   => [0.5],
  'incarnon-dread-evo3-swift-deliverance'     => [0.3],
  'incarnon-felarx-evo2-frictionless-flight'  => [0.5, 'While Aiming'],                       # wiki: only applies while aiming
  'incarnon-felarx-evo3-dual-mode'            => [1.0, 'Projectile Speed mode (reload toggles)', undef, 'keep'],   # the other mode (+4m Punch Through) stays unmodelled
  'incarnon-kunai-evo3-swift-deliverance'     => [0.6],
  'incarnon-miter-evo3-swift-deliverance'     => [0.5],
  'incarnon-onos-evo2-swift-deliverance'      => [0.5],
  'incarnon-paris-evo3-swift-deliverance'     => [0.6],
  'incarnon-phenmor-evo2-swift-deliverance'   => [0.8],
  'incarnon-strun-evo3-swift-deliverance'     => [0.3],
  'incarnon-stug-evo3-swift-deliverance'      => [0.5, undef, 'normal', 'Wiki: the bonus does not apply to bouncing blobs, only the initial shot; modelled for the normal attack only, not for Incarnon Form.'],
  'incarnon-torid-evo3-swift-deliverance'     => [0.5],
);
# Accuracy perks: id => [value, condition (undef = always), $like]. $like names an effect of the entry (recoil, punchThrough) whose condition / stack fields the new effect copies.
my %acc = (
  'incarnon-ballistica-evo3-voids-guidance'   => [0.4],
  'incarnon-boar-evo3-practiced-grip'         => [0.5],
  'incarnon-boltor-evo2-hunters-mantra'       => [0.4, undef, 'punchThrough'],             # With Channeled Ability active
  'incarnon-braton-evo3-voids-guidance'       => [0.6],
  'incarnon-bronco-evo3-practised-grip'       => [0.3],
  'incarnon-cestra-evo3-slayers-nerve'        => [0.06, undef, 'recoil'],                  # On Hit (6s), up to 10 stacks
  'incarnon-felarx-evo2-attuned-accuracy'     => [0.4, 'While Aiming'],
  'incarnon-furis-evo3-practiced-grip'        => [0.5],
  'incarnon-gorgon-evo2-hunters-mantra'       => [0.4, undef, 'punchThrough'],             # With Channeled Ability Active
  'incarnon-lato-evo3-voids-guidance'         => [0.5],
  'incarnon-lex-evo3-lex-talionis'            => [0.2, undef, 'recoil'],                   # On Headshot (4s), up to 4 stacks
  'incarnon-phenmor-evo2-voids-guidance'      => [0.5, undef, 'recoil'],                   # While Aiming
  'incarnon-sicarus-evo3-voids-guidance'      => [0.4],
  'incarnon-soma-evo3-practiced-grip'         => [0.5],
  'incarnon-zylok-evo3-voids-guidance'        => [0.6],
);

my ($d, $enc) = load_file('research/incarnon.json');
my (%seen, @done_s, @done_a);
for my $e (@$d) {
  my $id = $e->{id};
  my @new;      # [stat, value, cond, like, mode, noteRule]
  if (my $p = $speed{$id}) { $seen{$id} = 1; push @new, ['projSpeed', $p->[0], $p->[1], undef, $p->[2], $p->[3] // 'drop', qr/Projectile Speed/i] }
  if (my $p = $acc{$id})   { $seen{$id} = 1; push @new, ['accuracy',  $p->[0], $p->[1], $p->[2], undef, 'drop', qr/Accuracy/i] }
  for my $n (@new) {
    my ($stat, $v, $cond, $like, $mode, $rule, $re) = @$n;
    next if grep { ($_->{stat} // '') eq $stat } @{ $e->{effects} };
    my $before = scalar grep { ($_->{stat} // '') ne 'info' } @{ $e->{effects} };
    @{ $e->{effects} } = grep { ($_->{stat} // '') ne 'info' } @{ $e->{effects} };
    my $f = { stat => $stat, value => $v };
    if ($like) { my ($l) = grep { ($_->{stat} // '') eq $like } @{ $e->{effects} }; die "$id: no $like effect to copy" unless $l;
      for my $k (qw(condition condKey maxStacks stackLabel)) { $f->{$k} = $l->{$k} if defined $l->{$k} } }
    if ($cond) { $f->{condition} = $cond; unless ($before) { $e->{conditional} = JSON::PP::true; $e->{condition} = $cond } }   # an entry that carries nothing else is conditional as a whole
    $f->{mode} = $mode if $mode;
    push @{ $e->{effects} }, $f;
    if ($e->{notModelled} && $rule ne 'keep') {
      my @keep;
      for my $l (@{ $e->{notModelled} }) { if ($l =~ $re) { push @keep, $rule unless $rule eq 'drop' } else { push @keep, $l } }
      $e->{notModelled} = \@keep;
    }
    push @{ $stat eq 'projSpeed' ? \@done_s : \@done_a }, $id;
  }
}
print "projSpeed effects added (", scalar(@done_s), "): ", join(', ', @done_s), "\n";
print "accuracy effects added (", scalar(@done_a), "): ", join(', ', @done_a), "\n";
my @miss = grep { !$seen{$_} } sort(keys %speed, keys %acc); print "not found: @miss\n" if @miss;
# every perk line that still states +X% Projectile Speed / Accuracy without a matching effect (Incarnon Form notes are not perk lines)
for my $e (@$d) {
  next if $e->{id} =~ /evo1-incarnon-form$/;
  my $s = join(' ', @{ $e->{notModelled} || [] });
  for my $pair (['projSpeed', qr/\+\d+% Projectile Speed/i], ['accuracy', qr/(?:\+\d+% Accuracy|Increase Accuracy by)/i]) {
    next unless $s =~ $pair->[1];
    next if grep { ($_->{stat} // '') eq $pair->[0] } @{ $e->{effects} };
    print "STILL UNMODELLED $pair->[0]: $e->{id}: $s\n";
  }
}
wr('research/incarnon.json', $enc->encode($d));
