/**
 * 1.º Bachillerato · 04 Trigonometría, lecciones 1 a 6 (n1b-41 a n1b-46).
 * Ángulos en grados de 0 a 359. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };
export const norm360 = (a: number) => ((Math.round(a) % 360) + 360) % 360;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const sen = (a: number) => Math.sin(rad(a));
const cos = (a: number) => Math.cos(rad(a));

/** n1b-41 · 3π/4 rad = 135°. */
export function checkRadianes(a: number): Check {
  if (norm360(a) === 135) return { ok: true, message: "Conseguido: 3π/4 rad = 3 · 180°/4 = 135°. Media vuelta son π radianes." };
  return { ok: false, message: `Ese ángulo mide ${norm360(a)}° = ${es(norm360(a) / 180, 3)}π rad. π rad son 180°: 3π/4 es tres cuartos de media vuelta.` };
}

/** n1b-42 · cos α = 3/5 con α agudo: α ≈ 53°. */
export function checkCoseno35(a: number): Check {
  const c = cos(a);
  if (norm360(a) < 90 && Math.abs(c - 0.6) <= 0.01) return { ok: true, message: "Conseguido: cos α = 0,6 = 3/5 y, por sen² + cos² = 1, sen α = 4/5. α ≈ 53,13°." };
  if (Math.abs(c - 0.6) <= 0.01) return { ok: false, message: "El coseno vale 3/5, pero α tiene que ser agudo (primer cuadrante)." };
  return { ok: false, message: `Ahí cos α ≈ ${es(c)}: el coseno es la abscisa de P. Llévala a 0,6.` };
}

/** n1b-43 · sen α = −1/2 y cos α > 0: α = 330°. */
export function checkCuadranteIV(a: number): Check {
  const s = sen(a);
  const c = cos(a);
  if (norm360(a) === 330) return { ok: true, message: "Conseguido: 330° está en el cuarto cuadrante, donde el seno es negativo y el coseno positivo. sen 330° = −1/2." };
  if (Math.abs(s + 0.5) < 1e-9) return { ok: false, message: `sen ${norm360(a)}° = −1/2, pero su coseno es negativo. Busca el cuadrante con coseno positivo.` };
  return { ok: false, message: `sen ${norm360(a)}° ${Number.isInteger(s * 2) ? "=" : "≈"} ${es(s, 3)} y cos ${norm360(a)}° ${Number.isInteger(c * 2) ? "=" : "≈"} ${es(c, 3)}. Hace falta seno −1/2 y coseno positivo.` };
}

/** n1b-44 · Ángulos relacionados con 40°: 140°, 220° y 320°. */
export function checkRelacionados(angles: number[]): Check {
  const set = [...new Set(angles.map(norm360))].sort((p, q) => p - q);
  const want = [140, 220, 320];
  const wrong = set.find((a) => !want.includes(a));
  if (wrong !== undefined) {
    return { ok: false, message: `${wrong}° no tiene las razones de 40° (salvo signo). Los relacionados son 180° − 40°, 180° + 40° y 360° − 40°.` };
  }
  if (set.length === 3) return { ok: true, message: "Conseguido: 140° = 180° − 40°, 220° = 180° + 40° y 320° = 360° − 40°. Sus razones son las de 40° con el signo de su cuadrante." };
  return { ok: false, message: "Hay dos puntos en el mismo ángulo: tienen que ser tres distintos, uno en cada cuadrante que falta." };
}

/** n1b-45 · 75° como suma de dos ángulos notables (30° + 45°). */
export const NOTABLES = [30, 45, 60];
export function checkSuma75(a: number, b: number): Check {
  if (a + b === 75 && NOTABLES.includes(a) && NOTABLES.includes(b)) {
    return { ok: true, message: "Conseguido: sen 75° = sen 45° cos 30° + cos 45° sen 30° = (√6 + √2)/4 ≈ 0,966." };
  }
  if (a + b === 75) return { ok: false, message: `Suman 75°, pero ${!NOTABLES.includes(a) ? a : b}° no es un ángulo notable: sus razones no se saben de memoria.` };
  return { ok: false, message: `${a}° + ${b}° = ${a + b}°, no 75°.` };
}

/** n1b-46 · Con cos α = 3/5 (α agudo), 2α ≈ 106,26°: cos 2α = −7/25. */
export const ALPHA46 = deg(Math.acos(0.6));
export function checkDoble(a: number): Check {
  const want = 2 * ALPHA46;
  if (Math.abs(norm360(a) - want) <= 1.5) return { ok: true, message: "Conseguido: cos 2α = cos² α − sen² α = 9/25 − 16/25 = −7/25 y sen 2α = 2 · 4/5 · 3/5 = 24/25. 2α ≈ 106,26°." };
  return { ok: false, message: `Ese ángulo mide ${norm360(a)}°, y 2α ≈ ${es(want)}°. Su coseno debe ser −7/25 ≈ −0,28.` };
}

/* ── Lecciones 7 a 13 (n1b-47 a n1b-53) ── */

const sameSet = (got: number[], want: number[]) => {
  const g = [...new Set(got.map(norm360))].sort((p, q) => p - q);
  return g.length === want.length && g.every((v, i) => v === want[i]);
};

/** n1b-47 · sen 75° + sen 15° = 2 sen 45° cos 30°: semisuma 45° y semidiferencia 30°. */
export function checkSumaProducto(mid: number, half: number): Check {
  if (norm360(mid) === 45 && norm360(half) === 30) {
    return { ok: true, message: "Conseguido: sen 75° + sen 15° = 2 sen 45° cos 30° = 2 · √2/2 · √3/2 = √6/2 ≈ 1,22." };
  }
  if (norm360(mid) !== 45) return { ok: false, message: `La semisuma es (75° + 15°)/2, no ${norm360(mid)}°.` };
  return { ok: false, message: `La semidiferencia es (75° − 15°)/2, no ${norm360(half)}°.` };
}

