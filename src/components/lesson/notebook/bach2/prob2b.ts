/**
 * 2.º Bachillerato · 11 Probabilidad y combinatoria (n2b-110 en adelante). Las
 * gemelas de CCSS II · 07 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
const sameSet = (a: string[], b: string[]) => a.length === b.length && b.every((x) => a.includes(x));
/** Número con coma decimal y sin ceros sobrantes. */
export const dec = (v: number) => es(Math.round(v * 10000) / 10000);

/** n2b-110 · Tres monedas: «al menos dos caras». */
export const COINS = ["CCC", "CCX", "CXC", "XCC", "CXX", "XCX", "XXC", "XXX"];
export const AL_MENOS_2 = COINS.filter((s) => [...s].filter((c) => c === "C").length >= 2);
export function checkMonedas(sel: string[]): Check {
  if (sameSet(sel, AL_MENOS_2)) return { ok: true, message: "Conseguido: {CCC, CCX, CXC, XCC}. Son 4 de los 8 resultados del espacio muestral." };
  const bad = sel.find((s) => !AL_MENOS_2.includes(s));
  if (bad) return { ok: false, message: `${bad} tiene menos de dos caras: no está en el suceso.` };
  return { ok: false, message: `Faltan resultados: llevas ${es(sel.length)} y el suceso tiene 4.` };
}

/** n2b-111 · Dado: A = {2, 4, 6}, B = {3, 6}. (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ = {1, 5}. */
export function checkDeMorgan(sel: string[]): Check {
  if (sameSet(sel, ["1", "5"])) return { ok: true, message: "Conseguido: A ∪ B = {2, 3, 4, 6}, y su contrario es {1, 5} = Aᶜ ∩ Bᶜ (De Morgan)." };
  const bad = sel.find((s) => !["1", "5"].includes(s));
  if (bad) return { ok: false, message: `${bad} está en A ∪ B: no puede estar en su contrario.` };
  return { ok: false, message: "Falta alguna cara que no está ni en A ni en B." };
}

/** n2b-112 · Dos dados: los 6 resultados que suman 7. */
export const SUM7 = [1, 2, 3, 4, 5, 6].map((i) => `${i}-${7 - i}`);
export function checkSuma7(sel: string[]): Check {
  if (sameSet(sel, SUM7)) return { ok: true, message: "Conseguido: 6 casos favorables de 36. P(suma 7) = 6/36 = 1/6 ≈ 0,17." };
  const bad = sel.find((s) => !SUM7.includes(s));
  if (bad) return { ok: false, message: `${bad.replace("-", " + ")} no suma 7.` };
  return { ok: false, message: `Llevas ${es(sel.length)} casos: hay más parejas que suman 7.` };
}

/** n2b-113 · P(A) = 0,4, P(B) = 0,25, P(A ∪ B) = 0,55 ⇒ P(A ∩ B) = 0,1 (índice 2, pasos de 0,05). */
export function checkInterseccion(i: number): Check {
  const x = i * 0.05;
  if (i === 2) return { ok: true, message: "Conseguido: P(A ∪ B) = 0,4 + 0,25 − 0,1 = 0,55." };
  return { ok: false, message: `Con P(A ∩ B) = ${dec(x)}, P(A ∪ B) = 0,65 − ${dec(x)} = ${dec(0.65 - x)} ≠ 0,55.` };
}

/** n2b-114 · Urna 3 rojas y 2 azules, dos extracciones sin reemplazamiento: P(R₂|R₁) = 2/4, P(R₂|A₁) = 3/4. */
export function checkSinReemplazo(r: number, a: number): Check {
  if (r === 2 && a === 3) return { ok: true, message: "Conseguido: tras sacar roja quedan 2 rojas de 4; tras sacar azul, 3 rojas de 4. P(R₁ ∩ R₂) = 3/5 · 2/4 = 3/10." };
  if (r === 3 && a === 3) return { ok: false, message: "Eso sería con reemplazamiento. Sin devolver la bola, la urna cambia." };
  if (r !== 2) return { ok: false, message: `Tras sacar una roja quedan 2 rojas y 2 azules: P(R₂ | R₁) no es ${es(r)}/4.` };
  return { ok: false, message: `Tras sacar una azul quedan 3 rojas y 1 azul: P(R₂ | A₁) no es ${es(a)}/4.` };
}

/** n2b-115 · Tabla de 200: 100 chicas y 100 chicos; 30 chicos con gafas. Chica y gafas independientes si x = 30. */
export function checkIndependientes(x: number): Check {
  const pg = (x + 30) / 200;
  if (x === 30) return { ok: true, message: "Conseguido: P(chica ∩ gafas) = 30/200 = 0,15 y P(chica) · P(gafas) = 0,5 · 0,3 = 0,15. Son independientes." };
  return { ok: false, message: `P(chica ∩ gafas) = ${dec(x / 200)}, pero P(chica) · P(gafas) = 0,5 · ${dec(pg)} = ${dec(0.5 * pg)}.` };
}

