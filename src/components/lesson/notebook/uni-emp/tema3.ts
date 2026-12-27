/**
 * Empresa; Tema 3 (Entorno y estrategia): datos y corrección de los retos de las 7 lecciones. Cada fallo da una pista
 * concreta. Los nombres de las fichas son los que se leen en el dibujo.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones } from "../uni-inf/tema4";
import { NADA, siguiente } from "../uni-inf/tema5";

export { NADA, renglones, siguiente };

// ── 1. Dentro, en el sector o en el entorno general ──────────────────────
export const ZONAS_1 = ["Entorno general", "Entorno específico", "Dentro de la empresa"] as const;
export const HECHOS_1 = [
  { l: ["suben los", "intereses"], t: "banco", z: 0, pista: "un crédito más caro lo pagan empresas de cualquier sector." },
  { l: ["llega otro", "rival"], t: "fabrica", z: 1, pista: "un competidor nuevo solo afecta a quien vende lo mismo." },
  { l: ["máquinas", "viejas"], t: "maquina", z: 2, pista: "las máquinas son suyas y puede cambiarlas: no es entorno." },
  { l: ["nueva ley", "laboral"], t: "estado", z: 0, pista: "la ley laboral obliga a todas las empresas del país." },
  { l: ["proveedor", "más caro"], t: "camion", z: 1, pista: "los proveedores de piezas de bicicleta son cosa de su sector, y están fuera de la empresa." },
  { l: ["más gente", "mayor"], t: "familia", z: 0, pista: "la edad de la población cambia lo que se vende en todos los sectores." },
] as const;
export const INICIAL_1 = HECHOS_1.map(() => 2);
export function checkR1(z: readonly number[]): Check {
  const mal = HECHOS_1.findIndex((h, k) => h.z !== z[k]);
  if (mal < 0) return { ok: true, message: "Eso es: lo general toca a todas las empresas; lo específico, a las de su sector; lo de dentro lo decide ella." };
  return { ok: false, message: `Revisa «${HECHOS_1[mal]!.l.join(" ")}»: ${HECHOS_1[mal]!.pista}` };
}

// ── 2. Las cinco fuerzas ─────────────────────────────────────────────────
export const FUERZAS_2 = ["Competidores potenciales", "Proveedores", "Rivalidad", "Clientes", "Sustitutivos"] as const;
/** En el mismo orden que las fuerzas. */
export const CASOS_2 = [
  { l: ["una cadena busca", "local en el barrio"], pista: "esa cadena todavía no vende allí, pero podría entrar." },
  { l: ["el único molino", "sube la harina"], pista: "el molino le vende a ella: está antes en la cadena." },
  { l: ["la pizzería vecina", "baja los precios"], pista: "la pizzería vecina ya vende lo mismo en el mismo barrio." },
  { l: ["un hotel grande", "exige rebaja"], pista: "el hotel le compra a ella." },
  { l: ["la gente cena", "platos preparados"], pista: "quitan el hambre igual, pero no son una pizzería: es otro producto para la misma necesidad." },
] as const;
/** Orden en que salen los casos al pulsar (−1 es el hueco vacío). */
export const RUEDA_2 = [-1, 2, 4, 0, 3, 1] as const;
export function checkR2(h: readonly number[]): Check {
  if (h.includes(-1)) return { ok: false, message: "Quedan huecos vacíos: pulsa cada uno hasta que salga un caso." };
  const rep = h.findIndex((v, k) => h.indexOf(v) !== k);
  if (rep >= 0) return { ok: false, message: `«${CASOS_2[h[rep]!]!.l.join(" ")}» está en dos sitios. Cada caso va en una sola fuerza.` };
  const mal = h.findIndex((v, k) => v !== k);
  if (mal < 0) return { ok: true, message: "Eso es: tres fuerzas compiten por la venta, y dos, por quedarse con el margen." };
  return { ok: false, message: `Revisa «${CASOS_2[h[mal]!]!.l.join(" ")}»: ${CASOS_2[h[mal]!]!.pista}` };
}

