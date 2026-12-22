/**
 * ==============================================================================
 * ✨ ÁUREA ACCESORIOS - BASE DE DATOS DEL INVENTARIO (products.js)
 * ==============================================================================
 * 
 * 📌 CATÁLOGO REINICIADO DESDE CERO (0 PIEZAS ACTIVAS — SIN LEGADO):
 * 
 * El inventario anterior del Excel/plantilla fue descartado por completo.
 * Los nuevos productos se importan desde:
 *   C:\Users\LINDA\Documents\Antigravity\Áurea_Fotos_Entrada\<Categoria>\<Precio_o_Subgrupo>
 * 
 * Convención de subgrupos integrados (sin crear pestañas nuevas en el menú):
 *   - Cadenas/Rosarios  -> categoria: "Cadenas",   subgrupo: "Rosarios"
 *   - Zarcillos/Earcuff -> categoria: "Zarcillos", subgrupo: "Earcuff"
 *   - Reloj/Reloj10     -> categoria: "Relojes",   precio: "10"
 *   - Moenederos25      -> categoria: "Monederos", precio: "25"
 * 
 * Esquema estándar compatible con CSV y JSON (ver data/catalogo.schema.json y
 * data/catalogo.template.csv):
 *   - categoria  : Categoría principal activa
 *   - precio     : Precio en USD (ej: "3,5", "5", "8,5", "25" o "" si es a consultar)
 *   - subgrupo   : Opcional (ej: "Rosarios" dentro de Cadenas, "Earcuff" en Zarcillos)
 *   - referencia : Numeración limpia por grupo ("Ref. 1", "Ref. 2"...). Sin códigos PROD...
 *   - archivo    : Nombre exacto del archivo dentro de assets/images/catalogo/
 *   - id         : Código interno generado desde cero (no visible al cliente)
 *   - nombre     : Nombre comercial opcional (si queda "", se muestra `categoria`)
 *   - coleccion  : Opcional ("amor-y-amistad", "diciembre", "dia-de-las-madres" o "")
 *   - codigo_lote: Control interno opcional de lote/precio (nunca visible como título
 *                  al cliente; se incluye solo en el resumen de pedido de WhatsApp si existe)
 * 
 * 🔄 IMPORTAR Y AUDITAR ANTES DE HACER COMMIT:
 *   powershell -ExecutionPolicy Bypass -File scripts/importar-catalogo.ps1
 *   powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1
 * 
 * 💡 CARGA EXTERNA OPCIONAL:
 * Para cargar ~300 piezas desde un archivo CSV o JSON externo en lugar del arreglo
 * inline, define `CATALOGO_CONFIG.externalSourceUrl = "./data/catalogo.csv"` (o `.json`).
 * Si queda en `""`, se usa el arreglo `productos` directamente (funciona incluso sin servidor).
 * ==============================================================================
 */

const CATALOGO_CONFIG = {
  imagesDir: "./assets/images/catalogo/",
  inputDir: "C:\\Users\\LINDA\\Documents\\Antigravity\\Áurea_Fotos_Entrada",
  externalSourceUrl: "" // Ej: "./data/catalogo.json" o "./data/catalogo.csv"
};

// Catálogo inicial vacío (0 piezas activas — listo para la nueva carga de mercancía)
let productos = [];

// Metadatos decorativos y de presentación para cada categoría detectada en el inventario
const CATEGORIAS_METADATA = {
  "Zarcillos": {
    descripcion: "Destellos sutiles y elegantes para tu rostro",
    imagenFallback: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop"
  },
  "Anillos": {
    descripcion: "Sellos de elegancia, pureza y armonía",
    imagenFallback: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
  },
  "Pulseras": {
    descripcion: "Detalles que armonizan tu energía diaria",
    imagenFallback: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop"
  },
  "Brazaletes": {
    descripcion: "Presencia distinguida y resplandor en cada muñeca",
    imagenFallback: "https://images.unsplash.com/photo-1611591475152-473523dd66c8?q=80&w=800&auto=format&fit=crop"
  },
  "Lentes": {
    descripcion: "Mirada audaz con protección y acabados refinados",
    imagenFallback: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop"
  },
  "Juegos": {
    descripcion: "Sets coordinados para celebraciones memorables",
    imagenFallback: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
  },
  "Cadenas": {
    descripcion: "Eslabones de brillo infinito y sofisticación",
    imagenFallback: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
  },
  "Relojes": {
    descripcion: "Precisión y porte que marcan tus mejores momentos",
    imagenFallback: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop"
  },
  "Vintage": {
    descripcion: "Piezas con alma clásica que trascienden el tiempo",
    imagenFallback: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop"
  },
  "Monederos": {
    descripcion: "Practicidad y lujo para llevar contigo",
    imagenFallback: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop"
  }
};

