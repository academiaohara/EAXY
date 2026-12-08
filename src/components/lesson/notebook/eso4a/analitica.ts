/**
 * 4.º ESO A · 12 Geometría analítica (n4a-89 a n4a-96): datos y correcciones
 * de los retos, sin React, para los tests. Todos los puntos son enteros.
 */

export type Check = { ok: boolean; message: string };
export type V = [number, number];

const es = (n: number, digits = 2) =>
  n.toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");
export const pt = ([x, y]: V) => `(${es(x)}, ${es(y)})`;
export const sub = (p: V, q: V): V => [p[0] - q[0], p[1] - q[1]];

/** Plano con la misma escala en los dos ejes (para que los ángulos rectos se vean rectos). */
export const PLANE = { xMin: -3, xMax: 10, yMin: -1.5, yMax: 6.6 } as const;

/** n4a-89 · Vector CD igual a AB. */
export const V89 = { A: [-2, 1] as V, B: [2, 3] as V, C: [3, 2] as V };
export function checkVectorIgual(D: V): Check {
  const ab = sub(V89.B, V89.A);
  const cd = sub(D, V89.C);
  if (cd[0] === ab[0] && cd[1] === ab[1]) {
    return { ok: true, message: `Conseguido: CD = D − C = ${pt(cd)} = AB. Mismo módulo, dirección y sentido.` };
  }
  return {
    ok: false,
    message: `CD = D − C = ${pt(cd)}, pero AB = B − A = ${pt(ab)}. Para ser iguales, las dos coordenadas tienen que coincidir.`,
  };
}

/** n4a-90 · Vector AB de módulo 5, ni horizontal ni vertical, con A = (1, 1). */
export const A90: V = [1, 1];
export function checkModulo5(B: V): Check {
  const [x, y] = sub(B, A90);
  const m2 = x * x + y * y;
  if (x === 0 || y === 0) {
    return { ok: false, message: `AB = ${pt([x, y])} es ${x === 0 ? "vertical" : "horizontal"}. Busca uno inclinado con módulo 5.` };
  }
  if (m2 !== 25) {
    return { ok: false, message: `|AB| = √(${es(x)}² + ${es(y)}²) = √${es(m2)}, no 5. Hace falta que x² + y² = 25.` };
  }
  return { ok: true, message: `Conseguido: |AB| = √(${es(x * x)} + ${es(y * y)}) = √25 = 5.` };
}

/** n4a-91 · w = u + 2v con u = (3, 1) y v = (1, 2), dibujado desde P = (−2, −1). */
export const V91 = { u: [3, 1] as V, v: [1, 2] as V, P: [-2, -1] as V };
export function checkCombinacion(W: V): Check {
  const w = sub(W, V91.P);
  const target: V = [V91.u[0] + 2 * V91.v[0], V91.u[1] + 2 * V91.v[1]];
  if (w[0] === target[0] && w[1] === target[1]) {
    return { ok: true, message: "Conseguido: u + 2v = (3, 1) + (2, 4) = (5, 5)." };
  }
  return {
    ok: false,
    message: `Tu vector es ${pt(w)}. 2v = (2, 4), y u + 2v se obtiene sumando coordenada a coordenada con u = (3, 1).`,
  };
}

/** n4a-92 · B tal que M = (1, 3) sea el punto medio de A = (−2, 1) y B. */
export const V92 = { A: [-2, 1] as V, M: [1, 3] as V };
export function checkSimetrico(B: V): Check {
  const m: V = [(V92.A[0] + B[0]) / 2, (V92.A[1] + B[1]) / 2];
  if (m[0] === V92.M[0] && m[1] === V92.M[1]) {
    return { ok: true, message: "Conseguido: B = (4, 5). El punto medio de A y B es ((−2 + 4)/2, (1 + 5)/2) = (1, 3)." };
  }
  return {
    ok: false,
    message: `Con B = ${pt(B)}, el punto medio es ${pt(m)}, no (1, 3). M está a mitad de camino: de A a M hay lo mismo que de M a B.`,
  };
}

/** n4a-93 · P en el eje X a distancia 5 de A = (2, 4). */
export const A93: V = [2, 4];
export function checkDistanciaEje(px: number): Check {
  const d2 = (px - A93[0]) ** 2 + A93[1] ** 2;
  if (d2 === 25) {
    return { ok: true, message: `Conseguido: d = √(${es((px - 2) ** 2)} + 16) = √25 = 5. ${px === 5 ? "La otra solución es (−1, 0)." : "La otra solución es (5, 0)."}` };
  }
  return { ok: false, message: `Con P = (${es(px)}, 0), d = √(${es((px - 2) ** 2)} + 4²) = √${es(d2)}, no 5.` };
}

/** n4a-94 · B tal que la recta AB, con A = (−2, 1), tenga vector dirección (3, 2). */
export const A94: V = [-2, 1];
export const D94: V = [3, 2];
export function checkDireccion(B: V): Check {
  const [x, y] = sub(B, A94);
  if (x === 0 && y === 0) return { ok: false, message: "B coincide con A: con un solo punto no hay recta." };
  if (x * D94[1] - y * D94[0] === 0) {
    return { ok: true, message: `Conseguido: AB = ${pt([x, y])} es proporcional a (3, 2). La pendiente es 2/3.` };
  }
  return {
    ok: false,
    message: `AB = ${pt([x, y])} no es proporcional a (3, 2): ${es(x)}/3 y ${es(y)}/2 no coinciden. La recta tiene que subir 2 por cada 3 hacia la derecha.`,
  };
}

/** n4a-95 · Recta por T = (4, 0) paralela a r, de vector dirección (2, 1). */
export const T95: V = [4, 0];
export const D95: V = [2, 1];
export function checkParalela(Q: V): Check {
  const [x, y] = sub(Q, T95);
  if (x === 0 && y === 0) return { ok: false, message: "Q coincide con T: mueve Q para trazar la recta." };
  if (x * D95[1] - y * D95[0] === 0) {
    return { ok: true, message: `Conseguido: TQ = ${pt([x, y])} es proporcional a (2, 1): las dos rectas tienen pendiente 1/2.` };
  }
  return { ok: false, message: `La recta TQ tiene pendiente ${x === 0 ? "infinita" : es(y / x)}, y r tiene 1/2. Las paralelas tienen la misma pendiente.` };
}

/** n4a-96 · Recta por T = (4, 1) perpendicular a r, de vector dirección (3, 1). */
export const T96: V = [4, 1];
export const D96: V = [3, 1];
export function checkPerpendicular(Q: V): Check {
  const [x, y] = sub(Q, T96);
  if (x === 0 && y === 0) return { ok: false, message: "Q coincide con T: mueve Q para trazar la recta." };
  const dot = x * D96[0] + y * D96[1];
  if (dot === 0) {
    return { ok: true, message: `Conseguido: TQ = ${pt([x, y])} y (3, 1) son perpendiculares: ${es(x)} · 3 + ${es(y)} · 1 = 0. Pendientes 1/3 y −3.` };
  }
  return {
    ok: false,
    message: `TQ = ${pt([x, y])}: ${es(x)} · 3 + ${es(y)} · 1 = ${es(dot)}, no 0. Un vector perpendicular a (3, 1) es (−1, 3).`,
  };
}
