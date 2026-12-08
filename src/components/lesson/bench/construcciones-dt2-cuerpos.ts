import type { Construccion, Nota, Op, P } from "./construcciones-datos";
import { conLibres } from "./construcciones-libres";

/**
 * Dibujo Técnico 2º Bachillerato, tema 6: cuerpos en diédrico (RD 243/2022).
 * Tres prácticas sobre la misma pirámide recta de base cuadrada (girada 30°, altura 130): su alzado, su sección por
 * un plano proyectante vertical y su desarrollo. Lápices: referencias finas; aristas y resultados en grueso.
 */

export const ETIQUETAS_DT2_CUERPOS: Record<string, string> = {
  /* pirámide (planta y alzado) */
  wlt0: "", wlt: "LT", wA: "A'", wB: "B'", wC: "C'", wD: "D'", wV: "V'", wA0: "A''", wB0: "B''", wC0: "C''", wD0: "D''", wV0: "", wVv: "V''",
  /* sección */
  wN: "", wvt: "vα", wht: "hα", ws1: "1''", ws2: "2''", ws3: "3''", ws4: "4''", wp1: "1'", wp2: "2'", wp3: "3'", wp4: "4'",
  /* desarrollo */
  xdV: "V", xdA: "A", xdB: "B", xdC: "C", xdD: "D", xdA2: "A",
};

function lista() {
  const ops: Op[] = [];
  const notas: Record<number, Nota> = {};
  const add = (op: Op, nota?: Nota) => { if (nota) notas[ops.length] = nota; ops.push(op); };
  return { ops, notas, add };
}

const rad = (d: number) => (d * Math.PI) / 180;
const LT = 170;
const CEN: P = [250, 285];
const R = 65;
const H = 130;
const ANG = { A: 30, B: 120, C: 210, D: 300 };
/** Vértices de la base en planta (y hacia abajo = delante). D, detrás a la derecha, da la arista oculta en alzado. */
const BASE: Record<"A" | "B" | "C" | "D", P> = {
  A: [CEN[0] + R * Math.cos(rad(ANG.A)), CEN[1] + R * Math.sin(rad(ANG.A))],
  B: [CEN[0] + R * Math.cos(rad(ANG.B)), CEN[1] + R * Math.sin(rad(ANG.B))],
  C: [CEN[0] + R * Math.cos(rad(ANG.C)), CEN[1] + R * Math.sin(rad(ANG.C))],
  D: [CEN[0] + R * Math.cos(rad(ANG.D)), CEN[1] + R * Math.sin(rad(ANG.D))],
};
const VV: P = [CEN[0], LT - H];
const PLANTA_PTS = { wlt0: [40, LT] as P, wlt: [560, LT] as P, wA: BASE.A, wB: BASE.B, wC: BASE.C, wD: BASE.D, wV: CEN };
const PLANTA_BASE: [string, string][] = [["wlt0", "wlt"], ["wA", "wB"], ["wB", "wC"], ["wC", "wD"], ["wD", "wA"], ["wV", "wA"], ["wV", "wB"], ["wV", "wC"], ["wV", "wD"]];
const ROT_PLANTA: Record<string, [number, number]> = { wA: [8, 10], wB: [-20, 14], wC: [-22, -2], wD: [8, -6], wV: [8, 16], wlt: [6, 4] };

/* ───────────── Alzado de la pirámide ───────────── */

function alzado(): Construccion {
  const { ops, notas, add } = lista();
  const L = ["A", "B", "C", "D"] as const;
  L.forEach((k, i) => {
    add({ k: "perp", recta: ["wlt0", "wlt"], punto: `w${k}`, traza: [`w${k}`, `w${k}0`] }, i === 0 ? { title: "Líneas de referencia", text: "La base está apoyada en el plano horizontal: su alzado está **sobre la LT**. Por cada vértice de la planta se traza la perpendicular a la LT.", fact: "90°" } : undefined);
    add({ k: "marca", p: `w${k}0` });
  });
  add({ k: "perp", recta: ["wlt0", "wlt"], punto: "wV", traza: ["wV", "wVv"] }, { title: "Referencia del vértice", text: "El vértice está sobre el **centro** de la base: su referencia sale de $V'$.", fact: "90°" });
  add({ k: "marca", p: "wV0" });
  add({ k: "medir", de: "wh1", a: "wh2" }, { title: "La altura", text: "En el alzado la altura se ve en **verdadera magnitud**. Se toma con el compás." });
  add({ k: "arco", c: "wV0", hacia: "wVv", ang: [-10, 10] }, { title: "V''", text: "Se lleva la altura desde la LT sobre la referencia: $V''$." });
  add({ k: "marca", p: "wVv" });
  add({ k: "lados", pts: ["wC0", "wVv"] }, { title: "Aristas vistas", text: "Se unen con $V''$ los vértices de la base. $C''V''$ y $A''V''$ son el **contorno**." });
  add({ k: "lados", pts: ["wB0", "wVv"] }, { title: "Arista de delante", text: "$B$ está **delante** (más alejado del plano vertical): su arista se ve." });
  add({ k: "lados", pts: ["wA0", "wVv"] });
  add({ k: "recta", a: "wD0", b: "wVv" }, { title: "Arista oculta", text: "$D$ está **detrás**: las caras de delante tapan su arista. Es **oculta** y en el examen se dibuja **discontinua** (aquí queda en trazo fino)." });
  return {
    titulo: "Alzado de una pirámide",
    intro: "Se conoce la planta de una pirámide recta de base cuadrada, apoyada en el plano horizontal, y su altura $h$. Se dibuja el **alzado** y se decide qué aristas son **vistas** y cuáles **ocultas**.",
    pts: { ...PLANTA_PTS, wA0: [BASE.A[0], LT], wB0: [BASE.B[0], LT], wC0: [BASE.C[0], LT], wD0: [BASE.D[0], LT], wV0: [CEN[0], LT], wVv: VV, wh1: [24, 40], wh2: [24 + H, 40] },
    rotulos: { ...ROT_PLANTA, wA0: [2, 16], wB0: [-6, 16], wC0: [-14, 16], wD0: [2, 16], wVv: [8, -4] },
    soloRotulo: ["wlt"],
    dados: ["wlt", "wA", "wB", "wC", "wD", "wV", "wh1", "wh2"],
    datos: [{ a: "wh1", b: "wh2", nombre: "h", color: "ambar" }],
    base: PLANTA_BASE,
    suave: [["wV", "wA"], ["wV", "wB"], ["wV", "wC"], ["wV", "wD"]],
    ops,
    notas,
  };
}

