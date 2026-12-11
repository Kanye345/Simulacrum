package luaparse;
# Minimal Lua table-literal parser. Never evaluates anything.
use strict; use warnings;
use JSON::PP;
use Exporter 'import';
our @EXPORT_OK = qw(parse_lua_file);

sub tokenize {
  my ($s) = @_;
  my @t; my $n = length $s; my $i = 0;
  while ($i < $n) {
    my $c = substr($s, $i, 1);
    if ($c =~ /\s/) { $i++; next; }
    if ($c eq '-' && substr($s, $i, 2) eq '--') {
      if (substr($s, $i, 4) =~ /^--\[(=*)\[/ || substr($s,$i,12) =~ /^--\[(=*)\[/) {
        my $eq = $1; my $close = ']' . $eq . ']';
        my $e = index($s, $close, $i + 2);
        $i = $e < 0 ? $n : $e + length $close; next;
      }
      my $e = index($s, "\n", $i); $i = $e < 0 ? $n : $e + 1; next;
    }
    if ($c eq '"' || $c eq "'") {
      my $BS = chr(92); my $q = $c; my $j = $i + 1; my $out = '';
      while ($j < $n) {
        my $d = substr($s, $j, 1);
        if ($d eq $BS) {
          my $e = substr($s, $j + 1, 1); $j += 2;
          if    ($e eq 'n') { $out .= "\n" } elsif ($e eq 'r') { $out .= "\r" }
          elsif ($e eq 't') { $out .= "\t" } elsif ($e eq $BS) { $out .= $BS }
          elsif ($e eq '"') { $out .= '"' }  elsif ($e eq "'") { $out .= "'" }
          elsif ($e eq "\n") { $out .= "\n" }
          elsif ($e =~ /\d/) { my $num = $e; while ($num =~ /^\d{1,2}$/ && substr($s,$j,1) =~ /\d/) { $num .= substr($s,$j,1); $j++ } $out .= chr($num) }
          else { $out .= $e }
          next;
        }
        last if $d eq $q;
        $out .= $d; $j++;
      }
      push @t, ['s', $out]; $i = $j + 1; next;
    }
    if ($c =~ /[0-9]/ || ($c eq '.' && substr($s, $i + 1, 1) =~ /[0-9]/)) {
      pos($s) = $i;
      $s =~ /\G(0[xX][0-9a-fA-F]+|[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?|[0-9]+\.)/gc or die "bad number at $i";
      my $v = $1; push @t, ['n', ($v =~ /^0[xX]/ ? hex($v) : 0 + $v)]; $i = pos($s); next;
    }
    if ($c =~ /[A-Za-z_]/) {
      pos($s) = $i; $s =~ /\G([A-Za-z_][A-Za-z_0-9]*)/gc; my $id = $1; $i = pos($s);
      # math.huge (PunchThrough of Fluctus, AmmoMax of the companions) = unlimited: stored as 999 (never evaluated)
      if ($id eq 'math' && substr($s, $i, 5) eq '.huge') { push @t, ['n', 999]; $i += 5; next; }
      push @t, ['id', $id]; next;
    }
    if ($c eq '[' && substr($s, $i, 2) =~ /^\[[\[=]/ && substr($s,$i) =~ /^\[(=*)\[/) {
      my $eq = $1; my $close = ']' . $eq . ']'; my $st = $i + 2 + length $eq;
      my $e = index($s, $close, $st); my $str = substr($s, $st, $e - $st); $str =~ s/^\n//;
      push @t, ['s', $str]; $i = $e + length $close; next;
    }
    if ($c eq '.' && substr($s, $i, 2) eq '..') { push @t, ['op', '..']; $i += 2; next; }
    if ($c eq '-') { push @t, ['op', '-']; $i++; next; }
    if ($c =~ /[{}\[\],;=]/) { push @t, ['p', $c]; $i++; next; }
    push @t, ['x', $c]; $i++;   # stray char such as '?'
  }
  return \@t;
}

sub parse_lua_file {
  my ($file, $mode) = @_;
  open my $fh, '<:raw', $file or die "cannot open $file: $!";
  local $/; my $raw = <$fh>; close $fh;
  utf8::decode($raw);
  my $toks = tokenize($raw);
  my $p = 0;
  # find the first top-level table: after 'return' or after 'modData ='
  my $start;
  for my $k (0 .. $#$toks) {
    if ($toks->[$k][0] eq 'p' && $toks->[$k][1] eq '{') { $start = $k; last }
  }
  die "no table in $file" unless defined $start;
  $p = $start;
  my $val = parse_value($toks, \$p);
  return $val;
}

sub parse_value {
  my ($t, $pp) = @_;
  my $tok = $t->[$$pp];
  die "unexpected end" unless $tok;
  my ($ty, $v) = @$tok;
  if ($ty eq 'p' && $v eq '{') { return parse_table($t, $pp) }
  if ($ty eq 's') { $$pp++; return maybe_concat($t, $pp, $v) }
  if ($ty eq 'n') { $$pp++; return $v }
  if ($ty eq 'op' && $v eq '-') { $$pp++; my $x = parse_value($t, $pp); return -$x }
  if ($ty eq 'id') {
    $$pp++;
    return JSON::PP::true  if $v eq 'true';
    return JSON::PP::false if $v eq 'false';
    return undef if $v eq 'nil';
    return undef;   # unknown identifier: treat as null (never evaluated)
  }
  if ($ty eq 'x') { $$pp++; return undef }   # '?' placeholder
  die "unexpected token $ty:$v";
}
sub maybe_concat {
  my ($t, $pp, $s) = @_;
  while ($t->[$$pp] && $t->[$$pp][0] eq 'op' && $t->[$$pp][1] eq '..') {
    $$pp++; my $n = $t->[$$pp]; last unless $n && $n->[0] eq 's'; $s .= $n->[1]; $$pp++;
  }
  return $s;
}
sub parse_table {
  my ($t, $pp) = @_;
  $$pp++;  # {
  my (%h, @a); my $haskeys = 0;
  while (1) {
    my $tok = $t->[$$pp] or die "unterminated table";
    if ($tok->[0] eq 'p' && $tok->[1] eq '}') { $$pp++; last }
    if ($tok->[0] eq 'p' && ($tok->[1] eq ',' || $tok->[1] eq ';')) { $$pp++; next }
    # key forms
    if ($tok->[0] eq 'p' && $tok->[1] eq '[') {
      $$pp++; my $k = parse_value($t, $pp);
      my $c = $t->[$$pp]; die "expected ]" unless $c && $c->[1] eq ']'; $$pp++;
      my $e = $t->[$$pp]; die "expected =" unless $e && $e->[1] eq '='; $$pp++;
      $h{$k} = parse_value($t, $pp); $haskeys = 1; next;
    }
    if ($tok->[0] eq 'id' && $t->[$$pp + 1] && $t->[$$pp + 1][0] eq 'p' && $t->[$$pp + 1][1] eq '=') {
      my $k = $tok->[1]; $$pp += 2; $h{$k} = parse_value($t, $pp); $haskeys = 1; next;
    }
    push @a, parse_value($t, $pp);
  }
  return $haskeys ? \%h : \@a;
}
1;
