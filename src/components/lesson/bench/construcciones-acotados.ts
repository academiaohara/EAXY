import type { Construccion, Dato, Nota, Op, P } from "./construcciones-datos";

/**
 * Construcciones del tema 13 (sistema de planos acotados, págs. 112-117 del libro): graduación de una recta, plano por su
 * línea de máxima pendiente, intersección de planos, cubierta, perfil, desmonte y terraplén y explanación.
 *
 * Convenios de trazo (como en el resto de la mesa de dibujo): las rectas de construcción (`recta`, `perp`, arcos) van finas,
 * a lápiz duro; el resultado de cada ejercicio se repasa al final en trazo grueso (`lados`, `curvaPuntos`, `solucion`).
 * Las l.m.p. se dibujan con doble línea, como en el libro. Cada paso lleva su texto propio (`notas`).
 */

export const ETIQUETAS_ACOTADOS: Record<string, string> = {
  // graduar
  t1: "", t2: "", t3: "", t4: "", nA: "A'(1)", nB: "B'(2)", nC: "C'(3)", nD: "D'(4)", nE: "E'(5)", nT: "T'(0)", _x: "",
  gT0: "T'(0)", gT1: "A'(1)", gT2: "B'(2)", gT3: "C'(3)", gT4: "D'(4)",
  // plano por su l.m.p.
  Cz: "C₀", lO: "0", l1: "1", l2: "2", l3: "3", a0: "α₀", h1: "h(1)", h2: "h(2)", h3: "h(3)", hi1: "", hi2: "", hi3: "", hi0: "", lAl: "α",
  // intersección de planos
  a12: "12", b12: "12", a13: "13", a14: "14", a15: "15", b13: "13", b14: "14", b15: "15", P13: "13", P14: "14", P15: "15", nAl: "α", nBe: "β", iL: "i'",
  // l.m.p. paralelas
  aA: "A", aB: "B", pa7: "7", pa8: "8", pa9: "9", pa10: "10", pb7: "7", pb8: "8", pb9: "9", pb10: "10", pMa: "", pMb: "", pV0: "V₀", pF: "", pAl: "α", pBe: "β", piL: "i'",
  // cubierta
  cA: "A", cB: "B", cC: "C", cD: "D", cR1: "", cR2: "",
  // perfil
  qA: "A", qB: "B", s2: "2", s3: "3", s4: "4", s5: "5", Q1: "", Q2: "", Q3: "", Q4: "", Q5: "", F1: "3", F2: "4", F3: "5", F4: "4", F5: "3",
  // desmonte y terraplén de un camino
  acB0: "B'", acA: "A' ≡ A", acB: "B", acN: "N", ac6: "6", ac5: "5", ac4: "4", ac3: "3", acH6: "", acH5: "", acH4: "", acH3: "",
  ak2: "2", ak3: "3", ak4: "4", ak5: "5", ak6: "6", ak7: "7",
  // explanación
  tA: "A", tB: "B", tHl: "", tPl: "", tHr: "", tPr: "", tN1: "N", tN2: "M",
};

const rad = (d: number) => (d * Math.PI) / 180;
const en = (c: P, r: number, d: number): P => [c[0] + r * Math.cos(rad(d)), c[1] - r * Math.sin(rad(d))];
const mas = (a: P, u: P, t: number): P => [a[0] + u[0] * t, a[1] + u[1] * t];
const unit = (a: P, b: P): P => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };

function dato(id: string, largo: number, y: number, color?: "azul" | "ambar", nombre = id) {
  const pts: Record<string, P> = { [`${id}1`]: [24, y], [`${id}2`]: [24 + largo, y] };
  const d: Dato = { a: `${id}1`, b: `${id}2`, nombre, color };
  return { pts, d };
}

/** Lista de operaciones con sus textos: `add(op, nota)` guarda la nota en el índice que tendrá la operación. */
function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

/** Línea doble (l.m.p.) entre `a` y `b`: dos segmentos de la base separados 3 px. Devuelve sus puntos y los segmentos. */
function dobleLinea(id: string, a: P, b: P) {
  const u = unit(a, b);
  const n: P = [-u[1], u[0]];
  const pts: Record<string, P> = { [`_${id}1a`]: mas(a, n, 2.5), [`_${id}1b`]: mas(b, n, 2.5), [`_${id}2a`]: mas(a, n, -2.5), [`_${id}2b`]: mas(b, n, -2.5) };
  return { pts, base: [[`_${id}1a`, `_${id}1b`], [`_${id}2a`, `_${id}2b`]] as [string, string][] };
}

/** Curva de nivel dibujada en la base (fina y clara) que pasa por `p` cortando a una recta horizontal. */
function curvaNivel(id: string, p: P, arriba: number, abajo: number, giro: number) {
  const n = 6;
  const pts: Record<string, P> = {};
  const base: [string, string][] = [];
  for (let k = 0; k <= n; k += 1) {
    const s = -arriba + ((arriba + abajo) * k) / n;
    pts[`_${id}${k}`] = [p[0] + giro * (s / 60) * (s / 60) * 14 - giro * (s / 60) * 6, p[1] + s];
    if (k > 0) base.push([`_${id}${k - 1}`, `_${id}${k}`]);
  }
  return { pts, base };
}

/* ───────────── Graduar una recta (Fig. 4) ───────────── */

