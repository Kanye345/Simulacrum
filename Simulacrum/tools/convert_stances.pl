#!/usr/bin/perl
# Converts the wiki's Module:Stances/data (Lua, read as text, never run) to site/data/stances.json.
# Usage: perl tools/convert_stances.pl research/wiki_raw/Module_Stances_data.lua site/data
use strict; use warnings;
use FindBin;
use lib $FindBin::Bin;
use JSON::PP;
binmode STDOUT, ":utf8";
use File::Temp qw(tempfile);
use luaparse qw(parse_lua_file);

my ($src, $outdir) = @ARGV;
die "usage: perl tools/convert_stances.pl Module_Stances_data.lua OUT_DIR\n" unless $src && $outdir;

# The file has a SHARED_COMBOS table and a function before the data: cut out the StanceData literal.
open my $fh, '<:raw', $src or die "cannot open $src: $!";
local $/; my $raw = <$fh>; close $fh;
$raw =~ /^local StanceData = \{/m or die "no 'local StanceData = {' in $src";
my $from = $-[0] + length("local StanceData = ");
my $to = rindex($raw, "\nreturn ");
die "no final return" if $to < 0;
my $lit = substr($raw, $from, $to - $from);
my ($tfh, $tmp) = tempfile(SUFFIX => '.lua', UNLINK => 1);
binmode $tfh, ':raw'; print $tfh $lit; close $tfh;
my $data = parse_lua_file($tmp);

my @SHARED = qw(Heavy Slide Aerial Wall Finisher Slam);
my @OWN    = ('Neutral', 'Forward', 'Block', 'Forward Block');
my %NOSHARE = ('Ravenous Wraith' => 1);   # the module gives it no shared combos

sub num { my $v = shift; defined $v && $v ne '' ? 0 + $v : undef }
sub round { sprintf('%.6f', $_[0]) + 0 }

sub procs_of {   # one entry of Procs: "" | "Bleed" | { "Bleed", "Lifted" }
  my $p = shift;
  return () unless defined $p;
  return grep { defined $_ && $_ ne '' } @$p if ref $p eq 'ARRAY';
  return $p eq '' ? () : ($p);
}

sub build_combo {
  my ($key, $c) = @_;
  my (@hits, $total, $direct, $count, $slash);
  $total = $direct = $count = $slash = 0;
  my $ai = 0;
  for my $att (@{ $c->{Attacks} || [] }) {
    $ai++;
    my @dmg = @{ $att->{Dmg} || [] };
    for my $i (0 .. $#dmg) {
      my $d = ($dmg[$i] // 0) / 100;
      my $n = ($att->{Hits} && defined $att->{Hits}[$i]) ? $att->{Hits}[$i] : 1;
      my %h = (attack => $ai, dmg => round($d), count => 0 + $n);
      my @pr = procs_of($att->{Procs} ? $att->{Procs}[$i] : undef);
      $h{procs} = \@pr;
      my $ty = $att->{Types} ? $att->{Types}[$i] : undef;
      $h{type} = $ty if defined $ty && $ty ne '';
      $h{shape} = $att->{Shape} if defined $att->{Shape} && $att->{Shape} ne '';
      my %tm;
      for my $k (qw(Slash Impact Puncture)) {
        my $a = $att->{$k . 'Multiplier'};
        my $m = (ref $a eq 'ARRAY') ? $a->[$i] : undef;
        $tm{$k} = 0 + $m if defined $m && $m != 1;
      }
      $h{typeMult} = \%tm if %tm;
      $h{note} = $att->{Note} if defined $att->{Note};
      push @hits, \%h;
      $total  += $d * $n;
      $count  += $n;
      $direct += $d * $n unless ($ty // '') eq 'Slam';   # radial slam part does not hit the epicentre
      $slash  += $d * $n if grep { $_ eq 'Bleed' } @pr;
    }
  }
  return {
    key => $key, name => $c->{Name},
    duration => defined $c->{Duration} ? 0 + $c->{Duration} : undef,
    hits => \@hits,
    attackCount => $ai,
    totalDmg => round($total), directDmg => round($direct), forcedSlashDmg => round($slash),
    hitCount => $count,
    ($c->{FromWeapon} ? (shared => JSON::PP::true) : ()),
  };
}

my (@out, %types, $skipped_conclave);
for my $name (sort keys %$data) {
  next if $name eq '__Legend';
  my $s = $data->{$name};
  next unless ref $s eq 'HASH' && defined $s->{StanceName};     # weapon-type entries carry no StanceName
  if ($s->{ConclaveOnly}) { $skipped_conclave++; next }
  my $wt = $s->{WeaponType};
  warn "note: key '$name' has StanceName '$s->{StanceName}'
" if $s->{StanceName} ne $name;
  my $wdef = $data->{$wt};
  my @combos;
  for my $k (@OWN) { push @combos, build_combo($k, $s->{$k}) if $s->{$k} }
  for my $k (@SHARED) {
    my $c = $s->{$k};
    my $shared = 0;
    die "no weapon-type entry for '$wt' ($name), needs shared combo $k" if !$c && !$NOSHARE{$name} && !$wdef;
    if (!$c && !$NOSHARE{$name} && $wdef) { $c = $wdef->{$k}; $shared = 1 }
    next unless $c;
    my $o = build_combo($k, $c);
    $o->{shared} = JSON::PP::true if $shared;
    delete $o->{shared} unless $shared;
    push @combos, $o;
  }
  push @out, {
    name => $name, weaponType => $wt,
    ($s->{UniqueToWeapon} ? (uniqueToWeapon => JSON::PP::true) : ()),
    stanceless => ($s->{StancelessStance} ? JSON::PP::true : JSON::PP::false),
    combos => \@combos,
  };
}

mkdir $outdir unless -d $outdir;
my $json = JSON::PP->new->utf8->canonical->pretty->indent_length(1);
open my $o, '>:raw', "$outdir/stances.json" or die $!;
print $o $json->encode(\@out); close $o;

# validate and report
open my $in, '<:raw', "$outdir/stances.json" or die; my $txt = do { local $/; <$in> }; close $in;
my $chk = decode_json($txt);
my ($nc, $nd) = (0, 0); my %wt;
for my $s (@$chk) { $wt{$s->{weaponType}}++; for my $c (@{ $s->{combos} }) { $nc++; $nd++ if defined $c->{duration} } }
printf "stances: %d (skipped conclave-only: %d), combos: %d, with duration: %d\n", scalar @$chk, $skipped_conclave // 0, $nc, $nd;
print "  $_: $wt{$_}\n" for sort keys %wt;
