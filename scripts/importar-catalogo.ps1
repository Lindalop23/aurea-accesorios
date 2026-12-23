<#
.SYNOPSIS
  Importa fotos desde Áurea_Fotos_Entrada hacia assets/images/catalogo/ y genera el catálogo.
.DESCRIPTION
  Escanea la estructura:
    C:\Users\LINDA\Documents\Antigravity\Áurea_Fotos_Entrada\<Categoria>\<Precio_o_Subgrupo>
  Reglas de normalización:
    - Reloj -> Relojes
    - Moenederos* / Monederos* -> Monederos
    - Cadenas\Rosarios -> categoria: "Cadenas", subgrupo: "Rosarios" (sin pestaña nueva)
    - Zarcillos\Earcuff -> categoria: "Zarcillos", subgrupo: "Earcuff" (sin pestaña nueva)
    - Reutiliza imágenes ya existentes en assets/images/catalogo/ si coinciden
    - Tolera carpetas vacías sin fallar ni bloquear el despliegue
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/importar-catalogo.ps1
  powershell -ExecutionPolicy Bypass -File scripts/importar-catalogo.ps1 -Apply
#>
param(
  [string]$InputDir = "C:\Users\LINDA\Documents\Antigravity\Áurea_Fotos_Entrada",
  [string]$ImagesDir = "assets\images\catalogo",
  [string]$OutputCsv = "data\catalogo.template.csv",
  [switch]$Apply
)

$ErrorActionPreference = "Stop"
$imageExtensions = @(".jpg", ".jpeg", ".png", ".webp")

function Normalize-Slug([string]$text) {
  $n = $text.Normalize([System.Text.NormalizationForm]::FormD)
  $sb = New-Object System.Text.StringBuilder
  foreach ($ch in $n.ToCharArray()) {
    if ([System.Globalization.CharUnicodeInfo]::GetUnicodeCategory($ch) -ne [System.Globalization.UnicodeCategory]::NonSpacingMark) {
      [void]$sb.Append($ch)
    }
  }
  $clean = $sb.ToString().ToLowerInvariant()
  $clean = [regex]::Replace($clean, '[^a-z0-9]+', '-').Trim('-')
  return $clean
}

function Normalize-CategoryName([string]$rawCat) {
  $s = Normalize-Slug $rawCat
  switch -Regex ($s) {
    '^reloj'      { return "Relojes" }
    '^termo'      { return "Termos" }
    '^vaso'       { return "Termos" }
    '^mo?e?neder' { return "Monederos" }
    '^anillo'     { return "Anillos" }
    '^brazalete'  { return "Brazaletes" }
    '^cadena'     { return "Cadenas" }
    '^lente'      { return "Lentes" }
    '^pulsera'    { return "Pulseras" }
    '^zarcillo'   { return "Zarcillos" }
    default       { return $rawCat.Trim() }
  }
}

function Parse-Subfolder([string]$catName, [string]$folderName) {
  $trimmed = $folderName.Trim()
  # Si el nombre contiene un precio numérico al final o es solo un número (ej: 3.5, Anillos3.5, Moenederos25, Cadenas8.5)
  $priceMatch = [regex]::Match($trimmed, '(\d+(?:[.,]\d+)?)\s*$')
  if ($priceMatch.Success -and ($trimmed -match '^\d+(?:[.,]\d+)?$' -or $trimmed -match '^(?i)(anillos?|brazaletes?|cadenas?|lentes?|mo?e?nederos?|pulseras?|reloj(?:es)?|termos?|vasos?|zarcillos?)\s*\d+(?:[.,]\d+)?$')) {
    return [PSCustomObject]@{
      precio   = $priceMatch.Groups[1].Value.Replace('.', ',')
      subgrupo = ""
    }
  }
  # Si es un subgrupo con nombre (ej: Rosarios, Earcuff)
  return [PSCustomObject]@{
    precio   = ""
    subgrupo = $trimmed
  }
}

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  IMPORTADOR DE CATÁLOGO - ÁUREA ACCESORIOS" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Entrada  : $InputDir"
Write-Host "Destino  : $ImagesDir"
Write-Host "Modo     : $(if ($Apply) { 'APLICAR (copia fotos y escribe CSV)' } else { 'SIMULACIÓN (solo reporte)' })"
Write-Host ""

if (-not (Test-Path $InputDir)) {
  Write-Host "[INFO] La carpeta de entrada no existe o aún no ha sido creada: $InputDir" -ForegroundColor Yellow
  Write-Host "Resultado: 0 piezas importadas (sin error)." -ForegroundColor Green
  exit 0
}

if (-not (Test-Path $ImagesDir) -and $Apply) {
  New-Item -ItemType Directory -Path $ImagesDir -Force | Out-Null
}

$existingCatalogFiles = @{}
if (Test-Path $ImagesDir) {
  Get-ChildItem -File -Path $ImagesDir | ForEach-Object {
    $existingCatalogFiles[$_.Name.ToLowerInvariant()] = $_.FullName
  }
}