function graduar(): Construccion {
  const A: P = [150, 300];
  const E: P = [450, 235];
  const u = 60;
  const T = Array.from({ length: 5 }, (_, k) => en(A, u * k, 40));
  const B: P[] = [1, 2, 3].map((k) => [A[0] + ((E[0] - A[0]) * k) / 4, A[1] + ((E[1] - A[1]) * k) / 4] as P);
  const T0: P = [A[0] - (B[0][0] - A[0]), A[1] - (B[0][1] - A[1])];
  const d = unit(A, E);
  const du = dato("u", u, 70, "ambar");
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "nA", b: "_x" }, { title: "Recta auxiliar por A'(1)", text: "Para dividir $A'E'$ en partes iguales se usa el **teorema de Tales**: por $A'(1)$ se traza una recta auxiliar cualquiera, con un ángulo cómodo respecto de $r'$." });
  add({ k: "medir", de: "u1", a: "u2" }, { title: "Una medida cualquiera u", text: "Se toma con el compás una medida cualquiera $u$: servirá para llevar partes iguales sobre la recta auxiliar.", fact: "Abertura u" });
  ["nA", "t1", "t2", "t3"].forEach((c, k) => {
    add({ k: "arco", c, hacia: `t${k + 1}` }, k === 0
      ? { title: "Primera parte", text: "Con centro en $A'(1)$ se lleva $u$ sobre la recta auxiliar. Hacen falta **cuatro partes**, tantas como unidades hay entre las cotas 1 y 5." }
      : { title: `Parte ${k + 1} de 4`, text: "Se clava el compás en la marca anterior y, sin cambiar la abertura, se lleva otra vez $u$ a continuación." });
    add({ k: "marca", p: `t${k + 1}` });
  });
  add({ k: "recta", a: "t4", b: "nE" }, { title: "Se une la cuarta marca con E'(5)", text: "Se apoya la regla en la cuarta marca y en $E'(5)$ y se traza la recta que las une." });
  add({ k: "paralelas", recta: ["t4", "nE"], marcas: ["t3", "t2", "t1"], cortes: ["nD", "nC", "nB"] }, { title: "Paralelas por las otras marcas", text: "Por las otras tres marcas se trazan **paralelas** a esa recta con escuadra y cartabón. Cortan a $r'$ en $B'(2)$, $C'(3)$ y $D'(4)$: la recta queda **graduada** y cada parte es el **intervalo** $i$." });
  add({ k: "medir", de: "nA", a: "nB" }, { title: "Se toma el intervalo", text: "Se abre el compás con la distancia $A'(1)B'(2)$: es el intervalo $i$, la proyección de un tramo de recta que sube una unidad.", fact: "Abertura = i" });
  add({ k: "arco", c: "nA", hacia: "nT" }, { title: "La traza T'(0)", text: "Con centro en $A'(1)$ se lleva el intervalo **hacia atrás**, sobre la prolongación de $r'$: se obtiene $T'(0)$, el punto de cota cero, que es la **traza** de la recta." });
  add({ k: "marca", p: "nT" });
  return {
    titulo: "Graduar una recta",
    intro: "**Graduar una recta** $r(r')$ dada por dos puntos $A'(1)$ y $E'(5)$ es dividir el segmento en tantas partes iguales como unidades valga la diferencia de cotas: aquí 4. Las divisiones tienen cota entera y su longitud es el **intervalo** $i$. Después se lleva el intervalo hacia atrás para hallar la **traza** $T'(0)$, de cota cero.",
    pts: { ...du.pts, nA: A, nE: E, _x: T[4], t1: T[1], t2: T[2], t3: T[3], t4: T[4], nB: B[0], nC: B[1], nD: B[2], nT: T0, _r0: mas(T0, d, -40), _r1: mas(E, d, 50) },
    rotulos: { nA: [-14, 20], nB: [-6, 20], nC: [-6, 20], nD: [-6, 20], nE: [8, 18], nT: [-20, 20] },
    dados: ["nA", "nE"],
    datos: [du.d],
    base: [["_r0", "_r1"]],
    ext: 60,
    radioMin: 40,
    ops,
    notas,
  };
}

/* ───────────── Graduar conocida la pendiente (Fig. 4) ───────────── */

function graduarIntervalo(): Construccion {
  const T0: P = [80, 305];
  const u = 90;
  const ang = 20;
  const T = Array.from({ length: 5 }, (_, k) => en(T0, u * k, ang));
  const du = dato("i", u, 70, "ambar", "i = 3/2");
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "i1", a: "i2" }, { title: "Se toma el intervalo", text: "Con pendiente $p = 2/3$ el intervalo es su inverso, $i = 3/2$: una unidad y media. Se abre el compás con esa medida.", fact: "Abertura = i" });
  for (let k = 1; k <= 4; k += 1) {
    add({ k: "arco", c: `gT${k - 1}`, hacia: `gT${k}` }, { title: `Punto de cota ${k}`, text: `Con centro en ${k === 1 ? "la traza $T'(0)$" : "el punto anterior"} se lleva el intervalo sobre $r'$: se obtiene el punto de cota ${k}.` });
    add({ k: "marca", p: `gT${k}` });
  }
  return {
    titulo: "Graduar una recta conocida su pendiente",
    intro: "La **pendiente** es la inversa del **intervalo**: $p = 1/i$. Una recta de pendiente $2/3$ tiene intervalo $i = 3/2$, es decir, 1,5 unidades de longitud por cada unidad de cota. Conocido el intervalo $i$ y la traza $T'(0)$, se gradúa la recta llevándolo con el compás.",
    pts: { ...du.pts, gT0: T[0], gT1: T[1], gT2: T[2], gT3: T[3], gT4: T[4], _fin: en(T0, 430, ang) },
    rotulos: { gT0: [-18, 22], gT1: [-14, -12], gT2: [-14, -12], gT3: [-14, -12], gT4: [-14, -12] },
    dados: ["gT0"],
    datos: [du.d],
    base: [["gT0", "_fin"]],
    radioMin: 40,
    ops,
    notas,
  };
}

/* ───────────── Plano por su l.m.p. y su ángulo con el cuadro (Figs. 5 y 6) ───────────── */

