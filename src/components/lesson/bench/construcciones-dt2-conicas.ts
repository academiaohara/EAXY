import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 4: tangentes a las cónicas (RD 243/2022).
 * Tangente en un punto de la elipse y de la hipérbola (mediatriz de F y su simétrico), tangentes desde un punto
 * exterior a la elipse (circunferencia focal) y a la parábola (directriz). La curva dada se dibuja fina;
 * las tangentes, resultado, en grueso.
 */

export const ETIQUETAS_DT2_CONICAS: Record<string, string> = {
  /* tangente en un punto (elipse: ze*, hipérbola: zh*) */
  zeF: "F", zeFp: "F'", zeP: "P", zeF1: "F₁", zeZ1: "", zeZ2: "", zeO: "O",
  zhF: "F", zhFp: "F'", zhP: "P", zhF1: "F₁", zhZ1: "", zhZ2: "", zhO: "O",
  /* tangentes desde un punto exterior a la elipse */
  zxF: "F", zxFp: "F'", zxQ: "Q", zxF1: "F₁", zxF2: "F₂", zxT1: "T₁", zxT2: "T₂", zxO: "O",
  /* tangentes desde un punto exterior a la parábola */
  zpF: "F", zpQ: "Q", zpF1: "F₁", zpF2: "F₂", zpT1: "T₁", zpT2: "T₂", zpd1: "", zpd2: "d", zpe1: "", zpe2: "", zpV: "V",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function cortesCirc(a: P, ra: number, b: P, rb: number): [P, P] {
  const d = dist(a, b);
  const x = (d * d + ra * ra - rb * rb) / (2 * d);
  const h = Math.sqrt(Math.max(0, ra * ra - x * x));
  const u: P = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const m: P = [a[0] + u[0] * x, a[1] + u[1] * x];
  return [[m[0] + u[1] * h, m[1] - u[0] * h], [m[0] - u[1] * h, m[1] + u[0] * h]];
}
const elipse = (O: P, a: number, b: number): P[] => Array.from({ length: 97 }, (_, i) => { const t = (i / 96) * 2 * Math.PI; return [O[0] + a * Math.cos(t), O[1] - b * Math.sin(t)]; });

/* ───────────── Tangente en un punto de la elipse o de la hipérbola ───────────── */

function tangentePunto(tipo: "elipse" | "hiperbola"): Construccion {
  const k = tipo === "elipse" ? "ze" : "zh";
  const O: P = [300, 200];
  const a = tipo === "elipse" ? 150 : 70;
  const b = tipo === "elipse" ? 95 : 60;
  const c = tipo === "elipse" ? Math.sqrt(a * a - b * b) : Math.sqrt(a * a + b * b);
  const F: P = [O[0] + c, O[1]];
  const Fp: P = [O[0] - c, O[1]];
  const Pp: P = tipo === "elipse" ? [O[0] + a * Math.cos(Math.PI / 3), O[1] - b * Math.sin(Math.PI / 3)] : [O[0] + a * Math.cosh(0.8), O[1] - b * Math.sinh(0.8)];
  /* F₁: en la recta F'P, a distancia PF de P (elipse: más allá de P; hipérbola: entre P y F') */
  const PF = dist(Pp, F);
  const u: P = [(Pp[0] - Fp[0]) / dist(Pp, Fp), (Pp[1] - Fp[1]) / dist(Pp, Fp)];
  const s = tipo === "elipse" ? 1 : -1;
  const F1: P = [Pp[0] + s * PF * u[0], Pp[1] + s * PF * u[1]];
  const ab = tipo === "elipse" ? 150 : 100; // los cortes de la mediatriz quedan a los dos lados de P
  const [Z1, Z2] = cortesCirc(F, ab, F1, ab);
  const curva: P[] = tipo === "elipse" ? elipse(O, a, b) : Array.from({ length: 49 }, (_, i) => { const t = -1.5 + (3 * i) / 48; return [O[0] + a * Math.cosh(t), O[1] - b * Math.sinh(t)] as P; });
  const { ops, notas, add } = lista();
  const n = (x: string) => `${k}${x}`;
  if (tipo === "elipse") {
    add({ k: "recta", a: n("Fp"), b: n("P"), hasta: n("F1") }, { title: "El radio F'P", text: "Se une $F'$ con $P$ y se prolonga más allá de $P$." });
  } else {
    add({ k: "recta", a: n("P"), b: n("Fp") }, { title: "El radio PF'", text: "Se une $P$ con el foco $F'$." });
  }
  add({ k: "medir", de: n("P"), a: n("F") }, { title: "Radio PF", text: "Se toma con el compás la distancia $PF$ al otro foco." });
  add({ k: "arco", c: n("P"), hacia: n("F1"), ang: [-12, 12] }, tipo === "elipse"
    ? { title: "El punto F₁", text: "Con centro en $P$ se lleva $PF$ sobre la prolongación: $F_1$. Así $F'F_1 = PF' + PF = 2a$: $F_1$ está en la **circunferencia focal** de $F'$, y es el simétrico de $F$ respecto de la tangente." }
    : { title: "El punto F₁", text: "Con centro en $P$ se lleva $PF$ sobre $PF'$: $F_1$. Así $F'F_1 = PF' - PF = 2a$: $F_1$ está en la **circunferencia focal** de $F'$, y es el simétrico de $F$ respecto de la tangente." });
  add({ k: "marca", p: n("F1") });
  add({ k: "medir", de: n("d1"), a: n("d2") }, { title: "Abertura a", text: "La tangente es la **mediatriz** de $FF_1$. Se toma una abertura mayor que la mitad de $FF_1$.", fact: "Abertura" });
  add({ k: "arco", c: n("F"), hacia: n("Z1"), ang: [-14, 14] }, { title: "Mediatriz de FF₁", text: "Arcos con centros en $F$ y en $F_1$ que se cortan a los dos lados." });
  add({ k: "arco", c: n("F"), hacia: n("Z2"), ang: [-14, 14] });
  add({ k: "arco", c: n("F1"), hacia: n("Z1"), ang: [-14, 14] });
  add({ k: "arco", c: n("F1"), hacia: n("Z2"), ang: [-14, 14] });
  add({ k: "marca", p: n("Z1") });
  add({ k: "marca", p: n("Z2") });
  add({ k: "lados", pts: [n("Z1"), n("Z2")] }, { title: "La tangente", text: tipo === "elipse"
    ? "La recta por los dos cortes pasa por $P$: es la **tangente**, **bisectriz exterior** del ángulo $FPF'$."
    : "La recta por los dos cortes pasa por $P$: es la **tangente**, **bisectriz interior** del ángulo $FPF'$." });
  const pts: Record<string, P> = { [n("O")]: O, [n("F")]: F, [n("Fp")]: Fp, [n("P")]: Pp, [n("F1")]: F1, [n("Z1")]: Z1, [n("Z2")]: Z2, [n("d1")]: [24, 40], [n("d2")]: [24 + ab, 40] };
  return {
    titulo: tipo === "elipse" ? "Tangente en un punto de la elipse" : "Tangente en un punto de la hipérbola",
    intro: tipo === "elipse"
      ? "Se conoce la elipse, sus focos $F$ y $F'$ y un punto $P$ de la curva. La tangente en $P$ es la bisectriz exterior de los radios focales; se traza como la **mediatriz** de $F$ y su simétrico."
      : "Se conoce una rama de la hipérbola, sus focos $F$ y $F'$ y un punto $P$ de la curva. La tangente en $P$ es la bisectriz interior de los radios focales; se traza como la **mediatriz** de $F$ y su simétrico.",
    pts,
    rotulos: { [n("F")]: [4, 18], [n("Fp")]: [-12, 18], [n("O")]: [-4, 18], [n("P")]: tipo === "elipse" ? [-14, -8] : [10, -2], [n("F1")]: tipo === "elipse" ? [8, -4] : [-8, -10] },
    dados: [n("O"), n("F"), n("Fp"), n("P"), n("d1"), n("d2")],
    datos: [{ a: n("d1"), b: n("d2"), nombre: "a", color: "ambar" }],
    curvaBase: curva,
    ops,
    notas,
  };
}

/* ───────────── Tangentes desde un punto exterior a la elipse ───────────── */

function elipseExterior(): Construccion {
  const O: P = [260, 215];
  const a = 120;
  const b = 80;
  const c = Math.sqrt(a * a - b * b);
  const F: P = [O[0] + c, O[1]];
  const Fp: P = [O[0] - c, O[1]];
  const Q: P = [470, 105];
  const [F1, F2] = cortesCirc(Fp, 2 * a, Q, dist(Q, F));
  /* punto de tangencia: en F'Fi, con TF' + TF = 2a (TFi = TF) */
  const tangencia = (Fi: P): P => {
    const u: P = [(Fi[0] - Fp[0]) / (2 * a), (Fi[1] - Fp[1]) / (2 * a)];
    let lo = 0, hi = 2 * a;
    for (let i = 0; i < 60; i += 1) {
      const s = (lo + hi) / 2;
      const T: P = [Fp[0] + u[0] * s, Fp[1] + u[1] * s];
      if (s + dist(T, F) > 2 * a) hi = s; else lo = s;
    }
    return [Fp[0] + u[0] * lo, Fp[1] + u[1] * lo];
  };
  const T1 = tangencia(F1);
  const T2 = tangencia(F2);
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "zxd1", a: "zxd2" }, { title: "Radio 2a", text: "Se toma con el compás el eje mayor $2a$.", fact: "Radio 2a" });
  add({ k: "arco", c: "zxFp", hacia: "zxF1", ang: [-9, 9] }, { title: "Circunferencia focal", text: "Con centro en $F'$ y radio $2a$, arcos de la **circunferencia focal** de $F'$ por donde van a estar las soluciones. En ella están los simétricos de $F$ respecto de todas las tangentes." });
  add({ k: "arco", c: "zxFp", hacia: "zxF2", ang: [-9, 9] });
  add({ k: "medir", de: "zxQ", a: "zxF" }, { title: "Radio QF", text: "Si una tangente pasa por $Q$, el simétrico de $F$ respecto de ella está a la misma distancia de $Q$ que $F$. Se toma $QF$." });
  add({ k: "arco", c: "zxQ", hacia: "zxF1", ang: [-9, 9] }, { title: "Los simétricos de F", text: "Con centro en $Q$ y radio $QF$ se cortan los arcos de la focal: $F_1$ y $F_2$." });
  add({ k: "arco", c: "zxQ", hacia: "zxF2", ang: [-9, 9] });
  add({ k: "marca", p: "zxF1" });
  add({ k: "marca", p: "zxF2" });
  add({ k: "recta", a: "zxFp", b: "zxF1" }, { title: "Primer punto de tangencia", text: "La recta $F'F_1$ corta a la elipse en el punto de tangencia $T_1$." });
  add({ k: "marca", p: "zxT1" });
  add({ k: "recta", a: "zxFp", b: "zxF2" }, { title: "Segundo punto de tangencia", text: "Y la recta $F'F_2$, en $T_2$." });
  add({ k: "marca", p: "zxT2" });
  add({ k: "lados", pts: ["zxQ", "zxT1"] }, { title: "Primera tangente", text: "La recta $QT_1$ es una tangente: es la mediatriz de $FF_1$." });
  add({ k: "lados", pts: ["zxQ", "zxT2"] }, { title: "Segunda tangente", text: "Y $QT_2$, la mediatriz de $FF_2$. Desde un punto exterior salen **dos** tangentes." });
  return {
    titulo: "Tangentes a la elipse desde un punto exterior",
    intro: "Se conoce la elipse (focos $F$ y $F'$, eje mayor $2a$) y un punto exterior $Q$. Se buscan las tangentes desde $Q$ con la **circunferencia focal**, sin necesidad de tocar la curva.",
    pts: { zxO: O, zxF: F, zxFp: Fp, zxQ: Q, zxF1: F1, zxF2: F2, zxT1: T1, zxT2: T2, zxd1: [24, 40], zxd2: [24 + 2 * a, 40] },
    rotulos: { zxF: [4, 18], zxFp: [-12, 18], zxO: [-4, 18], zxQ: [8, -6], zxF1: [8, -4], zxF2: [8, 6], zxT1: [-18, -8], zxT2: [-4, 20] },
    dados: ["zxO", "zxF", "zxFp", "zxQ", "zxd1", "zxd2"],
    datos: [{ a: "zxd1", b: "zxd2", nombre: "2a", color: "ambar" }],
    curvaBase: elipse(O, a, b),
    radioMax: 250,
    escala: 0.8,
    ops,
    notas,
  };
}

