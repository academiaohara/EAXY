/**
 * Máquinas Eléctricas (University) · Tema 1. Transformadores.
 * Modelo puro (sin React) de las libretas del tema y corrección de sus retos.
 * Todos los datos de los ejemplos son propios de la plataforma.
 */

export type Check = { ok: boolean; message: string };

const r = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
/** Número con coma decimal para los mensajes. */
export const es = (v: number, d = 2) =>
  r(v, d).toLocaleString("es-ES", { maximumFractionDigits: d, useGrouping: false }).replace("-", "−");

// ── Lección 1 · Flujo, tensión y espiras ─────────────────────────────────

/** Φmáx = U / (4,44·f·N), en Wb. */
export const peakFlux = (u: number, f: number, n: number) => u / (4.44 * f * n);

/** Reto 1: red de 6,3 kV, secundario de 23 espiras; el primario (diseñado para 6 kV con 600 espiras) tiene tomas. */
export const L1 = { uNet: 6300, uDesign: 6000, n1: 600, n2: 23, taps: [540, 570, 600, 630, 660] } as const;
export const l1Secondary = (n1: number) => (L1.uNet * L1.n2) / n1;
/** Flujo respecto al nominal (1 = el de diseño: 6 kV en 600 espiras). */
export const l1FluxRatio = (n1: number) => (L1.uNet / n1) / (L1.uDesign / L1.n1);
/**
 * Corriente de vacío relativa con un codo de saturación sencillo:
 * proporcional al flujo hasta el nominal y mucho más rápida por encima.
 */
export const l1NoLoadCurrent = (ratio: number) =>
  ratio <= 1 ? ratio : 1 + (ratio - 1) * 12;

export function checkL1(n1: number): Check {
  const u2 = l1Secondary(n1);
  const phi = l1FluxRatio(n1);
  if (phi > 1 + 1e-9)
    return { ok: false, message: `Con ${n1} espiras el flujo sube al ${es(phi * 100, 1)} % del nominal: el núcleo entra en el codo y la corriente de vacío se dispara. Hacen falta más espiras.` };
  if (Math.abs(u2 - 230) > 0.5)
    return { ok: false, message: `El flujo está bien, pero el secundario da ${es(u2, 1)} V, no 230 V. Con más espiras en el primario la tensión baja demasiado.` };
  return { ok: true, message: `Conseguido: 6 300 · 23 / ${n1} = 230 V, y el flujo es exactamente el nominal (6 300/630 = 6 000/600 = 10 V por espira).` };
}

// ── Lección 2 · Circuito equivalente y ensayos ───────────────────────────

/** Transformador del ejemplo y del reto: 100 kVA, 10 000/400 V. */
export const T100 = {
  sn: 100_000,
  u1: 10_000,
  u2: 400,
  p0: 400,
  i0: 0.25,
  ucc: 450,
  pcc: 1500,
} as const;
export const t100In1 = T100.sn / T100.u1; // 10 A
export const t100Zcc = T100.ucc / t100In1; // 45 Ω
export const t100Rcc = T100.pcc / t100In1 ** 2; // 15 Ω
export const t100Xcc = Math.sqrt(t100Zcc ** 2 - t100Rcc ** 2);
export const t100EpsCc = (100 * T100.ucc) / T100.u1; // 4,5 %
export const t100EpsR = (100 * T100.pcc) / T100.sn; // 1,5 %
export const t100EpsX = Math.sqrt(t100EpsCc ** 2 - t100EpsR ** 2);

/** Corriente del ensayo de cortocircuito con la tensión `u` aplicada al primario. */
export const scTestCurrent = (u: number) => u / t100Zcc;

export function checkL2(u: number): Check {
  const i = scTestCurrent(u);
  if (u === 0) return { ok: false, message: "Aún no has subido la tensión: el amperímetro marca 0 A." };
  if (i > t100In1 * 1.2 + 1e-9)
    return { ok: false, message: `${es(i, 1)} A es más del 120 % de la corriente nominal: en un ensayo real saltaría la protección. Baja la tensión.` };
  if (Math.abs(i - t100In1) > 1e-6)
    return { ok: false, message: `El amperímetro marca ${es(i, 2)} A. El ensayo normalizado se hace con la corriente nominal: 100 000 / 10 000 = 10 A.` };
  return { ok: true, message: `Conseguido: con 10 A el voltímetro marca 450 V: la tensión de cortocircuito es 450 / 10 000 = 4,5 % de la nominal.` };
}

// ── Lección 3 · Caída de tensión y efecto Ferranti ───────────────────────

