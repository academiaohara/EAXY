import type { Construccion, Dato, Nota, Op, P } from "./construcciones-datos";

/**
 * Construcciones del tema 15 (perspectiva caballera): φ = 45° y coeficiente de reducción μ = 0,5 (norma UNE 1031).
 * El plano ZOX es el del cuadro: los ejes X (horizontal) y Z (vertical) están en verdadera magnitud y el eje Y,
 * a 45°, hacia abajo y a la izquierda, reduce las medidas a la mitad.
 * Lápices: las construcciones (paralelas, perpendiculares, arcos) en trazo fino; el resultado en grueso (`lados`,
 * `solucion`, `elipseConjugada`, `curvaPuntos`). Cada paso lleva su texto propio (`notas`).
 */

export const ETIQUETAS_CABALLERA: Record<string, string> = {
  cO: "O", cX: "X", cY: "Y", cZ: "Z", cN: "N", cL: "L", cM: "M", cP1: "P'", cP2: "P''", cP3: "P'''", cP4: "P",
  cE: "E", cF: "F", cG: "G", cB: "B", cC: "C", cA: "A", cXa: "", cY1: "", cEd: "", cFd: "", cGd: "", cm: "M", crP1: "", crP2: "",
  cD: "D", cCt: "C", cAt: "A", cBt: "B", cPm: "", cQm: "", cM2: "", cN2: "", cY1r: "",
  dN: "N", dB: "B", dT: "T", dU: "", dV: "", dW1: "", dW2: "", dUe: "", dV2: "", dW3: "", dW4: "", dU2: "", dU2e: "",
  hA: "A", hB: "B", hC: "C", hD: "D", hE: "E", hF: "F", hXr: "", hXl: "",
  oA: "A", oB: "B", oC: "C", oD: "D", o1: "C₁", o2: "C₂", o3: "C₃", o4: "C₄", oa1: "", oa2: "", ob1: "", ob2: "", oc1: "", oc2: "", od1: "", od2: "",
  vP1: "1", vP2: "2", vP3: "3", vP4: "4", vP5: "5", vf1: "", vf2: "", vf3: "", vf4: "", vc1: "1", vc2: "2", vc3: "3", vc4: "4", vc5: "5", vg1: "", vg2: "", vg3: "", vg4: "", vg5: "",
  abN: "N", abB: "B", abNx: "", abBx: "", abN0: "N₀", abB0: "B₀", ab1: "1", abV1: "", abV2: "(1)₀", abV: "(Y)₀",
  hl1: "A", hl2: "B", hl3: "C", hl4: "D", hm1: "1", hm2: "1", hn1: "2", hn2: "2", hn3: "2", hn4: "2", hp1: "P", hp2: "Q", hp3: "R", hp4: "S", hv1: "", hv2: "", hv3: "", hv4: "",
  zA: "A", zB: "B", zC: "C", zD: "D", zP: "", zQ: "", zR: "", zS: "", zCen: "O'",
  kAx: "", kAy: "", kAz: "", kXY: "", kTx: "", kTy: "", kTxy: "",
  cbYe: "Y", cbH: "H", cbNT: "NT", cbTB: "2·TB", cbPT: "P'T", cbTQ: "2·TQ'", cbDd: "d", cbPp: "P'", cbQp: "Q'", cbD0: "d₀", cbHh: "h", cbDD: "D",
};

const rad = (d: number) => (d * Math.PI) / 180;
const O: P = [300, 200];
const MU = 0.5;
const C45 = Math.cos(rad(45));
/** Proyección caballera de un punto de coordenadas (x, y, z): x y z en verdadera magnitud, y reducida por μ. */
const cab = (x: number, y: number, z: number, o: P = O): P => [o[0] + x - MU * y * C45, o[1] - z + MU * y * C45];
const EJES: Record<string, P> = { cO: O, cX: [560, O[1]], cY: cab(0, 300, 0), cZ: [O[0], 30] };
const EJES_BASE: [string, string][] = [["cO", "cX"], ["cO", "cY"], ["cO", "cZ"]];
const mid = (a: P, b: P, dx = 0, dy = 0): P => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];

function dato(id: string, largo: number, y: number, color?: "azul" | "ambar") {
  const pts: Record<string, P> = { [`${id}1`]: [24, y], [`${id}2`]: [24 + largo, y] };
  const d: Dato = { a: `${id}1`, b: `${id}2`, nombre: id, color };
  return { pts, d };
}

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  const marca = (p: string, sim = false) => ops.push(sim ? { k: "marca", p, sim: true } : { k: "marca", p });
  return { ops, notas, add, marca };
}

const TOMA = "Abertura tomada";

/** Fig. 2: el eje Y forma con X el ángulo φ = 45°, que se traza con la escuadra. */
function ejes(): Construccion {
  const y1 = cab(0, 100, 0);
  const d = dato("d", 50, 70, "ambar");
  const { ops, notas, add, marca } = lista();
  add({ k: "angulo", v: "cO", base: 180, obj: 45, signo: 1, largo: 230 }, { title: "El eje Y a 45°", text: "La escuadra de 45° se apoya en el eje $X$ con su vértice en $O$; por la hipotenusa se traza el eje $Y$, hacia abajo y a la izquierda: $\\varphi = 45°$.", fact: "φ = 45°" });
  marca("cbYe", true);
  add({ k: "medir", de: d.d.a, a: d.d.b }, { title: "Una profundidad ya reducida", text: "El segmento $d$ es una medida de profundidad **ya reducida** (la mitad de la real, $\\mu = 0{,}5$). Se toma con el compás.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cY1" }, { title: "Se lleva sobre el eje Y", text: "Con centro en $O$ se lleva $d$ sobre el eje $Y$: el corte es un punto de profundidad real $2d$. Toda medida paralela a $Y$ se dibuja así, reducida." });
  marca("cY1");
  add({ k: "lados", pts: ["cO", "cbYe"] }, { title: "Se repasa el eje Y", text: "Comprobado el ángulo, el eje $Y$ se repasa con el mismo trazo que $X$ y $Z$." });
  return {
    titulo: "Los ejes de la perspectiva caballera",
    intro: "En la caballera los ejes $X$ y $Z$ son **perpendiculares** y están en verdadera magnitud (el plano $ZOX$ es el del cuadro); el eje $Y$ forma con $X$ el ángulo $\\varphi$, que la norma UNE 1031 fija en **45°**. Se traza el eje $Y$ con la escuadra y se lleva sobre él la medida $d$, ya reducida.",
    pts: { ...d.pts, cO: O, cX: EJES.cX, cZ: EJES.cZ, cY1: y1, cbYe: [O[0] - 230 * C45, O[1] + 230 * C45] },
    rotulos: { cbYe: [-18, 4] },
    soloRotulo: ["cbYe"],
    dados: ["cO", "cX", "cZ", d.d.a, d.d.b],
    datos: [d.d],
    base: [["cO", "cX"], ["cO", "cZ"]],
    radioMin: 40,
    ops,
    notas,
  };
}

/** Pág. 139: coeficiente de reducción μ = 1/2: las medidas sobre Y se reducen a la mitad. */
function reduccion(): Construccion {
  const dy = 200;
  const largo = 100;
  const d = dato("y", largo, dy, "ambar");
  const y1 = cab(0, largo, 0);
  const mx = 24 + largo / 2;
  const alto = (Math.sqrt(3) / 2) * largo;
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: d.d.a, a: d.d.b }, { title: "Abertura igual a y", text: "Se abre el compás con la medida real $y$, la profundidad que hay que reducir.", fact: TOMA });
  add({ k: "arco", c: d.d.a, hacia: d.d.b, ang: [-66, 66] }, { title: "Arco desde un extremo", text: "Con centro en un extremo de $y$ se traza un arco por encima y por debajo del segmento." });
  add({ k: "arco", c: d.d.b, hacia: d.d.a, ang: [-66, 66] }, { title: "Arco desde el otro extremo", text: "Con la misma abertura y centro en el otro extremo, otro arco que corta al primero en dos puntos." });
  marca("crP1"); marca("crP2");
  add({ k: "recta", a: "crP1", b: "crP2", limpia: true }, { title: "Mediatriz", text: "La recta por los dos cortes es la **mediatriz** de $y$: corta al segmento en su punto medio $M$." });
  marca("cm");
  add({ k: "medir", de: d.d.a, a: "cm" }, { title: "Se toma la mitad", text: "Se toma con el compás la mitad, $y/2$: es la profundidad **reducida** con $\\mu = 0{,}5$.", fact: "μ = 0,5" });
  add({ k: "arco", c: "cO", hacia: "cY1" }, { title: "Se lleva sobre el eje Y", text: "Con centro en $O$ se lleva $y/2$ sobre el eje $Y$." });
  marca("cY1");
  add({ k: "lados", pts: ["cO", "cY1"] }, { title: "La profundidad en perspectiva", text: "Se repasa en trazo grueso el segmento sobre el eje $Y$: así se dibuja en caballera la profundidad $y$." });
  return {
    titulo: "Reducir una medida del eje Y",
    intro: "Las medidas sobre el eje $Y$ se **reducen** según el coeficiente $\\mu = \\cot\\sigma$; con $\\sigma \\approx 63{,}4°$, $\\mu = 1/2$. Para reducir la profundidad $y$ a la mitad se halla su **punto medio** con la mediatriz y se lleva esa medida sobre el eje $Y$ desde $O$.",
    pts: { ...d.pts, cm: [mx, dy], crP1: [mx, dy - alto], crP2: [mx, dy + alto], ...EJES, cY1: y1 },
    dados: ["cO", "cX", "cY", "cZ", d.d.a, d.d.b],
    datos: [d.d],
    base: EJES_BASE,
    radioMin: 40,
    ops,
    notas,
  };
}

