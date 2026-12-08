import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Tema 22 (ampliación: sistemas CAD): un punto de una curva de Bézier cuadrática por puntos medios (De Casteljau),
 * con mediatrices trazadas a compás. Lápices: arcos y mediatrices finos; la curva, resultado, en grueso.
 */

export const ETIQUETAS_CAD: Record<string, string> = {
  bzA: "A", bzC: "C", bzB: "B", bzM1: "M₁", bzM2: "M₂", bzS: "S",
  bzX1: "", bzX2: "", bzY1: "", bzY2: "", bzZ1: "", bzZ2: "",
};

const medio = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** Los dos cortes de los arcos de radio r con centros en a y b (los extremos de la mediatriz). */
function cortes(a: P, b: P, r: number): [P, P] {
  const m = medio(a, b);
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const h = Math.sqrt(r * r - (d / 2) ** 2);
  const n: P = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
  return [[m[0] + h * n[0], m[1] + h * n[1]], [m[0] - h * n[0], m[1] - h * n[1]]];
}

function bezierPuntoMedio(): Construccion {
  const A: P = [120, 300];
  const C: P = [300, 90];
  const B: P = [480, 300];
  const r = 170;
  const M1 = medio(A, C);
  const M2 = medio(C, B);
  const S = medio(M1, M2);
  const [X1, X2] = cortes(A, C, r);
  const [Y1, Y2] = cortes(C, B, r);
  const [Z1, Z2] = cortes(M1, M2, r);
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  const mediatriz = (a: string, b: string, p: string, q: string, m: string, nombre: string, texto: string) => {
    add({ k: "arco", c: a, hacia: p, ang: [-15, 15] }, { title: `Mediatriz de ${nombre}`, text: texto });
    add({ k: "arco", c: a, hacia: q, ang: [-15, 15] });
    add({ k: "arco", c: b, hacia: p, ang: [-15, 15] });
    add({ k: "arco", c: b, hacia: q, ang: [-15, 15] });
    ops.push({ k: "marca", p }, { k: "marca", p: q });
    add({ k: "recta", a: p, b: q }, { title: `Punto medio de ${nombre}`, text: `La recta por los dos cortes es la mediatriz: corta a ${nombre} en su punto medio.` });
    ops.push({ k: "marca", p: m });
  };
  add({ k: "medir", de: "r1", a: "r2" }, { title: "Abertura r", text: "Se toma la abertura $r$, mayor que la mitad de los segmentos que se van a dividir: sirve para las tres mediatrices.", fact: "Abertura r" });
  mediatriz("bzA", "bzC", "bzX1", "bzX2", "bzM1", "AC", "Con centros en $A$ y en $C$ y radio $r$ se trazan arcos que se cortan a los dos lados de $AC$.");
  mediatriz("bzC", "bzB", "bzY1", "bzY2", "bzM2", "CB", "Lo mismo con centros en $C$ y $B$.");
  add({ k: "recta", a: "bzM1", b: "bzM2" }, { title: "Segundo nivel", text: "Se unen los dos puntos medios: el segmento $M_1M_2$ es **tangente** a la curva." });
  mediatriz("bzM1", "bzM2", "bzZ1", "bzZ2", "bzS", "M₁M₂", "Con centros en $M_1$ y $M_2$, otros dos pares de arcos.");
  add({ k: "curva", a: "bzA", c: "bzC", b: "bzB" }, { title: "La curva de Bézier", text: "El punto medio $S$ de $M_1M_2$ está en la curva. Se traza en grueso la **curva de Bézier** de nodos $A$ y $B$ y manejador $C$: pasa por $A$, $S$ y $B$, es tangente a $AC$ y $CB$ en los nodos y a $M_1M_2$ en $S$." });
  return {
    titulo: "Un punto de una curva de Bézier",
    intro: "Una curva de Bézier **cuadrática** tiene dos **nodos** $A$ y $B$ y un **manejador** $C$. Su punto central se obtiene con **puntos medios** (algoritmo de De Casteljau): los de $AC$ y $CB$, y el medio del segmento que los une. Los puntos medios se hallan a compás, con mediatrices.",
    pts: { r1: [24, 60], r2: [24 + r, 60], bzA: A, bzC: C, bzB: B, bzM1: M1, bzM2: M2, bzS: S, bzX1: X1, bzX2: X2, bzY1: Y1, bzY2: Y2, bzZ1: Z1, bzZ2: Z2 },
    rotulos: { bzM1: [-30, -2], bzM2: [10, -2], bzS: [-4, 20], bzC: [-4, -10] },
    dados: ["bzA", "bzC", "bzB", "r1", "r2"],
    datos: [{ a: "r1", b: "r2", nombre: "r", color: "ambar" }],
    base: [["bzA", "bzC"], ["bzC", "bzB"]],
    suave: [["bzA", "bzC"], ["bzC", "bzB"]],
    radioMin: 30,
    radioMax: 230,
    escala: 0.8,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_CAD = {
  "bezier-punto-medio": bezierPuntoMedio(),
} satisfies Record<string, Construccion>;