// Colecciones predeterminadas de la marca (3 ediciones exclusivas ordenadas alfabéticamente)
const COLECCIONES_DATA = [
  {
    tag: "amor-y-amistad",
    nombre: "Amor y Amistad",
    subtitulo: "Vínculos áureos e inquebrantables",
    imagen: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    descripcion: "Accesorios ideales para compartir complicidad, cariño y momentos compartidos."
  },
  {
    tag: "diciembre",
    nombre: "Colección Diciembre",
    subtitulo: "Brillo de prosperidad y año nuevo",
    imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    descripcion: "Destellos radiantes y elegantes para recibir la abundancia de un nuevo ciclo."
  },
  {
    tag: "dia-de-las-madres",
    nombre: "Día de las Madres",
    subtitulo: "Amor eterno y gratitud celestial",
    imagen: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
    descripcion: "Detalles escogidos para homenajear a la mujer más valiosa de nuestras vidas."
  }
];

// Helper: Extraer lista única de categorías en orden alfabético (A-Z).
// Cuando el catálogo está en modo inicial (0 piezas), conserva la estructura desde CATEGORIAS_METADATA.
function obtenerCategoriasUnicas() {
  const cats = [];
  if (productos.length > 0) {
    productos.forEach(p => {
      if (p.categoria && !cats.includes(p.categoria)) {
        cats.push(p.categoria);
      }
    });
  } else if (typeof CATEGORIAS_METADATA !== 'undefined') {
    Object.keys(CATEGORIAS_METADATA).forEach(cat => {
      if (!cats.includes(cat)) {
        cats.push(cat);
      }
    });
  }
  return cats.sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
}

// Helper: Convertir precio de string a número (ej: "3,5" -> 3.5, "" -> 0)
function parsePrecio(precioStr) {
  if (precioStr === null || precioStr === undefined || precioStr === '') return 0;
  if (typeof precioStr === 'number') return precioStr;
  const limpio = String(precioStr).replace(',', '.').trim();
  const num = parseFloat(limpio);
  return isNaN(num) ? 0 : num;
}

// Helper: Formato de precio visual para catálogo y carrito
function formatearPrecio(precioStr) {
  const num = parsePrecio(precioStr);
  if (num === 0) {
    return 'Consultar';
  }
  return `$${num.toFixed(2)}`;
}

// Helper: Normalizar un registro CSV/JSON al formato interno del catálogo
function normalizarProducto(raw, fallbackRefNum = 1) {
  const categoria = String(raw.categoria || '').trim();
  const precio = raw.precio === null || raw.precio === undefined ? '' : String(raw.precio).trim();
  const subgrupo = String(raw.subgrupo || '').trim();
  const archivoRaw = String(raw.archivo || '').trim();
  const imagenRaw = String(raw.imagen || '').trim();
  const archivo = archivoRaw || (imagenRaw ? imagenRaw.split('/').pop() : '');
  const idFromFile = archivo ? archivo.replace(/\.[^.]+$/, '') : '';
  const slugCat = categoria.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const slugSub = subgrupo ? `-${subgrupo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}` : '';
  const priceNum = parsePrecio(precio);
  const slugPrice = priceNum > 0 ? `-${String(priceNum).replace('.', '-')}` : '-cot';
  const id = String(raw.id || idFromFile || `${slugCat}${slugSub}${slugPrice}-${fallbackRefNum}`).trim();
  const refRaw = String(raw.referencia || raw.variante || '').trim();
  const cleanRef = /^PROD/i.test(refRaw) ? '' : refRaw;
  const referencia = cleanRef || `Ref. ${fallbackRefNum}`;
  const nombreRaw = String(raw.nombre || '').trim();
  const nombre = (nombreRaw === '[NOMBRE AQUÍ]' || /^PROD/i.test(nombreRaw)) ? '' : nombreRaw;
  const imagen = imagenRaw || (archivo ? `${CATALOGO_CONFIG.imagesDir}${archivo}` : `${CATALOGO_CONFIG.imagesDir}${id}.jpg`);

  return {
    id,
    categoria,
    precio,
    subgrupo,
    referencia,
    archivo: archivo || `${id}.jpg`,
    nombre,
    coleccion: String(raw.coleccion || '').trim(),
    codigo_lote: String(raw.codigo_lote || '').trim(),
    imagen
  };
}