/** Fig. 6: perspectiva caballera de un punto de coordenadas (x, y, z): completando el paralelepípedo. */
function punto(): Construccion {
  const x = 120;
  const y = 80;
  const z = 90;
  const dx = dato("x", x, 70, "azul");
  const dy = dato("y", y * MU, 95, "ambar");
  const dz = dato("z", z, 120);
  const pts: Record<string, P> = {
    ...EJES, ...dx.pts, ...dy.pts, ...dz.pts,
    cN: cab(x, 0, 0), cL: cab(0, y, 0), cM: cab(0, 0, z),
    cP1: cab(x, y, 0), cP2: cab(x, 0, z), cP3: cab(0, y, z), cP4: cab(x, y, z),
  };
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "x1", a: "x2" }, { title: "Coordenada x", text: "Se toma $x$, que va en **verdadera magnitud**.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cN" }, { title: "x sobre el eje X", text: "Con centro en $O$ se lleva $x$ sobre el eje $X$: punto $N$." });
  marca("cN");
  add({ k: "medir", de: "y1", a: "y2" }, { title: "Coordenada y reducida", text: "Se toma $y$, ya **reducida** a la mitad (80 → 40).", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cL" }, { title: "y sobre el eje Y", text: "Con centro en $O$ se lleva sobre el eje $Y$: punto $L$." });
  marca("cL");
  add({ k: "medir", de: "z1", a: "z2" }, { title: "Coordenada z", text: "Se toma $z$, en **verdadera magnitud**.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cM" }, { title: "z sobre el eje Z", text: "Con centro en $O$ se lleva sobre el eje $Z$: punto $M$." });
  marca("cM");
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["cL"], cortes: ["cP1"] }, { title: "Paralela a X por L", text: "Por $L$, paralela al eje $X$ con escuadra y cartabón.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cN"], cortes: ["cP1"] }, { title: "Paralela a Y por N", text: "Por $N$, paralela al eje $Y$. Las dos se cortan en $P'$, la proyección del punto sobre $XOY$.", fact: "Paralela" });
  marca("cP1");
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["cN"], cortes: ["cP2"] }, { title: "Paralela a Z por N", text: "Por $N$, paralela al eje $Z$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["cM"], cortes: ["cP2"] }, { title: "Paralela a X por M", text: "Por $M$, paralela al eje $X$: corta a la anterior en $P''$, la proyección sobre $ZOX$.", fact: "Paralela" });
  marca("cP2");
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["cL"], cortes: ["cP3"] }, { title: "Paralela a Z por L", text: "Por $L$, paralela al eje $Z$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cM"], cortes: ["cP3"] }, { title: "Paralela a Y por M", text: "Por $M$, paralela al eje $Y$: corta a la anterior en $P'''$, la proyección sobre $ZOY$.", fact: "Paralela" });
  marca("cP3");
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["cP1"], cortes: ["cP4"] }, { title: "Paralela a Z por P′", text: "Por $P'$, paralela al eje $Z$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cP2"], cortes: ["cP4"] }, { title: "El punto P", text: "Por $P''$, paralela al eje $Y$: corta a la anterior en $P$, el vértice que cierra el paralelepípedo. Es la **perspectiva del punto**.", fact: "Paralela" });
  marca("cP4");
  return {
    titulo: "Perspectiva caballera de un punto",
    intro: "Un punto $P(x, y, z)$ se representa tomando $x$ y $z$ en **verdadera magnitud** sobre los ejes $X$ y $Z$ y la coordenada $y$ **reducida** (aquí ya dada: la mitad de 80) sobre $Y$. Por paralelas a los ejes se obtienen las proyecciones $P'$, $P''$ y $P'''$ y, completando el paralelepípedo, la proyección directa $P$.",
    pts,
    dados: ["cO", "cX", "cY", "cZ", "x1", "x2", "y1", "y2", "z1", "z2"],
    datos: [dx.d, dy.d, dz.d],
    base: EJES_BASE,
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Figs. 8 y 9: distancia entre dos puntos de una recta paralela al eje Y: la verdadera magnitud es el doble de la reducida. */
function distanciaY(): Construccion {
  const E = cab(150, 0, 110);
  const F = cab(150, 100, 110);
  const G: P = [E[0] + 2 * (F[0] - E[0]), E[1] + 2 * (F[1] - E[1])];
  const { ops, notas, add, marca } = lista();
  add({ k: "recta", a: "cE", b: "cF" }, { title: "Se prolonga EF", text: "Con la regla se prolonga $EF$ más allá de $F$: es una recta paralela al eje $Y$." });
  add({ k: "medir", de: "cE", a: "cF" }, { title: "Se toma EF", text: "Se toma con el compás la proyección $EF$, que está **reducida** a la mitad.", fact: TOMA });
  add({ k: "arco", c: "cF", hacia: "cG" }, { title: "Se duplica", text: "Con centro en $F$ se lleva otra vez $EF$ sobre la recta: corte $G$. Como $\\mu = 0{,}5$, $EG = EF/\\mu$." });
  marca("cG");
  add({ k: "lados", pts: ["cE", "cG"] }, { title: "La verdadera magnitud H", text: "$H = \\overline{EG}$, el doble de la proyección, es la **verdadera magnitud** de la distancia entre $E$ y $F$. Se repasa en trazo grueso." });
  marca("cbH", true);
  return {
    titulo: "Distancia entre dos puntos de una recta paralela a Y",
    intro: "Un segmento $EF$ paralelo al eje $Y$ se proyecta **reducido** según $\\mu = 1/2$. Su verdadera magnitud $H$ es, por tanto, el **doble** de su proyección: se lleva $EF$ dos veces sobre su propia recta.",
    pts: { ...EJES, cE: E, cF: F, cG: G, cbH: mid(E, G, -14, -12) },
    rotulos: { cbH: [-8, 0], cE: [9, 0], cF: [9, 4], cG: [9, 6] },
    soloRotulo: ["cbH"],
    dados: ["cO", "cX", "cY", "cZ", "cE", "cF"],
    datos: [],
    base: [...EJES_BASE, ["cE", "cF"]],
    ext: 120,
    radioMin: 30,
    ops,
    notas,
  };
}

/** Fig. 13: triángulo situado en el plano XOY: las medidas en X en verdadera magnitud y las de Y reducidas. */
function trianguloXOY(): Construccion {
  const x1 = 110;
  const x2 = 40;
  const y = 90;
  const dx1 = dato("x", x1, 70, "azul");
  const dx2 = dato("w", x2, 95, "azul");
  const dy = dato("y", y * MU, 120, "ambar");
  const o: P = [300, 140];
  const C = cab(x1, 0, 0, o);
  const Xa = cab(x2, 0, 0, o);
  const A = cab(x2, y, 0, o);
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "x1", a: "x2" }, { title: "Lado BC", text: "Se toma $x = 110$: el lado $BC$ está sobre el eje $X$ y va en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cCt" }, { title: "Vértice C", text: "Con centro en $B$ (el origen $O$) se lleva sobre $X$: vértice $C$." });
  marca("cCt");
  add({ k: "medir", de: "w1", a: "w2" }, { title: "Abscisa de A", text: "Se toma $w = 40$, la distancia de $A$ a $B$ medida en la dirección $X$.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cXa" }, { title: "Pie de A sobre X", text: "Con centro en $O$ se lleva sobre el eje $X$: es el pie de $A$." });
  marca("cXa");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cXa"], cortes: ["cAt"] }, { title: "Paralela a Y por el pie", text: "Por el pie se traza la paralela al eje $Y$: sobre ella va la profundidad de $A$.", fact: "Paralela" });
  add({ k: "medir", de: "y1", a: "y2" }, { title: "Profundidad reducida", text: "Se toma $y = 45$, la profundidad real de 90 **reducida** a la mitad.", fact: TOMA });
  add({ k: "arco", c: "cXa", hacia: "cAt" }, { title: "Vértice A", text: "Con centro en el pie se lleva sobre la paralela: vértice $A$." });
  marca("cAt");
  add({ k: "lados", pts: ["cO", "cCt", "cAt"] }, { title: "Se dibuja el triángulo", text: "Se unen $B$, $C$ y $A$ y se repasan los lados en trazo grueso." });
  return {
    titulo: "Triángulo en el plano XOY",
    intro: "Un triángulo situado en el plano $XOY$ se dibuja tomando las medidas paralelas a $X$ en **verdadera magnitud** y las paralelas a $Y$ **reducidas** a la mitad. El vértice $B$ está en el origen, $C$ sobre $X$ y $A$ a $40$ de $B$ en la dirección $X$ y a $90$ en profundidad (45 reducidos).",
    pts: { ...dx1.pts, ...dx2.pts, ...dy.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], cCt: C, cXa: Xa, cAt: A },
    dados: ["cO", "cX", "cY", "cZ", "x1", "x2", "w1", "w2", "y1", "y2"],
    datos: [dx1.d, dx2.d, dy.d],
    base: EJES_BASE,
    radioMin: 30,
    ops,
    notas,
  };
}

