# estrato. — tienda de objetos impresos en 3D

Aplicación web de ejemplo para vender impresión 3D sacando el máximo partido comercial a una impresora: catálogo de nicho, productos personalizables, piezas a medida, micro-lotes B2B y venta de archivos STL.

## Arrancar en local

Necesitas Node.js 18 o superior.

```bash
git clone https://github.com/lFernandoLOL/impresora3dejemplo.git
cd impresora3dejemplo
npm install
npm run dev
```

Se abre en **http://localhost:5173**. Para la versión de producción: `npm run build` y `npm run preview`.

## Stack y por qué

- **React 18 + Vite 5**: arranque instantáneo, recarga en caliente y build estático que se sube a cualquier hosting (Netlify, Vercel, GitHub Pages) sin servidor. Para una tienda de este tamaño Next.js no aporta nada imprescindible; si en la v2 necesitas SEO por producto o checkout en servidor, los componentes se mueven tal cual.
- **Tailwind CSS 3**: identidad visual propia (paleta, sombras "bloque", textura de líneas de capa) sin hojas de estilo enormes.
- **lucide-react** para iconos y **Fontsource** para las tipografías (Bricolage Grotesque, Manrope, IBM Plex Mono) servidas en local.
- Sin backend: el carrito se guarda en `localStorage` y el checkout es una simulación.

## Estructura

```
src/
├── lib/pricing.js          Motor de costes: material, máquina, mano de obra, fallos, margen y presupuestos
├── data/businessModels.js  Los 5 modelos de negocio (margen, plazo, multiplicador de precio)
├── data/products.js        Catálogo: 16 productos con material, gramos, horas, variantes y etiquetas
├── context/CartContext.jsx Estado del carrito
└── components/
    ├── Hero.jsx            Hero con animación de impresión capa a capa
    ├── BusinessModels.jsx  Pestañas con los modelos de negocio y ejemplos
    ├── Catalog.jsx         Buscador, filtros, orden y "Vista taller" (coste y margen)
    ├── ProductCard.jsx     Tarjeta con hover, colores y añadido rápido
    ├── ProductModal.jsx    Ficha: color, material, acabado, personalización, descuento por volumen
    ├── Configurator.jsx    Presupuesto en vivo: personalizado / a medida / lote B2B
    ├── ProductArt.jsx      Ilustraciones SVG generadas en código para cada producto
    └── …                   WhyPrinted, Materials, Process, CartDrawer, Footer, Toast
```

## Cómo se calculan los precios

Todos los precios salen de `src/lib/pricing.js`, así que si cambias los parámetros de tu taller se recalcula todo el catálogo:

```
coste = (filamento + horas × tarifa máquina) × (1 + % fallos) + postprocesado + embalaje
PVP   = coste × multiplicador del modelo de negocio / (1 − comisión de pago), redondeado a x,90
```

| Parámetro (`SHOP`) | Valor de ejemplo | Qué incluye |
|---|---|---|
| `machineEurH` | 0,38 €/h | Amortización (~600 € en 2.500 h), luz y mantenimiento |
| `laborEurH` | 18 €/h | Tu tiempo de postprocesado y empaquetado |
| `failureRate` | 8 % | Impresiones fallidas |
| `paymentFee` | 3 % | Pasarela o marketplace |

Multiplicadores: catálogo ×3, personalizable ×3,4, a medida ×2,2, lote B2B ×1,9.

## Cómo rentabilizar la impresora

**Qué evitar**
- Competir en precio con figuritas genéricas o descargadas de Thingiverse: no hay margen y muchas licencias no permiten venderlas.
- Cobrar solo el filamento. El filamento suele ser menos del 15 % del coste; lo caro son las horas de máquina y tu tiempo.
- Piezas grandes de muchas horas y bajo precio, que bloquean la impresora para un solo pedido.
- Prometer tolerancias o resistencias que el material no da (PLA en un coche al sol, por ejemplo).

**Cómo poner precio**
1. Pesa y cronometra cada producto con tu laminador.
2. Suma filamento, máquina, fallos, postprocesado y embalaje: ese es tu coste real.
3. Multiplica según el modelo: ×3 o más en diseño propio y personalizado, ×2 en a medida (más horas de diseño aparte), ×1,8–2 en lotes con descuento por volumen.
4. Comprueba que el margen neto por hora de máquina compensa: es la métrica que dice qué producto merece ocupar la impresora.

**Ideas para una v2**
- Pago real (Stripe Checkout o Shopify Buy Button) y emails de confirmación.
- Subida de STL con cálculo exacto de volumen y tiempo (por ejemplo, analizando el STL en el navegador con three.js).
- Visor 3D del producto y previsualización en vivo del texto personalizado.
- Panel de taller: cola de impresión, estado de cada pedido y control de stock de filamento.
- Fichas de producto con URL propia para SEO, fotos reales y valoraciones verificadas.

> Nota: las valoraciones, número de pedidos y reseñas del catálogo son datos de demostración. Sustitúyelos por los tuyos antes de publicar la tienda.
