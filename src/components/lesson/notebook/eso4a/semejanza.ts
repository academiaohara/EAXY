/**
 * 4.º ESO A · 11 La semejanza (n4a-81 a n4a-88): modelos y correcciones de
 * los retos, sin React, para los tests.
 */

export type Check = { ok: boolean; message: string };

const es = (n: number, digits = 2) =>
  n.toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;

/** n4a-81 · Rectángulo semejante al de 2 × 3 (base × altura) con perímetro 20. */
export function checkRectanguloSemejante(w: number, h: number): Check {
  if (!close(w * 3, h * 2)) {
    return {
      ok: false,
      message: `Base ${es(w)} y altura ${es(h)}: la base no es los 2/3 de la altura, como en el modelo de 2 × 3. Su esquina tiene que caer en la diagonal del modelo.`,
    };
  }
  const p = 2 * (w + h);
  if (!close(p, 20)) {
    return {
      ok: false,
      message: `Es semejante al modelo (razón ${es(w / 2)}), pero su perímetro es ${es(p)}, no 20. El perímetro se multiplica por la razón: 10 · k = 20.`,
    };
  }
  return { ok: true, message: "Conseguido: 4 × 6 es el modelo 2 × 3 multiplicado por k = 2, y su perímetro es 10 · 2 = 20." };
}

/** n4a-82 · Mapa a escala 1 : 1 500 000 (1 cm del mapa = 15 km): B a 180 km de A. */
export const KM_POR_CM = 15;
export function checkEscalaMapa(cm: number): Check {
  const km = cm * KM_POR_CM;
  if (!close(km, 180)) {
    return {
      ok: false,
      message: `B está a ${es(cm, 1)} cm de A en el mapa: en la realidad son ${es(cm, 1)} · 15 = ${es(km, 1)} km, no 180 km.`,
    };
  }
  return { ok: true, message: "Conseguido: 12 cm · 1 500 000 = 18 000 000 cm = 180 km." };
}

/** n4a-83 · Figura de 3 u² ampliada con razón k: se busca un área de 27 u². */
export const AREA_BASE = 3;
export function checkAmpliacionArea(k: number): Check {
  const area = AREA_BASE * k * k;
  if (!close(area, 27)) {
    return {
      ok: false,
      message: `Con razón k = ${es(k, 1)} el área se multiplica por k² = ${es(k * k, 2)}: 3 · ${es(k * k, 2)} = ${es(area, 2)} u², no 27 u².`,
    };
  }
  return { ok: true, message: "Conseguido: 27 = 3 · 9, así que k² = 9 y k = 3. Las longitudes se triplican y el área se multiplica por 9." };
}

/** n4a-84 · Triángulo con AB = 12 y BC = 18: DE ∥ BC debe medir 12. */
export function checkTalesDE(ad: number): Check {
  const de = (18 * ad) / 12;
  if (!close(de, 12)) {
    return {
      ok: false,
      message: `Con AD = ${es(ad, 1)}, la razón es ${es(ad, 1)}/12 y DE = 18 · ${es(ad, 1)}/12 = ${es(de, 2)}, no 12.`,
    };
  }
  return { ok: true, message: "Conseguido: AD/AB = DE/BC ⇒ AD/12 = 12/18 ⇒ AD = 8." };
}

/**
 * n4a-85 · Triángulo ABC = (0, 0), (4, 0), (0, 3), de lados 3, 4 y 5. El
 * alumno mueve C′ con A′ = (5, 0) y B′ = (13, 0) fijos. Vale cualquier C′ que
 * dé un triángulo semejante (lados proporcionales a 3, 4 y 5).
 */
