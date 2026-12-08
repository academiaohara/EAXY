import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 5: métodos del sistema diédrico (RD 243/2022).
 * Épura: LT horizontal, alzado arriba y planta abajo. Cinco prácticas: abatimiento de un punto, verdadera forma de
 * un triángulo por afinidad, verdadera magnitud por giro, por cambio de plano y por triángulo de abatimiento.
 * Lápices: referencias y construcción finas; resultados en grueso.
 */

export const ETIQUETAS_DT2_DIEDRICO: Record<string, string> = {
  /* plano α común a las dos primeras prácticas */
  qlt0: "", qlt: "LT", qN: "", qh2: "hα", qv2: "vα",
  /* abatimiento de un punto */
  qaPp: "P'", qaPv: "P''", qaP0: "", qaM: "M", qaK: "K", qaPab: "(P)",
  /* verdadera forma */
  qfA: "A'", qfB: "B'", qfC: "C'", qfAab: "(A)", qfBab: "(B)", qfCab: "(C)", qf1: "1", qf2: "2",
  /* giro */
  qglt0: "", qglt: "LT", qgAp: "A'", qgAv: "A''", qgBp: "B'", qgBv: "B''", qgB1p: "B₁'", qgB1v: "B₁''", qge: "e''",
  /* cambio de plano */
  qclt0: "", qclt: "LT", qcAp: "A'", qcAv: "A''", qcBp: "B'", qcBv: "B''", qcA0: "", qcB0: "", qcL1: "", qcL2: "LT₁", qcfA: "", qcfB: "", qcA1: "A₁''", qcB1: "B₁''",
  /* triángulo de abatimiento */
  qtlt0: "", qtlt: "LT", qtAp: "A'", qtAv: "A''", qtBp: "B'", qtBv: "B''", qtH: "", qtK: "K",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const unit = (a: P, b: P): P => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const mas = (p: P, u: P, k: number): P => [p[0] + u[0] * k, p[1] + u[1] * k];
const pie = (p: P, a: P, u: P): P => mas(a, u, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]);
const angDe = (c: P, p: P) => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;
function corte(p1: P, p2: P, p3: P, p4: P): P {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}

/* ───────────── Plano α: h_α sale de N hacia abajo a la derecha; v_α sube a 45° ───────────── */

const LT = 150;
const N: P = [300, LT];
const DH = [0.3, 1, 0];
const DV = [1, 0, 1];
const NORMAL = [DH[1] * DV[2] - DH[2] * DV[1], DH[2] * DV[0] - DH[0] * DV[2], DH[0] * DV[1] - DH[1] * DV[0]];
/** Cota del punto del plano cuya planta es p (alejamiento = y − LT). */
const cota = (p: P) => -(NORMAL[0] * (p[0] - N[0]) + NORMAL[1] * (p[1] - LT)) / NORMAL[2];
const U: P = unit([0, 0], [DH[0], DH[1]]);
const H2: P = mas(N, U, (355 - LT) / U[1]);
const V2: P = [N[0] + 130, LT - 130];
/** Abatimiento sobre el PH, hacia el lado de h_α contrario a la planta. */
const abatido = (p: P): P => { const M = pie(p, N, U); const r = Math.hypot(dist(p, M), cota(p)); return mas(M, unit(p, M), r); };
const PLANO = { qlt0: [30, LT] as P, qlt: [590, LT] as P, qN: N, qh2: H2, qv2: V2 };
const BASE_PLANO: [string, string][] = [["qlt0", "qlt"], ["qN", "qh2"], ["qN", "qv2"]];

/* ───────────── Abatimiento de un punto ───────────── */

