import type { Construccion, Nota, Op, P } from "./construcciones-datos";
import { conLibres } from "./construcciones-libres";

/**
 * Dibujo Técnico 2º Bachillerato, tema 2: homología y afinidad (RD 243/2022).
 * Tres prácticas: figura afín de un triángulo, elipse como figura afín de su circunferencia principal
 * y figura homóloga de un triángulo. Lápices: construcción fina; figura resultante en grueso.
 */

export const ETIQUETAS_DT2_HOMOLOGIA: Record<string, string> = {
  /* afinidad */
  xaA: "A", xaB: "B", xaC: "C", xaAp: "A'", xaBp: "B'", xaCp: "C'", xa1: "1", xa2: "2", xae1: "", xae2: "e",
  /* elipse */
  xeO: "O", xeA: "A", xeB: "B", xeC: "C", xeD: "D", xeD0: "D₀",
  xeP1: "P", xeP2: "Q", xeN1: "1", xeN2: "2", xeP1p: "P'", xeP2p: "Q'",
  xeS1: "", xeS2: "", xeS3: "", xeS4: "", xeS5: "", xeS6: "",
  /* homología */
  xhO: "O", xhA: "A", xhB: "B", xhC: "C", xhAp: "A'", xhBp: "B'", xhCp: "C'", xh1: "1", xh2: "2", xhe1: "", xhe2: "e",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

/** Corte de las rectas p1p2 y p3p4. */
function corte(p1: P, p2: P, p3: P, p4: P): P {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
}
const enEje = (a: P, b: P, y: number): P => corte(a, b, [0, y], [1, y]);

/* ───────────── Figura afín de un triángulo ───────────── */

function afinidadTriangulo(): Construccion {
  const e = 200;
  const A: P = [160, 70];
  const B: P = [300, 110];
  const C: P = [200, 160];
  const Ap: P = [220, 300];
  /* afinidad de eje y = e, dirección AA' y razón k = (e − A'y)/(e − Ay) */
  const d: P = [Ap[0] - A[0], Ap[1] - A[1]];
  const k = (e - Ap[1]) / (e - A[1]);
  const af = (X: P): P => { const t = ((e - X[1]) * (1 - k)) / d[1]; return [X[0] + t * d[0], X[1] + t * d[1]]; };
  const Cp = af(C);
  const Bp = af(B);
  const n1 = enEje(A, C, e);
  const n2 = enEje(B, C, e);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "xaA", b: "xaC", hasta: "xa1" }, { title: "La recta AC hasta el eje", text: "Se prolonga el lado $AC$ hasta que corta al eje en $1$. Es un **punto doble**: coincide con su homólogo." });
  add({ k: "marca", p: "xa1" });
  add({ k: "recta", a: "xa1", b: "xaAp" }, { title: "Su homóloga", text: "Las rectas homólogas se cortan en el eje: la homóloga de $AC$ pasa por $1$ y por $A'$. Sobre ella estará $C'$." });
  add({ k: "paralelas", recta: ["xaA", "xaAp"], marcas: ["xaC"], cortes: ["xaCp"] }, { title: "C'", text: "Por $C$ se traza la **paralela a la dirección** $AA'$: corta a la recta $1A'$ en $C'$.", fact: "Paralela" });
  add({ k: "marca", p: "xaCp" });
  add({ k: "recta", a: "xaB", b: "xaC", hasta: "xa2" }, { title: "La recta BC hasta el eje", text: "Con un punto ya transformado se puede seguir: el lado $BC$ corta al eje en el punto doble $2$." });
  add({ k: "marca", p: "xa2" });
  add({ k: "recta", a: "xa2", b: "xaCp", hasta: "xaBp" }, { title: "La homóloga de BC", text: "Su homóloga es la recta $2C'$, que se prolonga más allá de $C'$." });
  add({ k: "paralelas", recta: ["xaA", "xaAp"], marcas: ["xaB"], cortes: ["xaBp"] }, { title: "B'", text: "La paralela a la dirección por $B$ corta a la recta $2C'$ en $B'$.", fact: "Paralela" });
  add({ k: "marca", p: "xaBp" });
  add({ k: "lados", pts: ["xaAp", "xaBp", "xaCp"] }, { title: "El triángulo afín", text: "Se repasa en grueso el triángulo $A'B'C'$, **afín** de $ABC$. Lados homólogos se cortan en el eje y puntos homólogos están en paralelas a la dirección." });
  return {
    titulo: "Figura afín de un triángulo",
    intro: "Una afinidad está definida por su **eje** $e$ y un par de puntos homólogos $A$ y $A'$: la recta $AA'$ da la **dirección**. Se quiere el triángulo afín de $ABC$.",
    pts: { xaA: A, xaB: B, xaC: C, xaAp: Ap, xaBp: Bp, xaCp: Cp, xa1: n1, xa2: n2, xae1: [40, e], xae2: [560, e] },
    rotulos: { xaA: [-16, -4], xaB: [8, -6], xaC: [-18, 4], xaAp: [-22, 10], xaBp: [10, 10], xaCp: [-24, 6], xa1: [6, 18], xa2: [-6, 18], xae2: [6, 4] },
    dados: ["xaA", "xaB", "xaC", "xaAp", "xae2"],
    soloRotulo: ["xae2"],
    datos: [],
    base: [["xae1", "xae2"], ["xaA", "xaB"], ["xaB", "xaC"], ["xaC", "xaA"], ["xaA", "xaAp"]],
    suave: [["xaA", "xaAp"]],
    ops,
    notas,
  };
}

