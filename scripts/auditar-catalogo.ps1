<#
.SYNOPSIS
  Auditoría local del catálogo de Áurea Accesorios antes de hacer commit.
.DESCRIPTION
  Tolerante a modo inicial (0 piezas activas) y a carpetas vacías en Áurea_Fotos_Entrada.
  Verifica:
    - Estado de carpetas de entrada en Áurea_Fotos_Entrada
    - Fotos faltantes en assets/images/catalogo/
    - Duplicados de id/código interno, archivo y referencia por (categoria, subgrupo, precio)
    - Archivos de imagen sin asignar dentro de assets/images/catalogo/
    - Categorías fuera del esquema, precios inválidos, sin precio (Consultar) y rastros PROD...
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1
  powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1 -Strict
#>
param(
  [string]$SourcePath = "js\products.js",
  [string]$ImagesDir = "assets\images\catalogo",
  [string]$InputDir = "C:\Users\LINDA\Documents\Antigravity\Áurea_Fotos_Entrada",
  [switch]$Strict
)

$ErrorActionPreference = "Stop"

$validCategories = @(
  "Anillos", "Brazaletes", "Cadenas", "Lentes",
  "Monederos", "Pulseras", "Relojes", "Termos", "Zarcillos"
)
$deprecatedCategoriesPattern = '(?i)^(vintage|juegos?)$'
$imageExtensions = @(".jpg", ".jpeg", ".png", ".webp")