// Helper: Parser CSV ligero (soporta UTF-8 BOM, delimitador `,` o `;` y comillas)
function parseCatalogoCSV(csvText) {
  const cleanText = String(csvText || '').replace(/^\uFEFF/, '');
  const lines = cleanText.split(/\r?\n/).filter(l => l.trim() !== '');
  if (lines.length < 2) return [];

  const firstLine = lines[0];
  const delimiter = (firstLine.includes(';') && !firstLine.includes(',')) ? ';' : ',';

  const splitLine = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };

  const headers = splitLine(lines[0]).map(h => h.toLowerCase());
  const registros = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitLine(lines[i]);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] !== undefined ? cols[idx] : '';
    });
    if (obj.categoria || obj.archivo) {
      registros.push(normalizarProducto(obj, i));
    }
  }
  return registros;
}

// Helper: Carga opcional desde archivo externo JSON o CSV
async function cargarCatalogoExterno(url = CATALOGO_CONFIG.externalSourceUrl) {
  if (!url || !url.trim()) return productos;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error al cargar catálogo externo (${url}): ${response.status}`);
  }
  let cargados = [];
  if (url.toLowerCase().endsWith('.csv')) {
    const text = await response.text();
    cargados = parseCatalogoCSV(text);
  } else {
    const data = await response.json();
    cargados = Array.isArray(data) ? data.map((item, idx) => normalizarProducto(item, idx + 1)) : [];
  }
  if (cargados.length > 0) {
    productos = cargados;
  }
  return productos;
}

// Helper: Agrupar productos por categoría (A-Z) y subgrupos de (subgrupo, precio)
// Asigna numeración limpia (Ref. 1, Ref. 2, Ref. 3...) dentro de cada grupo.
function agruparCatalogoPorCategoriaYPrecio(lista) {
  const catMap = new Map();

  lista.forEach(p => {
    const cat = p.categoria || 'Otros';
    if (!catMap.has(cat)) {
      catMap.set(cat, new Map());
    }
    const groupMap = catMap.get(cat);
    const subgrupo = String(p.subgrupo || '').trim();
    const priceNum = parsePrecio(p.precio);
    const priceLabel = priceNum === 0 ? 'Consultar' : `$${priceNum.toFixed(2)}`;
    const groupKey = `${subgrupo.toLowerCase()}|${priceNum.toFixed(2)}`;
    const groupLabel = subgrupo
      ? (priceNum === 0 ? subgrupo : `${subgrupo} · ${priceLabel}`)
      : priceLabel;

    if (!groupMap.has(groupKey)) {
      groupMap.set(groupKey, {
        key: groupKey,
        subgrupo,
        precioNum: priceNum,
        precioLabel,
        groupLabel,
        items: []
      });
    }
    groupMap.get(groupKey).items.push(p);
  });

  const categoriasOrdenadas = Array.from(catMap.keys())
    .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));

  return categoriasOrdenadas.map(cat => {
    const gruposPrecio = Array.from(catMap.get(cat).values()).sort((a, b) => {
      // Grupos de precio directo primero, subgrupos con nombre (ej. Rosarios, Earcuff) después
      if (!a.subgrupo && b.subgrupo) return -1;
      if (a.subgrupo && !b.subgrupo) return 1;
      if (a.subgrupo && b.subgrupo) {
        const subDiff = a.subgrupo.localeCompare(b.subgrupo, 'es', { sensitivity: 'base' });
        if (subDiff !== 0) return subDiff;
      }
      if (a.precioNum === 0 && b.precioNum !== 0) return 1;
      if (b.precioNum === 0 && a.precioNum !== 0) return -1;
      return a.precioNum - b.precioNum;
    });

    let total = 0;
    gruposPrecio.forEach(grupo => {
      grupo.items.sort((a, b) => {
        const refA = String(a.referencia || a.variante || '');
        const refB = String(b.referencia || b.variante || '');
        const cmp = refA.localeCompare(refB, 'es', { numeric: true, sensitivity: 'base' });
        if (cmp !== 0) return cmp;
        return String(a.id || '').localeCompare(String(b.id || ''), 'es', { numeric: true, sensitivity: 'base' });
      });
      grupo.items = grupo.items.map((item, idx) => {
        const rawRef = String(item.referencia || '').trim();
        const cleanRef = (rawRef && !/^PROD/i.test(rawRef)) ? rawRef : `Ref. ${idx + 1}`;
        return { product: item, displayRef: cleanRef };
      });
      total += grupo.items.length;
    });

    return { categoria: cat, total, gruposPrecio };
  });
}
