import type { Construccion, Dato, Nota, Op, P } from "./construcciones-datos";

/**
 * Construcciones del tema 14 (sistema axonométrico isométrico, págs. 120-131 del libro): escala isométrica, proyecciones de un
 * punto, trazas de rectas y planos, rectas y planos particulares, intersecciones, elipse y óvalo isométricos, rayado y pieza.
 * Eje Z vertical hacia arriba, X hacia abajo a la derecha e Y hacia abajo a la izquierda, a 30° de la horizontal.
 *
 * Convenios de trazo: lo auxiliar va fino (rectas, paralelas, arcos) y el resultado se repasa al final en trazo grueso
 * (`lados`, `solucion`, `elipse`). Cada paso lleva su texto propio (`notas`).
 */

export const ETIQUETAS_AXONOMETRICO: Record<string, string> = {
  ax: "X", ay: "Y", az: "Z", ao: "O", axo: "", ayo: "", azo: "",
  // escala isométrica
  eO: "O", eA: "A", eB: "B", eC: "C", eP1: "1", eP2: "2", eP3: "3", eP4: "4", eQ1: "1'", eQ2: "2'", eQ3: "3'", eQ4: "4'", eb: "", ec: "",
  // punto
  pP: "P", pPp: "P'", pL: "L", pM: "M", pPdd: "P''", pPddd: "P'''",
  rI1: "I₁", rI2: "I₂", rR1: "R₁'", rI: "I", rP: "", rQ: "", rPp: "", rQp: "", rLr: "r", rLrp: "r'", rLa: "α",
  sA: "A", sB: "B", sC: "C", sa1: "", sa2: "", sd1: "d₁", sd2: "d₂", sd3: "d₃",
  lA: "A", lB: "B", lC: "C", lD: "D", l1a: "1", l1b: "1", l2a: "2", l2b: "2", l2c: "2", l2d: "2", lP1: "P", lP2: "Q", lP3: "R", lP4: "S", lv1: "", lv2: "", lv3: "", lv4: "", lP5: "", lP6: "", lP7: "", lP8: "",
  pP1: "P", pPp1: "P'", pt1: "t'", pt2: "t", pa: "", pb: "", pc: "", pxy: "", pAx: "", pAy: "", pAz: "", pTx: "", pTy: "", pTxy: "",
  // trazas de recta, rectas y planos paralelos e intersección
  aP: "P", aQ: "Q", aPp: "P'", aQp: "Q'", aT1: "T₁", aT2: "T₂", aT3: "T₃", aT2p: "T₂'", aT3p: "T₃'", aLt: "t", aLtp: "t'",
  ae1: "T₁", ae2: "S₂", ae3: "R₃", aLr: "r", aLs: "s", aLt2: "t",
  pz: "T", e1: "α₁", e2: "α₂", e3: "α₃", f2: "α₂", f3: "α₃",
  iA: "A₁", iB: "B₁", iC: "C₁", jA: "A₂", jB: "B₂", jC: "C₂", iS1: "S₁", iS2: "S₂", iS3: "S₃", iLs: "s", iLa: "α", iLb: "β",
  // plano
  tA: "A", tB: "B", tC: "C", tL1: "α₁", tL2: "α₂", tL3: "α₃",
  // óvalo
  oC1: "C₁", oC3: "C₃", oC2: "C₂", oC4: "C₄", om1: "", om2: "", om3: "", om4: "", oVl: "", oVr: "",
};

const rad = (d: number) => (d * Math.PI) / 180;
const en = (c: P, r: number, d: number): P => [c[0] + r * Math.cos(rad(d)), c[1] - r * Math.sin(rad(d))];
const O: P = [310, 200];
const mas = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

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

/** Proyección isométrica de un punto de coordenadas (x, y, z): X hacia abajo a la derecha, Y hacia abajo a la izquierda, Z arriba. */
const iso = (x: number, y: number, z: number): P => [O[0] + (x - y) * Math.cos(rad(30)), O[1] + (x + y) * 0.5 - z];
const AXES = { ao: O, ax: en(O, 260, -30), ay: en(O, 260, 210), az: [O[0], 30] as P };
const AXES_BASE: [string, string][] = [["ao", "ax"], ["ao", "ay"], ["ao", "az"]];
type V3 = [number, number, number];
const isoV = (p: V3) => iso(p[0], p[1], p[2]);
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/* ───────────── Escala isométrica (Fig. 4) ───────────── */

function escalaIsometrica(): Construccion {
  const o: P = [70, 335];
  const u = 60;
  const pts: Record<string, P> = { eO: o, eA: [560, o[1]], eb: en(o, 470, 30), ec: en(o, 400, 45), eB: en(o, 440, 30), eC: en(o, 380, 45) };
  const du = dato("u", u, 70, "ambar", "1 unidad");
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "u1", a: "u2" }, { title: "Una unidad de la escala natural", text: "Sobre $OC$, a 45° de $OA$, se dibuja la **escala natural**: se toma con el compás la unidad (1 cm en el libro).", fact: "Abertura 1 u" });
  const p = [1, 2, 3, 4].map((k) => en(o, u * k, 45));
  p.forEach((q, i) => {
    pts[`eP${i + 1}`] = q;
    pts[`eQ${i + 1}`] = [q[0], o[1] - (q[0] - o[0]) * Math.tan(rad(30))];
  });
  ["eO", "eP1", "eP2", "eP3"].forEach((c, i) => {
    add({ k: "arco", c, hacia: `eP${i + 1}` }, { title: `División ${i + 1}`, text: i === 0 ? "Con centro en $O$ se lleva la unidad sobre $OC$: es la división 1 de la escala natural." : `Desde la división ${i} se lleva otra unidad: división ${i + 1}.` });
    add({ k: "marca", p: `eP${i + 1}` });
  });
  [1, 2, 3, 4].forEach((k) => {
    add({ k: "perp", recta: ["eO", "eA"], punto: `eP${k}`, traza: [`eP${k}`, `eQ${k}`] }, { title: `Se proyecta la división ${k}`, text: `Por la división ${k} se traza la perpendicular a $OA$ hasta $OB$: corta en ${k}', la medida ${k} **reducida**.${k === 1 ? " Cada medida de $OB$ es $0{,}816$ de la de $OC$: el coseno de $35°16'$." : ""}`, fact: "90°" });
    add({ k: "marca", p: `eQ${k}` });
  });
  return {
    titulo: "Escala isométrica",
    intro: "Para construir la **escala isométrica** se traza una recta $OA$ y, desde $O$, las rectas $OB$ y $OC$ que forman 30° y 45° con $OA$. Sobre $OC$ se dibuja la **escala natural** y se proyecta perpendicularmente a $OA$ sobre $OB$: las medidas reales quedan reducidas a $0{,}816:1$, el coseno de $35°16'$.",
    pts: { ...du.pts, ...pts },
    rotulos: { eP1: [-16, -6], eP2: [-16, -6], eP3: [-16, -6], eP4: [-16, -6], eQ1: [6, 16], eQ2: [6, 16], eQ3: [6, 16], eQ4: [6, 16], eB: [8, 4], eC: [-4, -8] },
    soloRotulo: ["eB", "eC"],
    dados: ["eO", "eA", "eB", "eC"],
    datos: [du.d],
    base: [["eO", "eA"], ["eO", "eb"], ["eO", "ec"]],
    ops,
    notas,
  };
}

