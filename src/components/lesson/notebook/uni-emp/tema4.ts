/**
 * Empresa; Tema 4 (Decisiones de inversión y financiación): cuentas financieras (VAN, TIR, plazo de recuperación,
 * rentabilidades) y corrección de los retos de las 9 lecciones.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones } from "../uni-inf/tema5";

export { renglones };
export const NADA = "—";
/** Siguiente valor de una lista, dando la vuelta al llegar al final. */
export const siguiente = <V>(lista: readonly V[], v: V): V => lista[(lista.indexOf(v) + 1) % lista.length]!;

// ── Cuentas ──────────────────────────────────────────────────────────────
/** Importe para rótulos: miles con espacio desde cinco cifras y signo menos tipográfico. */
export const mil = (v: number) => {
  const s = String(Math.round(Math.abs(v)));
  return `${Math.round(v) < 0 ? "−" : ""}${s.length > 4 ? s.replace(/\B(?=(\d{3})+$)/g, "\u00A0") : s}`;
};
/** Porcentaje para rótulos, con coma decimal: 0,2286 → «22,9 %». */
export const pct = (v: number, d = 1) => `${(v * 100).toLocaleString("es-ES", { maximumFractionDigits: d }).replace("-", "−")}\u00A0%`;
/** VAN de unos flujos: el primero es el del momento 0 (el desembolso, con signo menos). */
export const van = (flujos: readonly number[], i: number) => flujos.reduce((s, q, t) => s + q / (1 + i) ** t, 0);
/** Tasa que anula el VAN, por bisección (para inversiones con un desembolso al principio). */
export function tir(flujos: readonly number[]) {
  let a = -0.5;
  let b = 5;
  for (let k = 0; k < 100; k += 1) {
    const m = (a + b) / 2;
    if (van(flujos, m) > 0) a = m;
    else b = m;
  }
  return (a + b) / 2;
}
/** Primer año en que lo cobrado cubre el desembolso; con `i`, actualizando los flujos. null si no se recupera. */
export function plazo(flujos: readonly number[], i = 0) {
  const k = flujos.findIndex((_, t) => van(flujos.slice(0, t + 1), i) >= 0);
  return k < 0 ? null : k;
}
/** Rentabilidad financiera antes de impuestos: R_e + (R_e − i)·FA/FP. */
export const rf = (re: number, i: number, deuda: number) => re + (re - i) * deuda;

// ── 1. Cada partida, en su masa ──────────────────────────────────────────
export const MASAS_1 = ["Activo no corriente", "Activo corriente", "Patrimonio neto", "Pasivo no corriente", "Pasivo corriente"] as const;
export const PARTIDAS_1 = [
  { n: "Proveedores", m: 4, pista: "se les debe dinero y hay que pagarles dentro del año." },
  { n: "Furgoneta", m: 0, pista: "es un bien que se usa durante varios años." },
  { n: "Clientes", m: 1, pista: "son facturas sin cobrar: dinero que nos deben y que llega dentro del año." },
  { n: "Reservas", m: 2, pista: "son beneficios de otros años que no se repartieron. Nadie los reclama." },
  { n: "Existencias", m: 1, pista: "son bienes del almacén que se venderán dentro del año." },
  { n: "Capital", m: 2, pista: "lo pusieron los socios y no tiene fecha de devolución." },
  { n: "Software", m: 0, pista: "no se toca, pero se usa varios años: es una inversión a largo plazo." },
  { n: "Préstamo 5 años", m: 3, pista: "es una deuda que se devuelve en más de un año." },
] as const;
/** `m[k]`: masa de la partida k, o −1 si no está colocada. */
export function checkR1(m: readonly number[]): Check {
  if (m.includes(-1)) return { ok: false, message: "Quedan partidas sin colocar: elige una y pulsa la masa del balance a la que va." };
  const mal = PARTIDAS_1.findIndex((p, k) => p.m !== m[k]);
  if (mal >= 0) return { ok: false, message: `Revisa ${PARTIDAS_1[mal]!.n}: ${PARTIDAS_1[mal]!.pista}` };
  return { ok: true, message: "Eso es: a la izquierda, en qué está el dinero; a la derecha, de dónde salió." };
}

