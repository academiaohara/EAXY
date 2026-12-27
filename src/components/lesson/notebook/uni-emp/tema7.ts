/**
 * Empresa; Tema 7 (La dirección de la empresa): datos y corrección de los retos de las 6 lecciones. La cadena de montaje,
 * el organigrama y la recta del salario se corrigen con los números de verdad, no comparando con un dibujo.
 */
import type { Check } from "../uni-inf/tema1";
import { renglones } from "../uni-inf/tema4";

export const NADA = "—";
/** Siguiente valor de una lista, dando la vuelta al llegar al final. */
export const siguiente = <V>(lista: readonly V[], v: V): V => lista[(lista.indexOf(v) + 1) % lista.length]!;

// ── 1. Funciones y niveles ───────────────────────────────────────────────
export const NIVELES = ["Alta dirección", "Mandos intermedios", "Primera línea"] as const;
export const FUNCIONES = ["planificar", "organizar", "dirigir personas", "controlar"] as const;
/** Reparto orientativo del tiempo de cada nivel, en % y en el orden de `FUNCIONES`. */
export const REPARTO: readonly (readonly number[])[] = [
  [30, 35, 20, 15],
  [20, 30, 25, 25],
  [10, 20, 35, 35],
];
/** Orden en que salen los repartos al pulsar; el 0 es el hueco vacío y el resto, `nivel + 1`. */
export const BARRAS_1 = [0, 3, 1, 2] as const;
export const DECISIONES_1 = [NADA, "repartir pedidos entre tiendas", "hacer los turnos de mañana", "abrir tiendas en otro país"] as const;
export const SOLUCION_1 = { barras: [1, 2, 3], decisiones: ["abrir tiendas en otro país", "repartir pedidos entre tiendas", "hacer los turnos de mañana"] } as const;
export function checkR1(barras: readonly number[], decisiones: readonly string[]): Check {
  if (barras.includes(0) || decisiones.includes(NADA)) return { ok: false, message: "Quedan huecos: cada nivel lleva una barra y una decisión." };
  const d = SOLUCION_1.decisiones.findIndex((v, k) => v !== decisiones[k]);
  if (d >= 0) {
    const pista = {
      "abrir tiendas en otro país": "compromete a toda la empresa durante años",
      "repartir pedidos entre tiendas": "convierte el plan general en un programa para su zona",
      "hacer los turnos de mañana": "es rutinaria y se repite cada semana",
    }[decisiones[d]!];
    return { ok: false, message: `Revisa la decisión de ${NIVELES[d]!.toLowerCase()}: «${decisiones[d]}» ${pista}. ¿A qué nivel le toca eso?` };
  }
  const b = SOLUCION_1.barras.findIndex((v, k) => v !== barras[k]);
  if (b >= 0) return { ok: false, message: `Las decisiones están bien. Revisa la barra de ${NIVELES[b]!.toLowerCase()}: cuanto más arriba, más P y menos C.` };
  return { ok: true, message: "Eso es: los tres niveles hacen las cuatro funciones. Arriba pesa más planificar, y abajo, dirigir personas y controlar." };
}

// ── 2. Repartir tareas en una cadena ─────────────────────────────────────
/** Tareas de una lámpara, en el orden en que hay que hacerlas, con sus minutos. */
export const TAREAS_2 = [
  { n: "cortar base", t: 4 },
  { n: "taladrar", t: 2 },
  { n: "montar brazo", t: 3 },
  { n: "poner cable", t: 3 },
  { n: "poner bombilla", t: 2 },
  { n: "embalar", t: 4 },
] as const;
export const RITMO_2 = 6;
export const INICIAL_2 = [0, 0, 0, 0, 0, 0];
export const cargas = (p: readonly number[]) => [0, 1, 2].map((k) => TAREAS_2.reduce((s, t, i) => s + (p[i] === k ? t.t : 0), 0));
export function checkR2(p: readonly number[]): Check {
  const c = cargas(p);
  const vacio = c.indexOf(0);
  if (vacio >= 0) return { ok: false, message: `El puesto ${vacio + 1} no tiene ninguna tarea: esa persona estaría parada.` };
  const atras = p.findIndex((v, i) => i > 0 && v < p[i - 1]!);
  if (atras > 0) return { ok: false, message: `La lámpara volvería hacia atrás: «${TAREAS_2[atras]!.n}» va después de «${TAREAS_2[atras - 1]!.n}» y está en un puesto anterior.` };
  const max = Math.max(...c);
  if (max > RITMO_2) return { ok: false, message: `El puesto ${c.indexOf(max) + 1} tarda ${max} min y marca el ritmo de todos: sale una lámpara cada ${max} min. Pásale tareas a otro.` };
  return { ok: true, message: "Eso es: los tres puestos tardan 6 min y nadie espera a nadie. Sale una lámpara cada 6 min." };
}

