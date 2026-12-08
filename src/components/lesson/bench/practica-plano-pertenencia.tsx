"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactElement } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";
import { conAyuda, GuiaFallo, referencia, useFallos } from "./ayuda-fallos";

/**
 * Práctica de la pertenencia a un plano. El plano α está dado por sus trazas (N en la L.T.).
 *  1. Recta contenida en el plano: dada r', se colocan sus trazas H y V (sobre las trazas del plano) y se ve r''.
 *  2. Punto en el plano: dada P', se halla P'' con la horizontal del plano que pasa por P.
 */

const LT_Y = 190;
const N: Pt = [250, LT_Y];
/** Pendientes de las trazas del plano: α₁ baja a la derecha, α₂ sube a la derecha. */
const PEND1 = 0.6;
const PEND2 = 0.7;
const alfa1 = (x: number) => LT_Y + PEND1 * (x - N[0]);
const alfa2 = (x: number) => LT_Y - PEND2 * (x - N[0]);
const ACOGE = 12;
const GRAB = 20;
const X_FIN = 500;

type Asa = {
  k: string;
  nombre: string;
  color: string;
  objetivo: Pt;
  ayuda: string;
  /** Guía que se enseña tras varios fallos (por defecto, la línea de referencia que pasa por el objetivo). */
  guias?: [Pt, Pt][];
  /** Traza «elástica»: mientras se arrastra (y una vez puesta) se dibuja la línea desde este punto hasta la pieza. */
  desde?: Pt;
  /** La pieza vale en cualquier punto de esta semirrecta (desde `a`, a partir de la distancia `min`), no solo en el objetivo. */
  enRecta?: { a: Pt; b: Pt; min: number };
};

/** Recta que pasa por a y b, prolongada entre x = x0 y x = x1. */
const recta = (a: Pt, b: Pt, x0 = 40, x1 = 590): [Pt, Pt] => {
  const m = (b[1] - a[1]) / (b[0] - a[0]);
  return [[x0, a[1] + m * (x0 - a[0])], [x1, a[1] + m * (x1 - a[0])]];
};
const horizontal = (y: number, x0 = 40, x1 = 590): [Pt, Pt] => [[x0, y], [x1, y]];
const ALFA1: [Pt, Pt] = [N, [560, alfa1(560)]];
const ALFA2: [Pt, Pt] = [N, [480, alfa2(480)]];

/** Punto de la semirrecta a → b más cercano a q, su distancia a q y su distancia `t` desde a. */
const sobreRecta = (q: Pt, a: Pt, b: Pt): { p: Pt; d: number; t: number } => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u: Pt = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  const t = (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1];
  const p: Pt = [a[0] + u[0] * t, a[1] + u[1] * t];
  return { p, d: Math.hypot(q[0] - p[0], q[1] - p[1]), t };
};
type Tarea = { n: string; pide: string; sinPlano?: boolean; asas: Asa[]; fondo: (puestas: Record<string, boolean>) => ReactElement; ok: string };

const rPlanta = (x: number) => 244 - 0.6 * (x - 340);
const rVert = (x: number) => LT_Y + ((alfa2(430) - LT_Y) / 90) * (x - 340);

const P_PLANTA: Pt = [450, 270];
const xVh = P_PLANTA[0] + (LT_Y - P_PLANTA[1]) / PEND1;
const yHor = alfa2(xVh);

const txt = (x: number, y: number, t: string, color: string, size = 13, anchor: "start" | "end" | "middle" = "start") => (
  <text x={x} y={y} fontSize={size} fontWeight="700" fill={color} textAnchor={anchor} fontFamily={SANS}>{t}</text>
);

const planoBase = (
  <g>
    <line x1={N[0]} y1={N[1]} x2={X_FIN} y2={alfa1(X_FIN)} stroke={AMBAR} strokeWidth="2" />
    <line x1={N[0]} y1={N[1]} x2={450} y2={alfa2(450)} stroke={AZUL} strokeWidth="2" />
    {txt(X_FIN + 4, alfa1(X_FIN) + 4, "α₁", AMBAR, 14)}
    {txt(454, alfa2(450) + 4, "α₂", AZUL, 14)}
    <circle cx={N[0]} cy={N[1]} r="4" fill={INK} />
    {txt(N[0] - 8, N[1] - 8, "N", INK, 12, "end")}
  </g>
);

