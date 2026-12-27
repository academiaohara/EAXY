import type { Cx } from "./plano";

/**
 * Álgebra Lineal · Tema 2 (Sistemas de ecuaciones lineales y matrices): cuentas con matrices y corrección de los
 * retos de las lecciones B01…B07. Las matrices son listas de filas; las operaciones de fila trabajan con enteros.
 */

export const LEVEL = "Álgebra Lineal; Tema 2";

export type Check = { ok: boolean; message: string };
export type Matriz = number[][];

const EPS = 1e-9;
const limpio = (v: number) => (Math.abs(v) < EPS ? 0 : Number(v.toFixed(9)));

// ── Operaciones ─────────────────────────────────────────────────────────
export const copia = (m: Matriz): Matriz => m.map((fila) => [...fila]);

/** F_d → F_d + k·F_p. */
export function sumarFila(m: Matriz, d: number, p: number, k: number): Matriz {
  return m.map((fila, i) => (i === d ? fila.map((v, j) => limpio(v + k * m[p]![j]!)) : [...fila]));
}

/** F_d ↔ F_p. */
export function intercambiar(m: Matriz, d: number, p: number): Matriz {
  const out = copia(m);
  [out[d], out[p]] = [out[p]!, out[d]!];
  return out;
}

export function producto(a: Matriz, b: Matriz): Matriz {
  return a.map((fila) => b[0]!.map((_, j) => limpio(fila.reduce((s, v, k) => s + v * b[k]![j]!, 0))));
}

export const traspuesta = (m: Matriz): Matriz => m[0]!.map((_, j) => m.map((fila) => fila[j]!));

/** Determinante por desarrollo de la primera fila (matrices pequeñas). */
export function det(m: Matriz): number {
  if (m.length === 1) return m[0]![0]!;
  if (m.length === 2) return limpio(m[0]![0]! * m[1]![1]! - m[0]![1]! * m[1]![0]!);
  return limpio(
    m[0]!.reduce((s, v, j) => s + (j % 2 === 0 ? 1 : -1) * v * det(m.slice(1).map((fila) => fila.filter((_, c) => c !== j))), 0),
  );
}

/** Escalonada por Gauss (con números reales) y rango = número de filas no nulas. */
export function escalonada(m: Matriz): Matriz {
  const a = copia(m);
  let fila = 0;
  for (let col = 0; col < (a[0]?.length ?? 0) && fila < a.length; col += 1) {
    const piv = a.findIndex((f, i) => i >= fila && Math.abs(f[col]!) > EPS);
    if (piv === -1) continue;
    [a[fila], a[piv]] = [a[piv]!, a[fila]!];
    for (let i = fila + 1; i < a.length; i += 1) {
      const k = a[i]![col]! / a[fila]![col]!;
      a[i] = a[i]!.map((v, j) => limpio(v - k * a[fila]![j]!));
    }
    fila += 1;
  }
  return a;
}

export const rango = (m: Matriz): number => escalonada(m).filter((f) => f.some((v) => Math.abs(v) > EPS)).length;

/** Posiciones de los pivotes (primer elemento no nulo de cada fila), si la matriz ya es escalonada. */
export function pivotes(m: Matriz): [number, number][] {
  const out: [number, number][] = [];
  m.forEach((f, i) => {
    const j = f.findIndex((v) => Math.abs(v) > EPS);
    if (j !== -1) out.push([i, j]);
  });
  return out;
}

/** ¿Es escalonada? Cada pivote más a la derecha que el anterior y las filas nulas abajo. */
export function esEscalonada(m: Matriz): boolean {
  let ultimo = -1;
  let nula = false;
  for (const f of m) {
    const j = f.findIndex((v) => Math.abs(v) > EPS);
    if (j === -1) {
      nula = true;
      continue;
    }
    if (nula || j <= ultimo) return false;
    ultimo = j;
  }
  return true;
}

/** ¿Triangular superior? Ceros bajo la diagonal principal. */
export const esTriangular = (m: Matriz) => m.every((f, i) => f.slice(0, i).every((v) => Math.abs(v) < EPS));

