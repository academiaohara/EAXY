import type { Construccion, Nota, Op, P } from "./construcciones-datos";
import { conLibres, zonaDe } from "./construcciones-libres";

/**
 * Dibujo Técnico 2º Bachillerato, tema 3: potencia, eje radical y tangencias (RD 243/2022).
 * Tres prácticas: eje radical con una circunferencia auxiliar, circunferencias por dos puntos tangentes a una recta
 * (media proporcional por el teorema del cateto) y circunferencia tangente a una recta en un punto y a una circunferencia.
 * Lápices: construcción fina; soluciones en grueso.
 */

export const ETIQUETAS_DT2_POTENCIA: Record<string, string> = {
  /* eje radical */
  yrC1: "O₁", yrC2: "O₂", yrQ: "Q", yrI1: "", yrI2: "", yrJ1: "", yrJ2: "", yrM: "M", yrE: "e", yrK: "",
  /* PPR */
  ypA: "A", ypB: "B", ypP: "P", ypN: "N", ypQ: "Q", ypT1: "T₁", ypT2: "T₂", ypO1: "O₁", ypO2: "O₂", ypMb: "", ypr1: "", ypr2: "r",
  ypX1: "", ypX2: "", ypY1: "", ypY2: "",
  /* recta en un punto y circunferencia */
  ycT: "T", ycC: "C", ycR: "", ycM: "M", ycX: "X", ycK: "K", ycp1: "", ycp2: "", ycr1: "", ycr2: "r", ycZ1: "", ycZ2: "", ycMm: "",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const medio = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const sobre = (a: P, b: P, t: number): P => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
/** Cortes de dos circunferencias. */
function cortesCirc(a: P, ra: number, b: P, rb: number): [P, P] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: P = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: P = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}
/** Corte de las rectas p1p2 y p3p4. */
function corte(p1: P, p2: P, p3: P, p4: P): P {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}

/** Mediatriz a compás de a–b con la abertura ya tomada (r): cuatro arcos, sus cortes y la recta (que se prolonga hasta `hasta`). */
function mediatriz(add: (op: Op, nota?: Nota) => void, a: string, b: string, p: string, q: string, nota: Nota, hasta?: string) {
  add({ k: "arco", c: a, hacia: p, ang: [-14, 14] }, nota);
  add({ k: "arco", c: a, hacia: q, ang: [-14, 14] });
  add({ k: "arco", c: b, hacia: p, ang: [-14, 14] });
  add({ k: "arco", c: b, hacia: q, ang: [-14, 14] });
  add({ k: "marca", p });
  add({ k: "marca", p: q });
  add({ k: "recta", a: p, b: q, ...(hasta ? { hasta } : {}) });
}

/* ───────────── Eje radical de dos circunferencias exteriores ───────────── */

const ER = { C1: [200, 250] as P, r1: 55, C2: [380, 250] as P, r2: 40, rho: 65 };

/** Centro radical de las dos circunferencias y la auxiliar de centro `Q` y radio ρ. */
function centroRadical(Q: P): P {
  const [I1, I2] = cortesCirc(Q, ER.rho, ER.C1, ER.r1);
  const [J1, J2] = cortesCirc(Q, ER.rho, ER.C2, ER.r2);
  return corte(I1, I2, J1, J2);
}

/**
 * Dónde puede ir el centro auxiliar Q: la auxiliar (radio ρ) corta con holgura a las dos circunferencias, Q no está
 * sobre la línea de centros (las cuerdas serían paralelas) y el centro radical cae dentro de la hoja.
 */
const zonaQ = zonaDe(
  (q) => {
    const d1 = Math.hypot(q[0] - ER.C1[0], q[1] - ER.C1[1]);
    const d2 = Math.hypot(q[0] - ER.C2[0], q[1] - ER.C2[1]);
    if (d1 > ER.rho + ER.r1 - 10 || d1 < ER.rho - ER.r1 + 10 || d2 > ER.rho + ER.r2 - 10 || d2 < ER.rho - ER.r2 + 10) return false;
    if (Math.abs(q[1] - ER.C1[1]) < 12) return false;
    const M = centroRadical(q);
    return M[1] > 40 && M[1] < 320;
  },
  [240, 360],
  [150, 350],
);

