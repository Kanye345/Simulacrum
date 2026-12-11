# Builds dist\Simulacrum\ : icon, launcher exe, single-file offline page (img\ beside it), install/uninstall scripts.
# Re-runnable:  powershell -NoProfile -ExecutionPolicy Bypass -File desktop\build.ps1 [-Installer] [-Version X.Y.Z]
#               -Installer also writes dist\Simulacrum-setup-<version>.exe (installer.nsi, needs NSIS);
#               -Version builds another version than version.txt (for testing the update path).
# Page only:    powershell -NoProfile -ExecutionPolicy Bypass -File desktop\build.ps1 -PageOnly <folder>
#               writes <folder>\index.html and <folder>\img\ and touches nothing else (no exe, no dist).
param([string]$PageOnly = '', [switch]$Installer, [string]$Version = '')
$ErrorActionPreference = 'Stop'
$name = 'Simulacrum'
$wd = Split-Path -Parent $PSScriptRoot
$site = Join-Path $wd 'site'
$utf8 = New-Object System.Text.UTF8Encoding($false)

# The single page: every stylesheet, script and data file of site\ embedded, img\ copied beside it.
# A stylesheet or script that index.html names but that does not exist yet is left out.
function Build-Page([string]$dir, [string]$iconBase64) {
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  $html = [System.IO.File]::ReadAllText((Join-Path $site 'index.html'), $utf8)

  # Stylesheets: css\ points at ..\img, the page has img\ beside it.
  $html = [regex]::Replace($html, '<link rel="stylesheet" href="(css/[^"]+)">\r?\n?', [System.Text.RegularExpressions.MatchEvaluator] {
      param($m)
      $file = Join-Path $site $m.Groups[1].Value
      if (-not (Test-Path -LiteralPath $file)) { Write-Host ('  left out (missing): ' + $m.Groups[1].Value); return '' }
      $css = [System.IO.File]::ReadAllText($file, $utf8).Replace('url("../img/', 'url("img/').Replace('</style', '<\/style')
      return '<style>' + "`n" + $css + "`n" + '</style>' + "`n"
    })

  # Scripts: inline, with the two sequences that would end or confuse an inline script escaped.
  $html = [regex]::Replace($html, '<script src="(js/[^"]+)"></script>\r?\n?', [System.Text.RegularExpressions.MatchEvaluator] {
      param($m)
      $file = Join-Path $site $m.Groups[1].Value
      if (-not (Test-Path -LiteralPath $file)) { Write-Host ('  left out (missing): ' + $m.Groups[1].Value); return '' }
      $js = [System.IO.File]::ReadAllText($file, $utf8).Replace('</script', '<\/script').Replace('<!--', '<\!--')
      return '<script>' + "`n" + $js + "`n" + '</script>' + "`n"
    })

  # Data: one JSON block per file, before the first script, so that the start finds them.
  $blocks = New-Object System.Text.StringBuilder
  $dataFiles = @(Get-ChildItem -LiteralPath (Join-Path $site 'data') -Filter '*.json' | Sort-Object Name)
  if ($dataFiles.Count -eq 0) { throw 'no data files in site\data' }
  foreach ($f in $dataFiles) {
    $n = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
    $json = [System.IO.File]::ReadAllText($f.FullName, $utf8).Replace('<', '\u003c')
    [void]$blocks.Append('<script type="application/json" id="data-' + $n + '">').Append($json).Append("</script>`n")
  }
  $at = $html.IndexOf('<script>')
  if ($at -lt 0) { throw 'no script in site\index.html' }
  $html = $html.Insert($at, $blocks.ToString())

  # The page's own icon (the brand mark as SVG) gives way to the app icon.
  if ($iconBase64) {
    $html = [regex]::Replace($html, '<link rel="icon"[^>]*>\r?\n?', '')
    $head = $html.IndexOf('</head>')
    if ($head -lt 0) { throw 'head end not found' }
    $html = $html.Insert($head, '<link rel="icon" type="image/png" href="data:image/png;base64,' + $iconBase64 + '">' + "`n")
  }
  [System.IO.File]::WriteAllText((Join-Path $dir 'index.html'), $html, $utf8)

  $img = Join-Path $dir 'img'
  if (Test-Path -LiteralPath $img) { Remove-Item -LiteralPath $img -Recurse -Force }
  Copy-Item -LiteralPath (Join-Path $site 'img') -Destination $img -Recurse
}

