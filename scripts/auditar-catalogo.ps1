<#
.SYNOPSIS
  Auditoría local del catálogo de Áurea Accesorios antes de hacer commit.
.DESCRIPTION
  Verifica:
    - Fotos faltantes en assets/images/catalogo/
    - Duplicados de id/código interno, archivo y referencia por (categoria, precio)
    - Archivos de imagen sin asignar dentro de assets/images/catalogo/
    - Categorías fuera de las 10 oficiales, precios vacíos ("Consultar") y rastros PROD...
  Soporta auditar:
    - js/products.js (por defecto)
    - Archivo CSV con columnas: categoria,precio,referencia,archivo[,nombre,coleccion]
    - Archivo JSON que cumpla data/catalogo.schema.json
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1
  powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1 -SourcePath data/catalogo.template.csv
  powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1 -Strict
#>
param(
  [string]$SourcePath = "js\products.js",
  [string]$ImagesDir = "assets\images\catalogo",
  [switch]$Strict
)

$ErrorActionPreference = "Stop"

$validCategories = @(
  "Anillos", "Brazaletes", "Cadenas", "Juegos", "Lentes",
  "Monederos", "Pulseras", "Relojes", "Vintage", "Zarcillos"
)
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
    $firstLine = Get-Content -Path $path -TotalCount 1 -Encoding UTF8
    $delim = if ($firstLine -match ';' -and $firstLine -notmatch ',') { ';' } else { ',' }
    $rows = Import-Csv -Path $path -Delimiter $delim -Encoding UTF8
    foreach ($r in $rows) {
      $archivo = [string]$r.archivo
      $id = if ($r.PSObject.Properties.Name -contains "id" -and -not [string]::IsNullOrWhiteSpace($r.id)) {
        [string]$r.id
      } elseif (-not [string]::IsNullOrWhiteSpace($archivo)) {
        [System.IO.Path]::GetFileNameWithoutExtension($archivo)
      } else { "" }

      $items += [PSCustomObject]@{
        id         = $id.Trim()
        categoria  = ([string]$r.categoria).Trim()
        precio     = ([string]$r.precio).Trim()
        referencia = ([string]$r.referencia).Trim()
        archivo    = $archivo.Trim()
        nombre     = if ($r.PSObject.Properties.Name -contains "nombre") { ([string]$r.nombre).Trim() } else { "" }
        coleccion  = if ($r.PSObject.Properties.Name -contains "coleccion") { ([string]$r.coleccion).Trim() } else { "" }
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
        id         = $id.Trim()
        categoria  = ([string]$r.categoria).Trim()
        precio     = ([string]$r.precio).Trim()
        referencia = ([string]$r.referencia).Trim()
        archivo    = $archivo.Trim()
        nombre     = if ($r.PSObject.Properties.Name -contains "nombre") { ([string]$r.nombre).Trim() } else { "" }
        coleccion  = if ($r.PSObject.Properties.Name -contains "coleccion") { ([string]$r.coleccion).Trim() } else { "" }
      }
    }
  }
  elseif ($ext -eq ".js") {
    $content = Get-Content -Path $path -Raw -Encoding UTF8
    $arrayMatch = [regex]::Match($content, '(?:let|const|var)\s+productos\s*=\s*\[(?<body>.*?)\];', [System.Text.RegularExpressions.RegexOptions]::Singleline)
    if (-not $arrayMatch.Success) {
      throw "No se pudo localizar 'productos = [...];' en $path"
    }
    $objMatches = [regex]::Matches($arrayMatch.Groups['body'].Value, '\{[^{}]+\}')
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
        id         = $id
        categoria  = & $getField "categoria"
        precio     = & $getField "precio"
        referencia = $referencia
        archivo    = $archivo
        nombre     = & $getField "nombre"
        coleccion  = & $getField "coleccion"
      }
    }
  }
  else {
    throw "Formato no soportado ($ext). Usa .js, .csv o .json"
  }

  return $items
}

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  AUDITORÍA DE CATÁLOGO — ÁUREA ACCESORIOS" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Fuente   : $SourcePath"
Write-Host "Imágenes : $ImagesDir"
Write-Host ""

$items = Load-CatalogItems -path $SourcePath
$hasErrors = $false

# 1. Leer archivos existentes en la carpeta de imágenes
$diskImages = @()
if (Test-Path $ImagesDir) {
  $diskImages = Get-ChildItem -File -Path $ImagesDir | Where-Object {
    $imageExtensions -contains $_.Extension.ToLowerInvariant()
  } | Select-Object -ExpandProperty Name
} else {
  Write-Host "[ALERTA] La carpeta de imágenes no existe: $ImagesDir" -ForegroundColor Yellow
  $hasErrors = $true
}

