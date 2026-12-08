import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 7 del libro (Donostiarra): tangente a la parábola paralela a una dirección
 * dada (§17, Fig. 19). La curva dada se dibuja fina; la tangente, en grueso.
 */

export const ETIQUETAS_DT2_CONICAS_LIBRO: Record<string, string> = {
  kpF: "F", kpV: "V", kpd1: "", kpd2: "d", kpe1: "", kpe2: "", kpv1: "", kpv2: "tᵥ", kpD1: "", kpD2: "D", kpM: "M", kpI: "I", kpT: "T",
};

function parabolaParalela(): Construccion {
  const yd = 320;
  const F: P = [300, 260];
  const p = yd - F[1];
  const V: P = [300, (yd + F[1]) / 2];
  const y = (x: number) => V[1] - ((x - 300) ** 2) / (2 * p);
  const ud: P = [Math.cos(Math.PI / 3), -Math.sin(Math.PI / 3)];
  const n: P = [-ud[1], ud[0]];
  const M: P = [F[0] + ((yd - F[1]) / n[1]) * n[0], yd];
  const I: P = [F[0] + ((V[1] - F[1]) / n[1]) * n[0], V[1]];
  const T: P = [M[0], y(M[0])];
  const D1: P = [480, 220];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "perp", recta: ["kpD1", "kpD2"], punto: "kpF", traza: ["kpF", "kpM"] }, { title: "Perpendicular a D por el foco", text: "El simétrico de $F$ respecto de la tangente está en la directriz, y el pie de la perpendicular, en la tangente en el vértice. Por $F$ se traza la perpendicular a $D$ hasta la directriz.", fact: "90°" });
  add({ k: "marca", p: "kpI" }, { title: "El pie I", text: "Donde corta a la tangente en el vértice $t_v$: el punto $I$, por el que pasa la tangente." });
  add({ k: "marca", p: "kpM" }, { title: "El simétrico M", text: "Donde corta a la directriz: $M$, el simétrico de $F$ respecto de la tangente." });
  add({ k: "perp", recta: ["kpF", "kpM"], punto: "kpI", traza: ["kpI", "kpT"] }, { title: "La tangente", text: "Por $I$, la perpendicular a $FM$: es paralela a $D$ y es la **tangente** (la mediatriz de $FM$).", fact: "90°" });
  add({ k: "perp", recta: ["kpd1", "kpd2"], punto: "kpM", traza: ["kpM", "kpT"] }, { title: "Paralela al eje por M", text: "El punto de tangencia equidista de $F$ y de la directriz: está en la paralela al eje por $M$.", fact: "90°" });
  add({ k: "marca", p: "kpT" }, { title: "Punto de tangencia", text: "El corte con la tangente es el punto de tangencia $T$." });
  add({ k: "lados", pts: ["kpI", "kpT"] }, { title: "Resultado", text: "La tangente $IT$, paralela a $D$, en trazo grueso. La parábola solo tiene **una** tangente en cada dirección (salvo la del eje)." });
  return {
    titulo: "Tangente a la parábola paralela a una dirección",
    intro: "Se conoce la parábola (foco $F$, directriz $d$, eje y tangente en el vértice $t_v$) y una dirección $D$. Se busca la tangente paralela a $D$ sin tocar la curva.",
    pts: { kpF: F, kpV: V, kpd1: [60, yd], kpd2: [560, yd], kpe1: [300, 30], kpe2: [300, 360], kpv1: [60, V[1]], kpv2: [560, V[1]], kpD1: D1, kpD2: [D1[0] + 100 * ud[0], D1[1] + 100 * ud[1]], kpM: M, kpI: I, kpT: T },
    rotulos: { kpF: [-16, 4], kpV: [-16, -6], kpd2: [6, 4], kpv2: [6, 4], kpD2: [6, -4], kpM: [6, 18], kpI: [8, 16], kpT: [8, -6] },
    soloRotulo: ["kpd2", "kpv2"],
    dados: ["kpF", "kpV", "kpd2", "kpv2", "kpD1", "kpD2"],
    datos: [],
    base: [["kpd1", "kpd2"], ["kpe1", "kpe2"], ["kpv1", "kpv2"], ["kpD1", "kpD2"]],
    suave: [["kpe1", "kpe2"], ["kpv1", "kpv2"]],
    curvaBase: Array.from({ length: 65 }, (_, i) => { const x = 140 + (i / 64) * 320; return [x, y(x)] as P; }),
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_CONICAS_LIBRO = {
  "parabola-tangente-paralela": parabolaParalela(),
} satisfies Record<string, Construccion>;
