import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Tema 21 (ampliación: sistema cónico): perspectiva frontal de un cuadrado apoyado en el geometral, con el punto
 * principal P y el punto de distancia D. Lápices: fugas y diagonal finas; el cuadrado, resultado, en grueso.
 */

export const ETIQUETAS_CONICO: Record<string, string> = {
  coL: "L", coT: "T", coH1: "", coH2: "LH", coP: "P", coD: "D", coA: "A", coB: "B", coA1: "A₁", coB1: "B₁",
};

function cuadradoFrontal(): Construccion {
  const LT = 300;
  const LH = 150;
  const Pp: P = [300, LH];
  const D: P = [80, LH];
  const A: P = [390, LT];
  const B: P = [510, LT];
  /* A₁: corte de la diagonal B–D con la fuga A–P; B₁, en la fuga B–P a la misma altura */
  const corte = (a: P, b: P, c: P, d: P): P => {
    const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]);
    const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den;
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  };
  const A1 = corte(B, D, A, Pp);
  const B1: P = [B[0] + ((A1[1] - B[1]) * (Pp[0] - B[0])) / (Pp[1] - B[1]), A1[1]];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "recta", a: "coA", b: "coP" }, { title: "Fuga de A", text: "El lado del cuadrado que parte de $A$ hacia el fondo es **perpendicular al cuadro**: fuga al **punto principal** $P$. Se traza la recta $AP$." });
  add({ k: "recta", a: "coB", b: "coP" }, { title: "Fuga de B", text: "Lo mismo desde $B$: la recta $BP$ lleva el otro lado del cuadrado hacia el fondo." });
  add({ k: "recta", a: "coB", b: "coD" }, { title: "Diagonal al punto de distancia", text: "La **diagonal** del cuadrado que sale de $B$ forma 45° con el cuadro: fuga al **punto de distancia** $D$. Corta a la fuga de $A$ en el vértice de fondo $A_1$." });
  ops.push({ k: "marca", p: "coA1" });
  add({ k: "paralelas", recta: ["coL", "coT"], marcas: ["coA1"], cortes: ["coB1"] }, { title: "Lado del fondo", text: "El lado del fondo es **paralelo al cuadro**: por $A_1$ se traza la paralela a $LT$ hasta la fuga de $B$, en $B_1$.", fact: "Paralela" });
  ops.push({ k: "marca", p: "coB1" });
  add({ k: "lados", pts: ["coA", "coB", "coB1", "coA1"] }, { title: "El cuadrado en perspectiva", text: "Se repasa en grueso el cuadrado $ABB_1A_1$: el lado $AB$, en el cuadro, en verdadera magnitud; el del fondo, más corto, porque está más lejos." });
  return {
    titulo: "Perspectiva frontal de un cuadrado",
    intro: "Un cuadrado del geometral tiene su lado $AB$ apoyado en la **línea de tierra**. Se conocen el **punto principal** $P$ y el **punto de distancia** $D$ en la línea del horizonte. Se busca su perspectiva: los lados de fondo fugan a $P$ y la diagonal, a 45°, a $D$.",
    pts: { coL: [40, LT], coT: [560, LT], coH1: [40, LH], coH2: [560, LH], coP: Pp, coD: D, coA: A, coB: B, coA1: A1, coB1: B1 },
    rotulos: { coP: [-5, -10], coD: [-5, -10], coH2: [8, 4], coL: [-4, -8], coT: [-6, -8], coA: [-6, 18], coB: [-6, 18], coA1: [-26, -6], coB1: [8, -6] },
    soloRotulo: ["coH2"],
    dados: ["coL", "coT", "coP", "coD", "coA", "coB", "coH2"],
    datos: [],
    base: [["coL", "coT"], ["coH1", "coH2"]],
    suave: [["coH1", "coH2"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_CONICO = {
  "conico-cuadrado-frontal": cuadradoFrontal(),
} satisfies Record<string, Construccion>;
