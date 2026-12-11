#!/usr/bin/perl
# Converts Warframe wiki Lua data modules (treated strictly as text) into trimmed JSON for the calculator.
# Usage: perl tools/convert.pl RAW_DIR OUT_DIR
# The Lua is never evaluated: tools/luaparse.pm is a table-literal tokenizer/parser.
use strict; use warnings;
use FindBin qw($Bin);
use lib $Bin;
use luaparse qw(parse_lua_file);
use JSON::PP;

my ($RAW, $OUT) = @ARGV;
die "usage: convert.pl RAW_DIR OUT_DIR\n" unless $RAW && $OUT;
$RAW =~ s{[\\/]+$}{}; $OUT =~ s{[\\/]+$}{};
mkdir $OUT unless -d $OUT;

my $json = JSON::PP->new->canonical->ascii;

sub num { my $v = shift; return defined $v && !ref $v ? 0 + $v : undef }
sub round6 { my $v = shift; return defined $v ? 0 + sprintf('%.6g', $v) : undef }
sub put { my ($h, $k, $v) = @_; $h->{$k} = $v if defined $v && !(ref $v eq 'ARRAY' && !@$v) && $v ne ''; }
sub bool { my $v = shift; return ($v && ref $v && $$v) ? 1 : (ref $v ? 0 : ($v ? 1 : 0)); }
sub truthy { my $v = shift; return 0 unless defined $v; return $v ? 1 : 0 }
# value of a Lua key regardless of its letter case (Coda Bassocyst Alt-Fire has `Ammocost = 4`, every other attack `AmmoCost`)
sub ci { my ($h, $k) = @_; return undef unless ref $h eq 'HASH'; return $h->{$k} if exists $h->{$k}; for my $x (keys %$h) { return $h->{$x} if lc $x eq lc $k } return undef }