function abatimientoPunto(): Construccion {
  const Pp: P = [400, 215];
  const z = cota(Pp);
  const Pv: P = [Pp[0], LT - z];
  const M = pie(Pp, N, U);
  const K = mas(Pp, U, z);
  const Pab = abatido(Pp);
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["qN", "qh2"], punto: "qaPp", traza: ["qaPp", "qaPab"] }, { title: "Perpendicular a la charnela", text: "Al abatir, $P$ gira en un plano perpendicular a $h_\\alpha$: su abatido está en la **perpendicular a $h_\\alpha$ por $P'$**. Corta a la charnela en $M$.", fact: "90°" });
  add({ k: "marca", p: "qaM" });
  add({ k: "medir", de: "qaP0", a: "qaPv" }, { title: "La cota de P", text: "Se toma con el compás la **cota** de $P$: la distancia de $P''$ a la LT." });
  add({ k: "paralelas", recta: ["qN", "qh2"], marcas: ["qaPp"], cortes: ["qaK"] }, { title: "Triángulo de abatimiento", text: "Por $P'$ se traza la paralela a la charnela: es el otro cateto del triángulo de abatimiento, perpendicular a $MP'$.", fact: "Paralela" });
  add({ k: "arco", c: "qaPp", hacia: "qaK", ang: [-10, 10] }, { title: "Se lleva la cota", text: "Con centro en $P'$ se lleva la cota sobre esa paralela: $K$." });
  add({ k: "marca", p: "qaK" });
  add({ k: "recta", a: "qaM", b: "qaK" }, { title: "La hipotenusa", text: "$MK$ es la hipotenusa: la **distancia real** de $P$ a la charnela, el radio del giro." });
  add({ k: "medir", de: "qaM", a: "qaK" }, { title: "Radio MK", text: "Se toma $MK$ con el compás." });
  add({ k: "arco", c: "qaM", hacia: "qaPab", ang: [-10, 10] }, { title: "El punto abatido", text: "Con centro en $M$ se lleva $MK$ sobre la perpendicular: $(P)$, el punto **abatido**. Está más lejos de la charnela que $P'$." });
  add({ k: "marca", p: "qaPab" });
  return {
    titulo: "Abatimiento de un punto de un plano",
    intro: "El punto $P$ ($P'$, $P''$) está en el plano oblicuo $\\alpha$. Se abate sobre el plano horizontal girando alrededor de la traza $h_\\alpha$, la **charnela**.",
    pts: { ...PLANO, qaPp: Pp, qaPv: Pv, qaP0: [Pp[0], LT], qaM: M, qaK: K, qaPab: Pab },
    rotulos: { qaPp: [8, 4], qaPv: [8, -4], qaM: [-20, 4], qaK: [8, 4], qaPab: [-30, -6], qlt: [6, 4], qh2: [6, 4], qv2: [6, -4] },
    soloRotulo: ["qlt", "qh2", "qv2"],
    dados: ["qlt", "qh2", "qv2", "qaPp", "qaPv", "qaP0"],
    datos: [],
    base: [...BASE_PLANO, ["qaPp", "qaPv"]],
    suave: [["qaPp", "qaPv"]],
    radioMin: 30,
    ops,
    notas,
  };
}

/* ───────────── Verdadera forma de un triángulo por afinidad ───────────── */

