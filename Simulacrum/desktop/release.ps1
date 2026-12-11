# Publishes Simulacrum <version> on GitHub Releases: builds the app and the setup, writes its SHA-256,
# refreshes the ready-to-run copy at the repository root and runs gh release create.
#   powershell -NoProfile -ExecutionPolicy Bypass -File Simulacrum\desktop\release.ps1 [-DryRun]
# -DryRun does everything except gh release create and prints that command instead.
# Before a release: bump desktop\version.txt, write desktop\release-notes\v<version>.md, and have the
# commit you release from pushed to main (gh creates the tag there).
param([switch]$DryRun)
$ErrorActionPreference = 'Stop'
$repo = 'Kanye345/Simulacrum'
$name = 'Simulacrum'
$desktop = $PSScriptRoot
$project = Split-Path -Parent $desktop
$root = Split-Path -Parent $project
$utf8 = New-Object System.Text.UTF8Encoding($false)

$version = ([System.IO.File]::ReadAllText((Join-Path $desktop 'version.txt'))).Trim()
if ($version -notmatch '^\d+\.\d+\.\d+$') { throw ('desktop\version.txt must hold X.Y.Z, found "' + $version + '"') }
$tag = 'v' + $version
Write-Host ($name + ' ' + $version + ($(if ($DryRun) { ' (dry run)' } else { '' })))

$notes = Join-Path $desktop ('release-notes\' + $tag + '.md')
if (-not (Test-Path -LiteralPath $notes)) { throw ('Release notes are missing: ' + $notes) }
if (-not ([System.IO.File]::ReadAllText($notes)).Trim()) { throw ('Release notes are empty: ' + $notes) }
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw 'gh (GitHub CLI) is not on PATH' }

# The tag must be new, here and on GitHub.
$localTag = (& git -C $root tag --list $tag)
if ($LASTEXITCODE -ne 0) { throw 'git tag --list failed' }
if ($localTag) { throw ('Tag ' + $tag + ' already exists locally. Bump desktop\version.txt.') }
$ErrorActionPreference = 'Continue'
$view = (& gh release view $tag --repo $repo --json tagName 2>&1 | Out-String)
$viewExit = $LASTEXITCODE
$ErrorActionPreference = 'Stop'
if ($viewExit -eq 0) { throw ('Release ' + $tag + ' already exists on GitHub. Bump desktop\version.txt.') }
if ($view -notmatch 'release not found|Not Found|HTTP 404') { throw ('Could not check GitHub for ' + $tag + ': ' + $view.Trim()) }
Write-Host ('Tag ' + $tag + ' is free locally and on GitHub')

# Build the app and the setup.
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $desktop 'build.ps1') -Installer
if ($LASTEXITCODE -ne 0) { throw 'build failed' }
$dist = Join-Path $project ('dist\' + $name)
$setup = Join-Path $project ('dist\' + $name + '-setup-' + $version + '.exe')
if (-not (Test-Path -LiteralPath $setup)) { throw ('setup not found: ' + $setup) }
$built = (Get-Item -LiteralPath (Join-Path $dist ($name + '.exe'))).VersionInfo.ProductVersion
if ($built -ne $version) { throw ('the built exe says ' + $built + ', version.txt says ' + $version) }

$hash = (Get-FileHash -LiteralPath $setup -Algorithm SHA256).Hash.ToLowerInvariant()
$sumFile = $setup + '.sha256'
[System.IO.File]::WriteAllText($sumFile, $hash + '  ' + (Split-Path -Leaf $setup) + "`n", $utf8)
Write-Host ('SHA-256 ' + $hash)

# The ready-to-run copy at the repository root follows dist\Simulacrum.
$owned = @('app', 'app.ico', ($name + '.exe'), 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll', 'install.ps1', 'uninstall.ps1')
foreach ($item in $owned) {
  $from = Join-Path $dist $item
  $to = Join-Path $root $item
  if (-not (Test-Path -LiteralPath $from)) { continue }
  if (Test-Path -LiteralPath $to) { Remove-Item -LiteralPath $to -Recurse -Force }
  Copy-Item -LiteralPath $from -Destination $to -Recurse -Force
}
Write-Host ('Refreshed the ready-to-run copy in ' + $root)

$ghArgs = @('release', 'create', $tag, $setup, $sumFile, '--repo', $repo, '--title', ($name + ' ' + $version), '--notes-file', $notes)
$shown = 'gh ' + (($ghArgs | ForEach-Object { if ($_ -match '\s') { '"' + $_ + '"' } else { $_ } }) -join ' ')
Write-Host ''
if ($DryRun) {
  Write-Host 'Dry run: would now run' -ForegroundColor Yellow
  Write-Host ('  ' + $shown)
} else {
  Write-Host ('Running ' + $shown)
  & gh @ghArgs
  if ($LASTEXITCODE -ne 0) { throw 'gh release create failed' }
  Write-Host ('Published ' + $tag)
}
Write-Host ''
Write-Host 'Commit the refreshed build (Simulacrum.exe, app\ and Simulacrum\dist\Simulacrum) if git shows changes:'
& git -C $root status --short -- Simulacrum.exe app Simulacrum/dist/Simulacrum
