import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 4 del libro (Donostiarra): inverso de un punto exterior conociendo la
 * circunferencia de puntos dobles (§18, Fig. 50), por el teorema del cateto. Lápices: construcción fina; resultado en grueso.
 */

export const ETIQUETAS_DT2_INVERSION: Record<string, string> = {
  ivO: "O", ivA: "A", ivX1: "", ivX2: "", ivN: "N", ivM: "M", ivAp: "A'",
};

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

function inversoPunto(): Construccion {
  const O: P = [160, 200];
  const k = 90; // radio de la c.p.d. = √K
  const A: P = [430, 220];
  const OA = dist(O, A);
  const N = sobre(O, A, 0.5);
  const [M] = cortesCirc(O, k, N, OA / 2).sort((p, q) => p[1] - q[1]);
  const Ap = sobre(O, A, (k * k) / (OA * OA));
  const ab = 160;
  const [X1, X2] = cortesCirc(O, ab, A, ab);
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "recta", a: "ivO", b: "ivA" }, { title: "Recta OA", text: "El inverso de $A$ está en la recta $OA$. Se une $O$ con $A$." });
  add({ k: "medir", de: "ivd1", a: "ivd2" }, { title: "Mediatriz de OA", text: "Para trazar la tangente desde $A$ a la c.p.d. se usa el **arco capaz de 90°** de $OA$: la circunferencia de diámetro $OA$. Primero, su centro: el punto medio $N$." });
  add({ k: "arco", c: "ivO", hacia: "ivX1", ang: [-14, 14] });
  add({ k: "arco", c: "ivO", hacia: "ivX2", ang: [-14, 14] });
  add({ k: "arco", c: "ivA", hacia: "ivX1", ang: [-14, 14] });
  add({ k: "arco", c: "ivA", hacia: "ivX2", ang: [-14, 14] });
  add({ k: "marca", p: "ivX1" });
  add({ k: "marca", p: "ivX2" });
  add({ k: "recta", a: "ivX1", b: "ivX2" });
  add({ k: "marca", p: "ivN" });
  add({ k: "medir", de: "ivN", a: "ivO" }, { title: "Radio NO", text: "Se toma el radio $NO = NA$." });
  add({ k: "arco", c: "ivN", hacia: "ivM", ang: [-15, 15] }, { title: "Punto de tangencia", text: "Con centro en $N$, un arco que corta a la c.p.d. en $M$. Como el ángulo $OMA$ es recto, $AM$ es **tangente** a la c.p.d." });
  add({ k: "marca", p: "ivM" });
  add({ k: "recta", a: "ivA", b: "ivM" }, { title: "La tangente", text: "La tangente $AM$; y $OM = \\sqrt K$ es el radio de la c.p.d." });
  add({ k: "perp", recta: ["ivO", "ivA"], punto: "ivM", traza: ["ivM", "ivAp"] }, { title: "El inverso", text: "La perpendicular por $M$ a $OA$ da $A'$. En el triángulo rectángulo $OMA$, el cateto $OM$ es media proporcional entre la hipotenusa $OA$ y su proyección $OA'$: $OA \\cdot OA' = OM^2 = K$.", fact: "90°" });
  add({ k: "marca", p: "ivAp" });
  add({ k: "lados", pts: ["ivO", "ivAp"] }, { title: "Inverso de A", text: "$A'$ es el **inverso** de $A$: está dentro de la c.p.d., porque $A$ está fuera. Si el punto dado fuera interior, el camino es el inverso: perpendicular por él y tangente en el corte." });
  return {
    titulo: "Inverso de un punto con la circunferencia de puntos dobles",
    intro: "Se conoce la **circunferencia de puntos dobles** (c.p.d.) de una inversión de centro $O$: su radio es $\\sqrt K$. Se busca el inverso $A'$ del punto exterior $A$.",
    pts: { ivO: O, ivA: A, ivX1: X1, ivX2: X2, ivN: N, ivM: M, ivAp: Ap, ivd1: [24, 40], ivd2: [24 + ab, 40] },
    rotulos: { ivO: [-16, 4], ivA: [8, 4], ivN: [-4, 18], ivM: [-4, -10], ivAp: [-4, 18] },
    dados: ["ivO", "ivA", "ivd1", "ivd2"],
    datos: [{ a: "ivd1", b: "ivd2", nombre: "abertura", color: "ambar" }],
    circulos: [{ c: "ivO", r: k }],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_INVERSION = {
  "inverso-punto-cpd": inversoPunto(),
} satisfies Record<string, Construccion>;