# ---------------------------------------------------------------- weapons
my %slotmap = (
  Primary => 'primary', Secondary => 'secondary', Melee => 'melee',
  Archgun => 'archgun', 'Archgun (Atmosphere)' => 'archgun', Archmelee => 'archmelee',
  Beast => 'companion', Hound => 'companion', Robotic => 'companion',
);
my @weapon_files = (
  ['Module_Weapons_data_primary.lua'], ['Module_Weapons_data_secondary.lua'],
  ['Module_Weapons_data_melee.lua'], ['Module_Weapons_data_archwing.lua'],
  ['Module_Weapons_data_companion.lua'],
);
my @weapons;
for my $wf (@weapon_files) {
  my $d = parse_lua_file("$RAW/$wf->[0]");
  for my $name (sort keys %$d) {
    my $w = $d->{$name}; next unless ref $w eq 'HASH' && ref $w->{Attacks} eq 'ARRAY';
    next if $w->{_IgnoreEntry};
    # Wiki data bug: the table "Vitrica Prime" (Link "Vitrica Prime") carries Name = "Vitrica", which is another weapon.
    # When Name differs from the table key but the Link is the key, the key is the page name and is used.
    my $wname = $w->{Name} // $name;
    $wname = $name if $wname ne $name && defined $w->{Link} && $w->{Link} eq $name;
    my $o = { name => $wname };
    my $slotRaw = $w->{Slot} // '';
    $o->{slot} = $slotmap{$slotRaw} // lc $slotRaw;
    $o->{slotRaw} = $slotRaw if $slotRaw =~ /Atmosphere|Beast|Hound|Robotic/;
    put $o, class => $w->{Class};
    put $o, trigger => $w->{Trigger};
    put $o, magazine => num($w->{Magazine});
    put $o, reload => num($w->{Reload});
    my $first = $w->{Attacks}[0] || {};
    put $o, ammoCost => num(ci($first, 'AmmoCost'));
    # Riven Disposition was retired in Hotfix 44.1.3 (2026-10-22); the wiki normalised every weapon to 1.20x.
    $o->{disposition} = 1.2;
    # Reload / accuracy fields (weapon level in the Lua):
    #   Accuracy         = 100 / average spread in degrees (when MinSpread/MaxSpread are absent)
    #   ReloadStyle      = "ByRound" (shell-by-shell; the Lua carries only Reload, the full-magazine time, no per-shell fields)
    #                      or "Regenerate" (battery weapons that recharge their magazine)
    #   Regenerate:  ReloadDelay = recharge delay in s (ReloadDelayEmpty = delay when the magazine is empty, only on a few weapons),
    #                ReloadRate = rounds recharged per second
    put $o, accuracy => num($w->{Accuracy});
    put $o, reloadDelay => num($w->{ReloadDelay});
    put $o, reloadDelayEmpty => num($w->{ReloadDelayEmpty});
    put $o, reloadRate => num($w->{ReloadRate});
    $o->{isLich} = truthy($w->{IsLichWeapon});
    # wiki calc flags (weapon level, only written when set): the wiki DPS calculation ignores the fire rate / the reload of these weapons (Lanka, Epitaph)
    $o->{calcIgnoresFireRate} = 1 if $w->{CalcIgnoresFireRate};
    $o->{calcIgnoresReload} = 1 if $w->{CalcIgnoresReload};
    put $o, family => $w->{Family};
    put $o, tags => $w->{CompatibilityTags};
    put $o, reloadStyle => $w->{ReloadStyle};
    put $o, heavyAttack => num($w->{HeavyAttack});
    put $o, slideAttack => num($w->{SlideAttack});
    put $o, slamAttack => num($w->{SlamAttack});
    put $o, heavySlamAttack => num($w->{HeavySlamAttack});
    put $o, windUp => num($w->{WindUp});
    put $o, comboDur => num($w->{ComboDur});
    put $o, incarnonChargeGain => num($w->{IncarnonChargeGain});
    my @atks;
    for my $a (@{ $w->{Attacks} }) {
      next unless ref $a eq 'HASH';
      my $x = {};
      put $x, name => $a->{AttackName};
      $x->{index} = num($a->{AttackIndex}) if defined $a->{AttackIndex};
      put $x, parent => num($a->{AttackParentIndex});
      my %dm;
      if (ref $a->{Damage} eq 'HASH') { for my $k (keys %{ $a->{Damage} }) { my $v = num($a->{Damage}{$k}); $dm{$k} = $v if defined $v && $v != 0 } }
      $x->{damage} = \%dm;
      put $x, critChance => num($a->{CritChance});
      put $x, critMultiplier => num($a->{CritMultiplier});
      put $x, statusChance => num($a->{StatusChance});
      put $x, fireRate => num($a->{FireRate});
      put $x, multishot => num($a->{Multishot});
      put $x, shotType => $a->{ShotType};
      put $x, trigger => $a->{Trigger};
      put $x, chargeTime => num($a->{ChargeTime});
      put $x, burstCount => num($a->{BurstCount});
      put $x, burstDelay => num($a->{BurstDelay});
      put $x, forcedProcs => $a->{ForcedProcs};
      put $x, ammoCost => num(ci($a, 'AmmoCost'));
      # attack-level reload and accuracy (Zenith Semi-Auto Mode, Kuva Kraken Alt-Fire, Tenet Plinx Alt-Fire battery, ...): the engine uses these before the weapon's
      put $x, reload => num($a->{Reload});
      put $x, reloadDelay => num($a->{ReloadDelay});
      put $x, reloadRate => num($a->{ReloadRate});
      put $x, accuracy => num($a->{Accuracy});
      put $x, incarnonCharges => num($a->{IncarnonCharges});
      put $x, extraHeadshot => num($a->{ExtraHeadshotDmg});
      put $x, spool => num($a->{Spool});
      put $x, punchThrough => num($a->{PunchThrough});
      put $x, explosionDelay => num($a->{ExplosionDelay});
      # per attack in the Lua: spread in degrees (MinSpread = deviation with aim, MaxSpread = max deviation), Range in m, ShotSpeed in m/s
      put $x, minSpread => num($a->{MinSpread});
      put $x, maxSpread => num($a->{MaxSpread});
      put $x, range => num($a->{Range});
      put $x, shotSpeed => num($a->{ShotSpeed});
      if (ref $a->{Falloff} eq 'HASH') { $x->{falloff} = { map { lc(substr $_,0,1) . substr($_,1) => num($a->{Falloff}{$_}) } grep { defined num($a->{Falloff}{$_}) } keys %{ $a->{Falloff} } } }
      push @atks, $x;
    }
    $o->{attacks} = \@atks;
    push @weapons, $o;
  }
}
@weapons = sort { $a->{slot} cmp $b->{slot} or lc $a->{name} cmp lc $b->{name} } @weapons;