function verdaderaForma(): Construccion {
  const A: P = [345, 210], B: P = [420, 165], C: P = [435, 285];
  const [Aab, Bab, Cab] = [A, B, C].map(abatido);
  const n1 = corte(A, B, N, H2);
  const n2 = corte(A, C, N, H2);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "qfB", b: "qfA", hasta: "qf1" }, { title: "El lado AB hasta la charnela", text: "La proyección y el abatimiento son figuras **afines**: eje $h_\\alpha$, dirección perpendicular a ella. Se prolonga $B'A'$ hasta la charnela: el punto doble $1$." });
  add({ k: "marca", p: "qf1" });
  add({ k: "recta", a: "qf1", b: "qfAab", hasta: "qfBab" }, { title: "Su homóloga", text: "La recta abatida pasa por $1$ y por $(A)$. Se prolonga." });
  add({ k: "perp", recta: ["qN", "qh2"], punto: "qfB", traza: ["qfB", "qfBab"] }, { title: "(B)", text: "La perpendicular a la charnela por $B'$ corta a la recta anterior en $(B)$.", fact: "90°" });
  add({ k: "marca", p: "qfBab" });
  add({ k: "recta", a: "qfC", b: "qfA", hasta: "qf2" }, { title: "El lado AC hasta la charnela", text: "Igual con el lado $C'A'$: corta a la charnela en $2$." });
  add({ k: "marca", p: "qf2" });
  add({ k: "recta", a: "qf2", b: "qfAab", hasta: "qfCab" }, { title: "Su homóloga", text: "La recta $2(A)$, prolongada." });
  add({ k: "perp", recta: ["qN", "qh2"], punto: "qfC", traza: ["qfC", "qfCab"] }, { title: "(C)", text: "La perpendicular a la charnela por $C'$ da $(C)$.", fact: "90°" });
  add({ k: "marca", p: "qfCab" });
  add({ k: "lados", pts: ["qfAab", "qfBab", "qfCab"] }, { title: "Verdadera forma", text: "El triángulo $(A)(B)(C)$ es la **verdadera forma** del triángulo: en él se miden lados, ángulos y área reales." });
  return {
    titulo: "Verdadera forma de un triángulo",
    intro: "El triángulo $ABC$ está en el plano $\\alpha$. Se conoce su planta $A'B'C'$ y el abatido $(A)$ de un vértice. El resto se obtiene por **afinidad**, sin abatir cada punto.",
    pts: { ...PLANO, qfA: A, qfB: B, qfC: C, qfAab: Aab, qfBab: Bab, qfCab: Cab, qf1: n1, qf2: n2 },
    rotulos: { qfA: [8, -2], qfB: [8, -6], qfC: [8, 6], qfAab: [-30, -6], qfBab: [-30, -4], qfCab: [-30, 4], qf1: [8, 6], qf2: [-16, -4], qlt: [6, 4], qh2: [6, 4], qv2: [6, -4] },
    soloRotulo: ["qlt", "qh2", "qv2"],
    dados: ["qlt", "qh2", "qv2", "qfA", "qfB", "qfC", "qfAab"],
    datos: [],
    base: [...BASE_PLANO, ["qfA", "qfB"], ["qfB", "qfC"], ["qfC", "qfA"]],
    ops,
    notas,
  };
}

/* ───────────── Verdadera magnitud por giro ───────────── */

function giroVM(): Construccion {
  const L = 180;
  const Ap: P = [220, 250], Av: P = [220, 110];
  const Bp: P = [360, 300], Bv: P = [360, 50];
  const r = dist(Ap, Bp);
  const B1p: P = [Ap[0] + r, Ap[1]];
  const B1v: P = [B1p[0], Bv[1]];
  const a0 = angDe(Ap, Bp);
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "qgAp", a: "qgBp" }, { title: "Radio del giro", text: "El eje vertical pasa por $A$, que no se mueve. Se toma el radio $A'B'$." });
  add({ k: "arco", c: "qgAp", hacia: "qgB1p", ang: [a0 - 4, 4] }, { title: "Giro de la planta", text: "Con centro en $A' = e'$ se gira $B'$ hasta $B_1'$, en la paralela a la LT por $A'$: el segmento queda **frontal**." });
  add({ k: "marca", p: "qgB1p" });
  add({ k: "perp", recta: ["qglt0", "qglt"], punto: "qgB1p", traza: ["qgB1p", "qgB1v"] }, { title: "Referencia de B₁", text: "Por $B_1'$ se levanta la línea de referencia, perpendicular a la LT.", fact: "90°" });
  add({ k: "paralelas", recta: ["qglt0", "qglt"], marcas: ["qgBv"], cortes: ["qgB1v"] }, { title: "La cota no cambia", text: "En un giro de eje vertical la **cota se conserva**: $B''$ se desplaza paralelo a la LT hasta la referencia, en $B_1''$.", fact: "Paralela" });
  add({ k: "marca", p: "qgB1v" });
  add({ k: "lados", pts: ["qgAv", "qgB1v"] }, { title: "Verdadera magnitud", text: "$A''B_1''$ es la **verdadera magnitud** del segmento; el ángulo que forma con la LT es el de la recta con el plano horizontal." });
  return {
    titulo: "Verdadera magnitud por giro",
    intro: "Se busca la verdadera magnitud del segmento $AB$ con un **giro de eje vertical** que pasa por $A$: se gira hasta que el segmento sea **frontal**.",
    pts: { qglt0: [40, L], qglt: [580, L], qgAp: Ap, qgAv: Av, qgBp: Bp, qgBv: Bv, qgB1p: B1p, qgB1v: B1v, qge: [Av[0], 24] },
    rotulos: { qgAp: [-22, 6], qgAv: [-26, 4], qgBp: [8, 14], qgBv: [-26, -6], qgB1p: [8, 14], qgB1v: [8, -6], qglt: [6, 4], qge: [6, 4] },
    soloRotulo: ["qglt", "qge"],
    dados: ["qglt", "qgAp", "qgAv", "qgBp", "qgBv", "qge"],
    datos: [],
    base: [["qglt0", "qglt"], ["qgAp", "qgBp"], ["qgAv", "qgBv"], ["qgAp", "qgAv"], ["qgBp", "qgBv"], ["qgAv", "qge"]],
    suave: [["qgAp", "qgAv"], ["qgBp", "qgBv"], ["qgAv", "qge"]],
    radioMax: 230,
    ops,
    notas,
  };
}

