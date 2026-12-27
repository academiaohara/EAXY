/**
 * Fundamentos de Informática; Tema 1 (información y lógica): cuentas con bits, condiciones y corrección de los retos
 * de las 6 lecciones. Los retos se resuelven solo manipulando el dibujo; aquí se comprueba dónde se ha dejado.
 */

export const LEVEL = "Fundamentos de Informática; Tema 1";

export type Check = { ok: boolean; message: string };
export type Bit = 0 | 1;

/** Código de Python dentro de una fórmula: letra de texto, con los signos especiales de TeX escapados. */
export const py = (code: string) => `\\text{${code.replace(/[\\%_#&]/g, (c) => (c === "\\" ? "\\textbackslash{}" : `\\${c}`))}}`;

/** Número entero para rótulos, con el signo menos tipográfico. */
export const ent = (v: number) => String(v).replace("-", "−");

// ── Cuentas con bits ─────────────────────────────────────────────────────
/** Pesos de n bits, del más significativo al menos: 128, 64, …, 1. */
export const pesos = (n: number) => Array.from({ length: n }, (_, k) => 2 ** (n - 1 - k));
/** Pesos en complemento a 2: el primero resta. */
export const pesosC2 = (n: number) => pesos(n).map((p, k) => (k === 0 ? -p : p));
export const valor = (bits: readonly Bit[]) => bits.reduce<number>((s, b) => s * 2 + b, 0);
export const valorC2 = (bits: readonly Bit[]) => valor(bits) - (bits[0] === 1 ? 2 ** bits.length : 0);
/** Los n bits de un entero; un negativo sale en complemento a 2. */
export const aBits = (v: number, n: number): Bit[] => pesos(n).map((p) => (Math.floor((((v % 2 ** n) + 2 ** n) % 2 ** n) / p) % 2 === 1 ? 1 : 0));
export const cambiarBit = (bits: readonly Bit[], k: number): Bit[] => bits.map((b, i) => (i === k ? (b === 1 ? 0 : 1) : b));
export const esBits = (v: unknown, n: number): v is Bit[] => Array.isArray(v) && v.length === n && v.every((b) => b === 0 || b === 1);
/** Divisiones sucesivas entre la base: cociente y resto de cada una. */
export function divisiones(v: number, base: number) {
  const filas: { n: number; c: number; r: number }[] = [];
  for (let n = v; n > 0; n = Math.floor(n / base)) filas.push({ n, c: Math.floor(n / base), r: n % base });
  return filas;
}
export const hex = (d: number) => d.toString(16).toUpperCase();

// ── 1. Binario ───────────────────────────────────────────────────────────
export const R1 = { objetivo: 150, n: 8 } as const;
export function checkR1(bits: readonly Bit[]): Check {
  const v = valor(bits);
  if (v === R1.objetivo) return { ok: true, message: "Eso es: 128 + 16 + 4 + 2 = 150, es decir, 10010110 en binario." };
  if (v === 0) return { ok: false, message: "Todos los bits están a 0: pulsa los pesos que hacen falta para sumar 150." };
  return { ok: false, message: v > R1.objetivo ? `Ahora suman ${v}: te pasas de 150 en ${v - R1.objetivo}.` : `Ahora suman ${v}: faltan ${R1.objetivo - v} para llegar a 150.` };
}

// ── 2. Hexadecimal ───────────────────────────────────────────────────────
export const R2 = { cifras: [11, 6, 12] } as const;
export function checkR2(bits: readonly Bit[]): Check {
  const mal = R2.cifras.findIndex((c, k) => valor(bits.slice(4 * k, 4 * k + 4)) !== c);
  if (mal < 0) return { ok: true, message: "Eso es: B = 1011, 6 = 0110 y C = 1100. Cada cifra hexadecimal son justo cuatro bits." };
  const c = R2.cifras[mal]!;
  return { ok: false, message: `Revisa el grupo de la cifra ${hex(c)}: sus cuatro bits tienen que sumar ${c} y ahora suman ${valor(bits.slice(4 * mal, 4 * mal + 4))}.` };
}

// ── 3. Complemento a 2 ───────────────────────────────────────────────────
export const R3 = { objetivo: -20, n: 8 } as const;
export function checkR3(bits: readonly Bit[]): Check {
  const v = valorC2(bits);
  if (v === R3.objetivo) return { ok: true, message: "Eso es: −128 + 64 + 32 + 8 + 4 = −20. Sale lo mismo invirtiendo 00010100 y sumando 1." };
  if (v === 20) return { ok: false, message: "Eso es +20. Para −20, invierte todos los bits y suma 1." };
  if (bits[0] === 0) return { ok: false, message: "El primer bit está a 0, así que el número no es negativo: enciende el de peso −128." };
  return { ok: false, message: `Ahora vale ${ent(v)}: parte de −128 y suma pesos hasta llegar a −20.` };
}