/* ───────────── Elipse como figura afín de su circunferencia principal ───────────── */

const EA = { O: [300, 180] as P, a: 140 };

/** `e.xeP1`, `e.xeP2`: los puntos P y Q de la circunferencia principal que ha tocado el alumno (por defecto, a 30° y 60°). */
function elipseAfinidad(e: Record<string, P> = {}): Construccion {
  const { O, a } = EA;
  const b = 80;
  const D0: P = [O[0], O[1] + a];
  const D: P = [O[0], O[1] + b];
  const pts: Record<string, P> = { xeO: O, xeA: [O[0] - a, O[1]], xeB: [O[0] + a, O[1]], xeC: [O[0], O[1] - b], xeD: D, xeD0: D0 };
  const { ops, notas, add } = lista();
  const sims: Op[] = [];
  [30, 60].forEach((ang0, i) => {
    const k = i + 1;
    const elegido = e[`xeP${k}`];
    const t = elegido ? Math.atan2(-(elegido[1] - O[1]), elegido[0] - O[0]) : (ang0 * Math.PI) / 180;
    const Pc: P = [O[0] + a * Math.cos(t), O[1] - a * Math.sin(t)];
    const Pe: P = [Pc[0], O[1] - b * Math.sin(t)];
    pts[`xeP${k}`] = Pc;
    pts[`xeP${k}p`] = Pe;
    pts[`xeN${k}`] = enEje(D0, Pc, O[1]);
    /* simétricos de P' respecto de los dos ejes */
    const sx: P = [2 * O[0] - Pe[0], Pe[1]];
    const sy: P = [Pe[0], 2 * O[1] - Pe[1]];
    const sxy: P = [2 * O[0] - Pe[0], 2 * O[1] - Pe[1]];
    pts[`xeS${3 * i + 1}`] = sx;
    pts[`xeS${3 * i + 2}`] = sy;
    pts[`xeS${3 * i + 3}`] = sxy;
    const nom = k === 1 ? "P" : "Q";
    add({ k: "marca", p: `xeP${k}`, libre: true }, { title: `Un punto ${nom} de la circunferencia`, text: k === 1 ? "Se elige a voluntad un punto $P$ de la circunferencia principal." : "Se repite con otro punto $Q$ de la circunferencia." });
    add({ k: "recta", a: "xeD0", b: `xeP${k}` }, { title: `La recta D₀${nom}`, text: `Se une $D_0$ con $${nom}$: la recta corta al eje $AB$ en el punto doble ${k}.` });
    add({ k: "marca", p: `xeN${k}` });
    add({ k: "recta", a: "xeD", b: `xeN${k}`, hasta: `xeP${k}p` }, { title: "Su homóloga", text: `La homóloga de $D_0${nom}$ pasa por ${k} (punto doble) y por $D$, homólogo de $D_0$. Se prolonga más allá del eje.` });
    add({ k: "perp", recta: ["xeA", "xeB"], punto: `xeP${k}`, traza: [`xeP${k}`, `xeP${k}p`] }, { title: `${nom}'`, text: `La dirección de la afinidad es **perpendicular al eje**: la perpendicular a $AB$ por $${nom}$ corta a la recta anterior en $${nom}'$, punto de la elipse.`, fact: "90°" });
    add({ k: "marca", p: `xeP${k}p` });
    sims.push({ k: "marca", p: `xeS${3 * i + 1}`, sim: true }, { k: "marca", p: `xeS${3 * i + 2}`, sim: true }, { k: "marca", p: `xeS${3 * i + 3}`, sim: true });
  });
  sims.forEach((op, i) => add(op, i === 0 ? { title: "Simétricos", text: "La elipse es simétrica respecto de sus dos ejes: cada punto hallado da otros tres." } : undefined));
  add({ k: "elipse", c: "xeO", a, b }, { title: "La elipse", text: "Se traza en grueso la curva por $A$, $C$, $B$, $D$ y los puntos hallados: la **elipse**, figura afín de la circunferencia principal con razón $k = b/a$." });
  return {
    titulo: "La elipse como figura afín de la circunferencia",
    intro: "Se conocen los ejes de la elipse, $AB = 2a$ y $CD = 2b$, y su **circunferencia principal** (diámetro $AB$). La elipse es la figura afín de la circunferencia: **eje** $AB$, dirección perpendicular a él, y el punto $D_0$ de la circunferencia tiene por homólogo el extremo $D$ del eje menor.",
    pts,
    rotulos: { xeD0: [8, 16], xeD: [8, 14], xeC: [8, -8], xeO: [-16, 16], xeA: [-16, -6], xeB: [8, -6], xeP1: [8, -6], xeP2: [6, -8], xeP1p: [-26, 14], xeP2p: [-24, -4], xeN1: [4, 18], xeN2: [-2, 18] },
    dados: ["xeO", "xeA", "xeB", "xeC", "xeD", "xeD0"],
    datos: [],
    base: [["xeA", "xeB"], ["xeC", "xeD0"]],
    suave: [["xeC", "xeD0"]],
    circulos: [{ c: "xeO", r: a }],
    ext: 6,
    ops,
    notas,
  };
}

