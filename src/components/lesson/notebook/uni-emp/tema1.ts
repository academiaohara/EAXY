/**
 * Empresa; Tema 1 (Organización de la actividad económica): mercados de ejemplo y corrección de los retos de las 8
 * lecciones. En las gráficas el precio va en vertical y la cantidad en horizontal, como en economía.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones, siguiente } from "../uni-inf/tema5";

export { renglones, siguiente };
export type { Check };
export const NADA = "—";

/** Curva lineal: cantidad = k + m·precio. Demanda con m negativa; oferta con m positiva. */
export type CurvaQ = { k: number; m: number };
export const cantidad = (c: CurvaQ, p: number) => c.k + c.m * p;
/** Precio y cantidad donde se cortan demanda y oferta. */
export function equilibrio(d: CurvaQ, o: CurvaQ) {
  const p = (d.k - o.k) / (o.m - d.m);
  return { p, q: cantidad(d, p) };
}
/** Lo que se ofrece menos lo que se pide: positivo, excedente; negativo, escasez. */
export const exceso = (d: CurvaQ, o: CurvaQ, p: number) => cantidad(o, p) - cantidad(d, p);

/** Mercado de bocadillos de la teoría: Q_d = 2R − 10P + 5P_B − 10P_C con R = 50, P_B = 8, P_C = 2; Q_o = 20P − 5C con C = 6. */
export const DEM: CurvaQ = { k: 120, m: -10 };
export const OFE: CurvaQ = { k: -30, m: 20 };

// ── 1. Repartir ocho horas de taller ─────────────────────────────────────
export const POR_HORA_1 = { sillas: 3, mesas: 2 } as const;
export const PEDIDO_1 = 15;
export const COSTES_1 = ["?", "15 sillas", "6 mesas", "10 mesas", "16 mesas"] as const;
/** `sillas[k]`: si la hora k se dedica a sillas (si no, a mesas). */
export type R1 = { sillas: boolean[]; coste: string };
export const INICIAL_1: R1 = { sillas: Array(8).fill(false), coste: "?" };
export function checkR1({ sillas, coste }: R1): Check {
  const h = sillas.filter(Boolean).length;
  const s = h * POR_HORA_1.sillas;
  if (s < PEDIDO_1) return { ok: false, message: `Con ${h === 1 ? "1 hora salen" : `${h} horas salen`} ${s} sillas, y el pedido es de ${PEDIDO_1}.` };
  if (s > PEDIDO_1) return { ok: false, message: `Salen ${s} sillas: sobran. Cada hora de más en sillas quita 2 mesas.` };
  if (coste === "?") return { ok: false, message: "El reparto está bien. Falta decir a cuántas mesas renuncia el taller por servir el pedido." };
  if (coste === "15 sillas") return { ok: false, message: "Las 15 sillas son lo que se obtiene. El coste de oportunidad es lo que se deja de hacer." };
  if (coste === "6 mesas") return { ok: false, message: "Esas 6 mesas sí se fabrican. Busca las que se habrían hecho en las 5 horas de las sillas." };
  if (coste === "16 mesas") return { ok: false, message: "16 son las mesas de las 8 horas. El pedido solo ocupa 5." };
  return { ok: true, message: "Eso es: 5 horas para las sillas y 3 para mesas. Esas 5 horas habrían dado 10 mesas: ese es el coste de oportunidad." };
}

// ── 2. El flujo circular ─────────────────────────────────────────────────
export const FLUJOS_2 = [NADA, "salarios y rentas", "bienes y servicios", "trabajo y capital", "gasto en compras"] as const;
export const HUECOS_2 = ["bienes, de empresas a familias", "bienes, de familias a empresas", "factores, de familias a empresas", "factores, de empresas a familias"] as const;
export const SOLUCION_2 = ["bienes y servicios", "gasto en compras", "trabajo y capital", "salarios y rentas"] as const;
export function checkR2(f: readonly string[]): Check {
  if (f.includes(NADA)) return { ok: false, message: "Quedan flechas sin nombre: pulsa cada hueco hasta que salga lo que viaja por ella." };
  if (new Set(f).size < 4) return { ok: false, message: "Hay un flujo repetido: por cada flecha viaja una cosa distinta." };
  if (f[0] === SOLUCION_2[1] && f[1] === SOLUCION_2[0]) return { ok: false, message: "En el mercado de bienes están al revés: el producto sale de la empresa y el dinero, de la familia." };
  if (f[2] === SOLUCION_2[3] && f[3] === SOLUCION_2[2]) return { ok: false, message: "En el mercado de factores están al revés: el trabajo sale de la familia y el salario, de la empresa." };
  const mal = SOLUCION_2.findIndex((v, k) => v !== f[k]);
  if (mal < 0) return { ok: true, message: "Eso es: en cada mercado, lo real va en un sentido y el dinero, en el contrario." };
  return { ok: false, message: `Revisa la flecha del mercado de ${HUECOS_2[mal]}: por ahí no van ${f[mal] === "gasto en compras" ? "los gastos en compras" : f[mal] === "trabajo y capital" ? "el trabajo ni el capital" : `los ${f[mal]}`}.` };
}

