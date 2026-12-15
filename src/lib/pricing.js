// Motor de costes y precios de Estrato.
// Todos los productos y el configurador usan las mismas fórmulas, así los márgenes son coherentes.

export const MATERIALS = {
  PLA: { name: 'PLA', eurKg: 20, density: 1.24, note: 'Rígido, acabado limpio, el más económico', props: { resistencia: 3, flexibilidad: 1, temperatura: 2, acabado: 4 } },
  'PLA Silk': { name: 'PLA Silk', eurKg: 26, density: 1.24, note: 'Brillo sedoso, ideal para decoración', props: { resistencia: 2, flexibilidad: 1, temperatura: 2, acabado: 5 } },
  'PLA Mate': { name: 'PLA Mate', eurKg: 24, density: 1.3, note: 'Tacto mineral que disimula las capas', props: { resistencia: 3, flexibilidad: 1, temperatura: 2, acabado: 5 } },
  PETG: { name: 'PETG', eurKg: 22, density: 1.27, note: 'Resistente a golpes y humedad', props: { resistencia: 4, flexibilidad: 2, temperatura: 3, acabado: 3 } },
  TPU: { name: 'TPU 95A', eurKg: 32, density: 1.21, note: 'Flexible tipo goma, absorbe impactos', props: { resistencia: 4, flexibilidad: 5, temperatura: 3, acabado: 3 } },
  ASA: { name: 'ASA', eurKg: 28, density: 1.07, note: 'Exterior: aguanta sol, lluvia y calor', props: { resistencia: 4, flexibilidad: 2, temperatura: 5, acabado: 3 } },
  'PLA-CF': { name: 'PLA-CF', eurKg: 42, density: 1.29, note: 'Fibra de carbono: rígido y técnico', props: { resistencia: 5, flexibilidad: 1, temperatura: 3, acabado: 4 } },
}

// Parámetros del taller (ajústalos a tu máquina)
export const SHOP = {
  machineEurH: 0.38, // amortización (≈600 € / 2.500 h) + luz (≈0,15 kWh) + mantenimiento
  laborEurH: 18, // postprocesado, montaje y empaquetado
  failureRate: 0.08, // 8 % de impresiones fallidas que hay que absorber
  packaging: 1.2,
  paymentFee: 0.03, // pasarela / marketplace
  freeShippingFrom: 45,
  shipping: 4.9,
}

/** Coste real de fabricar una unidad. */
export function unitCost({ grams, hours, material = 'PLA', postMin = 5, packaging = SHOP.packaging }) {
  const m = MATERIALS[material] ?? MATERIALS.PLA
  const filament = (grams / 1000) * m.eurKg
  const machine = hours * SHOP.machineEurH
  const labor = (postMin / 60) * SHOP.laborEurH
  const subtotal = (filament + machine) * (1 + SHOP.failureRate) + labor + packaging
  return {
    filament: round(filament),
    machine: round(machine),
    labor: round(labor),
    packaging,
    total: round(subtotal),
  }
}

/** Precio de venta a partir del coste y del multiplicador del modelo de negocio. */
export function priceFrom(cost, multiplier) {
  const raw = cost * multiplier
  return psychological(raw / (1 - SHOP.paymentFee))
}

export function marginPct(price, cost) {
  const net = price * (1 - SHOP.paymentFee)
  return Math.round(((net - cost) / net) * 100)
}

/** Redondea a precios "x,90" o "x5,00" como haría una tienda real. */
export function psychological(v) {
  if (v < 10) return round(Math.ceil(v * 2) / 2 - 0.01) // 7,30 → 7,49
  if (v < 100) return Math.ceil(v) - 0.1
  return Math.ceil(v / 5) * 5
}

// ---------- Configurador de encargos ----------

export const QUALITY = {
  borrador: { label: 'Borrador · 0,28 mm', layer: 0.28, speed: 1 },
  estandar: { label: 'Estándar · 0,20 mm', layer: 0.2, speed: 1.35 },
  fino: { label: 'Fino · 0,12 mm', layer: 0.12, speed: 2.1 },
}