// ── 3. Construir un organigrama ──────────────────────────────────────────
/** El 0 es la dirección general, que ya está puesta. */
export const PUESTOS_3 = [
  ["Dirección", "general"],
  ["Ventas", "mesas"],
  ["Finanzas", ""],
  ["Taller", "sillas"],
  ["División", "mesas"],
  ["Ventas", "sillas"],
  ["División", "sillas"],
  ["Taller", "mesas"],
] as const;
export const nombre3 = (k: number) => PUESTOS_3[k]!.join(" ").trim();
export const SOLUCION_3 = [-1, 4, 0, 6, 0, 6, 0, 4] as const;
export const INICIAL_3 = PUESTOS_3.map(() => -1);
export const NIVEL_MAX_3 = 3;
/** Nivel de un puesto (0, la dirección), o −1 si aún no cuelga de ella. */
export function nivel3(jefes: readonly number[], k: number): number {
  let v = 0;
  for (let p = k; p !== 0; p = jefes[p]!) {
    if (p < 0 || v > jefes.length) return -1;
    v += 1;
  }
  return v;
}
/** Cuelga `k` de `jefe`. Si no se puede (jefe sin colocar, círculo o demasiados niveles), deja todo igual. */
export function cuelga(jefes: readonly number[], k: number, jefe: number): number[] {
  if (k === 0 || k === jefe || nivel3(jefes, jefe) < 0) return [...jefes];
  const v = jefes.map((j, i) => (i === k ? jefe : j));
  const puestos = v.map((_, i) => i).filter((i) => i > 0 && v[i]! >= 0);
  return puestos.every((i) => nivel3(v, i) > 0 && nivel3(v, i) <= NIVEL_MAX_3) ? v : [...jefes];
}
export function checkR3(jefes: readonly number[]): Check {
  const suelto = jefes.findIndex((j, k) => k > 0 && j < 0);
  if (suelto > 0) return { ok: false, message: `Falta colocar «${nombre3(suelto)}»: púlsalo y después pulsa a su jefe.` };
  if (jefes[2] !== 0) return { ok: false, message: "Finanzas es común a toda la empresa: no puede depender de una división." };
  if (jefes[4] !== 0 || jefes[6] !== 0) return { ok: false, message: "Las dos divisiones están al mismo nivel y dependen de la dirección general." };
  const mal = jefes.findIndex((j, k) => j !== SOLUCION_3[k]);
  if (mal > 0) return { ok: false, message: jefes[mal] === 0 ? `«${nombre3(mal)}» no llega a la dirección: cada división tiene su taller y sus ventas.` : `«${nombre3(mal)}» cuelga de «${nombre3(jefes[mal]!)}», y ese no es su producto o no es su jefe.` };
  return { ok: true, message: "Eso es una estructura mixta: Finanzas se agrupa por función, y el resto, por producto." };
}

// ── 4. Relaciones informales ─────────────────────────────────────────────
export const GENTE_4 = [
  { id: "rosa", n: "Rosa", x: 240, y: 22 },
  { id: "ivan", n: "Iván", x: 120, y: 112, padre: "rosa" },
  { id: "mar", n: "Mar", x: 360, y: 112, padre: "rosa" },
  { id: "ana", n: "Ana", x: 62, y: 202, padre: "ivan" },
  { id: "luis", n: "Luis", x: 178, y: 202, padre: "ivan" },
  { id: "leo", n: "Leo", x: 302, y: 202, padre: "mar" },
  { id: "sol", n: "Sol", x: 418, y: 202, padre: "mar" },
] as const;
/** Pareja sin orden: «ana-leo». */
export const pareja = (a: string, b: string) => {
  const i = (id: string) => GENTE_4.findIndex((g) => g.id === id);
  return i(a) < i(b) ? `${a}-${b}` : `${b}-${a}`;
};
export const PAREJAS_4 = GENTE_4.flatMap((a, i) => GENTE_4.slice(i + 1).map((b) => `${a.id}-${b.id}`));
export const SOLUCION_4 = ["rosa-sol", "ana-leo", "luis-sol"] as const;
export function checkR4(l: readonly string[]): Check {
  const nombres = (p: string) => p.split("-").map((id) => GENTE_4.find((g) => g.id === id)!.n).join(" y ");
  if (l.length === 0) return { ok: false, message: "Aún no hay ninguna relación informal: pulsa a una persona y después a la otra." };
  const formal = l.find((p) => GENTE_4.some((g) => "padre" in g && p === pareja(g.id, g.padre)));
  if (formal) return { ok: false, message: `La relación de ${nombres(formal)} ya está en el organigrama: es de jefe a subordinado, así que es formal.` };
  const sobra = l.find((p) => !(SOLUCION_4 as readonly string[]).includes(p));
  if (sobra) return { ok: false, message: `Ninguna frase dice que ${nombres(sobra)} se relacionen por su cuenta. Vuelve a leerlas.` };
  if (l.length < SOLUCION_4.length) return { ok: false, message: `Van ${l.length} de 3. Busca otra frase en la que dos personas se traten sin que lo mande el organigrama.` };
  return { ok: true, message: "Eso es: tres relaciones que ayudan a trabajar y que no salen en el organigrama. Las otras dos frases son relaciones formales." };
}

