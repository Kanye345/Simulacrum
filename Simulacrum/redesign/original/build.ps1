# Builds dist\Warframe Damage Calculator\ : icon, launcher exe, single-file offline page, install/uninstall scripts.
# Re-runnable:  powershell -NoProfile -ExecutionPolicy Bypass -File desktop\build.ps1
$ErrorActionPreference = 'Stop'
$name = 'Warframe Damage Calculator'
$wd = Split-Path -Parent $PSScriptRoot
$out = Join-Path $wd ('dist\' + $name)
$app = Join-Path $out 'app'
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (Test-Path -LiteralPath $out) { Remove-Item -LiteralPath $out -Recurse -Force }
New-Item -ItemType Directory -Force -Path $app | Out-Null

# 1. icon
Write-Host '[1/4] Icon'
& (Join-Path $PSScriptRoot 'make-icon.ps1') -OutDir $out
$png = Join-Path $out 'icon64.png'
$b64 = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($png))
Remove-Item -LiteralPath $png -Force

# 2. launcher
Write-Host '[2/4] Launcher'
$csc = 'C:\WINDOWS\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $csc)) { throw 'csc.exe not found' }
$exe = Join-Path $out ($name + '.exe')
& $csc /nologo /target:winexe /optimize+ ('/win32icon:' + (Join-Path $out 'app.ico')) ('/out:' + $exe) /reference:System.Windows.Forms.dll /reference:System.dll (Join-Path $PSScriptRoot 'Launcher.cs')
if ($LASTEXITCODE -ne 0) { throw 'csc failed' }

# 3. single-file page
Write-Host '[3/4] Offline page'
$html = [System.IO.File]::ReadAllText((Join-Path $wd 'site\index.html'), $utf8)
$blocks = New-Object System.Text.StringBuilder
$dataFiles = @(Get-ChildItem -LiteralPath (Join-Path $wd 'site\data') -Filter '*.json' | Sort-Object Name)
if ($dataFiles.Count -eq 0) { throw 'no data files in site\data' }
foreach ($f in $dataFiles) {
  $n = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $json = [System.IO.File]::ReadAllText($f.FullName, $utf8)
  $json = $json.Replace('<', '\u003c')
  [void]$blocks.Append('<script type="application/json" id="data-' + $n + '">').Append($json).Append("</script>`n")
}
$at = $html.LastIndexOf('<script>')
if ($at -lt 0) { throw 'main script tag not found' }
$html = $html.Insert($at, $blocks.ToString())
$head = $html.IndexOf('</head>')
if ($head -lt 0) { throw 'head end not found' }
$html = $html.Insert($head, '<link rel="icon" type="image/png" href="data:image/png;base64,' + $b64 + '">' + "`n")
[System.IO.File]::WriteAllText((Join-Path $app 'index.html'), $html, $utf8)

# 4. install scripts
Write-Host '[4/4] Install scripts'
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'install.ps1') -Destination $out -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'uninstall.ps1') -Destination $out -Force

Write-Host ''
Write-Host ('Built ' + $out)
Get-ChildItem -LiteralPath $out -Recurse -File | ForEach-Object { '{0,12:N0}  {1}' -f $_.Length, $_.FullName.Substring($out.Length + 1) }