/* ───────────── Sección por un plano proyectante vertical ───────────── */

function seccion(): Construccion {
  const N: P = [380, LT];
  const VT: P = [110, LT - 0.5 * (380 - 110)];
  /* corte de v_α con cada arista lateral del alzado: s es la fracción recorrida desde la base hacia V */
  const s = (x: number) => (0.5 * (380 - x)) / (H + 0.5 * (CEN[0] - x));
  const pts: Record<string, P> = { ...PLANTA_PTS, wA0: [BASE.A[0], LT], wB0: [BASE.B[0], LT], wC0: [BASE.C[0], LT], wD0: [BASE.D[0], LT], wVv: VV, wN: N, wvt: VT, wht: [N[0], 350] };
  (["A", "B", "C", "D"] as const).forEach((k, i) => {
    const B = BASE[k];
    const f = s(B[0]);
    pts[`ws${i + 1}`] = [B[0] + f * (CEN[0] - B[0]), LT - H * f];
    pts[`wp${i + 1}`] = [B[0] + f * (CEN[0] - B[0]), B[1] + f * (CEN[1] - B[1])];
  });
  const { ops, notas, add } = lista();
  [1, 2, 3, 4].forEach((i) => {
    add({ k: "marca", p: `ws${i}` }, i === 1 ? { title: "Cortes en el alzado", text: "El plano es **proyectante vertical**: en el alzado se ve como la recta $v_\\alpha$. Sus cortes con las aristas laterales, $1''$ a $4''$, se leen directamente." } : undefined);
  });
  [1, 2, 3, 4].forEach((i) => {
    add({ k: "perp", recta: ["wlt0", "wlt"], punto: `ws${i}`, traza: [`ws${i}`, `wp${i}`] }, i === 1 ? { title: "Se bajan a la planta", text: "Cada punto se baja por su línea de referencia hasta la **misma arista** en la planta: $1''$ está en la arista $AV$, así que $1'$ está en $A'V'$.", fact: "90°" } : undefined);
    add({ k: "marca", p: `wp${i}` });
  });
  add({ k: "lados", pts: ["wp1", "wp2", "wp3", "wp4"] }, { title: "La sección en planta", text: "Se unen los puntos en el orden de las caras: $1'2'3'4'$ es la **planta de la sección**. Su verdadera forma se obtendría abatiendo el plano." });
  return {
    titulo: "Sección de una pirámide por un plano proyectante",
    intro: "La pirámide de la práctica anterior se corta con un plano **proyectante vertical** $\\alpha$ (perpendicular al plano vertical). Se busca la sección en las dos proyecciones.",
    pts,
    rotulos: { ...ROT_PLANTA, wA0: [2, 16], wB0: [-6, 16], wC0: [-14, 16], wD0: [2, 16], wVv: [8, -4], wvt: [-22, 0], wht: [6, 4], ws1: [8, 6], ws2: [-6, -10], ws3: [-22, -6], ws4: [6, -10], wp1: [8, 4], wp2: [-20, 10], wp3: [-22, -2], wp4: [6, -8] },
    soloRotulo: ["wlt", "wvt", "wht"],
    dados: ["wlt", "wA", "wB", "wC", "wD", "wV", "wVv", "wvt", "wht"],
    datos: [],
    base: [...PLANTA_BASE, ["wA0", "wVv"], ["wB0", "wVv"], ["wC0", "wVv"], ["wD0", "wVv"], ["wN", "wvt"], ["wN", "wht"]],
    suave: [["wV", "wA"], ["wV", "wB"], ["wV", "wC"], ["wV", "wD"], ["wD0", "wVv"]],
    ops,
    notas,
  };
}

