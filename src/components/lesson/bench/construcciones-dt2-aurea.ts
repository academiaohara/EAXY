import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 2 del libro (Donostiarra): sección áurea de un segmento por potencia (§7, Fig. 28)
 * y rectángulo áureo a partir de un cuadrado (§9). Lápices: construcción fina; resultado en grueso.
 */

export const ETIQUETAS_DT2_AUREA: Record<string, string> = {
  gsP: "P", gsT: "T", gsTop: "", gsX1: "", gsX2: "", gsM: "", gsO: "O", gsA: "A", gsA2: "A'", gsS: "S",
  grA: "A", grB: "B", grC: "C", grD: "D", grL: "", grX1: "", grX2: "", grM: "M", grE: "E", grF: "F",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sobre = (a: P, b: P, t: number): P => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
function cortesCirc(a: P, ra: number, b: P, rb: number): [P, P] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: P = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: P = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}

/** Mediatriz a compás con la abertura ya tomada: cuatro arcos, los dos cortes y la recta. */
function mediatriz(add: (op: Op, nota?: Nota) => void, a: string, b: string, p: string, q: string, nota: Nota) {
  add({ k: "arco", c: a, hacia: p, ang: [-14, 14] }, nota);
  add({ k: "arco", c: a, hacia: q, ang: [-14, 14] });
  add({ k: "arco", c: b, hacia: p, ang: [-14, 14] });
  add({ k: "arco", c: b, hacia: q, ang: [-14, 14] });
  add({ k: "marca", p });
  add({ k: "marca", p: q });
  add({ k: "recta", a: p, b: q });
}

/* ───────────── Sección áurea de un segmento (Fig. 28) ───────────── */

function seccionAurea(): Construccion {
  const P0: P = [110, 300], T: P = [390, 300];
  const m = dist(P0, T);
  const O: P = [T[0], T[1] - m / 2];
  const PO = dist(P0, O);
  const A = sobre(P0, O, (PO - m / 2) / PO);
  const A2 = sobre(P0, O, (PO + m / 2) / PO);
  const S: P = [P0[0] + (PO - m / 2), P0[1]];
  const ab = 150;
  const [X1, X2] = cortesCirc(P0, ab, T, ab);
  const M: P = [(P0[0] + T[0]) / 2, P0[1]];
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["gsP", "gsT"], punto: "gsT", traza: ["gsT", "gsTop"] }, { title: "Perpendicular en T", text: "Se busca $x$ con $m^2 = x\\,(x + m)$: $m$ será la tangente desde $P$ a una circunferencia de diámetro $m$ tangente en $T$. Su centro está en la **perpendicular** a $PT$ por $T$.", fact: "90°" });
  add({ k: "medir", de: "gsd1", a: "gsd2" }, { title: "Mitad de m", text: "Para el radio $m/2$ se halla el punto medio de $PT$ con su mediatriz: abertura mayor que la mitad." });
  mediatriz(add, "gsP", "gsT", "gsX1", "gsX2", { title: "Mediatriz de PT", text: "Arcos con centros en $P$ y $T$; la recta por los cortes da el punto medio $M$." });
  add({ k: "marca", p: "gsM" });
  add({ k: "medir", de: "gsT", a: "gsM" }, { title: "Radio m/2", text: "Se toma $TM = m/2$." });
  add({ k: "arco", c: "gsT", hacia: "gsO", ang: [-10, 10] }, { title: "El centro O", text: "Se lleva $m/2$ sobre la perpendicular: el centro $O$." });
  add({ k: "marca", p: "gsO" });
  add({ k: "circulo", c: "gsO", hacia: "gsT" }, { title: "Circunferencia de diámetro m", text: "Con centro en $O$ y radio $m/2$: es tangente a $PT$ en $T$, así que la potencia de $P$ es $m^2$." });
  add({ k: "recta", a: "gsP", b: "gsO", hasta: "gsA2" }, { title: "Recta PO", text: "La recta $PO$ corta a la circunferencia en $A$ y $A'$: $PA \\cdot PA' = m^2$, con $PA' = PA + m$." });
  add({ k: "marca", p: "gsA" });
  add({ k: "marca", p: "gsA2" });
  add({ k: "medir", de: "gsP", a: "gsA" }, { title: "El segmento áureo", text: "$PA = x$ es la **sección áurea** de $m$. Se toma con el compás." });
  add({ k: "arco", c: "gsP", hacia: "gsS", ang: [-6, 30] }, { title: "Sobre el segmento", text: "Se lleva $x$ sobre $PT$ desde $P$: el punto $S$ divide a $PT$ en **media y extrema razón**." });
  add({ k: "marca", p: "gsS" });
  add({ k: "lados", pts: ["gsP", "gsS"] }, { title: "Sección áurea", text: "$PS$ es la sección áurea de $PT$: $PT / PS = \\varphi ≈ 1{,}618$. Y $PA'$ es el segmento del que $PT$ es la sección áurea." });
  return {
    titulo: "Sección áurea de un segmento",
    intro: "Se quiere dividir el segmento $PT = m$ en **media y extrema razón**: hallar $x$ con $\\dfrac{m}{x} = \\dfrac{x}{m - x}$. Se resuelve con la **potencia** de $P$ respecto de una circunferencia.",
    pts: { gsP: P0, gsT: T, gsTop: [T[0], 20], gsX1: X1, gsX2: X2, gsM: M, gsO: O, gsA: A, gsA2: A2, gsS: S, gsd1: [24, 40], gsd2: [24 + ab, 40] },
    rotulos: { gsP: [-16, 16], gsT: [6, 16], gsO: [8, 4], gsA: [-6, -12], gsA2: [6, -6], gsS: [-4, 18] },
    dados: ["gsP", "gsT", "gsd1", "gsd2"],
    datos: [{ a: "gsd1", b: "gsd2", nombre: "abertura", color: "ambar" }],
    base: [["gsP", "gsT"]],
    radioMax: 240,
    ops,
    notas,
  };
}

