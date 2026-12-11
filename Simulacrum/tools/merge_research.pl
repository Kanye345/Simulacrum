#!/usr/bin/perl
# Merges the buff research (research/*.json) into the calculator data. Run after tools/convert.pl:
#   perl tools/merge_research.pl [SITE_DATA_DIR] [RESEARCH_DIR]
# Writes site/data/mods.json (audited effects, weapon-specific augments restricted to weapons),
#        site/data/buffs.json (arcanes + the ability files + other, deduplicated against mods; the ability files are
#        abilities-v3-1..10, -helminth, -vehicles once abilities-v3-1.json exists, else abilities-v2-A..D),
#        site/data/incarnon.json (Incarnon evolutions),
#        site/data/weapons.json and enemies.json when research/u45-extra.json exists (records the wiki does not have yet).
# The research files are plain JSON: they are parsed, never executed.
use strict; use warnings;
use FindBin qw($Bin);
use JSON::PP;

my $DATA = $ARGV[0] || "$Bin/../site/data";
my $RES  = $ARGV[1] || "$Bin/../research";
my $json = JSON::PP->new->canonical->ascii;

sub slurp { my $f = shift; open my $fh, '<:raw', $f or die "read $f: $!"; local $/; my $t = <$fh>; close $fh; return $t }
sub load  { my $f = shift; my $d = eval { decode_json(slurp($f)) }; die "bad JSON in $f: $@" unless $d; return $d }
sub dump_json {
  my ($f, $d) = @_;
  my $txt = $json->encode($d);
  open my $fh, '>:raw', $f or die "write $f: $!"; print $fh $txt; close $fh;
  my $back = load($f);
  die "validation failed for $f" unless ref $back eq 'ARRAY' && @$back == @$d;
  printf "%-14s %5d records %9d bytes (re-read OK)\n", (split m{[/\\]}, $f)[-1], scalar @$back, length $txt;
}
sub clone { return decode_json($json->encode($_[0])) }

my $mods    = load("$DATA/mods.json");
my $weapons = load("$DATA/weapons.json");
my $audit   = load("$RES/mods-audit.json");

# ------------------------------------------------------------------ weapons and enemies the wiki does not have yet
# research/u45-extra.json holds records in the site/data format, read from the game's own data. A record is added
# only while the wiki data has no record of that name, so the wiki takes over once it catches up.
my $enemies;
if (-e "$RES/u45-extra.json") {
  my $extra = load("$RES/u45-extra.json");
  $enemies = load("$DATA/enemies.json");
  my %wn = map { $_->{name} => 1 } @$weapons;
  my %en = map { $_->{name} => 1 } @$enemies;
  my @w = grep { !$wn{ $_->{name} } } @{ $extra->{weapons} || [] };
  my @e = grep { !$en{ $_->{name} } } @{ $extra->{enemies} || [] };
  push @$weapons, @w; push @$enemies, @e;
  print "u45-extra: ", scalar(@w), " weapons, ", scalar(@e), " enemies added\n";
}

# ------------------------------------------------------------------ mods
my %byname = map { $_->{name} => $_ } @$mods;

# mod type label for a weapon (display only: compatibility of an augment is the explicit weapon list)
sub type_of_weapon {
  my $w = shift; my $c = $w->{class} // '';
  return 'Shotgun' if $w->{slot} eq 'primary' && $c eq 'Shotgun';
  return 'Sniper'  if $w->{slot} eq 'primary' && $c eq 'Sniper Rifle';
  return 'Bow'     if $w->{slot} eq 'primary' && $c eq 'Bow';
  return 'Rifle'   if $w->{slot} eq 'primary';
  return 'Pistol'  if $w->{slot} eq 'secondary';
  return 'Thrown Melee' if $w->{slot} eq 'melee' && $c eq 'Glaive';
  return 'Melee'   if $w->{slot} eq 'melee';
  return 'Archgun' if $w->{slot} eq 'archgun';
  return 'Archmelee' if $w->{slot} eq 'archmelee';
  return 'Rifle';
}