// ── 3. Dibujar las dos curvas ────────────────────────────────────────────
/** Q_d = 3R − 20P + 10P_B con R = 40 y P_B = 4; Q_o = 20P − 10C con C = 4. */
export const DEM_3: CurvaQ = { k: 160, m: -20 };
export const OFE_3: CurvaQ = { k: -40, m: 20 };
/** Cortes de la demanda (`dp` en el eje P, `dq` en el eje Q), y precios de la oferta con Q = 0 y Q = 120. */
export type R3 = { dp: number; dq: number; o0: number; o1: number };
export const INICIAL_3: R3 = { dp: 10, dq: 80, o0: 5, o1: 6 };
export function checkR3({ dp, dq, o0, o1 }: R3): Check {
  if (dq === 120) return { ok: false, message: "Falta sumar el término del otro precio: 3 · 40 son 120, y además está 10 · 4." };
  if (dq !== 160) return { ok: false, message: `Con precio 0 se pedirían ${dq} unidades según tu recta. Sustituye P = 0 en la función: 3 · 40 + 10 · 4.` };
  if (dp !== 8) return { ok: false, message: `El corte con Q está bien. Según tu recta nadie compra a ${dp} €: busca el precio que hace 160 − 20 · P = 0.` };
  if (o0 !== 2) return { ok: false, message: `La demanda está bien. A ${o0} €, la oferta vale ${20 * o0 - 40 < 0 ? "menos que 0" : 20 * o0 - 40}, no 0: busca el precio que hace 20 · P − 40 = 0.`.replace("-", "−") };
  if (o1 !== 8) return { ok: false, message: `La oferta empieza bien. Falta su inclinación: ¿a qué precio se ofrecen 120? A ${o1} € se ofrecen ${20 * o1 - 40}.`.replace("-", "−") };
  return { ok: true, message: "Eso es: la demanda, 160 − 20 · P, baja, y la oferta, 20 · P − 40, sube. Con dos puntos basta para cada recta." };
}

// ── 4. Precio de equilibrio y precio con excedente ───────────────────────
export const DEM_4: CurvaQ = { k: 100, m: -5 };
export const OFE_4: CurvaQ = { k: -20, m: 10 };
export type R4 = { pe: number; pf: number };
export const INICIAL_4: R4 = { pe: 4, pf: 6 };
export function checkR4({ pe, pf }: R4): Check {
  const d = exceso(DEM_4, OFE_4, pe);
  if (d < 0) return { ok: false, message: `Con el precio morado a ${pe} € se piden ${cantidad(DEM_4, pe)} y se ofrecen ${cantidad(OFE_4, pe)}: hay escasez, y el precio tiende a subir.` };
  if (d > 0) return { ok: false, message: `Con el precio morado a ${pe} € se ofrecen ${cantidad(OFE_4, pe)} y solo se piden ${cantidad(DEM_4, pe)}: hay excedente, y el precio tiende a bajar.` };
  const f = exceso(DEM_4, OFE_4, pf);
  if (f === -30) return { ok: false, message: "Hay 30 de diferencia, pero al revés: a ese precio faltan unidades. Para que sobren hay que ir por encima del equilibrio." };
  if (f < 0) return { ok: false, message: `El equilibrio está bien. Con el precio naranja a ${pf} € faltan ${-f} unidades; tienen que sobrar 30.` };
  if (f !== 30) return { ok: false, message: `El equilibrio está bien. Con el precio naranja a ${pf} € sobran ${f}, y tienen que sobrar 30.` };
  return { ok: true, message: "Eso es: a 8 € se piden y se ofrecen 60. A 10 € se ofrecen 80 y se piden 50: sobran 30." };
}

