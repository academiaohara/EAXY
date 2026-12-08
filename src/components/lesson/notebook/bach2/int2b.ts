/**
 * 2.º Bachillerato · 10 Integrales (n2b-97 en adelante). Las gemelas de
 * CCSS II · 06 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };

const SUP = ["⁰", "¹", "²", "³", "⁴"];
/** c·xᵖ escrito con superíndices: «6x²», «2x», «3». */
export const mono = (c: number, p: number) => (p === 0 ? es(c) : `${c === 1 ? "" : es(c)}x${p === 1 ? "" : SUP[p]}`);

/** n2b-97 · F(x) = a·xⁿ primitiva de f(x) = 6x²: a = 2, n = 3. */
export function checkPrimitiva(a: number, n: number): Check {
  if (a === 2 && n === 3) return { ok: true, message: "Conseguido: F(x) = 2x³ y F′(x) = 6x² = f(x). F es una primitiva de f." };
  return { ok: false, message: `F(x) = ${mono(a, n)} da F′(x) = ${mono(a * n, n - 1)}, no 6x².` };
}

/** n2b-98 · Primitivas de 2x: x² + C. Por P(2, 3): C = −1. */
export function checkCondicion(c: number): Check {
  if (c === -1) return { ok: true, message: "Conseguido: F(2) = 4 + C = 3 da C = −1. F(x) = x² − 1 es la única primitiva que pasa por P." };
  return { ok: false, message: `Con C = ${es(c)}, F(2) = 4 + (${es(c)}) = ${es(4 + c)} ≠ 3.` };
}

/** n2b-99 · Primitivas de 1/x: ln|x| + C. Por (−1, 2): C = 2. */
export function checkLogaritmo(c: number): Check {
  if (c === 2) return { ok: true, message: "Conseguido: ln|−1| + C = 0 + C = 2. Con el valor absoluto, la primitiva también existe para x < 0." };
  return { ok: false, message: `Con C = ${es(c)}, en x = −1 vale ln 1 + (${es(c)}) = ${es(c)} ≠ 2.` };
}

/** n2b-100 · F = A·sen x + B·cos x primitiva de f = 2cos x + sen x: A = 2, B = −1. */
export function checkTrig(a: number, b: number): Check {
  if (a === 2 && b === -1) return { ok: true, message: "Conseguido: F = 2 sen x − cos x y F′ = 2 cos x + sen x = f." };
  return { ok: false, message: `F′ = ${es(a)} cos x ${-b < 0 ? "−" : "+"} ${es(Math.abs(b))} sen x: tiene que ser 2 cos x + sen x.` };
}

/** n2b-101 · ∫ cos(3x) dx = sen(3x)/d con d = 3. */
export function checkCadena(d: number): Check {
  if (d === 3) return { ok: true, message: "Conseguido: (sen 3x / 3)′ = 3 cos 3x / 3 = cos 3x. Se divide entre la derivada de 3x." };
  return { ok: false, message: `(sen 3x / ${es(d)})′ = ${d === 1 ? "3" : `3/${es(d)}`} · cos 3x: sobra o falta un factor.` };
}

/** n2b-102 · ∫ x·e^(x²) dx = k·e^(x²) con k = 1/2 (u = x², du = 2x dx). */
export const K102 = [1 / 4, 1 / 3, 1 / 2, 1, 2, 3];
export const K102_TXT = ["1/4", "1/3", "1/2", "1", "2", "3"];
export function checkCambio(i: number): Check {
  if (i === 2) return { ok: true, message: "Conseguido: con u = x², du = 2x dx y x dx = du/2. ∫ x e^(x²) dx = ½ e^(x²) + C." };
  return { ok: false, message: `(${K102_TXT[i]} · e^(x²))′ = ${K102_TXT[i] === "1" ? "" : `${K102_TXT[i]} · `}2x e^(x²): tiene que quedar x e^(x²).` };
}