function planoLmp(): Construccion {
  const i = 60;
  const unidad = 25;
  const X = 330;
  const L: P[] = [0, 1, 2, 3].map((k) => [X, 320 - i * k] as P);
  const C0: P = [X - 3 * unidad, L[3][1]];
  const dc = dato("c3", 3 * unidad, 60, "azul", "3 unidades");
  const doble = dobleLinea("lmp", [X, 338], [X, 60]);
  const r = 70;
  const angC0 = (Math.atan2(L[0][1] - C0[1], C0[0] - L[0][0]) * 180) / Math.PI;
  const pts: Record<string, P> = { ...dc.pts, ...doble.pts, lO: L[0], l1: L[1], l2: L[2], l3: L[3], _top: [X, 40], Cz: C0, _al1: en(L[0], r, 90), _al2: en(L[0], r, angC0), lAl: en(L[0], r + 18, (90 + angC0) / 2) };
  const { ops, notas, add } = lista();
  for (let k = 0; k <= 3; k += 1) {
    pts[`hi${k}`] = [X - 190, L[k][1]];
    pts[`hj${k}`] = [X + 190, L[k][1]];
    add({ k: "perp", recta: ["lO", "_top"], punto: k === 0 ? "lO" : `l${k}`, traza: [`hi${k}`, `hj${k}`] }, k === 0
      ? { title: "La traza α₀", text: "Por el punto 0 de la l.m.p. se traza su perpendicular con la escuadra: es la **traza** $\\alpha_0$ del plano, su horizontal de cota cero.", fact: "90°" }
      : { title: `Horizontal h(${k})`, text: `Por el punto ${k} se traza otra perpendicular a la l.m.p.: la **horizontal** $h(${k})$. Todos sus puntos tienen cota ${k}.`, fact: "90°" });
    add({ k: "marca", p: k === 0 ? "a0" : `h${k}`, sim: true });
  }
  pts.a0 = pts.hj0;
  pts.h1 = pts.hj1;
  pts.h2 = pts.hj2;
  pts.h3 = pts.hj3;
  add({ k: "medir", de: "c31", a: "c32" }, { title: "Se toman 3 unidades", text: "Para hallar el ángulo del plano se **abate** la l.m.p. Se toman con el compás 3 unidades de la escala: la cota del punto 3.", fact: "Abertura = 3 u" });
  add({ k: "arco", c: "l3", hacia: "Cz" }, { title: "El punto C₀", text: "Con centro en el punto 3 se llevan esas 3 unidades sobre $h(3)$: se obtiene $C_0$, el punto de cota 3 abatido sobre el plano del cuadro." });
  add({ k: "marca", p: "Cz" });
  add({ k: "recta", a: "Cz", b: "lO" }, { title: "La l.m.p. abatida", text: "Se une $C_0$ con el punto 0: la recta $C_0 0$ es la **l.m.p. abatida**, en verdadera magnitud." });
  add({ k: "lados", pts: ["Cz", "lO"] }, { title: "Se repasa la l.m.p. abatida", text: "Se repasa $C_0 0$ en trazo grueso: es el resultado de la construcción." });
  add({ k: "solucion", c: "lO", hacia: "_al1", hasta: "_al2" }, { title: "El ángulo α", text: "El ángulo que forma $C_0 0$ con la l.m.p. es el ángulo $\\alpha$ del plano con el plano del cuadro. Se marca con un arco." });
  add({ k: "marca", p: "lAl", sim: true });
  return {
    titulo: "Plano por su línea de máxima pendiente",
    intro: "En planos acotados el plano se da por su **línea de máxima pendiente** (l.m.p.) **graduada**, que se dibuja con **doble línea**. Las **horizontales** del plano son las rectas de cota entera: se trazan perpendiculares a la l.m.p. por cada división. Para hallar el **ángulo** $\\alpha$ con el plano del cuadro se abate la l.m.p.: sobre $h(3)$ se toman 3 unidades hasta $C_0$ y se une con el 0.",
    pts,
    rotulos: { lO: [8, 16], l1: [8, 16], l2: [8, 16], l3: [8, 16], a0: [6, 5], h1: [6, 5], h2: [6, 5], h3: [6, 5], Cz: [-10, -10], lAl: [-4, 4] },
    soloRotulo: ["lAl"],
    dados: ["lO", "l1", "l2", "l3", "c31", "c32"],
    datos: [dc.d],
    base: doble.base,
    radioMin: 40,
    ops,
    notas,
  };
}

/* ───────────── Intersección de dos planos (Fig. 7) ───────────── */

