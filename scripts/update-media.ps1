# Regenera content/media-manifest.js escaneando assets/brands/ en Windows
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$brandsDir = Join-Path $root 'assets\brands'
$outFile = Join-Path $root 'content\media-manifest.js'
$validExts = @('.jpg', '.jpeg', '.png', '.webp')

function Get-NaturalSortKey([string]$text) {
  return [regex]::Replace($text.ToLowerInvariant(), '\d+', {
    param($m)
    $m.Value.PadLeft(10, '0')
  })
}

$manifest = [ordered]@{}

if (Test-Path $brandsDir -PathType Container) {
  $files = Get-ChildItem -Path $brandsDir -Recurse -File | Where-Object {
    $validExts -contains $_.Extension.ToLowerInvariant()
  }

  $grouped = @{}
  foreach ($f in $files) {
    $relFolder = $f.DirectoryName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    $folderKey = "/$relFolder/"
    $relFile = $f.FullName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    if (-not $grouped.ContainsKey($folderKey)) {
      $grouped[$folderKey] = New-Object System.Collections.Generic.List[string]
    }
    $grouped[$folderKey].Add("/$relFile")
  }

  foreach ($k in ($grouped.Keys | Sort-Object { Get-NaturalSortKey $_ })) {
    $sortedFiles = @($grouped[$k] | Sort-Object { Get-NaturalSortKey ([System.IO.Path]::GetFileName($_)) })
    $manifest[$k] = $sortedFiles
  }
}

$json = if ($manifest.Count -eq 0) { '{}' } else { $manifest | ConvertTo-Json -Depth 4 }
$header = @"
/* ==========================================================================
   MANIFIESTO AUTOMÁTICO DE IMÁGENES DEL PORTFOLIO
   Generado automáticamente al compilar (no editar manualmente).
   Extensiones admitidas: .jpg, .jpeg, .png, .webp
   ========================================================================== */

export const MEDIA_MANIFEST = $json;
"@

[System.IO.File]::WriteAllText($outFile, $header + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Output "[media-manifest] $($manifest.Count) carpetas indexadas -> content/media-manifest.js"