const TAREAS_I: Tarea[] = [
  {
    n: "r",
    pide: "recta r contenida en el plano α (dada r′)",
    asas: [
      { k: "Hp", nombre: "H′", color: AMBAR, objetivo: [340, rPlanta(340)], ayuda: "H′ es donde r′ corta a la traza horizontal α₁: la traza horizontal de la recta está sobre la del plano.", guias: [[[300, rPlanta(300)], [470, rPlanta(470)]], ALFA1] },
      { k: "Hv", nombre: "H″", color: AZUL, objetivo: [340, LT_Y], ayuda: "H″ está en la L.T., en la misma perpendicular que H′." },
      { k: "Vp", nombre: "V′", color: AMBAR, objetivo: [430, LT_Y], ayuda: "V′ está en la L.T., donde r′ la corta.", guias: [[[300, rPlanta(300)], [470, rPlanta(470)]]] },
      { k: "Vv", nombre: "V″", color: AZUL, objetivo: [430, alfa2(430)], ayuda: "V″ va sobre la traza vertical α₂ del plano, en la misma perpendicular que V′.", guias: [referencia(430), ALFA2] },
    ],
    fondo: (p) => (
      <g>
        <line x1="300" y1={rPlanta(300)} x2="470" y2={rPlanta(470)} stroke={AMBAR} strokeWidth="1.8" />
        {txt(472, rPlanta(470) + 14, "r′", AMBAR, 14)}
        {p.Hv && p.Vv ? (
          <g>
            <line x1="320" y1={rVert(320)} x2="450" y2={rVert(450)} stroke={AZUL} strokeWidth="1.8" />
            {txt(446, rVert(450) - 6, "r″", AZUL, 14)}
          </g>
        ) : null}
      </g>
    ),
    ok: "r está en α porque sus trazas están sobre las trazas del plano del mismo nombre: H sobre α₁ y V sobre α₂. Así r″ pasa por H″ y V″.",
  },
  {
    n: "P",
    pide: "punto P del plano α (dada P′), con la horizontal del plano",
    asas: [
      { k: "Vp", nombre: "V′", color: AMBAR, objetivo: [xVh, LT_Y], ayuda: "La horizontal del plano que pasa por P tiene h′ paralela a α₁; V′ es donde h′ corta a la L.T.", guias: [recta(P_PLANTA, [P_PLANTA[0] + 10, P_PLANTA[1] + PEND1 * 10], 300, 520)] },
      { k: "Vv", nombre: "V″", color: AZUL, objetivo: [xVh, yHor], ayuda: "V″ va sobre la traza vertical α₂, en la misma perpendicular que V′.", guias: [referencia(xVh), ALFA2] },
      { k: "Pv", nombre: "P″", color: VERDE, objetivo: [P_PLANTA[0], yHor], ayuda: "h″ es paralela a la L.T. por V″: P″ está sobre ella, en la misma perpendicular que P′.", guias: [horizontal(yHor, xVh, 560), referencia(P_PLANTA[0])] },
    ],
    fondo: (p) => (
      <g>
        <line x1="300" y1={P_PLANTA[1] + PEND1 * (300 - P_PLANTA[0])} x2="520" y2={P_PLANTA[1] + PEND1 * (520 - P_PLANTA[0])} stroke={AMBAR} strokeWidth="1.2" strokeDasharray="6 4" />
        {txt(522, P_PLANTA[1] + PEND1 * (520 - P_PLANTA[0]) + 4, "h′", AMBAR, 13)}
        <circle cx={P_PLANTA[0]} cy={P_PLANTA[1]} r="4.5" fill={AMBAR} />
        {txt(P_PLANTA[0] + 8, P_PLANTA[1] + 14, "P′", AMBAR, 13)}
        {p.Vv ? <line x1={xVh} y1={yHor} x2={P_PLANTA[0] + 40} y2={yHor} stroke={AZUL} strokeWidth="1.2" strokeDasharray="6 4" /> : null}
        {p.Pv ? <line x1={P_PLANTA[0]} y1={yHor} x2={P_PLANTA[0]} y2={P_PLANTA[1]} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.6" /> : null}
      </g>
    ),
    ok: "P″ está en la horizontal del plano: h′ es paralela a α₁, h″ es paralela a la L.T. y pasa por V″ (sobre α₂). Así P′ y P″ están en la misma perpendicular y P pertenece a α.",
  },
];


/* ───── Rectas notables del plano: frontal, línea de máxima pendiente y de máxima inclinación ───── */

const Q_PLANTA: Pt = [450, 270];
const Q_VERT: Pt = [450, alfa2(xVh)];
/** Pie de la perpendicular desde q a la recta que pasa por N con pendiente m (y = LT_Y + m (x - N)). */
const pie = (q: Pt, m: number): Pt => {
  const ux = 1 / Math.hypot(1, m);
  const uy = m / Math.hypot(1, m);
  const t = (q[0] - N[0]) * ux + (q[1] - N[1]) * uy;
  return [N[0] + t * ux, N[1] + t * uy];
};
const PIE_LMP = pie(Q_PLANTA, PEND1);
const PIE_LMI = pie(Q_VERT, -PEND2);
const A_FRONTAL = 60;
const X_FRONTAL = N[0] + A_FRONTAL / PEND1;
const F_PLANTA: Pt = [450, LT_Y + A_FRONTAL];
const frontalV = (x: number) => LT_Y - PEND2 * (x - X_FRONTAL);

const puntosQ = (conPlanta: boolean, conVert: boolean) => (
  <g>
    {conPlanta ? (
      <g>
        <circle cx={Q_PLANTA[0]} cy={Q_PLANTA[1]} r="4.5" fill={AMBAR} />
        {txt(Q_PLANTA[0] + 8, Q_PLANTA[1] + 14, "Q′", AMBAR, 13)}
      </g>
    ) : null}
    {conVert ? (
      <g>
        <circle cx={Q_VERT[0]} cy={Q_VERT[1]} r="4.5" fill={AZUL} />
        {txt(Q_VERT[0] + 8, Q_VERT[1] - 6, "Q″", AZUL, 13)}
      </g>
    ) : null}
  </g>
);

const segmento = (a: Pt, b: Pt, color: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth="1.8" />;

const TAREAS_II: Tarea[] = [
  {
    n: "f",
    pide: "frontal del plano α a 60 de alejamiento",
    asas: [
      { k: "Hp", nombre: "H′", color: AMBAR, objetivo: [X_FRONTAL, LT_Y + A_FRONTAL], ayuda: "f′ es paralela a la L.T. a 60 de ella; H′ es donde f′ corta a la traza horizontal α₁.", guias: [horizontal(F_PLANTA[1], 250, 540), ALFA1] },
      { k: "Hv", nombre: "H″", color: AZUL, objetivo: [X_FRONTAL, LT_Y], ayuda: "H″ está en la L.T., en la misma perpendicular que H′." },
      { k: "Fv", nombre: "F″", color: VERDE, objetivo: [F_PLANTA[0], frontalV(F_PLANTA[0])], ayuda: "f″ es paralela a α₂ y pasa por H″; F″ va sobre ella, en la misma perpendicular que F′.", guias: [[[X_FRONTAL, LT_Y], [540, frontalV(540)]], referencia(F_PLANTA[0])] },
    ],
    fondo: (p) => (
      <g>
        <line x1="300" y1={F_PLANTA[1]} x2="520" y2={F_PLANTA[1]} stroke={AMBAR} strokeWidth="1.8" />
        {txt(522, F_PLANTA[1] + 4, "f′", AMBAR, 13)}
        <circle cx={F_PLANTA[0]} cy={F_PLANTA[1]} r="4.5" fill={AMBAR} />
        {txt(F_PLANTA[0] + 8, F_PLANTA[1] + 14, "F′", AMBAR, 13)}
        {p.Hv && p.Fv ? (
          <g>
            <line x1={X_FRONTAL} y1={LT_Y} x2="520" y2={frontalV(520)} stroke={AZUL} strokeWidth="1.8" />
            {txt(500, frontalV(520) - 8, "f″", AZUL, 13)}
          </g>
        ) : null}
      </g>
    ),
    ok: "Las frontales de un plano son paralelas a su traza vertical en el alzado (f″ ∥ α₂) y paralelas a la L.T. en la planta (f′), a la distancia de su alejamiento.",
  },
  {
    n: "lmp",
    pide: "línea de máxima pendiente del plano α por Q",
    asas: [
      { k: "Hp", nombre: "H′", color: AMBAR, objetivo: PIE_LMP, ayuda: "La línea de máxima pendiente es perpendicular a las horizontales del plano: l′ ⟂ α₁. H′ es el pie de la perpendicular a α₁ desde Q′.", guias: [[Q_PLANTA, [PIE_LMP[0] - (Q_PLANTA[0] - PIE_LMP[0]) * 0.3, PIE_LMP[1] - (Q_PLANTA[1] - PIE_LMP[1]) * 0.3]], ALFA1] },
      { k: "Hv", nombre: "H″", color: AZUL, objetivo: [PIE_LMP[0], LT_Y], ayuda: "H está en el plano horizontal: H″ va en la L.T., en la misma perpendicular que H′." },
    ],
    fondo: (p) => (
      <g>
        {puntosQ(true, true)}
        {p.Hp && p.Hv ? (
          <g>
            {segmento(PIE_LMP, Q_PLANTA, AMBAR)}
            {segmento([PIE_LMP[0], LT_Y], Q_VERT, AZUL)}
            {txt(Q_PLANTA[0] + 12, (Q_PLANTA[1] + PIE_LMP[1]) / 2 + 12, "l′", AMBAR, 13)}
            {txt(Q_VERT[0] + 12, (Q_VERT[1] + LT_Y) / 2, "l″", AZUL, 13)}
          </g>
        ) : null}
      </g>
    ),
    ok: "La línea de máxima pendiente forma el mayor ángulo con el plano horizontal: l′ es perpendicular a α₁ y l″ une H″ con Q″.",
  },
  {
    n: "lmi",
    pide: "línea de máxima inclinación del plano α por Q",
    asas: [
      { k: "Vv", nombre: "V″", color: AZUL, objetivo: PIE_LMI, ayuda: "La línea de máxima inclinación es perpendicular a las frontales del plano: l″ ⟂ α₂. V″ es el pie de la perpendicular a α₂ desde Q″.", guias: [[Q_VERT, [PIE_LMI[0] - (Q_VERT[0] - PIE_LMI[0]) * 0.3, PIE_LMI[1] - (Q_VERT[1] - PIE_LMI[1]) * 0.3]], ALFA2] },
      { k: "Vp", nombre: "V′", color: AMBAR, objetivo: [PIE_LMI[0], LT_Y], ayuda: "V está en el plano vertical: V′ va en la L.T., en la misma perpendicular que V″." },
    ],
    fondo: (p) => (
      <g>
        {puntosQ(true, true)}
        {p.Vv && p.Vp ? (
          <g>
            {segmento(PIE_LMI, Q_VERT, AZUL)}
            {segmento([PIE_LMI[0], LT_Y], Q_PLANTA, AMBAR)}
            {txt(Q_VERT[0] + 12, Q_VERT[1] - 22, "l″", AZUL, 13)}
            {txt(Q_PLANTA[0] + 12, Q_PLANTA[1] - 40, "l′", AMBAR, 13)}
          </g>
        ) : null}
      </g>
    ),
    ok: "La línea de máxima inclinación forma el mayor ángulo con el plano vertical: l″ es perpendicular a α₂ y l′ une V′ con Q′.",
  },
];


/* ───── Rectas de perfil y tercera proyección ───── */

const RX = 190;
const OX = 330;
const trazaPerfil = (
  <g>
    <line x1={OX} y1="52" x2={OX} y2="350" stroke={INK} strokeWidth="1.4" strokeDasharray="8 4" opacity="0.7" />
    {txt(OX + 6, 62, "β", INK, 14)}
    <circle cx={OX} cy={LT_Y} r="4" fill={INK} />
    {txt(OX - 8, LT_Y + 15, "O", INK, 12, "end")}
  </g>
);
const guia = (a: Pt, b: Pt) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.55" />;
const dot = (p: Pt, nombre: string, color: string, dy = -7) => (
  <g>
    <circle cx={p[0]} cy={p[1]} r="4.5" fill={color} />
    {txt(p[0] + 8, p[1] + dy, nombre, color, 13)}
  </g>
);

const A3_P: Pt = [RX, 250];
const A3_V: Pt = [RX, 140];
const A3_1: Pt = [OX + (A3_P[1] - LT_Y), A3_V[1]];

const HP: Pt = [RX, 300];
const VV: Pt = [RX, 80];
const AP: Pt = [RX, 250];
const H1: Pt = [OX + (HP[1] - LT_Y), LT_Y];
const V1: Pt = [OX, VV[1]];
const pendR1 = (H1[1] - V1[1]) / (H1[0] - V1[0]);
const A1: Pt = [OX + (AP[1] - LT_Y), V1[1] + pendR1 * (AP[1] - LT_Y)];

const TAREAS_III: Tarea[] = [
  {
    n: "A1",
    pide: "tercera proyección A₁ del punto A",
    sinPlano: true,
    asas: [{ k: "A1", nombre: "A₁", color: VERDE, objetivo: A3_1, ayuda: "A₁ está a la altura de la cota de A″ (guía horizontal) y a la derecha de β tanto como A′ está bajo la L.T.: el alejamiento se lleva con un arco de centro O hasta la L.T.", guias: [horizontal(A3_V[1], RX, OX + 160)] }],
    fondo: (p) => (
      <g>
        {trazaPerfil}
        <line x1={RX} y1="60" x2={RX} y2="340" stroke={INK} strokeWidth="1.2" opacity="0.6" />
        {dot(A3_V, "A″", AZUL)}
        {dot(A3_P, "A′", AMBAR, 14)}
        {guia(A3_V, [OX + 150, A3_V[1]])}
        {guia(A3_P, [OX, A3_P[1]])}
        <circle cx={OX} cy={A3_P[1]} r="3" fill={INK} opacity="0.6" />
        {p.A1 ? guia(A3_1, [A3_1[0], LT_Y]) : null}
      </g>
    ),
    ok: "A₁ tiene la cota de A″ y el alejamiento de A′: la cota se lleva con una paralela a la L.T. y el alejamiento con un arco de centro O hasta la L.T.",
  },
  {
    n: "r",
    pide: "recta de perfil dada por sus trazas, y el punto A",
    sinPlano: true,
    asas: [
      { k: "H1", nombre: "H₁", color: AMBAR, objetivo: H1, ayuda: "H está en el plano horizontal: su tercera proyección H₁ queda en la L.T., a la derecha de O tanto como H′ está bajo ella.", guias: [horizontal(LT_Y, OX, OX + 170)] },
      { k: "V1", nombre: "V₁", color: AZUL, objetivo: V1, ayuda: "V está en el plano vertical: V₁ queda en la traza β, a la altura de V″.", guias: [horizontal(VV[1], RX, OX + 40)] },
      { k: "A1", nombre: "A₁", color: VERDE, objetivo: A1, ayuda: "A₁ está sobre r₁ (la recta que une V₁ con H₁), a la derecha de β tanto como A′ está bajo la L.T.", guias: [[V1, H1]] },
      { k: "Av", nombre: "A″", color: AZUL, objetivo: [RX, A1[1]], ayuda: "A″ está en la perpendicular de A′, a la altura de A₁.", guias: [horizontal(A1[1], RX - 20, A1[0])] },
    ],
    fondo: (p) => (
      <g>
        {trazaPerfil}
        {segmento(VV, HP, INK)}
        {dot(VV, "V″", AZUL)}
        {dot(HP, "H′", AMBAR, 14)}
        {dot(AP, "A′", AMBAR, 14)}
        {guia(HP, [OX, HP[1]])}
        {guia(AP, [OX, AP[1]])}
        {guia(VV, [OX, VV[1]])}
        {p.H1 && p.V1 ? segmento(V1, H1, VERDE) : null}
        {p.A1 ? guia(A1, [RX, A1[1]]) : null}
      </g>
    ),
    ok: "Con la tercera proyección la recta de perfil queda definida: r₁ une V₁ y H₁, y los puntos se refieren a la épura con paralelas a la L.T. y perpendiculares.",
  },
];

/* ───── Trazas de una recta de perfil dada por dos puntos ───── */

/** Recta de perfil dada por dos puntos A y B, cada uno como [alejamiento, cota]. */
const trazasPerfil = (nombre: string, a: [number, number], b: [number, number]): Tarea => {
  const Ap: Pt = [RX, LT_Y + a[0]];
  const Av: Pt = [RX, LT_Y - a[1]];
  const Bp: Pt = [RX, LT_Y + b[0]];
  const Bv: Pt = [RX, LT_Y - b[1]];
  const A1p: Pt = [OX + a[0], LT_Y - a[1]];
  const B1p: Pt = [OX + b[0], LT_Y - b[1]];
  const m = (B1p[1] - A1p[1]) / (B1p[0] - A1p[0]);
  const xH = A1p[0] + (LT_Y - A1p[1]) / m;
  const yV = A1p[1] + m * (OX - A1p[0]);
  const H1p: Pt = [xH, LT_Y];
  const V1p: Pt = [OX, yV];
  const Hp: Pt = [RX, LT_Y + (xH - OX)];
  const Vv: Pt = [RX, yV];
  const larga = (x: number) => A1p[1] + m * (x - A1p[0]);
  return {
    n: nombre,
    pide: `trazas de la recta de perfil ${nombre} dada por A y B`,
    sinPlano: true,
    asas: [
      { k: "H1", nombre: "H₁", color: AMBAR, objetivo: H1p, ayuda: "H₁ es donde r₁ corta a la L.T.: la traza horizontal está en el plano horizontal, con cota nula.", guias: [[[300, larga(300)], [500, larga(500)]]] },
      { k: "V1", nombre: "V₁", color: AZUL, objetivo: V1p, ayuda: "V₁ es donde r₁ corta a la traza β del plano de perfil: la traza vertical está en el plano vertical, con alejamiento nulo.", guias: [[[300, larga(300)], [500, larga(500)]], [[OX, 56], [OX, 352]]] },
      { k: "Hp", nombre: "H′", color: AMBAR, objetivo: Hp, ayuda: "H′ está en la perpendicular de la recta, tan lejos bajo la L.T. como H₁ está a la derecha de O (arco de centro O).", guias: [referencia(RX), horizontal(Hp[1], RX - 20, OX)] },
      { k: "Vv", nombre: "V″", color: AZUL, objetivo: Vv, ayuda: "V″ está en la perpendicular de la recta, a la altura de V₁ (paralela a la L.T.).", guias: [horizontal(Vv[1], RX - 20, OX)] },
    ],
    fondo: (p) => (
      <g>
        {trazaPerfil}
        <line x1={RX} y1="70" x2={RX} y2="330" stroke={INK} strokeWidth="1.2" opacity="0.6" />
        {dot(Av, "A″", AZUL)}
        {dot(Ap, "A′", AMBAR, 14)}
        {dot(Bv, "B″", AZUL)}
        {dot(Bp, "B′", AMBAR, 14)}
        {dot(A1p, "A₁", VERDE)}
        {dot(B1p, "B₁", VERDE)}
        <line x1="300" y1={larga(300)} x2="500" y2={larga(500)} stroke={VERDE} strokeWidth="1.6" />
        {txt(496, larga(500) - 8, "r₁", VERDE, 13)}
        {p.V1 ? guia(V1p, [RX, V1p[1]]) : null}
        {p.H1 ? guia(H1p, [OX, LT_Y + (xH - OX)]) : null}
        {p.H1 ? guia([OX, LT_Y + (xH - OX)], [RX, LT_Y + (xH - OX)]) : null}
      </g>
    ),
    ok: "Las trazas de la recta de perfil se hallan en la tercera proyección, donde r₁ corta a la L.T. (H₁) y a β (V₁); después se refieren a la épura: H′ bajo la L.T. por abatimiento y V″ a la altura de V₁.",
  };
};

const TAREAS_IV: Tarea[] = [trazasPerfil("r", [30, 60], [70, 30]), trazasPerfil("s", [-40, 70], [20, 10])];

/* ───── Planos perpendiculares a los bisectores y paralelos a la L.T. ───── */

const NB: Pt = [330, LT_Y];
const SB = 0.7;
const FIN_B: Pt = [480, LT_Y + SB * (480 - NB[0])];
const ESPEJO: Pt = [FIN_B[0], 2 * LT_Y - FIN_B[1]];
const COINCIDE: Pt = [NB[0] - (FIN_B[0] - NB[0]), 2 * LT_Y - FIN_B[1]];

const baseBisector = (
  <g>
    <line x1={NB[0]} y1={NB[1]} x2={FIN_B[0]} y2={FIN_B[1]} stroke={AMBAR} strokeWidth="2" />
    {txt(FIN_B[0] + 6, FIN_B[1] + 12, "α₁", AMBAR, 14)}
    <circle cx={NB[0]} cy={NB[1]} r="4" fill={INK} />
    {txt(NB[0] + 8, NB[1] - 8, "N", INK, 12)}
  </g>
);

const PA1: Pt = [230, 270];
const PA2: Pt = [290, 105];
const FIN_X = 530;

const TAREAS_V: Tarea[] = [
  {
    n: "α",
    pide: "plano perpendicular al primer bisector (traza horizontal α₁ dada)",
    sinPlano: true,
    asas: [{ k: "A2", nombre: "α₂", color: AZUL, objetivo: ESPEJO, ayuda: "En un plano perpendicular al primer bisector las trazas son simétricas respecto de la L.T.: α₂ sube desde N con la misma inclinación con la que α₁ baja. Lleva un punto de α₁ a la misma distancia, al otro lado de la L.T. (por ejemplo, por la perpendicular punteada).", desde: NB, enRecta: { a: NB, b: ESPEJO, min: 50 }, guias: [[NB, [ESPEJO[0] + 70, ESPEJO[1] - SB * 70]], [FIN_B, ESPEJO]] }],
    fondo: (p) => (
      <g>
        {baseBisector}
        {guia(FIN_B, [FIN_B[0], 60])}
        {p.A2 ? <line x1={NB[0]} y1={NB[1]} x2={ESPEJO[0] + 60} y2={ESPEJO[1] - SB * 60} stroke={AZUL} strokeWidth="2" /> : null}
      </g>
    ),
    ok: "Perpendicular al primer bisector: α₂ es la simétrica de α₁ respecto de la L.T.; las dos trazas forman el mismo ángulo con ella y se cortan en N.",
  },
  {
    n: "β",
    pide: "plano perpendicular al segundo bisector (traza horizontal β₁ dada)",
    sinPlano: true,
    asas: [{ k: "B2", nombre: "β₂", color: AZUL, objetivo: COINCIDE, ayuda: "En un plano perpendicular al segundo bisector las trazas coinciden: β₂ es la misma recta que β₁, así que su parte sobre la L.T. es la prolongación de β₁ al otro lado de N.", desde: NB, enRecta: { a: NB, b: COINCIDE, min: 50 }, guias: [[FIN_B, [COINCIDE[0] - 40, COINCIDE[1] - SB * 40]]] }],
    fondo: (p) => (
      <g>
        {baseBisector}
        {guia(COINCIDE, [COINCIDE[0], LT_Y])}
        {p.B2 ? <line x1={NB[0]} y1={NB[1]} x2={COINCIDE[0] - 20} y2={COINCIDE[1] - SB * 20} stroke={AZUL} strokeWidth="2" strokeDasharray="7 4" /> : null}
      </g>
    ),
    ok: "Perpendicular al segundo bisector: las dos trazas coinciden en la épura, formando una sola recta que pasa por N.",
  },
  {
    n: "γ",
    pide: "plano paralelo a la línea de tierra (un punto de cada traza dado)",
    sinPlano: true,
    asas: [
      { k: "E1", nombre: "γ₁", color: AMBAR, objetivo: [FIN_X, PA1[1]], ayuda: "γ₁ es paralela a la L.T.: su extremo queda a la misma distancia bajo la L.T. que el punto dado.", desde: PA1, enRecta: { a: PA1, b: [FIN_X, PA1[1]], min: 80 }, guias: [horizontal(PA1[1], PA1[0], 590)] },
      { k: "E2", nombre: "γ₂", color: AZUL, objetivo: [FIN_X, PA2[1]], ayuda: "γ₂ es paralela a la L.T.: su extremo queda a la misma altura sobre la L.T. que el punto dado.", desde: PA2, enRecta: { a: PA2, b: [FIN_X, PA2[1]], min: 80 }, guias: [horizontal(PA2[1], PA2[0], 590)] },
    ],
    fondo: (p) => (
      <g>
        {dot(PA1, "P₁", AMBAR, 14)}
        {dot(PA2, "P₂", AZUL)}
        {p.E1 ? <line x1={PA1[0]} y1={PA1[1]} x2={FIN_X} y2={PA1[1]} stroke={AMBAR} strokeWidth="2" /> : null}
        {p.E2 ? <line x1={PA2[0]} y1={PA2[1]} x2={FIN_X} y2={PA2[1]} stroke={AZUL} strokeWidth="2" /> : null}
      </g>
    ),
    ok: "Un plano paralelo a la L.T. tiene sus dos trazas paralelas a ella: γ₁ bajo la L.T. y γ₂ sobre ella, a distancias que dependen de su posición.",
  },
];

/* ───── Figura plana contenida en un plano: dada la proyección vertical, hallar la horizontal ───── */

const VERT_TRI: Pt[] = [[400, 110], [480, 140], [330, 80]];
/** Abscisa de V″ (y de V′): donde la horizontal del vértice corta a α₂. */
const xV = (v: Pt) => N[0] + (LT_Y - v[1]) / PEND2;
const PLANTA_TRI: Pt[] = VERT_TRI.map((v) => [v[0], LT_Y + PEND1 * (v[0] - xV(v))]);

const guiasVertice = (i: number) => {
  const v = VERT_TRI[i];
  const x = xV(v);
  const c = i + 1;
  return (
    <g key={`g${i}`}>
      {guia(v, [x, v[1]])}
      {dot([x, v[1]], `V${c}″`, AZUL, -7)}
      {guia([x, v[1]], [x, LT_Y])}
      {dot([x, LT_Y], `V${c}′`, AMBAR, 14)}
      <line x1={x - 40} y1={LT_Y - PEND1 * 40} x2={x + 260} y2={LT_Y + PEND1 * 260} stroke={AMBAR} strokeWidth="1.2" strokeDasharray="6 4" />
      {txt(x + 262, LT_Y + PEND1 * 262, `h${c}′`, AMBAR, 12)}
      {guia(v, [v[0], PLANTA_TRI[i][1]])}
    </g>
  );
};

const TAREAS_VI: Tarea[] = [
  {
    n: "figura",
    pide: "proyección horizontal del triángulo 123 contenido en el plano α",
    asas: VERT_TRI.map((v, i) => ({
      k: `P${i}`,
      nombre: `${i + 1}′`,
      color: AMBAR,
      objetivo: PLANTA_TRI[i],
      ayuda: `Por el vértice ${i + 1}″ pasa una horizontal del plano: h″ (paralela a la L.T.) corta a α₂ en V″; V′ está en la L.T. y h′ por V′ es paralela a α₁. El vértice ${i + 1}′ está sobre h′, en la perpendicular de ${i + 1}″.`,
      guias: [[[xV(v) - 40, LT_Y - PEND1 * 40], [xV(v) + 260, LT_Y + PEND1 * 260]], referencia(v[0])] as [Pt, Pt][],
    })),
    fondo: (p) => (
      <g>
        {segmento(VERT_TRI[0], VERT_TRI[1], AZUL)}
        {segmento(VERT_TRI[1], VERT_TRI[2], AZUL)}
        {segmento(VERT_TRI[2], VERT_TRI[0], AZUL)}
        {VERT_TRI.map((v, i) => (
          <g key={i}>
            <circle cx={v[0]} cy={v[1]} r="4" fill={AZUL} />
            {txt(v[0] + 7, v[1] - 6, `${i + 1}″`, AZUL, 13)}
          </g>
        ))}
        {p.P0 && p.P1 && p.P2 ? null : guiasVertice(0)}
        {p.P0 && p.P1 && p.P2 ? null : VERT_TRI.map((_, i) => (i > 0 && p[`P${i}`] ? guiasVertice(i) : null))}
        {p.P0 && p.P1 && p.P2 ? (
          <g>
            {segmento(PLANTA_TRI[0], PLANTA_TRI[1], AMBAR)}
            {segmento(PLANTA_TRI[1], PLANTA_TRI[2], AMBAR)}
            {segmento(PLANTA_TRI[2], PLANTA_TRI[0], AMBAR)}
          </g>
        ) : null}
      </g>
    ),
    ok: "Cada vértice se refiere con una horizontal del plano: h″ corta a α₂ en V″, h′ pasa por V′ paralela a α₁, y el vértice está en h′, en la perpendicular de su proyección vertical.",
  },
];

/* ───── Rectas que se cortan y rectas que se cruzan ───── */

/** Recta por dos puntos, con un nombre y la posición de su etiqueta. */
type Tramo = { a: Pt; b: Pt };
const yEn = (t: Tramo, x: number) => t.a[1] + ((t.b[1] - t.a[1]) * (x - t.a[0])) / (t.b[0] - t.a[0]);
const corte = (t: Tramo, u: Tramo): Pt => {
  const m1 = (t.b[1] - t.a[1]) / (t.b[0] - t.a[0]);
  const m2 = (u.b[1] - u.a[1]) / (u.b[0] - u.a[0]);
  const x = (u.a[1] - t.a[1] + m1 * t.a[0] - m2 * u.a[0]) / (m1 - m2);
  return [x, yEn(t, x)];
};
const dibujaTramo = (t: Tramo, color: string, nombre: string, dx: number, dy: number, pos = 0.18) => {
  const xm = t.a[0] + (t.b[0] - t.a[0]) * pos;
  return (
    <g>
      <line x1={t.a[0]} y1={t.a[1]} x2={t.b[0]} y2={t.b[1]} stroke={color} strokeWidth="2" />
      {txt(xm + dx, yEn(t, xm) + dy, nombre, color, 14)}
    </g>
  );
};

const RP: Tramo = { a: [200, 248], b: [460, 352] };
const SP: Tramo = { a: [220, 345], b: [440, 255] };
const RV_: Tramo = { a: [200, 91], b: [460, 169] };
const SV: Tramo = { a: [220, 180], b: [440, 80] };
const MV_: Tramo = { a: [220, 130], b: [440, 60] };

const PC_P = corte(RP, SP);
const PC_V: Pt = [PC_P[0], yEn(RV_, PC_P[0])];
const QC_V = corte(RV_, MV_);

const lineasCorte = (
  <g>
    {dibujaTramo(RP, AMBAR, "r′", 0, -9)}
    {dibujaTramo(SP, AMBAR, "s′", 0, 17)}
    {dibujaTramo(RV_, AZUL, "r″", 0, -9)}
    {dibujaTramo(SV, AZUL, "s″", 0, 17)}
  </g>
);

const CORTAN: Tarea = {
  n: "cortan",
  pide: "punto de corte P de las rectas r y s",
  sinPlano: true,
  asas: [
    { k: "P0", nombre: "P′", color: AMBAR, objetivo: PC_P, ayuda: "P′ es donde se cortan las proyecciones horizontales r′ y s′.", guias: [[RP.a, RP.b], [SP.a, SP.b]] },
    { k: "P1", nombre: "P″", color: AZUL, objetivo: PC_V, ayuda: "P″ es el corte de r″ y s″, y tiene que estar en la misma perpendicular a la L.T. que P′." },
  ],
  fondo: (p) => (
    <g>
      {lineasCorte}
      {p.P0 ? guia([PC_P[0], 60], [PC_P[0], 340]) : null}
    </g>
  ),
  ok: "Las rectas se cortan: P′ (corte de r′ y s′) y P″ (corte de r″ y s″) están en una misma perpendicular a la L.T., porque son las proyecciones de un único punto, P.",
};

const CRUZAN: Tarea = {
  n: "cruzan",
  pide: "cortes de las proyecciones de las rectas r y m",
  sinPlano: true,
  asas: [
    { k: "Q", nombre: "Q′", color: AMBAR, objetivo: PC_P, ayuda: "Q′ es el corte de las proyecciones horizontales r′ y m′.", guias: [[RP.a, RP.b], [SP.a, SP.b]] },
    { k: "R", nombre: "R″", color: AZUL, objetivo: QC_V, ayuda: "R″ es el corte de las proyecciones verticales r″ y m″.", guias: [[RV_.a, RV_.b], [MV_.a, MV_.b]] },
  ],
  fondo: (p) => (
    <g>
      {dibujaTramo(RP, AMBAR, "r′", 0, -9)}
      {dibujaTramo(SP, AMBAR, "m′", 0, 17)}
      {dibujaTramo(RV_, AZUL, "r″", 0, -9)}
      {dibujaTramo(MV_, AZUL, "m″", 0, -9, 0.85)}
      {p.Q ? guia([PC_P[0], 60], [PC_P[0], 340]) : null}
      {p.R ? guia([QC_V[0], 60], [QC_V[0], 340]) : null}
    </g>
  ),
  ok: "Los dos cortes no están en una misma perpendicular a la L.T.: no son las proyecciones de un punto común, así que las rectas se cruzan.",
};

const BANDEJA = (i: number): Pt => [60 + i * 60, 336];

export function PlanoPertenenciaPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_I} escena="plano-pertenencia-practica" final="Una recta o un punto pertenecen a un plano cuando sus trazas están sobre las del plano, o cuando están en una recta del plano, como su horizontal." />;
}