/** `e.yrQ`: el centro auxiliar que ha elegido el alumno (por defecto, (300, 275)). */
function ejeRadical(e: Record<string, P> = {}): Construccion {
  const { C1, r1, C2, r2, rho } = ER;
  const Q: P = e.yrQ ?? [300, 275];
  const [I1, I2] = cortesCirc(Q, rho, C1, r1);
  const [J1, J2] = cortesCirc(Q, rho, C2, r2);
  const M = corte(I1, I2, J1, J2);
  const E: P = [M[0], 345];
  const { ops, notas, add } = lista();
  add({ k: "marca", p: "yrQ", libre: true }, { title: "Centro auxiliar", text: "Se elige a voluntad un punto $Q$ cerca de las dos circunferencias, para trazar una **circunferencia auxiliar** que corte a ambas." });
  add({ k: "medir", de: "yrd1", a: "yrd2" }, { title: "Radio auxiliar", text: "Se toma un radio $\\rho$ suficiente para que la auxiliar corte a las dos circunferencias dadas.", fact: "Radio ρ" });
  add({ k: "circulo", c: "yrQ", hacia: "yrK" }, { title: "Circunferencia auxiliar", text: "Con centro en $Q$ y radio $\\rho$ se traza la auxiliar: corta a la de centro $O_1$ en dos puntos y a la de centro $O_2$ en otros dos." });
  ["yrI1", "yrI2", "yrJ1", "yrJ2"].forEach((p) => add({ k: "marca", p }));
  add({ k: "recta", a: "yrI1", b: "yrI2", hasta: "yrM" }, { title: "Primer eje auxiliar", text: "La cuerda común de la auxiliar y la circunferencia $O_1$ es su **eje radical**. Se prolonga." });
  add({ k: "recta", a: "yrJ1", b: "yrJ2", hasta: "yrM" }, { title: "Segundo eje auxiliar", text: "Lo mismo con la circunferencia $O_2$. Las dos rectas se cortan en $M$: el **centro radical** de las tres, con igual potencia respecto de las dos dadas." });
  add({ k: "marca", p: "yrM" });
  add({ k: "perp", recta: ["yrC1", "yrC2"], punto: "yrM", traza: ["yrM", "yrE"] }, { title: "El eje radical", text: "El eje radical es **perpendicular a la línea de centros**: la perpendicular a $O_1O_2$ por $M$ es el eje radical buscado.", fact: "90°" });
  return {
    titulo: "Eje radical de dos circunferencias exteriores",
    intro: "Dos circunferencias exteriores no tienen puntos comunes, así que su **eje radical** no se ve directamente. Se halla un punto suyo con una circunferencia **auxiliar** que corte a las dos, y después se traza la perpendicular a la línea de centros.",
    pts: { yrC1: C1, yrC2: C2, yrQ: Q, yrK: [Q[0] + rho, Q[1]], yrI1: I1, yrI2: I2, yrJ1: J1, yrJ2: J2, yrM: M, yrE: E, yrd1: [24, 40], yrd2: [24 + rho, 40] },
    rotulos: { yrC1: [-8, 20], yrC2: [-8, 20], yrQ: [-4, 20], yrM: [10, -2], yrE: [8, -6] },
    dados: ["yrC1", "yrC2", "yrd1", "yrd2"],
    datos: [{ a: "yrd1", b: "yrd2", nombre: "ρ", color: "ambar" }],
    base: [["yrC1", "yrC2"]],
    suave: [["yrC1", "yrC2"]],
    circulos: [{ c: "yrC1", r: r1 }, { c: "yrC2", r: r2 }],
    radioMin: 30,
    ops,
    notas,
  };
}

/* ───────────── Circunferencias por dos puntos tangentes a una recta ───────────── */