function Normalize-PriceKey([string]$raw) {
  if ([string]::IsNullOrWhiteSpace($raw)) { return "0.00" }
  $clean = $raw.Trim().Replace(",", ".")
  $num = 0.0
  if ([double]::TryParse($clean, [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$num)) {
    return $num.ToString("0.00", [System.Globalization.CultureInfo]::InvariantCulture)
  }
  return "INVALID:$raw"
}

function Load-CatalogItems([string]$path) {
  if (-not (Test-Path $path)) {
    throw "No se encontró el archivo de catálogo: $path"
  }

  $ext = [System.IO.Path]::GetExtension($path).ToLowerInvariant()
  $items = @()

  if ($ext -eq ".csv") {
    $lines = Get-Content -Path $path -Encoding UTF8 | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
    if ($lines.Count -lt 2) { return @() }
    $delim = if ($lines[0] -match ';' -and $lines[0] -notmatch ',') { ';' } else { ',' }
    $rows = Import-Csv -Path $path -Delimiter $delim -Encoding UTF8
    foreach ($r in $rows) {
      $archivo = [string]$r.archivo
      $id = if ($r.PSObject.Properties.Name -contains "id" -and -not [string]::IsNullOrWhiteSpace($r.id)) {
        [string]$r.id
      } elseif (-not [string]::IsNullOrWhiteSpace($archivo)) {
        [System.IO.Path]::GetFileNameWithoutExtension($archivo)
      } else { "" }

      $items += [PSCustomObject]@{
        id          = $id.Trim()
        categoria   = ([string]$r.categoria).Trim()
        precio      = ([string]$r.precio).Trim()
        subgrupo    = if ($r.PSObject.Properties.Name -contains "subgrupo") { ([string]$r.subgrupo).Trim() } else { "" }
        referencia  = ([string]$r.referencia).Trim()
        archivo     = $archivo.Trim()
        nombre      = if ($r.PSObject.Properties.Name -contains "nombre") { ([string]$r.nombre).Trim() } else { "" }
        coleccion   = if ($r.PSObject.Properties.Name -contains "coleccion") { ([string]$r.coleccion).Trim() } else { "" }
        codigo_lote = if ($r.PSObject.Properties.Name -contains "codigo_lote") { ([string]$r.codigo_lote).Trim() } else { "" }
      }
    }
  }
  elseif ($ext -eq ".json") {
    $rawJson = Get-Content -Path $path -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($r in $rawJson) {
      $archivo = [string]$r.archivo
      $id = if ($r.PSObject.Properties.Name -contains "id" -and -not [string]::IsNullOrWhiteSpace($r.id)) {
        [string]$r.id
      } elseif (-not [string]::IsNullOrWhiteSpace($archivo)) {
        [System.IO.Path]::GetFileNameWithoutExtension($archivo)
      } else { "" }

      $items += [PSCustomObject]@{
        id          = $id.Trim()
        categoria   = ([string]$r.categoria).Trim()
        precio      = ([string]$r.precio).Trim()
        subgrupo    = if ($r.PSObject.Properties.Name -contains "subgrupo") { ([string]$r.subgrupo).Trim() } else { "" }
        referencia  = ([string]$r.referencia).Trim()
        archivo     = $archivo.Trim()
        nombre      = if ($r.PSObject.Properties.Name -contains "nombre") { ([string]$r.nombre).Trim() } else { "" }
        coleccion   = if ($r.PSObject.Properties.Name -contains "coleccion") { ([string]$r.coleccion).Trim() } else { "" }
        codigo_lote = if ($r.PSObject.Properties.Name -contains "codigo_lote") { ([string]$r.codigo_lote).Trim() } else { "" }
      }
    }
  }
  elseif ($ext -eq ".js") {
    $content = Get-Content -Path $path -Raw -Encoding UTF8
    $arrayMatch = [regex]::Match($content, '(?:let|const|var)\s+productos\s*=\s*\[(?<body>.*?)\];', [System.Text.RegularExpressions.RegexOptions]::Singleline)
    if (-not $arrayMatch.Success) {
      throw "No se pudo localizar 'productos = [...];' en $path"
    }
    $body = $arrayMatch.Groups['body'].Value.Trim()
    if ([string]::IsNullOrWhiteSpace($body)) { return @() }
    $objMatches = [regex]::Matches($body, '\{[^{}]+\}')
    foreach ($m in $objMatches) {
      $objText = $m.Value
      $getField = {
        param($name)
        $fm = [regex]::Match($objText, "$name\s*:\s*""([^""]*)""")
        if ($fm.Success) { return $fm.Groups[1].Value.Trim() }
        return ""
      }
      $archivo = & $getField "archivo"
      $imagen = & $getField "imagen"
      if ([string]::IsNullOrWhiteSpace($archivo) -and -not [string]::IsNullOrWhiteSpace($imagen)) {
        $archivo = [System.IO.Path]::GetFileName($imagen)
      }
      $id = & $getField "id"
      if ([string]::IsNullOrWhiteSpace($id) -and -not [string]::IsNullOrWhiteSpace($archivo)) {
        $id = [System.IO.Path]::GetFileNameWithoutExtension($archivo)
      }
      $referencia = & $getField "referencia"
      if ([string]::IsNullOrWhiteSpace($referencia)) {
        $referencia = & $getField "variante"
      }
      $items += [PSCustomObject]@{
        id          = $id
        categoria   = & $getField "categoria"
        precio      = & $getField "precio"
        subgrupo    = & $getField "subgrupo"
        referencia  = $referencia
        archivo     = $archivo
        nombre      = & $getField "nombre"
        coleccion   = & $getField "coleccion"
        codigo_lote = & $getField "codigo_lote"
      }
    }
  }
  else {
    throw "Formato no soportado ($ext). Usa .js, .csv o .json"
  }

  return $items
}

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  AUDITORÍA DE CATÁLOGO - ÁUREA ACCESORIOS" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Fuente   : $SourcePath"
Write-Host "Imágenes : $ImagesDir"
Write-Host "Entrada  : $InputDir"
Write-Host ""

$items = @(Load-CatalogItems -path $SourcePath)
$hasErrors = $false

# 1. Imágenes existentes en assets/images/catalogo/
$diskImages = @()
if (Test-Path $ImagesDir) {
  $diskImages = @(Get-ChildItem -File -Path $ImagesDir | Where-Object {
    $imageExtensions -contains $_.Extension.ToLowerInvariant()
  } | Select-Object -ExpandProperty Name)
} else {
  Write-Host "[INFO] Carpeta de imágenes no existe aún: $ImagesDir" -ForegroundColor Yellow
}

# 2. Estado de carpetas de entrada en Áurea_Fotos_Entrada (no bloqueante)
$inputImageCount = 0
$inputSubfolders = @()
if (Test-Path $InputDir) {
  $inputSubfolders = @(Get-ChildItem -Directory -Recurse -Path $InputDir)
  $inputImageCount = @(Get-ChildItem -File -Recurse -Path $InputDir | Where-Object {
    $imageExtensions -contains $_.Extension.ToLowerInvariant()
  }).Count
}

Write-Host "1) RESUMEN GENERAL" -ForegroundColor White
Write-Host "   Piezas activas en fuente : $($items.Count)"
Write-Host "   Imágenes en catalogo/    : $($diskImages.Count)"
Write-Host "   Carpetas en entrada      : $($inputSubfolders.Count) ($inputImageCount fotos por importar)"
if ($items.Count -eq 0) {
  Write-Host "   Estado                   : Modo inicial limpio (0 piezas activas, sin legado)." -ForegroundColor Green
} else {
  $catGroups = $items | Group-Object categoria | Sort-Object Name
  Write-Host "   Categorías con piezas    : $($catGroups.Count)"
  foreach ($cg in $catGroups) {
    $priceSummary = $cg.Group | Group-Object {
      $pk = Normalize-PriceKey $_.precio
      if ($_.subgrupo) { "$($_.subgrupo)|$pk" } else { $pk }
    } | ForEach-Object {
      $parts = $_.Name -split '\|'
      if ($parts.Count -eq 2) {
        $lbl = if ($parts[1] -eq "0.00") { $parts[0] } else { "$($parts[0]) `$$($parts[1])" }
      } else {
        $lbl = if ($_.Name -eq "0.00") { "Consultar" } elseif ($_.Name.StartsWith("INVALID:")) { $_.Name } else { "`$$($_.Name)" }
      }
      "${lbl}: $($_.Count)"
    }
    $unit = if ($cg.Count -eq 1) { "pza " } else { "pzas" }
    Write-Host ("   - {0,-12} ({1,3} {2}) | {3}" -f $cg.Name, $cg.Count, $unit, ($priceSummary -join ", "))
  }
}
Write-Host ""

# 3. Fotos faltantes
$missingPhotos = @()
foreach ($it in $items) {
  if ([string]::IsNullOrWhiteSpace($it.archivo)) {
    $missingPhotos += "$($it.categoria) | $($it.referencia) (sin campo 'archivo')"
  } elseif ($diskImages -notcontains $it.archivo) {
    $missingPhotos += "$($it.archivo)  [$($it.categoria) | $($it.referencia)]"
  }
}
Write-Host "2) FOTOS FALTANTES ($($missingPhotos.Count))" -ForegroundColor $(if ($missingPhotos.Count -gt 0) { "Yellow" } else { "Green" })
if ($missingPhotos.Count -eq 0) {
  Write-Host "   OK: sin fotos faltantes." -ForegroundColor Green
} else {
  $missingPhotos | ForEach-Object { Write-Host "   - $_" }
  $hasErrors = $true
}
Write-Host ""

# 4. Duplicados
$dupIds = @($items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.id) } | Group-Object id | Where-Object { $_.Count -gt 1 })
$dupFiles = @($items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.archivo) } | Group-Object { $_.archivo.ToLowerInvariant() } | Where-Object { $_.Count -gt 1 })
$dupRefs = @($items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.referencia) } | Group-Object { "$($_.categoria)|$($_.subgrupo.ToLowerInvariant())|$(Normalize-PriceKey $_.precio)|$($_.referencia.ToLowerInvariant())" } | Where-Object { $_.Count -gt 1 })

