/**
 * Empresa; Tema 5 (El sistema productivo): cuentas de productividad, costes y punto muerto, y corrección de los retos de
 * las 8 lecciones.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones } from "../uni-inf/tema4";

export { renglones };
export type { Check };
export const NADA = "—";
export const siguiente = <V>(lista: readonly V[], v: V): V => lista[(lista.indexOf(v) + 1) % lista.length]!;
/** Entero para rótulos: con espacio de millar desde cinco cifras y signo menos tipográfico. */
export const mil = (v: number) => {
  const s = String(Math.abs(v));
  return `${v < 0 ? "−" : ""}${s.length > 4 ? s.replace(/\B(?=(\d{3})+$)/g, "\u00A0") : s}`;
};

// ── Cuentas ──────────────────────────────────────────────────────────────
export type Costes = { cf: number; cv: number };
export const costeTotal = ({ cf, cv }: Costes, q: number) => cf + cv * q;
export const costeMedio = (c: Costes, q: number) => costeTotal(c, q) / q;
export const beneficio = (c: Costes, p: number, q: number) => p * q - costeTotal(c, q);
/** Punto muerto; `null` si el margen no es positivo, porque entonces no hay. */
export const puntoMuerto = ({ cf, cv }: Costes, p: number) => (p > cv ? cf / (p - cv) : null);
export const apalancamiento = (c: Costes, p: number, q: number) => ((p - c.cv) * q) / beneficio(c, p, q);
/** Cantidad con la que dos procesos cuestan lo mismo. */
export const indiferencia = (a: Costes, b: Costes) => (b.cf - a.cf) / (a.cv - b.cv);
export const productividad = (produccion: number, factores: readonly number[]) => produccion / factores.reduce((s, v) => s + v, 0);

