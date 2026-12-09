# Installs Simulacrum for the current user (no admin needed).
# Only the app's own files are replaced in the install folder; anything else there (for example a project
# folder kept inside it) is left alone. The folder itself is never deleted.
$ErrorActionPreference = 'Stop'
$name = 'Simulacrum'
$src = $PSScriptRoot
$dest = Join-Path $env:LOCALAPPDATA ('Programs\' + $name)
# What a build puts in dist\Simulacrum: the only things this script may replace.
$owned = @('app', 'app.ico', ($name + '.exe'), 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll', 'install.ps1', 'uninstall.ps1')

$full = { param($p) [System.IO.Path]::GetFullPath($p).TrimEnd('\') }
if ((& $full $src) -ieq (& $full $dest)) {
  Write-Host ('Already running from ' + $dest + '; nothing to copy.')
} else {
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  Write-Host ('Copying app files to ' + $dest)
  foreach ($item in $owned) {
    $from = Join-Path $src $item
    if (-not (Test-Path -LiteralPath $from)) { continue }
    $to = Join-Path $dest $item
    if (Test-Path -LiteralPath $to) { Remove-Item -LiteralPath $to -Recurse -Force }
    Copy-Item -LiteralPath $from -Destination $to -Recurse -Force
  }
}

$exe = Join-Path $dest ($name + '.exe')
$ico = Join-Path $dest 'app.ico'
$shell = New-Object -ComObject WScript.Shell
$targets = @(
  (Join-Path ([Environment]::GetFolderPath('Desktop')) ($name + '.lnk')),
  (Join-Path ([Environment]::GetFolderPath('Programs')) ($name + '.lnk'))
)
foreach ($lnk in $targets) {
  $sc = $shell.CreateShortcut($lnk)
  $sc.TargetPath = $exe
  $sc.WorkingDirectory = $dest
  $sc.IconLocation = $ico
  $sc.Description = $name
  $sc.Save()
  Write-Host ('Created shortcut ' + $lnk)
}
Write-Host 'Done. Start it from the Desktop shortcut or the Start Menu.'
