/**
 * Matemáticas CCSS II · 03 Programación lineal (n2b-148 en adelante). Sin
 * gemela en 2.º Bach. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
export type P2 = [number, number];
/** Semiplano a·x + b·y ≤ c. */
export type Half = [number, number, number];
const eq = (p: P2, q: P2) => p[0] === q[0] && p[1] === q[1];

/** Recorta un polígono convexo con un semiplano (Sutherland–Hodgman). */
export function clip(poly: P2[], [a, b, c]: Half): P2[] {
  const out: P2[] = [];
  const f = (p: P2) => a * p[0] + b * p[1] - c;
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length]!;
    const fp = f(p);
    const fq = f(q);
    if (fp <= 0) out.push(p);
    if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) {
      const t = fp / (fp - fq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return out;
}
export const region = (halves: Half[], box: P2[] = [[-20, -20], [20, -20], [20, 20], [-20, 20]]) => halves.reduce(clip, box);

/** n2b-148 · 2x + y ≤ 8: recta por (0, 8) y (4, 0) y el lado del origen («abajo»). */
export function checkSemiplano(a: P2, b: P2, below: boolean): Check {
  const onLine = (p: P2) => 2 * p[0] + p[1] === 8;
  if (!onLine(a) || !onLine(b) || eq(a, b)) return { ok: false, message: "La frontera es la recta 2x + y = 8: los dos puntos tienen que cumplirla (prueba con x = 0 y con y = 0)." };
  if (!below) return { ok: false, message: "La recta está bien, pero el lado no: el origen cumple 2 · 0 + 0 ≤ 8, así que la solución es el lado del origen." };
  return { ok: true, message: "Conseguido: frontera 2x + y = 8 (continua, porque es ≤) y el semiplano del origen, que cumple 0 ≤ 8." };
}

/** n2b-149 · x + y ≤ 5 y x − y ≥ 1: los dos «abajo» y esquina (3, 2). */
export function checkSistemaIneq(s1: boolean, s2: boolean, p: P2): Check {
  if (!s1) return { ok: false, message: "x + y ≤ 5: el origen la cumple (0 ≤ 5); su semiplano es el del origen." };
  if (!s2) return { ok: false, message: "x − y ≥ 1: el origen no la cumple (0 ≥ 1 es falso); su semiplano es el que no tiene al origen." };
  if (!eq(p, [3, 2])) return { ok: false, message: `Los semiplanos están bien. La esquina es el corte de x + y = 5 y x − y = 1; (${es(p[0])}, ${es(p[1])}) no lo es.` };
  return { ok: true, message: "Conseguido: sumando, 2x = 6, x = 3 e y = 2. La región es la intersección de los dos semiplanos, con esquina en (3, 2)." };
}

/** n2b-150 · x + y ≤ 6, 2x + y ≤ 8, x, y ≥ 0: vértices (0, 0), (4, 0), (2, 4) y (0, 6). */
export const V150: P2[] = [
  [0, 0],
  [4, 0],
  [2, 4],
  [0, 6],
];
export function checkVertices(ps: P2[]): Check {
  const missing = V150.filter((v) => !ps.some((p) => eq(p, v)));
  if (!missing.length) return { ok: true, message: "Conseguido: (0, 0), (4, 0), (2, 4) y (0, 6). El de (2, 4) sale de resolver x + y = 6 y 2x + y = 8." };
  const bad = ps.find((p) => !V150.some((v) => eq(p, v)));
  if (bad) return { ok: false, message: `(${es(bad[0])}, ${es(bad[1])}) no es un vértice: los vértices son cortes de dos rectas frontera dentro de la región.` };
  return { ok: false, message: "Hay dos puntos en el mismo vértice: falta alguno." };
}

/** n2b-151 · «2 h por mesa, 1 h por silla, 8 h»: 2x + y ≤ 8. */
export function checkRestriccion(a: number, b: number, c: number): Check {
  if (a === 2 && b === 1 && c === 8) return { ok: true, message: "Conseguido: 2 h por cada una de las x mesas y 1 h por cada silla: 2x + y ≤ 8." };
  if (a === 1 && b === 2) return { ok: false, message: "Están cambiados: las mesas (x) necesitan 2 h y las sillas (y), 1 h." };
  return { ok: false, message: `${a === 1 ? "" : es(a)}x + ${b === 1 ? "" : es(b)}y ≤ ${es(c)} no es «2 h por mesa, 1 h por silla y 8 h disponibles».` };
}

/** n2b-152 · Máximo de Z = 30x + 20y en la región de n2b-150: (2, 4), Z = 140. */
export const Z = (p: P2) => 30 * p[0] + 20 * p[1];
export const inRegion150 = (p: P2) => p[0] >= 0 && p[1] >= 0 && p[0] + p[1] <= 6 && 2 * p[0] + p[1] <= 8;
export function checkOptimo(p: P2): Check {
  if (!inRegion150(p)) return { ok: false, message: `(${es(p[0])}, ${es(p[1])}) no cumple las restricciones: no es un plan posible.` };
  if (eq(p, [2, 4])) return { ok: true, message: "Conseguido: Z(0, 0) = 0, Z(4, 0) = 120, Z(2, 4) = 140, Z(0, 6) = 120. El máximo, 140 €, está en el vértice (2, 4)." };
  return { ok: false, message: `Z(${es(p[0])}, ${es(p[1])}) = ${es(Z(p))}. Compara los valores en los vértices.` };
}

/** n2b-153 · Recta de nivel 30x + 20y = k: último contacto con la región en k = 140. */
export function checkNivel(k: number): Check {
  if (k === 140) return { ok: true, message: "Conseguido: con Z = 140 la recta de nivel solo toca la región en (2, 4). Más arriba ya no toca ningún punto factible." };
  if (k > 140) return { ok: false, message: `Con Z = ${es(k)} la recta ya no toca la región: ese beneficio es imposible.` };
  return { ok: false, message: `Con Z = ${es(k)} la recta todavía atraviesa la región: se puede ganar más.` };
}

/** n2b-154 · Región de n2b-150 con Z = a·x + 20y: infinitas soluciones si a = 20 (lado x + y = 6) o a = 40 (lado 2x + y = 8). */
export const vmax = (a: number, b: number, vs: P2[]) => Math.max(...vs.map(([x, y]) => a * x + b * y));
export function checkInfinitas(a: number): Check {
  if (a === 20) return { ok: true, message: "Conseguido: Z = 20x + 20y es paralela al lado x + y = 6. Vale 120 en (0, 6), en (2, 4) y en todo el lado entre ellos: infinitas soluciones." };
  if (a === 40) return { ok: true, message: "Conseguido: Z = 40x + 20y es paralela al lado 2x + y = 8. Vale 160 en (4, 0), en (2, 4) y en todo el lado entre ellos: infinitas soluciones." };
  return { ok: false, message: `Con Z = ${es(a)}x + 20y el máximo se alcanza en un solo vértice: la recta de nivel no es paralela a ningún lado.` };
}

/** n2b-155 · 2x + y ≤ 10, x + y ≤ 7, x ≤ 4, x, y ≥ 0; Z = 5x + 4y: máximo 31 en (3, 4). */
export const R155: Half[] = [
  [2, 1, 10],
  [1, 1, 7],
  [1, 0, 4],
  [-1, 0, 0],
  [0, -1, 0],
];
export const in155 = ([x, y]: P2) => x >= 0 && y >= 0 && x <= 4 && x + y <= 7 && 2 * x + y <= 10;
export function checkProduccion(p: P2): Check {
  if (!in155(p)) return { ok: false, message: `(${es(p[0])}, ${es(p[1])}) no cumple las restricciones.` };
  if (eq(p, [3, 4])) return { ok: true, message: "Conseguido: Z(0, 7) = 28, Z(3, 4) = 31, Z(4, 2) = 28, Z(4, 0) = 20. Máximo: 31 € con 3 de A y 4 de B." };
  return { ok: false, message: "La recta de nivel que pasa por tu punto todavía deja región por encima: se puede ganar más." };
}

/** n2b-156 · Dieta: 2x + y ≥ 8, x + 2y ≥ 10; Z = 3x + 2y mínimo 14 en (2, 4). */
export function checkDieta(k: number): Check {
  if (k === 14) return { ok: true, message: "Conseguido: Z(0, 8) = 16, Z(2, 4) = 14, Z(10, 0) = 30. Coste mínimo: 14 € con 2 raciones de X y 4 de Y." };
  if (k < 14) return { ok: false, message: `Con Z = ${es(k)} la recta no toca la región: esa dieta no cubre los mínimos.` };
  return { ok: false, message: `Con Z = ${es(k)} la recta aún atraviesa la región: hay dietas más baratas.` };
}

/** n2b-157 · Transporte: x = A→T1, y = A→T2. Coste −x + 3y + 210, mínimo 195 en (30, 5). */
export const cost157 = (x: number, y: number) => 3 * x + 5 * y + 4 * (30 - x) + 2 * (45 - y);
export const ok157 = (x: number, y: number) => x >= 0 && y >= 0 && x <= 30 && y <= 45 && x + y <= 50 && 75 - x - y <= 40;
export function checkTransporte(x: number, y: number): Check {
  if (!ok157(x, y)) return { ok: false, message: x + y > 50 ? "A solo tiene 50 unidades." : "B solo tiene 40 unidades: A tiene que enviar al menos 35." };
  if (x === 30 && y === 5) return { ok: true, message: "Conseguido: A manda 30 a T₁ y 5 a T₂; B manda 0 a T₁ y 40 a T₂. Coste 90 + 25 + 0 + 80 = 195 €." };
  return { ok: false, message: `Ese reparto cuesta ${es(cost157(x, y))} €. Hay uno más barato.` };
}

/** n2b-158 · «Al menos 8 de proteínas: 2 por ración de X, 1 por ración de Y»: 2x + y ≥ 8. */
export function checkTraducir(a: number, b: number, c: number, ge: boolean): Check {
  if (a === 2 && b === 1 && c === 8 && ge) return { ok: true, message: "Conseguido: 2x + y ≥ 8. «Al menos» se traduce por ≥." };
  if (a === 2 && b === 1 && c === 8) return { ok: false, message: "Los números están bien, pero «al menos» es ≥, no ≤." };
  return { ok: false, message: "Cada ración de X aporta 2 unidades, cada una de Y aporta 1, y hacen falta 8 como mínimo." };
}

/** n2b-159 · Vértices (0, 0), (5, 0), (3, 4), (0, 3); Z = 2x + 3y: máximo 18 en (3, 4), mínimo 0 en (0, 0). */
export function checkCompleto(max: P2, min: P2): Check {
  const okMax = eq(max, [3, 4]);
  const okMin = eq(min, [0, 0]);
  if (okMax && okMin) return { ok: true, message: "Conseguido: Z vale 0, 10, 18 y 9 en los vértices. Máximo 18 en (3, 4) y mínimo 0 en (0, 0)." };
  if (!okMax) return { ok: false, message: `El máximo no está en (${es(max[0])}, ${es(max[1])}): evalúa Z = 2x + 3y en los cuatro vértices.` };
  return { ok: false, message: `El mínimo no está en (${es(min[0])}, ${es(min[1])}): evalúa Z en los vértices.` };
}