function porDosPuntosTangentes(): Construccion {
  const y = 330;
  const A: P = [265, 150];
  const B: P = [290, 270];
  const P0: P = sobre(A, B, (y - A[1]) / (B[1] - A[1]));
  const PT = Math.sqrt(dist(P0, A) * dist(P0, B));
  const T1: P = [P0[0] - PT, y];
  const T2: P = [P0[0] + PT, y];
  const N = medio(P0, A);
  /* teorema del cateto: semicircunferencia de diámetro PA y perpendicular a PA por B */
  const u: P = [(A[0] - P0[0]) / dist(P0, A), (A[1] - P0[1]) / dist(P0, A)];
  const h = Math.sqrt(dist(N, P0) ** 2 - dist(N, B) ** 2);
  const Q: P = [B[0] + u[1] * h, B[1] - u[0] * h];
  const Mb = medio(A, B);
  const enMediatriz = (x: number): P => [x, Mb[1] - ((x - Mb[0]) * (B[0] - A[0])) / (B[1] - A[1])];
  const O1 = enMediatriz(T1[0]);
  const O2 = enMediatriz(T2[0]);
  const ab = 110; // abertura de las mediatrices (mayor que PA/2)
  const [X1, X2] = cortesCirc(P0, ab, A, ab);
  const [Y1, Y2] = cortesCirc(A, ab, B, ab);
  /* sentido del arco de la semicircunferencia: desde P hacia el lado de Q */
  const angDe = (c: P, p: P) => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;
  let giro = angDe(N, Q) - angDe(N, P0);
  while (giro > 180) giro -= 360;
  while (giro < -180) giro += 360;
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "ypA", b: "ypB", hasta: "ypP" }, { title: "El punto P", text: "Se prolonga $AB$ hasta cortar a la recta $r$ en $P$. Su potencia respecto de cualquier solución es $PA \\cdot PB$, y también $PT^2$: hay que hallar $PT = \\sqrt{PA \\cdot PB}$." });
  add({ k: "marca", p: "ypP" });
  add({ k: "medir", de: "ypd1", a: "ypd2" }, { title: "Abertura a", text: "Se toma una abertura $a$ mayor que la mitad de $PA$: sirve para las dos mediatrices.", fact: "Abertura a" });
  mediatriz(add, "ypP", "ypA", "ypX1", "ypX2", { title: "Punto medio de PA", text: "Mediatriz de $PA$: con centros en $P$ y en $A$, arcos que se cortan a los dos lados." });
  add({ k: "marca", p: "ypN" });
  add({ k: "medir", de: "ypN", a: "ypP" }, { title: "Radio NP", text: "Su punto medio es $N$. Se abre el compás de $N$ a $P$." });
  add({ k: "arco", c: "ypN", hacia: "ypP", ang: giro > 0 ? [0, 180] : [-180, 0] }, { title: "Semicircunferencia de diámetro PA", text: "Con centro en $N$ se traza la semicircunferencia de diámetro $PA$." });
  add({ k: "perp", recta: ["ypA", "ypB"], punto: "ypB", traza: ["ypB", "ypQ"] }, { title: "Teorema del cateto", text: "La perpendicular a $PA$ por $B$ corta a la semicircunferencia en $Q$. En el triángulo rectángulo $PQA$, el cateto cumple $PQ^2 = PB \\cdot PA$: $PQ$ es la **media proporcional**.", fact: "90°" });
  add({ k: "marca", p: "ypQ" });
  add({ k: "medir", de: "ypP", a: "ypQ" }, { title: "Longitud PT", text: "Se toma con el compás la distancia $PQ = PT$." });
  add({ k: "arco", c: "ypP", hacia: "ypT1", ang: [-10, 10] }, { title: "Puntos de tangencia", text: "Con centro en $P$ y radio $PQ$ se corta la recta $r$ a los dos lados: $T_1$ y $T_2$." });
  add({ k: "arco", c: "ypP", hacia: "ypT2", ang: [-10, 10] });
  add({ k: "marca", p: "ypT1" });
  add({ k: "marca", p: "ypT2" });
  add({ k: "medir", de: "ypd1", a: "ypd2" }, { title: "Mediatriz de AB", text: "Los centros equidistan de $A$ y $B$: están en la **mediatriz de $AB$**. Se vuelve a tomar la abertura $a$." });
  mediatriz(add, "ypA", "ypB", "ypY1", "ypY2", { title: "Mediatriz de AB", text: "Arcos con centros en $A$ y en $B$, y la recta por sus cortes, prolongada." }, "ypO2");
  add({ k: "perp", recta: ["ypr1", "ypr2"], punto: "ypT1", traza: ["ypT1", "ypO1"] }, { title: "Centro O₁", text: "La perpendicular a $r$ por $T_1$ corta a la mediatriz en $O_1$.", fact: "90°" });
  add({ k: "marca", p: "ypO1" });
  add({ k: "perp", recta: ["ypr1", "ypr2"], punto: "ypT2", traza: ["ypT2", "ypO2"] }, { title: "Centro O₂", text: "Y la perpendicular por $T_2$, en $O_2$.", fact: "90°" });
  add({ k: "marca", p: "ypO2" });
  add({ k: "solucion", c: "ypO1", hacia: "ypT1" }, { title: "Primera solución", text: "La circunferencia de centro $O_1$ y radio $O_1T_1$ pasa por $A$ y $B$ y es tangente a $r$ en $T_1$." });
  add({ k: "solucion", c: "ypO2", hacia: "ypT2" }, { title: "Segunda solución", text: "La de centro $O_2$ es la otra solución, tangente en $T_2$." });
  return {
    titulo: "Circunferencias por dos puntos tangentes a una recta",
    intro: "Se buscan las circunferencias que pasan por $A$ y $B$ y son tangentes a la recta $r$. Se resuelve con la **potencia** del punto $P$ en que $AB$ corta a $r$.",
    pts: { ypA: A, ypB: B, ypP: P0, ypN: N, ypQ: Q, ypT1: T1, ypT2: T2, ypO1: O1, ypO2: O2, ypMb: Mb, ypr1: [40, y], ypr2: [580, y], ypX1: X1, ypX2: X2, ypY1: Y1, ypY2: Y2, ypd1: [24, 40], ypd2: [24 + ab, 40] },
    rotulos: { ypA: [-18, -2], ypB: [-18, 4], ypP: [6, 20], ypN: [10, 4], ypQ: [8, -6], ypT1: [-8, 20], ypT2: [-8, 20], ypO1: [-24, -4], ypO2: [8, -6], ypr2: [6, 4] },
    soloRotulo: ["ypr2"],
    dados: ["ypA", "ypB", "ypr2", "ypd1", "ypd2"],
    datos: [{ a: "ypd1", b: "ypd2", nombre: "a", color: "ambar" }],
    base: [["ypr1", "ypr2"]],
    radioMax: 230,
    ops,
    notas,
  };
}