// ── 5. Qué curva se mueve y hacia dónde ──────────────────────────────────
export type Suceso = { t: string; curva: 0 | 1; dir: -1 | 1; pista: string };
export const SUCESOS_5: readonly Suceso[] = [
  { t: "El café en grano sube de precio", curva: 1, dir: -1, pista: "es un coste de quien vende: producir cada taza sale más caro." },
  { t: "Tomar café se pone de moda", curva: 0, dir: 1, pista: "cambian los gustos de quien compra, no los costes." },
  { t: "El té, su sustitutivo, baja de precio", curva: 0, dir: -1, pista: "parte de los clientes se pasa al té, que ahora es más barato." },
  { t: "Una máquina nueva hace café más barato", curva: 1, dir: 1, pista: "es una mejora de la tecnología: al mismo precio, compensa ofrecer más." },
];
/** `mov[k]` = [demanda, oferta] del suceso k: −1 izquierda, 0 quieta, 1 derecha. `k` es el suceso que se ve. */
export type R5 = { mov: [number, number][]; k: number };
export const INICIAL_5: R5 = { mov: SUCESOS_5.map(() => [0, 0]), k: 0 };
export function checkR5(mov: readonly (readonly number[])[]): Check {
  const quieto = mov.findIndex(([d, o]) => d === 0 && o === 0);
  if (quieto >= 0) return { ok: false, message: `En el suceso ${quieto + 1} no se ha movido ninguna curva.` };
  for (let k = 0; k < SUCESOS_5.length; k += 1) {
    const s = SUCESOS_5[k]!;
    const m = mov[k]!;
    if (m[0] !== 0 && m[1] !== 0) return { ok: false, message: `En el suceso ${k + 1} se han movido las dos curvas, y solo cambia una: ${s.pista}` };
    if (m[s.curva] === 0) return { ok: false, message: `Suceso ${k + 1}: esa no es la curva. Fíjate: ${s.pista}` };
    if (m[s.curva] !== s.dir) return { ok: false, message: `Suceso ${k + 1}: la curva es esa, pero va hacia el otro lado: ${s.pista}` };
  }
  return { ok: true, message: "Eso es: los gustos y los otros precios mueven la demanda; los costes y la tecnología, la oferta." };
}

// ── 6. Cada caso en su mercado ───────────────────────────────────────────
export const MERCADOS_6 = ["Competencia perfecta", "Monopolio", "Oligopolio", "Competencia monopolística"] as const;
export const CASOS_6 = [
  { n: "Trigo", sub: "miles de granjas", c: 0, pista: "miles de granjas venden el mismo grano, y ninguna fija el precio." },
  { n: "Agua del grifo", sub: "una sola red", c: 1, pista: "en cada ciudad llega por una única red de tuberías." },
  { n: "Telefonía móvil", sub: "cuatro redes", c: 2, pista: "son pocas empresas, y cada una vigila los precios de las otras." },
  { n: "Peluquerías", sub: "una en cada calle", c: 3, pista: "hay muchas, pero cada una tiene su estilo y su clientela." },
  { n: "Fármaco nuevo", sub: "con patente", c: 1, pista: "la patente impide que otro lo fabrique: hay un solo vendedor." },
  { n: "Restaurantes", sub: "cartas distintas", c: 3, pista: "hay muchos y abrir otro es fácil, pero no venden lo mismo." },
] as const;
/** `z[k]`: mercado del caso k, o −1 si sigue sin colocar. `sel`: caso elegido, o −1. */
export type R6 = { z: number[]; sel: number };
export const INICIAL_6: R6 = { z: CASOS_6.map(() => -1), sel: -1 };
export function checkR6(z: readonly number[]): Check {
  if (z.includes(-1)) return { ok: false, message: "Quedan casos sin colocar: pulsa uno y después el mercado al que pertenece." };
  const mal = CASOS_6.findIndex((c, k) => c.c !== z[k]);
  if (mal >= 0) return { ok: false, message: `Revisa «${CASOS_6[mal]!.n}»: ${CASOS_6[mal]!.pista}` };
  return { ok: true, message: "Eso es: primero cuántos venden; si son muchos, si el producto es igual o diferenciado." };
}

