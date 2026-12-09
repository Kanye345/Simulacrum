# Draws the app emblem and writes app.ico (16,24,32,48,64,256; PNG-compressed) and icon64.png.
# Usage: make-icon.ps1 -OutDir <folder>   (ASCII only on purpose)
param([Parameter(Mandatory = $true)][string]$OutDir)
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

function New-Emblem([int]$s) {
  $bmp = New-Object System.Drawing.Bitmap($s, $s, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)
  # lotus-blue rounded square
  $r = [single](0.22 * $s); $d = $r * 2; $w = [single]($s - 1)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc(0, 0, $d, $d, 180, 90)
  $path.AddArc($w - $d, 0, $d, $d, 270, 90)
  $path.AddArc($w - $d, $w - $d, $d, $d, 0, 90)
  $path.AddArc(0, $w - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  $fill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 23, 59, 120))
  $g.FillPath($fill, $path)
  # white crosshair: ring, four ticks, centre dot
  $c = [single]($s / 2.0)
  $pw = [single][Math]::Max(1.2, 0.07 * $s)
  $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, $pw)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $rr = [single](0.21 * $s)
  $g.DrawEllipse($pen, $c - $rr, $c - $rr, 2 * $rr, 2 * $rr)
  $a = [single](0.30 * $s); $b = [single](0.41 * $s)
  $g.DrawLine($pen, $c, $c - $b, $c, $c - $a)
  $g.DrawLine($pen, $c, $c + $a, $c, $c + $b)
  $g.DrawLine($pen, $c - $b, $c, $c - $a, $c)
  $g.DrawLine($pen, $c + $a, $c, $c + $b, $c)
  $dot = [single][Math]::Max(1.2, 0.06 * $s)
  $g.FillEllipse([System.Drawing.Brushes]::White, $c - $dot, $c - $dot, 2 * $dot, 2 * $dot)
  $g.Dispose(); $pen.Dispose(); $fill.Dispose(); $path.Dispose()
  return $bmp
}
function Get-PngBytes($bmp) {
  $ms = New-Object System.IO.MemoryStream
  $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
  $bytes = $ms.ToArray(); $ms.Dispose()
  return ,$bytes
}

$sizes = 16, 24, 32, 48, 64, 256
$pngs = @()
foreach ($s in $sizes) { $bmp = New-Emblem $s; $pngs += ,(Get-PngBytes $bmp); if ($s -eq 64) { [System.IO.File]::WriteAllBytes((Join-Path $OutDir 'icon64.png'), (Get-PngBytes $bmp)) }; $bmp.Dispose() }

$ms = New-Object System.IO.MemoryStream
$bw = New-Object System.IO.BinaryWriter($ms)
$bw.Write([uint16]0); $bw.Write([uint16]1); $bw.Write([uint16]$sizes.Count)
$offset = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) {
  $s = $sizes[$i]; $len = $pngs[$i].Length
  $dim = if ($s -ge 256) { 0 } else { $s }
  $bw.Write([byte]$dim); $bw.Write([byte]$dim); $bw.Write([byte]0); $bw.Write([byte]0)
  $bw.Write([uint16]1); $bw.Write([uint16]32); $bw.Write([uint32]$len); $bw.Write([uint32]$offset)
  $offset += $len
}
foreach ($p in $pngs) { $bw.Write($p) }
$bw.Flush()
[System.IO.File]::WriteAllBytes((Join-Path $OutDir 'app.ico'), $ms.ToArray())
Write-Host ('Icon written: ' + (Join-Path $OutDir 'app.ico') + ' and icon64.png')