/* ───────────── Figura homóloga de un triángulo ───────────── */

function homologiaTriangulo(): Construccion {
  const e = 320;
  const O: P = [300, 24];
  const A: P = [285, 80];
  const B: P = [245, 130];
  const C: P = [335, 125];
  const Ap: P = [O[0] + 2.3 * (A[0] - O[0]), O[1] + 2.3 * (A[1] - O[1])];
  const n1 = enEje(A, B, e);
  const n2 = enEje(A, C, e);
  const Bp = corte(n1, Ap, O, B);
  const Cp = corte(n2, Ap, O, C);
  const { ops, notas, add } = lista();
  add({ k: "recta", a: "xhA", b: "xhB", hasta: "xh1" }, { title: "La recta AB hasta el eje", text: "Se prolonga el lado $AB$ hasta el eje: lo corta en el **punto doble** $1$." });
  add({ k: "marca", p: "xh1" });
  add({ k: "recta", a: "xh1", b: "xhAp" }, { title: "Su homóloga", text: "La homóloga de $AB$ pasa por $1$ y por $A'$." });
  add({ k: "recta", a: "xhO", b: "xhB", hasta: "xhBp" }, { title: "El rayo OB", text: "Puntos homólogos están **alineados con el centro**: el rayo $OB$ corta a la recta $1A'$ en $B'$." });
  add({ k: "marca", p: "xhBp" });
  add({ k: "recta", a: "xhA", b: "xhC", hasta: "xh2" }, { title: "La recta AC hasta el eje", text: "Igual con el lado $AC$: corta al eje en el punto doble $2$." });
  add({ k: "marca", p: "xh2" });
  add({ k: "recta", a: "xh2", b: "xhAp" }, { title: "Su homóloga", text: "La homóloga de $AC$ es la recta $2A'$." });
  add({ k: "recta", a: "xhO", b: "xhC", hasta: "xhCp" }, { title: "El rayo OC", text: "El rayo $OC$ corta a la recta $2A'$ en $C'$." });
  add({ k: "marca", p: "xhCp" });
  add({ k: "lados", pts: ["xhAp", "xhBp", "xhCp"] }, { title: "El triángulo homólogo", text: "Se repasa en grueso $A'B'C'$, **homólogo** de $ABC$. Comprobación: $BC$ y $B'C'$ también se cortan en el eje." });
  return {
    titulo: "Figura homóloga de un triángulo",
    intro: "Una homología está definida por su **centro** $O$, su **eje** $e$ y un par de puntos homólogos $A$ y $A'$, alineados con $O$. Se quiere el triángulo homólogo de $ABC$.",
    pts: { xhO: O, xhA: A, xhB: B, xhC: C, xhAp: Ap, xhBp: Bp, xhCp: Cp, xh1: n1, xh2: n2, xhe1: [40, e], xhe2: [580, e] },
    rotulos: { xhO: [10, 0], xhA: [10, -4], xhB: [-18, -2], xhC: [10, 2], xhAp: [-24, 4], xhBp: [-22, 6], xhCp: [10, 6], xh1: [-4, 18], xh2: [-4, 18], xhe2: [6, 4] },
    dados: ["xhO", "xhA", "xhB", "xhC", "xhAp", "xhe2"],
    soloRotulo: ["xhe2"],
    datos: [],
    base: [["xhe1", "xhe2"], ["xhA", "xhB"], ["xhB", "xhC"], ["xhC", "xhA"], ["xhO", "xhAp"]],
    suave: [["xhO", "xhAp"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_HOMOLOGIA = {
  "afinidad-triangulo": afinidadTriangulo(),
  // P y Q, en dos arcos separados de la circunferencia principal (lejos de los ejes, donde el trazado se apelotona).
  "elipse-afinidad": conLibres(elipseAfinidad, {
    xeP1: { k: "arco", c: EA.O, r: EA.a, desde: 14, hasta: 44 },
    xeP2: { k: "arco", c: EA.O, r: EA.a, desde: 52, hasta: 78 },
  }),
  "homologia-triangulo": homologiaTriangulo(),
} satisfies Record<string, Construccion>;