// ── 3. La escala mínima para entrar ──────────────────────────────────────
/** Miles de euros al año, euros por unidad y euros de precio. Las cantidades van en miles de unidades. */
export const PLANTA_3 = { fijo: 60, variable: 8, precio: 14, min: 2, max: 20 } as const;
export const costeMedio = (miles: number) => PLANTA_3.fijo / miles + PLANTA_3.variable;
export const TIPOS_3 = [NADA, "legal", "económica", "de salida"] as const;
export type R3 = { q: number; tipo: string };
export const INICIAL_3: R3 = { q: 4, tipo: NADA };
export function checkR3(s: R3): Check {
  if (costeMedio(s.q) > PLANTA_3.precio) return { ok: false, message: "Cada unidad le cuesta más de los 14 € a los que se vende: así pierde dinero. Tiene que producir más." };
  if (costeMedio(s.q) < PLANTA_3.precio) return { ok: false, message: "Con tantas unidades ya gana. Se pide la cantidad mínima: la que iguala el coste con el precio." };
  if (s.tipo === NADA) return { ok: false, message: "La cantidad está bien. Falta decir de qué tipo es esta barrera." };
  if (s.tipo === "legal") return { ok: false, message: "La cantidad está bien, pero ninguna norma le prohíbe entrar: lo que lo frena es el coste." };
  if (s.tipo === "de salida") return { ok: false, message: "La cantidad está bien, pero la empresa todavía está fuera: el problema es entrar." };
  return { ok: true, message: "Eso es: si no vende 10 000 unidades al año, no puede igualar el precio. Es una economía de escala." };
}

// ── 4. La matriz DAFO ────────────────────────────────────────────────────
export const CASILLAS_4 = ["Debilidades", "Amenazas", "Fortalezas", "Oportunidades"] as const;
export const FICHAS_4 = [
  { t: "abre un súper enfrente", c: 1, pista: "viene de fuera y le perjudica." },
  { t: "receta propia de pan", c: 2, pista: "es suya y le da ventaja." },
  { t: "un solo horno, y viejo", c: 0, pista: "es suyo y le perjudica." },
  { t: "moda del pan artesano", c: 3, pista: "la moda viene de fuera y le conviene." },
  { t: "clientela fiel", c: 2, pista: "se la ha ganado ella y le da ventaja." },
  { t: "sube el precio de la luz", c: 1, pista: "no lo decide ella y le perjudica." },
  { t: "ayudas para hornos nuevos", c: 3, pista: "las da el Estado: vienen de fuera y le convienen." },
  { t: "no vende por Internet", c: 0, pista: "depende de ella y la deja atrás." },
] as const;
export const INICIAL_4 = FICHAS_4.map(() => -1);
export function checkR4(c: readonly number[]): Check {
  if (c.includes(-1)) return { ok: false, message: "Quedan fichas sin colocar: elige una y pulsa su casilla." };
  const mal = FICHAS_4.findIndex((f, k) => f.c !== c[k]);
  if (mal < 0) return { ok: true, message: "Eso es: a la izquierda, lo que depende de ella; a la derecha, lo que le viene de fuera." };
  return { ok: false, message: `Revisa «${FICHAS_4[mal]!.t}»: ${FICHAS_4[mal]!.pista}` };
}

// ── 5. La cadena del algodón a la tienda ─────────────────────────────────
export const CADENA_5 = [
  { n: "algodón", t: "campo" },
  { n: "tela", t: "maquina" },
  { n: "ropa", t: "fabrica" },
  { n: "reparto", t: "camion" },
  { n: "tienda", t: "tienda" },
] as const;
export const BASE_5 = 2;
export const TIPOS_5 = [NADA, "total", "parcial"] as const;
export type R5 = { ini: number; fin: number; tipo: string };
export const INICIAL_5: R5 = { ini: BASE_5, fin: BASE_5, tipo: NADA };
/** Pulsar una fase estira la empresa hasta ella o, si ya es suya, la suelta. La fase de partida no se suelta. */
export function estira({ ini, fin }: { ini: number; fin: number }, k: number) {
  if (k < ini) return { ini: k, fin };
  if (k > fin) return { ini, fin: k };
  if (k < BASE_5) return { ini: k + 1, fin };
  if (k > BASE_5) return { ini, fin: k - 1 };
  return { ini, fin };
}
export function checkR5(s: R5): Check {
  if (s.ini > 1) return { ok: false, message: "Quiere tejer su propia tela: tiene que crecer hacia atrás, hacia el proveedor." };
  if (s.ini < 1) return { ok: false, message: "No quiere depender de las cosechas: el algodón lo sigue comprando fuera." };
  if (s.fin < 4) return { ok: false, message: "Quiere vender ella misma al público: tiene que crecer hacia delante, hasta la tienda." };
  if (s.tipo === NADA) return { ok: false, message: "La cadena está bien. Falta decir si la integración es total o parcial." };
  if (s.tipo === "total") return { ok: false, message: "La cadena está bien, pero el algodón sigue fuera: no controla todas las fases." };
  return { ok: true, message: "Eso es: hacia atrás, la tela; hacia delante, el reparto y la tienda. Como falta el algodón, es parcial." };
}

