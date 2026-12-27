/**
 * Fundamentos de Informática; Tema 2 (Python I: expresiones y control de flujo): cuentas de los dibujos y corrección de
 * los retos de las 8 lecciones. Los retos se resuelven solo manipulando el dibujo.
 */
import { RELACIONES, ent, py, type Check, type Relacion } from "./tema1";

export const LEVEL_2 = "Fundamentos de Informática; Tema 2";

/** Relaciones que también incluyen igual y distinto. */
export const COMPARADORES = ["==", "!=", ...RELACIONES] as const;
export type Comparador = Relacion | "==" | "!=";
export const comparan = (a: number, r: Comparador, b: number) =>
  r === "==" ? a === b : r === "!=" ? a !== b : r === "<" ? a < b : r === "<=" ? a <= b : r === ">" ? a > b : a >= b;

/** Renglones de código manuscritos en la pizarra: cada nivel de sangría (4 espacios) es un hueco. */
export const codigo = (...lines: string[]) =>
  `\\begin{array}{l}${lines
    .map((l) => {
      const nivel = Math.floor(l.search(/\S/) / 4);
      return "\\qquad ".repeat(nivel) + py(l.trim());
    })
    .join("\\\\")}\\end{array}`;

/** Lo que recorre `range(inicio, fin, paso)`: el fin nunca entra. */
export function rango(inicio: number, fin: number, paso: number): number[] {
  const out: number[] = [];
  if (paso === 0) return out;
  for (let v = inicio; paso > 0 ? v < fin : v > fin; v += paso) out.push(v);
  return out;
}

// ── 1. Tipos y operadores ────────────────────────────────────────────────
export const TIPOS_1 = ["?", "int", "float", "bool"] as const;
export type Tipo1 = (typeof TIPOS_1)[number];
/** Con a = 7 y b = 2. */
export const R1 = [
  { expr: "a / b", tipo: "float", valor: "3.5" },
  { expr: "a // b", tipo: "int", valor: "3" },
  { expr: "a % b == 1", tipo: "bool", valor: "True" },
  { expr: "6 / b", tipo: "float", valor: "3.0" },
  { expr: "b ** 3 + a", tipo: "int", valor: "15" },
] as const;
export function checkR1(t: readonly Tipo1[]): Check {
  if (t.includes("?")) return { ok: false, message: "Quedan filas sin tipo: pulsa cada casilla hasta elegir uno." };
  const mal = R1.findIndex((e, k) => e.tipo !== t[k]);
  if (mal < 0) return { ok: true, message: "Eso es. La barra / da siempre float, aunque la división sea exacta: 6 / 2 es 3.0." };
  const pista = ["la barra / siempre da el mismo tipo.", "la doble barra se queda con la parte entera.", "acaba en una comparación.", "la división es exacta, pero el operador es /.", "todos los números son enteros y no hay barra /."][mal]!;
  return { ok: false, message: `Revisa ${R1[mal]!.expr}: ${pista}` };
}

// ── 2. Cadenas y conversiones ────────────────────────────────────────────
export const TIPOS_2 = ["?", "int", "float", "str", "error"] as const;
export type Tipo2 = (typeof TIPOS_2)[number];
/** Con a = 2, c = "3" y d = "xx". */
export const R2 = [
  { expr: "c * a", tipo: "str", valor: '"33"', pista: "c es una cadena, aunque tenga una cifra dentro." },
  { expr: "int(c) * a", tipo: "int", valor: "6", pista: "int(c) ya es un número." },
  { expr: "d + a", tipo: "error", valor: "str + int", pista: "se mezclan una cadena y un número." },
  { expr: "float(c) + a", tipo: "float", valor: "5.0", pista: "basta un float para que el resultado lo sea." },
  { expr: "d * float(a)", tipo: "error", valor: "str * float", pista: "una cadena solo se repite un número entero de veces." },
  { expr: "str(a) + c", tipo: "str", valor: '"23"', pista: "str(a) es una cadena: el + las une." },
] as const;
export function checkR2(t: readonly Tipo2[]): Check {
  if (t.includes("?")) return { ok: false, message: "Quedan filas sin contestar: pulsa cada casilla hasta elegir." };
  const mal = R2.findIndex((e, k) => e.tipo !== t[k]);
  if (mal < 0) return { ok: true, message: "Eso es. Antes de calcular, mira el tipo de cada dato: es lo que decide si se puede." };
  return { ok: false, message: `Revisa ${R2[mal]!.expr}: ${R2[mal]!.pista}` };
}