export const A2: [number, number] = [5, 0];
export const B2: [number, number] = [13, 0];
const dist = (p: [number, number], q: [number, number]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
export function checkTrianguloSemejante(cx: number, cy: number): Check {
  const c: [number, number] = [cx, cy];
  const sides = [dist(A2, B2), dist(B2, c), dist(c, A2)].sort((a, b) => a - b);
  const [s0, s1, s2] = sides as [number, number, number];
  if (cy <= 0) return { ok: false, message: "C′ tiene que estar por encima de A′B′ para que haya triángulo." };
  const k = s0 / 3;
  if (close(s1 / 4, k, 1e-6) && close(s2 / 5, k, 1e-6)) {
    return {
      ok: true,
      message: `Conseguido: los lados miden ${es(s0)}, ${es(s1)} y ${es(s2)}, proporcionales a 3, 4 y 5 con razón k = ${es(k)}.`,
    };
  }
  return {
    ok: false,
    message: `Los lados miden ${es(s0)}, ${es(s1)} y ${es(s2)}: al dividirlos entre 3, 4 y 5 salen ${es(s0 / 3)}, ${es(s1 / 4)} y ${es(s2 / 5)}, que no son iguales.`,
  };
}

/**
 * n4a-86 · Edificio de 9 m con la sombra hasta x = 12. La vara mide 1,5 m:
 * su punta toca el rayo de sol cuando 9 − 0,75 · x = 1,5, es decir, x = 10.
 */
export function checkVaraSombra(x: number): Check {
  const ray = 9 - 0.75 * x;
  if (close(ray, 1.5)) {
    return { ok: true, message: "Conseguido: la sombra de la vara mide 12 − 10 = 2 m. Por semejanza, H/12 = 1,5/2, y H = 9 m." };
  }
  return {
    ok: false,
    message:
      ray > 1.5
        ? `En x = ${es(x, 1)} el rayo pasa a ${es(ray, 2)} m de altura, por encima de la punta de la vara: acércala al final de la sombra.`
        : `En x = ${es(x, 1)} el rayo pasa a ${es(Math.max(ray, 0), 2)} m de altura, por debajo de la punta: la vara tapa el sol. Aléjala del final de la sombra.`,
  };
}

/** n4a-87 · Tronco de cono de radios 35 y 20 y altura 9: el vértice del cono completo está a 21. */
export function checkVerticeTronco(apex: number): Check {
  const x = apex - 9;
  if (close(apex, 21)) {
    return { ok: true, message: "Conseguido: x/20 = (x + 9)/35 ⇒ 35x = 20x + 180 ⇒ x = 12. El vértice está a 9 + 12 = 21." };
  }
  return {
    ok: false,
    message: `Con el vértice a ${es(apex)} de la base, el cono pequeño mide ${es(x)}: ${es(x)}/20 = ${es(x / 20, 3)} y ${es(apex)}/35 = ${es(apex / 35, 3)} no coinciden. La generatriz tiene que pasar por los dos bordes.`,
  };
}

/** n4a-88 · Centro de la homotecia que lleva el triángulo F en F′ (razón 2, centro (2, 1)). */
export const CENTRO: [number, number] = [2, 1];
export const F: [number, number][] = [
  [4, 2],
  [6, 2],
  [4, 4],
];
export const F2: [number, number][] = F.map(([x, y]) => [CENTRO[0] + 2 * (x - CENTRO[0]), CENTRO[1] + 2 * (y - CENTRO[1])]);
export function checkCentroHomotecia(ox: number, oy: number): Check {
  if (close(ox, CENTRO[0]) && close(oy, CENTRO[1])) {
    return { ok: true, message: "Conseguido: O = (2, 1). Cada vértice de F′ está en la recta que sale de O por el de F, al doble de distancia: k = 2." };
  }
  // ¿Cuántos rayos O → vértice de F pasan por su vértice de F′?
  const aligned = F.filter(([x, y], i) => {
    const [x2, y2] = F2[i]!;
    return close((x - ox) * (y2 - oy) - (y - oy) * (x2 - ox), 0);
  }).length;
  return {
    ok: false,
    message: `Desde O = (${es(ox)}, ${es(oy)}) solo ${aligned === 1 ? "1 rayo pasa" : `${aligned} rayos pasan`} por su vértice de F′. En el centro, los tres rayos atraviesan los dos triángulos.`,
  };
}