/* ───────────── Verdadera magnitud por cambio de plano ───────────── */

function cambioVM(): Construccion {
  const L = 110;
  const Ap: P = [150, 170], Bp: P = [330, 200];
  const Av: P = [150, 70], Bv: P = [330, 20];
  const u = unit(Ap, Bp);
  const n: P = [-u[1], u[0]];
  const a1 = mas(Ap, n, 40);
  const fA = pie(Ap, a1, u), fB = pie(Bp, a1, u);
  const A1 = mas(fA, n, L - Av[1]);
  const B1 = mas(fB, n, L - Bv[1]);
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["qcL1", "qcL2"], punto: "qcAp", traza: ["qcAp", "qcA1"] }, { title: "Referencia nueva de A", text: "La nueva proyección vertical está en la **perpendicular a $LT_1$** por la planta $A'$, que se conserva. Corta a $LT_1$ en un punto.", fact: "90°" });
  add({ k: "marca", p: "qcfA" });
  add({ k: "medir", de: "qcA0", a: "qcAv" }, { title: "La cota de A", text: "El plano horizontal no cambia, así que la **cota se conserva**: se toma la cota de $A$ (de $A''$ a la LT)." });
  add({ k: "arco", c: "qcfA", hacia: "qcA1", ang: [-10, 10] }, { title: "A₁''", text: "Se lleva desde $LT_1$, al otro lado de la planta: $A_1''$." });
  add({ k: "marca", p: "qcA1" });
  add({ k: "perp", recta: ["qcL1", "qcL2"], punto: "qcBp", traza: ["qcBp", "qcB1"] }, { title: "Referencia nueva de B", text: "Igual con $B'$.", fact: "90°" });
  add({ k: "marca", p: "qcfB" });
  add({ k: "medir", de: "qcB0", a: "qcBv" }, { title: "La cota de B", text: "Se toma la cota de $B$." });
  add({ k: "arco", c: "qcfB", hacia: "qcB1", ang: [-10, 10] }, { title: "B₁''", text: "Y se lleva desde $LT_1$: $B_1''$." });
  add({ k: "marca", p: "qcB1" });
  add({ k: "lados", pts: ["qcA1", "qcB1"] }, { title: "Verdadera magnitud", text: "Como $LT_1$ es paralela a $A'B'$, el segmento es frontal respecto del nuevo plano: $A_1''B_1''$ es su **verdadera magnitud**." });
  return {
    titulo: "Verdadera magnitud por cambio de plano",
    intro: "Se sustituye el plano vertical por otro **paralelo al segmento**: su nueva línea de tierra $LT_1$ es paralela a $A'B'$. El objeto no se mueve.",
    pts: { qclt0: [40, L], qclt: [560, L], qcAp: Ap, qcAv: Av, qcBp: Bp, qcBv: Bv, qcA0: [Ap[0], L], qcB0: [Bp[0], L], qcL1: mas(a1, u, -110), qcL2: mas(a1, u, 400), qcfA: fA, qcfB: fB, qcA1: A1, qcB1: B1 },
    rotulos: { qcAp: [-22, 6], qcAv: [-26, 4], qcBp: [8, -6], qcBv: [8, -4], qcA1: [-34, 4], qcB1: [8, 6], qclt: [6, 4], qcL2: [6, 4] },
    soloRotulo: ["qclt", "qcL2"],
    dados: ["qclt", "qcL2", "qcAp", "qcAv", "qcBp", "qcBv", "qcA0", "qcB0"],
    datos: [],
    base: [["qclt0", "qclt"], ["qcL1", "qcL2"], ["qcAp", "qcBp"], ["qcAv", "qcBv"], ["qcAp", "qcAv"], ["qcBp", "qcBv"]],
    suave: [["qcAp", "qcAv"], ["qcBp", "qcBv"]],
    radioMin: 30,
    ops,
    notas,
  };
}