$totalDups = $dupIds.Count + $dupFiles.Count + $dupRefs.Count
Write-Host "3) DUPLICADOS ($totalDups)" -ForegroundColor $(if ($totalDups -gt 0) { "Red" } else { "Green" })
if ($totalDups -eq 0) {
  Write-Host "   OK: sin IDs, archivos ni referencias duplicadas." -ForegroundColor Green
} else {
  $hasErrors = $true
  foreach ($d in $dupIds)   { Write-Host "   - ID duplicado ($($d.Count)x): $($d.Name)" -ForegroundColor Red }
  foreach ($d in $dupFiles) { Write-Host "   - Archivo duplicado ($($d.Count)x): $($d.Name)" -ForegroundColor Red }
  foreach ($d in $dupRefs)  { Write-Host "   - Referencia duplicada en mismo grupo ($($d.Count)x): $($d.Name)" -ForegroundColor Red }
}
Write-Host ""

# 5. Archivos sin asignar en assets/images/catalogo/
$referencedFiles = @($items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.archivo) } | ForEach-Object { $_.archivo.ToLowerInvariant() } | Sort-Object -Unique)
$unassigned = @($diskImages | Where-Object { $referencedFiles -notcontains $_.ToLowerInvariant() })
Write-Host "4) ARCHIVOS SIN ASIGNAR EN $ImagesDir ($($unassigned.Count))" -ForegroundColor $(if ($unassigned.Count -gt 0) { "Yellow" } else { "Green" })
if ($unassigned.Count -eq 0) {
  Write-Host "   OK: no hay imágenes sueltas sin referencia en el catálogo." -ForegroundColor Green
} else {
  $unassigned | ForEach-Object { Write-Host "   - $_" }
}
Write-Host ""

