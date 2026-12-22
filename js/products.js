/**
 * ==============================================================================
 * ✨ ÁUREA ACCESORIOS - BASE DE DATOS DEL INVENTARIO (products.js)
 * ==============================================================================
 * 
 * 📌 GUÍA PARA ESCALAR A ~300 PIEZAS (10 CATEGORÍAS × MÚLTIPLES PRECIOS):
 * 
 * Esquema estándar compatible con CSV y JSON (ver data/catalogo.schema.json y
 * data/catalogo.template.csv):
 *   - categoria  : Una de las 10 categorías activas (Anillos, Brazaletes, Cadenas,
 *                  Juegos, Lentes, Monederos, Pulseras, Relojes, Vintage, Zarcillos)
 *   - precio     : Precio en USD (ej: "5", "8,5", "12" o "" si es a consultar)
 *   - referencia : Numeración limpia dentro del grupo categoria + precio
 *                  ("Ref. 1", "Ref. 2", "Ref. 3"...). No usar códigos PROD...
 *   - archivo    : Nombre exacto del archivo dentro de assets/images/catalogo/
 *                  (ej: "zarcillos-6-1.jpg", "zarcillos-6-2.jpg")
 *   - id         : Código interno opcional (si se omite, se deriva de `archivo`)
 *   - nombre     : Nombre comercial opcional (si queda "", se muestra `categoria`)
 *   - coleccion  : Opcional ("amor-y-amistad", "diciembre", "dia-de-las-madres" o "")
 *   - codigo_lote: Control interno opcional de lote/precio (nunca visible como título
 *                  al cliente; se incluye solo en el resumen de pedido de WhatsApp si existe)
 * 
 * 🔄 AUDITORÍA ANTES DE HACER COMMIT:
 *   powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1
 *   powershell -ExecutionPolicy Bypass -File scripts/auditar-catalogo.ps1 -SourcePath data/catalogo.template.csv
 * 
 * 💡 CARGA EXTERNA OPCIONAL:
 * Para cargar ~300 piezas desde un archivo CSV o JSON externo en lugar del arreglo
 * inline, define `CATALOGO_CONFIG.externalSourceUrl = "./data/catalogo.csv"` (o `.json`).
 * Si queda en `""`, se usa el arreglo `productos` directamente (funciona incluso sin servidor).
 * 
 * 💡 RESPALDO INTELIGENTE (FALLBACK):
 * Si una pieza aún no tiene su foto física en `assets/images/catalogo/`, se muestra
 * automáticamente la imagen de respaldo de su categoría.
 * ==============================================================================
 */

const CATALOGO_CONFIG = {
  imagesDir: "./assets/images/catalogo/",
  externalSourceUrl: "" // Ej: "./data/catalogo.json" o "./data/catalogo.csv"
};

let productos = [
  // --- ANILLOS ---
  { id: "anillos-5-1", categoria: "Anillos", precio: "5", referencia: "Ref. 1", archivo: "anillos-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/anillos-5-1.jpg" },
  { id: "anillos-6-1", categoria: "Anillos", precio: "6", referencia: "Ref. 1", archivo: "anillos-6-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/anillos-6-1.jpg" },

  // --- BRAZALETES ---
  { id: "brazaletes-8-5-1", categoria: "Brazaletes", precio: "8,5", referencia: "Ref. 1", archivo: "brazaletes-8-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/brazaletes-8-5-1.jpg" },
  { id: "brazaletes-12-1", categoria: "Brazaletes", precio: "12", referencia: "Ref. 1", archivo: "brazaletes-12-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/brazaletes-12-1.jpg" },

  // --- CADENAS ---
  { id: "cadenas-7-1", categoria: "Cadenas", precio: "7", referencia: "Ref. 1", archivo: "cadenas-7-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/cadenas-7-1.jpg" },
  { id: "cadenas-8-5-1", categoria: "Cadenas", precio: "8,5", referencia: "Ref. 1", archivo: "cadenas-8-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/cadenas-8-5-1.jpg" },

  // --- JUEGOS ---
  { id: "juegos-12-1", categoria: "Juegos", precio: "12", referencia: "Ref. 1", archivo: "juegos-12-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/juegos-12-1.jpg" },

  // --- LENTES ---
  { id: "lentes-8-5-1", categoria: "Lentes", precio: "8,5", referencia: "Ref. 1", archivo: "lentes-8-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/lentes-8-5-1.jpg" },
  { id: "lentes-18-5-1", categoria: "Lentes", precio: "18,5", referencia: "Ref. 1", archivo: "lentes-18-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/lentes-18-5-1.jpg" },

  // --- MONEDEROS ---
  { id: "monederos-cot-1", categoria: "Monederos", precio: "", referencia: "Ref. 1", archivo: "monederos-cot-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/monederos-cot-1.jpg" },

  // --- PULSERAS ---
  { id: "pulseras-4-5-1", categoria: "Pulseras", precio: "4,5", referencia: "Ref. 1", archivo: "pulseras-4-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/pulseras-4-5-1.jpg" },
  { id: "pulseras-7-1", categoria: "Pulseras", precio: "7", referencia: "Ref. 1", archivo: "pulseras-7-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/pulseras-7-1.jpg" },
  { id: "pulseras-8-5-1", categoria: "Pulseras", precio: "8,5", referencia: "Ref. 1", archivo: "pulseras-8-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/pulseras-8-5-1.jpg" },

  // --- RELOJES ---
  { id: "relojes-10-1", categoria: "Relojes", precio: "10", referencia: "Ref. 1", archivo: "relojes-10-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/relojes-10-1.jpg" },

  // --- VINTAGE ---
  { id: "vintage-15-1", categoria: "Vintage", precio: "15", referencia: "Ref. 1", archivo: "vintage-15-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/vintage-15-1.jpg" },

  // --- ZARCILLOS ---
  { id: "zarcillos-3-5-1", categoria: "Zarcillos", precio: "3,5", referencia: "Ref. 1", archivo: "zarcillos-3-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/zarcillos-3-5-1.jpg" },
  { id: "zarcillos-6-1", categoria: "Zarcillos", precio: "6", referencia: "Ref. 1", archivo: "zarcillos-6-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/zarcillos-6-1.jpg" },
  { id: "zarcillos-6-2", categoria: "Zarcillos", precio: "6", referencia: "Ref. 2", archivo: "zarcillos-6-2.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/zarcillos-6-2.jpg" },
  { id: "zarcillos-7-1", categoria: "Zarcillos", precio: "7", referencia: "Ref. 1", archivo: "zarcillos-7-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/zarcillos-7-1.jpg" },
  { id: "zarcillos-8-5-1", categoria: "Zarcillos", precio: "8,5", referencia: "Ref. 1", archivo: "zarcillos-8-5-1.jpg", nombre: "", coleccion: "", imagen: "./assets/images/catalogo/zarcillos-8-5-1.jpg" }
];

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