/** Caída de tensión relativa (en %) con índice de carga c y ángulo φ en grados (φ > 0 inductivo). */
export const voltageDrop = (c: number, phiDeg: number, epsR = t100EpsR, epsX = t100EpsX) => {
  const p = (phiDeg * Math.PI) / 180;
  return c * (epsR * Math.cos(p) + epsX * Math.sin(p));
};
/** Ángulo de la carga (capacitiva) para la que el secundario no cae: tan φ = −ε_R/ε_X. */
export const zeroDropAngle = (epsR = t100EpsR, epsX = t100EpsX) =>
  (Math.atan(-epsR / epsX) * 180) / Math.PI;

export function checkL3(phiDeg: number): Check {
  const du = voltageDrop(1, phiDeg);
  if (Math.abs(du) <= 0.05)
    return { ok: true, message: `Conseguido: con φ = ${es(phiDeg, 0)}° (capacitivo) la caída es ${es(du, 2)} % ≈ 0: el secundario da 400 V a plena carga.` };
  if (phiDeg >= 0)
    return { ok: false, message: `Con una carga inductiva (φ = ${es(phiDeg, 0)}°) los dos términos suman: Δu ≈ ${es(du, 2)} %. Gira la corriente hacia el lado capacitivo.` };
  if (du < 0)
    return { ok: false, message: `Te has pasado: Δu ≈ ${es(du, 2)} %, la tensión sube por encima de 400 V (efecto Ferranti). Gira un poco hacia el eje.` };
  return { ok: false, message: `Δu ≈ ${es(du, 2)} %: la caída en la reactancia aún no compensa la de la resistencia. Gira algo más hacia el lado capacitivo.` };
}

// ── Lección 4 · Tomas de regulación ──────────────────────────────────────

/** 20 kV/400 V con tomas ±2,5 % y ±5 % en el devanado de alta. */
export const L4 = { uNet: 21_000, ratio: 20_000 / 400, drop: 3, taps: [-5, -2.5, 0, 2.5, 5] } as const;
/** Tensión de vacío del secundario con la toma t (%): más espiras en alta → menos tensión en baja. */
export const l4NoLoad = (t: number, uNet: number = L4.uNet) => uNet / (L4.ratio * (1 + t / 100));
export const l4Load = (t: number, uNet: number = L4.uNet) => l4NoLoad(t, uNet) * (1 - L4.drop / 100);

export function checkL4(t: number): Check {
  const u = l4Load(t);
  if (u >= 396 && u <= 404)
    return { ok: true, message: `Conseguido: con la toma +${es(t, 1)} % la carga recibe ${es(u, 1)} V, dentro de 400 V ± 1 %.` };
  if (u > 404)
    return { ok: false, message: `La carga recibe ${es(u, 1)} V: demasiado alta. Hay que usar más espiras en alta (toma positiva mayor).` };
  return { ok: false, message: `La carga recibe ${es(u, 1)} V: demasiado baja. Sobran espiras en alta.` };
}

// ── Lección 5 · Rendimiento ──────────────────────────────────────────────

export const efficiency = (c: number, cosPhi = 0.8, sn: number = T100.sn, p0: number = T100.p0, pcc: number = T100.pcc) => {
  const p2 = c * sn * cosPhi;
  return p2 / (p2 + p0 + c * c * pcc);
};
export const optimalLoad = (p0: number = T100.p0, pcc: number = T100.pcc) => Math.sqrt(p0 / pcc);

export function checkL5(c: number): Check {
  const cu = c * c * T100.pcc;
  if (Math.abs(c - optimalLoad()) <= 0.01)
    return { ok: true, message: `Conseguido: con c = ${es(c, 2)} las pérdidas en el cobre (${es(cu, 0)} W) igualan a las del hierro (400 W). Es el punto de rendimiento máximo: η ≈ ${es(efficiency(c) * 100, 2)} %.` };
  if (cu < T100.p0)
    return { ok: false, message: `Con c = ${es(c, 2)} el cobre pierde ${es(cu, 0)} W, menos que el hierro: el rendimiento aún sube si cargas más.` };
  return { ok: false, message: `Con c = ${es(c, 2)} el cobre pierde ${es(cu, 0)} W, más que el hierro: has pasado el máximo.` };
}

// ── Lección 6 · Trifásicos: conexiones y cortocircuito ───────────────────