// ── 5. Dianas: fiabilidad y validez ──────────────────────────────────────
/** Casilla de la diana, de 0 a 24, en una cuadrícula 5 × 5 con el centro en la 12. */
export const casilla = (k: number) => ({ x: (k % 5) - 2, y: Math.floor(k / 5) - 2 });
/** Separación máxima entre impactos y distancia de su centro al centro de la diana, en casillas. */
export function medidas(tiros: readonly number[]) {
  const p = tiros.map(casilla);
  const separa = Math.max(0, ...p.flatMap((a) => p.map((b) => Math.hypot(a.x - b.x, a.y - b.y))));
  const desvio = Math.hypot(p.reduce((s, a) => s + a.x, 0) / (p.length || 1), p.reduce((s, a) => s + a.y, 0) / (p.length || 1));
  return { separa, desvio };
}
export const TIROS_5 = 4;
export const fiable = (t: readonly number[]) => medidas(t).separa <= 2.3;
export const valida = (t: readonly number[]) => medidas(t).desvio < 1;
export const lejos = (t: readonly number[]) => medidas(t).desvio >= 1.4;
export type R5 = [number[], number[]];
export const INICIAL_5: R5 = [[], []];
export function checkR5(d: R5): Check {
  const n = d.findIndex((t) => t.length !== TIROS_5);
  if (n >= 0) return { ok: false, message: `La diana ${n + 1} tiene ${d[n]!.length} de 4 impactos: cada uno es una vez que se pasa la prueba a la misma persona.` };
  if (!fiable(d[0])) return { ok: false, message: "En la diana 1 los impactos están separados: la prueba daría cada vez un resultado distinto, y se pide que sea fiable." };
  if (valida(d[0])) return { ok: false, message: "La diana 1 acierta en el centro, así que mide lo que hay que medir. Se pide que no sea válida." };
  if (!lejos(d[0])) return { ok: false, message: "En la diana 1, aleja un poco más el grupo del centro, para que se vea que falla." };
  if (!fiable(d[1])) return { ok: false, message: "En la diana 2 los impactos están separados: aunque caigan alrededor del centro, la prueba no es fiable." };
  if (!valida(d[1])) return { ok: false, message: "La diana 2 agrupa los impactos, pero lejos del centro: mide siempre lo mismo, y no lo que pide el puesto." };
  return { ok: true, message: "Eso es: fiable quiere decir impactos juntos, y válida, que además caen en lo que importa para el puesto." };
}

// ── 6. Sueldo fijo más comisión ──────────────────────────────────────────
export const FIJOS_6 = [1300, 1400, 1500, 1600, 1700, 1800] as const;
export const COMISIONES_6 = [0, 1, 2, 3, 4, 5] as const;
export type R6 = { f: number; c: number };
export const INICIAL_6: R6 = { f: 1700, c: 1 };
/** Lo que se tiene que cobrar: ventas en miles de euros y salario en euros. */
export const METAS_6 = [{ v: 10, s: 1700 }, { v: 30, s: 2300 }] as const;
/** Salario con un fijo `f`, una comisión del `c` % y unas ventas de `v` miles de euros. */
export const salario = (f: number, c: number, v: number) => f + c * 10 * v;
export function checkR6({ f, c }: R6): Check {
  const [a, b] = METAS_6.map((m) => salario(f, c, m.v) - m.s) as [number, number];
  if (a === 0 && b === 0) return { ok: true, message: "Eso es: 20 000 € más de ventas suben el sueldo 600 €, un 3 %; y el fijo es 1700 − 300 = 1400 €." };
  if (a === 0 || b === 0) return { ok: false, message: `La recta pasa por un punto, pero no por el otro: ${c < 3 ? "tiene que subir más deprisa" : "sube demasiado deprisa"}. Cambia la comisión y vuelve a ajustar el fijo.` };
  if (a === b) return { ok: false, message: `La inclinación es buena, pero la recta va ${a > 0 ? "por encima" : "por debajo"} de los dos puntos. Eso se arregla con el fijo.` };
  return { ok: false, message: `La recta sube ${c * 200} € de un punto al otro, y tiene que subir 600 €. Empieza por la comisión.` };
}

export { renglones };
export type { Check };