function interseccion(): Construccion {
  const pasoA = 52;
  const pasoB = 70;
  const dirA = 120;
  const dirB = 62;
  const a12: P = [250, 335];
  const b12: P = [390, 335];
  const cotas = [13, 14, 15];
  const aP = (k: number): P => en(a12, pasoA * (k - 12), dirA);
  const bP = (k: number): P => en(b12, pasoB * (k - 12), dirB);
  const corte = (p1: P, d1: number, p2: P, d2: number): P => {
    const u1 = [Math.cos(rad(d1)), -Math.sin(rad(d1))];
    const u2 = [Math.cos(rad(d2)), -Math.sin(rad(d2))];
    const det = u1[0] * -u2[1] - u1[1] * -u2[0];
    const t = ((p2[0] - p1[0]) * -u2[1] - (p2[1] - p1[1]) * -u2[0]) / det;
    return [p1[0] + u1[0] * t, p1[1] + u1[1] * t];
  };
  const extremos = (p: P, d: number): [P, P] => {
    const ux = Math.cos(rad(d));
    const uy = -Math.sin(rad(d));
    const lim = { x0: 30, x1: 590, y0: 30, y1: 350 };
    const ts: number[] = [];
    for (const [o, uu, a, b] of [[p[0], ux, lim.x0, lim.x1], [p[1], uy, lim.y0, lim.y1]] as const) if (Math.abs(uu) > 1e-9) ts.push((a - o) / uu, (b - o) / uu);
    const pos = Math.min(...ts.filter((t) => t > 0));
    const neg = Math.max(...ts.filter((t) => t < 0));
    return [[p[0] + ux * neg, p[1] + uy * neg], [p[0] + ux * pos, p[1] + uy * pos]];
  };
  const _ta = en(a12, pasoA * 4.3, dirA);
  const _tb = en(b12, pasoB * 3.3, dirB);
  const da = dobleLinea("la", a12, _ta);
  const db = dobleLinea("lb", b12, _tb);
  const pts: Record<string, P> = { ...da.pts, ...db.pts, a12, b12, _ta, _tb, nAl: en(_ta, 14, dirA), nBe: en(_tb, 14, dirB) };
  for (const k of cotas) {
    pts[`a${k}`] = aP(k);
    pts[`b${k}`] = bP(k);
    pts[`P${k}`] = corte(aP(k), dirA + 90, bP(k), dirB + 90);
    [pts[`ea${k}`], pts[`eb${k}`]] = extremos(aP(k), dirA + 90);
    [pts[`fa${k}`], pts[`fb${k}`]] = extremos(bP(k), dirB + 90);
  }
  const ui = unit(pts.P13, pts.P15);
  pts._i0 = mas(pts.P13, ui, -45);
  pts._i1 = mas(pts.P15, ui, 35);
  pts.iL = mas(pts.P15, ui, 50);
  const { ops, notas, add } = lista();
  for (const k of cotas) add({ k: "perp", recta: ["a12", "_ta"], punto: `a${k}`, traza: [`ea${k}`, `eb${k}`] }, { title: `Horizontal ${k} de α`, text: `Por el punto ${k} de la l.m.p. de $\\alpha$ se traza la perpendicular: es la **horizontal de cota ${k}** del plano $\\alpha$.`, fact: "90°" });
  for (const k of cotas) {
    add({ k: "perp", recta: ["b12", "_tb"], punto: `b${k}`, traza: [`fa${k}`, `fb${k}`] }, { title: `Horizontal ${k} de β`, text: `Se traza también la horizontal de cota ${k} de $\\beta$. Corta a la de $\\alpha$ de la **misma cota** en un punto que está en los dos planos: el punto de cota ${k} de la intersección.`, fact: "90°" });
    add({ k: "marca", p: `P${k}` });
  }
  add({ k: "recta", a: "P13", b: "P15" }, { title: "La recta intersección i'", text: "Se unen los puntos de cota 13 y 15. El de cota 14 cae sobre la misma recta, lo que sirve de comprobación." });
  add({ k: "lados", pts: ["_i0", "_i1"] }, { title: "Se repasa i'", text: "Se repasa en trazo grueso la **intersección** $i'$, graduada con los puntos 13, 14 y 15." });
  add({ k: "marca", p: "iL", sim: true });
  return {
    titulo: "Intersección de dos planos",
    intro: "Dos planos $\\alpha$ y $\\beta$ se dan por su l.m.p. graduada (doble línea). Al cortar con un plano horizontal se obtienen las horizontales de esa cota en cada plano, que se cortan en un punto común. Por eso la **recta intersección** pasa por los puntos donde se cortan las **horizontales de igual cota**: 13 con 13, 14 con 14 y 15 con 15.",
    pts,
    rotulos: { b15: [10, 4], b14: [10, 6], b13: [10, 6], a12: [-22, 6], b12: [8, 6], iL: [10, 4], nAl: [-4, 0], nBe: [-4, 0] },
    soloRotulo: ["iL", "nAl", "nBe"],
    dados: ["a12", "a13", "a14", "a15", "b12", "b13", "b14", "b15", "nAl", "nBe"],
    datos: [],
    base: [...da.base, ...db.base],
    ext: 100,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Intersección con las l.m.p. paralelas (Fig. 8) ───────────── */

function interseccionParalelas(): Construccion {
  const y = 150;
  const u = 30;
  const ia = 40;
  const ib = 60;
  const xa = 90;
  const xb = 560;
  const d3 = dato("u3", 3 * u, 340, "azul", "3 unidades");
  const pts: Record<string, P> = { ...d3.pts, aA: [xa, y], aB: [xb, y] };
  for (let k = 7; k <= 10; k += 1) {
    pts[`pa${k}`] = [xa + ia * (k - 7), y];
    pts[`pb${k}`] = [xb - ib * (k - 7), y];
  }
  pts.pMa = [pts.pa10[0], y + 3 * u];
  pts.pMb = [pts.pb10[0], y + 3 * u];
  pts._pa10b = [pts.pa10[0], y + 3 * u + 30];
  pts._pb10b = [pts.pb10[0], y + 3 * u + 30];
  const ma = (pts.pMa[1] - y) / (pts.pMa[0] - xa);
  const mb = (pts.pMb[1] - y) / (pts.pMb[0] - xb);
  const xv = (mb * xb - ma * xa) / (mb - ma);
  pts.pV0 = [xv, y + ma * (xv - xa)];
  pts.pF = [xv, y];
  pts._iTop = [xv, y - 95];
  pts.piL = [xv, y - 105];
  pts.pAl = [xa + 1.5 * ia, y - 34];
  pts.pBe = [xb - 1.5 * ib, y - 34];
  const altura = (pts.pV0[1] - y) / u;
  const cota = (7 + altura).toFixed(1).replace(".", ",");
  const da = dobleLinea("pa", [xa - 10, y], [pts.pa10[0] + 15, y]);
  const db = dobleLinea("pb", [pts.pb10[0] - 15, y], [xb + 10, y]);
  Object.assign(pts, da.pts, db.pts);
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["aA", "aB"], punto: "pa10", traza: ["pa10", "_pa10b"] }, { title: "Perpendicular por el 10 de α", text: "Para **abatir** la l.m.p. de $\\alpha$ se traza por su punto de cota 10 la perpendicular a $AB$.", fact: "90°" });
  add({ k: "medir", de: "u31", a: "u32" }, { title: "Se toman 3 unidades", text: "De la cota 7 de $A$ a la cota 10 hay 3 unidades de desnivel: se toman con el compás.", fact: "Abertura = 3 u" });
  add({ k: "arco", c: "pa10", hacia: "pMa" }, { title: "Se lleva el desnivel", text: "Con centro en el punto 10 se llevan las 3 unidades sobre la perpendicular." });
  add({ k: "marca", p: "pMa" });
  add({ k: "recta", a: "aA", b: "pMa" }, { title: "l.m.p. de α abatida", text: "Se une $A$ con el punto obtenido: es la l.m.p. de $\\alpha$ abatida, como si se buscara el ángulo del plano con el cuadro." });
  add({ k: "perp", recta: ["aA", "aB"], punto: "pb10", traza: ["pb10", "_pb10b"] }, { title: "Perpendicular por el 10 de β", text: "Se repite con $\\beta$: por su punto de cota 10 se traza la perpendicular a $AB$.", fact: "90°" });
  add({ k: "medir", de: "u31", a: "u32" });
  add({ k: "arco", c: "pb10", hacia: "pMb" }, { title: "Se lleva el desnivel", text: "Con la misma abertura de 3 unidades se lleva el desnivel de 7 a 10 sobre esa perpendicular." });
  add({ k: "marca", p: "pMb" });
  add({ k: "recta", a: "aB", b: "pMb" }, { title: "l.m.p. de β abatida", text: "Se une $B$ con el punto obtenido. Las dos l.m.p. abatidas se cortan en $V_0$, un punto que está en los dos planos." });
  add({ k: "marca", p: "pV0" });
  add({ k: "perp", recta: ["aA", "aB"], punto: "pV0", traza: ["pV0", "_iTop"] }, { title: "La intersección i'", text: `Por $V_0$ se traza la perpendicular a $AB$: es la proyección $i'$ de la intersección, una **recta horizontal**. Su cota es la de partida más la distancia de $V_0$ a $AB$ en unidades: $7 + ${altura.toFixed(1).replace(".", "{,}")} \\approx ${cota.replace(",", "{,}")}$.`, fact: "90°" });
  add({ k: "marca", p: "pF" });
  add({ k: "lados", pts: ["_iTop", "pF"] }, { title: "Se repasa i'", text: `Se repasa $i'$ en trazo grueso y se le pone su cota, ${cota}.` });
  add({ k: "marca", p: "piL", sim: true });
  return {
    titulo: "Intersección de planos de l.m.p. paralelas",
    intro: "Cuando las **l.m.p.** de los dos planos son paralelas en proyección, sus horizontales también lo son y no se cortan: no sirve el método anterior. Aquí las dos l.m.p. están sobre la misma recta $AB$. Se **abaten las dos l.m.p.** y su corte $V_0$ da la intersección, que es **horizontal**; su cota se mide desde $V_0$ hasta $AB$.",
    pts,
    rotulos: { aA: [-14, 22], aB: [2, 22], pa7: [-4, -10], pb7: [-4, -10], pa8: [-4, -10], pa9: [-4, -10], pa10: [-8, -10], pb8: [-4, -10], pb9: [-4, -10], pb10: [-8, -10], pV0: [8, 18], piL: [-4, 0], pAl: [-4, 0], pBe: [-4, 0] },
    soloRotulo: ["piL", "pAl", "pBe"],
    dados: ["aA", "aB", "pa7", "pa8", "pa9", "pa10", "pb7", "pb8", "pb9", "pb10", "u31", "u32", "pAl", "pBe"],
    datos: [d3.d],
    base: [["aA", "aB"], ...da.base, ...db.base],
    suave: [["aA", "aB"]],
    ext: 40,
    radioMin: 40,
    ops,
    notas,
  };
}