export type Conn = "Y" | "D";
/** 630 kVA, 20 kV/400 V, ε_cc = 6 %. */
export const T630 = { sn: 630_000, u1: 20_000, u2: 400, eps: 6 } as const;
export const lineCurrent = (sn: number, u: number) => sn / (Math.sqrt(3) * u);
export const windingCurrent = (iLine: number, conn: Conn) => (conn === "Y" ? iLine : iLine / Math.sqrt(3));
export const windingVoltage = (uLine: number, conn: Conn) => (conn === "Y" ? uLine / Math.sqrt(3) : uLine);

/** Reto: bobinas de alta para 20 kV y neutro en baja para alimentar receptores de 230 V. */
export function checkL6(hv: Conn, lv: Conn): Check {
  if (hv !== "D")
    return { ok: false, message: `En estrella cada bobina de alta queda a 20 000/√3 ≈ ${es(20000 / Math.sqrt(3), 0)} V, pero se han diseñado para 20 kV. Conéctalas en triángulo.` };
  if (lv !== "Y")
    return { ok: false, message: "En triángulo no hay neutro en baja: sin él no hay 230 V entre fase y neutro para los receptores monofásicos." };
  return { ok: true, message: "Conseguido: Dyn. Cada bobina de alta recibe los 20 kV de línea y la estrella de baja da 400 V entre fases y 230 V entre fase y neutro." };
}

// ── Lección 7 · Transformadores en paralelo ──────────────────────────────

export const PAR = { sa: 400, ea: 4, sb: 600, eb: 5 } as const;
/** Índices de carga de A y B para una carga total S (kVA): c_A·ε_A = c_B·ε_B. */
export function sharing(s: number, p: { sa: number; ea: number; sb: number; eb: number } = PAR) {
  const k = p.ea / p.eb; // c_B = k·c_A
  const ca = s / (p.sa + p.sb * k);
  return { ca, cb: ca * k };
}
export const parallelMax = (p: { sa: number; ea: number; sb: number; eb: number } = PAR) => {
  const lowFirst = p.ea <= p.eb;
  return lowFirst ? p.sa + (p.sb * p.ea) / p.eb : p.sb + (p.sa * p.eb) / p.ea;
};

export function checkL7(s: number): Check {
  const { ca, cb } = sharing(s);
  if (ca > 1 + 1e-9)
    return { ok: false, message: `A va al ${es(ca * 100, 1)} %: sobrecargado. Al tener menor tensión de cortocircuito, A se carga antes que B.` };
  if (Math.abs(s - parallelMax()) < 1e-6)
    return { ok: true, message: `Conseguido: ${s} kVA. A llega justo al 100 % y B se queda al ${es(cb * 100, 0)} %: el conjunto no puede dar 1 000 kVA, solo 880.` };
  return { ok: false, message: `A va al ${es(ca * 100, 1)} % y B al ${es(cb * 100, 1)} %. Todavía cabe más carga sin sobrecargar ninguno.` };
}

// ── Lección 9 · Calentamiento ────────────────────────────────────────────

/** Modelo sencillo: el calentamiento en régimen permanente es proporcional a las pérdidas. */
export const HEAT = { p0: 400, pcc: 1500, riseN: 80, classLimit: 130, hotSpot: 10 } as const;
export const tempRise = (c: number) => HEAT.riseN * (HEAT.p0 + c * c * HEAT.pcc) / (HEAT.p0 + HEAT.pcc);
export const hottest = (c: number, ambient: number) => ambient + tempRise(c) + HEAT.hotSpot;
/** Mayor índice de carga (en saltos de 0,01) con el que no se pasa del límite de la clase. */
export function maxLoad(ambient: number) {
  let best = 0;
  for (let k = 0; k <= 150; k += 1) if (hottest(k / 100, ambient) <= HEAT.classLimit + 1e-9) best = k / 100;
  return best;
}

export function checkL9(c: number, ambient = 50): Check {
  const t = hottest(c, ambient);
  const best = maxLoad(ambient);
  if (t > HEAT.classLimit + 1e-9)
    return { ok: false, message: `El punto más caliente llega a ${es(t, 1)} °C, más que los 130 °C de la clase B: el aislamiento envejece deprisa. Baja la carga.` };
  if (Math.abs(c - best) < 1e-9)
    return { ok: true, message: `Conseguido: con 50 °C de ambiente el transformador solo puede dar c = ${es(c, 2)} (${es(c * 100, 0)} %): el punto caliente queda en ${es(t, 1)} °C.` };
  return { ok: false, message: `El punto caliente está en ${es(t, 1)} °C: aún hay margen hasta 130 °C. Puedes cargarlo más.` };
}