/** n2b-116 · Urna A: 2 negras de 10; urna B: b negras de 10; urna al azar. P(negra) = 0,4 si b = 6. */
export function checkTotal(b: number): Check {
  const p = (0.2 + b / 10) / 2;
  if (b === 6) return { ok: true, message: "Conseguido: P(negra) = ½ · 2/10 + ½ · 6/10 = 0,1 + 0,3 = 0,4." };
  return { ok: false, message: `P(negra) = ½ · 0,2 + ½ · ${dec(b / 10)} = ${dec(p)} ≠ 0,4.` };
}

/** n2b-117 · De 100 extracciones: 10 negras de A y 30 de B. P(B | negra) = 30/40 = 6/8. */
export function checkBayes(k: number): Check {
  if (k === 6) return { ok: true, message: "Conseguido: P(B | negra) = 0,3 / 0,4 = 30/40 = 3/4 = 0,75." };
  return { ok: false, message: `De las 40 negras, 30 vienen de B: la fracción es 30/40 = 6/8, no ${es(k)}/8.` };
}

/** n2b-118 · Números de 3 cifras distintas con 1, 2, 3, 4: árbol 4 · 3 · 2 = 24. */
export function checkArbolConteo(a: number, b: number, c: number): Check {
  if (a === 4 && b === 3 && c === 2) return { ok: true, message: "Conseguido: 4 · 3 · 2 = 24 números. Son variaciones sin repetición de 4 elementos tomados de 3 en 3." };
  if (a === 4 && b === 4 && c === 4) return { ok: false, message: "4 · 4 · 4 = 64 sería con repetición. Sin repetir, cada cifra usada ya no está disponible." };
  return { ok: false, message: `${es(a)} · ${es(b)} · ${es(c)} = ${es(a * b * c)}. En cada nivel quedan las cifras que aún no se han usado.` };
}

/** n2b-119 · Parejas entre 5 personas: C(5, 2) = 10 segmentos. */
export const PAIRS5 = [0, 1, 2, 3, 4].flatMap((i) => [0, 1, 2, 3, 4].filter((j) => j > i).map((j) => `${i}-${j}`));
export function checkParejas(sel: string[]): Check {
  if (sel.length === 10 && PAIRS5.every((p) => sel.includes(p))) return { ok: true, message: "Conseguido: 10 parejas. C(5, 2) = 5 · 4 / 2 = 10: el orden no importa." };
  return { ok: false, message: `Llevas ${es(sel.length)} parejas. Cada persona saluda a las otras 4, y cada saludo se cuenta dos veces.` };
}

/** n2b-120 · (x + 2)⁴: coeficiente de x² = C(4, 2) · 2² = 24. */
export function checkNewton(v: number): Check {
  if (v === 24) return { ok: true, message: "Conseguido: C(4, 2) · x² · 2² = 6 · 4 · x² = 24x²." };
  return { ok: false, message: `El término en x² es C(4, 2) · x² · 2². ${es(v)} no es ese producto.` };
}

/** n2b-121 · 5 monedas: las C(5, 3) = 10 secuencias con exactamente 3 caras. */
export const SEQ5 = Array.from({ length: 32 }, (_, n) => [4, 3, 2, 1, 0].map((b) => ((n >> b) & 1 ? "X" : "C")).join(""));
export const TRES_CARAS = SEQ5.filter((s) => [...s].filter((c) => c === "C").length === 3);
export function checkTresCaras(sel: string[]): Check {
  if (sel.length === 10 && TRES_CARAS.every((s) => sel.includes(s))) return { ok: true, message: "Conseguido: C(5, 3) = 10 secuencias de 32. P(3 caras) = 10/32 = 0,3125." };
  const bad = sel.find((s) => !TRES_CARAS.includes(s));
  if (bad) return { ok: false, message: `${bad} no tiene exactamente 3 caras.` };
  return { ok: false, message: `Llevas ${es(sel.length)}: hay más secuencias con 3 caras.` };
}

/** n2b-122 · 200 alumnos, inglés 120, francés 90. Ninguno = x − 10 = 30 si I ∩ F = 40. */
export function checkIdiomas(x: number): Check {
  if (x === 40) return { ok: true, message: "Conseguido: I ∩ F = 40, solo inglés 80, solo francés 50 y ninguno 30. P(I ∪ F) = 170/200 = 0,85." };
  return { ok: false, message: `Con ${es(x)} en los dos idiomas, no estudian ninguno ${es(x - 10)}, no 30.` };
}

/** n2b-123 · 1000 personas, 10 enfermas (todas positivas). P(enfermo | +) = 10/(10 + n) = 1/5 si n = 40 falsos positivos. */
export function checkDiagnostico(n: number): Check {
  if (n === 40) return { ok: true, message: "Conseguido: 50 positivos y solo 10 enfermos: P(enfermo | +) = 10/50 = 0,2. Bastan 40 falsos positivos de 990 sanos (≈ 4 %)." };
  return { ok: false, message: `Con ${es(n)} falsos positivos hay ${es(10 + n)} positivos: P(enfermo | +) = 10/${es(10 + n)}, no 1/5.` };
}
