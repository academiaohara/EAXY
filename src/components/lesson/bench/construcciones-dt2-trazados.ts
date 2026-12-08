import type { Construccion, Nota, Op, P } from "./construcciones-datos";
import { conLibres } from "./construcciones-libres";

/**
 * Dibujo Técnico 2º Bachillerato, tema 1 del libro (Donostiarra): trazados en el plano.
 * Recta concurrente con dos rectas que se cortan fuera del dibujo (§3), bisectriz de un ángulo de vértice
 * inaccesible (§4), triángulo con el arco capaz (§9) y camino mínimo por simetría (§15).
 * Lápices: construcción fina; soluciones en grueso.
 */

export const ETIQUETAS_DT2_TRAZADOS: Record<string, string> = {
  /* rectas r y s que se cortan fuera del dibujo (comunes a las dos primeras prácticas) */
  ur1: "", ur2: "r", us1: "", us2: "s",
  uaP: "P", uaN: "N", uaM: "M", uaN2: "N'", uaM2: "M'", uaP2: "P'",
  ubA: "A", ubB: "B", ubT1: "", ubT2: "t", ubX1: "", ubX2: "", ubX3: "", ubY: "", ubZ: "", ubW1: "", ubW2: "", ubW3: "", ubY2: "", ubZ2: "", ubP: "P", ubQ: "Q",
  ucB: "B", ucC: "C", ucM1: "", ucM2: "", ucR: "", ucO: "O", ucK: "", ucA1: "A₁", ucA2: "A₂",
  udr1: "", udr2: "r", udA: "A", udB: "B", udH: "", udA2: "A'", udP: "P",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const rad = (d: number) => (d * Math.PI) / 180;
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const unit = (a: P, b: P): P => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const mas = (p: P, u: P, k: number): P => [p[0] + u[0] * k, p[1] + u[1] * k];
const angDe = (u: P) => (Math.atan2(-u[1], u[0]) * 180) / Math.PI;
function corte(p1: P, p2: P, p3: P, p4: P): P {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
function cortesCirc(a: P, ra: number, b: P, rb: number): [P, P] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: P = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: P = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}

/* r y s convergen hacia la derecha; su vértice V queda fuera del papel */
const R1: P = [40, 70], R2: P = [580, 150];
const S1: P = [40, 320], S2: P = [580, 220];
const enR = (x: number): P => [x, R1[1] + ((x - R1[0]) * (R2[1] - R1[1])) / (R2[0] - R1[0])];
const enS = (x: number): P => [x, S1[1] + ((x - S1[0]) * (S2[1] - S1[1])) / (S2[0] - S1[0])];
const V = corte(R1, R2, S1, S2);
const RECTAS = { ur1: R1, ur2: R2, us1: S1, us2: S2 };
const ROT_RECTAS: Record<string, [number, number]> = { ur2: [6, -4], us2: [6, 14] };

/* ───────────── Recta por P concurrente con r y s (§3, Fig. 4) ───────────── */

/**
 * Solo P es dato. N (en r), M (en s) y N' (en r, más cerca del vértice) los elige el alumno: `e.uaN`, `e.uaM` y
 * `e.uaN2` son los que ha tocado (por defecto, en x = 110, 110 y 330).
 */
function concurrente(e: Record<string, P> = {}): Construccion {
  const P0: P = [160, 190];
  const N = e.uaN ?? enR(110), M = e.uaM ?? enS(110); // N, M y P forman un triángulo claro
  const N2 = e.uaN2 ?? enR(330);
  const M2 = corte(N2, mas(N2, unit(N, M), 10), S1, S2);
  const P2 = corte(N2, mas(N2, unit(N, P0), 10), M2, mas(M2, unit(M, P0), 10));
  const { ops, notas, add } = lista();
  add({ k: "marca", p: "uaN", libre: true });
  add({ k: "recta", a: "uaP", b: "uaN" }, { title: "Una recta por P", text: "Por $P$ se traza una recta **cualquiera** hasta $r$: la corta en $N$, un punto elegido a voluntad." });
  add({ k: "marca", p: "uaM", libre: true });
  add({ k: "recta", a: "uaP", b: "uaM" }, { title: "Otra recta por P", text: "Otra recta cualquiera por $P$ corta a $s$ en $M$." });
  add({ k: "recta", a: "uaN", b: "uaM" }, { title: "El triángulo NMP", text: "Se une $N$ con $M$: queda el triángulo auxiliar $NMP$." });
  add({ k: "marca", p: "uaN2", libre: true }, { title: "Otro punto de r", text: "Se elige a voluntad otro punto $N'$ de $r$, más cerca del vértice." });
  add({ k: "paralelas", recta: ["uaN", "uaM"], marcas: ["uaN2"], cortes: ["uaM2"] }, { title: "Lado paralelo a NM", text: "Por $N'$ se traza la paralela a $NM$: corta a $s$ en $M'$.", fact: "Paralela" });
  add({ k: "marca", p: "uaM2" });
  add({ k: "paralelas", recta: ["uaN", "uaP"], marcas: ["uaN2"], cortes: ["uaP2"] }, { title: "Lado paralelo a NP", text: "Por $N'$, la paralela a $NP$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["uaM", "uaP"], marcas: ["uaM2"], cortes: ["uaP2"] }, { title: "Lado paralelo a MP", text: "Por $M'$, la paralela a $MP$: se corta con la anterior en $P'$. El triángulo $N'M'P'$ es **homotético** de $NMP$ desde el vértice inaccesible.", fact: "Paralela" });
  add({ k: "marca", p: "uaP2" });
  add({ k: "recta", a: "uaP", b: "uaP2" }, { title: "La recta pedida", text: "$P$ y $P'$ están alineados con el centro de la homotecia, que es el vértice de $r$ y $s$: la recta $PP'$ **concurre** con ellas fuera del dibujo." });
  add({ k: "lados", pts: ["uaP", "uaP2"] });
  return {
    titulo: "Recta concurrente con dos rectas que se cortan fuera del dibujo",
    intro: "Las rectas $r$ y $s$ se cortan fuera del papel. Se quiere la recta que pasa por $P$ y por ese punto inaccesible.",
    pts: { ...RECTAS, uaP: P0, uaN: N, uaM: M, uaN2: N2, uaM2: M2, uaP2: P2 },
    rotulos: { ...ROT_RECTAS, uaP: [-16, 4], uaN: [-6, -10], uaM: [-6, 18], uaN2: [-6, -10], uaM2: [-6, 18], uaP2: [6, -8] },
    soloRotulo: ["ur2", "us2"],
    dados: ["ur2", "us2", "uaP"],
    datos: [],
    base: [["ur1", "ur2"], ["us1", "us2"]],
    ops,
    notas,
  };
}

/* ───────────── Bisectriz de un ángulo de vértice inaccesible (§4, Fig. 5) ───────────── */

function bisectrizInaccesible(): Construccion {
  const A = enR(200), B = enS(260);
  const rho = 50;
  const uAV = unit(A, V), uAB = unit(A, B), uAm: P = [-uAV[0], -uAV[1]];
  const uBV = unit(B, V), uBA = unit(B, A), uBm: P = [-uBV[0], -uBV[1]];
  const X1 = mas(A, uAV, rho), X2 = mas(A, uAB, rho), X3 = mas(A, uAm, rho);
  const Y: P = [X1[0] + X2[0] - A[0], X1[1] + X2[1] - A[1]];
  const Z: P = [X3[0] + X2[0] - A[0], X3[1] + X2[1] - A[1]];
  const W1 = mas(B, uBV, rho), W2 = mas(B, uBA, rho), W3 = mas(B, uBm, rho);
  const Y2: P = [W1[0] + W2[0] - B[0], W1[1] + W2[1] - B[1]];
  const Z2: P = [W3[0] + W2[0] - B[0], W3[1] + W2[1] - B[1]];
  const Pi = corte(A, Y, B, Y2);
  const Qe = corte(A, Z, B, Z2);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "ubT1", b: "ubT2" }, { title: "Una secante", text: "Se traza una secante $t$ cualquiera que corta a $r$ en $A$ y a $s$ en $B$. Con el vértice inaccesible $V$ forma un triángulo $VAB$." });
  add({ k: "medir", de: "ubd1", a: "ubd2" }, { title: "Abertura", text: "Se toma una abertura cualquiera para trazar bisectrices." });
  /* vértice A: un arco que corta r a los dos lados y t */
  const a1 = angDe(uAV), a2 = angDe(uAm);
  add({ k: "arco", c: "ubA", hacia: "ubX1", ang: [-(((a1 - a2) % 360 + 360) % 360) - 4, 4] }, { title: "Ángulos en A", text: "Con centro en $A$, un arco que corta a $r$ a los dos lados de $A$ y a la secante $t$." });
  ["ubX1", "ubX2", "ubX3"].forEach((p) => add({ k: "marca", p }));
  add({ k: "arco", c: "ubX1", hacia: "ubY", ang: [-12, 12] }, { title: "Bisectriz interior en A", text: "Con el mismo radio, arcos desde los cortes: el rombo da la **bisectriz** del ángulo entre $AV$ y $AB$." });
  add({ k: "arco", c: "ubX2", hacia: "ubY", ang: [-12, 12] });
  add({ k: "marca", p: "ubY" });
  add({ k: "recta", a: "ubA", b: "ubY", hasta: "ubP" });
  add({ k: "arco", c: "ubX3", hacia: "ubZ", ang: [-12, 12] }, { title: "Bisectriz exterior en A", text: "Igual con el ángulo **suplementario**: su bisectriz es perpendicular a la anterior." });
  add({ k: "arco", c: "ubX2", hacia: "ubZ", ang: [-12, 12] });
  add({ k: "marca", p: "ubZ" });
  add({ k: "recta", a: "ubA", b: "ubZ", hasta: "ubQ" });
  /* vértice B */
  const b1 = angDe(uBV), b2 = angDe(uBm);
  add({ k: "arco", c: "ubB", hacia: "ubW1", ang: [-4, (((b2 - b1) % 360) + 360) % 360 + 4] }, { title: "Ángulos en B", text: "Lo mismo en $B$: un arco que corta a $s$ a los dos lados y a $t$." });
  ["ubW1", "ubW2", "ubW3"].forEach((p) => add({ k: "marca", p }));
  add({ k: "arco", c: "ubW1", hacia: "ubY2", ang: [-12, 12] }, { title: "Bisectriz interior en B", text: "Su bisectriz interior corta a la de $A$ en $P$: el **incentro** del triángulo $VAB$." });
  add({ k: "arco", c: "ubW2", hacia: "ubY2", ang: [-12, 12] });
  add({ k: "marca", p: "ubY2" });
  add({ k: "recta", a: "ubB", b: "ubY2", hasta: "ubP" });
  add({ k: "marca", p: "ubP" });
  add({ k: "arco", c: "ubW3", hacia: "ubZ2", ang: [-12, 12] }, { title: "Bisectriz exterior en B", text: "Y la exterior corta a la exterior de $A$ en $Q$: un **exincentro**." });
  add({ k: "arco", c: "ubW2", hacia: "ubZ2", ang: [-12, 12] });
  add({ k: "marca", p: "ubZ2" });
  add({ k: "recta", a: "ubB", b: "ubZ2", hasta: "ubQ" });
  add({ k: "marca", p: "ubQ" });
  add({ k: "lados", pts: ["ubQ", "ubP"] }, { title: "La bisectriz", text: "El vértice, el incentro y el exincentro opuesto están alineados en la bisectriz del ángulo $V$: la recta $PQ$ es la **bisectriz** pedida." });
  return {
    titulo: "Bisectriz de un ángulo de vértice inaccesible",
    intro: "Las rectas $r$ y $s$ forman un ángulo cuyo vértice queda fuera del papel. Se traza su **bisectriz** con una secante y las bisectrices de los ángulos que forma con $r$ y $s$.",
    pts: { ...RECTAS, ubA: A, ubB: B, ubT1: mas(A, uBA, 20), ubT2: mas(B, uAB, 20), ubX1: X1, ubX2: X2, ubX3: X3, ubY: Y, ubZ: Z, ubW1: W1, ubW2: W2, ubW3: W3, ubY2: Y2, ubZ2: Z2, ubP: Pi, ubQ: Qe, ubd1: [24, 345], ubd2: [24 + rho, 345] },
    rotulos: { ...ROT_RECTAS, ubA: [-6, -10], ubB: [-16, 16], ubP: [6, -8], ubQ: [-16, -8], ubT2: [6, 10] },
    soloRotulo: ["ur2", "us2", "ubT1", "ubT2"],
    dados: ["ur2", "us2", "ubA", "ubB", "ubT1", "ubT2", "ubd1", "ubd2"],
    datos: [{ a: "ubd1", b: "ubd2", nombre: "ρ", color: "ambar" }],
    base: [["ur1", "ur2"], ["us1", "us2"]],
    radioMin: 30,
    ops,
    notas,
  };
}

/* ───────────── Triángulo conocidos a, b y el ángulo A (§9, Fig. 16) ───────────── */

function trianguloArcoCapaz(): Construccion {
  const B: P = [170, 300], C: P = [370, 300];
  const a = dist(B, C);
  const angA = 50;
  const b = 230; // entre BC (200) y el diámetro del arco capaz (261): dos soluciones en el arco
  const Rr = a / (2 * Math.sin(rad(angA)));
  const O: P = [(B[0] + C[0]) / 2, B[1] - Math.sqrt(Rr * Rr - (a / 2) ** 2)];
  const m = 140; // abertura de la mediatriz
  const [M1, M2] = cortesCirc(B, m, C, m);
  const Rlado = mas(B, [Math.cos(rad(-angA)), -Math.sin(rad(-angA))], 120);
  const [A1, A2] = cortesCirc(C, b, O, Rr).sort((p, q) => p[0] - q[0]);
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "ucm1", a: "ucm2" }, { title: "Mediatriz de BC", text: "El centro del arco capaz está en la **mediatriz** de $BC$. Se toma una abertura mayor que la mitad de $BC$." });
  add({ k: "arco", c: "ucB", hacia: "ucM1", ang: [-12, 12] });
  add({ k: "arco", c: "ucB", hacia: "ucM2", ang: [-12, 12] });
  add({ k: "arco", c: "ucC", hacia: "ucM1", ang: [-12, 12] });
  add({ k: "arco", c: "ucC", hacia: "ucM2", ang: [-12, 12] });
  add({ k: "marca", p: "ucM1" });
  add({ k: "marca", p: "ucM2" });
  add({ k: "recta", a: "ucM2", b: "ucM1", hasta: "ucO" });
  add({ k: "angulo", v: "ucB", base: 0, obj: angA, signo: -1, largo: 120 }, { title: "El ángulo A en B", text: `En $B$ se lleva el ángulo $\\hat A = ${angA}°$ con el lado $BC$, hacia abajo.` });
  add({ k: "perp", recta: ["ucB", "ucR"], punto: "ucB", traza: ["ucB", "ucO"] }, { title: "El centro O", text: "La **perpendicular** por $B$ a ese lado corta a la mediatriz en $O$, centro del arco capaz: el ángulo entre la tangente en $B$ y la cuerda $BC$ vale $\\hat A$.", fact: "90°" });
  add({ k: "marca", p: "ucO" });
  add({ k: "medir", de: "ucO", a: "ucB" }, { title: "Radio OB", text: "Se toma el radio $OB$." });
  add({ k: "circulo", c: "ucO", hacia: "ucB" }, { title: "El arco capaz", text: "Se traza la circunferencia de centro $O$ por $B$ y $C$. Desde todos los puntos de su arco **superior** (el arco capaz) se ve $BC$ bajo el ángulo $\\hat A$: ahí está el vértice $A$." });
  add({ k: "medir", de: "ucb1", a: "ucb2" }, { title: "El lado b", text: "El lado $b = CA$: se toma con el compás." });
  add({ k: "arco", c: "ucC", hacia: "ucA1", ang: [-10, 10] }, { title: "Vértice A", text: "Con centro en $C$ y radio $b$ se corta el arco capaz. Como $b$ está entre $BC$ y el diámetro, hay **dos** cortes en el arco capaz." });
  add({ k: "arco", c: "ucC", hacia: "ucA2", ang: [-10, 10] });
  add({ k: "marca", p: "ucA1" });
  add({ k: "marca", p: "ucA2" });
  add({ k: "lados", pts: ["ucB", "ucC", "ucA1"] }, { title: "Primera solución", text: "El triángulo $A_1BC$ cumple los datos." });
  add({ k: "lados", pts: ["ucB", "ucC", "ucA2"] }, { title: "Segunda solución", text: "Y también $A_2BC$: hay **dos soluciones**. Con $b$ igual al diámetro habría una sola, con $b$ mayor ninguna, y con $b$ menor que $BC$ solo un corte queda en el arco capaz." });
  return {
    titulo: "Triángulo con el arco capaz",
    intro: `Se conocen el lado $a = BC$, el lado $b$ y el ángulo opuesto a $a$, $\\hat A = ${angA}°$. El vértice $A$ ve el lado $BC$ bajo el ángulo $\\hat A$: está en el **arco capaz**.`,
    pts: { ucB: B, ucC: C, ucM1: M1, ucM2: M2, ucR: Rlado, ucO: O, ucA1: A1, ucA2: A2, ucm1: [24, 40], ucm2: [24 + m, 40], ucb1: [24, 70], ucb2: [24 + b, 70] },
    rotulos: { ucB: [-16, 16], ucC: [6, 16], ucO: [8, 4], ucA1: [-22, -6], ucA2: [8, -8] },
    dados: ["ucB", "ucC", "ucm1", "ucm2", "ucb1", "ucb2"],
    datos: [{ a: "ucm1", b: "ucm2", nombre: "abertura", color: "ambar" }, { a: "ucb1", b: "ucb2", nombre: "b", color: "azul" }],
    base: [["ucB", "ucC"]],
    radioMax: 240,
    ops,
    notas,
  };
}