/* ───────────── Tangente a una recta en un punto y a una circunferencia ───────────── */

function rectaPuntoCircunferencia(): Construccion {
  const y = 280;
  const T: P = [240, y];
  const C: P = [420, 150];
  const R = 45;
  const M: P = [T[0], y + R];
  const cx = C[0] - T[0];
  /* centro X = (Tx, Y) con XC = XT + R = XM */
  const Y = (cx * cx + C[1] * C[1] - M[1] * M[1]) / (2 * (C[1] - M[1]));
  const X: P = [T[0], Y];
  const K: P = sobre(C, X, R / dist(C, X));
  const ab = 160;
  const [Z1, Z2] = cortesCirc(C, ab, M, ab);
  const { ops, notas, add } = lista();
  add({ k: "perp", recta: ["ycr1", "ycr2"], punto: "ycT", traza: ["ycp1", "ycp2"] }, { title: "Perpendicular por T", text: "El centro de la solución está en la **perpendicular a $r$ por $T$**.", fact: "90°" });
  add({ k: "medir", de: "ycC", a: "ycR" }, { title: "Radio R", text: "Se toma con el compás el radio $R$ de la circunferencia dada." });
  add({ k: "arco", c: "ycT", hacia: "ycM", ang: [-12, 12] }, { title: "El punto M", text: "Se lleva $R$ desde $T$ sobre la perpendicular, **hacia el lado contrario** a la solución: $M$. Entonces $XM = XT + R = XC$." });
  add({ k: "marca", p: "ycM" });
  add({ k: "recta", a: "ycC", b: "ycM" }, { title: "El segmento CM", text: "El centro $X$ equidista de $C$ y de $M$: está en la **mediatriz de $CM$**." });
  add({ k: "medir", de: "ycd1", a: "ycd2" }, { title: "Abertura a", text: "Se toma una abertura $a$ mayor que la mitad de $CM$.", fact: "Abertura a" });
  mediatriz(add, "ycC", "ycM", "ycZ1", "ycZ2", { title: "Mediatriz de CM", text: "Arcos con centros en $C$ y en $M$; la recta por sus cortes se prolonga hasta la perpendicular." }, "ycX");
  add({ k: "marca", p: "ycX" });
  add({ k: "solucion", c: "ycX", hacia: "ycT" }, { title: "La solución", text: "El corte es el centro $X$. La circunferencia de centro $X$ y radio $XT$ es tangente a $r$ en $T$ y a la circunferencia dada." });
  add({ k: "recta", a: "ycX", b: "ycC" }, { title: "Punto de tangencia", text: "Los centros y el punto de tangencia están alineados: la recta $XC$ corta a la circunferencia dada en $K$." });
  add({ k: "marca", p: "ycK" });
  return {
    titulo: "Tangente a una recta en un punto y a una circunferencia",
    intro: "Se busca la circunferencia tangente a la recta $r$ **en el punto** $T$ y **exterior** a la circunferencia de centro $C$ y radio $R$. Se reduce a buscar un punto que equidiste de dos puntos.",
    pts: { ycT: T, ycC: C, ycR: [C[0] + R, C[1]], ycM: M, ycX: X, ycK: K, ycp1: [T[0], 345], ycp2: [T[0], 30], ycr1: [40, y], ycr2: [580, y], ycZ1: Z1, ycZ2: Z2, ycd1: [24, 40], ycd2: [24 + ab, 40] },
    rotulos: { ycT: [-16, 18], ycC: [8, -6], ycM: [-20, 6], ycX: [-22, -4], ycK: [2, -10], ycr2: [6, 4] },
    soloRotulo: ["ycr2"],
    dados: ["ycT", "ycC", "ycR", "ycr2", "ycd1", "ycd2"],
    datos: [{ a: "ycd1", b: "ycd2", nombre: "a", color: "ambar" }],
    base: [["ycr1", "ycr2"], ["ycC", "ycR"]],
    suave: [["ycC", "ycR"]],
    circulos: [{ c: "ycC", r: R }],
    radioMin: 30,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_POTENCIA = {
  "eje-radical-auxiliar": conLibres(ejeRadical, { yrQ: zonaQ }),
  "tangentes-dos-puntos-recta": porDosPuntosTangentes(),
  "tangente-recta-punto-circunferencia": rectaPuntoCircunferencia(),
} satisfies Record<string, Construccion>;
