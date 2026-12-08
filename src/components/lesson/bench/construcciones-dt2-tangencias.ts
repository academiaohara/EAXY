import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 5 del libro (Donostiarra): circunferencias tangentes a otra en un punto dado
 * y a una recta, por potencia (§2.5, Fig. 6). Lápices: construcción fina; soluciones en grueso.
 */

export const ETIQUETAS_DT2_TANGENCIAS: Record<string, string> = {
  ktC: "C", ktTc: "Tc", ktr1: "", ktr2: "r", ktCr: "Cr", ktT1: "T₁", ktT2: "T₂", ktO1: "O₁", ktO2: "O₂",
};

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function tangentesCircunferenciaPuntoRecta(): Construccion {
  const C: P = [330, 200];
  const R = 80;
  const y = 340;
  const a = (190 * Math.PI) / 180;
  const u: P = [Math.cos(a), -Math.sin(a)];
  const Tc: P = [C[0] + R * u[0], C[1] + R * u[1]];
  /* tangente en Tc: dirección perpendicular a u */
  const v: P = [-u[1], u[0]];
  const t = (y - Tc[1]) / v[1];
  const Cr: P = [Tc[0] + t * v[0], y];
  const k = dist(Cr, Tc);
  const T1: P = [Cr[0] - k, y], T2: P = [Cr[0] + k, y];
  const enCT = (x: number): P => [x, C[1] + ((x - C[0]) / u[0]) * u[1]];
  const O1 = enCT(T1[0]), O2 = enCT(T2[0]);
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "recta", a: "ktC", b: "ktTc", hasta: "ktO1" }, { title: "Recta de los centros", text: "Toda circunferencia tangente a la dada en $T_C$ tiene el centro en la recta $CT_C$. Se traza y se prolonga." });
  add({ k: "perp", recta: ["ktC", "ktTc"], punto: "ktTc", traza: ["ktTc", "ktCr"] }, { title: "Eje radical", text: "Esas circunferencias forman un haz cuyo eje radical es la **tangente** en $T_C$: la perpendicular a $CT_C$ por $T_C$.", fact: "90°" });
  add({ k: "marca", p: "ktCr" }, { title: "Centro radical", text: "La tangente corta a $r$ en $C_r$: el **centro radical** del haz y de la recta, que es una circunferencia de radio infinito." });
  add({ k: "medir", de: "ktCr", a: "ktTc" }, { title: "√K", text: "La potencia de $C_r$ es $C_rT_C^2$, así que la distancia a los puntos de tangencia con $r$ es $C_rT_C$. Se toma con el compás." });
  add({ k: "arco", c: "ktCr", hacia: "ktT1", ang: [-12, 12] });
  add({ k: "marca", p: "ktT1" });
  add({ k: "arco", c: "ktCr", hacia: "ktT2", ang: [-12, 12] });
  add({ k: "marca", p: "ktT2" }, { title: "Puntos de tangencia", text: "Sobre $r$, a los dos lados de $C_r$: $T_1$ y $T_2$." });
  add({ k: "perp", recta: ["ktr1", "ktr2"], punto: "ktT1", traza: ["ktT1", "ktO1"] }, { title: "Primer centro", text: "La perpendicular a $r$ por $T_1$ corta a la recta $CT_C$ en $O_1$.", fact: "90°" });
  add({ k: "marca", p: "ktO1" });
  add({ k: "solucion", c: "ktO1", hacia: "ktT1" }, { title: "Primera solución", text: "Circunferencia de centro $O_1$ que pasa por $T_1$: es tangente a $r$ en $T_1$ y a la dada en $T_C$." });
  add({ k: "recta", a: "ktO1", b: "ktC", hasta: "ktO2" }, { title: "Al otro lado de C", text: "Se prolonga la recta de los centros más allá de $C$: ahí estará el otro centro." });
  add({ k: "perp", recta: ["ktr1", "ktr2"], punto: "ktT2", traza: ["ktT2", "ktO2"] }, { title: "Segundo centro", text: "Lo mismo por $T_2$: el corte con la recta de los centros es $O_2$." });
  add({ k: "marca", p: "ktO2" });
  add({ k: "solucion", c: "ktO2", hacia: "ktT2" }, { title: "Segunda solución", text: "La circunferencia de centro $O_2$ **envuelve** a la dada: es tangente interior en $T_C$." });
  return {
    titulo: "Circunferencias tangentes a otra en un punto y a una recta",
    intro: "Se buscan las circunferencias tangentes a la de centro $C$ **en el punto** $T_C$ y tangentes a la recta $r$. Se resuelve con **potencia**: hay dos soluciones.",
    pts: { ktC: C, ktTc: Tc, ktr1: [20, y], ktr2: [600, y], ktCr: Cr, ktT1: T1, ktT2: T2, ktO1: O1, ktO2: O2 },
    rotulos: { ktC: [8, -6], ktTc: [-26, -6], ktr2: [8, 4], ktCr: [-4, 20], ktT1: [-6, 20], ktT2: [-6, 20], ktO1: [-24, -2], ktO2: [10, -4] },
    dados: ["ktC", "ktTc", "ktr1", "ktr2"],
    datos: [],
    base: [["ktr1", "ktr2"]],
    circulos: [{ c: "ktC", r: R }],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_TANGENCIAS = {
  "tangentes-circunferencia-punto-recta": tangentesCircunferenciaPuntoRecta(),
} satisfies Record<string, Construccion>;