/* ───────────── Cubierta de planta rectangular (Figs. 10 y 11) ───────────── */

function cubierta(): Construccion {
  const A: P = [120, 305];
  const B: P = [500, 305];
  const C: P = [500, 155];
  const D: P = [120, 155];
  const R1: P = [195, 230];
  const R2: P = [425, 230];
  const { ops, notas, add } = lista();
  add({ k: "angulo", v: "cA", base: 0, obj: 45, largo: 130 }, { title: "Limatesa de la esquina A", text: "Dos faldones de igual pendiente que salen de lados contiguos se cortan en la **bisectriz** del ángulo de la esquina. En un ángulo recto es una recta a 45°: se traza con la escuadra desde $A$.", fact: "45°" });
  add({ k: "angulo", v: "cD", base: 0, obj: 45, signo: -1, largo: 130 }, { title: "Limatesa de la esquina D", text: "Desde $D$ se traza la otra recta a 45°. Corta a la de $A$ en el primer extremo de la **cumbrera**.", fact: "45°" });
  add({ k: "marca", p: "cR1" });
  add({ k: "angulo", v: "cB", base: 180, obj: 45, signo: -1, largo: 130 }, { title: "Limatesa de la esquina B", text: "Se repite en el otro extremo: desde $B$, recta a 45°.", fact: "45°" });
  add({ k: "angulo", v: "cC", base: 180, obj: 45, largo: 130 }, { title: "Limatesa de la esquina C", text: "Desde $C$, otra recta a 45°: corta a la de $B$ en el segundo extremo de la cumbrera.", fact: "45°" });
  add({ k: "marca", p: "cR2" });
  add({ k: "recta", a: "cR1", b: "cR2" }, { title: "La cumbrera", text: "Se unen los dos extremos: es la **cumbrera**, la intersección de los dos faldones largos. Es horizontal y paralela a los lados largos." });
  add({ k: "lados", pts: ["cA", "cR1", "cD"] }, { title: "Se repasa la cubierta", text: "Se repasan en trazo grueso las limatesas de un extremo…" });
  add({ k: "lados", pts: ["cB", "cR2", "cC"] }, { title: "Se repasa la cubierta", text: "…las del otro extremo…" });
  add({ k: "lados", pts: ["cR1", "cR2"] }, { title: "Se repasa la cubierta", text: "…y la cumbrera. Queda dibujada la planta de la cubierta: dos faldones trapeciales y dos triangulares." });
  return {
    titulo: "Cubierta de planta rectangular",
    intro: "En una cubierta con **todos los faldones de la misma pendiente**, las intersecciones de los planos inclinados de lados contiguos (las **limatesas**) son las **bisectrices de los ángulos** de la planta: rectas a 45° desde cada vértice. Donde se cortan por parejas están los extremos de la **cumbrera**, que es horizontal.",
    pts: { cA: A, cB: B, cC: C, cD: D, cR1: R1, cR2: R2 },
    dados: ["cA", "cB", "cC", "cD"],
    datos: [],
    base: [["cA", "cB"], ["cB", "cC"], ["cC", "cD"], ["cD", "cA"]],
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Perfil de un terreno (Fig. 13, pág. 117) ───────────── */

function perfil(): Construccion {
  const y0 = 260;
  const paso = 30;
  const xs = [110, 200, 295, 395, 490];
  const cotas = [3, 4, 5, 4, 3];
  const pts: Record<string, P> = { qA: [50, y0 + 20], qB: [560, y0 + 20] };
  const base: [string, string][] = [["qA", "qB"], ["s2", "s5"]];
  const suave: [string, string][] = [];
  /* Escala vertical: su 2 está a la altura de AB, que representa la cota 2. */
  [2, 3, 4, 5].forEach((c) => { pts[`s${c}`] = [26, y0 + 20 - paso * (c - 2)]; });
  const { ops, notas, add } = lista();
  xs.forEach((x, i) => {
    const k = i + 1;
    const c = cotas[i]!;
    pts[`F${k}`] = [x, y0 + 20];
    pts[`Q${k}`] = [x, y0 + 20 - paso * (c - 2)];
    const cv = curvaNivel(`cv${k}`, pts[`F${k}`], 22, 60, i < 2 ? 1 : i > 2 ? -1 : 0.4);
    Object.assign(pts, cv.pts);
    base.push(...cv.base);
    suave.push(...cv.base);
    add({ k: "perp", recta: ["qA", "qB"], punto: `F${k}`, traza: [`F${k}`, `Q${k}`] }, { title: `Perpendicular por la curva ${c}`, text: `Por el punto donde $AB$ corta a la curva de nivel de cota ${c} se traza la perpendicular a $AB$.`, fact: "90°" });
    add({ k: "medir", de: "s2", a: `s${c}` }, { title: `Altura de la cota ${c}`, text: `En la escala vertical se toma con el compás la altura de la cota ${c} sobre la base: de 2 a ${c}. ($AB$ representa la cota 2.)`, fact: `Abertura 2–${c}` });
    add({ k: "arco", c: `F${k}`, hacia: `Q${k}` }, { title: `Punto del perfil de cota ${c}`, text: "Se lleva esa altura sobre la perpendicular: es el punto del perfil." });
    add({ k: "marca", p: `Q${k}` });
  });
  add({ k: "curvaPuntos", pts: ["Q1", "Q2", "Q3", "Q4", "Q5"] }, { title: "Se dibuja el perfil", text: "Se unen los puntos con una curva suave, a mano alzada o con plantilla, en trazo grueso: es el **perfil** del terreno abatido sobre $AB$.", fact: "Curva por los puntos" });
  return {
    titulo: "Perfil de un terreno",
    intro: "El **perfil** o sección que produce en el terreno un plano vertical se obtiene trazando **perpendiculares** a su traza $AB$ por los puntos donde corta a las **curvas de nivel** (cotas 3, 4, 5, 4 y 3) y llevando sobre ellas, con el compás, la **cota** de cada curva tomada de la escala de la izquierda. $AB$ representa la cota 2. Uniendo los puntos se tiene el perfil abatido.",
    pts,
    rotulos: { F1: [6, 34], F2: [6, 34], F3: [6, 34], F4: [6, 34], F5: [6, 34], qA: [-2, 22], qB: [8, 6], s2: [-14, 4], s3: [-14, 4], s4: [-14, 4], s5: [-14, 4] },
    dados: ["qA", "qB", "s2", "s3", "s4", "s5", "F1", "F2", "F3", "F4", "F5"],
    datos: [],
    base,
    suave,
    radioMin: 25,
    ops,
    notas,
  };
}

/* ───────────── Desmonte y terraplén de un camino (Fig. 13, pág. 117) ───────────── */

/** Perfil del terreno a lo largo del eje, de B (u = 0, cota 7) a A (u = 1, cota 2); el mismo que el dibujo `d13-desmonte`. */
const terrenoCamino = (u: number) => 7 - 5 * u + 0.6 * Math.sin(2 * Math.PI * u);

function perfilCamino(): Construccion {
  const Y = 280;
  const V = 28;
  const xB = 100;
  const L = 440;
  const X = (u: number) => xB + L * u;
  const enCota = (c: number) => {
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 50; k += 1) { const m = (lo + hi) / 2; if (terrenoCamino(m) > c) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  const pts: Record<string, P> = { acB0: [X(0), Y], acA: [X(1), Y], acB: [X(0), Y - 5 * V], acN: [X(0.5), Y - (terrenoCamino(0.5) - 2) * V], _cAx: [X(1) + 30, Y], _cBx: [X(0) - 30, Y] };
  const base: [string, string][] = [["_cBx", "_cAx"], ["ak2", "ak7"]];
  const suave: [string, string][] = [];
  [2, 3, 4, 5, 6, 7].forEach((c) => { pts[`ak${c}`] = [36, Y - V * (c - 2)]; });
  const curvas: [string, P, number][] = [["c7", pts.acB0, 7], ["c2", pts.acA, 2]];
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["acB0", "acA"], punto: "acB0", traza: ["acB0", "acB"] }, { title: "Perpendicular por B'", text: "El camino empieza en $B$, de cota 7. Por $B'$ se traza la perpendicular al eje $AB$.", fact: "90°" });
  add({ k: "medir", de: "ak2", a: "ak7" }, { title: "Altura de B", text: "Como $A$ tiene cota 2, el eje representa la cota 2. En la escala se toma de 2 a 7: $B'B = 5$ unidades.", fact: "Abertura 2–7" });
  add({ k: "arco", c: "acB0", hacia: "acB" }, { title: "El punto B", text: "Se lleva esa altura sobre la perpendicular: es el punto $B$ del camino y del terreno, abatidos." });
  add({ k: "marca", p: "acB" });
  for (const c of [6, 5, 4, 3]) {
    const u = enCota(c);
    pts[`ac${c}`] = [X(u), Y];
    pts[`acH${c}`] = [X(u), Y - (c - 2) * V];
    curvas.push([`c${c}`, pts[`ac${c}`], c]);
    add({ k: "perp", recta: ["acB0", "acA"], punto: `ac${c}`, traza: [`ac${c}`, `acH${c}`] }, { title: `Perpendicular por la curva ${c}`, text: `Por el punto donde el eje corta a la curva de cota ${c} se traza la perpendicular.`, fact: "90°" });
    add({ k: "medir", de: "ak2", a: `ak${c}` }, { title: `Altura de la cota ${c}`, text: `Se toma en la escala la altura de 2 a ${c}.`, fact: `Abertura 2–${c}` });
    add({ k: "arco", c: `ac${c}`, hacia: `acH${c}` }, { title: `Punto del terreno de cota ${c}`, text: "Se lleva sobre la perpendicular: es un punto del perfil del terreno." });
    add({ k: "marca", p: `acH${c}` });
  }
  curvas.forEach(([id, p, c]) => {
    const cv = curvaNivel(id, p, 18, 62, c > 4 ? 1 : -1);
    Object.assign(pts, cv.pts);
    base.push(...cv.base);
    suave.push(...cv.base);
  });
  add({ k: "curvaPuntos", pts: ["acB", "acH6", "acH5", "acH4", "acH3", "acA"] }, { title: "El perfil del terreno", text: "Se unen $B$, los puntos hallados y $A$ con una curva suave en trazo grueso: es la sección del terreno por el eje, **abatida** sobre $AB$.", fact: "Curva por los puntos" });
  add({ k: "recta", a: "acB", b: "acA" }, { title: "La rasante", text: "Se une $B$ con $A$: es la **rasante**, el camino de pendiente uniforme. La tangente del ángulo $B'AB$ es su pendiente: $5$ unidades de desnivel en la longitud $AB$." });
  add({ k: "marca", p: "acN" });
  add({ k: "lados", pts: ["acB", "acA"] }, { title: "Desmonte y terraplén", text: "Se repasa la rasante en trazo grueso. Corta al terreno en $N$: de $B$ a $N$ el terreno queda **por encima** del camino y hay que excavar (**desmonte**); de $N$ a $A$ queda **por debajo** y hay que rellenar (**terraplén**)." });
  return {
    titulo: "Desmonte y terraplén de un camino",
    intro: "Se conocen las **curvas de nivel** (cotas 2 a 7) y el **eje** $AB$ de un camino de pendiente uniforme, que va de $B$, a cota 7, a $A$, a cota 2. Se **abate la sección** que produce en el terreno el plano vertical por $AB$, tomando las alturas sobre la cota de $A$, y se dibuja la **rasante** $BA$. Donde corta al terreno, en $N$, se pasa de desmonte a terraplén.",
    pts,
    rotulos: { acB0: [-20, 20], acA: [-10, 20], ac6: [6, 76], ac5: [6, 76], ac4: [6, 76], ac3: [6, 76], acB: [-16, -6], acN: [4, -12], ak2: [-14, 4], ak3: [-14, 4], ak4: [-14, 4], ak5: [-14, 4], ak6: [-14, 4], ak7: [-14, 4] },
    dados: ["acB0", "acA", "ac6", "ac5", "ac4", "ac3", "ak2", "ak3", "ak4", "ak5", "ak6", "ak7"],
    datos: [],
    base,
    suave,
    ext: 30,
    radioMin: 25,
    ops,
    notas,
  };
}

/* ───────────── Explanación: perfil transversal con sus taludes (Figs. 14 y 15) ───────────── */

function explanacion(): Construccion {
  const A: P = [250, 200];
  const B: P = [380, 200];
  const h6 = dato("h6", 72, 280, "azul", "6 u");
  const h9 = dato("h9", 108, 312, "ambar", "9 u");
  const v10 = dato("v10", 120, 344, undefined, "10 u");
  const Hl: P = [A[0] - 72, A[1]];
  const Pl: P = [Hl[0], Hl[1] - 120];
  const Hr: P = [B[0] + 108, B[1]];
  const Pr: P = [Hr[0], Hr[1] + 120];
  const G: P[] = [[20, 60], [250, 163.5], [380, 260], [560, 287]];
  const corte = (a1: P, a2: P, b1: P, b2: P): P => {
    const d = (a2[0] - a1[0]) * (b2[1] - b1[1]) - (a2[1] - a1[1]) * (b2[0] - b1[0]);
    const t = ((b1[0] - a1[0]) * (b2[1] - b1[1]) - (b1[1] - a1[1]) * (b2[0] - b1[0])) / d;
    return [a1[0] + t * (a2[0] - a1[0]), a1[1] + t * (a2[1] - a1[1])];
  };
  const N1 = corte(A, Pl, G[0], G[1]);
  const N2 = corte(B, Pr, G[2], G[3]);
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "h61", a: "h62" }, { title: "Talud de desmonte: 6 unidades", text: "El desmonte tiene pendiente $p = 10/6$: sube 10 unidades por cada 6 en horizontal. Se toman con el compás las 6 unidades.", fact: "Abertura 6 u" });
  add({ k: "arco", c: "tA", hacia: "tHl" }, { title: "6 unidades desde A", text: "Se llevan desde $A$ sobre la prolongación de la plataforma, hacia el lado donde el terreno está más alto." });
  add({ k: "marca", p: "tHl" });
  add({ k: "perp", recta: ["tA", "tB"], punto: "tHl", traza: ["tHl", "tPl"] }, { title: "Perpendicular", text: "Por ese punto se levanta la perpendicular a la plataforma.", fact: "90°" });
  add({ k: "medir", de: "v101", a: "v102" }, { title: "10 unidades", text: "Se toman con el compás las 10 unidades de desnivel.", fact: "Abertura 10 u" });
  add({ k: "arco", c: "tHl", hacia: "tPl" }, { title: "Se llevan hacia arriba", text: "Se llevan hacia arriba sobre la perpendicular. Ese punto y $A$ dan la dirección del talud." });
  add({ k: "marca", p: "tPl" });
  add({ k: "recta", a: "tA", b: "tPl" }, { title: "El talud de desmonte", text: "Por $A$ y el punto hallado se traza el talud de desmonte. Corta al terreno en $N$: el borde superior de la excavación." });
  add({ k: "marca", p: "tN1" });
  add({ k: "medir", de: "h91", a: "h92" }, { title: "Talud de terraplén: 9 unidades", text: "El terraplén es más tendido, $p = 10/9$: se toman 9 unidades en horizontal.", fact: "Abertura 9 u" });
  add({ k: "arco", c: "tB", hacia: "tHr" }, { title: "9 unidades desde B", text: "Se llevan desde $B$ sobre la prolongación de la plataforma, hacia el lado donde el terreno está más bajo." });
  add({ k: "marca", p: "tHr" });
  add({ k: "perp", recta: ["tA", "tB"], punto: "tHr", traza: ["tHr", "tPr"] }, { title: "Perpendicular", text: "Por ese punto se traza la perpendicular a la plataforma.", fact: "90°" });
  add({ k: "medir", de: "v101", a: "v102" });
  add({ k: "arco", c: "tHr", hacia: "tPr" }, { title: "Se llevan hacia abajo", text: "Con las 10 unidades se baja sobre la perpendicular: el terraplén desciende desde la plataforma." });
  add({ k: "marca", p: "tPr" });
  add({ k: "recta", a: "tB", b: "tPr" }, { title: "El talud de terraplén", text: "Por $B$ y el punto hallado se traza el talud de terraplén. Corta al terreno en $M$: el pie del relleno." });
  add({ k: "marca", p: "tN2" });
  add({ k: "lados", pts: ["tN1", "tA"] }, { title: "Se repasan los taludes", text: "Se repasan en trazo grueso el talud $NA$…" });
  add({ k: "lados", pts: ["tB", "tN2"] }, { title: "Se repasan los taludes", text: "…y el talud $BM$. Entre el terreno y $NA$ queda el desmonte; entre $BM$ y el terreno, el terraplén." });
  return {
    titulo: "Explanación: taludes de desmonte y terraplén",
    intro: "Es el **perfil transversal** de una explanación (Fig. 15 del libro): la plataforma horizontal $AB$ y el terreno, que la cruza. A cada lado se construye un **talud** hasta el terreno: el de **desmonte**, con pendiente $p = 10/6$ (10 unidades de altura por 6 de base), y el de **terraplén**, con $p = 10/9$.",
    pts: {
      ...h6.pts, ...h9.pts, ...v10.pts, tA: A, tB: B, tHl: Hl, tPl: Pl, tHr: Hr, tPr: Pr, tN1: N1, tN2: N2,
      _g0: G[0], _g1: G[1], _g2: G[2], _g3: G[3],
    },
    rotulos: { tA: [-6, 20], tB: [4, -10], tN1: [-18, -6], tN2: [6, -10] },
    dados: ["tA", "tB", "h61", "h62", "h91", "h92", "v101", "v102"],
    datos: [h6.d, h9.d, v10.d],
    base: [["tA", "tB"], ["_g0", "_g1"], ["_g1", "_g2"], ["_g2", "_g3"]],
    ext: 40,
    radioMin: 40,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_ACOTADOS = {
  "acotados-graduar": graduar(),
  "acotados-plano-lmp": planoLmp(),
  "acotados-interseccion": interseccion(),
  "acotados-perfil": perfil(),
  "acotados-graduar-intervalo": graduarIntervalo(),
  "acotados-cubierta": cubierta(),
  "acotados-explanacion": explanacion(),
  "acotados-interseccion-paralelas": interseccionParalelas(),
  "acotados-perfil-camino": perfilCamino(),
} satisfies Record<string, Construccion>;
