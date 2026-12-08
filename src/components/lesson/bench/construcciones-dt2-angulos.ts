import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 10 del libro (Donostiarra): ángulo de un plano con el plano horizontal por su
 * línea de máxima pendiente (§26, Fig. 34). Las trazas son datos; la recta que da el ángulo, en grueso.
 */

export const ETIQUETAS_DT2_ANGULOS: Record<string, string> = {
  apL1: "", apL2: "", apN: "N", apA1: "α₁", apA2: "α₂", apV1: "V'", apV2: "V''", apH1: "H'", apV0: "V₀",
};

function anguloPlanoH(): Construccion {
  const n = 40, a = 1.1, b = 0.9;
  const X0 = 100, Y0 = 190;
  const P1 = (x: number, al: number): P => [X0 + x, Y0 + al];
  const P2 = (x: number, co: number): P => [X0 + x, Y0 - co];
  const N = P1(n, 0), A1 = P1(n + a * 150, 150), A2 = P2(n + b * 155, 155);
  const xV = 150, coV = (xV - n) / b;
  const V1 = P1(xV, 0), V2 = P2(xV, coV);
  const d = Math.hypot(A1[0] - N[0], A1[1] - N[1]);
  const u: P = [(A1[0] - N[0]) / d, (A1[1] - N[1]) / d];
  const t = (V1[0] - N[0]) * u[0] + (V1[1] - N[1]) * u[1];
  const H1: P = [N[0] + t * u[0], N[1] + t * u[1]];
  const V0: P = [V1[0] + coV * u[0], V1[1] + coV * u[1]];
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "perp", recta: ["apN", "apA1"], punto: "apV1", traza: ["apV1", "apH1"] }, { title: "Línea de máxima pendiente", text: "Su proyección horizontal es perpendicular a $\\alpha_1$. Desde $V'$, en la L.T., se baja la perpendicular a $\\alpha_1$.", fact: "90°" });
  add({ k: "marca", p: "apH1" }, { title: "Traza H", text: "Corta a $\\alpha_1$ en $H'$, traza horizontal de la l.m.p." });
  add({ k: "perp", recta: ["apL1", "apL2"], punto: "apV1", traza: ["apV1", "apV2"] }, { title: "Traza V", text: "La traza vertical de la l.m.p. está sobre $V'$, en $\\alpha_2$: $V''$.", fact: "90°" });
  add({ k: "marca", p: "apV2" });
  add({ k: "medir", de: "apV1", a: "apV2" }, { title: "La cota de V", text: "Se toma con el compás la cota $V'V''$." });
  add({ k: "perp", recta: ["apH1", "apV1"], punto: "apV1", traza: ["apV1", "apV0"] }, { title: "Abatimiento del triángulo", text: "El triángulo $H\\,V'V$ se abate sobre el horizontal girando alrededor de $r'$: en $V'$, la perpendicular a $r'$.", fact: "90°" });
  add({ k: "arco", c: "apV1", hacia: "apV0", ang: [-12, 12] }, { title: "Se lleva la cota", text: "Sobre ella se lleva la cota: $V_0$." });
  add({ k: "marca", p: "apV0" });
  add({ k: "lados", pts: ["apH1", "apV0"] }, { title: "El ángulo", text: "El ángulo en $H'$ entre $r'$ y $H'V_0$ es el **ángulo del plano con el horizontal**." });
  return {
    titulo: "Ángulo de un plano con el plano horizontal",
    intro: "Se conocen las trazas del plano $\\alpha$. El ángulo que forma con el horizontal es el de su **línea de máxima pendiente**. Se elige su traza vertical $V$ con $V'$ en la L.T.",
    pts: { apL1: [40, Y0], apL2: [560, Y0], apN: N, apA1: A1, apA2: A2, apV1: V1, apV2: V2, apH1: H1, apV0: V0 },
    rotulos: { apN: [-16, 18], apA1: [8, 4], apA2: [8, -4], apV1: [8, -8], apV2: [10, -4], apH1: [-22, 4], apV0: [8, 8] },
    soloRotulo: ["apA1", "apA2"],
    dados: ["apN", "apA1", "apA2", "apV1"],
    datos: [],
    base: [["apL1", "apL2"], ["apN", "apA1"], ["apN", "apA2"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_ANGULOS = {
  "angulo-plano-horizontal": anguloPlanoH(),
} satisfies Record<string, Construccion>;