# Weapons an augment fits: the weapon named by the Lua Type field and its cosmetic variants
# (Prime, Wraith, Vandal, Prisma, Mk1-, Dex, Synoid, Rakta, Sancti, Kuva, Tenet, Telos, Secura, Carmine, Coda, Vaykor).
# An augment whose Type already is a Prime weapon (Paris Prime, Soma Prime, ...) fits that weapon only.
sub weapons_for {
  my $t = shift; my @out;
  my $q = quotemeta $t;
  for my $w (@$weapons) {
    next if $w->{slot} eq 'companion';
    my $n = $w->{name};
    if ($n eq $t) { push @out, $w; next }
    next if $t =~ /\bPrime$/;
    if ($n =~ /^(?:(?:Prisma|Dex|Synoid|Rakta|Sancti|Kuva|Tenet|Telos|Secura|Carmine|Coda|Vaykor|Prime)\s+|Mk1-)$q$/ || $n =~ /^$q\s+(?:Prime|Wraith|Vandal|Prisma|Umbra)$/) { push @out, $w }
  }
  return @out;
}

my ($n_aug, $n_aug_drop, $n_replaced, $n_added) = (0, 0, 0, 0);
my @drop;
for my $m (@$mods) {
  next unless defined $m->{augmentFor};
  my @w = weapons_for($m->{augmentFor});
  if (!@w) { push @drop, $m->{name}; next }
  $m->{weapons} = [ sort map { $_->{name} } @w ];
  $m->{type} = type_of_weapon($w[0]);
  $n_aug++;
}
if (@drop) {
  my %d = map { $_ => 1 } @drop;
  @$mods = grep { !$d{$_->{name}} } @$mods;
  $n_aug_drop = @drop;
  print "dropped augments with no matching weapon: ", join(', ', @drop), "\n";
}
%byname = map { $_->{name} => $_ } @$mods;

my %APPLY_TYPE = (rifle => 'Rifle', shotgun => 'Shotgun', pistol => 'Pistol', melee => 'Melee', thrown => 'Thrown Melee',
                  archgun => 'Archgun', archmelee => 'Archmelee', sniper => 'Sniper', bow => 'Bow', primary => 'Primary', claws => 'Claws');