export const FINISHES = {
  crudo: { label: 'Tal cual sale de máquina', postMin: 4, mult: 1 },
  limpio: { label: 'Soportes retirados y repasado', postMin: 12, mult: 1 },
  lijado: { label: 'Lijado + imprimación', postMin: 35, mult: 1.05 },
  pintado: { label: 'Lijado + pintado a mano', postMin: 70, mult: 1.1 },
}

export const ORDER_TYPES = {
  personalizado: { label: 'Producto personalizado', mult: 2.6, minUnits: 1, leadDays: [3, 5] },
  medida: { label: 'Pieza a medida / prototipo', mult: 2.2, minUnits: 1, leadDays: [2, 6], designFee: true },
  lote: { label: 'Micro-lote B2B / eventos', mult: 1.8, minUnits: 10, leadDays: [5, 10] },
}

/**
 * Estima gramos y horas a partir de dimensiones (cm), relleno (%) y calidad.
 * Modelo simplificado: paredes (~35 % del volumen envolvente aprovechado) + relleno.
 */
export function estimateJob({ x, y, z, infill, material, quality, fill = 0.35 }) {
  const m = MATERIALS[material] ?? MATERIALS.PLA
  const bboxCm3 = x * y * z
  const partCm3 = bboxCm3 * fill
  const shell = Math.min(partCm3, 2 * (x * y + x * z + y * z) * 0.12) // ~1,2 mm de pared
  const core = Math.max(partCm3 - shell, 0) * (infill / 100)
  const grams = (shell + core) * m.density
  const q = QUALITY[quality] ?? QUALITY.estandar
  const hours = Math.max(0.4, (grams / 14) * q.speed) // ~14 g/h a 0,20 mm en una impresora moderna
  return { grams: Math.max(3, Math.round(grams)), hours: round(hours, 1) }
}

export function quote({ type, x, y, z, infill, material, quality, finish, qty, urgent, designHours = 0, fill = 0.35 }) {
  const t = ORDER_TYPES[type]
  const f = FINISHES[finish]
  const units = Math.max(qty, t.minUnits)
  const job = estimateJob({ x, y, z, infill, material, quality, fill })
  const cost = unitCost({ grams: job.grams, hours: job.hours, material, postMin: f.postMin, packaging: type === 'lote' ? 0.35 : SHOP.packaging })
  // descuento por volumen: la máquina trabaja de noche, preparar la placa se amortiza
  const volume = units >= 50 ? 0.72 : units >= 25 ? 0.8 : units >= 10 ? 0.88 : units >= 5 ? 0.94 : 1
  const unitPrice = Math.max(4.9, cost.total * t.mult * f.mult * volume)
  const design = t.designFee ? designHours * 35 : 0
  const setup = type === 'lote' ? 15 : 0
  const rush = urgent ? 1.25 : 1
  const total = round((unitPrice * units + design + setup) * rush)
  const machineHours = round(job.hours * units, 1)
  const plates = Math.ceil(machineHours / 20)
  const lead = urgent ? [1, Math.max(2, t.leadDays[0])] : [t.leadDays[0] + Math.floor(plates / 3), t.leadDays[1] + Math.floor(plates / 2)]
  const totalCost = cost.total * units
  return {
    units,
    job,
    cost,
    unitPrice: round((total - design - setup * rush) / units),
    design,
    setup,
    total,
    machineHours,
    lead,
    volumeDiscount: Math.round((1 - volume) * 100),
    margin: Math.round(((total * (1 - SHOP.paymentFee) - totalCost - design * 0.4) / (total * (1 - SHOP.paymentFee))) * 100),
  }
}

export const eur = (v) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(v)

function round(v, d = 2) {
  const p = 10 ** d
  return Math.round(v * p) / p
}