// ── 1. Factores, proceso y resultados ────────────────────────────────────
export const ZONAS_1 = ["sin colocar", "factores", "proceso", "resultados"] as const;
export const PIEZAS_1 = [
  { n: "Mesa", z: 3, pista: "es lo que se vende al final." },
  { n: "Tableros", z: 1, pista: "se compran antes de empezar." },
  { n: "Cortar", z: 2, pista: "es una tarea: algo que se hace, no algo que se compra." },
  { n: "Serrín", z: 3, pista: "sale del proceso, aunque nadie lo haya pedido: es un residuo." },
  { n: "Carpintera", z: 1, pista: "aporta trabajo; es la mano de obra." },
  { n: "Barnizar", z: 2, pista: "es una tarea que transforma la pieza." },
] as const;
export function checkR1(z: readonly number[]): Check {
  if (z.includes(0)) return { ok: false, message: "Queda alguna ficha en la bandeja de abajo: púlsala para llevarla a su columna." };
  const mal = PIEZAS_1.findIndex((p, k) => p.z !== z[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${PIEZAS_1[mal]!.n}»: ${PIEZAS_1[mal]!.pista}` };
  return { ok: true, message: "Eso es: entran factores, el proceso los transforma y salen el producto y también los residuos." };
}

// ── 2. Subir la productividad un 20 % ────────────────────────────────────
export const R2 = { prod0: 600, coste0: 400, coste1: 500, sube: 0.2, min: 300, max: 1200, paso: 50, inicial: 600 } as const;
export function checkR2(prod1: number): Check {
  const p0 = R2.prod0 / R2.coste0;
  const p1 = prod1 / R2.coste1;
  if (Math.abs(p1 / p0 - 1 - R2.sube) < 1e-9) return { ok: true, message: "Eso es: 900 entre 500 son 1,8 € por cada euro gastado, un 20 % más que los 1,5 € de enero." };
  if (prod1 === R2.prod0 * (1 + R2.sube)) return { ok: false, message: "Has subido un 20 % la producción, pero los factores también han subido. Lo que tiene que crecer es el cociente." };
  if (Math.abs(p1 - p0) < 1e-9) return { ok: false, message: "Con 750 € la productividad es la misma que en enero: 1,5 € por cada euro. Falta el 20 % de mejora." };
  if (p1 < p0) return { ok: false, message: "Ahora la productividad ha bajado: en febrero se gasta más, y cada euro rinde menos que en enero." };
  return { ok: false, message: p1 < p0 * 1.2 ? "Ya es mejor que la de enero, pero no llega a un 20 % más." : "Te has pasado: la mejora es mayor que un 20 %." };
}

// ── 3. Dibujar la recta del coste total ──────────────────────────────────
export const R3 = { cf: 200, cv: 3, q: 100, max: 600, paso: 50 } as const;
/** Altura de la recta sin producir nada y con 100 camisetas. */
export type S3 = { a: number; b: number };
export const INICIAL_3: S3 = { a: 0, b: 400 };
export function checkR3({ a, b }: S3): Check {
  const fin = R3.cf + R3.cv * R3.q;
  if (a === R3.cf && b === fin) return { ok: true, message: "Eso es: la recta sale de los 200 € fijos y sube 3 € por camiseta. Con 100 llega a 500 €." };
  if (a === 0) return { ok: false, message: "Tu recta sale de cero, y el alquiler se paga aunque no se haga ninguna camiseta." };
  if (a !== R3.cf) return { ok: false, message: "Sin producir nada solo se paga el coste fijo: mira dónde empieza la recta." };
  if (b === R3.cv * R3.q) return { ok: false, message: "300 € son solo el coste variable de 100 camisetas. Falta sumar el fijo." };
  return { ok: false, message: `El arranque está bien. Con 100 camisetas marcas ${b} €; calcula el coste fijo más 100 veces el variable.` };
}

// ── 4. Fijar el precio y las ventas ──────────────────────────────────────
export const R4 = { costes: { cf: 600, cv: 2 } as Costes, q0: 200, objetivo: 300, pMin: 3, pMax: 6, qMax: 400 } as const;
export type S4 = { p: number; q: number };
export const INICIAL_4: S4 = { p: 4, q: 100 };
export function checkR4({ p, q }: S4): Check {
  const q0 = puntoMuerto(R4.costes, p)!;
  if (q0 > R4.q0 + 1e-9) return { ok: false, message: "El corte de las dos rectas queda a la derecha de 200: con ese precio se tarda más en cubrir los costes." };
  if (q0 < R4.q0 - 1e-9) return { ok: false, message: "El corte queda a la izquierda de 200: la recta de ingresos sube demasiado." };
  const b = beneficio(R4.costes, p, q);
  if (b < 0) return { ok: false, message: "El punto muerto está bien, pero con esas ventas hay pérdidas: los ingresos quedan por debajo de los costes." };
  if (b === 0) return { ok: false, message: "Ahí el beneficio es cero: estás justo en el punto muerto. Lleva las ventas más a la derecha." };
  if (b !== R4.objetivo) return { ok: false, message: `El punto muerto está bien. El hueco entre las dos rectas tiene que medir 300 €: una casilla de alto. Ahora ${b < R4.objetivo ? "mide menos" : "mide más"}.` };
  return { ok: true, message: "Eso es: a 5 € el margen es de 3 € y el punto muerto, 600 entre 3: 200. Las 100 unidades siguientes dejan 300 €." };
}

// ── 5. Comprar, taller o máquina ─────────────────────────────────────────
export const OPCIONES_5 = [NADA, "comprar", "taller", "robot"] as const;
export const PROCESOS_5 = [
  { n: "comprar", cf: 0, cv: 10 },
  { n: "taller", cf: 600, cv: 4 },
  { n: "robot", cf: 1800, cv: 1 },
] as const;
export type S5 = { a: number; b: number; z: string[] };
export const INICIAL_5: S5 = { a: 200, b: 500, z: [NADA, NADA, NADA] };
export const LIM_5 = { min: 50, max: 550, paso: 50 } as const;
/** El proceso más barato para una cantidad. */
export const masBarato = (q: number) => [...PROCESOS_5].sort((u, v) => costeTotal(u, q) - costeTotal(v, q))[0]!.n;
export function checkR5({ a, b, z }: S5): Check {
  if (z.includes(NADA)) return { ok: false, message: "Falta elegir la opción de algún tramo: pulsa las fichas de arriba." };
  const ideal = [masBarato(50), masBarato(200), masBarato(550)];
  const mal = z.findIndex((v, k) => v !== ideal[k]);
  if (mal === 0) return { ok: false, message: "Para muy pocas unidades conviene no tener costes fijos: mira qué recta está más abajo a la izquierda." };
  if (mal === 1) return { ok: false, message: "En el tramo central, mira qué recta queda por debajo de las otras dos." };
  if (mal === 2) return { ok: false, message: "Para muchas unidades conviene el menor coste variable: la recta que menos sube." };
  if (a !== 100) return { ok: false, message: "La primera raya tiene que ir donde se cortan comprar y taller: 10 · Q = 600 + 4 · Q." };
  if (b !== 400) return { ok: false, message: "La segunda raya tiene que ir donde se cortan taller y robot: 600 + 4 · Q = 1800 + Q." };
  return { ok: true, message: "Eso es: hasta 100 unidades, comprar; de 100 a 400, el taller; por encima, el robot. Manda siempre la recta más baja." };
}

// ── 6. De menos a más volumen ────────────────────────────────────────────
export const PRODUCTOS_6 = ["Un puente", "Un traje a medida", "300 sillas de un modelo", "Coches en una cadena", "Gasolina de una refinería"] as const;
export const SISTEMAS_6 = ["por proyecto", "artesanal", "por lotes", "en masa", "continua"] as const;
export const INICIAL_6 = [3, 1, 4, 0, 2] as const;
export function checkR6(orden: readonly number[]): Check {
  const mal = orden.findIndex((v, k) => k > 0 && v < orden[k - 1]!);
  if (mal < 0) return { ok: true, message: "Eso es: por proyecto, artesanal, por lotes, en masa y continua. Al bajar crece el volumen y se pierde variedad." };
  const [arriba, abajo] = [orden[mal - 1]!, orden[mal]!];
  return { ok: false, message: `«${PRODUCTOS_6[abajo]}» es producción ${SISTEMAS_6[abajo]}, y «${PRODUCTOS_6[arriba]}», ${SISTEMAS_6[arriba]}: están cambiados.` };
}

// ── 7. Tirar de la producción ────────────────────────────────────────────
export const PUESTOS_7 = ["Cortar", "Coser", "Planchar"] as const;
/** `k[i]`: camisas en el contenedor de salida del puesto i; `exceso`: alguna vez hubo dos en un contenedor. */
export type S7 = { k: number[]; servidas: number; exceso: boolean };
export const INICIAL_7: S7 = { k: [1, 1, 1], servidas: 0, exceso: false };
export const PEDIDOS_7 = 3;
/** Acción 0, 1 o 2: trabaja ese puesto. Acción 3: el cliente se lleva una camisa. Sin material no pasa nada. */
export function accion7(s: S7, a: number): S7 {
  const k = [...s.k];
  if (a === 3) {
    if (k[2] === 0 || s.servidas >= PEDIDOS_7) return s;
    k[2]! -= 1;
    return { ...s, k, servidas: s.servidas + 1 };
  }
  if (a > 0) {
    if (k[a - 1] === 0) return s;
    k[a - 1]! -= 1;
  }
  if (k[a]! >= 3) return s;
  k[a]! += 1;
  return { ...s, k, exceso: s.exceso || k[a]! > 1 };
}
export function checkR7({ k, servidas, exceso }: S7): Check {
  if (exceso) return { ok: false, message: "En algún contenedor ha habido dos camisas: se produjo sin que nadie la pidiera. Pulsa «vaciar» y espera a que haya un hueco." };
  if (servidas < PEDIDOS_7) return { ok: false, message: `Has servido ${servidas} de ${PEDIDOS_7} pedidos. Quien empieza es el cliente: al llevarse una camisa deja un hueco.` };
  const hueco = k.lastIndexOf(0);
  if (hueco >= 0) return { ok: false, message: `Los tres pedidos están servidos, pero el contenedor de «${PUESTOS_7[hueco]}» está vacío: ese hueco es la orden de reponer.` };
  return { ok: true, message: "Eso es: el pedido va del cliente hacia atrás, cada hueco autoriza a producir una camisa y nunca sobra ninguna." };
}

// ── 8. Una célula en U ───────────────────────────────────────────────────
export const MAQUINAS_8 = ["Cortar", "Doblar", "Taladrar", "Soldar", "Pintar", "Revisar"] as const;
/** `orden[h]`: máquina que está en el hueco h. Los huecos se numeran siguiendo la U, desde la entrada. */
export const INICIAL_8 = [0, 4, 2, 5, 1, 3] as const;
export const intercambia = (orden: readonly number[], a: number, b: number) => orden.map((v, k) => (k === a ? orden[b]! : k === b ? orden[a]! : v));
export function checkR8(orden: readonly number[]): Check {
  const mal = orden.findIndex((v, k) => v !== k);
  if (mal < 0) return { ok: true, message: "Eso es: la pieza recorre la U sin retroceder, y la entrada y la salida quedan juntas: una persona atiende varias máquinas." };
  if (mal === 0) return { ok: false, message: "Junto a la entrada tiene que estar la primera operación: cortar." };
  return { ok: false, message: `Hasta «${MAQUINAS_8[mal - 1]}» va bien. La máquina siguiente en la U tiene que ser «${MAQUINAS_8[mal]}».` };
}