export function PlanoLineasPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_II} escena="plano-lineas-practica" final="Frontal: f′ paralela a la L.T. y f″ paralela a α₂. Máxima pendiente: l′ perpendicular a α₁. Máxima inclinación: l″ perpendicular a α₂." />;
}

export function PerfilTerceraPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_III} escena="perfil-tercera-practica" final="Para situar un punto de una recta de perfil hace falta la tercera proyección: la cota se lleva con una paralela a la L.T. y el alejamiento con un arco de centro O hasta la L.T." />;
}

export function PerfilTrazasPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_IV} escena="perfil-trazas-practica" final="Las trazas de una recta de perfil se obtienen con la tercera proyección: H₁ en la L.T. y V₁ en β; después se pasan a la épura sobre la perpendicular de la recta." />;
}

export function PlanosEspecialesPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_V} escena="plano-especiales-practica" final="Perpendicular al primer bisector: trazas simétricas respecto de la L.T. Perpendicular al segundo: trazas coincidentes. Paralelo a la L.T.: las dos trazas paralelas a ella." />;
}

export function FiguraPlanaPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={TAREAS_VI} escena="figura-plana-practica" final="Para hallar la proyección que falta de una figura contenida en un plano se pasa una horizontal del plano por cada vértice: así se refiere cada vértice con una sola construcción." />;
}

