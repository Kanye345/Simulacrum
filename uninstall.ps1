# Removes Simulacrum: shortcuts, the app's own files in the install folder and the app's private Edge profile.
# Anything else in the install folder (for example a project folder kept inside it) is left alone; the folder
# itself is removed only when nothing else is left in it.
$ErrorActionPreference = 'Continue'
$name = 'Simulacrum'
$dest = Join-Path $env:LOCALAPPDATA ('Programs\' + $name)
$owned = @('app', 'app.ico', ($name + '.exe'), 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll', 'install.ps1', 'uninstall.ps1')
$items = @(
  (Join-Path ([Environment]::GetFolderPath('Desktop')) ($name + '.lnk')),
  (Join-Path ([Environment]::GetFolderPath('Programs')) ($name + '.lnk'))
) + ($owned | ForEach-Object { Join-Path $dest $_ }) + @(
  (Join-Path $env:LOCALAPPDATA ($name + '\profile')),
  (Join-Path $env:LOCALAPPDATA ($name + '\webview'))
)
foreach ($p in $items) {
  if (Test-Path -LiteralPath $p) {
    try { Remove-Item -LiteralPath $p -Recurse -Force; Write-Host ('Removed ' + $p) }
    catch { Write-Host ('Could not remove ' + $p + ': ' + $_.Exception.Message + ' (close the app and retry)') }
  } else { Write-Host ('Not present: ' + $p) }
}
foreach ($dir in @($dest, (Join-Path $env:LOCALAPPDATA $name))) {
  if ((Test-Path -LiteralPath $dir) -and -not (Get-ChildItem -LiteralPath $dir -Force)) { Remove-Item -LiteralPath $dir -Force; Write-Host ('Removed ' + $dir) }
  elseif (Test-Path -LiteralPath $dir) { Write-Host ('Kept ' + $dir + ' (other files are in it)') }
}
Write-Host 'Done.'