// Helper: Extraer lista única de categorías desde el inventario real en estricto orden alfabético (A-Z)
function obtenerCategoriasUnicas() {
  const cats = [];
  productos.forEach(p => {
    if (p.categoria && !cats.includes(p.categoria)) {
      cats.push(p.categoria);
    }
  });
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
  const archivoRaw = String(raw.archivo || '').trim();
  const imagenRaw = String(raw.imagen || '').trim();
  const archivo = archivoRaw || (imagenRaw ? imagenRaw.split('/').pop() : '');
  const idFromFile = archivo ? archivo.replace(/\.[^.]+$/, '') : '';
  const id = String(raw.id || idFromFile || `${categoria.toLowerCase()}-${fallbackRefNum}`).trim();
  const refRaw = String(raw.referencia || raw.variante || '').trim();
  const referencia = refRaw || `Ref. ${fallbackRefNum}`;
  const imagen = imagenRaw || (archivo ? `${CATALOGO_CONFIG.imagesDir}${archivo}` : `${CATALOGO_CONFIG.imagesDir}${id}.jpg`);

  return {
    id,
    categoria,
    precio,
    referencia,
    archivo: archivo || `${id}.jpg`,
    nombre: String(raw.nombre || '').trim(),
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

// Helper: Agrupar productos por categoría (A-Z) y subgrupos de precio ascendente
// Asigna numeración limpia (Ref. 1, Ref. 2, Ref. 3...) dentro de cada (categoria, precio).
function agruparCatalogoPorCategoriaYPrecio(lista) {
  const catMap = new Map();

  lista.forEach(p => {
    const cat = p.categoria || 'Otros';
    if (!catMap.has(cat)) {
      catMap.set(cat, new Map());
    }
    const priceMap = catMap.get(cat);
    const priceNum = parsePrecio(p.precio);
    const priceKey = priceNum.toFixed(2);
    if (!priceMap.has(priceKey)) {
      priceMap.set(priceKey, {
        key: priceKey,
        precioNum: priceNum,
        precioLabel: priceNum === 0 ? 'Consultar' : `$${priceNum.toFixed(2)}`,
        items: []
      });
    }
    priceMap.get(priceKey).items.push(p);
  });

  const categoriasOrdenadas = Array.from(catMap.keys())
    .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));

  return categoriasOrdenadas.map(cat => {
    const gruposPrecio = Array.from(catMap.get(cat).values()).sort((a, b) => {
      if (a.precioNum === 0) return 1;
      if (b.precioNum === 0) return -1;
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
      grupo.items = grupo.items.map((item, idx) => ({
        product: item,
        displayRef: (item.referencia && item.referencia.trim() !== '')
          ? item.referencia.trim()
          : `Ref. ${idx + 1}`
      }));
      total += grupo.items.length;
    });

    return { categoria: cat, total, gruposPrecio };
  });
}