# 6. Validaciones de nomenclatura y datos
$invalidCats = @($items | Where-Object { $validCategories -notcontains $_.categoria })
$deprecatedInputDirs = @($inputSubfolders | Where-Object { $_.Name -match $deprecatedCategoriesPattern })
$emptyPrices = @($items | Where-Object { (Normalize-PriceKey $_.precio) -eq "0.00" -and [string]::IsNullOrWhiteSpace($_.subgrupo) })
$invalidPrices = @($items | Where-Object { (Normalize-PriceKey $_.precio).StartsWith("INVALID:") })
$prodTraces = @($items | Where-Object { $_.id -cmatch '^PROD' -or $_.nombre -cmatch '^PROD' -or $_.referencia -cmatch '^PROD' -or $_.archivo -match '(?i)^prod' })

Write-Host "5) VALIDACIONES ADICIONALES" -ForegroundColor White
Write-Host "   Categorías inválidas  : $($invalidCats.Count)"
foreach ($x in $invalidCats) { Write-Host "     - $($x.archivo): '$($x.categoria)'" -ForegroundColor Red; $hasErrors = $true }
Write-Host "   Carpetas eliminadas en entrada (Vintage/Juegos): $($deprecatedInputDirs.Count)"
foreach ($d in $deprecatedInputDirs) { Write-Host "     - $($d.FullName)" -ForegroundColor Red; $hasErrors = $true }
Write-Host "   Precios inválidos     : $($invalidPrices.Count)"
foreach ($x in $invalidPrices) { Write-Host "     - $($x.archivo): '$($x.precio)'" -ForegroundColor Red; $hasErrors = $true }
Write-Host "   Sin precio (Consultar): $($emptyPrices.Count)"
foreach ($x in $emptyPrices) { Write-Host "     - $($x.archivo) ($($x.categoria) | $($x.referencia))" -ForegroundColor Yellow }
Write-Host "   Rastros 'PROD...'     : $($prodTraces.Count)"
foreach ($x in $prodTraces) { Write-Host "     - $($x.id) / $($x.archivo)" -ForegroundColor Red; $hasErrors = $true }
Write-Host ""

if ($hasErrors) {
  Write-Host "Resultado: se encontraron errores que requieren atención antes del commit." -ForegroundColor Yellow
  if ($Strict) { exit 1 }
} else {
  Write-Host "Resultado: auditoría limpia y tolerante a carpetas vacías (lista para commit)." -ForegroundColor Green
}