# ---------------------------------------------------------------- effect parsing
my %TAGNAME = (
  FREEZE => 'Cold', COLD => 'Cold', FIRE => 'Heat', HEAT => 'Heat', ELECTRICITY => 'Electricity', POISON => 'Toxin', TOXIN => 'Toxin',
  IMPACT => 'Impact', PUNCTURE => 'Puncture', SLASH => 'Slash', MAGNETIC => 'Magnetic', RADIATION => 'Radiation',
  VIRAL => 'Viral', BLAST => 'Blast', CORROSIVE => 'Corrosive', GAS => 'Gas', SENTIENT => 'Tau', RADIANT => 'Void', VOID => 'Void',
);
my %PHYS = map { $_ => 1 } qw(Impact Puncture Slash);
my %ELEM = map { $_ => 1 } qw(Cold Heat Electricity Toxin Magnetic Radiation Viral Blast Corrosive Gas Tau Void);
my %FACTION = (
  grineer => 'Grineer', corpus => 'Corpus', infested => 'Infested', orokin => 'Orokin', corrupted => 'Orokin',
  sentient => 'Sentient', sentients => 'Sentient', murmur => 'The Murmur', 'the murmur' => 'The Murmur',
);

sub clean_desc {
  my $s = shift;
  $s =~ s/<DT_([A-Z]+)_COLOR>(?=[A-Za-z])//g;          # tag directly followed by its own name
  $s =~ s/<DT_([A-Z]+)_COLOR>/$TAGNAME{$1} || ucfirst lc $1/ge;   # tag with no name after it
  $s =~ s/<[^>]+>//g;
  return $s;
}

# returns (effects[], unparsed[])
sub parse_description {
  my ($desc, $opts) = @_;
  $opts ||= {};
  my (@eff, @unp);
  return ([], []) unless defined $desc && length $desc;
  my $ctx = undef;     # standing condition text from a header line
  my $frlock = 0;
  for my $raw (split /\r?\n/, $desc) {
    my $line = clean_desc($raw);
    $line =~ s/^\s+|\s+$//g;
    next if $line eq '';
    # "Fire Rate cannot be modified" (Semi-Pistol, Rifle and Shotgun Cannonade): frLock, every fire rate bonus is ignored while equipped.
    # The line also says "Only compatible with Semi-Auto Trigger", so it stays in the unparsed list as before.
    $frlock = 1 if $line =~ /Fire Rate cannot be modified/i;
    # pure header: "On Kill:" etc
    if ($line =~ /^((?:On|While|During|If|Hold|Upon|When)\b[^:]*?):\s*$/) { $ctx = $1; next; }
    my $cond = $ctx; my $body = $line;
    # inline header: "On Weak Point Hit: +40% ..." / "While Overshields Active: +300% ..."
    if ($body =~ /^((?:On|While|During|If|Hold|Upon|When)\b[^:]*?):\s*(.+)$/) { $cond = $1; $body = $2; $ctx = undef; }
    $body =~ s/^(?:Gain|Gains)\s+//;
    my ($e, $ok) = parse_body($body, $cond);
    if ($ok) { push @eff, @$e } else { push @unp, $raw =~ /\S/ ? clean_desc($raw) : $line }
  }
  push @eff, { stat => 'frLock', value => 1, conditional => JSON::PP::false } if $frlock;
  return (\@eff, \@unp);
}