/* ───────────── Tangentes desde un punto exterior a la parábola ───────────── */

function parabolaExterior(): Construccion {
  const yd = 320;
  const F: P = [300, 260];
  const V: P = [300, (yd + F[1]) / 2];
  const p = yd - F[1];
  const y = (x: number) => V[1] - ((x - 300) ** 2) / (2 * p);
  const Q: P = [330, 345];
  const r = dist(Q, F);
  const dx = Math.sqrt(r * r - (yd - Q[1]) ** 2);
  const F1: P = [Q[0] - dx, yd];
  const F2: P = [Q[0] + dx, yd];
  const T1: P = [F1[0], y(F1[0])];
  const T2: P = [F2[0], y(F2[0])];
  const curva: P[] = Array.from({ length: 65 }, (_, i) => { const x = 140 + (i / 64) * 320; return [x, y(x)]; });
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "zpQ", a: "zpF" }, { title: "Radio QF", text: "En la parábola, la **directriz** hace de circunferencia focal: el simétrico del foco respecto de cualquier tangente está en ella. Se toma $QF$." });
  add({ k: "arco", c: "zpQ", hacia: "zpF1", ang: [-10, 10] }, { title: "Los simétricos de F", text: "Con centro en $Q$ y radio $QF$ se corta la directriz en $F_1$ y $F_2$." });
  add({ k: "arco", c: "zpQ", hacia: "zpF2", ang: [-10, 10] });
  add({ k: "marca", p: "zpF1" });
  add({ k: "marca", p: "zpF2" });
  add({ k: "paralelas", recta: ["zpe1", "zpe2"], marcas: ["zpF1"], cortes: ["zpT1"] }, { title: "Primer punto de tangencia", text: "Por $F_1$ se traza la **paralela al eje**: corta a la parábola en $T_1$, porque $T_1$ equidista de $F$ y de la directriz.", fact: "Paralela" });
  add({ k: "marca", p: "zpT1" });
  add({ k: "paralelas", recta: ["zpe1", "zpe2"], marcas: ["zpF2"], cortes: ["zpT2"] }, { title: "Segundo punto de tangencia", text: "Lo mismo por $F_2$: $T_2$.", fact: "Paralela" });
  add({ k: "marca", p: "zpT2" });
  add({ k: "lados", pts: ["zpQ", "zpT1"] }, { title: "Primera tangente", text: "$QT_1$ es tangente: es la mediatriz de $FF_1$ (pasa por $Q$ y por $T_1$, que equidistan de $F$ y $F_1$)." });
  add({ k: "lados", pts: ["zpQ", "zpT2"] }, { title: "Segunda tangente", text: "Y $QT_2$, la mediatriz de $FF_2$." });
  return {
    titulo: "Tangentes a la parábola desde un punto exterior",
    intro: "Se conoce la parábola (foco $F$, directriz $d$ y eje) y un punto exterior $Q$. Las tangentes desde $Q$ se hallan con la **directriz**, sin tocar la curva.",
    pts: { zpF: F, zpV: V, zpQ: Q, zpF1: F1, zpF2: F2, zpT1: T1, zpT2: T2, zpd1: [60, yd], zpd2: [560, yd], zpe1: [300, 30], zpe2: [300, 360] },
    rotulos: { zpF: [8, 4], zpV: [8, -6], zpQ: [8, 14], zpF1: [-22, 18], zpF2: [6, 18], zpT1: [-24, -2], zpT2: [8, -4], zpd2: [6, 4] },
    soloRotulo: ["zpd2"],
    dados: ["zpF", "zpV", "zpQ", "zpd2"],
    datos: [],
    base: [["zpd1", "zpd2"], ["zpe1", "zpe2"]],
    suave: [["zpe1", "zpe2"]],
    curvaBase: curva,
    radioMin: 30,
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_CONICAS = {
  "elipse-tangente-punto": tangentePunto("elipse"),
  "hiperbola-tangente-punto": tangentePunto("hiperbola"),
  "elipse-tangentes-exterior": elipseExterior(),
  "parabola-tangentes-exterior": parabolaExterior(),
} satisfies Record<string, Construccion>;