/* ───────────── Camino mínimo: PA + PB mínima (§15, Fig. 25) ───────────── */

function caminoMinimo(): Construccion {
  const r1: P = [60, 230], r2: P = [560, 230];
  const A: P = [170, 130], B: P = [450, 90];
  const H: P = [A[0], r1[1]];
  const A2: P = [A[0], 2 * r1[1] - A[1]];
  const Pm = corte(B, A2, r1, r2);
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["udr1", "udr2"], punto: "udA", traza: ["udA", "udA2"] }, { title: "Perpendicular por A", text: "Se busca el **simétrico** de $A$ respecto de $r$: por $A$ se traza la perpendicular a $r$, que la corta en $H$.", fact: "90°" });
  add({ k: "marca", p: "udH" });
  add({ k: "medir", de: "udH", a: "udA" }, { title: "Distancia HA", text: "Se toma la distancia $HA$." });
  add({ k: "arco", c: "udH", hacia: "udA2", ang: [-10, 10] }, { title: "El simétrico A'", text: "Se lleva al otro lado de $r$: $A'$, simétrico de $A$." });
  add({ k: "marca", p: "udA2" });
  add({ k: "recta", a: "udB", b: "udA2" }, { title: "Recta BA'", text: "Se une $B$ con $A'$: corta a $r$ en $P$." });
  add({ k: "marca", p: "udP" });
  add({ k: "lados", pts: ["udA", "udP"] }, { title: "El camino", text: "Como $PA = PA'$, la suma $PA + PB$ es igual a $PA' + PB$, y la línea más corta de $A'$ a $B$ es la recta." });
  add({ k: "lados", pts: ["udP", "udB"] }, { title: "Suma mínima", text: "$PA + PB = A'B$ es la **suma mínima**. Es también el camino de un rayo de luz que se refleja en un espejo $r$." });
  return {
    titulo: "Camino mínimo por simetría",
    intro: "Los puntos $A$ y $B$ están al mismo lado de la recta $r$. Se busca en $r$ el punto $P$ para el que $PA + PB$ es **mínima**.",
    pts: { udr1: r1, udr2: r2, udA: A, udB: B, udH: H, udA2: A2, udP: Pm },
    rotulos: { udr2: [6, 4], udA: [-16, -4], udB: [8, -6], udA2: [-22, 4], udP: [-4, -10] },
    soloRotulo: ["udr2"],
    dados: ["udr2", "udA", "udB"],
    datos: [],
    base: [["udr1", "udr2"]],
    radioMin: 30,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_TRAZADOS = {
  // N' se toma donde quiera el alumno sobre r, en el tramo que deja el triángulo N'M'P' dentro de la hoja.
  "recta-concurrente-inaccesible": conLibres(concurrente, {
    uaN: { k: "segmento", a: enR(70), b: enR(170) },
    uaM: { k: "segmento", a: enS(70), b: enS(170) },
    uaN2: { k: "segmento", a: enR(250), b: enR(470) },
  }),
  "bisectriz-vertice-inaccesible": bisectrizInaccesible(),
  "triangulo-arco-capaz": trianguloArcoCapaz(),
  "camino-minimo": caminoMinimo(),
} satisfies Record<string, Construccion>;
