// Los 5 modelos de negocio reales de la impresión 3D, tal como se presentan en la web.
export const BUSINESS_MODELS = [
  {
    id: 'catalogo',
    name: 'Catálogo de nicho',
    short: 'Diseño propio, alto margen',
    multiplier: 3.0,
    margin: '55–70 %',
    lead: '24–72 h',
    color: 'bg-lime',
    pitch:
      'Productos diseñados por nosotros para un público concreto (setup, decoración). Se imprimen en tandas y se venden con márgenes altos porque no compiten con el bazar.',
    how: ['Diseño exclusivo y probado', 'Stock corto + impresión en tandas', 'Fotos y marca venden más que el precio'],
    cta: { label: 'Ver catálogo', target: 'tienda', filter: 'catalogo' },
  },
  {
    id: 'personalizable',
    name: 'Personalizable bajo pedido',
    short: 'Tu nombre, tu logo, tu color',
    multiplier: 3.4,
    margin: '60–75 %',
    lead: '3–5 días',
    color: 'bg-ember',
    pitch:
      'La pieza base ya está resuelta; el cliente cambia texto, color o medida. Cero inventario y un precio premium porque es único.',
    how: ['Plantillas paramétricas', 'Previsualización antes de imprimir', 'Ideal para regalos y fechas señaladas'],
    cta: { label: 'Personalizar', target: 'configurador', tab: 'personalizado' },
  },
  {
    id: 'medida',
    name: 'Impresión a medida y prototipado',
    short: 'Nos mandas el problema, te damos la pieza',
    multiplier: 2.2,
    margin: '40–55 %',
    lead: '2–6 días',
    color: 'bg-cobalt',
    pitch:
      'Repuestos descatalogados, adaptadores, soportes técnicos y prototipos. Se cobra máquina + material + horas de diseño: el valor está en resolver.',
    how: ['Envías STL, foto o medidas', 'Presupuesto con desglose', 'Iteramos hasta que encaja'],
    cta: { label: 'Calcular pieza', target: 'configurador', tab: 'medida' },
  },
  {
    id: 'b2b',
    name: 'Micro-lotes B2B y eventos',
    short: 'De 10 a 500 unidades',
    multiplier: 1.9,
    margin: '35–50 %',
    lead: '5–10 días',
    color: 'bg-sand',
    pitch:
      'Expositores QR para bares, llaveros para eventos, merchandising y utillaje para pequeñas empresas. Menos margen por unidad, pero la máquina trabaja día y noche.',
    how: ['Descuento por volumen automático', 'Factura y marcaje de marca', 'Repetición de pedido en 1 clic'],
    cta: { label: 'Pedir lote', target: 'configurador', tab: 'lote' },
  },
  {
    id: 'archivos',
    name: 'Híbrido: archivos y packs',
    short: 'Vende el diseño, no solo la pieza',
    multiplier: 1,
    margin: '≈90 %',
    lead: 'Descarga inmediata',
    color: 'bg-paper',
    pitch:
      'Los diseños más vendidos también se ofrecen como STL para makers. Ingreso pasivo que no ocupa horas de impresora y atrae clientes a la tienda física.',
    how: ['Licencia personal o comercial', 'Packs temáticos', 'Comunidad = marketing gratis'],
    cta: { label: 'Ver packs', target: 'tienda', filter: 'archivos' },
  },
]

export const modelById = Object.fromEntries(BUSINESS_MODELS.map((m) => [m.id, m]))