my @skipped;
for my $a (@$audit) {
  my $eff = clone($a->{effects} || []);
  my $nm = $a->{notModelled} && @{ $a->{notModelled} } ? $a->{notModelled} : undef;
  my $m = $byname{ $a->{name} };
  if ($m) {
    # an audited effect replaces the parsed one of the same stat and condition: keep the heavyX2 / bowX2 flags the parse read from the card
    # ("(x2 for Heavy Attacks)", "(x2 for Bows)") unless the audit sets the flag itself (Galvanized Steel and Amalgam Ripkas True Steel lost heavyX2 this way)
    for my $x (@$eff) {
      for my $flag (qw(heavyX2 bowX2)) {
        next if exists $x->{$flag};
        my ($y) = grep { $_->{stat} eq $x->{stat} && ($_->{$flag}) && (($_->{condition} // '') eq ($x->{condition} // '')) } @{ $m->{effects} || [] };
        next unless $y;
        $x->{$flag} = JSON::PP::true;
        print "audit entry $a->{name}: kept $flag on the $x->{stat} effect from the parsed card text\n";
      }
    }
    $m->{effects} = $eff;
    $m->{modSet} = $a->{mod}{modSet} if $a->{mod} && defined $a->{mod}{modSet};      # a piece of a mod set (Vigilante Supplies)
    delete $m->{unparsed};
    $m->{notModelled} = $nm if $nm;
    $m->{rarity} = $a->{rarity} if !defined $m->{rarity} && defined $a->{rarity};
    $m->{desc} = $a->{mod}{desc} if $a->{mod} && defined $a->{mod}{desc};          # card text of a mod whose Lua description is out of date (Primed Heavy Trauma)
    $m->{desc} = $a->{desc} if defined $a->{desc} && !($a->{mod} && defined $a->{mod}{desc});   # in-game text given at the top level
    $n_replaced++;
  } else {
    my $g = $a->{group} // '';
    if ($g eq 'Aura' || $g eq 'Robotic' || $g =~ /^Necramech/) { push @skipped, $a->{name}; next }     # auras live in buffs.json; no Necramech weapons in the data
    my $ap = $a->{appliesTo} || [];
    my ($first) = grep { $APPLY_TYPE{$_} } @$ap;
    my $card = $a->{mod} || {};                                                          # optional "mod": the card fields of a mod the Lua module lacks (type, maxRank, drain, polarity, modSet, desc)
    if (!$first && !$card->{type}) { push @skipped, $a->{name}; next }
    my $o = { name => $a->{name}, type => ($card->{type} // $APPLY_TYPE{$first}), desc => ($card->{desc} // $a->{desc} // $a->{description}), effects => $eff, source => 'research' };
    $o->{$_} = $card->{$_} // $a->{$_} for grep { defined($card->{$_} // $a->{$_}) } qw(maxRank drain polarity modSet);
    if ($g =~ /^(.+?) \((?:Shotgun|Pistol|Rifle|Bow|Sniper Rifle)\)$/) {                 # augment named by weapon, not flagged in the Lua
      my @w = weapons_for($1);
      if (!@w) { push @skipped, $a->{name}; next }
      $o->{weapons} = [ sort map { $_->{name} } @w ]; $o->{type} = type_of_weapon($w[0]); $o->{augmentFor} = $1;
    } elsif ($g =~ /^(.+?) \(set mod\)$/) {                                                 # Contempt mods: one melee class each
      my $cl = $1; (my $sing = $cl) =~ s/s$//;
      my @w = grep { $_->{slot} eq 'melee' && (($_->{class} // '') eq $cl || ($_->{class} // '') eq $sing) } @$weapons;
      if (!@w) { push @skipped, $a->{name}; next }
      $o->{weapons} = [ sort map { $_->{name} } @w ];
    } elsif ($g =~ /\(No AoE\)$/) { $o->{incompTags} = ['AOE'] }
    $o->{rarity} = $a->{rarity} if defined $a->{rarity};
    $o->{notModelled} = $nm if $nm;
    push @$mods, $o; $byname{ $o->{name} } = $o; $n_added++;
  }
}
print "audit entries not added as mods (aura/robotic/no weapon scope): ", join(', ', @skipped), "\n" if @skipped;
# Pieces of the Vigilante and Gladiator sets that are weapon mods: the research set entries carry modSet, the mod gets it (state.js equippedSets counts the equipped pieces).
# The set entries themselves are dropped below as duplicates of the weapon mods.
{
  my $oth = load("$RES/other.json"); my $n_set = 0;
  for my $e (@$oth) {
    next unless defined $e->{modSet} && $byname{ $e->{name} };
    $byname{ $e->{name} }{modSet} = $e->{modSet}; $n_set++;
  }
  print "modSet written to $n_set weapon mods from research/other.json\n";
}
# Flawed mods are not wanted anywhere (class Flawed or a name starting with "Flawed ")
my $n_flawed = scalar grep { ($_->{class} // '') eq 'Flawed' || $_->{name} =~ /^Flawed / } @$mods;
@$mods = grep { !(($_->{class} // '') eq 'Flawed' || $_->{name} =~ /^Flawed /) } @$mods;
print "removed $n_flawed Flawed mods\n";
@$mods = sort { lc $a->{name} cmp lc $b->{name} } @$mods;
my ($n_claws) = scalar grep { $_->{type} eq 'Claws' } @$mods;
print "mods: $n_replaced audited, $n_added added, $n_aug weapon augments restricted to weapons ($n_aug_drop dropped), $n_claws companion Claws mods\n";
dump_json("$DATA/mods.json", $mods);

# ------------------------------------------------------------------ buffs
%byname = map { $_->{name} => $_ } @$mods;
my %WEAPON_TYPES = map { $_ => 1 } ('Rifle', 'Primary', 'Shotgun', 'Pistol', 'Secondary', 'Melee', 'Archgun', 'Archmelee', 'Sniper', 'Bow', 'Assault Rifle', 'Thrown Melee', 'Claws');

# The ability research files, in order: v3 (1..10, helminth, vehicles) once the numbered batches have started (abilities-v3-1.json exists), else the v2 files A..D.
# A lone abilities-v3-vehicles.json (written first) does not switch the set, or every frame would be lost.
# Conflict and notes files (abilities-v3-N-conflicts.json, *-notes*) are not entry lists.
sub ability_files {
  my @v3 = grep { m{/abilities-v3-[^/]*\.json$} && !m{-conflicts\.json$} && !m{-notes[^/]*$} } glob("$RES/abilities-v3-*.json");
  return ([qw(abilities-v2-A abilities-v2-B abilities-v2-C abilities-v2-D)], 'v2') unless grep { m{/abilities-v3-1\.json$} } @v3;
  my %have = map { m{/(abilities-v3-[^/]*)\.json$} ? ($1 => 1) : () } @v3;
  my @order = ((map { "abilities-v3-$_" } 1 .. 10), 'abilities-v3-helminth', 'abilities-v3-vehicles');
  my %known = map { $_ => 1 } @order;
  my @unknown = grep { !$known{$_} } sort keys %have;
  die "unexpected ability file(s): " . join(', ', @unknown) if @unknown;
  my @missing = grep { !$have{$_} } @order;
  print "warning: ability files missing from the v3 set: ", join(', ', @missing), "\n" if @missing;
  return ([grep { $have{$_} } @order], 'v3');
}

# Checks the v3 fields of one entry; dies with the id. Augment keys are unique per entry; aug / augOff of an effect and aug of a choice name one of them.
sub check_augments {
  my $e = shift;
  my %key;
  for my $a (@{ $e->{augments} || [] }) {
    die "augment without key in $e->{id}" unless defined $a->{key} && length $a->{key};
    die "duplicate augment key $a->{key} in $e->{id}" if $key{ $a->{key} }++;
  }
  for my $x (@{ $e->{effects} || [] }) {
    for my $f (qw(aug augOff)) {
      next unless defined $x->{$f};
      die "effect $f '$x->{$f}' names no augment of $e->{id}" unless $key{ $x->{$f} };
    }
  }
  for my $c (@{ $e->{choices} || [] }) {
    next unless defined $c->{aug};
    die "choice aug '$c->{aug}' names no augment of $e->{id}" unless $key{ $c->{aug} };
  }
}

# Boolean flags are JSON booleans. Some research files carry the strings "JSON::PP::true", "JSON::PP::false" (a writer that printed the object) or "T" (subsumable, variable): fixed here, counted in $FIXED_BOOLS.
my $FIXED_BOOLS = 0;
sub fix_bools {
  my ($v, $key) = @_;
  if (ref $v eq 'HASH')  { $v->{$_} = fix_bools($v->{$_}, $_) for keys %$v; return $v }
  if (ref $v eq 'ARRAY') { $_ = fix_bools($_, $key) for @$v; return $v }
  if (defined $v && !ref $v) {
    if ($v eq 'JSON::PP::true')  { $FIXED_BOOLS++; return JSON::PP::true }
    if ($v eq 'JSON::PP::false') { $FIXED_BOOLS++; return JSON::PP::false }
    if ($v eq 'T' && defined $key && $key =~ /^(?:subsumable|variable)$/) { $FIXED_BOOLS++; return JSON::PP::true }
  }
  return $v;
}

sub tidy {
  my $e = shift;
  my %c = %$e;
  fix_bools(\%c);
  delete $c{variantsRaw}; delete $c{changes};   # research-only fields
  # replaces lists the old ids an entry took over (and its own id): kept as formerIds, without its own id
  my @former = grep { $_ ne $e->{id} } @{ delete($c{replaces}) || [] };
  $c{formerIds} = \@former if @former;
  # an augment keeps only the fields the calculator reads
  if ($c{augments}) {
    $c{augments} = [ map { my $a = $_; +{ map { $_ => $a->{$_} } grep { defined $a->{$_} } qw(key name wiki description weaponEffect notModelled) } } @{ $c{augments} } ];
  }
  for my $k (keys %c) {
    my $v = $c{$k};
    delete $c{$k} if !defined $v || (ref $v eq 'ARRAY' && !@$v);
  }
  return \%c;
}

my (@buffs, $dupe);
my %seenid;
my ($abil_files, $abil_set) = ability_files();
print "ability research files ($abil_set): ", join(', ', @$abil_files), "\n";
for my $f ('arcanes', @$abil_files, 'other') {
  my $d = load("$RES/$f.json");
  for my $e (@$d) {
    my $mod = $byname{ $e->{name} };
    if ($mod && $WEAPON_TYPES{ $mod->{type} } && ($e->{source} ne 'set' || $e->{name} !~ /Set Bonus/i)) { $dupe++; next }
    die "duplicate id $e->{id}" if $seenid{ $e->{id} }++;
    check_augments($e);
    push @buffs, tidy($e);
  }
}
# An old id may be named by one entry only (it must not be a live id either: checked after the Incarnon entries are in).
my %former;
for my $e (@buffs) {
  for my $old (@{ $e->{formerIds} || [] }) {
    die "old id $old is in formerIds of both $former{$old} and $e->{id}" if $former{$old} && $abil_set eq 'v3';
    $former{$old} = $e->{id};
  }
}
print "buffs: dropped $dupe entries that duplicate weapon mods in mods.json\n";
print "warning: $FIXED_BOOLS boolean strings in the research files were converted to JSON booleans (fix the research source)\n" if $FIXED_BOOLS;
dump_json("$DATA/buffs.json", \@buffs);
my %bs; $bs{ $_->{source} }++ for @buffs;
print "buffs by source: ", join(', ', map { "$_=$bs{$_}" } sort keys %bs), "\n";

# ------------------------------------------------------------------ incarnon
my $inc = load("$RES/incarnon.json");
my $famMap = load("$RES/incarnon-families.json");   # Genesis family -> weapons, from the wiki Incarnon page
my %wname = map { $_->{name} => 1 } @$weapons;
my %famW;
for my $e (@$inc) {
  my $g = $e->{group};
  next if $famW{$g};
  my %s = map { $_ => 1 } ($famMap->{$g} ? @{ $famMap->{$g} } : ($g));
  $s{$_} = 1 for keys %{ $e->{variants} || {} };
  $famW{$g} = [ sort keys %s ];
}
for my $g (sort keys %famW) {
  $famW{$g} = [ sort keys %{ { map { $_ => 1 } @{ $famW{$g} } } } ];
}
my $bad = 0;
for my $g (sort keys %famW) {
  my @ok = grep { $wname{$_} } @{ $famW{$g} };
  $bad++ unless @ok;
  printf "family %-16s -> %s%s
", $g, join(", ", @ok), (@ok < @{ $famW{$g} } ? "   [not in weapons.json: " . join(", ", grep { !$wname{$_} } @{ $famW{$g} }) . "]" : "");
  $famW{$g} = \@ok;
}
die "families with no weapon" if $bad;
print scalar(keys %famW), " Incarnon families mapped
";
for my $e (@$inc) { $e->{weapons} = $famW{ $e->{group} } }
my @inc = map { tidy($_) } @$inc;
for my $e (@inc) { die "duplicate id $e->{id}" if $seenid{ $e->{id} }++ }
dump_json("$DATA/incarnon.json", \@inc);
# the v2 files list live ids in replaces too (their own file's older entries), so the check is for the v3 set
for my $old (sort keys %former) { die "old id $old (formerIds of $former{$old}) is also a live id" if $seenid{$old} && $abil_set eq 'v3' }
print "incarnon: ", scalar(@inc), " entries\n";

if ($enemies) {
  @$weapons = sort { $a->{slot} cmp $b->{slot} or lc $a->{name} cmp lc $b->{name} } @$weapons;
  @$enemies = sort { lc $a->{name} cmp lc $b->{name} } @$enemies;
  dump_json("$DATA/weapons.json", $weapons);
  dump_json("$DATA/enemies.json", $enemies);
}