sub parse_body {
  my ($b, $cond) = @_;
  my $chance;
  if ($b =~ s/^(\d+(?:\.\d+)?)% chance for\s+//i) { $chance = $1 / 100; }
  my $heavyX2 = ($b =~ /\(x2 for Heavy Attacks?\)/i) ? 1 : 0;
  my $bowX2   = ($b =~ /\(x2 for Bows?\)/i) ? 1 : 0;
  my $stacks;
  if ($b =~ /Stacks up to (\d+)\s*(?:x|times)\b/i) { $stacks = $1 }
  # lines that carry gameplay text we deliberately do not model
  return ([], 0) if $b =~ /^CURSE:/i;
  # "Non-Critical hits deal +240% damage" (Cull the Weak): base damage on non-critical hits only
  if ($b =~ /^Non-Critical hits deal \+?(\d+(?:\.\d+)?)% (?:bonus )?damage\.?$/i) {
    return ([{ stat => 'baseNonCrit', value => 0 + sprintf('%.6g', $1 / 100), conditional => JSON::PP::false }], 1);
  }
  my @out;
  my $mk = sub {
    my (%a) = @_;
    my $ccond = $cond;
    my $key;
    if (defined $a{condOverride}) { $ccond = $a{condOverride}; }
    my $e = { stat => $a{stat}, value => $a{value} };
    $e->{unit} = $a{unit} if $a{unit};
    if (defined $ccond && length $ccond) {
      $e->{conditional} = JSON::PP::true; $e->{condition} = $ccond; $e->{condKey} = condkey($ccond, $b);
    } else { $e->{conditional} = JSON::PP::false }
    my $mxs = $a{maxStacks} // $stacks;
    $e->{maxStacks} = 0 + $mxs if defined $mxs;
    $e->{perUnit} = $a{perUnit} if defined $a{perUnit};
    $e->{perStatus} = JSON::PP::true if $a{perStatus};
    $e->{co} = JSON::PP::true if $a{co};
    $e->{chance} = $chance if defined $chance;
    $e->{bowX2} = JSON::PP::true if $bowX2 && $a{stat} eq 'fr';
    $e->{heavyX2} = JSON::PP::true if $heavyX2;
    push @out, $e;
  };
  # inline conditions at the tail of a clause
  my $tailcond;
  if    ($b =~ /\bwhen Aiming\b/i)            { $tailcond = 'when Aiming' }
  elsif ($b =~ /\bwhile Aiming\b/i)           { $tailcond = 'while Aiming' }
  elsif ($b =~ /\bwhile Aim Gliding\b/i)      { $tailcond = 'while Aim Gliding' }
  elsif ($b =~ /\bwhile Invisible\b/i)        { $tailcond = 'while Invisible' }
  elsif ($b =~ /\bon first shot in Magazine\b/i) { $tailcond = 'first shot in Magazine' }
  elsif ($b =~ /\bon final shot\b/i)          { $tailcond = 'final shot in Magazine' }
  elsif ($b =~ /\bOn Heavy Attack\b/i)        { $tailcond = 'On Heavy Attack' }
  elsif ($b =~ /\bfor Slide Attack\b/i)       { $tailcond = 'Slide Attack' }
  elsif ($b =~ /\bon Weak Point Hits?\b/i)    { $tailcond = 'on Weak Point Hits' }
  elsif ($b =~ /\bafter landing\b/i)          { $tailcond = 'after landing from a jump' }
  elsif ($b =~ /\bfor Secondary Weapon\b/i && !defined $cond) { $tailcond = 'Mark of the Beast kill chain' }
  elsif ($b =~ /\bfor \d+(?:\.\d+)?s\b/i && !defined $cond) { $tailcond = 'temporary buff' }
  elsif ($b =~ /\bWall Latch\b/i)             { $tailcond = 'Wall Latch' }
  my $mkc = sub { my %a = @_; $a{condOverride} = $tailcond if defined $tailcond && !defined $cond; $mk->(%a) };

  # faction multiplier: "x1.55 Damage to Corpus"
  if ($b =~ /^x(\d+(?:\.\d+)?)\s+Damage to ([A-Za-z ]+?)\s*\.?$/i) {
    my $f = $FACTION{ lc $2 };
    if ($f) { $mkc->(stat => "faction:$f", value => $1 - 1); return (\@out, 1) }
    return ([], 0);
  }
  # hunter munitions style
  if ($b =~ /^(\d+(?:\.\d+)?)% chance to apply (\w+) on Critical/i) { $mkc->(stat => 'slashOnCrit', value => $1 / 100); return (\@out, 1) }
  if ($b =~ /^\+?(\d+(?:\.\d+)?)%?\s*chance to apply Slash on Critical/i) { $mkc->(stat => 'slashOnCrit', value => $1 / 100); return (\@out, 1) }

  # shorthand combos
  my $t = $b;
  # "+60% Critical Chance and Damage" (Critical Focus) = crit chance and CRIT damage, not base damage
  $t =~ s/([+-]?\d+(?:\.\d+)?)%\s+Critical Chance and Damage/$1% Critical Chance and $1% Critical Damage/i;
  $t =~ s/([+-]?\d+(?:\.\d+)?)%\s+Status and Critical Chance/$1% Status Chance and $1% Critical Chance/i;
  $t =~ s/([+-]?\d+(?:\.\d+)?)%\s+Critical and Status Chance/$1% Critical Chance and $1% Status Chance/i;
  $t =~ s/(^|\s)(\d+(?:\.\d+)?%\s+Critical Chance and \d)/$1+$2/ if 0;

  my $got = 0; my $unmatched = 0;
  # global clause scan
  while ($t =~ /(?<![\dA-Za-z.])([+-]?)(\d+(?:\.\d+)?)(%|s|m)?\s+((?:to\s+)?(?:[A-Za-z][A-Za-z\/']*)(?:\s+(?!and\b|On\b)[A-Z][A-Za-z\/']*)*)(.*?)(?=(?:\s+and\s+[+-]?\d)|$)/g) {
    my ($sign, $n, $unit, $phrase, $rest) = ($1, $2, $3 // '', $4, $5);
    my $val = ($sign eq '-' ? -1 : 1) * $n;
    my $ph = lc $phrase; $ph =~ s/^to\s+//; $ph =~ s/\s+/ /g;
    my $stat; my %extra;
    my $pct = $unit eq '%';
    if ($rest =~ /per Status Type/i && $ph =~ /^(melee|direct) damage$/) { $stat = 'coPerStatus'; $extra{perStatus} = 1; $extra{co} = 1 if $ph eq 'melee damage'; }
    elsif ($ph eq 'critical chance' && $rest =~ /stacks with Combo Multiplier/i) { $stat = 'ccCombo' }
    elsif ($ph eq 'status chance' && $rest =~ /per Combo Multiplier/i) { $stat = 'scCombo' }
    elsif ($ph =~ /^(damage|melee damage|direct damage|throw damage|primary weapon damage|bonus damage)$/) { $stat = 'base' }
    elsif ($ph eq 'slam attack damage') { $stat = 'slamDamage'; $extra{condOverride} = 'On Slam Attack' unless defined $cond; }   # multiplicative per the Melee page (Seismic Wave is the audited twin)
    elsif ($ph eq 'status damage') { $stat = 'statusDamage' }
    elsif ($ph eq 'tau damage') { $stat = 'element:Tau' }
    elsif ($ph eq 'critical chance') { $stat = 'cc' }
    elsif ($ph eq 'critical damage') { $stat = 'cd' }
    elsif ($ph eq 'status chance') { $stat = 'sc' }
    elsif ($ph eq 'multishot') { $stat = 'ms' }
    elsif ($ph =~ /^(fire rate|attack speed|fire\/charge rate)$/) { $stat = 'fr' }
    elsif ($ph eq 'charge rate') { $stat = 'chargeRate' }
    elsif ($ph eq 'reload speed') { $stat = 'reload' }
    elsif ($ph eq 'magazine capacity') { $stat = 'mag' }
    elsif ($ph eq 'status duration') { $stat = 'statusDuration' }
    elsif ($ph eq 'weak point damage') { $stat = 'weakPoint' }
    elsif ($ph eq 'headshot multiplier') { $stat = 'headshotMult' }
    elsif ($ph eq 'weak point critical chance') { $stat = 'ccWeakPoint' }   # relative, heads only (Primary / Pistol Acuity)
    elsif ($ph eq 'heavy attack efficiency') { $stat = 'heavyEfficiency' }
    elsif ($ph eq 'combo duration') { $stat = $unit eq 's' ? 'comboDuration' : 'comboDurationPct'; $extra{unit} = $unit eq 's' ? 's' : '%'; }   # seconds stay comboDuration; percent lines (Corrupt Charge, True Punishment) are comboDurationPct
    elsif ($ph eq 'initial combo') { $stat = 'initialCombo'; $extra{unit} = 'count'; }
    elsif ($ph eq 'heavy attack wind up speed') { $stat = 'windUpSpeed' }
    elsif ($ph eq 'punch through') { $stat = 'punchThrough'; $extra{unit} = 'm'; }
    elsif ($ph eq 'accuracy') { $stat = 'accuracy' }
    elsif ($ph eq 'weapon recoil') { $stat = 'recoil' }
    elsif ($ph eq 'projectile speed') { $stat = 'projSpeed' }
    elsif ($ph =~ /^blast (?:range|radius)$/) { $stat = 'blastRadius' }
    elsif ($PHYS{ ucfirst $ph }) { $stat = 'physical:' . ucfirst $ph }
    elsif ($ELEM{ ucfirst $ph }) { $stat = 'element:' . ucfirst $ph }
    else { $unmatched++; next }
    if (!$pct && $stat !~ /^(initialCombo|punchThrough|comboDuration)$/) { $unmatched++; next }
    my $v = $pct ? $val / 100 : $val;
    if ($rest =~ /(?:for every|for each)\s+(.+?)(?:,|\.|$)/i) { $extra{perUnit} = $1 }
    elsif ($rest =~ /\bper\s+((?!Status Type|Combo Multiplier)[A-Za-z ]+?)(?:\s+(?:affecting|for|when)\b|[,.]|$)/i) { $extra{perUnit} = $1 }
    if ($rest =~ /up to (?:a max of )?\+?(\d+(?:\.\d+)?)%/i && $v != 0) { my $ms = int($1 / 100 / abs($v) + 0.5); $extra{maxStacks} = $ms if $ms > 0 }
    # "Critical Chance when Aiming" etc. also fire this branch through $tailcond
    $mkc->(stat => $stat, value => 0 + sprintf('%.6g', $v), %extra);
    $got++;
  }
  # the Heavy Attack Efficiency / wind up lines etc. are modelled, so ok if at least one clause and nothing left over
  return (\@out, ($got && !$unmatched) ? 1 : 0) if $got;
  return ([], 0);
}

sub condkey {
  my ($c, $b) = @_;
  my $s = lc($c // '');
  $s .= ' ' . lc($b // '') unless $s =~ /weak point|headshot|kill|critical hit|status effect|reload|heavy|slam|slid|aim/;
  return 'aim'   if $s =~ /aiming/;   # "aim gliding" is aiming while airborne: not the Aiming toggle, a manual tick (condKey other)
  return 'heavy'  if $s =~ /heavy attack/;
  return 'slam'   if $s =~ /slam attack/;
  return 'slide'  if $s =~ /slid/;
  return 'weak'   if $s =~ /weak point|headshot/;
  return 'kill'   if $s =~ /kill/;
  return 'crit'   if $s =~ /critical hit/;
  return 'status' if $s =~ /status effect|status type/;
  return 'reload' if $s =~ /reload/;
  return 'other';
}

# ---------------------------------------------------------------- mods
my $mdata = parse_lua_file("$RAW/Module_Mods_data.lua");
my $mods_src = $mdata->{Mods} || {};
my %WTYPE = map { $_ => 1 } ('Rifle', 'Primary', 'Shotgun', 'Pistol', 'Secondary', 'Melee', 'Archgun', 'Archmelee', 'Sniper', 'Bow', 'Assault Rifle', 'Thrown Melee', 'Claws');
my @mods; my ($mod_unparsed_lines, $mod_lines_total, $mod_zero_effects) = (0, 0, 0);
my %seen_type;
for my $key (sort keys %$mods_src) {
  my $m = $mods_src->{$key}; next unless ref $m eq 'HASH';
  my $type = $m->{Type} // ''; $seen_type{$type}++;
  # weapon-specific augments carry the weapon name as Type; tools/merge_research.pl resolves them to weapons
  my $isAug = truthy($m->{IsWeaponAugment}) && length $type && !$WTYPE{$type};
  next unless $WTYPE{$type} || $isAug;
  next if $type eq 'Claws' && ref $m->{CompatibilityTags};   # melee stances share the Claws type
  my $iname = $m->{InternalName} // '';
  next if $iname =~ m{/PvPMods/|/PvP/} && !$isAug;   # some PvE augments (Skull Shots, Brain Storm...) live under PvP paths
  next if ($m->{Class} // '') eq 'Riven' || $key =~ /Riven Mod$/i;
  next if $m->{NotUpgradable};
  my $name = ($m->{Name} && $m->{Name} !~ m{^/Lotus}) ? $m->{Name} : $key;
  my $desc = $m->{Description};
  next unless defined $desc && length $desc;
  my ($eff, $unp) = parse_description($desc);
  next if $type eq 'Claws' && !@$eff;
  my $cls = $m->{Class};
  $cls = 'Primed' if !$cls && $name =~ /^Primed /;
  $cls = 'Flawed' if !$cls && truthy($m->{IsFlawed});
  my $o = { name => $name, type => $type, maxRank => num($m->{MaxRank}), desc => $desc };
  put $o, class => $cls;
  put $o, upgradeTypes => $m->{UpgradeTypes};
  put $o, incompatible => $m->{Incompatible};
  put $o, incompTags => $m->{IncompatibilityTags};
  $o->{augmentFor} = $type if $isAug;
  put $o, polarity => $m->{Polarity};
  put $o, rarity => $m->{Rarity};
  put $o, drain => num($m->{BaseDrain});
  $o->{exilus} = 1 if truthy($m->{IsExilus});
  $o->{flawed} = 1 if truthy($m->{IsFlawed});
  $o->{effects} = $eff;
  $o->{unparsed} = $unp if @$unp;
  my @lines = grep { /\S/ } split /\r?\n/, $desc;
  $mod_lines_total += scalar @lines; $mod_unparsed_lines += scalar @$unp;
  $mod_zero_effects++ unless @$eff;
  push @mods, $o;
}
@mods = sort { lc $a->{name} cmp lc $b->{name} } @mods;

# ---------------------------------------------------------------- enemies
my @efiles = qw(grineer corpus infestation orokin sentient narmer themurmur techrot scaldra anarchs);
my (@enemies, %seen_enemy);
for my $ef (@efiles) {
  my $d = parse_lua_file("$RAW/Module_Enemies_data_$ef.lua");
  for my $name (sort keys %$d) {
    my $e = $d->{$name}; next unless ref $e eq 'HASH';
    my $g = $e->{General} || {}; my $s = $e->{Stats} || {};
    next unless ref $g eq 'HASH' && ref $s eq 'HASH';
    my $nm = $g->{Name} // $name;
    next if $seen_enemy{"$nm|" . ($g->{Faction} // '')}++;
    my $o = { name => $nm, faction => ($g->{Faction} // 'Unknown'), file => $ef };
    put $o, type => $g->{Type};
    $o->{baseLevel} = defined num($s->{BaseLevel}) ? num($s->{BaseLevel}) : 1;
    put $o, health => num($s->{Health});
    put $o, eximusHealth => num($s->{EximusHealth});
    put $o, shield => num($s->{Shield});
    put $o, eximusShield => num($s->{EximusShield} // $s->{EximusSHield});
    put $o, armor => num($s->{Armor});
    put $o, overguard => num($s->{Overguard});
    put $o, eximusOverguard => num($s->{EximusOverguard});
    my ($head, @oth);
    if (ref $s->{Multis} eq 'ARRAY') {
      for my $mu (@{ $s->{Multis} }) {
        next unless defined $mu && !ref $mu;
        if ($mu =~ /^\s*Head\s*:\s*([\d.]+)\s*x/i && !defined $head) { $head = 0 + $1 }
        elsif ($mu =~ /\S/ && $mu ne '?') { push @oth, $mu }
      }
    }
    put $o, head => $head;
    put $o, otherMultis => \@oth;
    put $o, procResists => $s->{ProcResists};
    put $o, factionDamageOverride => $g->{FactionDamageOverride};
    put $o, factionDamageOverride => $s->{FactionDamageOverride} unless $o->{factionDamageOverride};
    put $o, spawnLevel => num($s->{SpawnLevel});
    put $o, steelPathHealthBonus => num($s->{SteelPathHealthBonus});
    $o->{noSim} = 1 if truthy($g->{ExcludedFromSimulacrum}) || truthy($g->{ExcludeFromSimulacrum});
    push @enemies, $o;
  }
}
@enemies = sort { lc $a->{name} cmp lc $b->{name} } @enemies;

# ---------------------------------------------------------------- write + validate
my %files = (
  'weapons.json' => \@weapons, 'mods.json' => \@mods, 'enemies.json' => \@enemies,
);
my $total = 0;
for my $f (sort keys %files) {
  my $txt = $json->encode($files{$f});
  open my $fh, '>:raw', "$OUT/$f" or die "write $f: $!"; print $fh $txt; close $fh;
  open my $in, '<:raw', "$OUT/$f" or die; local $/; my $back = <$in>; close $in;
  my $chk = eval { decode_json($back) }; die "validation failed for $f: $@" unless $chk && ref $chk eq 'ARRAY';
  my $sz = -s "$OUT/$f"; $total += $sz;
  printf "%-14s %6d records %9d bytes (re-read OK: %d records)\n", $f, scalar @{ $files{$f} }, $sz, scalar @$chk;
}
printf "TOTAL %d bytes (%.2f MB)\n", $total, $total / 1048576;
my %by; $by{ $_->{slot} }++ for @weapons;
print "weapons by slot: ", join(', ', map { "$_=$by{$_}" } sort keys %by), "\n";
print "mods: $mod_lines_total description lines, $mod_unparsed_lines unparsed ($mod_zero_effects mods with zero parsed effects)\n";
print "enemies: ", scalar(@enemies), "\n";