/* ───────────── Rectángulo áureo desde un cuadrado (§9) ───────────── */

function rectanguloAureo(): Construccion {
  const A: P = [120, 300];
  const s = 160;
  const B: P = [A[0] + s, A[1]], C: P = [A[0] + s, A[1] - s], D: P = [A[0], A[1] - s];
  const M: P = [A[0] + s / 2, A[1]];
  const E: P = [M[0] + dist(M, C), A[1]];
  const F: P = [E[0], D[1]];
  const ab = 90;
  const [X1, X2] = cortesCirc(A, ab, B, ab);
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "grd1", a: "grd2" }, { title: "Punto medio de AB", text: "Se parte del cuadrado $ABCD$. Primero, el punto medio $M$ de $AB$ con su mediatriz." });
  mediatriz(add, "grA", "grB", "grX1", "grX2", { title: "Mediatriz de AB", text: "Arcos con centros en $A$ y $B$; la recta por los cortes da $M$." });
  add({ k: "marca", p: "grM" });
  add({ k: "medir", de: "grM", a: "grC" }, { title: "Radio MC", text: "Se toma la distancia $MC$, la diagonal del medio cuadrado: $\\dfrac{\\sqrt5}{2}$ del lado." });
  add({ k: "arco", c: "grM", hacia: "grE", ang: [-4, 64] }, { title: "El punto E", text: "Con centro en $M$ se lleva $MC$ sobre la prolongación de $AB$: el punto $E$, con $AE = \\dfrac{1 + \\sqrt5}{2}\\,AB$." });
  add({ k: "marca", p: "grE" });
  add({ k: "perp", recta: ["grA", "grL"], punto: "grE", traza: ["grE", "grF"] }, { title: "Lado EF", text: "Por $E$ se levanta la perpendicular hasta la altura del lado $DC$: el vértice $F$.", fact: "90°" });
  add({ k: "marca", p: "grF" });
  add({ k: "lados", pts: ["grA", "grE", "grF", "grD"] }, { title: "Rectángulo áureo", text: "$AEFD$ es un **rectángulo áureo**: $AE / AD = \\varphi$. El rectángulo $BEFC$ que queda al quitar el cuadrado también es áureo." });
  return {
    titulo: "Rectángulo áureo",
    intro: "Se construye un **rectángulo áureo** cuyo lado menor es el lado del cuadrado $ABCD$: el lado mayor es $\\varphi$ veces el menor.",
    pts: { grA: A, grB: B, grC: C, grD: D, grL: [560, A[1]], grX1: X1, grX2: X2, grM: M, grE: E, grF: F, grd1: [24, 40], grd2: [24 + ab, 40] },
    rotulos: { grA: [-16, 16], grB: [-4, 18], grC: [-4, -10], grD: [-16, -6], grM: [-4, 18], grE: [4, 18], grF: [6, -8] },
    dados: ["grA", "grB", "grC", "grD", "grd1", "grd2"],
    datos: [{ a: "grd1", b: "grd2", nombre: "abertura", color: "ambar" }],
    base: [["grA", "grB"], ["grB", "grC"], ["grC", "grD"], ["grD", "grA"], ["grB", "grL"]],
    suave: [["grB", "grL"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_AUREA = {
  "seccion-aurea": seccionAurea(),
  "rectangulo-aureo": rectanguloAureo(),
} satisfies Record<string, Construccion>;