/** Tipo de sistema según Rouché-Frobenius: `A` de coeficientes y `b` términos independientes. */
export function tipoSistema(a: Matriz, b: number[]): { rA: number; rAmp: number; tipo: "SCD" | "SCI" | "SI" } {
  const rA = rango(a);
  const rAmp = rango(a.map((f, i) => [...f, b[i]!]));
  const n = a[0]!.length;
  return { rA, rAmp, tipo: rA < rAmp ? "SI" : rA === n ? "SCD" : "SCI" };
}

export const TIPO_NOMBRE = { SCD: "compatible determinado", SCI: "compatible indeterminado", SI: "incompatible" } as const;

// ── 1. Matrices: las columnas son las imágenes de e₁ y e₂ ───────────────
export const R1 = { c1: [1, 0] as Cx, c2: [0, 1] as Cx, objetivo: [[2, 1], [1, 2]] as Matriz, min: [-3, -3] as Cx, max: [4, 3] as Cx };
export function checkR1(c1: Cx, c2: Cx): Check {
  if (c1[0] === 2 && c1[1] === 1 && c2[0] === 1 && c2[1] === 2)
    return { ok: true, message: "Eso es: la primera columna es la imagen de e₁, (2; 1), y la segunda la de e₂, (1; 2). La matriz es (2 1; 1 2)." };
  if (c1[0] === 1 && c1[1] === 2 && c2[0] === 2 && c2[1] === 1)
    return { ok: false, message: "El paralelogramo coincide, pero las columnas están cambiadas: el lado azul, la imagen de e₁, tiene que acabar en (2; 1)." };
  return { ok: false, message: "Cada columna es la imagen de un vector de la base: lleva la primera al vértice (2; 1) y la segunda al (1; 2)." };
}

// ── 2. Determinante: área con signo ─────────────────────────────────────
export const R2 = { c1: [2, 1] as Cx, c2: [0, 1] as Cx, objetivo: -4, min: [-3, -3] as Cx, max: [4, 3] as Cx };
export const det2 = (c1: Cx, c2: Cx) => c1[0] * c2[1] - c1[1] * c2[0];
export function checkR2(c2: Cx): Check {
  const d = det2(R2.c1, c2);
  if (d === R2.objetivo) return { ok: true, message: "Eso es: el paralelogramo mide 4 y las columnas van en sentido horario, así que el determinante es −4." };
  if (d === -R2.objetivo) return { ok: false, message: "El área ya es 4, pero el giro de la primera a la segunda columna es antihorario: el signo sale positivo." };
  if (d === 0) return { ok: false, message: "Las dos columnas están alineadas: el paralelogramo se aplasta y el determinante es 0." };
  return { ok: false, message: `Ahora el determinante vale ${d}. Busca un paralelogramo de área 4 recorrido en sentido horario.` };
}

// ── 3. Triangular con operaciones de fila ───────────────────────────────
export const R3 = [
  [1, 2, -1],
  [2, 5, 1],
  [-1, 1, 4],
] as Matriz;
export function checkR3(m: Matriz): Check {
  if (esTriangular(m)) {
    const d = m.reduce((s, f, i) => s * f[i]!, 1);
    return { ok: true, message: `Eso es: ya es triangular y el determinante es el producto de la diagonal, ${d}. Las operaciones del tipo Fᵢ + k·Fⱼ no lo han cambiado.` };
  }
  return { ok: false, message: "Aún quedan números bajo la diagonal. Haz ceros en la primera columna con F₁ y después en la segunda con F₂." };
}

// ── 4. Rango con parámetros (matriz de examen) ──────────────────────────
export const R4 = { a: 2, b: 0, min: -3, max: 3 };
/** Escalonada de M(a, b) del examen: filas (1 1 1 0), (0 −a −a 0), (0 0 1−a b−2), (0 0 0 0). */
export const escalonadaR4 = (a: number, b: number): Matriz => [
  [1, 1, 1, 0],
  [0, -a, -a, 0],
  [0, 0, 1 - a, b - 2],
  [0, 0, 0, 0],
]
  .map((f) => f.map(limpio))
  .sort((f, g) => Number(f.every((v) => v === 0)) - Number(g.every((v) => v === 0)));