// ── 4. Tablas de verdad ──────────────────────────────────────────────────
export type Verdad = "" | "V" | "F";
const vf = (b: boolean): Verdad => (b ? "V" : "F");
export const FILAS_PQ = [[true, true], [true, false], [false, true], [false, false]] as const;
export const R4_COLUMNAS = [
  { nombre: "p or q", f: (p: boolean, q: boolean) => p || q },
  { nombre: "not p", f: (p: boolean) => !p },
  { nombre: "(p or q) and not p", f: (p: boolean, q: boolean) => (p || q) && !p },
] as const;
/** La solución, por filas. */
export const R4_SOLUCION: Verdad[][] = FILAS_PQ.map(([p, q]) => R4_COLUMNAS.map((c) => vf(c.f(p, q))));
export const siguienteVerdad = (v: Verdad): Verdad => (v === "" ? "V" : v === "V" ? "F" : "");
export function checkR4(celdas: readonly (readonly Verdad[])[]): Check {
  if (celdas.some((f) => f.includes(""))) return { ok: false, message: "Quedan casillas vacías: rellena las tres columnas de izquierda a derecha." };
  for (let c = 0; c < 3; c += 1) {
    const mal = celdas.findIndex((f, i) => f[c] !== R4_SOLUCION[i]![c]);
    if (mal >= 0) return { ok: false, message: `Revisa la columna «${R4_COLUMNAS[c]!.nombre}», fila ${mal + 1}.` };
  }
  return { ok: true, message: "Eso es: solo es verdadera con p falsa y q verdadera. Equivale a «q and not p»." };
}

// ── Condiciones con piezas que se cambian ────────────────────────────────
export const RELACIONES = ["<", "<=", ">", ">="] as const;
export type Relacion = (typeof RELACIONES)[number];
export type Conectiva = "and" | "or";
export const compara = (a: number, r: Relacion, b: number) => (r === "<" ? a < b : r === "<=" ? a <= b : r === ">" ? a > b : a >= b);
export const une = (a: boolean, c: Conectiva, b: boolean) => (c === "and" ? a && b : a || b);
export const siguiente = <T,>(lista: readonly T[], v: T): T => lista[(lista.indexOf(v) + 1) % lista.length]!;

// ── 5. De Morgan: negar x >= 3 and x < 8 ─────────────────────────────────
export type Neg = { r1: Relacion; c: Conectiva; r2: Relacion };
export const R5 = { a: 3, b: 8, min: 0, max: 11, inicial: { r1: ">=", c: "and", r2: "<" } as Neg };
export const original5 = (x: number) => x >= R5.a && x < R5.b;
export const cumple5 = (s: Neg, x: number) => une(compara(x, s.r1, R5.a), s.c, compara(x, s.r2, R5.b));
export function checkR5(s: Neg): Check {
  if (s.r1 === "<" && s.c === "or" && s.r2 === ">=") return { ok: true, message: "Eso es: x < 3 or x >= 8. El and pasa a or y cada relación, a su complementaria." };
  if (s.r1 === ">=" && s.c === "and" && s.r2 === "<") return { ok: false, message: "Esta es todavía la condición sin negar." };
  if (s.c === "and") return { ok: false, message: "Al negar, el and también cambia: ningún número es a la vez menor que 3 y mayor que 8." };
  if (s.r1 !== "<") return { ok: false, message: "Revisa la primera relación: lo contrario de >= es <, sin el igual." };
  return { ok: false, message: "Revisa la segunda relación: lo contrario de < es >=, con el igual." };
}

// ── 6. Distinto signo ────────────────────────────────────────────────────
export type Signos = [Relacion, Relacion, Relacion, Relacion];
export const R6 = { inicial: [">=", ">=", ">=", ">="] as Signos, lado: 3 };
export const cumple6 = (s: Signos, x: number, y: number) => (compara(x, s[0], 0) && compara(y, s[1], 0)) || (compara(x, s[2], 0) && compara(y, s[3], 0));
/** El 0 cuenta como positivo. */
export const distintoSigno = (x: number, y: number) => x >= 0 !== y >= 0;
export function checkR6(s: Signos): Check {
  const eje = Array.from({ length: 2 * R6.lado + 1 }, (_, k) => k - R6.lado);
  const puntos = eje.flatMap((x) => eje.map((y) => [x, y] as const));
  if (puntos.every(([x, y]) => cumple6(s, x, y) === distintoSigno(x, y)))
    return { ok: true, message: "Eso es: un paréntesis para cada caso (x negativo e y no, o al revés), unidos con or." };
  const sobra = puntos.find(([x, y]) => cumple6(s, x, y) && !distintoSigno(x, y));
  if (sobra) return { ok: false, message: `Sobran puntos: (${ent(sobra[0])}; ${ent(sobra[1])}) cumple tu condición y tiene los dos signos iguales.` };
  return { ok: false, message: "Falta un caso: cada paréntesis tiene que describir uno de los dos cuadrantes." };
}