# 2. Resumen por categoría y grupos de precio
Write-Host "1) RESUMEN GENERAL" -ForegroundColor White
Write-Host "   Total de piezas        : $($items.Count)"
$catGroups = $items | Group-Object categoria | Sort-Object Name
Write-Host "   Categorías detectadas  : $($catGroups.Count)"
Write-Host "   Imágenes en disco      : $($diskImages.Count)"
Write-Host ""
foreach ($cg in $catGroups) {
  $priceSummary = $cg.Group | Group-Object { Normalize-PriceKey $_.precio } | Sort-Object {
    if ($_.Name -eq "0.00") { [double]::MaxValue }
    elseif ($_.Name.StartsWith("INVALID:")) { [double]::MaxValue - 1 }
    else { [double]::Parse($_.Name, [System.Globalization.CultureInfo]::InvariantCulture) }
  } | ForEach-Object {
    $lbl = if ($_.Name -eq "0.00") { "Consultar" } elseif ($_.Name.StartsWith("INVALID:")) { $_.Name } else { "`$$($_.Name)" }
    "${lbl}: $($_.Count)"
  }
  $unit = if ($cg.Count -eq 1) { "pza " } else { "pzas" }
  Write-Host ("   - {0,-12} ({1,3} {2}) | {3}" -f $cg.Name, $cg.Count, $unit, ($priceSummary -join ", "))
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
  Write-Host "   OK: todas las piezas tienen su imagen correspondiente en disco." -ForegroundColor Green
} else {
  $missingPhotos | ForEach-Object { Write-Host "   - $_" }
  $hasErrors = $true
}
Write-Host ""

# 4. Duplicados (id, archivo, referencia por grupo categoria + precio)
$dupIds = $items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.id) } | Group-Object id | Where-Object { $_.Count -gt 1 }
$dupFiles = $items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.archivo) } | Group-Object { $_.archivo.ToLowerInvariant() } | Where-Object { $_.Count -gt 1 }
$dupRefs = $items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.referencia) } | Group-Object { "$($_.categoria)|$(Normalize-PriceKey $_.precio)|$($_.referencia.ToLowerInvariant())" } | Where-Object { $_.Count -gt 1 }

$totalDups = @($dupIds).Count + @($dupFiles).Count + @($dupRefs).Count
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
$referencedFiles = $items | Where-Object { -not [string]::IsNullOrWhiteSpace($_.archivo) } | ForEach-Object { $_.archivo.ToLowerInvariant() } | Sort-Object -Unique
$unassigned = $diskImages | Where-Object { $referencedFiles -notcontains $_.ToLowerInvariant() }
Write-Host "4) ARCHIVOS SIN ASIGNAR EN $ImagesDir ($($unassigned.Count))" -ForegroundColor $(if ($unassigned.Count -gt 0) { "Yellow" } else { "Green" })
if ($unassigned.Count -eq 0) {
  Write-Host "   OK: no hay imágenes sueltas sin referencia en el catálogo." -ForegroundColor Green
} else {
  $unassigned | ForEach-Object { Write-Host "   - $_" }
  $hasErrors = $true
}
Write-Host ""

# 6. Validaciones de nomenclatura y datos
$invalidCats = $items | Where-Object { $validCategories -notcontains $_.categoria }
$emptyPrices = $items | Where-Object { (Normalize-PriceKey $_.precio) -eq "0.00" }
$invalidPrices = $items | Where-Object { (Normalize-PriceKey $_.precio).StartsWith("INVALID:") }
$prodTraces = $items | Where-Object { $_.id -cmatch '^PROD' -or $_.nombre -cmatch '^PROD' -or $_.referencia -cmatch '^PROD' -or $_.archivo -match '(?i)^prod' }

Write-Host "5) VALIDACIONES ADICIONALES" -ForegroundColor White
Write-Host "   Categorías inválidas : $(@($invalidCats).Count)"
foreach ($x in $invalidCats) { Write-Host "     - $($x.archivo): '$($x.categoria)'" -ForegroundColor Red; $hasErrors = $true }
Write-Host "   Precios inválidos    : $(@($invalidPrices).Count)"
foreach ($x in $invalidPrices) { Write-Host "     - $($x.archivo): '$($x.precio)'" -ForegroundColor Red; $hasErrors = $true }
Write-Host "   Sin precio (Consultar): $(@($emptyPrices).Count)"
foreach ($x in $emptyPrices) { Write-Host "     - $($x.archivo) ($($x.categoria) | $($x.referencia))" -ForegroundColor Yellow }
Write-Host "   Rastros 'PROD...'    : $(@($prodTraces).Count)"
foreach ($x in $prodTraces) { Write-Host "     - $($x.id) / $($x.archivo)" -ForegroundColor Red; $hasErrors = $true }
Write-Host ""

if ($hasErrors) {
  Write-Host "Resultado: se encontraron pendientes antes del commit." -ForegroundColor Yellow
  if ($Strict) { exit 1 }
} else {
  Write-Host "Resultado: catálogo limpio y listo para commit." -ForegroundColor Green
}