// ── 2. Financiar un activo de 100 ────────────────────────────────────────
export const AC_2 = 40;
/** `a`: patrimonio neto; `b`: patrimonio neto más pasivo no corriente. El total es 100. */
export type R2 = { a: number; b: number };
export const INICIAL_2: R2 = { a: 30, b: 50 };
export const masas2 = (s: R2) => ({ pn: s.a, pnc: s.b - s.a, pc: 100 - s.b, fm: AC_2 - (100 - s.b), deuda: (100 - s.a) / s.a });
export function checkR2(s: R2): Check {
  const { pn, pc, fm } = masas2(s);
  if (fm < 0) return { ok: false, message: `El fondo de maniobra es 40 − ${pc} = −${-fm}: se debe a corto plazo más de lo que se tiene. Baja la línea del pasivo corriente.` };
  if (fm !== 15) return { ok: false, message: `El fondo de maniobra es 40 − ${pc} = ${fm}, y se pide 15. Mueve la línea del pasivo corriente.` };
  if (pn !== 50) return { ok: false, message: `El fondo de maniobra ya es 15. El pasivo suma ${100 - pn} y el patrimonio neto, ${pn}: para un ratio de 1 tienen que ser iguales.` };
  return { ok: true, message: "Eso es: con 25 de pasivo corriente quedan 15 de margen, y el pasivo iguala al patrimonio neto." };
}