/* ───────────── Proyecciones de un punto (Fig. 2) ───────────── */

function proyeccionesPunto(): Construccion {
  /* x − y grande para que P no quede pegado al origen. */
  const P3: V3 = [130, 40, 70];
  const pts: Record<string, P> = {
    ...AXES,
    pPp: iso(P3[0], P3[1], 0), pP: isoV(P3), pL: iso(P3[0], 0, 0), pM: iso(0, P3[1], 0), pPdd: iso(P3[0], 0, P3[2]), pPddd: iso(0, P3[1], P3[2]),
  };
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["pPp"], cortes: ["pM"] }, { title: "Paralela a X por P'", text: "Por $P'$ se traza la paralela al eje $X$: corta al eje $Y$ en $M$.", fact: "Paralela" });
  add({ k: "marca", p: "pM" });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["pPp"], cortes: ["pL"] }, { title: "Paralela a Y por P'", text: "Por $P'$, la paralela al eje $Y$: corta al eje $X$ en $L$. $OL$ y $OM$ son las coordenadas $x$ e $y$ del punto.", fact: "Paralela" });
  add({ k: "marca", p: "pL" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["pL"], cortes: ["pPdd"] }, { title: "Paralela a Z por L", text: "Por $L$ se levanta la paralela al eje $Z$: sobre ella estará $P''$, en el plano $XOZ$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["pM"], cortes: ["pPddd"] }, { title: "Paralela a Z por M", text: "Por $M$, otra paralela al eje $Z$: sobre ella estará $P'''$, en el plano $YOZ$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["pP"], cortes: ["pPdd"] }, { title: "P''", text: "Por $P$ se traza la paralela al eje $Y$: corta a la vertical de $L$ en $P''$.", fact: "Paralela" });
  add({ k: "marca", p: "pPdd" });
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["pP"], cortes: ["pPddd"] }, { title: "P'''", text: "Por $P$, la paralela al eje $X$: corta a la vertical de $M$ en $P'''$. Con dos proyecciones de un punto se obtienen siempre las otras dos.", fact: "Paralela" });
  add({ k: "marca", p: "pPddd" });
  return {
    titulo: "Proyecciones de un punto",
    intro: "Un punto $P$ del espacio se proyecta sobre los tres planos coordenados en $P'$, $P''$ y $P'''$. Conocidos $P$ y $P'$, para hallar las otras proyecciones: por $P'$ se trazan paralelas a los ejes $X$ e $Y$, que los cortan en $M$ y $L$; por $L$ y $M$, paralelas al eje $Z$; y por $P$, paralelas a $Y$ y $X$, que cortan a las anteriores en $P''$ y $P'''$.",
    pts,
    rotulos: { pPdd: [8, -6], pPddd: [-26, -6], pL: [8, 16], pM: [-18, 16], pP: [8, -8], pPp: [6, 18] },
    dados: ["ao", "ax", "ay", "az", "pP", "pPp"],
    datos: [],
    base: AXES_BASE,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Trazas de un plano (Fig. 15) ───────────── */

function trazasPlano(): Construccion {
  const A = iso(150, 0, 0);
  const B = iso(0, 120, 0);
  const C = iso(0, 0, 130);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "tA", b: "tB" }, { title: "Traza α₁", text: "El plano corta al plano $XOY$ según la recta que une $A$ (en el eje $X$) y $B$ (en el eje $Y$): es la traza $\\alpha_1$." });
  add({ k: "recta", a: "tA", b: "tC" }, { title: "Traza α₂", text: "Con el plano $XOZ$ lo corta según $AC$: la traza $\\alpha_2$." });
  add({ k: "recta", a: "tB", b: "tC" }, { title: "Traza α₃", text: "Y con $YOZ$, según $BC$: la traza $\\alpha_3$. Las tres se cortan dos a dos en los ejes." });
  add({ k: "lados", pts: ["tA", "tB", "tC"] }, { title: "El triángulo de trazas", text: "Se repasa en trazo grueso el **triángulo de trazas** $ABC$: así se representa el plano." });
  add({ k: "marca", p: "tL1", sim: true });
  add({ k: "marca", p: "tL2", sim: true });
  add({ k: "marca", p: "tL3", sim: true });
  return {
    titulo: "Trazas de un plano",
    intro: "Un plano oblicuo corta a los planos coordenados según tres rectas, las **trazas** $\\alpha_1$, $\\alpha_2$ y $\\alpha_3$, que se cortan dos a dos en los ejes. Si el plano corta a los ejes $X$, $Y$ y $Z$ en $A$, $B$ y $C$, sus trazas son las rectas $AB$, $AC$ y $BC$: el **triángulo de trazas**.",
    pts: { ...AXES, tA: A, tB: B, tC: C, tL1: mas(A, B, 0.5), tL2: mas(A, C, 0.5), tL3: mas(B, C, 0.5) },
    rotulos: { tL1: [0, 20], tL2: [16, 0], tL3: [-16, 0] },
    soloRotulo: ["tL1", "tL2", "tL3"],
    dados: ["ao", "ax", "ay", "az", "tA", "tB", "tC"],
    datos: [],
    base: AXES_BASE,
    ops,
    notas,
  };
}

/* ───────────── Óvalo isométrico (Fig. 35) ───────────── */

function ovaloIsometrico(): Construccion {
  const r = 70;
  const c: P = [330, 200];
  const s = Math.sqrt(3) / 2;
  const Vt: P = [c[0], c[1] - r];
  const Vb: P = [c[0], c[1] + r];
  const Vl: P = [c[0] - 2 * s * r, c[1]];
  const Vr: P = [c[0] + 2 * s * r, c[1]];
  const m1: P = [c[0] + s * r, c[1] - r / 2];
  const m2: P = [c[0] + s * r, c[1] + r / 2];
  const m3: P = [c[0] - s * r, c[1] + r / 2];
  const m4: P = [c[0] - s * r, c[1] - r / 2];
  const C1: P = [c[0] - r / Math.sqrt(3), c[1]];
  const C3: P = [c[0] + r / Math.sqrt(3), c[1]];
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "oC4", b: "om3" }, { title: "Recta de C₄ al punto medio opuesto", text: "Los vértices de ángulo obtuso del rombo, $C_4$ y $C_2$, son dos de los centros. Desde $C_4$ se traza la recta al punto medio del lado opuesto (abajo a la izquierda): corta a la diagonal mayor en $C_1$." });
  add({ k: "marca", p: "oC1" });
  add({ k: "recta", a: "oC4", b: "om2" }, { title: "Recta de C₄ al otro punto medio", text: "Desde $C_4$, la recta al punto medio del otro lado opuesto: corta a la diagonal mayor en $C_3$. Ya están los cuatro centros." });
  add({ k: "marca", p: "oC3" });
  add({ k: "medir", de: "oC4", a: "om3" }, { title: "Radio del arco grande", text: "Se abre el compás desde $C_4$ hasta el punto medio de abajo: es el radio de los dos arcos grandes.", fact: "Radio grande" });
  add({ k: "solucion", c: "oC4", hacia: "om3", hasta: "om2" }, { title: "Arco grande inferior", text: "Con centro en $C_4$ se traza el arco entre los dos puntos medios de los lados de abajo. Es tangente al rombo en ellos." });
  add({ k: "medir", de: "oC2", a: "om4" }, { title: "Mismo radio desde C₂", text: "Desde $C_2$ la distancia a los puntos medios de arriba es la misma.", fact: "Radio grande" });
  add({ k: "solucion", c: "oC2", hacia: "om4", hasta: "om1" }, { title: "Arco grande superior", text: "Con centro en $C_2$, el arco entre los puntos medios de los lados de arriba." });
  add({ k: "medir", de: "oC1", a: "om3" }, { title: "Radio del arco pequeño", text: "Se abre el compás desde $C_1$ hasta el punto medio de abajo a la izquierda: es el radio de los arcos pequeños.", fact: "Radio pequeño" });
  add({ k: "solucion", c: "oC1", hacia: "om3", hasta: "om4" }, { title: "Arco pequeño izquierdo", text: "Con centro en $C_1$ se cierra el óvalo por la izquierda, enlazando con los dos arcos grandes." });
  add({ k: "medir", de: "oC3", a: "om2" }, { title: "Mismo radio desde C₃", text: "Desde $C_3$, la misma abertura.", fact: "Radio pequeño" });
  add({ k: "solucion", c: "oC3", hacia: "om2", hasta: "om1" }, { title: "Arco pequeño derecho", text: "Con centro en $C_3$ se cierra el óvalo por la derecha. Es una curva algo más achatada que la elipse en los extremos del eje mayor." });
  return {
    titulo: "Circunferencia en perspectiva isométrica",
    intro: "Una circunferencia situada en un plano coordenado se proyecta según una **elipse** inscrita en el rombo que es la perspectiva del cuadrado circunscrito. Se sustituye por un **óvalo de cuatro centros**: los vértices de ángulo obtuso, $C_4$ y $C_2$, y los puntos $C_1$ y $C_3$ donde las rectas de esos vértices a los puntos medios de los lados opuestos cortan a la diagonal mayor.",
    pts: { oVl: Vl, oVr: Vr, om1: m1, om2: m2, om3: m3, om4: m4, oC1: C1, oC3: C3, oC4: Vt, oC2: Vb },
    dados: ["oC4", "oC2", "oVl", "oVr", "om1", "om2", "om3", "om4"],
    datos: [],
    base: [["oC4", "oVr"], ["oVr", "oC2"], ["oC2", "oVl"], ["oVl", "oC4"], ["oVl", "oVr"]],
    suave: [["oVl", "oVr"]],
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Trazas de una recta (Fig. 8) ───────────── */

function trazasRecta(): Construccion {
  /* La recta pasa por T₃ (en YOZ) y T₂ (en XOZ, por debajo de XOY, como en el libro). */
  const T3: V3 = [0, 140, 90];
  const T2: V3 = [150, 0, -50];
  const s1 = 90 / 140;
  const T1 = lerp3(T3, T2, s1);
  const Pe = lerp3(T3, T2, 0.15);
  const Qe = lerp3(T3, T2, 0.4);
  const pts: Record<string, P> = {
    ...AXES,
    aP: isoV(Pe), aQ: isoV(Qe), aPp: iso(Pe[0], Pe[1], 0), aQp: iso(Qe[0], Qe[1], 0),
    aT1: isoV(T1), aT2: isoV(T2), aT3: isoV(T3), aT2p: iso(T2[0], T2[1], 0), aT3p: iso(T3[0], T3[1], 0),
    aLt: isoV(lerp3(T3, T2, -0.2)), aLtp: iso(...(lerp3(T3, T2, 1.15).slice(0, 2) as [number, number]), 0),
  };
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "aP", b: "aQ" }, { title: "Se prolonga t", text: "Se prolonga la proyección directa $t$, que pasa por $P$ y $Q$." });
  add({ k: "recta", a: "aPp", b: "aQp" }, { title: "Se prolonga t'", text: "Se prolonga su proyección sobre $XOY$, $t'$, por $P'$ y $Q'$. Corta a $t$ en $T_1$: la **traza** de la recta con $XOY$. Corta al eje $Y$ en $T_3'$ y al eje $X$ en $T_2'$." });
  add({ k: "marca", p: "aT1" });
  add({ k: "marca", p: "aT3p" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["aT3p"], cortes: ["aT3"] }, { title: "Traza T₃", text: "Por $T_3'$ se traza la paralela al eje $Z$: corta a $t$ en $T_3$, la traza con el plano $YOZ$.", fact: "Paralela" });
  add({ k: "marca", p: "aT3" });
  add({ k: "marca", p: "aT2p" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["aT2p"], cortes: ["aT2"] }, { title: "Traza T₂", text: "Por $T_2'$, otra paralela al eje $Z$: corta a $t$ (prolongada) en $T_2$, la traza con $XOZ$. Queda por debajo de $XOY$.", fact: "Paralela" });
  add({ k: "marca", p: "aT2" });
  return {
    titulo: "Trazas de una recta",
    intro: "Una recta oblicua corta a los tres planos coordenados en sus **trazas**. Dadas su proyección directa $t$ y su proyección $t'$ sobre $XOY$: $T_1$ es donde se cortan $t$ y $t'$ (traza con $XOY$); $t'$ corta al eje $X$ en $T_2'$ y al eje $Y$ en $T_3'$, y por ellos, con paralelas al eje $Z$, se refieren esos puntos a $t$ para obtener $T_2$ y $T_3$.",
    pts,
    rotulos: { aT1: [-6, 20], aT2: [10, 6], aT3: [-26, -6], aT2p: [8, -8], aT3p: [-24, 16], aP: [-4, -10], aQ: [8, -8], aPp: [-6, 18], aQp: [-6, 18], aLt: [-8, -6], aLtp: [8, 6] },
    soloRotulo: ["aLt", "aLtp"],
    dados: ["ao", "ax", "ay", "az", "aP", "aQ", "aPp", "aQp", "aLt", "aLtp"],
    datos: [],
    base: [...AXES_BASE, ["aP", "aQ"], ["aPp", "aQp"]],
    ext: 220,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Rectas paralelas a los ejes (Figs. 12-14) ───────────── */

function rectasParalelasEjes(): Construccion {
  /* |y − z| grande para que r no pase cerca de O. */
  const P3: V3 = [140, 30, 100];
  const R3 = iso(0, P3[1], P3[2]);
  const S2 = iso(P3[0], 0, P3[2]);
  const T1 = iso(P3[0], P3[1], 0);
  const Pe = isoV(P3);
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["aP"], cortes: ["ae3"] }, { title: "Paralela al eje X", text: "Por $P$ se traza la paralela al eje $X$, hacia atrás: es la recta $r$. Solo corta al plano $YOZ$, en su única traza $R_3$.", fact: "Paralela" });
  add({ k: "marca", p: "ae3", sim: true });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["aP"], cortes: ["ae2"] }, { title: "Paralela al eje Y", text: "Por $P$, la paralela al eje $Y$: la recta $s$. Su única traza es $S_2$, en el plano $XOZ$.", fact: "Paralela" });
  add({ k: "marca", p: "ae2", sim: true });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["aP"], cortes: ["ae1"] }, { title: "Paralela al eje Z", text: "Por $P$, la paralela al eje $Z$: la recta $t$, vertical. Su única traza es $T_1$, en $XOY$: coincide con $t'$, la proyección horizontal de toda la recta.", fact: "Paralela" });
  add({ k: "marca", p: "ae1", sim: true });
  add({ k: "lados", pts: ["aP", "ae3"] }, { title: "Se repasan las rectas", text: "Se repasan las tres rectas en trazo grueso: $r$…" });
  add({ k: "lados", pts: ["aP", "ae2"] }, { title: "Se repasan las rectas", text: "…$s$…" });
  add({ k: "lados", pts: ["aP", "ae1"] }, { title: "Se repasan las rectas", text: "…y $t$. Cada una es perpendicular a un plano coordenado y lo corta en un solo punto." });
  return {
    titulo: "Rectas paralelas a los ejes",
    intro: "Una recta **paralela a un eje** se proyecta paralela a ese eje. Por un punto $P$, la paralela al eje $X$, la paralela al $Y$ y la paralela al $Z$ son tres rectas distintas: cada una solo corta a **uno** de los planos coordenados, así que tiene **una sola traza**.",
    pts: { ...AXES, aP: Pe, ae1: T1, ae2: S2, ae3: R3 },
    rotulos: { aP: [8, -8], ae1: [8, 16], ae2: [8, -6], ae3: [-26, -6] },
    dados: ["ao", "ax", "ay", "az", "aP"],
    datos: [],
    base: AXES_BASE,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Plano paralelo a un eje (Fig. 19) ───────────── */

function planoParaleloEje(): Construccion {
  const B = iso(0, 100, 0);
  const C = iso(0, 0, 100);
  const e1 = iso(200, 100, 0);
  const e2 = iso(200, 0, 100);
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["tB"], cortes: ["e1"] }, { title: "Traza α₁", text: "Por $B$, donde el plano corta al eje $Y$, se traza la paralela al eje $X$: es la traza $\\alpha_1$, con $XOY$.", fact: "Paralela" });
  add({ k: "marca", p: "e1", sim: true });
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["tC"], cortes: ["e2"] }, { title: "Traza α₂", text: "Por $C$, en el eje $Z$, otra paralela al eje $X$: la traza $\\alpha_2$, con $XOZ$.", fact: "Paralela" });
  add({ k: "marca", p: "e2", sim: true });
  add({ k: "recta", a: "tB", b: "tC" }, { title: "Traza α₃", text: "La traza con $YOZ$, $\\alpha_3$, une $B$ y $C$. El punto donde el plano cortaría al eje $X$ es impropio: el plano es **proyectante** sobre $YOZ$." });
  add({ k: "marca", p: "e3", sim: true });
  add({ k: "lados", pts: ["tB", "e1"] }, { title: "Se repasan las trazas", text: "Se repasan en trazo grueso $\\alpha_1$…" });
  add({ k: "lados", pts: ["tC", "e2"] }, { title: "Se repasan las trazas", text: "…$\\alpha_2$…" });
  add({ k: "lados", pts: ["tB", "tC"] }, { title: "Se repasan las trazas", text: "…y $\\alpha_3$." });
  return {
    titulo: "Plano paralelo a un eje",
    intro: "Un plano **paralelo al eje $X$** tiene sus trazas $\\alpha_1$ y $\\alpha_2$ **paralelas a $X$**; la traza $\\alpha_3$ une los puntos $B$ y $C$ donde corta a los ejes $Y$ y $Z$. El punto donde cortaría al eje $X$ es impropio.",
    pts: { ...AXES, tB: B, tC: C, e1, e2, e3: mas(B, C, 0.5) },
    rotulos: { e1: [8, 6], e2: [8, -4], e3: [-24, 0] },
    soloRotulo: ["e1", "e2", "e3"],
    dados: ["ao", "ax", "ay", "az", "tB", "tC"],
    datos: [],
    base: AXES_BASE,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Plano paralelo a un plano coordenado (Fig. 22) ───────────── */

function planoParaleloCoordenado(): Construccion {
  const T = iso(0, 0, 70);
  const f2 = iso(200, 0, 70);
  const f3 = iso(0, 200, 70);
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["pz"], cortes: ["f2"] }, { title: "Traza α₂", text: "Por $T$ se traza la paralela al eje $X$: es la traza $\\alpha_2$ con el plano $XOZ$.", fact: "Paralela" });
  add({ k: "marca", p: "f2", sim: true });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["pz"], cortes: ["f3"] }, { title: "Traza α₃", text: "Por $T$, la paralela al eje $Y$: la traza $\\alpha_3$ con $YOZ$. La traza con $XOY$ es impropia.", fact: "Paralela" });
  add({ k: "marca", p: "f3", sim: true });
  add({ k: "lados", pts: ["pz", "f2"] }, { title: "Se repasa α₂", text: "Se repasa $\\alpha_2$ en trazo grueso." });
  add({ k: "lados", pts: ["pz", "f3"] }, { title: "Se repasa α₃", text: "Se repasan las dos trazas en trazo grueso. Todos los puntos del plano tienen cota $OT$, y sus proyecciones sobre $XOZ$ y $YOZ$ caen sobre $\\alpha_2$ y $\\alpha_3$." });
  return {
    titulo: "Plano paralelo a un plano coordenado",
    intro: "Un plano **paralelo a $XOY$** es horizontal y corta al eje $Z$ en $T$ (su cota). No tiene traza propia con $XOY$ y sus trazas con $XOZ$ y $YOZ$ son **paralelas a los ejes $X$ e $Y$** por $T$. Dibújalas.",
    pts: { ...AXES, pz: T, f2, f3 },
    rotulos: { pz: [10, -8], f2: [8, 6], f3: [-26, 6] },
    soloRotulo: ["f2", "f3"],
    dados: ["ao", "ax", "ay", "az", "pz"],
    datos: [],
    base: AXES_BASE,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Intersección de dos planos (Fig. 27) ───────────── */

/** Corte de dos rectas del plano: u/a₁ + v/b₁ = 1 y u/a₂ + v/b₂ = 1. */
const corte2 = (a1: number, b1: number, a2: number, b2: number): [number, number] => {
  const det = (1 / a1) * (1 / b2) - (1 / b1) * (1 / a2);
  return [(1 / b2 - 1 / b1) / det, (1 / a1 - 1 / a2) / det];
};

function interseccionPlanos(): Construccion {
  /* Intercepciones de α y β con los ejes X, Y y Z. S₁ y S₂ caen dentro del triedro; S₃ queda fuera del papel. */
  const al = { A: [150, 0, 0] as V3, B: [0, 70, 0] as V3, C: [0, 0, 90] as V3 };
  const be = { A: [60, 0, 0] as V3, B: [0, 140, 0] as V3, C: [0, 0, 120] as V3 };
  const [x1, y1] = corte2(150, 70, 60, 140);
  const [x2, z2] = corte2(150, 90, 60, 120);
  const [y3, z3] = corte2(70, 90, 140, 120);
  const S1: V3 = [x1, y1, 0];
  const S2: V3 = [x2, 0, z2];
  const pts: Record<string, P> = { ...AXES };
  for (const k of ["A", "B", "C"] as const) {
    pts[`i${k}`] = isoV(al[k]);
    pts[`j${k}`] = isoV(be[k]);
  }
  pts.iS1 = isoV(S1);
  pts.iS2 = isoV(S2);
  pts.iS3 = iso(0, y3, z3);
  pts._s0 = isoV(lerp3(S1, S2, -0.5));
  pts._s1 = isoV(lerp3(S1, S2, 1.6));
  pts.iLs = isoV(lerp3(S1, S2, 1.75));
  pts.iLa = mas(pts.iA, pts.iC, 0.62);
  pts.iLb = mas(pts.jB, pts.jC, 0.62);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "iA", b: "iB" }, { title: "Traza α₁", text: "Se prolonga la traza $\\alpha_1$ de $\\alpha$ con $XOY$, la recta $A_1B_1$." });
  add({ k: "recta", a: "jA", b: "jB" }, { title: "Traza β₁ y punto S₁", text: "Se prolonga la traza $\\beta_1$, $A_2B_2$. Las dos trazas del **mismo nombre** están en $XOY$ y se cortan en $S_1$, que pertenece a los dos planos." });
  add({ k: "marca", p: "iS1" });
  add({ k: "recta", a: "iA", b: "iC" }, { title: "Traza α₂", text: "Se prolonga la traza $\\alpha_2$ con $XOZ$, $A_1C_1$." });
  add({ k: "recta", a: "jA", b: "jC" }, { title: "Traza β₂ y punto S₂", text: "Se prolonga $\\beta_2$, $A_2C_2$: corta a $\\alpha_2$ en $S_2$, otro punto de la intersección. (Las trazas en $YOZ$ se cortarían en $S_3$, que aquí cae fuera del papel: con dos puntos basta.)" });
  add({ k: "marca", p: "iS2" });
  add({ k: "recta", a: "iS1", b: "iS2" }, { title: "La intersección s", text: "Se unen $S_1$ y $S_2$: es la proyección directa $s$ de la recta intersección de los dos planos." });
  add({ k: "lados", pts: ["_s0", "_s1"] }, { title: "Se repasa s", text: "Se repasa $s$ en trazo grueso." });
  add({ k: "marca", p: "iLs", sim: true });
  return {
    titulo: "Intersección de dos planos",
    intro: "Los planos $\\alpha$ y $\\beta$ se cortan según una recta $s$. Al cortarlos por los planos coordenados se obtienen sus trazas, que se cortan **dos a dos las del mismo nombre** en los puntos $S_1$, $S_2$ y $S_3$ de la intersección. Basta con dos de ellos para trazar $s$.",
    pts,
    rotulos: { iA: [8, 16], jA: [-8, 18], iB: [8, 16], jB: [-22, 14], iC: [10, 4], jC: [10, 4], iS1: [-4, 20], iS2: [10, 0], iLs: [6, 0] },
    soloRotulo: ["iLs", "iLa", "iLb"],
    dados: ["ao", "ax", "ay", "az", "iA", "iB", "iC", "jA", "jB", "jC", "iLa", "iLb"],
    datos: [],
    base: [...AXES_BASE, ["iA", "iB"], ["iA", "iC"], ["iB", "iC"], ["jA", "jB"], ["jA", "jC"], ["jB", "jC"]],
    ext: 60,
    escala: 0.7,
    ops,
    notas,
  };
}

/* ───────────── Intersección de recta y plano (Fig. 28) ───────────── */

function rectaPlano(): Construccion {
  /* Plano α por A(150,0,0), B(0,120,0), C(0,0,150). La proyección r' va de F(40,110) a R₁(120,0), en el eje X. */
  const aA = 150, aB = 120, aC = 150;
  const F: [number, number] = [40, 110];
  const R: [number, number] = [120, 0];
  const rp = (u: number): [number, number] => [F[0] + (R[0] - F[0]) * u, F[1] + (R[1] - F[1]) * u];
  /* I₁ = r' ∩ α₁ (en XOY) */
  const uI1 = (1 - F[0] / aA - F[1] / aB) / ((R[0] - F[0]) / aA + (R[1] - F[1]) / aB);
  const zI2 = aC * (1 - R[0] / aA);
  /* La recta r está en el plano vertical por r'; I está sobre I₁I₂ en u = 0,72. */
  const uI = 0.72;
  const hI = (zI2 * (uI - uI1)) / (1 - uI1);
  const h = (u: number) => hI + 100 * (uI - u);
  const en3 = (u: number): V3 => [...rp(u), h(u)] as V3;
  const pts: Record<string, P> = { ...AXES };
  pts.iA = iso(aA, 0, 0);
  pts.iB = iso(0, aB, 0);
  pts.iC = iso(0, 0, aC);
  pts.rP = isoV(en3(0.12));
  pts.rQ = isoV(en3(0.4));
  pts.rPp = iso(...rp(0.12), 0);
  pts.rQp = iso(...rp(0.4), 0);
  pts.rI1 = iso(...rp(uI1), 0);
  pts.rR1 = iso(R[0], R[1], 0);
  pts.rI2 = iso(R[0], R[1], zI2);
  pts.rI = isoV(en3(uI));
  pts.rLr = isoV(en3(0.02));
  pts.rLrp = iso(...rp(0.02), 0);
  pts.rLa = mas(pts.iB, pts.iC, 0.5);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "rP", b: "rQ", hasta: "rI" }, { title: "Se prolonga r", text: "Se prolonga la recta $r$, que pasa por los dos puntos dados: el punto de corte con el plano estará sobre ella." });
  add({ k: "recta", a: "rPp", b: "rQp", hasta: "rR1" }, { title: "Plano proyectante de r", text: "Se usa como plano auxiliar el **proyectante** de $r$ sobre $XOY$: su traza horizontal es la propia $r'$. Se prolonga $r'$: corta a la traza $\\alpha_1$ en $I_1$ y al eje $X$ en $R_1'$." });
  add({ k: "marca", p: "rI1" });
  add({ k: "marca", p: "rR1" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["rR1"], cortes: ["rI2"] }, { title: "Traza del proyectante con XOZ", text: "El proyectante es vertical: su traza con $XOZ$ es la paralela al eje $Z$ por $R_1'$. Corta a la traza $\\alpha_2$ en $I_2$.", fact: "Paralela" });
  add({ k: "marca", p: "rI2" });
  add({ k: "recta", a: "rI1", b: "rI2" }, { title: "Intersección de los dos planos", text: "$I_1$ e $I_2$ son de los dos planos: la recta $I_1I_2$ es su intersección. Corta a $r$ en el punto buscado $I$." });
  add({ k: "marca", p: "rI" });
  return {
    titulo: "Intersección de recta y plano",
    intro: "Para hallar dónde una recta $r$ corta a un plano $\\alpha$, se hace pasar por $r$ un plano auxiliar: el mejor es un **proyectante**, aquí el que proyecta $r$ sobre $XOY$. Se halla la intersección $I_1I_2$ de este plano con $\\alpha$; la recta $I_1I_2$ corta a $r$ en el punto buscado $I$.",
    pts,
    rotulos: { rI1: [-8, 20], rR1: [-4, 22], rI2: [10, -4], rI: [-14, -8], iA: [8, 16], iB: [-16, 14], iC: [10, 4], rLr: [-8, -6], rLrp: [-10, 6], rLa: [-14, 0] },
    soloRotulo: ["rLr", "rLrp", "rLa"],
    dados: ["ao", "ax", "ay", "az", "iA", "iB", "iC", "rP", "rQ", "rPp", "rQp", "rLr", "rLrp", "rLa"],
    datos: [],
    base: [...AXES_BASE, ["iA", "iB"], ["iA", "iC"], ["iB", "iC"], ["rP", "rQ"], ["rPp", "rQp"], ["rLr", "rP"], ["rLrp", "rPp"]],
    ext: 80,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Rayado de secciones (Fig. 36) ───────────── */

function rayado(): Construccion {
  const s = 100;
  const A = iso(0, 0, s);
  const B = iso(0, s, 0);
  const C = iso(s, 0, 0);
  const ds = dato("s", s, 70, "ambar");
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "s1", a: "s2" }, { title: "Un segmento s cualquiera", text: "Se toma con el compás un segmento $s$ cualquiera: el mismo para los tres ejes.", fact: "Abertura s" });
  add({ k: "arco", c: "ao", hacia: "sA" }, { title: "s sobre el eje Z", text: "Con centro en $O$ se lleva $s$ sobre el eje $Z$: punto $A$." });
  add({ k: "marca", p: "sA" });
  add({ k: "arco", c: "ao", hacia: "sB" }, { title: "s sobre el eje Y", text: "Igual sobre el eje $Y$: punto $B$." });
  add({ k: "marca", p: "sB" });
  add({ k: "arco", c: "ao", hacia: "sC" }, { title: "s sobre el eje X", text: "Y sobre el eje $X$: punto $C$." });
  add({ k: "marca", p: "sC" });
  add({ k: "recta", a: "sB", b: "sC" }, { title: "Dirección d₁", text: "La recta $BC$ da la dirección $d_1$ del rayado en el plano $XOY$ (y en los paralelos a él)." });
  add({ k: "recta", a: "sC", b: "sA" }, { title: "Dirección d₂", text: "$CA$ da la dirección $d_2$, la del rayado en $XOZ$." });
  add({ k: "recta", a: "sA", b: "sB" }, { title: "Dirección d₃", text: "$AB$ da la dirección $d_3$, la del rayado en $YOZ$." });
  add({ k: "lados", pts: ["sA", "sB", "sC"] }, { title: "El triángulo de direcciones", text: "Se repasa el triángulo: cada lado da la dirección de las líneas de rayado en un plano. Con escuadra y cartabón se trazan después paralelas a él." });
  add({ k: "marca", p: "sd1", sim: true });
  add({ k: "marca", p: "sd2", sim: true });
  add({ k: "marca", p: "sd3", sim: true });
  return {
    titulo: "Rayado de secciones en isométrica",
    intro: "Las superficies de corte se rayan en cada plano con líneas **paralelas a los lados del triángulo** que forman los puntos $A$, $B$ y $C$ tomados a la **misma distancia** $s$ del origen sobre cada eje. Con el compás se lleva $s$ sobre los ejes y se unen los puntos.",
    pts: { ...ds.pts, ...AXES, sA: A, sB: B, sC: C, sd1: mas(B, C, 0.5), sd2: mas(C, A, 0.5), sd3: mas(A, B, 0.5) },
    rotulos: { sd1: [0, 20], sd2: [14, 0], sd3: [-16, 0] },
    soloRotulo: ["sd1", "sd2", "sd3"],
    dados: ["ao", "ax", "ay", "az"],
    datos: [ds.d],
    base: AXES_BASE,
    radioMin: 40,
    ops,
    notas,
  };
}

/* ───────────── Elipse isométrica por puntos (Fig. 34) ───────────── */

function elipsePuntos(): Construccion {
  const r = 72;
  const q = (x: number, y: number): P => iso(x * r, y * r, 0);
  const pts: Record<string, P> = {
    ao: O,
    lA: q(0, 1), lB: q(0, -1), lC: q(-1, 0), lD: q(1, 0),
    l1a: q(0.5, 0), l1b: q(-0.5, 0),
    l2a: q(1, 0.5), l2b: q(1, -0.5), l2c: q(-1, 0.5), l2d: q(-1, -0.5),
    lv1: q(1, 1), lv2: q(-1, 1), lv3: q(-1, -1), lv4: q(1, -1),
    lP1: q(0.8, 0.6), lP2: q(-0.8, 0.6), lP3: q(-0.8, -0.6), lP4: q(0.8, -0.6),
  };
  const { ops, notas, add } = lista();
  const par = (a: string, b: string, c: string, d: string, p: string, nombre: string, n: number) => {
    add({ k: "recta", a, b }, n === 0 ? { title: "Recta A-2", text: "Se une el punto de tangencia $A$ con el punto $2$, punto medio de la mitad del lado del rombo." } : { title: `Cuadrante ${n + 1}: primera recta`, text: "Se repite en el siguiente cuadrante: recta desde un punto de tangencia al punto $2$ de ese cuadrante." });
    add({ k: "recta", a: c, b: d }, n === 0 ? { title: "Recta B-1 y punto P", text: "Se une $B$ con el punto $1$, punto medio del semidiámetro $OD$. Las dos rectas se cortan en $P$, un punto de la elipse." } : { title: `Punto ${nombre}`, text: `Y la recta desde el punto de tangencia opuesto al punto $1$: se cortan en $${nombre}$.` });
    add({ k: "marca", p });
  };
  par("lA", "l2a", "lB", "l1a", "lP1", "P", 0);
  par("lA", "l2c", "lB", "l1b", "lP2", "Q", 1);
  par("lB", "l2d", "lA", "l1b", "lP3", "R", 2);
  par("lB", "l2b", "lA", "l1a", "lP4", "S", 3);
  add({ k: "elipse", c: "ao", a: r * Math.sqrt(1.5), b: r * Math.sqrt(0.5) }, { title: "Se dibuja la elipse", text: "Con los cuatro puntos de tangencia $A$, $B$, $C$, $D$ y los cuatro hallados, $P$, $Q$, $R$, $S$, se traza la elipse a mano o con plantilla, en trazo grueso. Su eje mayor es horizontal y mide $2R$." });
  return {
    titulo: "Elipse isométrica por puntos",
    intro: "Se completa el cuadrado circunscrito (el rombo de la perspectiva) y se toman los puntos medios $1$ y $2$ indicados. Las rectas $A$-$2$ y $B$-$1$, al cortarse, dan un punto de la elipse; repitiendo en los cuatro cuadrantes se obtienen $P$, $Q$, $R$ y $S$ y, con los puntos de tangencia, la elipse se traza a mano o con plantilla: su eje mayor, horizontal, es perpendicular al eje $Z$ y mide $2R$.",
    pts,
    rotulos: { ao: [-4, -10], l1a: [0, 18], l1b: [0, -10] },
    dados: ["ao", "lA", "lB", "lC", "lD", "l1a", "l1b", "l2a", "l2b", "l2c", "l2d"],
    datos: [],
    base: [["lv1", "lv2"], ["lv2", "lv3"], ["lv3", "lv4"], ["lv4", "lv1"], ["lA", "lB"], ["lC", "lD"]],
    suave: [["lA", "lB"], ["lC", "lD"]],
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Recta paralela al plano XOY (Fig. 9) ───────────── */

function rectaParalelaPlano(): Construccion {
  const Pp = iso(60, 20, 0);
  const Pe = iso(60, 20, 55);
  const Q1 = iso(30, 70, 0);
  const { ops, notas, add } = lista();
  add({ k: "paralelas", recta: ["pPp1", "pt1"], marcas: ["pP1"], cortes: ["pt2"] }, { title: "t paralela a t'", text: "La recta no corta a $XOY$, así que no tiene traza horizontal: su proyección directa $t$ es **paralela** a $t'$. Con escuadra y cartabón se traza por $P$ la paralela a $t'$.", fact: "Paralela" });
  add({ k: "lados", pts: ["pP1", "pt2"] }, { title: "Se repasa t", text: "Se repasa $t$ en trazo grueso. Todos sus puntos están a la misma altura sobre $XOY$ que $P$." });
  return {
    titulo: "Recta paralela al plano XOY",
    intro: "Una recta **paralela a un plano coordenado** no tiene traza con él: su proyección directa $t$ y su proyección $t'$ sobre ese plano son **paralelas**. Dada la proyección $t'$ y un punto $P$ de la recta (con su proyección $P'$), traza $t$ por $P$ paralela a $t'$.",
    pts: { ...AXES, pPp1: Pp, pP1: Pe, pt1: Q1, pt2: [Pe[0] + (Q1[0] - Pp[0]), Pe[1] + (Q1[1] - Pp[1])] },
    dados: ["ao", "ax", "ay", "az", "pPp1", "pP1", "pt1"],
    datos: [],
    base: [...AXES_BASE, ["pPp1", "pt1"]],
    ext: 100,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Perspectiva de una pieza ───────────── */

function pieza(): Construccion {
  const a = 100;
  const b = 80;
  const h = 60;
  const o: P = [310, 250];
  const isoO = (x: number, y: number, z: number): P => [o[0] + (x - y) * Math.cos(rad(30)), o[1] + (x + y) * 0.5 - z];
  const da = dato("a", a, 70, "azul", "largo");
  const db = dato("b", b, 95, "ambar", "ancho");
  const dc = dato("c", h, 120, undefined, "alto");
  const pts: Record<string, P> = {
    ...da.pts, ...db.pts, ...dc.pts,
    ao: o, ax: isoO(190, 0, 0), ay: isoO(0, 190, 0), az: isoO(0, 0, 150),
    pAx: isoO(a, 0, 0), pAy: isoO(0, b, 0), pAz: isoO(0, 0, h), pxy: isoO(a, b, 0),
    pTx: isoO(a, 0, h), pTy: isoO(0, b, h), pTxy: isoO(a, b, h),
  };
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "a1", a: "a2" }, { title: "El largo", text: "Se toma con el compás el largo de la pieza, en verdadera magnitud (perspectiva **sin reducir**).", fact: "Abertura = largo" });
  add({ k: "arco", c: "ao", hacia: "pAx" }, { title: "Largo sobre el eje X", text: "Con centro en $O$ se lleva sobre el eje $X$." });
  add({ k: "marca", p: "pAx" });
  add({ k: "medir", de: "b1", a: "b2" }, { title: "El ancho", text: "Se toma el ancho.", fact: "Abertura = ancho" });
  add({ k: "arco", c: "ao", hacia: "pAy" }, { title: "Ancho sobre el eje Y", text: "Se lleva desde $O$ sobre el eje $Y$." });
  add({ k: "marca", p: "pAy" });
  add({ k: "medir", de: "c1", a: "c2" }, { title: "El alto", text: "Se toma el alto.", fact: "Abertura = alto" });
  add({ k: "arco", c: "ao", hacia: "pAz" }, { title: "Alto sobre el eje Z", text: "Se lleva desde $O$ sobre el eje $Z$." });
  add({ k: "marca", p: "pAz" });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["pAx"], cortes: ["pxy"] }, { title: "Base: paralela a Y", text: "Por el extremo del largo se traza la paralela al eje $Y$…", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["pAy"], cortes: ["pxy"] }, { title: "Base: paralela a X", text: "…y por el extremo del ancho, la paralela al eje $X$. Se cortan en el cuarto vértice de la base.", fact: "Paralela" });
  add({ k: "marca", p: "pxy" });
  add({ k: "paralelas", recta: ["ao", "ax"], marcas: ["pAz"], cortes: ["pTx"] }, { title: "Cara superior", text: "Desde el extremo del alto, paralela al eje $X$…", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "ay"], marcas: ["pAz"], cortes: ["pTy"] }, { title: "Cara superior", text: "…y paralela al eje $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["pAx"], cortes: ["pTx"] }, { title: "Aristas verticales", text: "Por los vértices de la base se levantan paralelas al eje $Z$: cortan a las de arriba en los vértices de la cara superior.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["pAy"], cortes: ["pTy"] }, { title: "Aristas verticales", text: "Lo mismo por el extremo del ancho.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["ao", "az"], marcas: ["pxy"], cortes: ["pTxy"] }, { title: "La arista más cercana", text: "Y por el vértice delantero de la base: su extremo es el vértice más cercano de la cara superior.", fact: "Paralela" });
  add({ k: "marca", p: "pTxy" });
  add({ k: "lados", pts: ["pAz", "pTx", "pAx", "pxy", "pAy", "pTy"] }, { title: "El contorno", text: "Se repasa en trazo grueso el contorno de la pieza." });
  add({ k: "lados", pts: ["pTx", "pTxy"] }, { title: "Aristas vistas", text: "Y las aristas vistas interiores: las dos de la cara superior que llegan al vértice más cercano…" });
  add({ k: "lados", pts: ["pTy", "pTxy"] }, { title: "Aristas vistas", text: "…la segunda…" });
  add({ k: "lados", pts: ["pTxy", "pxy"] }, { title: "Aristas vistas", text: "…y la vertical delantera. Las aristas ocultas (las que salen de $O$) no se dibujan." });
  return {
    titulo: "Perspectiva isométrica de una pieza",
    intro: "Para dibujar una pieza en isométrica, **sin reducir**, se llevan sus medidas reales con el compás sobre los ejes $X$, $Y$ y $Z$ desde el origen y se completa el paralelepípedo con **paralelas a los ejes**. Aquí: largo 100, ancho 80 y alto 60.",
    pts,
    dados: ["ao", "ax", "ay", "az", "a1", "a2", "b1", "b2", "c1", "c2"],
    datos: [da.d, db.d, dc.d],
    base: AXES_BASE,
    suave: AXES_BASE,
    radioMin: 40,
    escala: 0.8,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_AXONOMETRICO = {
  "axo-escala-isometrica": escalaIsometrica(),
  "axo-proyecciones-punto": proyeccionesPunto(),
  "axo-trazas-plano": trazasPlano(),
  "axo-ovalo-isometrico": ovaloIsometrico(),
  "axo-trazas-recta": trazasRecta(),
  "axo-rectas-paralelas-ejes": rectasParalelasEjes(),
  "axo-plano-paralelo-eje": planoParaleloEje(),
  "axo-plano-paralelo-coordenado": planoParaleloCoordenado(),
  "axo-interseccion-planos": interseccionPlanos(),
  "axo-recta-plano": rectaPlano(),
  "axo-rayado": rayado(),
  "axo-elipse-puntos": elipsePuntos(),
  "axo-recta-paralela-plano": rectaParalelaPlano(),
  "axo-pieza": pieza(),
} satisfies Record<string, Construccion>;