// ── 7. Piezas del PIB y del PNN ──────────────────────────────────────────
/** Celdas: nacional en el país, nacional fuera, extranjera en el país, extranjera fuera. */
export const CELDAS_7 = [
  { n: "nacional, en el país", v: 30, c: 18, d: 2 },
  { n: "nacional, fuera", v: 16, c: 9, d: 1 },
  { n: "extranjera, en el país", v: 20, c: 11, d: 3 },
  { n: "extranjera, fuera", v: 25, c: 10, d: 4 },
] as const;
/** Cada lista tiene 8 fichas: valor añadido y depreciación de cada celda, en ese orden. */
export type R7 = { pib: boolean[]; pnn: boolean[]; ver: "pib" | "pnn" };
export const INICIAL_7: R7 = { pib: Array(8).fill(false), pnn: Array(8).fill(false), ver: "pib" };
export const total7 = (f: readonly boolean[]) => CELDAS_7.reduce((s, c, k) => s + (f[2 * k] ? c.v - c.c : 0) - (f[2 * k + 1] ? c.d : 0), 0);
export function checkR7({ pib, pnn }: Pick<R7, "pib" | "pnn">): Check {
  if (!pib.some(Boolean)) return { ok: false, message: "El PIB está vacío: pulsa las fichas que entran en él." };
  if (pib.some((v, k) => k % 2 === 1 && v)) return { ok: false, message: "En el PIB sobra alguna depreciación: es bruto, y no se resta." };
  if (pib[2] || pib[6]) return { ok: false, message: "En el PIB hay algo producido fuera: solo cuenta lo que se produce dentro del país." };
  if (!pib[0] || !pib[4]) return { ok: false, message: `Al PIB le falta la empresa ${pib[0] ? "extranjera" : "nacional"} que produce en el país: da igual de dónde sea.` };
  if (!pnn.some(Boolean)) return { ok: false, message: "El PIB está bien: 12 + 9 = 21. Pulsa ahora «PNN» y elige sus fichas." };
  if ([4, 5, 6, 7].some((k) => pnn[k])) return { ok: false, message: "En el PNN hay algo de la empresa extranjera: solo cuenta la nacional, esté donde esté." };
  if (!pnn[0] || !pnn[2]) return { ok: false, message: "Al PNN le falta valor añadido de la empresa nacional: cuenta lo que produce en el país y lo de fuera." };
  if (!pnn[1] || !pnn[3]) return { ok: false, message: "Eso todavía es bruto. Para que sea neto, resta la depreciación de la empresa nacional en los dos sitios." };
  return { ok: true, message: "Eso es: PIB = 12 + 9 = 21; PNN = 12 + 7 − 2 − 1 = 16. Interior mira el sitio; nacional, el dueño." };
}

// ── 8. Una población con dos tasas ───────────────────────────────────────
export const POBLACION_8 = 20;
/** `oc`: ocupados; `ac`: activos. Van en orden: ocupados, parados e inactivos. */
export type R8 = { oc: number; ac: number };
export const INICIAL_8: R8 = { oc: 10, ac: 12 };
const pct = (v: number) => `${String(Math.round(v * 10) / 10).replace(".", ",")} %`;
export function checkR8({ oc, ac }: R8): Check {
  if (ac !== 15) return { ok: false, message: `Hay ${ac} activos de ${POBLACION_8}: la tasa de actividad es del ${pct((100 * ac) / POBLACION_8)}, y se pide el 75 %. Mueve la segunda línea.` };
  const parados = ac - oc;
  if (parados === 4) return { ok: false, message: "4 parados son el 20 % de las 20 personas, pero la tasa de paro se calcula sobre los 15 activos." };
  if (parados !== 3) return { ok: false, message: `La actividad está bien. Hay ${parados} ${parados === 1 ? "parado" : "parados"} de 15 activos: un ${pct((100 * parados) / 15)}, y se pide el 20 %.` };
  return { ok: true, message: "Eso es: 15 activos de 20 son el 75 %, y 3 parados de 15 activos, el 20 %. Los inactivos no cuentan en la tasa de paro." };
}