export const matrizR4 = (a: number, b: number): Matriz => [
  [1, 1, 1, 0],
  [1, 1 - a, 1 - a, 0],
  [3, 3 - 2 * a, 4 - 3 * a, b - 2],
  [2, 2 - a, 3 - 2 * a, b - 2],
];
export function checkR4(a: number, b: number): Check {
  const r = rango(matrizR4(a, b));
  if (r === 2)
    return {
      ok: true,
      message: a === 0 ? "Eso es: con a = 0 la segunda fila se anula y queda rango 2, sea cual sea b." : "Eso es: con a = 1 y b = 2 se anulan las dos últimas filas y el rango es 2.",
    };
  if (a === 1) return { ok: false, message: "Con a = 1 la tercera fila es (0 0 0 b − 2): aún es un pivote si b no es 2." };
  return { ok: false, message: `Ahora el rango es ${r}. Busca un valor de a que deje sin pivote la segunda fila, o que anule la tercera.` };
}

// ── 5. Dos rectas: un sistema incompatible ─────────────────────────────
/** Recta 1 fija: x + y = 2. La recta 2 pasa por P y Q. */
export const R5 = { p: [0, -2] as Cx, qq: [2, 0] as Cx, min: [-4, -3] as Cx, max: [4, 3] as Cx };
export const R5_RECTA1 = { a: 1, b: 1, c: 2 };
/** Ecuación a·x + b·y = c de la recta que pasa por P y Q. */
export function rectaPorDos(p: Cx, q: Cx) {
  const a = q[1] - p[1];
  const b = p[0] - q[0];
  return { a, b, c: a * p[0] + b * p[1] };
}
export function sistemaR5(p: Cx, q: Cx) {
  const r = rectaPorDos(p, q);
  return tipoSistema([[R5_RECTA1.a, R5_RECTA1.b], [r.a, r.b]], [R5_RECTA1.c, r.c]);
}
export function checkR5(p: Cx, q: Cx): Check {
  if (p[0] === q[0] && p[1] === q[1]) return { ok: false, message: "P y Q coinciden: así no queda definida ninguna recta." };
  const s = sistemaR5(p, q);
  if (s.tipo === "SI") return { ok: true, message: "Eso es: las rectas son paralelas y distintas. rango A = 1 y rango A* = 2: el sistema es incompatible." };
  if (s.tipo === "SCI") return { ok: false, message: "Has puesto la misma recta: hay infinitas soluciones (compatible indeterminado). Sepárala sin girarla." };
  return { ok: false, message: "Las rectas se cortan en un punto: el sistema es compatible determinado. Tienen que ser paralelas y sin tocarse." };
}

// ── 6. Homogéneo con soluciones no nulas ───────────────────────────────
/** det de la matriz del sistema homogéneo de la hoja: (α − 2)(α + 2)(α + 4). */
export const detR6 = (a: number) => (a - 2) * (a + 2) * (a + 4);
export const R6 = { valores: [-3, 0, 3], min: -5, max: 3, paso: 0.5, raices: [-4, -2, 2] };
export function checkR6(valores: number[]): Check {
  const ordenados = [...valores].sort((x, y) => x - y);
  if (ordenados.every((v, k) => v === R6.raices[k])) return { ok: true, message: "Eso es: en α = −4, −2 y 2 el determinante se anula, el rango baja de 3 y aparecen soluciones no nulas." };
  const bien = valores.filter((v) => detR6(v) === 0).length;
  if (new Set(valores).size < valores.length) return { ok: false, message: "Dos asas están en el mismo valor: busca tres valores distintos." };
  return { ok: false, message: `Hay ${bien} asa${bien === 1 ? "" : "s"} donde el determinante es 0. Lleva las tres a los cortes de la curva con el eje.` };
}

// ── 7. Inversa por Gauss-Jordan ────────────────────────────────────────
export const R7 = [
  [1, 2, 1, 0],
  [1, 3, 0, 1],
] as Matriz;
export function checkR7(m: Matriz): Check {
  const izq = m.map((f) => f.slice(0, 2));
  if (izq[0]![0] === 1 && izq[0]![1] === 0 && izq[1]![0] === 0 && izq[1]![1] === 1)
    return { ok: true, message: `Eso es: a la izquierda queda I y a la derecha la inversa, (${m[0]![2]} ${m[0]![3]}; ${m[1]![2]} ${m[1]![3]}).` };
  return { ok: false, message: "A la izquierda aún no está la identidad. Primero un cero bajo el 1 de arriba; después, otro encima del pivote de abajo." };
}