// ── 3. Resultado y caja ──────────────────────────────────────────────────
export const RESULTADO_3 = ["nada", "ingreso", "gasto"] as const;
export const CAJA_3 = ["nada", "cobro", "pago"] as const;
export const OPERACIONES_3 = [
  { t: "Pagas hoy la nómina de este mes", r: "gasto", c: "pago", pista: "el trabajo es de este mes y el dinero sale hoy." },
  { t: "Vendes; te pagarán en 60 días", r: "ingreso", c: "nada", pista: "la venta ya está hecha, pero aún no ha entrado dinero." },
  { t: "Cobras una venta del año pasado", r: "nada", c: "cobro", pista: "el ingreso ya se apuntó el año pasado; ahora solo entra el dinero." },
  { t: "Devuelves parte de un préstamo", r: "nada", c: "pago", pista: "sale dinero y baja la deuda: el patrimonio neto no cambia." },
  { t: "La máquina pierde valor este año", r: "gasto", c: "nada", pista: "es la amortización: se consume algo que ya se pagó." },
] as const;
export type R3 = { r: string[]; c: string[] };
export const INICIAL_3: R3 = { r: OPERACIONES_3.map(() => "nada"), c: OPERACIONES_3.map(() => "nada") };
export function checkR3(s: R3): Check {
  const vacia = OPERACIONES_3.findIndex((_, k) => s.r[k] === "nada" && s.c[k] === "nada");
  if (vacia >= 0) return { ok: false, message: `Toda operación mueve algo: el resultado, la caja o los dos. Falta «${OPERACIONES_3[vacia]!.t}».` };
  const mal = OPERACIONES_3.findIndex((o, k) => o.r !== s.r[k] || o.c !== s.c[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${OPERACIONES_3[mal]!.t}»: ${OPERACIONES_3[mal]!.pista}` };
  return { ok: true, message: "Eso es: el resultado mira cuándo se gana o se consume; la caja, cuándo se mueve el dinero." };
}

// ── 4. Margen por rotación ───────────────────────────────────────────────
export const DATOS_4 = { activo: 80_000, ventas: 120_000, bait: 24_000 } as const;
/** `margen` en % y `rotacion` en veces. */
export type R4 = { margen: number; rotacion: number };
export const INICIAL_4: R4 = { margen: 8, rotacion: 2.5 };
export function checkR4({ margen, rotacion }: R4): Check {
  const m = (DATOS_4.bait / DATOS_4.ventas) * 100;
  const v = DATOS_4.ventas / DATOS_4.activo;
  if (margen === m && rotacion === v) return { ok: true, message: "Eso es: 20 céntimos de cada euro vendido, y 1,5 ventas del activo al año. La rentabilidad económica es 20 % × 1,5 = 30 %." };
  if (margen === m) return { ok: false, message: "El margen está bien. La rotación es ventas entre activo, no al revés." };
  if (rotacion === v) return { ok: false, message: "La rotación está bien. El margen es BAIT entre ventas." };
  if (Math.abs(margen * rotacion - m * v) < 1e-9) return { ok: false, message: "El área es la buena, 30 %, pero con otro margen y otra rotación. Calcula cada uno con los datos." };
  return { ok: false, message: "Ni el margen ni la rotación coinciden. Divide el BAIT entre las ventas, y las ventas entre el activo." };
}

// ── 5. Elegir banco y deuda ──────────────────────────────────────────────
export const RE_5 = 0.14;
export const BANCOS_5 = [0.18, 0.06] as const;
export const META_5 = 0.26;
/** `banco`: índice en `BANCOS_5`; `deuda`: FA/FP. */
export type R5 = { banco: number; deuda: number };
export const INICIAL_5: R5 = { banco: 0, deuda: 0 };
export function checkR5({ banco, deuda }: R5): Check {
  const v = rf(RE_5, BANCOS_5[banco]!, deuda);
  if (Math.abs(v - META_5) < 1e-9) return { ok: true, message: "Eso es: 14 % + (14 % − 6 %) × 1,5 = 26 %. El activo rinde más de lo que cuesta la deuda." };
  if (deuda === 0) return { ok: false, message: "Sin deuda, los socios ganan lo mismo que el activo: 14 %. Arrastra el punto para endeudar la empresa." };
  if (banco === 0) return { ok: false, message: "Este banco cobra el 18 % y el activo rinde el 14 %: cuanta más deuda, menos ganan los socios. Prueba el otro." };
  return { ok: false, message: `Con esa deuda, los socios ganan el ${pct(v)}. ${v < META_5 ? "Hace falta más deuda" : "Sobra deuda"}: cada punto de FA/FP suma 8 puntos.` };
}

// ── 6. Unir cada necesidad con su fuente ─────────────────────────────────
export const NECESIDADES_6 = [
  { t: ["Comprar una nave y", "pagarla en 15 años"], f: 3, pista: "es una cantidad grande, conocida y a largo plazo." },
  { t: ["Tapar huecos de caja", "de vez en cuando"], f: 0, pista: "conviene pagar intereses solo por lo que se usa cada vez." },
  { t: ["Usar un camión y decidir", "al final si lo compra"], f: 4, pista: "es un alquiler con opción de compra." },
  { t: ["Cobrar ya las facturas y", "quitarse el riesgo"], f: 1, pista: "hay que vender esos derechos de cobro a quien asuma el impago." },
  { t: ["Pagar la mercancía", "dentro de 60 días"], f: 2, pista: "quien financia es el propio proveedor." },
] as const;
export const FUENTES_6 = ["Línea de crédito", "Factoring", "Crédito comercial", "Préstamo", "Leasing"] as const;
/** `f[k]`: fuente unida a la necesidad k, o −1. */
export function checkR6(f: readonly number[]): Check {
  if (f.includes(-1)) return { ok: false, message: "Quedan necesidades sin unir: pulsa una y, después, su fuente." };
  const mal = NECESIDADES_6.findIndex((e, k) => e.f !== f[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${NECESIDADES_6[mal]!.t.join(" ")}»: ${NECESIDADES_6[mal]!.pista}` };
  return { ok: true, message: "Eso es: el plazo de la fuente se ajusta a lo que se financia, y cada una reparte el riesgo a su manera." };
}

// ── 7. Ordenar cobros por su valor de hoy ────────────────────────────────
export const TASA_7 = 0.1;
export const COBROS_7 = [
  { c: 1331, n: 2 },
  { c: 1000, n: 0 },
  { c: 1320, n: 1 },
  { c: 1065, n: 3 },
  { c: 1089, n: 2 },
] as const;
export const rotulo7 = ({ c, n }: { c: number; n: number }) => `${c} € ${n === 0 ? "hoy" : n === 1 ? "dentro de 1 año" : `dentro de ${n} años`}`;
export const hoy7 = (k: number) => COBROS_7[k]!.c / (1 + TASA_7) ** COBROS_7[k]!.n;
export const INICIAL_7 = [0, 1, 2, 3, 4];
export function checkR7(orden: readonly number[]): Check {
  const mal = orden.findIndex((v, k) => k > 0 && hoy7(v) > hoy7(orden[k - 1]!));
  if (mal > 0) {
    const [a, b] = [orden[mal - 1]!, orden[mal]!];
    return { ok: false, message: `«${rotulo7(COBROS_7[a]!)}» vale hoy unos ${Math.round(hoy7(a))} €, y debajo hay algo que vale más: ${Math.round(hoy7(b))} €.` };
  }
  return { ok: true, message: "Eso es: 1200, 1100, 1000, 900 y 800 € de hoy. El importe mayor, 1331 €, no es el que más vale." };
}

// ── 8. Montar un VAN ─────────────────────────────────────────────────────
export const DATOS_8 = { a: 100, q1: 60, q3: 60, i: 0.1 } as const;
export const DECISION_8 = ["?", "se acepta", "se rechaza"] as const;
/** `resta`: si el desembolso va con signo menos; `e1` y `e3`: exponentes de los flujos de los años 1 y 3. */
export type R8 = { resta: boolean; e1: number; e3: number; d: string };
export const INICIAL_8: R8 = { resta: false, e1: 0, e3: 0, d: "?" };
export const valor8 = (s: R8) => (s.resta ? -1 : 1) * DATOS_8.a + DATOS_8.q1 / (1 + DATOS_8.i) ** s.e1 + DATOS_8.q3 / (1 + DATOS_8.i) ** s.e3;
export function checkR8(s: R8): Check {
  if (!s.resta) return { ok: false, message: "El desembolso es dinero que sale: tiene que ir restando." };
  if (s.e1 !== 1) return { ok: false, message: `El primer flujo llega al cabo de 1 año, y lo has actualizado ${s.e1} ${s.e1 === 1 ? "vez" : "veces"}.` };
  if (s.e3 === 2) return { ok: false, message: "Es el segundo flujo, pero llega en el año 3: el exponente cuenta los años, no los flujos." };
  if (s.e3 !== 3) return { ok: false, message: "El último flujo llega al cabo de 3 años: ese es su exponente." };
  if (s.d === "?") return { ok: false, message: "El VAN está bien montado. Falta decidir: mira su signo." };
  if (s.d === "se acepta") return { ok: false, message: "Aunque se cobren 120 y se paguen 100, en euros de hoy el VAN sale negativo." };
  return { ok: true, message: "Eso es: 54,55 + 45,08 − 100 = −0,38. Se cobran 20 más de lo invertido, pero llegan demasiado tarde." };
}

// ── 9. TIR y corte de Fisher ─────────────────────────────────────────────
export const PROYECTOS_9 = { A: [-1000, 1300], B: [-2000, 2500] } as const;
/** Tasas en %: la TIR de B y el corte de las dos curvas; `d`: proyecto elegido con una tasa del 10 %. */
export type R9 = { tirB: number; corte: number; d: string };
export const ELEGIR_9 = ["?", "A", "B"] as const;
export const INICIAL_9: R9 = { tirB: 5, corte: 35, d: "?" };
export function checkR9(s: R9): Check {
  if (s.tirB === 30) return { ok: false, message: "En el 30 % se anula el VAN de A. Busca dónde corta al eje la curva de B." };
  if (s.tirB !== 25) return { ok: false, message: `La TIR de B es la tasa que anula su VAN, y en el ${s.tirB} % todavía no vale 0.` };
  if (s.corte !== 20) return { ok: false, message: "La TIR de B está bien. El corte de Fisher es la tasa en que las dos curvas se cruzan." };
  if (s.d === "?") return { ok: false, message: "Las dos tasas están bien. Falta elegir proyecto con una tasa del 10 %." };
  if (s.d === "A") return { ok: false, message: "A tiene mayor TIR, pero al 10 %, a la izquierda del corte, la curva más alta es la de B." };
  return { ok: true, message: "Eso es: al 10 %, B deja un VAN de 273 € y A, de 182 €. Por encima del 20 % sería al revés." };
}