// ── 3. if, elif, else ────────────────────────────────────────────────────
export const UMBRALES = [5, 7, 9] as const;
export const NOTAS = ["sobresaliente", "notable", "aprobado", "suspenso"] as const;
/** Rama en la que cae la nota: la primera condición que se cumple. */
export const rama3 = (u: readonly number[], nota: number) => {
  const k = u.findIndex((v) => nota >= v);
  return k < 0 ? 3 : k;
};
export const R3 = { inicial: [5, 5, 5], solucion: [9, 7, 5] } as const;
export function checkR3(u: readonly number[]): Check {
  const mal = Array.from({ length: 11 }, (_, n) => n).find((n) => rama3(u, n) !== rama3(R3.solucion, n));
  if (mal === undefined) return { ok: true, message: "Eso es: de mayor a menor. Cada elif solo se mira si han fallado los anteriores." };
  return { ok: false, message: `Con nota ${mal} sale «${NOTAS[rama3(u, mal)]}» y tendría que salir «${NOTAS[rama3(R3.solucion, mal)]}». Recuerda que gana la primera condición que se cumple.` };
}

// ── 4. while y la tabla de iteraciones ───────────────────────────────────
/** a = 10; b = 1; while a > b: a = a - 2; b = b + 1. */
export const R4 = {
  a: ["?", "8", "6", "4", "2", "—"],
  b: ["?", "2", "3", "4", "5", "—"],
  solucion: [["8", "6", "4", "—"], ["2", "3", "4", "—"]],
} as const;
export function checkR4(t: readonly (readonly string[])[]): Check {
  if (t.some((f) => f.includes("?"))) return { ok: false, message: "Quedan casillas sin rellenar. Si una vuelta no llega a darse, pon una raya." };
  for (let c = 0; c < 4; c += 1)
    for (let f = 0; f < 2; f += 1)
      if (t[f]![c] !== R4.solucion[f]![c]) {
        if (c === 3) return { ok: false, message: "Revisa la vuelta 4: antes de darla se comprueba si 4 > 4." };
        return { ok: false, message: `Revisa ${f === 0 ? "a" : "b"} en la vuelta ${c + 1}: parte de lo que valía al acabar la anterior.` };
      }
  return { ok: true, message: "Eso es: tres vueltas. Con a = 4 y b = 4 la condición 4 > 4 es falsa y el bucle termina." };
}

// ── 5. for y range ───────────────────────────────────────────────────────
export const R5 = { extremos: [0, 2, 14, 16], pasos: [-2, -1, 1, 2], inicial: [0, 14, 1], objetivo: [14, 12, 10, 8, 6, 4, 2] } as const;
export type Rango = readonly [number, number, number];
export function checkR5(r: Rango): Check {
  const v = rango(...r);
  if (v.join() === R5.objetivo.join()) return { ok: true, message: "Eso es: range(14, 0, -2). El 0 no sale, porque el fin nunca entra." };
  if (v.length === 0) return { ok: false, message: "Así el bucle no da ninguna vuelta: el paso va en sentido contrario al fin." };
  if (v[0] !== 14) return { ok: false, message: `Empieza en ${v[0]} y tiene que empezar en 14.` };
  if (r[2] !== -2) return { ok: false, message: "Los números tienen que bajar de dos en dos: revisa el paso." };
  return { ok: false, message: `Se queda en ${v.at(-1)} y falta el 2: el fin no entra, así que tiene que ser menor que 2.` };
}

