#!/usr/bin/perl
# Gives weapons and mods that have no picture in site/data/art-items.json their wiki picture, listed in
# tools/art/wiki-item-art.json (Update 45 items that the game export used by tools/art/items.cjs does not have yet).
# Entries that already have a picture are left alone; new ones are added at the end of "mod" / "weapon",
# in the file's own layout (run it again after items.cjs, which writes that file anew).
# Usage (from Simulacrum/): perl tools/art/add_wiki_item_art.pl
use strict;
use warnings;
use JSON::PP;

sub slurp { my ($p) = @_; open my $f, '<:raw', $p or die "$p: $!"; local $/; my $t = <$f>; close $f; return $t; }
my $path = 'site/data/art-items.json';
my $text = slurp($path);
my $art  = decode_json($text);
my $wiki = decode_json(slurp('tools/art/wiki-item-art.json'));
my $enc  = JSON::PP->new->ascii(0);
my ($n, %next) = (0);
# kind => text that ends its section in the file
my %end = (mod => qr/\n  \}\n \},\n "weapon": \{/, weapon => qr/\n  \}\n \},\n "enemy": \{/);
my %close = (mod => "\n  },\n%s\n },\n \"weapon\": {", weapon => "\n  },\n%s\n },\n \"enemy\": {");
for my $kind (qw(mod weapon)) {
  my @add;
  for my $name (sort keys %{ $wiki->{$kind} }) {
    next if $art->{$kind}{$name};
    push @add, '  ' . $enc->encode($name) . ": {\n   \"url\": " . $enc->encode($wiki->{base} . $wiki->{$kind}{$name}) . "\n  }";
  }
  next unless @add;
  my $rep = sprintf($close{$kind}, join(",\n", @add));
  $text =~ s/$end{$kind}/$rep/ or die "end of \"$kind\" not found in art-items.json\n";
  $n += @add;
}
decode_json($text);   # still valid JSON
open my $out, '>:raw', $path or die $!;
print $out $text;
close $out;
print "$n pictures added\n";
