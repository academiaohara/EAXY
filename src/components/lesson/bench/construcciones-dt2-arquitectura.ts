import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 1: arco parabólico de luz y flecha dadas, por envolventes.
 * La parábola es tangente a los lados del triángulo A–V–B en A y B; V está a doble altura que la flecha.
 * Lápices: lados y envolventes finos; el arco, resultado, en grueso.
 */

export const ETIQUETAS_DT2_ARQUITECTURA: Record<string, string> = {
  apA: "A", apB: "B", apV: "V", apF: "F",
  ...Object.fromEntries([1, 2, 3, 4, 5].flatMap((i) => [[`apa${i}`, String(i)], [`apb${i}`, String(i)]])),
};

/**
 * Rótulos de las divisiones fuera del triángulo y apartados de la prolongación de su envolvente:
 * cerca de V la envolvente sale hacia fuera, así que el número se pone de lado.
 */
const ROTULOS_DIVISIONES: Record<string, [number, number]> = {
  apa1: [-16, -4], apa2: [-16, -4], apa3: [-16, -4], apa4: [-20, 6], apa5: [-20, 6],
  apb1: [12, 6], apb2: [12, 6], apb3: [8, -4], apb4: [8, -4], apb5: [8, -4],
};

function arcoParabolico(): Construccion {
  const A: P = [100, 320];
  const B: P = [500, 320];
  const f = 120; // flecha
  const V: P = [300, 320 - 2 * f];
  const n = 6;
  const pts: Record<string, P> = { apA: A, apB: B, apV: V, apF: [300, 320 - f] };
  for (let i = 1; i < n; i += 1) {
    const t = i / n;
    pts[`apa${i}`] = [A[0] + t * (V[0] - A[0]), A[1] + t * (V[1] - A[1])];
    pts[`apb${i}`] = [V[0] + t * (B[0] - V[0]), V[1] + t * (B[1] - V[1])];
  }
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  for (let i = 1; i < n; i += 1) {
    add({ k: "recta", a: `apa${i}`, b: `apb${i}` }, i === 1
      ? { title: "Primera envolvente", text: "Los lados $AV$ y $VB$ están divididos en seis partes iguales, numeradas en el mismo sentido: de $A$ hacia $V$ y de $V$ hacia $B$. Se une el punto 1 de un lado con el 1 del otro: es una **tangente** al arco." }
      : { title: `Envolvente ${i}`, text: `Se une el punto ${i} de $AV$ con el ${i} de $VB$. Las rectas envuelven la curva sin pasar por ella.` });
  }
  add({ k: "curva", a: "apA", c: "apV", b: "apB" }, { title: "El arco parabólico", text: "Se traza en grueso la curva **tangente** a todas las rectas: es una **parábola**, tangente a $AV$ en $A$ y a $VB$ en $B$. Su punto más alto, la **clave**, está a la mitad de altura que $V$: es la flecha $f$." });
  return {
    titulo: "Arco parabólico por envolventes",
    intro: "Se quiere un **arco parabólico** de luz $AB$ y flecha $f$, como el cable de un puente colgante o un arco que trabaja a compresión. El vértice $V$ del triángulo de tangentes está a **doble altura** que la flecha, y sus lados ya están divididos en partes iguales.",
    pts,
    dados: ["apA", "apB", "apV", ...[1, 2, 3, 4, 5].flatMap((i) => [`apa${i}`, `apb${i}`])],
    rotulos: { apV: [-4, -10], ...ROTULOS_DIVISIONES },
    datos: [],
    base: [["apA", "apV"], ["apV", "apB"], ["apA", "apB"]],
    suave: [["apA", "apV"], ["apV", "apB"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_ARQUITECTURA = {
  "arco-parabolico": arcoParabolico(),
} satisfies Record<string, Construccion>;
