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

// Catálogo activo importado desde Áurea_Fotos_Entrada (166 piezas: 9 categorías completas)
let productos = [
  // --- ANILLOS ($3.5) ---
  { id: "anillos-3-5-1", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 1", archivo: "anillos-3-5-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-1.jpg" },
  { id: "anillos-3-5-2", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 2", archivo: "anillos-3-5-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-2.jpg" },
  { id: "anillos-3-5-3", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 3", archivo: "anillos-3-5-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-3.jpg" },
  { id: "anillos-3-5-4", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 4", archivo: "anillos-3-5-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-4.jpg" },
  { id: "anillos-3-5-5", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 5", archivo: "anillos-3-5-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-5.jpg" },
  { id: "anillos-3-5-6", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 6", archivo: "anillos-3-5-6.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-6.jpg" },
  { id: "anillos-3-5-7", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 7", archivo: "anillos-3-5-7.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-7.jpg" },
  { id: "anillos-3-5-8", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 8", archivo: "anillos-3-5-8.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-8.jpg" },
  { id: "anillos-3-5-9", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 9", archivo: "anillos-3-5-9.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-9.jpg" },
  { id: "anillos-3-5-10", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 10", archivo: "anillos-3-5-10.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-10.jpg" },
  { id: "anillos-3-5-11", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 11", archivo: "anillos-3-5-11.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-11.jpg" },
  { id: "anillos-3-5-12", categoria: "Anillos", precio: "3,5", subgrupo: "", referencia: "Ref. 12", archivo: "anillos-3-5-12.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-3-5-12.jpg" },

  // --- ANILLOS ($5) ---
  { id: "anillos-5-1", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 1", archivo: "anillos-5-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-1.jpg" },
  { id: "anillos-5-2", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 2", archivo: "anillos-5-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-2.jpg" },
  { id: "anillos-5-3", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 3", archivo: "anillos-5-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-3.jpg" },
  { id: "anillos-5-4", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 4", archivo: "anillos-5-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-4.jpg" },
  { id: "anillos-5-5", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 5", archivo: "anillos-5-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-5.jpg" },
  { id: "anillos-5-6", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 6", archivo: "anillos-5-6.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-6.jpg" },
  { id: "anillos-5-7", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 7", archivo: "anillos-5-7.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-7.jpg" },
  { id: "anillos-5-8", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 8", archivo: "anillos-5-8.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-8.jpg" },
  { id: "anillos-5-9", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 9", archivo: "anillos-5-9.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-9.jpg" },
  { id: "anillos-5-10", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 10", archivo: "anillos-5-10.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-10.jpg" },
  { id: "anillos-5-11", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 11", archivo: "anillos-5-11.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-11.jpg" },
  { id: "anillos-5-12", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 12", archivo: "anillos-5-12.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-12.jpg" },
  { id: "anillos-5-13", categoria: "Anillos", precio: "5", subgrupo: "", referencia: "Ref. 13", archivo: "anillos-5-13.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/anillos-5-13.jpg" },

  // --- BRAZALETES ($10) ---
  { id: "brazaletes-cot-1", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 1", archivo: "brazaletes-cot-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-1.jpeg" },
  { id: "brazaletes-cot-2", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 2", archivo: "brazaletes-cot-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-2.jpeg" },
  { id: "brazaletes-cot-3", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 3", archivo: "brazaletes-cot-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-3.jpeg" },
  { id: "brazaletes-cot-4", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 4", archivo: "brazaletes-cot-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-4.jpeg" },
  { id: "brazaletes-cot-5", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 5", archivo: "brazaletes-cot-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-5.jpeg" },
  { id: "brazaletes-cot-6", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 6", archivo: "brazaletes-cot-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-6.jpeg" },
  { id: "brazaletes-cot-7", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 7", archivo: "brazaletes-cot-7.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-7.jpg" },
  { id: "brazaletes-cot-8", categoria: "Brazaletes", precio: "10", subgrupo: "", referencia: "Ref. 8", archivo: "brazaletes-cot-8.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/brazaletes-cot-8.jpg" },

  // --- CADENAS ($7) ---
  { id: "cadenas-7-1", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 1", archivo: "cadenas-7-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-1.jpg" },
  { id: "cadenas-7-2", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 2", archivo: "cadenas-7-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-2.jpg" },
  { id: "cadenas-7-3", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 3", archivo: "cadenas-7-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-3.jpg" },
  { id: "cadenas-7-4", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 4", archivo: "cadenas-7-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-4.jpg" },
  { id: "cadenas-7-5", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 5", archivo: "cadenas-7-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-5.jpg" },
  { id: "cadenas-7-6", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 6", archivo: "cadenas-7-6.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-6.jpg" },
  { id: "cadenas-7-7", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 7", archivo: "cadenas-7-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-7.jpeg" },
  { id: "cadenas-7-8", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 8", archivo: "cadenas-7-8.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-8.jpeg" },
  { id: "cadenas-7-9", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 9", archivo: "cadenas-7-9.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-9.jpeg" },
  { id: "cadenas-7-10", categoria: "Cadenas", precio: "7", subgrupo: "", referencia: "Ref. 10", archivo: "cadenas-7-10.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-7-10.jpeg" },

  // --- CADENAS ($8) ---
  { id: "cadenas-8-1", categoria: "Cadenas", precio: "8", subgrupo: "", referencia: "Ref. 1", archivo: "cadenas-8-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-1.jpg" },

  // --- CADENAS ($8.5) ---
  { id: "cadenas-8-5-1", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 1", archivo: "cadenas-8-5-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-1.jpg" },
  { id: "cadenas-8-5-2", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 2", archivo: "cadenas-8-5-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-2.jpg" },
  { id: "cadenas-8-5-3", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 3", archivo: "cadenas-8-5-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-3.jpg" },
  { id: "cadenas-8-5-4", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 4", archivo: "cadenas-8-5-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-4.jpg" },
  { id: "cadenas-8-5-5", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 5", archivo: "cadenas-8-5-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-5.jpg" },
  { id: "cadenas-8-5-6", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 6", archivo: "cadenas-8-5-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-6.jpeg" },
  { id: "cadenas-8-5-7", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 7", archivo: "cadenas-8-5-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-7.jpeg" },
  { id: "cadenas-8-5-8", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 8", archivo: "cadenas-8-5-8.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-8.jpeg" },
  { id: "cadenas-8-5-9", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 9", archivo: "cadenas-8-5-9.webp", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-9.webp" },
  { id: "cadenas-8-5-10", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 10", archivo: "cadenas-8-5-10.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-10.jpeg" },
  { id: "cadenas-8-5-11", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 11", archivo: "cadenas-8-5-11.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-11.jpeg" },
  { id: "cadenas-8-5-12", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 12", archivo: "cadenas-8-5-12.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-12.jpeg" },
  { id: "cadenas-8-5-13", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 13", archivo: "cadenas-8-5-13.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-13.jpeg" },
  { id: "cadenas-8-5-14", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 14", archivo: "cadenas-8-5-14.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-14.jpeg" },
  { id: "cadenas-8-5-15", categoria: "Cadenas", precio: "8,5", subgrupo: "", referencia: "Ref. 15", archivo: "cadenas-8-5-15.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-8-5-15.jpeg" },

  // --- CADENAS - ROSARIOS ($15) ---
  { id: "cadenas-rosarios-1", categoria: "Cadenas", precio: "15", subgrupo: "Rosarios", referencia: "Ref. 1", archivo: "cadenas-rosarios-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-rosarios-1.jpeg" },
  { id: "cadenas-rosarios-2", categoria: "Cadenas", precio: "15", subgrupo: "Rosarios", referencia: "Ref. 2", archivo: "cadenas-rosarios-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/cadenas-rosarios-2.jpeg" },

  // --- LENTES ($10) ---
  { id: "lentes-10-1", categoria: "Lentes", precio: "10", subgrupo: "", referencia: "Ref. 1", archivo: "lentes-10-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-10-1.jpeg" },
  { id: "lentes-10-2", categoria: "Lentes", precio: "10", subgrupo: "", referencia: "Ref. 2", archivo: "lentes-10-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-10-2.jpeg" },
  { id: "lentes-10-3", categoria: "Lentes", precio: "10", subgrupo: "", referencia: "Ref. 3", archivo: "lentes-10-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-10-3.jpeg" },
  { id: "lentes-10-4", categoria: "Lentes", precio: "10", subgrupo: "", referencia: "Ref. 4", archivo: "lentes-10-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-10-4.jpeg" },

  // --- LENTES ($18.5) ---
  { id: "lentes-18-5-1", categoria: "Lentes", precio: "18,5", subgrupo: "", referencia: "Ref. 1", archivo: "lentes-18-5-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-18-5-1.jpeg" },
  { id: "lentes-18-5-2", categoria: "Lentes", precio: "18,5", subgrupo: "", referencia: "Ref. 2", archivo: "lentes-18-5-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/lentes-18-5-2.jpeg" },

  // --- MONEDEROS ($25) ---
  { id: "monederos-25-1", categoria: "Monederos", precio: "25", subgrupo: "", referencia: "Ref. 1", archivo: "monederos-25-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-25-1.jpeg" },
  { id: "monederos-25-2", categoria: "Monederos", precio: "25", subgrupo: "", referencia: "Ref. 2", archivo: "monederos-25-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-25-2.jpeg" },

  // --- MONEDEROS ($30) ---
  { id: "monederos-30-1", categoria: "Monederos", precio: "30", subgrupo: "", referencia: "Ref. 1", archivo: "monederos-30-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-30-1.jpeg" },
  { id: "monederos-30-2", categoria: "Monederos", precio: "30", subgrupo: "", referencia: "Ref. 2", archivo: "monederos-30-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-30-2.jpeg" },
  { id: "monederos-30-3", categoria: "Monederos", precio: "30", subgrupo: "", referencia: "Ref. 3", archivo: "monederos-30-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-30-3.jpeg" },
  { id: "monederos-30-4", categoria: "Monederos", precio: "30", subgrupo: "", referencia: "Ref. 4", archivo: "monederos-30-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-30-4.jpeg" },

  // --- MONEDEROS ($35) ---
  { id: "monederos-35-1", categoria: "Monederos", precio: "35", subgrupo: "", referencia: "Ref. 1", archivo: "monederos-35-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-35-1.jpeg" },
  { id: "monederos-35-2", categoria: "Monederos", precio: "35", subgrupo: "", referencia: "Ref. 2", archivo: "monederos-35-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-35-2.jpeg" },
  { id: "monederos-35-3", categoria: "Monederos", precio: "35", subgrupo: "", referencia: "Ref. 3", archivo: "monederos-35-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-35-3.jpeg" },
  { id: "monederos-35-4", categoria: "Monederos", precio: "35", subgrupo: "", referencia: "Ref. 4", archivo: "monederos-35-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/monederos-35-4.jpeg" },

  // --- PULSERAS ($5) ---
  { id: "pulseras-5-1", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 1", archivo: "pulseras-5-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-1.jpeg" },
  { id: "pulseras-5-2", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 2", archivo: "pulseras-5-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-2.jpeg" },
  { id: "pulseras-5-3", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 3", archivo: "pulseras-5-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-3.jpeg" },
  { id: "pulseras-5-4", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 4", archivo: "pulseras-5-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-4.jpeg" },
  { id: "pulseras-5-5", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 5", archivo: "pulseras-5-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-5.jpg" },
  { id: "pulseras-5-6", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 6", archivo: "pulseras-5-6.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-6.jpg" },
  { id: "pulseras-5-7", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 7", archivo: "pulseras-5-7.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-7.jpg" },
  { id: "pulseras-5-8", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 8", archivo: "pulseras-5-8.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-8.jpg" },
  { id: "pulseras-5-9", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 9", archivo: "pulseras-5-9.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-9.jpg" },
  { id: "pulseras-5-10", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 10", archivo: "pulseras-5-10.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-10.jpg" },
  { id: "pulseras-5-11", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 11", archivo: "pulseras-5-11.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-11.jpg" },
  { id: "pulseras-5-12", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 12", archivo: "pulseras-5-12.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-12.jpg" },
  { id: "pulseras-5-13", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 13", archivo: "pulseras-5-13.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-13.jpg" },
  { id: "pulseras-5-14", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 14", archivo: "pulseras-5-14.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-14.jpg" },
  { id: "pulseras-5-15", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 15", archivo: "pulseras-5-15.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-15.jpeg" },
  { id: "pulseras-5-16", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 16", archivo: "pulseras-5-16.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-16.jpeg" },
  { id: "pulseras-5-17", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 17", archivo: "pulseras-5-17.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-17.jpeg" },
  { id: "pulseras-5-18", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 18", archivo: "pulseras-5-18.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-18.jpeg" },
  { id: "pulseras-5-19", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 19", archivo: "pulseras-5-19.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-19.jpeg" },
  { id: "pulseras-5-20", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 20", archivo: "pulseras-5-20.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-20.jpeg" },
  { id: "pulseras-5-21", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 21", archivo: "pulseras-5-21.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-21.jpeg" },
  { id: "pulseras-5-22", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 22", archivo: "pulseras-5-22.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-22.jpeg" },
  { id: "pulseras-5-23", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 23", archivo: "pulseras-5-23.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-23.jpeg" },
  { id: "pulseras-5-24", categoria: "Pulseras", precio: "5", subgrupo: "", referencia: "Ref. 24", archivo: "pulseras-5-24.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-5-24.jpeg" },

  // --- PULSERAS ($7) ---
  { id: "pulseras-7-1", categoria: "Pulseras", precio: "7", subgrupo: "", referencia: "Ref. 1", archivo: "pulseras-7-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-7-1.jpeg" },
  { id: "pulseras-7-2", categoria: "Pulseras", precio: "7", subgrupo: "", referencia: "Ref. 2", archivo: "pulseras-7-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-7-2.jpeg" },
  { id: "pulseras-7-3", categoria: "Pulseras", precio: "7", subgrupo: "", referencia: "Ref. 3", archivo: "pulseras-7-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-7-3.jpeg" },
  { id: "pulseras-7-4", categoria: "Pulseras", precio: "7", subgrupo: "", referencia: "Ref. 4", archivo: "pulseras-7-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-7-4.jpeg" },
  { id: "pulseras-7-5", categoria: "Pulseras", precio: "7", subgrupo: "", referencia: "Ref. 5", archivo: "pulseras-7-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-7-5.jpeg" },

  // --- PULSERAS ($8) ---
  { id: "pulseras-8-1", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 1", archivo: "pulseras-8-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-1.jpeg" },
  { id: "pulseras-8-2", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 2", archivo: "pulseras-8-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-2.jpeg" },
  { id: "pulseras-8-3", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 3", archivo: "pulseras-8-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-3.jpeg" },
  { id: "pulseras-8-4", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 4", archivo: "pulseras-8-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-4.jpeg" },
  { id: "pulseras-8-5", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 5", archivo: "pulseras-8-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-5.jpeg" },
  { id: "pulseras-8-6", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 6", archivo: "pulseras-8-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-6.jpeg" },
  { id: "pulseras-8-7", categoria: "Pulseras", precio: "8", subgrupo: "", referencia: "Ref. 7", archivo: "pulseras-8-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/pulseras-8-7.jpeg" },

  // --- RELOJES ($10) ---
  { id: "relojes-10-1", categoria: "Relojes", precio: "10", subgrupo: "", referencia: "Ref. 1", archivo: "relojes-10-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-10-1.jpeg" },
  { id: "relojes-10-2", categoria: "Relojes", precio: "10", subgrupo: "", referencia: "Ref. 2", archivo: "relojes-10-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-10-2.jpeg" },
  { id: "relojes-10-3", categoria: "Relojes", precio: "10", subgrupo: "", referencia: "Ref. 3", archivo: "relojes-10-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-10-3.jpeg" },

  // --- RELOJES ($15) ---
  { id: "relojes-15-1", categoria: "Relojes", precio: "15", subgrupo: "", referencia: "Ref. 1", archivo: "relojes-15-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-15-1.jpeg" },
  { id: "relojes-15-2", categoria: "Relojes", precio: "15", subgrupo: "", referencia: "Ref. 2", archivo: "relojes-15-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-15-2.jpeg" },
  { id: "relojes-15-3", categoria: "Relojes", precio: "15", subgrupo: "", referencia: "Ref. 3", archivo: "relojes-15-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-15-3.jpeg" },
  { id: "relojes-15-4", categoria: "Relojes", precio: "15", subgrupo: "", referencia: "Ref. 4", archivo: "relojes-15-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-15-4.jpeg" },
  { id: "relojes-15-5", categoria: "Relojes", precio: "15", subgrupo: "", referencia: "Ref. 5", archivo: "relojes-15-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/relojes-15-5.jpeg" },

  // --- TERMOS ($8) ---
  { id: "termos-cot-1", categoria: "Termos", precio: "8", subgrupo: "", referencia: "Ref. 1", archivo: "termos-cot-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/termos-cot-1.jpg" },
  { id: "termos-cot-2", categoria: "Termos", precio: "8", subgrupo: "", referencia: "Ref. 2", archivo: "termos-cot-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/termos-cot-2.jpg" },
  { id: "termos-cot-3", categoria: "Termos", precio: "8", subgrupo: "", referencia: "Ref. 3", archivo: "termos-cot-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/termos-cot-3.jpg" },

  // --- ZARCILLOS - EARCUFF ($5) ---
  { id: "zarcillos-earcuff-1", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 1", archivo: "zarcillos-earcuff-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-1.jpeg" },
  { id: "zarcillos-earcuff-2", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 2", archivo: "zarcillos-earcuff-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-2.jpeg" },
  { id: "zarcillos-earcuff-3", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 3", archivo: "zarcillos-earcuff-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-3.jpeg" },
  { id: "zarcillos-earcuff-4", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 4", archivo: "zarcillos-earcuff-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-4.jpg" },
  { id: "zarcillos-earcuff-5", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 5", archivo: "zarcillos-earcuff-5.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-5.jpg" },
  { id: "zarcillos-earcuff-6", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 6", archivo: "zarcillos-earcuff-6.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-6.jpg" },
  { id: "zarcillos-earcuff-7", categoria: "Zarcillos", precio: "5", subgrupo: "Earcuff", referencia: "Ref. 7", archivo: "zarcillos-earcuff-7.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-earcuff-7.jpg" },

  // --- ZARCILLOS ($3.5) ---
  { id: "zarcillos-3-5-1", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 1", archivo: "zarcillos-3-5-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-1.jpg" },
  { id: "zarcillos-3-5-2", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 2", archivo: "zarcillos-3-5-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-2.jpg" },
  { id: "zarcillos-3-5-3", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 3", archivo: "zarcillos-3-5-3.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-3.jpg" },
  { id: "zarcillos-3-5-4", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 4", archivo: "zarcillos-3-5-4.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-4.jpg" },
  { id: "zarcillos-3-5-5", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 5", archivo: "zarcillos-3-5-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-5.jpeg" },
  { id: "zarcillos-3-5-6", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 6", archivo: "zarcillos-3-5-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-6.jpeg" },
  { id: "zarcillos-3-5-7", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 7", archivo: "zarcillos-3-5-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-7.jpeg" },
  { id: "zarcillos-3-5-8", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 8", archivo: "zarcillos-3-5-8.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-8.jpeg" },
  { id: "zarcillos-3-5-9", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 9", archivo: "zarcillos-3-5-9.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-9.jpeg" },
  { id: "zarcillos-3-5-10", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 10", archivo: "zarcillos-3-5-10.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-10.jpeg" },
  { id: "zarcillos-3-5-11", categoria: "Zarcillos", precio: "3,5", subgrupo: "", referencia: "Ref. 11", archivo: "zarcillos-3-5-11.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-3-5-11.jpeg" },

  // --- ZARCILLOS ($6) ---
  { id: "zarcillos-6-1", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 1", archivo: "zarcillos-6-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-1.jpg" },
  { id: "zarcillos-6-2", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 2", archivo: "zarcillos-6-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-2.jpeg" },
  { id: "zarcillos-6-3", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 3", archivo: "zarcillos-6-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-3.jpeg" },
  { id: "zarcillos-6-4", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 4", archivo: "zarcillos-6-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-4.jpeg" },
  { id: "zarcillos-6-5", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 5", archivo: "zarcillos-6-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-5.jpeg" },
  { id: "zarcillos-6-6", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 6", archivo: "zarcillos-6-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-6.jpeg" },
  { id: "zarcillos-6-7", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 7", archivo: "zarcillos-6-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-7.jpeg" },
  { id: "zarcillos-6-8", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 8", archivo: "zarcillos-6-8.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-8.jpeg" },
  { id: "zarcillos-6-9", categoria: "Zarcillos", precio: "6", subgrupo: "", referencia: "Ref. 9", archivo: "zarcillos-6-9.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-6-9.jpeg" },

  // --- ZARCILLOS ($7) ---
  { id: "zarcillos-7-1", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 1", archivo: "zarcillos-7-1.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-1.jpeg" },
  { id: "zarcillos-7-2", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 2", archivo: "zarcillos-7-2.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-2.jpeg" },
  { id: "zarcillos-7-3", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 3", archivo: "zarcillos-7-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-3.jpeg" },
  { id: "zarcillos-7-4", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 4", archivo: "zarcillos-7-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-4.jpeg" },
  { id: "zarcillos-7-5", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 5", archivo: "zarcillos-7-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-5.jpeg" },
  { id: "zarcillos-7-6", categoria: "Zarcillos", precio: "7", subgrupo: "", referencia: "Ref. 6", archivo: "zarcillos-7-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-7-6.jpeg" },

  // --- ZARCILLOS ($8) ---
  { id: "zarcillos-8-1", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 1", archivo: "zarcillos-8-1.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-1.jpg" },
  { id: "zarcillos-8-2", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 2", archivo: "zarcillos-8-2.jpg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-2.jpg" },
  { id: "zarcillos-8-3", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 3", archivo: "zarcillos-8-3.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-3.jpeg" },
  { id: "zarcillos-8-4", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 4", archivo: "zarcillos-8-4.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-4.jpeg" },
  { id: "zarcillos-8-5", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 5", archivo: "zarcillos-8-5.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-5.jpeg" },
  { id: "zarcillos-8-6", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 6", archivo: "zarcillos-8-6.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-6.jpeg" },
  { id: "zarcillos-8-7", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 7", archivo: "zarcillos-8-7.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-7.jpeg" },
  { id: "zarcillos-8-8", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 8", archivo: "zarcillos-8-8.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-8.jpeg" },
  { id: "zarcillos-8-9", categoria: "Zarcillos", precio: "8", subgrupo: "", referencia: "Ref. 9", archivo: "zarcillos-8-9.jpeg", nombre: "", coleccion: "", codigo_lote: "", imagen: "./assets/images/catalogo/zarcillos-8-9.jpeg" }
];

// Metadatos decorativos y de presentación para las 9 categorías oficiales (orden alfabético A-Z)
// Portadas asignadas con imágenes reales existentes en assets/images/catalogo/
const CATEGORIAS_METADATA = {
  "Anillos": {
    descripcion: "Sellos de elegancia, pureza y armonía",
    imagenFallback: "./assets/images/catalogo/anillos-5-1.jpg"
  },
  "Brazaletes": {
    descripcion: "Presencia distinguida y resplandor en cada muñeca",
    imagenFallback: "./assets/images/catalogo/brazaletes-cot-1.jpeg"
  },
  "Cadenas": {
    descripcion: "Eslabones de brillo infinito y sofisticación",
    imagenFallback: "./assets/images/catalogo/cadenas-8-5-6.jpeg"
  },
  "Lentes": {
    descripcion: "Mirada audaz con protección y acabados refinados",
    imagenFallback: "./assets/images/catalogo/lentes-10-1.jpeg"
  },
  "Monederos": {
    descripcion: "Practicidad y lujo para llevar contigo",
    imagenFallback: "./assets/images/catalogo/monederos-30-1.jpeg"
  },
  "Pulseras": {
    descripcion: "Detalles que armonizan tu energía diaria",
    imagenFallback: "./assets/images/catalogo/pulseras-5-1.jpeg"
  },
  "Relojes": {
    descripcion: "Precisión y porte que marcan tus mejores momentos",
    imagenFallback: "./assets/images/catalogo/relojes-10-1.jpeg"
  },
  "Termos": {
    descripcion: "Vasos vineros y termos con estilo para tus momentos favoritos",
    imagenFallback: "./assets/images/catalogo/termos-cot-3.jpg"
  },
  "Zarcillos": {
    descripcion: "Destellos sutiles y elegantes para tu rostro",
    imagenFallback: "./assets/images/catalogo/zarcillos-7-1.jpeg"
  }
};

// Colecciones predeterminadas de la marca (3 ediciones exclusivas ordenadas alfabéticamente)
const COLECCIONES_DATA = [
  {
    tag: "amor-y-amistad",
    nombre: "Amor y Amistad",
    subtitulo: "Vínculos áureos e inquebrantables",
    imagen: "./assets/images/colecciones/amor-y-amistad.jpg",
    descripcion: "Accesorios ideales para compartir complicidad, cariño y momentos compartidos."
  },
  {
    tag: "diciembre",
    nombre: "Colección Diciembre",
    subtitulo: "Brillo de prosperidad y año nuevo",
    imagen: "./assets/images/colecciones/diciembre.jpg",
    descripcion: "Destellos radiantes y elegantes para recibir la abundancia de un nuevo ciclo."
  },
  {
    tag: "dia-de-las-madres",
    nombre: "Día de las Madres",
    subtitulo: "Amor eterno y gratitud celestial",
    imagen: "./assets/images/colecciones/dia-de-las-madres.jpg",
    descripcion: "Detalles escogidos para homenajear a la mujer más valiosa de nuestras vidas."
  }
];

// Piezas exclusivas de Colección Diciembre (NO crean una nueva categoría ni alteran el conteo de las 166 piezas base)
const COLECCIONES_PIEZAS = [
  {
    id: "diciembre-1",
    categoria: "Colección Diciembre",
    precio: "",
    subgrupo: "",
    referencia: "Ref. 1",
    archivo: "diciembre-1.jpg",
    nombre: "Colección Diciembre",
    coleccion: "diciembre",
    codigo_lote: "",
    imagen: "./assets/images/colecciones/diciembre-1.jpg"
  },
  {
    id: "diciembre-2",
    categoria: "Colección Diciembre",
    precio: "",
    subgrupo: "",
    referencia: "Ref. 2",
    archivo: "diciembre-2.jpg",
    nombre: "Colección Diciembre",
    coleccion: "diciembre",
    codigo_lote: "",
    imagen: "./assets/images/colecciones/diciembre-2.jpg"
  }
];

// Helper: Devuelve todas las piezas (catálogo base + colecciones especiales) para carrito, WhatsApp y filtros de colección
function obtenerTodasLasPiezas() {
  return Array.isArray(COLECCIONES_PIEZAS) && COLECCIONES_PIEZAS.length > 0
    ? productos.concat(COLECCIONES_PIEZAS)
    : productos;
}

// Helper: Extraer lista única de categorías en orden alfabético (A-Z).
// Mantiene siempre visibles las 9 categorías oficiales de CATEGORIAS_METADATA (grid 3x3).
function obtenerCategoriasUnicas() {
  const cats = [];
  if (typeof CATEGORIAS_METADATA !== 'undefined') {
    Object.keys(CATEGORIAS_METADATA).forEach(cat => {
      if (!cats.includes(cat)) {
        cats.push(cat);
      }
    });
  }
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
        precioLabel: priceLabel,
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