/** n1b-48 · cos x = −1/2 en [0°, 360°): 120° y 240°. */
export function checkCosMedio(angles: number[]): Check {
  if (sameSet(angles, [120, 240])) return { ok: true, message: "Conseguido: x = 120° y x = 240°, más todas las vueltas: x = 120° + 360°k y x = 240° + 360°k." };
  const wrong = angles.map(norm360).find((a) => Math.abs(Math.cos(rad(a)) + 0.5) > 1e-9);
  if (wrong !== undefined) return { ok: false, message: `cos ${wrong}° ≈ ${es(Math.cos(rad(wrong)), 3)}, no −1/2.` };
  return { ok: false, message: "Los dos puntos están en la misma solución: el coseno −1/2 aparece en dos cuadrantes." };
}

/** n1b-49 · 2 sen² x − sen x − 1 = 0: sen x = 1 o −1/2, es decir 90°, 210° y 330°. */
export function checkEcuacionSen(angles: number[]): Check {
  const f = (a: number) => 2 * sen(a) ** 2 - sen(a) - 1;
  const wrong = angles.map(norm360).find((a) => Math.abs(f(a)) > 1e-9);
  if (wrong !== undefined) return { ok: false, message: `Con x = ${wrong}°, sen x ≈ ${es(sen(wrong), 3)} y la ecuación no se cumple.` };
  if (sameSet(angles, [90, 210, 330])) return { ok: true, message: "Conseguido: sen x = 1 da 90°; sen x = −1/2 da 210° y 330°. Tres soluciones en una vuelta." };
  return { ok: false, message: "Hay dos puntos en la misma solución: son tres ángulos distintos." };
}

/** n1b-50 · b = 5, c = 8 y a = 7: cos A = (25 + 64 − 49)/80 = 1/2, A = 60°. */
export const ladoA = (A: number, b = 5, c = 8) => Math.sqrt(b * b + c * c - 2 * b * c * cos(A));
export function checkCoseno7(A: number): Check {
  const a = ladoA(A);
  if (Math.abs(a - 7) < 0.08) return { ok: true, message: "Conseguido: 7² = 5² + 8² − 2 · 5 · 8 · cos A da cos A = 1/2, A = 60°." };
  return { ok: false, message: `Con A = ${es(A, 0)}°, a = √(25 + 64 − 80 cos A) ≈ ${es(a)}: ${a > 7 ? "demasiado largo" : "demasiado corto"}.` };
}

/** n1b-51 · Caso ambiguo: C = 10·(cos 30°, sen 30°), lado a = 6 pivotando en C. Toca la base si sen φ = −5/6. */
export const C51 = { x: 10 * Math.cos(Math.PI / 6), y: 5 };
export const end51 = (phi: number) => ({ x: C51.x + 6 * cos(phi), y: C51.y + 6 * sen(phi) });
export function checkAmbiguo(phis: number[]): Check {
  const ends = phis.map(end51);
  const off = ends.findIndex((p) => Math.abs(p.y) > 0.15 || p.x < 0);
  if (off >= 0) return { ok: false, message: `El lado ${off + 1} no llega a la base: su extremo queda a ${es(Math.abs(ends[off]!.y))} de ella.` };
  if (Math.abs(ends[0]!.x - ends[1]!.x) < 1) return { ok: false, message: "Los dos lados tocan la base en el mismo punto. Hay otra posición: el compás corta la base dos veces." };
  return { ok: true, message: "Conseguido: sen B = 10 · sen 30° / 6 = 5/6, así que B ≈ 56,4° o B ≈ 123,6°. Dos triángulos distintos con los mismos datos." };
}

/** n1b-52 · Lados 6 y 8 con área 12: sen A = 1/2, A = 30° o 150°. */
export const area52 = (A: number) => 0.5 * 6 * 8 * sen(A);
export function checkArea12(A: number): Check {
  const s = area52(A);
  if (Math.abs(s - 12) < 0.2) return { ok: true, message: `Conseguido: ½ · 6 · 8 · sen ${es(A, 0)}° = 24 · 1/2 = 12. También valdría ${180 - norm360(A)}°.` };
  return { ok: false, message: `Con A = ${es(A, 0)}°, el área es ½ · 6 · 8 · sen A ≈ ${es(s)}, no 12.` };
}

/** n1b-53 · Torre vista desde dos puntos a 20 m, con ángulos 30° y 45°: h = 20/(√3 − 1) ≈ 27,32 m. */
export const H53 = 20 / (Math.sqrt(3) - 1);
export const X53 = 20 + H53;
export function checkTorre(x: number, h: number): Check {
  if (Math.abs(x - X53) <= 0.4 && Math.abs(h - H53) <= 0.4) {
    return { ok: true, message: `Conseguido: h = 20 / (cotg 30° − cotg 45°) = 20 / (√3 − 1) ≈ ${es(H53)} m, y la torre está a ≈ ${es(H53)} m del segundo punto.` };
  }
  const on30 = Math.abs(h - x * Math.tan(rad(30))) <= 0.5;
  const on45 = Math.abs(h - (x - 20) * Math.tan(rad(45))) <= 0.5;
  if (on30 && !on45) return { ok: false, message: "La cima está en la visual de 30°, pero no en la de 45°." };
  if (on45 && !on30) return { ok: false, message: "La cima está en la visual de 45°, pero no en la de 30°." };
  return { ok: false, message: "La cima tiene que estar a la vez en las dos visuales: en su punto de corte." };
}
