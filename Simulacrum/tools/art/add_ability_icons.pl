#!/usr/bin/perl
# Gives the Warframe abilities, ability debuffs, Helminth entries and passives of buffs.json that have no
# picture in site/data/art-buffs.json one (run it again after tools/art/buffs.cjs, which writes that file anew).
#
#   abilities, debuffs, Helminth: their wiki icon, listed in tools/art/ability-icons-wiki.json
#                                 (Module:Ability/data, matched by Warframe and ability name)
#   passives:                     the wiki has no passive icons, so a passive shows its Warframe's
#                                 picture (the group tile "ability|<Warframe>", else its wiki portrait
#                                 from "portraits" in the same file)
#
# Entries that already have a picture are left alone; new ones are added at the end of "buff",
# in the file's own layout, so the file keeps its order.
# Usage (from Simulacrum/): perl tools/art/add_ability_icons.pl
use strict;
use warnings;
use JSON::PP;

my $root = '.';
sub slurp { my ($p) = @_; open my $f, '<:raw', $p or die "$p: $!"; local $/; my $t = <$f>; close $f; return $t; }

my $buffs = decode_json(slurp("$root/site/data/buffs.json"));
my $artText = slurp("$root/site/data/art-buffs.json");
my $art = decode_json($artText);
my $wiki = decode_json(slurp("$root/tools/art/ability-icons-wiki.json"));

my $enc = JSON::PP->new->ascii(0);
my (@add, @left);
for my $e (@$buffs) {
  next unless $e->{source} =~ /^(ability|debuff|invigoration|passive)$/;
  next if $art->{buff}{ $e->{id} };
  my $look;
  if (my $file = $wiki->{icons}{ $e->{id} }) { $look = { url => $wiki->{base} . $file }; }
  elsif ($e->{source} eq 'passive' and my $g = $art->{group}{ 'ability|' . $e->{group} }) {
    $look = { url => $g->{url} };
    $look->{invert} = JSON::PP::true if $g->{invert};
    $look->{cover} = JSON::PP::true if $g->{cover};
  }
  elsif ($e->{source} eq 'passive' and my $p = $wiki->{portraits}{ $e->{group} }) { $look = { url => $wiki->{base} . $p }; }
  if (!$look) { push @left, "$e->{id} ($e->{group}, $e->{name})"; next; }
  my @lines = map { '   ' . $enc->encode($_) . ': ' . ($_ eq 'url' ? $enc->encode($look->{$_}) : 'true') } grep { exists $look->{$_} } qw(url invert cover);
  push @add, '  ' . $enc->encode($e->{id}) . ": {\n" . join(",\n", @lines) . "\n  }";
}

if (@add) {
  my $n = ($artText =~ s/\n  \}\n \},\n "group": \{/"\n  },\n" . join(",\n", @add) . "\n },\n \"group\": {"/e);
  die "end of \"buff\" not found in art-buffs.json\n" unless $n;
  decode_json($artText);   # still valid JSON
  open my $out, '>:raw', "$root/site/data/art-buffs.json" or die $!;
  print $out $artText;
  close $out;
}
# The Warframe tiles of the Buffs view (group "ability|<Warframe>") that have no picture get the same wiki portrait.
my @groups;
my %seen;
for my $e (@$buffs) {
  next unless $e->{source} =~ /^(ability|passive)$/;
  my $key = 'ability|' . $e->{group};
  next if $seen{$key}++ or $art->{group}{$key};
  my $p = $wiki->{portraits}{ $e->{group} } or do { push @left, "tile $key"; next };
  push @groups, '  ' . $enc->encode($key) . ": {\n   \"url\": " . $enc->encode($wiki->{base} . $p) . "\n  }";
}
if (@groups) {
  my $n = ($artText =~ s/\n  \}\n \}\n\}(\n?)\z/"\n  },\n" . join(",\n", @groups) . "\n }\n}$1"/e);
  die "end of \"group\" not found in art-buffs.json\n" unless $n;
  decode_json($artText);
  open my $out, '>:raw', "$root/site/data/art-buffs.json" or die $!;
  print $out $artText;
  close $out;
}

print scalar(@add), " pictures added, ", scalar(@groups), " Warframe tiles added\n";
print "Still without a picture:\n", map { "  $_\n" } @left if @left;