export function RectasCortanPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={[CORTAN]} escena="rectas-cortan-practica" final="Dos rectas se cortan si las proyecciones del mismo nombre se cortan en puntos de una misma perpendicular a la L.T." />;
}

export function RectasCruzanPractica({ block }: { block: BenchBlock }) {
  return <PlanoPractica block={block} tareas={[CRUZAN]} escena="rectas-cruzan-practica" final="Si los cortes de las proyecciones del mismo nombre no están en una misma perpendicular a la L.T., las rectas se cruzan." />;
}

function PlanoPractica({ block, tareas: TAREAS, escena, final }: { block: BenchBlock; tareas: Tarea[]; escena: "plano-pertenencia-practica" | "plano-lineas-practica" | "perfil-tercera-practica" | "perfil-trazas-practica" | "plano-especiales-practica" | "figura-plana-practica" | "rectas-cortan-practica" | "rectas-cruzan-practica"; final: string }) {
  const { resultado, finalizar } = useBenchCheck();
  const [idx, setIdx] = useState(0);
  const [col, setCol] = useState<Record<string, boolean>>({});
  const [pos, setPos] = useState<Record<string, Pt>>({});
  const [aviso, setAviso] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState<string | null>(null);
  const fallos = useFallos();
  const svgRef = useRef<SVGSVGElement>(null);
  const ultima = useRef<Pt | null>(null);
  const temporizador = useRef<number | null>(null);
  const finalizarRef = useRef(finalizar);
  useEffect(() => {
    finalizarRef.current = finalizar;
  }, [finalizar]);
  useEffect(
    () => () => {
      if (temporizador.current !== null) window.clearTimeout(temporizador.current);
    },
    [],
  );

  const hecho = resultado !== null || idx >= TAREAS.length;
  const tarea = TAREAS[Math.min(idx, TAREAS.length - 1)];
  const posDe = (a: Asa, i: number): Pt => (hecho ? a.objetivo : (pos[a.k] ?? BANDEJA(i)));
  const colV: Record<string, boolean> = hecho ? Object.fromEntries(tarea.asas.map((a) => [a.k, true])) : col;
  const completa = tarea.asas.every((a) => col[a.k]);

  const siguiente = () => {
    if (idx + 1 >= TAREAS.length) {
      setIdx(TAREAS.length);
      finalizarRef.current();
      return;
    }
    setIdx(idx + 1);
    setPos({});
    setCol({});
    setAviso(null);
    fallos.reinicia();
  };

  const onDown = (ev: ReactPointerEvent) => {
    if (hecho || arrastra) return;
    const q = puntero(svgRef.current, ev);
    const cand = tarea.asas
      .map((a, i) => ({ k: a.k, p: posDe(a, i), c: col[a.k] }))
      .filter((c) => !c.c)
      .map((c) => ({ k: c.k, d: Math.hypot(c.p[0] - q[0], c.p[1] - q[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    ultima.current = tarea.asas.map((a, i) => ({ k: a.k, p: posDe(a, i) })).find((c) => c.k === cand.k)!.p;
    setArrastra(cand.k);
    setAviso(null);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const q = puntero(svgRef.current, ev);
    const a = tarea.asas.find((x) => x.k === arrastra)!;
    const cerca = Math.hypot(q[0] - a.objetivo[0], q[1] - a.objetivo[1]) <= 6;
    const enLinea = a.enRecta ? sobreRecta(q, a.enRecta.a, a.enRecta.b) : null;
    const libre: Pt = [Math.min(Math.max(q[0], 40), 590), Math.min(Math.max(q[1], 50), 362)];
    const nuevo: Pt = cerca ? a.objetivo : enLinea && enLinea.d <= 6 && enLinea.t >= a.enRecta!.min ? enLinea.p : libre;
    ultima.current = nuevo;
    setPos((s) => ({ ...s, [arrastra]: nuevo }));
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    const i = tarea.asas.findIndex((a) => a.k === k);
    const a = tarea.asas[i];
    const q = ultima.current ?? posDe(a, i);
    const enLinea = a.enRecta ? sobreRecta(q, a.enRecta.a, a.enRecta.b) : null;
    const valeEnLinea = enLinea !== null && enLinea.d <= ACOGE && enLinea.t >= a.enRecta!.min;
    if (!valeEnLinea && Math.hypot(q[0] - a.objetivo[0], q[1] - a.objetivo[1]) > ACOGE) {
      setAviso(conAyuda(a.ayuda, fallos.falla(k)));
      setPos((s) => {
        const copia = { ...s };
        delete copia[k];
        return copia;
      });
      return;
    }
    const nuevoCol = { ...col, [k]: true };
    setCol(nuevoCol);
    fallos.acierta(k);
    const sitio: Pt = valeEnLinea && enLinea ? enLinea.p : a.objetivo;
    setPos((s) => ({ ...s, [k]: sitio }));
    if (tarea.asas.every((x) => nuevoCol[x.k])) {
      setAviso(tarea.ok);
      temporizador.current = window.setTimeout(siguiente, 3000);
    } else {
      setAviso(null);
    }
  };

  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${completa ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>{final}</Resultado> : null}
    </div>
  );
  const pendientes = tarea.asas.filter((a) => !col[a.k]).map((a) => a.nombre);
  const accion = hecho || completa ? null : `arrastra ${pendientes.join(", ")} a su sitio`;

  return (
    <BenchShell scene={escena} notes={block.notes} step={Math.min(idx, TAREAS.length - 1)} setStep={() => undefined} extra={extra} nav={<></>} accion={accion} label="Hoja con un plano dado por sus trazas y proyecciones por colocar">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MV.w} ${MV.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label="Hoja con un plano dado por sus trazas y proyecciones por colocar"
        data-testid="bench-practica"
        data-idx={idx}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ cursor: arrastra ? "grabbing" : "default", outline: "none" }}
      >
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        <line x1="30" y1={LT_Y} x2="600" y2={LT_Y} stroke={INK} strokeWidth="2.2" />
        {txt(34, LT_Y + 15, "L.T.", INK, 11)}
        {(
          <g>
            {txt(40, 34, `Tarea: ${tarea.pide}`, INK, 12.5)}
            {tarea.sinPlano ? null : planoBase}
            {tarea.fondo(colV)}
            {/* Ayudas por fallos: guía al segundo fallo de una pieza, sitio marcado al tercero. */}
            {hecho
              ? null
              : tarea.asas.map((a) =>
                  colV[a.k] ? null : <GuiaFallo key={`g${a.k}`} n={fallos.de(a.k)} lineas={a.guias ?? [referencia(a.objetivo[0])]} sitio={a.objetivo} testid={`pert-guia-${a.k}`} />,
                )}
            {tarea.asas.map((a, i) => {
              const [x, y] = posDe(a, i);
              const puesta = colV[a.k];
              /* Traza elástica desde su origen mientras se arrastra: se ve cómo gira la traza (al colocarla la dibuja el ejercicio). */
              const elastica = a.desde && arrastra === a.k ? (
                <line x1={a.desde[0]} y1={a.desde[1]} x2={x} y2={y} stroke={a.color} strokeWidth="2" strokeDasharray="6 4" opacity="0.75" />
              ) : null;
              return (
                <g key={a.k} data-testid={`pert-asa-${a.k}`} data-colocada={!!puesta} style={{ cursor: puesta ? "default" : "grab" }}>
                  {elastica}
                  <circle cx={x} cy={y} r={puesta ? 4.5 : 8} fill={a.color} fillOpacity={puesta ? 1 : 0.9} stroke="#fff" strokeWidth={puesta ? 0 : 1.5} />
                  {txt(x + (puesta ? 7 : 12), y + (puesta ? -6 : 5), a.nombre, a.color, 13)}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </BenchShell>
  );
}