/* ───────────── Desarrollo de la pirámide ───────────── */

const DES = (() => {
  const g = Math.hypot(R, H); // arista lateral en verdadera magnitud
  const l = R * Math.SQRT2; // lado de la base
  const V: P = [300, 40];
  const da = 2 * Math.asin(l / (2 * g));
  /** Ángulo (en grados) del vértice A por defecto: el desarrollo queda centrado bajo V. */
  const a0 = ((-Math.PI / 2 - 2 * da) * 180) / Math.PI;
  return { g, l, V, da, a0, holgura: 18 };
})();

/** `e.xdA`: el primer vértice que ha tocado el alumno sobre el arco (por defecto, el que centra el desarrollo). */
function desarrollo(e: Record<string, P> = {}): Construccion {
  const { g, l, V, da, holgura } = DES;
  const a0 = e.xdA ? Math.atan2(-(e.xdA[1] - V[1]), e.xdA[0] - V[0]) : (DES.a0 * Math.PI) / 180;
  const P_ = (i: number): P => [V[0] + g * Math.cos(a0 + i * da), V[1] - g * Math.sin(a0 + i * da)];
  const { ops, notas, add } = lista();
  add({ k: "medir", de: "xdg1", a: "xdg2" }, { title: "La arista lateral", text: "Las caras son triángulos isósceles de lados iguales a la **arista lateral** en verdadera magnitud, $g = \\sqrt{r^2 + h^2}$. Se toma $g$." });
  // Arco fijo (no depende de A): cubre todos los sitios donde se puede tomar A y los cuatro lados que siguen.
  add({ k: "arco", c: "xdV", hacia: "xdA", abs: [DES.a0 - holgura - 4, DES.a0 + (4 * da * 180) / Math.PI + holgura + 4] }, { title: "Arco de radio g", text: "Con centro en $V$ y radio $g$ se traza un arco amplio: todos los vértices de la base caen en él." });
  add({ k: "marca", p: "xdA", libre: true }, { title: "Primer vértice", text: "En el arco se elige un punto cualquiera $A$: el desarrollo empieza en él." });
  add({ k: "medir", de: "xdl1", a: "xdl2" }, { title: "El lado de la base", text: "Se toma el lado $l$ de la base, que está en verdadera magnitud en la planta." });
  (["B", "C", "D", "A2"] as const).forEach((k, i) => {
    const prev = ["xdA", "xdB", "xdC", "xdD"][i];
    add({ k: "arco", c: prev, hacia: `xd${k}`, ang: [-10, 10] }, i === 0 ? { title: "Se llevan los lados", text: "Desde $A$ se lleva $l$ sobre el arco: $B$. Desde $B$, $C$; y así las cuatro caras, hasta volver a $A$." } : undefined);
    add({ k: "marca", p: `xd${k}` });
  });
  add({ k: "recta", a: "xdV", b: "xdB" }, { title: "Pliegues", text: "Las aristas $VB$, $VC$ y $VD$ son los **pliegues**." });
  add({ k: "recta", a: "xdV", b: "xdC" });
  add({ k: "recta", a: "xdV", b: "xdD" });
  add({ k: "lados", pts: ["xdV", "xdA", "xdB", "xdC", "xdD", "xdA2"] }, { title: "El desarrollo", text: "Se repasa el contorno: el **desarrollo lateral** de la pirámide. Falta añadir la base cuadrada sobre uno de los lados." });
  return {
    titulo: "Desarrollo de una pirámide",
    intro: "Desarrollo lateral de la pirámide recta de base cuadrada de las prácticas anteriores. Se conocen la arista lateral $g$ en verdadera magnitud y el lado $l$ de la base.",
    pts: { xdV: V, xdA: P_(0), xdB: P_(1), xdC: P_(2), xdD: P_(3), xdA2: P_(4), xdg1: [24, 40], xdg2: [24 + g, 40], xdl1: [24, 70], xdl2: [24 + l, 70] },
    rotulos: { xdV: [8, -6], xdA: [-16, 4], xdB: [-14, 14], xdC: [-4, 18], xdD: [6, 14], xdA2: [8, 4] },
    dados: ["xdV", "xdg1", "xdg2", "xdl1", "xdl2"],
    datos: [{ a: "xdg1", b: "xdg2", nombre: "g", color: "ambar" }, { a: "xdl1", b: "xdl2", nombre: "l", color: "azul" }],
    ops,
    notas,
  };
}

export const CONSTRUCCIONES_DT2_CUERPOS = {
  "piramide-alzado": alzado(),
  "piramide-seccion": seccion(),
  "piramide-desarrollo": conLibres(desarrollo, { xdA: { k: "arco", c: DES.V, r: DES.g, desde: DES.a0 - DES.holgura, hasta: DES.a0 + DES.holgura } }),
} satisfies Record<string, Construccion>;