/** n2b-103 · ∫ x·eˣ dx = (x + a)·eˣ con a = −1. */
export function checkPartes(a: number): Check {
  if (a === -1) return { ok: true, message: "Conseguido: u = x, dv = eˣ dx. x·eˣ − ∫ eˣ dx = (x − 1)eˣ + C." };
  return { ok: false, message: `((x ${a < 0 ? "−" : "+"} ${es(Math.abs(a))})eˣ)′ = (x ${a + 1 < 0 ? "−" : "+"} ${es(Math.abs(a + 1))})eˣ, no x·eˣ.` };
}

/** n2b-104 · (3x + 5)/((x − 1)(x + 3)) = A/(x − 1) + B/(x + 3): A = 2, B = 1. */
export function checkFracciones(a: number, b: number): Check {
  if (a === 2 && b === 1) return { ok: true, message: "Conseguido: A(x + 3) + B(x − 1) = 3x + 5. En x = 1: 4A = 8, A = 2. En x = −3: −4B = −4, B = 1." };
  return { ok: false, message: `A(x + 3) + B(x − 1) = ${es(a + b)}x ${3 * a - b < 0 ? "−" : "+"} ${es(Math.abs(3 * a - b))}: tiene que ser 3x + 5.` };
}

/** n2b-105 · Suma por la derecha de f(x) = x en [0, 2] con n rectángulos: 2 + 2/n. Error ≤ 0,25 desde n = 8. */
export const riemannDer = (n: number) => 2 + 2 / n;
export function checkRiemann(n: number): Check {
  const e = 2 / n;
  if (n === 8) return { ok: true, message: "Conseguido: con n = 8 la suma es 2,25 y el error, 0,25. Con 7 rectángulos el error todavía es 2/7 ≈ 0,29." };
  if (n > 8) return { ok: false, message: `Con n = ${es(n)} el error ${Number.isInteger(e * 1000) ? "=" : "≈"} ${es(Math.round(e * 1000) / 1000)} ya basta, pero no es el menor número de rectángulos.` };
  return { ok: false, message: `Con n = ${es(n)} el error es 2/${es(n)} ${Number.isInteger(e * 100) ? "=" : "≈"} ${es(Math.round(e * 100) / 100)} > 0,25.` };
}

/** n2b-106 · ∫₀ᵇ (3x² + 1) dx = b³ + b = 10 si b = 2. */
export function checkBarrow(b: number): Check {
  if (b === 2) return { ok: true, message: "Conseguido: F(x) = x³ + x y F(2) − F(0) = 8 + 2 = 10." };
  return { ok: false, message: `F(${es(b)}) − F(0) = ${es(b ** 3 + b)} ≠ 10.` };
}

/** n2b-107 · Girar y = √x en [0, b] alrededor del eje X: V = π b²/2 = 8π si b = 4. */
export function checkVolumen(b: number): Check {
  if (b === 4) return { ok: true, message: "Conseguido: V = π ∫₀⁴ x dx = π · 16/2 = 8π." };
  return { ok: false, message: `V = π ∫ x dx entre 0 y ${es(b)} = π · ${es(b * b)}/2 = ${es((b * b) / 2)}π ≠ 8π.` };
}

/** n2b-108 · Área entre y = x² e y = mx: m³/6 = 4,5 si m = 3. */
export function checkAreaCurvas(m: number): Check {
  if (m === 3) return { ok: true, message: "Conseguido: se cortan en 0 y 3. ∫₀³ (3x − x²) dx = 27/2 − 9 = 4,5." };
  return { ok: false, message: `Se cortan en 0 y ${es(m)}: el área es ${es(m)}³/6 ${Number.isInteger((m ** 3) / 6) ? "=" : "≈"} ${es(Math.round(((m ** 3) / 6) * 100) / 100)}, no 4,5.` };
}

/** n2b-109 · v(t) = 3t²: recorre T³ metros en [0, T]. 64 m si T = 4. */
export function checkEspacio(t: number): Check {
  if (t === 4) return { ok: true, message: "Conseguido: ∫₀⁴ 3t² dt = 4³ = 64 m." };
  return { ok: false, message: `∫ 3t² dt entre 0 y ${es(t)} = ${es(t ** 3)} m, no 64 m.` };
}