# The emblem as base64 PNG for the page's icon; make-icon.ps1 also leaves app.ico in $dir.
function New-IconBase64([string]$dir) {
  & (Join-Path $PSScriptRoot 'make-icon.ps1') -OutDir $dir
  $png = Join-Path $dir 'icon64.png'
  $b64 = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($png))
  Remove-Item -LiteralPath $png -Force
  return $b64
}

if ($PageOnly) {
  $dir = [System.IO.Path]::GetFullPath($PageOnly)
  $tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('wfcalc-icon-' + [guid]::NewGuid().ToString('N'))
  try { $b64 = New-IconBase64 $tmp } finally { if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force } }
  Write-Host 'Page'
  Build-Page $dir $b64
  Write-Host ('Built ' + (Join-Path $dir 'index.html'))
  return
}

# One version for everything: desktop\version.txt (X.Y.Z). -Version overrides it for a test build.
if (-not $Version) { $Version = ([System.IO.File]::ReadAllText((Join-Path $PSScriptRoot 'version.txt'))).Trim() }
if ($Version -notmatch '^\d+\.\d+\.\d+$') { throw ('version must be X.Y.Z, got "' + $Version + '"') }
Write-Host ($name + ' ' + $Version)

$out = Join-Path $wd ('dist\' + $name)
$app = Join-Path $out 'app'
# A running copy of the app locks its files: deleting the old build would stop halfway and leave it broken.
# So stop before anything is deleted, and say which window to close.
$outFull = [System.IO.Path]::GetFullPath($out).TrimEnd('\') + '\'
$running = @(Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.Path -and $_.Path.StartsWith($outFull, [System.StringComparison]::OrdinalIgnoreCase) })
if ($running.Count -gt 0) {
  Write-Host ''
  Write-Host ($name + ' is open (' + (($running | ForEach-Object { $_.ProcessName + ' ' + $_.Id }) -join ', ') + ').') -ForegroundColor Yellow
  Write-Host 'Close it and run the build again. Nothing was changed.' -ForegroundColor Yellow
  exit 1
}
# Anything else using the folder (an Explorer window or a terminal inside it, an open file) also blocks deleting it.
# The old build is first renamed aside: Windows refuses the rename while anything uses the folder, so the build
# stops with every file still in place. Only after the rename succeeds is the old copy deleted.
Get-ChildItem -LiteralPath (Split-Path -Parent $out) -Directory -Filter ($name + '.old-*') -ErrorAction SilentlyContinue |
  ForEach-Object { Remove-Item -LiteralPath $_.FullName -Recurse -Force -ErrorAction SilentlyContinue }
if (Test-Path -LiteralPath $out) {
  $oldName = $name + '.old-' + [guid]::NewGuid().ToString('N').Substring(0, 8)
  try { Rename-Item -LiteralPath $out -NewName $oldName -ErrorAction Stop }
  catch {
    Write-Host ''
    Write-Host ('dist\' + $name + ' is in use (an open file, or an Explorer or terminal window inside it).') -ForegroundColor Yellow
    Write-Host 'Close it and run the build again. Nothing was changed.' -ForegroundColor Yellow
    exit 1
  }
  Remove-Item -LiteralPath (Join-Path (Split-Path -Parent $out) $oldName) -Recurse -Force -ErrorAction SilentlyContinue
}
New-Item -ItemType Directory -Force -Path $app | Out-Null

# 1. icon
Write-Host '[1/4] Icon'
$b64 = New-IconBase64 $out

# 2. launcher
Write-Host '[2/4] Launcher'
$csc = 'C:\WINDOWS\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $csc)) { throw 'csc.exe not found' }
$exe = Join-Path $out ($name + '.exe')
# The window is a WebView2 control: its three files (desktopwebview2, from the NuGet package Microsoft.Web.WebView2) go beside the exe.
$wv = Join-Path $PSScriptRoot 'webview2'
$wvFiles = 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll'
foreach ($f in $wvFiles) { if (-not (Test-Path -LiteralPath (Join-Path $wv $f))) { throw ('missing desktopwebview2' + $f) } }
# The version goes into the exe's file properties (assembly attributes), the code (AppVersion.Text) and the manifest.
$gen = Join-Path ([System.IO.Path]::GetTempPath()) ('simulacrum-build-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $gen | Out-Null
try {
  $versionCs = Join-Path $gen 'Version.cs'
  $code = @"
using System.Reflection;
[assembly: AssemblyTitle("$name")]
[assembly: AssemblyDescription("$name, a damage calculator for Warframe")]
[assembly: AssemblyProduct("$name")]
[assembly: AssemblyCompany("Kanye345")]
[assembly: AssemblyCopyright("Kanye345")]
[assembly: AssemblyVersion("$Version.0")]
[assembly: AssemblyFileVersion("$Version.0")]
[assembly: AssemblyInformationalVersion("$Version")]
internal static class AppVersion { public const string Text = "$Version"; }
"@
  [System.IO.File]::WriteAllText($versionCs, $code, $utf8)
  $manifest = Join-Path $gen 'app.manifest'
  $manifestText = [System.IO.File]::ReadAllText((Join-Path $PSScriptRoot 'app.manifest'), $utf8)
  $manifestText = [regex]::Replace($manifestText, '(<assemblyIdentity version=")[^"]*(")', '${1}' + $Version + '.0${2}')
  [System.IO.File]::WriteAllText($manifest, $manifestText, $utf8)
  & $csc /nologo /target:winexe /platform:x64 /optimize+ ('/win32icon:' + (Join-Path $out 'app.ico')) ('/win32manifest:' + $manifest) ('/out:' + $exe) /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.dll /reference:System.Core.dll /reference:System.Web.Extensions.dll ('/reference:' + (Join-Path $wv 'Microsoft.Web.WebView2.Core.dll')) ('/reference:' + (Join-Path $wv 'Microsoft.Web.WebView2.WinForms.dll')) (Join-Path $PSScriptRoot 'Launcher.cs') $versionCs
  if ($LASTEXITCODE -ne 0) { throw 'csc failed' }
} finally { Remove-Item -LiteralPath $gen -Recurse -Force -ErrorAction SilentlyContinue }
foreach ($f in $wvFiles) { Copy-Item -LiteralPath (Join-Path $wv $f) -Destination $out -Force }

# 3. single-file page with img\ beside it
Write-Host '[3/4] Offline page'
Build-Page $app $b64

# 4. install scripts
Write-Host '[4/4] Install scripts'
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'install.ps1') -Destination $out -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'uninstall.ps1') -Destination $out -Force

Write-Host ''
Write-Host ('Built ' + $out)
Get-ChildItem -LiteralPath $out -Recurse -File | ForEach-Object { '{0,12:N0}  {1}' -f $_.Length, $_.FullName.Substring($out.Length + 1) }

# 5. the setup, dist\Simulacrum-setup-<version>.exe (NSIS, per user)
if ($Installer) {
  Write-Host ''
  Write-Host '[5] Setup'
  $makensis = $null
  $onPath = Get-Command makensis.exe -ErrorAction SilentlyContinue
  if ($onPath) { $makensis = $onPath.Source }
  else {
    $candidates = @()
    if (${env:ProgramFiles(x86)}) { $candidates += Join-Path ${env:ProgramFiles(x86)} 'NSIS\makensis.exe' }
    if ($env:ProgramFiles) { $candidates += Join-Path $env:ProgramFiles 'NSIS\makensis.exe' }
    # Tauri keeps a copy of NSIS here when it has built an app on this machine.
    $candidates += Join-Path $env:LOCALAPPDATA 'tauri\NSIS\makensis.exe'
    foreach ($c in $candidates) { if (Test-Path -LiteralPath $c) { $makensis = $c; break } }
  }
  if (-not $makensis) { throw 'makensis.exe not found: install NSIS (nsis.sourceforge.io) or put makensis on PATH' }
  $setup = Join-Path $wd ('dist\' + $name + '-setup-' + $Version + '.exe')
  if (Test-Path -LiteralPath $setup) { Remove-Item -LiteralPath $setup -Force }
  & $makensis /V2 /INPUTCHARSET UTF8 ('/DVERSION=' + $Version) ('/DSRCDIR=' + $out) ('/DOUTFILE=' + $setup) (Join-Path $PSScriptRoot 'installer.nsi')
  if ($LASTEXITCODE -ne 0) { throw 'makensis failed' }
  Write-Host ('Built ' + $setup + ' (' + ('{0:N0}' -f (Get-Item -LiteralPath $setup).Length) + ' bytes)')
}