$rows = @()
$copied = 0
$reused = 0
$emptyFolders = @()

$catDirs = Get-ChildItem -Directory -Path $InputDir | Sort-Object Name
foreach ($catDir in $catDirs) {
  if ($catDir.Name -match '(?i)^(vintage|juegos?)$') {
    Write-Host "[OMITIDA] Categoría eliminada detectada en entrada: $($catDir.Name)" -ForegroundColor Yellow
    continue
  }
  $categoria = Normalize-CategoryName $catDir.Name
  $subDirs = Get-ChildItem -Directory -Path $catDir.FullName | Where-Object { $_.Name -notmatch '(?i)^(vintage|juegos?)$' } | Sort-Object Name

  # Caso 1: archivos directamente en la carpeta de la categoría (sin subcarpeta)
  $directFiles = Get-ChildItem -File -Path $catDir.FullName | Where-Object { $imageExtensions -contains $_.Extension.ToLowerInvariant() } | Sort-Object { [regex]::Replace($_.Name, '\d+', { $args[0].Value.PadLeft(10, '0') }) }
  if ($subDirs.Count -eq 0 -and $directFiles.Count -eq 0) {
    $emptyFolders += $catDir.Name
  }

  $groups = @()
  if ($directFiles.Count -gt 0) {
    $groups += [PSCustomObject]@{ label = $catDir.Name; precio = ""; subgrupo = ""; files = $directFiles }
  }
  foreach ($sd in $subDirs) {
    $files = Get-ChildItem -File -Path $sd.FullName | Where-Object { $imageExtensions -contains $_.Extension.ToLowerInvariant() } | Sort-Object { [regex]::Replace($_.Name, '\d+', { $args[0].Value.PadLeft(10, '0') }) }
    if ($files.Count -eq 0) {
      $emptyFolders += "$($catDir.Name)\$($sd.Name)"
      continue
    }
    $parsed = Parse-Subfolder $categoria $sd.Name
    $groups += [PSCustomObject]@{ label = "$($catDir.Name)\$($sd.Name)"; precio = $parsed.precio; subgrupo = $parsed.subgrupo; files = $files }
  }

  foreach ($g in $groups) {
    $catSlug = Normalize-Slug $categoria
    $subSlug = if ($g.subgrupo) { "-$(Normalize-Slug $g.subgrupo)" } else { "" }
    $priceSlug = if ($g.precio) { "-$($g.precio.Replace(',', '-'))" } else { $(if ($g.subgrupo) { "" } else { "-cot" }) }
    $idx = 0
    foreach ($file in $g.files) {
      $idx++
      $ext = $file.Extension.ToLowerInvariant()
      $id = "${catSlug}${subSlug}${priceSlug}-${idx}"
      $targetName = "${id}${ext}"
      $targetPath = Join-Path $ImagesDir $targetName

      # Reutilizar si ya existe en assets/images/catalogo/ (por mismo nombre origen o mismo código destino)
      $origKey = $file.Name.ToLowerInvariant()
      if ($existingCatalogFiles.ContainsKey($origKey)) {
        $targetName = [System.IO.Path]::GetFileName($existingCatalogFiles[$origKey])
        $id = [System.IO.Path]::GetFileNameWithoutExtension($targetName)
        $reused++
      } elseif ($existingCatalogFiles.ContainsKey($targetName.ToLowerInvariant())) {
        $reused++
      } elseif ($Apply) {
        Copy-Item -Path $file.FullName -Destination $targetPath -Force
        $copied++
      }

      $rows += [PSCustomObject]@{
        categoria   = $categoria
        precio      = $g.precio
        subgrupo    = $g.subgrupo
        referencia  = "Ref. $idx"
        archivo     = $targetName
        nombre      = ""
        coleccion   = ""
        codigo_lote = ""
      }
    }
  }
}

Write-Host "Carpetas vacías detectadas : $($emptyFolders.Count)"
if ($emptyFolders.Count -gt 0) {
  $emptyFolders | ForEach-Object { Write-Host "  - $_" -ForegroundColor DarkGray }
}
Write-Host ""
Write-Host "Piezas encontradas         : $($rows.Count)"
Write-Host "Reutilizadas de catalogo/  : $reused"
Write-Host "Copiadas nuevas            : $copied"

if ($rows.Count -eq 0) {
  Write-Host ""
  Write-Host "Resultado: las carpetas de entrada están vacías (0 piezas). No se modificaron archivos." -ForegroundColor Green
  exit 0
}

if ($Apply) {
  $rows | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8
  Write-Host "CSV actualizado: $OutputCsv" -ForegroundColor Green
} else {
  Write-Host ""
  Write-Host "Ejecuta con -Apply para copiar imágenes y escribir $OutputCsv" -ForegroundColor Cyan
}
