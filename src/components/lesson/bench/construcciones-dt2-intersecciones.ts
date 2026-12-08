import type { Construccion, Nota, Op, P } from "./construcciones-datos";

/**
 * Dibujo Técnico 2º Bachillerato, tema 8 del libro (Donostiarra): intersección de dos planos oblicuos (§3, Fig. 3).
 * Las trazas de los planos son datos; la recta intersección, resultado en grueso.
 */

export const ETIQUETAS_DT2_INTERSECCIONES: Record<string, string> = {
  ipL1: "", ipL2: "", ipNa: "", ipNb: "", ipA1: "α₁", ipA2: "α₂", ipB1: "β₁", ipB2: "β₂",
  ipH1: "H'", ipH2: "H''", ipV2: "V''", ipV1: "V'",
};

function dosPlanos(): Construccion {
  /* planos x = n + a·alejamiento + b·cota; dibujo con la L.T. en y = 180 */
  const A = { n: 10, a: 1.2, b: 0.6 }, B = { n: 250, a: -0.6, b: -1.2 };
  const s = 0.85, X0 = 160, Y0 = 180;
  const ph = (x: number, al: number): P => [X0 + s * x, Y0 + s * al];
  const pv = (x: number, co: number): P => [X0 + s * x, Y0 - s * co];
  const alH = (B.n - A.n) / (A.a - B.a), coV = (B.n - A.n) / (A.b - B.b);
  const xH = A.n + A.a * alH, xV = A.n + A.b * coV;
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  add({ k: "marca", p: "ipH1" }, { title: "Trazas horizontales", text: "El plano horizontal corta a $\\alpha$ y a $\\beta$ según $\\alpha_1$ y $\\beta_1$: su corte es la traza horizontal $H'$ de la intersección." });
  add({ k: "perp", recta: ["ipL1", "ipL2"], punto: "ipH1", traza: ["ipH1", "ipH2"] }, { title: "Referencia de H", text: "$H$ está en el plano horizontal (cota nula): su proyección vertical $H''$ está en la L.T. Se baja la perpendicular desde $H'$.", fact: "90°" });
  add({ k: "marca", p: "ipH2" });
  add({ k: "marca", p: "ipV2" }, { title: "Trazas verticales", text: "Lo mismo con el plano vertical: $\\alpha_2$ y $\\beta_2$ se cortan en $V''$." });
  add({ k: "perp", recta: ["ipL1", "ipL2"], punto: "ipV2", traza: ["ipV2", "ipV1"] }, { title: "Referencia de V", text: "$V$ tiene alejamiento nulo: $V'$ está en la L.T.", fact: "90°" });
  add({ k: "marca", p: "ipV1" });
  add({ k: "lados", pts: ["ipH1", "ipV1"] }, { title: "Proyección horizontal", text: "$i'$ une $H'$ con $V'$." });
  add({ k: "lados", pts: ["ipH2", "ipV2"] }, { title: "Proyección vertical", text: "$i''$ une $H''$ con $V''$. La recta $i$ es la **intersección** de los dos planos." });
  return {
    titulo: "Intersección de dos planos oblicuos",
    intro: "Se conocen las trazas de dos planos oblicuos $\\alpha$ y $\\beta$. Su intersección es una recta: se hallan sus trazas **cortando las trazas del mismo nombre**.",
    pts: {
      ipL1: [40, Y0], ipL2: [560, Y0], ipNa: pv(A.n, 0), ipNb: pv(B.n, 0),
      ipA1: ph(A.n + A.a * 165, 165), ipA2: pv(A.n + A.b * 150, 150), ipB1: ph(B.n + B.a * 165, 165), ipB2: pv(B.n + B.b * 150, 150),
      ipH1: ph(xH, alH), ipH2: pv(xH, 0), ipV2: pv(xV, coV), ipV1: ph(xV, 0),
    },
    rotulos: { ipA1: [8, 4], ipA2: [8, -4], ipB1: [-24, 4], ipB2: [-24, -4], ipH1: [10, 4], ipH2: [8, -8], ipV2: [12, 10], ipV1: [-8, 18] },
    soloRotulo: ["ipA1", "ipA2", "ipB1", "ipB2"],
    dados: ["ipA1", "ipA2", "ipB1", "ipB2"],
    datos: [],
    base: [["ipL1", "ipL2"], ["ipNa", "ipA1"], ["ipNa", "ipA2"], ["ipNb", "ipB1"], ["ipNb", "ipB2"]],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_INTERSECCIONES = {
  "interseccion-planos-oblicuos": dosPlanos(),
} satisfies Record<string, Construccion>;