// ── 6. De for a while ────────────────────────────────────────────────────
/** for i in range(4, 12, 4): print(i) → 4 8. */
export type While6 = { ini: number; rel: Relacion; inc: number };
export const R6 = { numeros: [0, 1, 4, 12], fin: 12, objetivo: [4, 8], inicial: { ini: 0, rel: "<=", inc: 1 } as While6, tope: 14 };
export function salida6(s: While6): { v: number[]; infinito: boolean } {
  const v: number[] = [];
  for (let i = s.ini; comparan(i, s.rel, R6.fin); i += s.inc) {
    if (v.length >= R6.tope) return { v, infinito: true };
    v.push(i);
  }
  return { v, infinito: false };
}
export function checkR6(s: While6): Check {
  const { v, infinito } = salida6(s);
  if (infinito) return { ok: false, message: "Este bucle no termina nunca: la condición no deja de cumplirse." };
  if (v.join() === R6.objetivo.join()) return { ok: true, message: "Eso es: inicio antes del bucle, i < 12 como condición y el paso al final del cuerpo." };
  if (v.length === 0) return { ok: false, message: "No entra en el bucle ni una vez: revisa la condición." };
  if (v[0] !== 4) return { ok: false, message: `Empieza en ${v[0]}, pero el range empieza en 4.` };
  if (v.includes(12)) return { ok: false, message: "También escribe el 12, y el fin de range no entra: revisa la relación." };
  return { ok: false, message: "El paso no es el del range: revisa cuánto aumenta i en cada vuelta." };
}

// ── 7. Bucles anidados ───────────────────────────────────────────────────
export const IZQUIERDA = ["i", "j", "i + j"] as const;
export const DERECHA = ["j", "1", "3"] as const;
export type Cond7 = { izq: (typeof IZQUIERDA)[number]; rel: Comparador; der: (typeof DERECHA)[number] };
export const R7 = { n: 4, inicial: { izq: "i", rel: "==", der: "j" } as Cond7 };
export const cumple7 = (c: Cond7, i: number, j: number) =>
  comparan(c.izq === "i" ? i : c.izq === "j" ? j : i + j, c.rel, c.der === "j" ? j : Number(c.der));
export const objetivo7 = (i: number, j: number) => i + j === 3;
export function checkR7(c: Cond7): Check {
  const celdas = Array.from({ length: R7.n * R7.n }, (_, k) => [Math.floor(k / R7.n), k % R7.n] as const);
  const mal = celdas.find(([i, j]) => cumple7(c, i, j) !== objetivo7(i, j));
  if (!mal) return { ok: true, message: "Eso es: en esa diagonal la fila y la columna siempre suman 3." };
  return { ok: false, message: `En i = ${mal[0]}, j = ${mal[1]} tendría que salir un ${objetivo7(mal[0], mal[1]) ? 1 : 0}. Busca qué tienen en común i y j en las cuatro casillas con 1.` };
}

/** Los cuatro dibujos más pedidos en los exámenes de bucles anidados. */
export const PATRONES = [
  { cond: "i == j", f: (i: number, j: number) => i === j },
  { cond: "i != j", f: (i: number, j: number) => i !== j },
  { cond: "i <= j", f: (i: number, j: number) => i <= j },
  { cond: "i % 2 == j % 2", f: (i: number, j: number) => i % 2 === j % 2 },
] as const;

// ── 8. Programar con bucles: la sangría ──────────────────────────────────
/** Suma los pares hasta que llega un 0. Las cuatro últimas líneas se sangran a mano. */
export const R8 = {
  fijas: ["suma = 0", "x = int(input())", "while x != 0:"],
  moviles: ["if x % 2 == 0:", "suma = suma + x", "x = int(input())", "print(suma)"],
  solucion: [1, 2, 1, 0],
} as const;
export function checkR8(s: readonly number[]): Check {
  if (s.every((v, k) => v === R8.solucion[k])) return { ok: true, message: "Eso es: el if dentro del while, la suma dentro del if, la lectura en todas las vueltas y el resultado al final." };
  if (s[0] !== 1) return { ok: false, message: "La pregunta «¿es par?» se hace en cada vuelta: el if va dentro del while, un nivel." };
  if (s[1] !== 2) return { ok: false, message: "Solo se suman los pares: esa línea va dentro del if, dos niveles." };
  if (s[2] === 2) return { ok: false, message: "Si la lectura está dentro del if, con un impar no se lee otro número y el bucle no termina." };
  if (s[2] === 0) return { ok: false, message: "Si la lectura está fuera del while, x no cambia y el bucle no termina." };
  return { ok: false, message: "El resultado se escribe una sola vez, cuando el bucle ha terminado: sin sangría." };
}

export { ent, py };
