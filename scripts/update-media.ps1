# Regenera content/media-manifest.js escaneando assets/brands/ en Windows
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$brandsDir = Join-Path $root 'assets\brands'
$outFile = Join-Path $root 'content\media-manifest.js'
$imageExts = @('.jpg', '.jpeg', '.png', '.webp')
$videoExts = @('.mp4', '.webm', '.mov')

function Get-NaturalSortKey([string]$text) {
  return [regex]::Replace($text.ToLowerInvariant(), '\d+', {
    param($m)
    $m.Value.PadLeft(10, '0')
  })
}

function Encode-UrlPath([string]$relPath) {
  $segments = $relPath -split '/' | Where-Object { $_ -ne '' } | ForEach-Object { [System.Uri]::EscapeDataString($_) }
  return '/' + ($segments -join '/')
}

function Build-SortedManifest($files) {
  $manifest = [ordered]@{}
  $grouped = @{}
  foreach ($f in $files) {
    $relFolder = $f.DirectoryName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    $folderKey = "/$relFolder/"
    $relFile = $f.FullName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    if (-not $grouped.ContainsKey($folderKey)) {
      $grouped[$folderKey] = New-Object System.Collections.Generic.List[string]
    }
    $grouped[$folderKey].Add((Encode-UrlPath $relFile))
  }
  foreach ($k in ($grouped.Keys | Sort-Object { Get-NaturalSortKey $_ })) {
    $sortedFiles = @($grouped[$k] | Sort-Object { Get-NaturalSortKey ([System.Uri]::UnescapeDataString([System.IO.Path]::GetFileName($_))) })
    $manifest[$k] = $sortedFiles
  }
  return $manifest
}

$imageFiles = @()
$videoFiles = @()

if (Test-Path $brandsDir -PathType Container) {
  $allFiles = Get-ChildItem -Path $brandsDir -Recurse -File
  $imageFiles = $allFiles | Where-Object { $imageExts -contains $_.Extension.ToLowerInvariant() }
  $videoFiles = $allFiles | Where-Object { $videoExts -contains $_.Extension.ToLowerInvariant() }
}

$imageManifest = Build-SortedManifest $imageFiles
$videoManifest = Build-SortedManifest $videoFiles

$imgJson = if ($imageManifest.Count -eq 0) { '{}' } else { $imageManifest | ConvertTo-Json -Depth 4 }
$vidJson = if ($videoManifest.Count -eq 0) { '{}' } else { $videoManifest | ConvertTo-Json -Depth 4 }

$trustedDir = Join-Path $root 'assets\trusted-logos'
$trustedList = New-Object System.Collections.Generic.List[string]
if (Test-Path $trustedDir -PathType Container) {
  $tFiles = Get-ChildItem -Path $trustedDir -File | Where-Object { $imageExts -contains $_.Extension.ToLowerInvariant() } | Sort-Object { Get-NaturalSortKey $_.Name }
  foreach ($tf in $tFiles) {
    $trustedList.Add((Encode-UrlPath "assets/trusted-logos/$($tf.Name)"))
  }
}
$trustedJson = if ($trustedList.Count -eq 0) { '[]' } else { ConvertTo-Json -InputObject @($trustedList) }

$header = @"
/* ==========================================================================
   MANIFIESTO AUTOMÁTICO DE IMÁGENES Y VIDEOS DEL PORTFOLIO
   Generado automáticamente al compilar (no editar manualmente).
   Imágenes: .jpg, .jpeg, .png, .webp | Videos: .mp4, .webm, .mov
   ========================================================================== */

export const MEDIA_MANIFEST = $imgJson;

export const VIDEO_MANIFEST = $vidJson;

export const TRUSTED_LOGOS = $trustedJson;
"@

[System.IO.File]::WriteAllText($outFile, $header + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Output "[media-manifest] $($imageManifest.Count) carpetas de imágenes, $($videoManifest.Count) carpetas de videos -> content/media-manifest.js"