// ── 6. Los tres ejes ─────────────────────────────────────────────────────
export const RELACION_6 = [NADA, "relacionada", "no relacionada"] as const;
export const VIA_6 = [NADA, "interno", "externo", "acuerdo"] as const;
/** Cada eje vale 0 (cerca del origen) o 1 (lejos). */
export type R6 = { producto: number; vertical: number; paises: number; relacion: string; via: string };
export const INICIAL_6: R6 = { producto: 0, vertical: 0, paises: 0, relacion: NADA, via: NADA };
export function checkR6(s: R6): Check {
  if (!s.producto) return { ok: false, message: "Pasa de un producto a tres: en el eje de productos deja de ser especialista." };
  if (!s.paises) return { ok: false, message: "Va a fabricar en otro continente: en el eje de países deja de ser local." };
  if (s.vertical) return { ok: false, message: "El acero y los motores los sigue comprando fuera: en ese eje no se mueve." };
  if (s.relacion !== "relacionada") return { ok: false, message: s.relacion === NADA ? "Los ejes están bien. Falta el tipo de diversificación." : "Los hornos y las lavadoras comparten técnica y clientes con las neveras: hay relación." };
  if (s.via === "interno") return { ok: false, message: "La planta no la pone ella sola: la paga a medias con un socio." };
  if (s.via === "externo") return { ok: false, message: "No compra al socio ni se fusiona con él: los dos siguen existiendo por separado." };
  if (s.via !== "acuerdo") return { ok: false, message: "Falta decir cómo crece: ¿sola, comprando otra empresa o con un acuerdo?" };
  return { ok: true, message: "Eso es: crece en productos y en países, no en la vertical. La sociedad a medias es una empresa conjunta." };
}

// ── 7. La ficha de dos empresas ──────────────────────────────────────────
export const FILAS_7 = [
  { n: "Estrategia", v: [NADA, "diferenciación", "costes"] },
  { n: "Precio", v: [NADA, "más alto", "más bajo"] },
  { n: "Innovación", v: [NADA, "de producto", "de proceso"] },
  { n: "Riesgo", v: [NADA, "ser rígida", "que la imiten"] },
] as const;
export const EMPRESAS_7 = ["Tornillos", "Bicicletas"] as const;
/** Por empresa: tornillos corrientes en masa y bicicletas a medida. */
export const SOLUCION_7 = [
  ["costes", "más bajo", "de proceso", "ser rígida"],
  ["diferenciación", "más alto", "de producto", "que la imiten"],
] as const;
const PISTAS_7 = [
  ["sus tornillos son iguales que los demás: solo puede ganar por coste.", "con tornillos iguales, el cliente elige el más barato.", "necesita fabricar lo mismo con menos coste.", "una fábrica pensada para un solo producto cambia mal si cambia la demanda."],
  ["cada bicicleta es única: compite por ser distinta.", "quien quiere una bicicleta a su medida acepta pagar más.", "necesita ofrecer algo que las demás no tengan.", "si otra copia su bicicleta, deja de ser única."],
] as const;
export function checkR7(f: readonly (readonly string[])[]): Check {
  if (f.some((c) => c.includes(NADA))) return { ok: false, message: "Quedan huecos en la ficha: pulsa cada uno hasta que salga un valor." };
  for (let e = 0; e < 2; e += 1) {
    const k = SOLUCION_7[e]!.findIndex((v, i) => v !== f[e]![i]);
    if (k >= 0) return { ok: false, message: `${EMPRESAS_7[e]}; ${FILAS_7[k]!.n.toLowerCase()}: ${PISTAS_7[e]![k]}` };
  }
  return { ok: true, message: "Eso es: costes con innovación de proceso; diferenciación con innovación de producto." };
}