/* ───────────── Triángulo de abatimiento ───────────── */

function trianguloVM(): Construccion {
  const L = 150;
  const Ap: P = [180, 230], Bp: P = [380, 280];
  const Av: P = [180, 90], Bv: P = [380, 40];
  const dz = Av[1] - Bv[1];
  const u = unit(Ap, Bp);
  const n: P = [-u[1], u[0]];
  const K = mas(Bp, n, dz);
  const H: P = [Bv[0], Av[1]];
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["qtlt0", "qtlt"], marcas: ["qtAv"], cortes: ["qtH"] }, { title: "Diferencia de cotas", text: "Por $A''$ se traza la paralela a la LT hasta la referencia de $B$: el segmento que queda hasta $B''$ es la **diferencia de cotas** $\\Delta z$.", fact: "Paralela" });
  add({ k: "marca", p: "qtH" });
  add({ k: "medir", de: "qtH", a: "qtBv" }, { title: "Se toma Δz", text: "Se toma $\\Delta z$ con el compás." });
  add({ k: "perp", recta: ["qtAp", "qtBp"], punto: "qtBp", traza: ["qtBp", "qtK"] }, { title: "Perpendicular en B'", text: "En $B'$ se levanta la perpendicular a la planta $A'B'$.", fact: "90°" });
  add({ k: "arco", c: "qtBp", hacia: "qtK", ang: [-10, 10] }, { title: "Se lleva Δz", text: "Sobre ella, desde $B'$, se lleva $\\Delta z$: el punto $K$." });
  add({ k: "marca", p: "qtK" });
  add({ k: "lados", pts: ["qtAp", "qtK"] }, { title: "Verdadera magnitud", text: "La hipotenusa $A'K$ del triángulo rectángulo $A'B'K$ es la **verdadera magnitud** del segmento, y el ángulo en $A'$ es el que forma la recta con el **plano horizontal**." });
  return {
    titulo: "Triángulo de abatimiento",
    intro: "El método más rápido para la verdadera magnitud: un triángulo rectángulo con un cateto la **planta** $A'B'$ y el otro la **diferencia de cotas** de los extremos.",
    pts: { qtlt0: [60, L], qtlt: [560, L], qtAp: Ap, qtAv: Av, qtBp: Bp, qtBv: Bv, qtH: H, qtK: K },
    rotulos: { qtAp: [-22, 6], qtAv: [-26, 4], qtBp: [8, -6], qtBv: [8, -4], qtK: [8, 6], qtlt: [6, 4] },
    soloRotulo: ["qtlt"],
    dados: ["qtlt", "qtAp", "qtAv", "qtBp", "qtBv"],
    datos: [],
    base: [["qtlt0", "qtlt"], ["qtAp", "qtBp"], ["qtAv", "qtBv"], ["qtAp", "qtAv"], ["qtBp", "qtBv"]],
    suave: [["qtAp", "qtAv"], ["qtBp", "qtBv"]],
    radioMin: 30,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_DIEDRICO = {
  "abatimiento-punto-plano": abatimientoPunto(),
  "verdadera-forma-triangulo": verdaderaForma(),
  "giro-verdadera-magnitud": giroVM(),
  "cambio-plano-verdadera-magnitud": cambioVM(),
  "triangulo-abatimiento": trianguloVM(),
} satisfies Record<string, Construccion>;
