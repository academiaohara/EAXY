/**
 * 4.º ESO B · 07 Trigonometría (n4b-14 a n4b-22): correcciones de los retos,
 * sin React. Los ángulos van en grados.
 */

export type Check = { ok: boolean; message: string };

export const es = (n: number, digits = 2) =>
  (n === 0 ? 0 : n).toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");
export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;

/** n4b-14 · Triángulo rectángulo con catetos enteros y tg α = 3/4 (opuesto 3k, contiguo 4k). */
export function checkTangente(contiguo: number, opuesto: number): Check {
  if (contiguo <= 0 || opuesto <= 0) return { ok: false, message: "Los dos catetos tienen que medir más de 0." };
  if (opuesto * 4 === contiguo * 3) {
    return { ok: true, message: `Conseguido: tg α = ${opuesto}/${contiguo} = 3/4. Opuesto entre contiguo.` };
  }
  return { ok: false, message: `tg α = opuesto/contiguo = ${opuesto}/${contiguo}${opuesto / contiguo === Math.round(opuesto / contiguo) ? "" : ` ≈ ${es(opuesto / contiguo)}`}, no 3/4 = 0,75.` };
}

/** n4b-15 · Mismo ángulo (tg = 3/4) y hipotenusa 10: el vértice va al punto (8, 6) del rayo. */
export function checkHipotenusa(k: number): Check {
  const hyp = 5 * k;
  if (k === 2) return { ok: true, message: "Conseguido: catetos 8 y 6, hipotenusa 10. sen α = 6/10 = 3/5, igual que con el triángulo 4, 3, 5." };
  return { ok: false, message: `Con el vértice ahí, los catetos miden ${4 * k} y ${3 * k} y la hipotenusa ${hyp}, no 10. El ángulo no cambia; solo el tamaño.` };
}

/** n4b-16 · P en la circunferencia de radio 1 con cos α = 0,8 (y α agudo). */
export function checkCoseno(angle: number): Check {
  const c = Math.cos(rad(angle));
  if (Math.abs(c - 0.8) <= 0.01) {
    return { ok: true, message: `Conseguido: cos α = 0,8 y, por sen² + cos² = 1, sen α = √(1 − 0,64) = 0,6. α ≈ ${es(angle, 0)}°.` };
  }
  return { ok: false, message: `Ahí cos α ≈ ${es(c)}. El coseno es la abscisa de P: llévalo hasta 0,8 en el eje horizontal.` };
}

/** n4b-17 · P con tg α = 1/2: la recta OP corta la tangente x = 1 a altura 0,5. */
export function checkTgMedio(angle: number): Check {
  const t = Math.tan(rad(angle));
  if (Math.abs(t - 0.5) <= 0.03) {
    return { ok: true, message: "Conseguido: tg α = 1/2. Con sen = cos/2 y sen² + cos² = 1 sale cos α = 2/√5 = 2√5/5 ≈ 0,894 y α ≈ 26,6°." };
  }
  return { ok: false, message: `Ahí tg α ≈ ${es(t)}. La tangente es la altura a la que la recta OP corta la vertical x = 1: tiene que ser 0,5.` };
}

/** n4b-18 · Ángulo notable con sen α = 1/2: 30°. */
export function checkSeno12(angle: number): Check {
  if (close(angle, 30)) return { ok: true, message: "Conseguido: sen 30° = 1/2. Es la mitad de un triángulo equilátero de lado 1." };
  const s = Math.sin(rad(angle));
  return { ok: false, message: `sen ${es(angle, 0)}° ${[45, 60, 90, 0].includes(angle) ? "=" : "≈"} ${es(s, 3)}, no 1/2. El seno es la altura de P.` };
}

/** n4b-19 · Modo de la calculadora para que sen 30 dé 0,5: grados (DEG). */
export const MODES = ["DEG", "RAD", "GRA"] as const;
export type Mode = (typeof MODES)[number];
export const sinInMode = (x: number, m: Mode) => Math.sin(m === "DEG" ? rad(x) : m === "RAD" ? x : (x * Math.PI) / 200);
export function checkModo(m: Mode): Check {
  if (m === "DEG") return { ok: true, message: "Conseguido: en modo DEG la calculadora entiende 30 como 30° y da sen 30° = 0,5." };
  return {
    ok: false,
    message: `En modo ${m} la calculadora entiende 30 como ${m === "RAD" ? "30 radianes" : "30 grados centesimales"} y da ${es(sinInMode(30, m), 3)}. Los ángulos de este curso están en grados sexagesimales.`,
  };
}

/** n4b-20 · Medir α en el triángulo de catetos 4 (contiguo) y 3 (opuesto): α = arctg(3/4) ≈ 36,87°. */
export function checkMedida(angle: number): Check {
  const a = deg(Math.atan(3 / 4));
  if (Math.abs(angle - a) <= 1) return { ok: true, message: `Conseguido: tg α = 3/4, así que α = arctg 0,75 ≈ ${es(a)}° (tecla tg⁻¹).` };
  return { ok: false, message: `La aguja marca ${es(angle, 0)}°. Tiene que ir por la hipotenusa: tg α = 3/4, α ≈ 37°.` };
}

/** n4b-21 · Cometa con 36 m de hilo a 18 m de altura: sen α = 18/36 = 1/2, α = 30°. */
export function checkCometa(angle: number): Check {
  const h = 36 * Math.sin(rad(angle));
  if (close(angle, 30)) return { ok: true, message: "Conseguido: altura = 36 · sen 30° = 36 · 0,5 = 18 m." };
  return { ok: false, message: `Con ${es(angle, 0)}°, la cometa está a 36 · sen ${es(angle, 0)}° ≈ ${es(h)} m, no a 18 m.` };
}

/** n4b-22 · Árbol cuya sombra mide 18 m con rayos a 40°: altura 18 · tg 40° ≈ 15,1 m. */
export function checkArbol(h: number): Check {
  const want = 18 * Math.tan(rad(40));
  if (Math.abs(h - want) <= 0.15) return { ok: true, message: `Conseguido: altura = 18 · tg 40° ≈ ${es(want)} m. La copa toca justo el rayo de sol.` };
  return { ok: false, message: `Con ${es(h, 1)} m la copa ${h > want ? "sobresale por encima" : "se queda por debajo"} del rayo. La altura es 18 · tg 40°.` };
}