/** Fig. 21: circunferencia en el plano XOY: elipse de diámetros conjugados OC = R (en X) y OA = μR (en Y). */
function circunferenciaXOY(): Construccion {
  const R = 70;
  const r = R * MU;
  const o: P = [310, 170];
  const dR = dato("R", R, 70, "azul");
  const dr = dato("r", r, 95, "ambar");
  const D = cab(R, 0, 0, o);
  const Cc = cab(-R, 0, 0, o);
  const A = cab(0, R, 0, o);
  const B = cab(0, -R, 0, o);
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "R1", a: "R2" }, { title: "Radio R", text: "Se toma el radio $R$, que en la dirección $X$ va en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cD" }, { title: "Extremo D", text: "Con centro en $O$ se lleva $R$ sobre $X$ hacia la derecha: $D$." });
  add({ k: "arco", c: "cO", hacia: "cCt" }, { title: "Extremo C", text: "Y hacia la izquierda: $C$. $CD$ es el diámetro paralelo a $X$." });
  marca("cD"); marca("cCt");
  add({ k: "medir", de: "r1", a: "r2" }, { title: "Radio reducido r", text: "Se toma $r = 0{,}5R$: el radio en la dirección $Y$, **reducido**.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "cAt" }, { title: "Extremo A", text: "Con centro en $O$ se lleva $r$ sobre $Y$: $A$." });
  add({ k: "arco", c: "cO", hacia: "cBt" }, { title: "Extremo B", text: "Y al otro lado: $B$. $AB$ y $CD$ son **diámetros conjugados** de la elipse." });
  marca("cAt"); marca("cBt");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cD"], cortes: ["cPm"] }, { title: "Tangente en D", text: "Por $D$, paralela a $Y$: es la tangente a la elipse en $D$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["cCt"], cortes: ["cQm"] }, { title: "Tangente en C", text: "Por $C$, paralela a $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["cAt"], cortes: ["cPm"] }, { title: "Tangente en A", text: "Por $A$, paralela a $X$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["cBt"], cortes: ["cM2"] }, { title: "Tangente en B", text: "Por $B$, paralela a $X$: queda el **romboide** que, en perspectiva, es el cuadrado circunscrito.", fact: "Paralela" });
  add({ k: "elipseConjugada", c: "cO", u: "cD", v: "cAt" }, { title: "Se dibuja la elipse", text: "La elipse pasa por $A$, $B$, $C$ y $D$ tangente a los lados del romboide. Se traza a mano alzada o con plantilla, en trazo grueso.", fact: "Elipse" });
  return {
    titulo: "Circunferencia en el plano XOY",
    intro: "La circunferencia de radio $R$ del plano $XOY$ se proyecta según una **elipse**. Por el centro se trazan los **diámetros conjugados**: $CD$ paralelo a $X$ con $OC = OD = R$ y $AB$ paralelo a $Y$ con $OA = OB = r$, el radio **reducido** ($r = 0{,}5R$). Por paralelas se dibuja el romboide de tangentes y en él se inscribe la elipse.",
    pts: { ...dR.pts, ...dr.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], cD: D, cCt: Cc, cAt: A, cBt: B, cPm: cab(R, R, 0, o), cQm: cab(-R, R, 0, o), cM2: cab(R, -R, 0, o), cN2: cab(-R, -R, 0, o) },
    dados: ["cO", "cX", "cY", "cZ", "R1", "R2", "r1", "r2"],
    datos: [dR.d, dr.d],
    base: EJES_BASE,
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Perspectiva caballera de una pieza: paralelepípedo, con las medidas de Y ya reducidas. */
function pieza(): Construccion {
  const a = 100;
  const b = 80;
  const h = 60;
  const o: P = [300, 230];
  const da = dato("a", a, 70, "azul");
  const db = dato("b", b * MU, 95, "ambar");
  const dc = dato("c", h, 120);
  const pts: Record<string, P> = {
    ...da.pts, ...db.pts, ...dc.pts,
    cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 30],
    kAx: cab(a, 0, 0, o), kAy: cab(0, b, 0, o), kAz: cab(0, 0, h, o), kXY: cab(a, b, 0, o),
    kTx: cab(a, 0, h, o), kTy: cab(0, b, h, o), kTxy: cab(a, b, h, o),
  };
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "a1", a: "a2" }, { title: "Largo a", text: "Se toma el largo $a$, en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "kAx" }, { title: "Largo sobre X", text: "Con centro en $O$ se lleva sobre el eje $X$." });
  marca("kAx");
  add({ k: "medir", de: "b1", a: "b2" }, { title: "Ancho reducido b", text: "Se toma el ancho $b$, ya **reducido** a la mitad (80 → 40).", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "kAy" }, { title: "Ancho sobre Y", text: "Con centro en $O$ se lleva sobre el eje $Y$." });
  marca("kAy");
  add({ k: "medir", de: "c1", a: "c2" }, { title: "Alto c", text: "Se toma el alto $c$, en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "kAz" }, { title: "Alto sobre Z", text: "Con centro en $O$ se lleva sobre el eje $Z$." });
  marca("kAz");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["kAx"], cortes: ["kXY"] }, { title: "Base: paralela a Y", text: "Por el extremo del largo, paralela a $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["kAy"], cortes: ["kXY"] }, { title: "Base: paralela a X", text: "Por el extremo del ancho, paralela a $X$: se cierra el rectángulo de la base (un romboide en perspectiva).", fact: "Paralela" });
  marca("kXY");
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: ["kAz"], cortes: ["kTx"] }, { title: "Cara de atrás", text: "Por el extremo del alto, paralela a $X$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["kAz"], cortes: ["kTy"] }, { title: "Cara izquierda", text: "Por el extremo del alto, paralela a $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["kAx"], cortes: ["kTx"] }, { title: "Arista vertical", text: "Por el extremo del largo, paralela a $Z$ hasta la anterior.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["kAy"], cortes: ["kTy"] }, { title: "Arista vertical", text: "Por el extremo del ancho, paralela a $Z$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["kXY"], cortes: ["kTxy"] }, { title: "Última arista", text: "Por la esquina de la base, paralela a $Z$: llega al vértice de arriba más cercano al observador.", fact: "Paralela" });
  marca("kTxy");
  add({ k: "lados", pts: ["kAz", "kTx", "kAx", "kXY", "kAy", "kTy"] }, { title: "Se remarca el contorno", text: "Se repasa en trazo grueso el contorno de la pieza." });
  add({ k: "lados", pts: ["kTxy", "kTx"] }, { title: "Aristas vistas", text: "También van en grueso las tres aristas que concurren en el vértice más cercano: son visibles." });
  add({ k: "lados", pts: ["kTxy", "kTy"] });
  add({ k: "lados", pts: ["kTxy", "kXY"] });
  return {
    titulo: "Perspectiva caballera de una pieza",
    intro: "Para dibujar una pieza en caballera se llevan sobre los ejes sus medidas: **largo** y **alto** en verdadera magnitud y **ancho reducido** a la mitad (80 → 40). Después se completa el paralelepípedo con **paralelas** a los ejes y se remarcan las aristas vistas.",
    pts,
    dados: ["cO", "cX", "cY", "cZ", "a1", "a2", "b1", "b2", "c1", "c2"],
    datos: [da.d, db.d, dc.d],
    base: EJES_BASE,
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Triángulo rectángulo auxiliar de catetos NT (verdadero) y 2·TB (TB duplicado), común a las dos distancias. */
function trianguloDistancia(add: (op: Op, nota?: Nota) => void, marca: (p: string, sim?: boolean) => void, n: string, b: string, nN: string, nB: string, rot: [string, string]) {
  add({ k: "paralelas", recta: ["cO", "cX"], marcas: [n], cortes: ["dT"] }, { title: `Paralela a X por ${nN}`, text: `Por $${nN}$ se traza la paralela al eje $X$ con escuadra y cartabón.`, fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: [b], cortes: ["dT"] }, { title: `Paralela a Y por ${nB}`, text: `Por $${nB}$, la paralela al eje $Y$: corta a la anterior en $T$. El triángulo $${nN}T${nB}$ es rectángulo en el espacio.`, fact: "Paralela" });
  marca("dT");
  add({ k: "medir", de: n, a: "dT" }, { title: `Se toma ${nN}T`, text: `$${nN}T$ es paralelo a $X$: está en **verdadera magnitud**. Se toma con el compás.`, fact: TOMA });
  add({ k: "arco", c: "dU", hacia: "dV" }, { title: "Primer cateto", text: `Aparte, sobre la recta auxiliar y desde su origen, se lleva $${nN}T$.` });
  marca("dV");
  add({ k: "perp", recta: ["dU", "dUe"], punto: "dU", traza: ["dU", "dW2"] }, { title: "Ángulo recto", text: "Por el origen de la recta auxiliar se levanta la perpendicular: allí irá el otro cateto.", fact: "90°" });
  add({ k: "medir", de: "dT", a: b }, { title: `Se toma T${nB}`, text: `$T${nB}$ es paralelo a $Y$: está **reducido** a la mitad.`, fact: TOMA });
  add({ k: "arco", c: "dU", hacia: "dW1" }, { title: `Se lleva T${nB}`, text: `Se lleva $T${nB}$ sobre la perpendicular.` });
  marca("dW1");
  add({ k: "arco", c: "dW1", hacia: "dW2" }, { title: `Se duplica T${nB}`, text: `Con la misma abertura se lleva otra vez: el cateto mide $2 \\cdot T${nB}$, su verdadera magnitud ($\\mu = 0{,}5$).` });
  marca("dW2");
  marca(rot[0], true);
  marca(rot[1], true);
}

/** Distancia en el plano XOY (Fig. 9): triángulo rectángulo de catetos Δx (verdadero) y Δy (el doble del reducido). */
function distanciaXOY(): Construccion {
  const o: P = [300, 110];
  const Nn = cab(40, 30, 0, o);
  const Bb = cab(150, 100, 0, o);
  const Tt: P = cab(150, 30, 0, o); // N + Δx·X
  const lx = Tt[0] - Nn[0];
  const ly = Math.hypot(Bb[0] - Tt[0], Bb[1] - Tt[1]);
  const U: P = [70, 335];
  const V: P = [U[0] + lx, U[1]];
  const W1: P = [U[0], U[1] - ly];
  const W2: P = [U[0], U[1] - 2 * ly];
  const { ops, notas, add, marca } = lista();
  trianguloDistancia(add, marca, "dN", "dB", "N", "B", ["cbNT", "cbTB"]);
  add({ k: "lados", pts: ["dV", "dW2"] }, { title: "La distancia real d", text: "La hipotenusa del triángulo es la **distancia real** $d$ entre $N$ y $B$. Se repasa en trazo grueso." });
  marca("cbDd", true);
  return {
    titulo: "Distancia entre dos puntos del plano XOY",
    intro: "La verdadera distancia entre $N$ y $B$, situados en el plano $XOY$, es la hipotenusa de un triángulo rectángulo. Por $N$ se traza la paralela a $X$ y por $B$ la paralela a $Y$, que se cortan en $T$: $\\overline{NT}$ es el cateto en **verdadera magnitud** y $\\overline{TB}$ el otro cateto **reducido**, que hay que **duplicar**. El triángulo se construye aparte, sobre la recta auxiliar de abajo.",
    pts: { cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], dN: Nn, dB: Bb, dT: Tt, dU: U, dUe: [U[0] + 220, U[1]], dV: V, dW1: W1, dW2: W2, cbNT: mid(U, V, -8, 18), cbTB: mid(U, W2, -42, 4), cbDd: mid(V, W2, 8, -6) },
    rotulos: { cbNT: [0, 0], cbTB: [0, 0], cbDd: [0, 0] },
    soloRotulo: ["cbNT", "cbTB", "cbDd"],
    dados: ["cO", "cX", "cY", "cZ", "dN", "dB", "dU"],
    datos: [],
    base: [...EJES_BASE, ["dU", "dUe"]],
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 12: distancia entre dos puntos P y Q cualesquiera: hipotenusa de d₀ (verdadera longitud de P′Q′) y la diferencia de cotas h. */
function distanciaOblicua(): Construccion {
  const o: P = [300, 110];
  const Pp = cab(40, 30, 0, o);
  const Qp = cab(150, 100, 0, o);
  const Tt = cab(150, 30, 0, o);
  const lx = Tt[0] - Pp[0];
  const ly = Math.hypot(Qp[0] - Tt[0], Qp[1] - Tt[1]);
  const d0 = Math.hypot(lx, 2 * ly);
  const h = 50;
  const dh = dato("h", h, 60, "azul");
  const U: P = [60, 335];
  const V: P = [U[0] + lx, U[1]];
  const W1: P = [U[0], U[1] - ly];
  const W2: P = [U[0], U[1] - 2 * ly];
  const U2: P = [330, 345];
  const V2: P = [U2[0] + d0, U2[1]];
  const W3: P = [U2[0], U2[1] - h];
  const { ops, notas, add, marca } = lista();
  trianguloDistancia(add, marca, "cbPp", "cbQp", "P'", "Q'", ["cbPT", "cbTQ"]);
  add({ k: "recta", a: "dV", b: "dW2" }, { title: "Hipotenusa d₀", text: "La hipotenusa es $d_0$, la verdadera distancia entre las proyecciones $P'$ y $Q'$. Aún no es el resultado: queda la diferencia de cotas." });
  marca("cbD0", true);
  add({ k: "medir", de: "dV", a: "dW2" }, { title: "Se toma d₀", text: "Se toma con el compás la hipotenusa $d_0$.", fact: TOMA });
  add({ k: "arco", c: "dU2", hacia: "dV2" }, { title: "d₀ sobre la segunda recta", text: "Sobre la segunda recta auxiliar, desde su origen, se lleva $d_0$." });
  marca("dV2");
  add({ k: "perp", recta: ["dU2", "dU2e"], punto: "dU2", traza: ["dU2", "dW3"] }, { title: "Ángulo recto", text: "Por el origen se levanta la perpendicular.", fact: "90°" });
  add({ k: "medir", de: "h1", a: "h2" }, { title: "Diferencia de cotas h", text: "Se toma $h$, la diferencia de alturas de $P$ y $Q$: es paralela a $Z$ y va en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "dU2", hacia: "dW3" }, { title: "Se lleva h", text: "Se lleva $h$ sobre la perpendicular." });
  marca("dW3");
  marca("cbHh", true);
  add({ k: "lados", pts: ["dV2", "dW3"] }, { title: "La verdadera magnitud D", text: "La hipotenusa del triángulo de catetos $d_0$ y $h$ es la **verdadera magnitud** $D$ del segmento $PQ$. Se repasa en trazo grueso." });
  marca("cbDD", true);
  return {
    titulo: "Distancia entre dos puntos cualesquiera",
    intro: "Para dos puntos $P$ y $Q$ cuyo segmento es **oblicuo** a los planos del sistema: la distancia entre sus proyecciones $P'$ y $Q'$ sobre $XOY$ se halla como en el caso anterior ($d_0$, hipotenusa) y la **verdadera magnitud** $D$ es la hipotenusa del triángulo rectángulo de catetos $d_0$ y la diferencia de cotas $h$.",
    pts: {
      ...dh.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], cbPp: Pp, cbQp: Qp, dT: Tt, dU: U, dUe: [U[0] + 200, U[1]], dV: V, dW1: W1, dW2: W2, dU2: U2, dU2e: [U2[0] + 230, U2[1]], dV2: V2, dW3: W3,
      cbPT: mid(U, V, -8, 18), cbTQ: mid(U, W2, -46, 4), cbD0: mid(V, W2, 8, -6), cbHh: mid(U2, W3, -16, 4), cbDD: mid(V2, W3, 6, -8),
    },
    rotulos: { cbPT: [0, 0], cbTQ: [0, 0], cbD0: [0, 0], cbHh: [0, 0], cbDD: [0, 0] },
    soloRotulo: ["cbPT", "cbTQ", "cbD0", "cbHh", "cbDD"],
    dados: ["cO", "cX", "cY", "cZ", "cbPp", "cbQp", "dU", "dU2", "h1", "h2"],
    datos: [dh.d],
    base: [...EJES_BASE, ["dU", "dUe"], ["dU2", "dU2e"]],
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Figs. 16-17: hexágono regular en el plano XOY: x en verdadera magnitud (±R y ±R/2) e y reducida (±h·μ). */
function hexagonoXOY(): Construccion {
  const R = 80;
  const hh = (R * Math.sqrt(3)) / 2;
  const o: P = [300, 150];
  const dR = dato("R", R, 70, "azul");
  const dM = dato("m", R / 2, 95, "azul");
  const dH = dato("t", hh * MU, 120, "ambar");
  const pts: Record<string, P> = {
    ...dR.pts, ...dM.pts, ...dH.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20],
    hA: cab(-R, 0, 0, o), hD: cab(R, 0, 0, o), hXr: cab(R / 2, 0, 0, o), hXl: cab(-R / 2, 0, 0, o),
    hB: cab(-R / 2, hh, 0, o), hC: cab(R / 2, hh, 0, o), hE: cab(R / 2, -hh, 0, o), hF: cab(-R / 2, -hh, 0, o),
  };
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "R1", a: "R2" }, { title: "Radio R", text: "Se toma $R = 80$, igual al lado del hexágono. En $X$ va en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "hD" }, { title: "Vértice D", text: "Con centro en $O$ se lleva $R$ sobre $X$, a la derecha: $D$." });
  add({ k: "arco", c: "cO", hacia: "hA" }, { title: "Vértice A", text: "Y a la izquierda: $A$." });
  marca("hD"); marca("hA");
  add({ k: "medir", de: "m1", a: "m2" }, { title: "Media R", text: "Se toma $m = R/2$: la abscisa de los otros cuatro vértices.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "hXr" }, { title: "Pie a la derecha", text: "Se lleva sobre $X$ a la derecha de $O$." });
  add({ k: "arco", c: "cO", hacia: "hXl" }, { title: "Pie a la izquierda", text: "Y a la izquierda." });
  marca("hXr"); marca("hXl");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["hXr"], cortes: ["hC"] }, { title: "Paralela a Y", text: "Por el pie de la derecha, paralela al eje $Y$ hacia delante.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["hXr"], cortes: ["hE"] }, { title: "…y hacia atrás", text: "La misma paralela se prolonga hacia atrás.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["hXl"], cortes: ["hB"] }, { title: "Paralela a Y", text: "Por el pie de la izquierda, paralela a $Y$ hacia delante.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["hXl"], cortes: ["hF"] }, { title: "…y hacia atrás", text: "Y hacia atrás.", fact: "Paralela" });
  add({ k: "medir", de: "t1", a: "t2" }, { title: "Ordenada reducida", text: "Se toma $t = 0{,}5 \\cdot R\\sqrt{3}/2$: la ordenada de los vértices, **reducida**.", fact: TOMA });
  add({ k: "arco", c: "hXr", hacia: "hC" }, { title: "Vértice C", text: "Con centro en el pie de la derecha, hacia delante: $C$." });
  add({ k: "arco", c: "hXr", hacia: "hE" }, { title: "Vértice E", text: "Y hacia atrás: $E$." });
  marca("hC"); marca("hE");
  add({ k: "arco", c: "hXl", hacia: "hB" }, { title: "Vértice B", text: "Con centro en el pie de la izquierda, hacia delante: $B$." });
  add({ k: "arco", c: "hXl", hacia: "hF" }, { title: "Vértice F", text: "Y hacia atrás: $F$." });
  marca("hB"); marca("hF");
  add({ k: "lados", pts: ["hA", "hB", "hC", "hD", "hE", "hF"] }, { title: "Se dibuja el hexágono", text: "Se unen los seis vértices en orden y se repasan en trazo grueso. Los lados $BC$ y $EF$, paralelos a $X$, conservan su longitud $R$." });
  return {
    titulo: "Hexágono regular en el plano XOY",
    intro: "Un hexágono regular de lado $R = 80$ tiene sus vértices $A$ y $D$ en el eje $X$ a distancia $R$ del centro, y los otros cuatro a $\\pm R/2$ del centro en $X$ y a $\\pm h = \\pm R\\sqrt{3}/2$ en $Y$. En caballera las medidas en $X$ se toman en verdadera magnitud y las de $Y$ **reducidas** a la mitad.",
    pts,
    dados: ["cO", "cX", "cY", "cZ", "R1", "R2", "m1", "m2", "t1", "t2"],
    datos: [dR.d, dM.d, dH.d],
    base: EJES_BASE,
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 22: óvalo en el plano XOY cuando no hay reducción (μ = 1): arcos con centros en la intersección de las normales. */
function ovaloXOY(): Construccion {
  const R = 60;
  const o: P = [330, 170];
  const vY: P = [-Math.cos(rad(45)), Math.sin(rad(45))];
  const cab1 = (x: number, y: number): P => [o[0] + x + y * vY[0], o[1] + y * vY[1]];
  const A = cab1(0, R);
  const B = cab1(0, -R);
  const C = cab1(-R, 0);
  const D = cab1(R, 0);
  const inter = (p1: P, d1: P, p2: P, d2: P): P => {
    const det = d1[0] * -d2[1] - d1[1] * -d2[0];
    const t = ((p2[0] - p1[0]) * -d2[1] - (p2[1] - p1[1]) * -d2[0]) / det;
    return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
  };
  const vert: P = [0, 1];
  const perY: P = [Math.cos(rad(45)), Math.sin(rad(45))];
  const c1 = inter(D, perY, B, vert);
  const c2 = inter(B, vert, C, perY);
  const c3 = inter(C, perY, A, vert);
  const c4 = inter(A, vert, D, perY);
  const clip = (p: P, d: P): [P, P] => {
    const ts: number[] = [];
    for (const [pp, dd, a, b] of [[p[0], d[0], 30, 590], [p[1], d[1], 25, 355]] as const) if (Math.abs(dd) > 1e-9) ts.push((a - pp) / dd, (b - pp) / dd);
    const pos = Math.min(...ts.filter((t) => t > 0));
    const neg = Math.max(...ts.filter((t) => t < 0));
    return [[p[0] + d[0] * neg, p[1] + d[1] * neg], [p[0] + d[0] * pos, p[1] + d[1] * pos]];
  };
  const [a1, a2] = clip(A, vert);
  const [b1, b2] = clip(B, vert);
  const [c11, c12] = clip(C, perY);
  const [d1, d2] = clip(D, perY);
  const dR1 = dato("p", Math.hypot(c1[0] - D[0], c1[1] - D[1]), 70, "azul");
  const dR2 = dato("q", Math.hypot(c2[0] - B[0], c2[1] - B[1]), 95, "ambar");
  const { ops, notas, add, marca } = lista();
  add({ k: "perp", recta: ["cO", "cY"], punto: "oD", traza: ["od1", "od2"] }, { title: "Normal en D", text: "$D$ está en un lado paralelo a $Y$: su normal es la **perpendicular a $Y$** por $D$.", fact: "90°" });
  add({ k: "perp", recta: ["cO", "cX"], punto: "oB", traza: ["ob1", "ob2"] }, { title: "Normal en B", text: "$B$ está en un lado paralelo a $X$: su normal es la **vertical** por $B$. Corta a la anterior en $C_1$, centro del arco $DB$.", fact: "90°" });
  marca("o1");
  add({ k: "perp", recta: ["cO", "cY"], punto: "oC", traza: ["oc1", "oc2"] }, { title: "Normal en C", text: "Por $C$, perpendicular a $Y$: corta a la vertical por $B$ en $C_2$.", fact: "90°" });
  marca("o2");
  add({ k: "perp", recta: ["cO", "cX"], punto: "oA", traza: ["oa1", "oa2"] }, { title: "Normal en A", text: "Por $A$, la vertical: corta a las normales en $C$ y en $D$ en $C_3$ y $C_4$.", fact: "90°" });
  marca("o3"); marca("o4");
  add({ k: "medir", de: "o1", a: "oD" }, { title: "Radio C₁D", text: "Se abre el compás de $C_1$ a $D$.", fact: TOMA });
  add({ k: "solucion", c: "o1", hacia: "oD", hasta: "oB" }, { title: "Arco DB", text: "Con centro en $C_1$, el arco de $D$ a $B$, en trazo grueso." });
  add({ k: "medir", de: "o2", a: "oB" }, { title: "Radio C₂B", text: "Se abre el compás de $C_2$ a $B$.", fact: TOMA });
  add({ k: "solucion", c: "o2", hacia: "oB", hasta: "oC" }, { title: "Arco BC", text: "Con centro en $C_2$, el arco de $B$ a $C$: enlaza tangente con el anterior porque el centro está en la misma normal." });
  add({ k: "medir", de: "o3", a: "oC" }, { title: "Radio C₃C", text: "Se abre el compás de $C_3$ a $C$ (igual que $C_1D$).", fact: TOMA });
  add({ k: "solucion", c: "o3", hacia: "oC", hasta: "oA" }, { title: "Arco CA", text: "Con centro en $C_3$, el arco de $C$ a $A$." });
  add({ k: "medir", de: "o4", a: "oA" }, { title: "Radio C₄A", text: "Se abre el compás de $C_4$ a $A$ (igual que $C_2B$).", fact: TOMA });
  add({ k: "solucion", c: "o4", hacia: "oA", hasta: "oD" }, { title: "Arco AD", text: "Con centro en $C_4$, el arco de $A$ a $D$ cierra el óvalo." });
  return {
    titulo: "Óvalo en el plano XOY sin reducción",
    intro: "Cuando no hay reducción en el eje $Y$ ($\\mu = 1$), la elipse se puede sustituir por un **óvalo**. Dado el romboide de tangentes, por los puntos de tangencia $A$, $B$, $C$ y $D$ se trazan las **normales** a los lados: las normales a los lados paralelos a $X$ son verticales y las de los paralelos a $Y$, perpendiculares a $Y$. Se cortan en los centros de curvatura $C_1$, $C_2$, $C_3$ y $C_4$ de los cuatro arcos.",
    pts: {
      ...dR1.pts, ...dR2.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20],
      oA: A, oB: B, oC: C, oD: D, o1: c1, o2: c2, o3: c3, o4: c4, oa1: a1, oa2: a2, ob1: b1, ob2: b2, oc1: c11, oc2: c12, od1: d1, od2: d2,
      _v1: cab1(R, R), _v2: cab1(-R, R), _v3: cab1(-R, -R), _v4: cab1(R, -R),
    },
    rotulos: { o1: [8, 16] },
    dados: ["cO", "cX", "cY", "cZ", "oA", "oB", "oC", "oD", "p1", "p2", "q1", "q2"],
    datos: [dR1.d, dR2.d],
    base: [...EJES_BASE, ["_v1", "_v2"], ["_v2", "_v3"], ["_v3", "_v4"], ["_v4", "_v1"]],
    radioMin: 20,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 23: circunferencia en el plano ZOY: diámetro AB paralelo a Z (sin reducir) y CD paralelo a Y (reducido). */
function circunferenciaZOY(): Construccion {
  const R = 70;
  const r = R * MU;
  const o: P = [330, 190];
  const dR = dato("R", R, 70, "azul");
  const dr = dato("r", r, 95, "ambar");
  const A = cab(0, 0, R, o);
  const B = cab(0, 0, -R, o);
  const Cc = cab(0, R, 0, o);
  const D = cab(0, -R, 0, o);
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "R1", a: "R2" }, { title: "Radio R", text: "Se toma $R$: en la dirección $Z$ va en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "zA" }, { title: "Extremo A", text: "Con centro en $O$ se lleva $R$ sobre $Z$, hacia arriba: $A$." });
  add({ k: "arco", c: "cO", hacia: "zB" }, { title: "Extremo B", text: "Y hacia abajo: $B$." });
  marca("zA"); marca("zB");
  add({ k: "medir", de: "r1", a: "r2" }, { title: "Radio reducido r", text: "Se toma $r = 0{,}5R$, el radio en la dirección $Y$, **reducido**.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "zC" }, { title: "Extremo C", text: "Con centro en $O$ se lleva $r$ sobre $Y$, hacia delante: $C$." });
  add({ k: "arco", c: "cO", hacia: "zD" }, { title: "Extremo D", text: "Y hacia atrás: $D$. $AB$ y $CD$ son diámetros conjugados." });
  marca("zC"); marca("zD");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["zA"], cortes: ["zP"] }, { title: "Tangente en A", text: "Por $A$, paralela a $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["zB"], cortes: ["zQ"] }, { title: "Tangente en B", text: "Por $B$, paralela a $Y$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["zC"], cortes: ["zP"] }, { title: "Tangente en C", text: "Por $C$, paralela a $Z$.", fact: "Paralela" });
  add({ k: "paralelas", recta: ["cO", "cZ"], marcas: ["zD"], cortes: ["zR"] }, { title: "Tangente en D", text: "Por $D$, paralela a $Z$: queda el romboide de tangentes.", fact: "Paralela" });
  add({ k: "elipseConjugada", c: "cO", u: "zA", v: "zC" }, { title: "Se dibuja la elipse", text: "La elipse pasa por $A$, $B$, $C$ y $D$ tangente al romboide. Se traza a mano alzada o con plantilla, en trazo grueso.", fact: "Elipse" });
  return {
    titulo: "Circunferencia en el plano ZOY",
    intro: "En el plano $ZOY$, por el centro se trazan los diámetros conjugados: $AB$ paralelo a $Z$ **sin reducir** ($OA = OB = R$) y $CD$ paralelo a $Y$ **reducido** ($OC = OD = r = 0{,}5R$). El romboide de tangentes se dibuja por paralelas y la elipse queda inscrita en él.",
    pts: { ...dR.pts, ...dr.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], zA: A, zB: B, zC: Cc, zD: D, zP: cab(0, R, R, o), zQ: cab(0, R, -R, o), zR: cab(0, -R, R, o), zS: cab(0, -R, -R, o) },
    dados: ["cO", "cX", "cY", "cZ", "R1", "R2", "r1", "r2"],
    datos: [dR.d, dr.d],
    base: EJES_BASE,
    radioMin: 30,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 19: circunferencia en el plano ZOX (el del cuadro): se proyecta en verdadera forma. */
function circunferenciaZOX(): Construccion {
  const R = 60;
  const o: P = [300, 190];
  const dR = dato("R", R, 70, "azul");
  const C: P = [330, 190];
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "R1", a: "R2" }, { title: "Radio real R", text: "Se toma el radio $R$ sin reducir: en el plano $ZOX$ no hay reducción.", fact: TOMA });
  add({ k: "solucion", c: "cCen", hacia: "cP" }, { title: "Circunferencia en verdadera forma", text: "Con centro en el centro dado se traza la circunferencia de radio $R$, en trazo grueso. Es la única figura curva de la caballera que se dibuja directamente con el compás." });
  return {
    titulo: "Circunferencia en el plano ZOX",
    intro: "El plano $ZOX$ es el del cuadro: una circunferencia contenida en él se proyecta **en verdadera forma**, sin deformarse. Basta trazarla con el compás, con su radio real $R$.",
    pts: { ...dR.pts, cO: o, cX: [560, o[1]], cZ: [o[0], 20], cCen: C, cP: [C[0] + R, C[1]] },
    dados: ["cO", "cX", "cZ", "cCen", "R1", "R2"],
    datos: [dR.d],
    base: [["cO", "cX"], ["cO", "cZ"]],
    radioMin: 30,
    ops,
    notas,
  };
}

/** Fig. 18: pentágono regular en el plano XOY a partir de sus coordenadas (x en verdadera magnitud, y reducida). */
function cincoLadosXOY(): Construccion {
  const R = 110;
  const o: P = [330, 170];
  const ang = [90, 162, 234, 306, 18];
  const xs = ang.map((a) => R * Math.cos(rad(a)));
  const ys = ang.map((a) => R * Math.sin(rad(a)));
  const ax = [Math.abs(xs[2]), Math.abs(xs[1])];
  const dx1 = dato("p", ax[0], 70, "azul");
  const dx2 = dato("q", ax[1], 95, "azul");
  const dy0 = dato("u", Math.abs(ys[0]) * MU, 120, "ambar");
  const dy1 = dato("v", Math.abs(ys[1]) * MU, 145, "ambar");
  const dy2 = dato("w", Math.abs(ys[2]) * MU, 170, "ambar");
  const pts: Record<string, P> = {
    ...dx1.pts, ...dx2.pts, ...dy0.pts, ...dy1.pts, ...dy2.pts, cO: o, cX: [580, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20],
    vf1: cab(-ax[1], 0, 0, o), vf2: cab(-ax[0], 0, 0, o), vf3: cab(ax[0], 0, 0, o), vf4: cab(ax[1], 0, 0, o),
  };
  ang.forEach((_, i) => { pts[`vP${i + 1}`] = cab(xs[i], ys[i], 0, o); });
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "p1", a: "p2" }, { title: "Abscisa p", text: "Se toma $p$, la abscisa de los vértices 3 y 4, en verdadera magnitud.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "vf2" }, { title: "Pie del vértice 3", text: "Con centro en $O$ se lleva $p$ sobre $X$, a la izquierda." });
  add({ k: "arco", c: "cO", hacia: "vf3" }, { title: "Pie del vértice 4", text: "Y a la derecha." });
  marca("vf2"); marca("vf3");
  add({ k: "medir", de: "q1", a: "q2" }, { title: "Abscisa q", text: "Se toma $q$, la abscisa de los vértices 2 y 5.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "vf1" }, { title: "Pie del vértice 2", text: "Se lleva $q$ sobre $X$, a la izquierda." });
  add({ k: "arco", c: "cO", hacia: "vf4" }, { title: "Pie del vértice 5", text: "Y a la derecha." });
  marca("vf1"); marca("vf4");
  add({ k: "medir", de: "u1", a: "u2" }, { title: "Ordenada del vértice 1", text: "El vértice 1 está sobre el eje $Y$: se toma su ordenada $u = R/2$, ya **reducida**.", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "vP1" }, { title: "Vértice 1", text: "Con centro en $O$ se lleva $u$ sobre el eje $Y$, hacia delante." });
  marca("vP1");
  const pie: Record<number, string> = { 2: "vf1", 3: "vf2", 4: "vf3", 5: "vf4" };
  const dat: Record<number, string> = { 2: "v", 3: "w", 4: "w", 5: "v" };
  for (const i of [2, 3, 4, 5]) {
    const delante = i === 2 || i === 5;
    add({ k: "paralelas", recta: ["cO", "cY"], marcas: [pie[i]], cortes: [`vP${i}`] }, { title: `Paralela a Y por el pie de ${i}`, text: `Por el pie del vértice ${i}, paralela al eje $Y$ hacia ${delante ? "delante" : "atrás"}.`, fact: "Paralela" });
    add({ k: "medir", de: `${dat[i]}1`, a: `${dat[i]}2` }, { title: `Ordenada ${dat[i]}`, text: `Se toma $${dat[i]}$, la ordenada del vértice ${i} **reducida**.`, fact: TOMA });
    add({ k: "arco", c: pie[i], hacia: `vP${i}` }, { title: `Vértice ${i}`, text: `Con centro en el pie se lleva sobre la paralela: vértice ${i}.` });
    marca(`vP${i}`);
  }
  add({ k: "lados", pts: ["vP1", "vP2", "vP3", "vP4", "vP5"] }, { title: "Se dibuja el pentágono", text: "Se unen los vértices 1 a 5 en orden y se repasan en trazo grueso. Solo el lado 3-4, paralelo a $X$, conserva su longitud real." });
  return {
    titulo: "Pentágono regular en el plano XOY",
    intro: "Un pentágono regular de radio $R = 110$, con un vértice sobre el eje $Y$, se dibuja a partir de las coordenadas de sus vértices en verdadera magnitud: las $x$ se toman **sin reducir** sobre $X$ y las $y$ se **reducen** a la mitad. Por cada pie sobre $X$ se traza la paralela al eje $Y$ y se lleva sobre ella la ordenada reducida.",
    pts,
    rotulos: { vP1: [-16, 14], vP3: [-6, -10], vP4: [4, -10] },
    dados: ["cO", "cX", "cY", "cZ", "p1", "p2", "q1", "q2", "u1", "u2", "v1", "v2", "w1", "w2"],
    datos: [dx1.d, dx2.d, dy0.d, dy1.d, dy2.d],
    base: EJES_BASE,
    radioMin: 10,
    ops,
    notas,
  };
}

/** Fig. 20: curva situada en el plano XOY, punto a punto: abscisas equidistantes en verdadera magnitud y ordenadas reducidas. */
function curvaXOY(): Construccion {
  const o: P = [140, 150];
  const paso = 90;
  const ordenadas = [15, 35, 15, 35, 15];
  const dx = dato("x", paso, 70, "azul");
  const da = dato("a", 15, 95, "ambar");
  const db = dato("b", 35, 120, "ambar");
  const pts: Record<string, P> = { ...dx.pts, ...da.pts, ...db.pts, cO: o, cX: [580, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20] };
  [1, 2, 3, 4, 5].forEach((k) => { pts[`vc${k}`] = cab(paso * k, ordenadas[k - 1] / MU, 0, o); pts[`vg${k}`] = cab(paso * k, 0, 0, o); });
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "x1", a: "x2" }, { title: "Paso de las abscisas", text: "Se toma el paso $x = 90$ entre abscisas, en verdadera magnitud.", fact: TOMA });
  for (let k = 1; k <= 5; k += 1) {
    add({ k: "arco", c: k === 1 ? "cO" : `vg${k - 1}`, hacia: `vg${k}` }, k === 1 ? { title: "Abscisas iguales", text: "Desde $O$ se lleva el paso sobre el eje $X$." } : { title: `Abscisa ${k}`, text: `Desde la división anterior, otro paso: división ${k}.` });
    marca(`vg${k}`);
  }
  for (let k = 1; k <= 5; k += 1) {
    const d = ordenadas[k - 1] === 15 ? "a" : "b";
    add({ k: "paralelas", recta: ["cO", "cY"], marcas: [`vg${k}`], cortes: [`vc${k}`] }, { title: `Paralela a Y por la división ${k}`, text: `Por la división ${k}, paralela al eje $Y$.`, fact: "Paralela" });
    add({ k: "medir", de: `${d}1`, a: `${d}2` }, { title: `Ordenada ${d}`, text: `Se toma la ordenada $${d}$ = ${ordenadas[k - 1]}, ya **reducida**.`, fact: TOMA });
    add({ k: "arco", c: `vg${k}`, hacia: `vc${k}` }, { title: `Punto ${k}`, text: `Se lleva sobre la paralela: punto ${k} de la curva.` });
    marca(`vc${k}`);
  }
  add({ k: "curvaPuntos", pts: ["vc1", "vc2", "vc3", "vc4", "vc5"] }, { title: "Se traza la curva", text: "Se unen los puntos con una curva suave, a mano alzada o con plantilla, en trazo grueso." });
  return {
    titulo: "Curva situada en el plano XOY",
    intro: "Para representar en el plano $XOY$ una curva dada en verdadera forma se pasa **punto a punto**: las abscisas (paralelas a $X$) se conservan y las ordenadas (paralelas a $Y$) se **reducen** según el coeficiente. Aquí, abscisas cada 90 y ordenadas reducidas 15 y 35. Los puntos se unen con una curva suave.",
    pts,
    dados: ["cO", "cX", "cY", "cZ", "x1", "x2", "a1", "a2", "b1", "b2"],
    datos: [dx.d, da.d, db.d],
    base: EJES_BASE,
    radioMin: 10,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 9 con σ: abatimiento del plano XOY sobre ZOX; las rectas de abatimiento son paralelas a la que une 1 con (1)₀. */
function abatimientoXOY(): Construccion {
  const o: P = [250, 100];
  const u = 30; // O-1 reducido (y = 60 en verdadera magnitud)
  const Nn = cab(60, 80, 0, o);
  const Bb = cab(190, 140, 0, o);
  const N0: P = [o[0] + 60, o[1] + 80];
  const B0: P = [o[0] + 190, o[1] + 140];
  const Nx: P = [Nn[0] + (Nn[1] - o[1]), o[1]]; // pie sobre X por la paralela a Y (45°)
  const Bx: P = [Bb[0] + (Bb[1] - o[1]), o[1]];
  const du = dato("u", u, 60, "ambar");
  const c1 = cab(0, 2 * u, 0, o);
  const v1: P = [o[0], o[1] + u];
  const v2: P = [o[0], o[1] + 2 * u];
  const { ops, notas, add, marca } = lista();
  add({ k: "medir", de: "u1", a: "u2" }, { title: "Una medida reducida", text: "Se toma $u$: una medida cualquiera sobre $Y$, en perspectiva (reducida).", fact: TOMA });
  add({ k: "arco", c: "cO", hacia: "ab1" }, { title: "Punto 1 sobre Y", text: "Con centro en $O$ se lleva $u$ sobre el eje $Y$: punto $1$." });
  marca("ab1");
  add({ k: "arco", c: "cO", hacia: "abV1" }, { title: "Sobre el eje abatido", text: "Al abatir $XOY$ alrededor de $X$, el eje $Y$ cae sobre la vertical por $O$, $(Y)_0$. Allí las medidas van en verdadera magnitud: $u$ una vez…" });
  marca("abV1");
  add({ k: "arco", c: "abV1", hacia: "abV2" }, { title: "Se duplica: (1)₀", text: "…y otra vez, porque $\\mu = 0{,}5$: el punto $1$ abatido es $(1)_0$, a $2u$ de $O$." });
  marca("abV2");
  add({ k: "recta", a: "abV2", b: "ab1" }, { title: "Dirección de abatimiento", text: "La recta $1$-$(1)_0$ da la **dirección de abatimiento**: todos los puntos del plano se abaten según paralelas a ella." });
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["abN"], cortes: ["abNx"] }, { title: "Pie de N sobre X", text: "Por $N$, paralela a $Y$ hasta el eje $X$ (la charnela).", fact: "Paralela" });
  marca("abNx");
  add({ k: "perp", recta: ["cO", "cX"], punto: "abNx", traza: ["abNx", "abN0"] }, { title: "Perpendicular a la charnela", text: "Por ese pie, perpendicular al eje $X$: es la dirección de $Y$ abatida, sobre la que cae $N$.", fact: "90°" });
  add({ k: "paralelas", recta: ["abV2", "ab1"], marcas: ["abN"], cortes: ["abN0"] }, { title: "N abatido", text: "Por $N$, paralela a $1$-$(1)_0$: corta a la perpendicular en $N_0$.", fact: "Paralela" });
  marca("abN0");
  add({ k: "paralelas", recta: ["cO", "cY"], marcas: ["abB"], cortes: ["abBx"] }, { title: "Pie de B sobre X", text: "Por $B$, paralela a $Y$ hasta el eje $X$.", fact: "Paralela" });
  marca("abBx");
  add({ k: "perp", recta: ["cO", "cX"], punto: "abBx", traza: ["abBx", "abB0"] }, { title: "Perpendicular a la charnela", text: "Por ese pie, perpendicular al eje $X$.", fact: "90°" });
  add({ k: "paralelas", recta: ["abV2", "ab1"], marcas: ["abB"], cortes: ["abB0"] }, { title: "B abatido", text: "Por $B$, paralela a $1$-$(1)_0$: corta a la perpendicular en $B_0$.", fact: "Paralela" });
  marca("abB0");
  add({ k: "lados", pts: ["abN0", "abB0"] }, { title: "Distancia real N₀B₀", text: "En el plano abatido todo está en verdadera magnitud: $\\overline{N_0B_0}$ es la **distancia real** entre $N$ y $B$. Se repasa en trazo grueso." });
  return {
    titulo: "Abatimiento del plano XOY: distancia real",
    intro: "Se **abate** el plano $XOY$ sobre $ZOX$ girando alrededor del eje $X$ (la charnela). El eje $Y$ abatido es la vertical por $O$, donde la medida reducida $\\overline{O1}$ se duplica hasta $(1)_0$. Todos los puntos se abaten según rectas **paralelas a $1$-$(1)_0$**, y la distancia real entre $N$ y $B$ es $\\overline{N_0B_0}$.",
    pts: { ...du.pts, cO: o, cX: [560, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 20], abN: Nn, abB: Bb, abNx: Nx, abBx: Bx, abN0: N0, abB0: B0, ab1: c1, abV: [o[0], 345], abV1: v1, abV2: v2 },
    rotulos: { abV: [8, -4], ab1: [-16, 2], abV2: [-38, 6], abN: [6, -6], abN0: [-26, 8], abB0: [8, 14] },
    soloRotulo: ["abV"],
    dados: ["cO", "cX", "cY", "cZ", "abN", "abB", "abV", "u1", "u2"],
    datos: [du.d],
    base: [["cO", "cX"], ["cO", "cY"], ["cO", "cZ"], ["cO", "abV"]],
    ext: 160,
    radioMin: 25,
    escala: 0.8,
    ops,
    notas,
  };
}

/** Fig. 24: elipse por haces proyectivos: las rectas A–2 y B–1 se cortan en puntos de la elipse (aquí, en caballera). */
function elipseHaces(): Construccion {
  const R = 120;
  const o: P = [320, 175];
  const q = (x: number, y: number): P => cab(x * R, y * R, 0, o);
  const pts: Record<string, P> = {
    cO: o, cX: [580, o[1]], cY: cab(0, 300, 0, o), cZ: [o[0], 25],
    hl1: q(0, 1), hl2: q(0, -1), hl3: q(-1, 0), hl4: q(1, 0),
    hm1: q(0.5, 0), hm2: q(-0.5, 0),
    hn1: q(1, 0.5), hn2: q(1, -0.5), hn3: q(-1, 0.5), hn4: q(-1, -0.5),
    hp1: q(0.8, 0.6), hp2: q(-0.8, 0.6), hp3: q(-0.8, -0.6), hp4: q(0.8, -0.6),
    hv1: q(1, 1), hv2: q(-1, 1), hv3: q(-1, -1), hv4: q(1, -1),
  };
  const { ops, notas, add, marca } = lista();
  const cuad = (a: string, n: string, b: string, m: string, p: string, nombre: string, donde: string) => {
    add({ k: "recta", a, b: n }, { title: `Recta ${etq[a]}-2`, text: `Con la regla, por $${etq[a]}$ y el punto medio $2$ del lado del romboide (${donde}).` });
    add({ k: "recta", a: b, b: m }, { title: `Recta ${etq[b]}-1 · punto ${nombre}`, text: `Por $${etq[b]}$ y el punto medio $1$ del semidiámetro: corta a la anterior en $${nombre}$, un punto de la elipse.` });
    marca(p);
  };
  const etq: Record<string, string> = { hl1: "A", hl2: "B" };
  cuad("hl1", "hn1", "hl2", "hm1", "hp1", "P", "delante, a la derecha");
  cuad("hl1", "hn3", "hl2", "hm2", "hp2", "Q", "delante, a la izquierda");
  cuad("hl2", "hn4", "hl1", "hm2", "hp3", "R", "detrás, a la izquierda");
  cuad("hl2", "hn2", "hl1", "hm1", "hp4", "S", "detrás, a la derecha");
  add({ k: "elipseConjugada", c: "cO", u: "hl4", v: "hl1" }, { title: "Se dibuja la elipse", text: "La elipse pasa por $A$, $B$, $C$, $D$ y por $P$, $Q$, $R$ y $S$, tangente al romboide en $A$, $B$, $C$ y $D$. Se traza a mano alzada o con plantilla, en trazo grueso.", fact: "Elipse" });
  return {
    titulo: "Elipse por haces proyectivos",
    intro: "Se completa el romboide circunscrito (el cuadrado en caballera) y se toman los puntos medios $1$ (de los semidiámetros $OC$ y $OD$) y $2$ (de los lados paralelos a $Y$). Las rectas $A$-$2$ y $B$-$1$ se cortan en un punto de la elipse; repitiendo en los cuatro cuadrantes se obtienen $P$, $Q$, $R$ y $S$.",
    pts,
    rotulos: { hm1: [-4, -8], hm2: [-4, -8], hn3: [-18, 6], hn4: [-18, 0], hp2: [4, 16], hl3: [-16, -6] },
    dados: ["cO", "cX", "cY", "cZ", "hl1", "hl2", "hl3", "hl4", "hm1", "hm2", "hn1", "hn2", "hn3", "hn4"],
    datos: [],
    base: [...EJES_BASE, ["hv1", "hv2"], ["hv2", "hv3"], ["hv3", "hv4"], ["hv4", "hv1"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_CABALLERA = {
  "cab-ejes": ejes(),
  "cab-reduccion": reduccion(),
  "cab-punto": punto(),
  "cab-distancia-y": distanciaY(),
  "cab-triangulo-xoy": trianguloXOY(),
  "cab-circunferencia-xoy": circunferenciaXOY(),
  "cab-pieza": pieza(),
  "cab-distancia-xoy": distanciaXOY(),
  "cab-distancia-oblicua": distanciaOblicua(),
  "cab-seis-lados-xoy": hexagonoXOY(),
  "cab-ovalo-xoy": ovaloXOY(),
  "cab-circunferencia-zoy": circunferenciaZOY(),
  "cab-circunferencia-zox": circunferenciaZOX(),
  "cab-cinco-lados-xoy": cincoLadosXOY(),
  "cab-curva-xoy": curvaXOY(),
  "cab-abatimiento-xoy": abatimientoXOY(),
  "cab-elipse-haces": elipseHaces(),
} satisfies Record<string, Construccion>;
