"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";
import { COLOR_GUIA, FALLOS_GUIA } from "./ayuda-fallos";

/**
 * Práctica de las posiciones particulares de la recta: un ejercicio por posición (`params.a` elige cuál). De la recta se da un
 * punto A (A', A'') y su posición respecto de los planos; el alumno arrastra un segundo punto B (B'' y B') para que la recta la
 * cumpla. A la izquierda se ve lo mismo en el espacio: los dos planos de proyección, A y sus proyecciones y, al colocar B, la
 * recta con sus proyecciones y sus trazas. Así se relaciona en todo momento lo que se dibuja con lo que representa.
 */

/** Punto del espacio: [x sobre la L.T., alejamiento, cota], como en los diagramas del sistema diédrico. */
type P3 = [number, number, number];

/* ───── Dibujo (épura), a la derecha ───── */
const LT_Y = 200;
const X0 = 340;
const XMAX = 240;
const ALMAX = 150;
const COMAX = 120;
const h = (p: P3): Pt => [X0 + p[0], LT_Y + p[1]];
const v = (p: P3): Pt => [X0 + p[0], LT_Y - p[2]];

/* ───── Vista en el espacio, a la izquierda: el alejamiento sale hacia delante y a la izquierda ───── */
const K = 0.85;
const EX = 84;
const EY = 226;
const S = (p: P3): Pt => [EX + K * (p[0] - 0.45 * p[1]), EY + K * (0.5 * p[1] - p[2])];

const SNAP = 9;
const GRAB = 20;
/** Dónde esperan B'' y B' antes de colocarlos (debajo de la vista en el espacio). */
const BANDEJA: Record<"v" | "p", Pt> = { v: [120, 338], p: [200, 338] };

type Caso = {
  /** Nombre de la recta. */
  n: string;
  /** Posición pedida (se muestra en la hoja). */
  pide: string;
  A: P3;
  /** Punto de la L.T. por el que pasa la recta (si lo hay). */
  P?: P3;
  /** Una solución: se enseña al volver a un ejercicio ya superado. */
  B: P3;
  /** Ayuda concreta si B'' (v) o B' (p) no cumplen la condición; null si la cumplen. */
  revisa: (b: Pt, k: "v" | "p", A: { p: Pt; v: Pt }, otro: Pt | null) => string | null;
  ok: string;
};

const tolX = (b: Pt, otro: Pt | null): string | null =>
  otro && Math.abs(b[0] - otro[0]) > SNAP ? "B' y B'' tienen que estar en la misma perpendicular a la L.T., porque son proyecciones del mismo punto." : null;

/** Distancia de b a la recta que pasa por p y q. */
const distRecta = (b: Pt, p: Pt, q: Pt): number => {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  return Math.abs(dy * (b[0] - p[0]) - dx * (b[1] - p[1])) / Math.hypot(dx, dy);
};

const lejos = "B queda demasiado cerca de A: sepáralo.";


/** Guía de ayuda: dónde puede ir B'' (k = "v") o B' (k = "p"). Líneas por las que puede ir o, si su sitio es fijo, un punto. */
type Guia = { lineas: [Pt, Pt][]; punto?: Pt; abanico?: boolean };
const arriba = (x: number): [Pt, Pt] => [[x, LT_Y - COMAX], [x, LT_Y - 8]];
const abajo = (x: number): [Pt, Pt] => [[x, LT_Y + 8], [x, LT_Y + ALMAX]];
const horiz = (y: number): [Pt, Pt] => [[X0, y], [X0 + XMAX, y]];

/**
 * Abanico de opciones para la proyección que puede ser oblicua (h' en la horizontal, f'' en la frontal): varias rectas desde la
 * proyección de A hasta la línea de referencia de B. Cualquiera vale; la inclinación la elige el alumno.
 */
function abanico(desde: Pt, otro: Pt | null, abajo: boolean, valores: number[]): Guia {
  const x = otro && Math.abs(otro[0] - desde[0]) >= 40 ? otro[0] : desde[0] + (desde[0] > X0 + XMAX / 2 ? -110 : 110);
  return { abanico: true, lineas: valores.map((d) => [desde, [x, abajo ? LT_Y + d : LT_Y - d]] as [Pt, Pt]) };
}

function guiaDe(caso: Caso, k: "v" | "p", A: { p: Pt; v: Pt }, otro: Pt | null = null): Guia | null {
  const ref = k === "v" ? A.v : A.p;
  switch (caso.n) {
    case "a":
      return k === "p" ? { lineas: [], punto: A.p } : { lineas: [arriba(A.v[0])] };
    case "d":
      return k === "v" ? { lineas: [], punto: A.v } : { lineas: [abajo(A.p[0])] };
    case "r":
      return { lineas: [horiz(ref[1])] };
    case "h":
      /* h'' tiene sitio fijo; h' puede tener cualquier inclinación (otro alejamiento que A'). */
      return k === "v" ? { lineas: [horiz(A.v[1])] } : abanico(A.p, otro, true, [75, 145, -40]);
    case "f":
      return k === "p" ? { lineas: [horiz(A.p[1])] } : abanico(A.v, otro, false, [118, 75, -45]);
    case "o": {
      const P = v(caso.P ?? [220, 0, 0]);
      return { lineas: [[ref, P]] };
    }
    case "p":
      return { lineas: [k === "v" ? arriba(A.v[0]) : abajo(A.p[0])] };
    default:
      return null;
  }
}

export const CASOS_POSICION: Caso[] = [
  {
    n: "a",
    pide: "recta a perpendicular al plano horizontal",
    A: [120, 70, 50],
    B: [120, 70, 110],
    revisa: (b, k, A, otro) => {
      if (k === "p") return Math.hypot(b[0] - A.p[0], b[1] - A.p[1]) > SNAP ? "Una recta perpendicular al plano horizontal se proyecta en él como un punto: B' tiene que coincidir con A'." : null;
      if (Math.abs(b[0] - A.v[0]) > SNAP) return "Su proyección vertical es perpendicular a la L.T.: B'' va en la misma vertical que A''.";
      if (Math.abs(b[1] - A.v[1]) < 15) return "B es otro punto de la recta, el que quieras: pon B'' a cualquier altura, pero no encima de A''.";
      return tolX(b, otro);
    },
    ok: "a'' es perpendicular a la L.T. y a' es un punto (A' = B'). La recta solo corta al plano horizontal: tiene traza H, pero no V.",
  },
  {
    n: "d",
    pide: "recta d perpendicular al plano vertical",
    A: [120, 45, 70],
    B: [120, 115, 70],
    revisa: (b, k, A, otro) => {
      if (k === "v") return Math.hypot(b[0] - A.v[0], b[1] - A.v[1]) > SNAP ? "Una recta perpendicular al plano vertical se proyecta en él como un punto: B'' tiene que coincidir con A''." : null;
      if (Math.abs(b[0] - A.p[0]) > SNAP) return "Su proyección horizontal es perpendicular a la L.T.: B' va en la misma vertical que A'.";
      if (Math.abs(b[1] - A.p[1]) < 15) return "B es otro punto de la recta, el que quieras: pon B' a cualquier distancia de la L.T., pero no encima de A'.";
      return tolX(b, otro);
    },
    ok: "d' es perpendicular a la L.T. y d'' es un punto (A'' = B''). La recta solo corta al plano vertical: tiene traza V, pero no H.",
  },
  {
    n: "r",
    pide: "recta r paralela a la línea de tierra",
    A: [50, 70, 85],
    B: [190, 70, 85],
    revisa: (b, k, A, otro) => {
      const ref = k === "v" ? A.v : A.p;
      if (Math.abs(b[1] - ref[1]) > SNAP) return k === "v" ? "Si r es paralela a la L.T., r'' también: B'' va a la misma altura (cota) que A''." : "Si r es paralela a la L.T., r' también: B' va a la misma distancia (alejamiento) que A'.";
      if (Math.abs(b[0] - A.p[0]) < 70) return lejos;
      return tolX(b, otro);
    },
    ok: "Todos los puntos de r tienen la misma cota y el mismo alejamiento: r' y r'' son paralelas a la L.T. y la recta no tiene trazas.",
  },
  {
    n: "h",
    pide: "recta h paralela al plano horizontal",
    A: [90, 30, 85],
    B: [200, 120, 85],
    revisa: (b, k, A, otro) => {
      if (k === "v") {
        if (Math.abs(b[1] - A.v[1]) > SNAP) return "Una recta paralela al plano horizontal tiene todos sus puntos a la misma cota: h'' es paralela a la L.T. y B'' va a la altura de A''.";
        if (Math.abs(b[0] - A.v[0]) < 70) return lejos;
        return tolX(b, otro);
      }
      if (Math.abs(b[1] - A.p[1]) < 15) return "Con B' a la misma distancia de la L.T. que A', h' sería paralela a la L.T. y la recta sería paralela a la línea de tierra, un caso particular. Para una horizontal inclinada, acerca o aleja B' de la L.T. (incluso al otro lado): como quieras.";
      if (Math.abs(b[0] - A.p[0]) < 40) return lejos;
      return tolX(b, otro);
    },
    ok: "h'' es paralela a la L.T. y h' es oblicua: la recta no corta al plano horizontal, solo al vertical (traza V).",
  },
  {
    n: "f",
    pide: "recta f paralela al plano vertical (frontal)",
    A: [190, 85, 30],
    B: [80, 85, 115],
    revisa: (b, k, A, otro) => {
      if (k === "p") {
        if (Math.abs(b[1] - A.p[1]) > SNAP) return "Una recta paralela al plano vertical tiene todos sus puntos al mismo alejamiento: f' es paralela a la L.T. y B' va a la altura de A'.";
        if (Math.abs(b[0] - A.p[0]) < 70) return lejos;
        return tolX(b, otro);
      }
      if (Math.abs(b[1] - A.v[1]) < 15) return "Con B'' a la misma altura que A'', f'' sería paralela a la L.T. y la recta sería paralela a la línea de tierra, un caso particular. Para una frontal inclinada, sube o baja B'' (incluso por debajo de la L.T.): como quieras.";
      if (Math.abs(b[0] - A.v[0]) < 40) return lejos;
      return tolX(b, otro);
    },
    ok: "f' es paralela a la L.T. y f'' es oblicua: la recta no corta al plano vertical, solo al horizontal (traza H).",
  },
  {
    n: "o",
    pide: "recta o que corta a la línea de tierra en P",
    A: [40, 75, 90],
    P: [220, 0, 0],
    B: [130, 37.5, 45],
    revisa: (b, k, A, otro) => {
      const P = v([220, 0, 0]);
      const ref = k === "v" ? A.v : A.p;
      if (distRecta(b, ref, P) > SNAP) return k === "v" ? "Si la recta corta a la L.T. en P, o'' pasa por P: coloca B'' sobre la recta que une A'' con P." : "Si la recta corta a la L.T. en P, o' pasa por P: coloca B' sobre la recta que une A' con P.";
      if (Math.abs(b[0] - A.p[0]) < 50) return lejos;
      if (b[0] > P[0] - 30) return "Coloca B entre A y P, un poco antes de la L.T.";
      return tolX(b, otro);
    },
    ok: "P está en la L.T. (cota y alejamiento nulos): es a la vez la traza horizontal y la vertical, y por él pasan o' y o''.",
  },
  {
    n: "p",
    pide: "recta p de perfil",
    A: [120, 45, 85],
    B: [120, 115, 25],
    revisa: (b, k, A, otro) => {
      if (Math.abs(b[0] - A.v[0]) > SNAP) return "Una recta de perfil está en un plano perpendicular a la L.T.: sus dos proyecciones quedan en una misma perpendicular a la L.T., la de A.";
      const ref = k === "v" ? A.v : A.p;
      if (Math.abs(b[1] - ref[1]) < 30) return k === "v" ? "B'' tiene que estar a otra cota que A'': si no, la recta sería frontal o paralela a la L.T." : "B' tiene que estar a otro alejamiento que A': si no, la recta sería horizontal o paralela a la L.T.";
      return tolX(b, otro);
    },
    ok: "p' y p'' son perpendiculares a la L.T. y están en la misma línea: con ellas solas no se ve la inclinación de la recta, que sí se aprecia en el espacio.",
  },
];

/* ───── Geometría de la recta en el espacio ───── */

/** Paso del dibujo al espacio: B'' da la x y la cota, B' el alejamiento. */
const desdeDibujo = (bv: Pt, bp: Pt): P3 => [bv[0] - X0, bp[1] - LT_Y, LT_Y - bv[1]];

/** Tramo de la recta AB dentro del primer diedro (la parte de los planos que se dibuja). */
function tramo(a: P3, b: P3): [P3, P3] | null {
  const t = tramoT(a, b);
  return t ? [t.en(t.t0), t.en(t.t1)] : null;
}

/**
 * Parte oculta entre el tramo visto y B, cuando B está fuera del primer diedro (detrás del PV o debajo del PH):
 * se dibuja de trazos, como las partes ocultas de la teoría.
 */
function oculto(a: P3, b: P3): [P3, P3] | null {
  const t = tramoT(a, b);
  if (!t) return null;
  if (t.t1 < 1 - 1e-6) return [t.en(t.t1), b];
  if (t.t0 > 1 + 1e-6) return [b, t.en(t.t0)];
  return null;
}

function tramoT(a: P3, b: P3): { t0: number; t1: number; en: (t: number) => P3 } | null {
  const d: P3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const lim: [number, number][] = [[0, XMAX], [0, ALMAX], [0, COMAX]];
  let t0 = -Infinity;
  let t1 = Infinity;
  for (let i = 0; i < 3; i += 1) {
    if (Math.abs(d[i]) < 1e-9) {
      if (a[i] < lim[i][0] - 1e-6 || a[i] > lim[i][1] + 1e-6) return null;
      continue;
    }
    const ta = (lim[i][0] - a[i]) / d[i];
    const tb = (lim[i][1] - a[i]) / d[i];
    t0 = Math.max(t0, Math.min(ta, tb));
    t1 = Math.min(t1, Math.max(ta, tb));
  }
  if (!(t0 < t1) || !Number.isFinite(t0) || !Number.isFinite(t1)) return null;
  const en = (t: number): P3 => [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t];
  return { t0, t1, en };
}

/** Traza de la recta AB sobre el plano horizontal (i = 2, cota nula) o el vertical (i = 1, alejamiento nulo), si cae en los planos dibujados. */
function traza(a: P3, b: P3, i: 1 | 2): P3 | null {
  const di = b[i] - a[i];
  if (Math.abs(di) < 1e-9) return null;
  const t = -a[i] / di;
  const p: P3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  p[i] = 0;
  const dentro = p[0] >= -1 && p[0] <= XMAX + 1 && p[1] >= -1 && p[1] <= ALMAX + 1 && p[2] >= -1 && p[2] <= COMAX + 1;
  return dentro ? p : null;
}

const pts = (ps: Pt[]) => ps.map((p) => p.join(",")).join(" ");

function Rotulo({ p, s, color, dx = 8, dy = -6, size = 13, anchor }: { p: Pt; s: string; color: string; dx?: number; dy?: number; size?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={p[0] + dx} y={p[1] + dy} textAnchor={anchor} fontSize={size} fontWeight="700" fill={color} fontFamily={SANS} style={{ paintOrder: "stroke", stroke: "#fbf8f0", strokeWidth: 3, strokeLinejoin: "round" }}>
      {s}
    </text>
  );
}

function Punto({ p, s, color, dx, dy, r = 4.5, size }: { p: Pt; s?: string; color: string; dx?: number; dy?: number; r?: number; size?: number }) {
  return (
    <g>
      <circle cx={p[0]} cy={p[1]} r={r} fill={color} stroke="#fbf8f0" strokeWidth="1.2" />
      {s ? <Rotulo p={p} s={s} color={color} dx={dx} dy={dy} size={size} /> : null}
    </g>
  );
}

const Linea = ({ a, b, color, w = 2, d }: { a: Pt; b: Pt; color: string; w?: number; d?: boolean }) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={d ? "4 3" : undefined} opacity={d ? 0.6 : 1} />
);

const enH = (p: P3): P3 => [p[0], p[1], 0];
const enV = (p: P3): P3 => [p[0], 0, p[2]];
const casi = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1;

/** Nombre de una recta escrito por fuera de su extremo `b` (prolongando a→b), lejos de los puntos que hay sobre ella. */
function RotuloFin({ a, b, s, color, size = 14 }: { a: Pt; b: Pt; s: string; color: string; size?: number }) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const q: Pt = [b[0] + ((b[0] - a[0]) / d) * 15, b[1] + ((b[1] - a[1]) / d) * 15 + size * 0.35];
  /* Si se saldría por arriba (sobre los títulos) o por la derecha de la hoja, va al lado del extremo, a la izquierda (B va a la derecha). */
  if (q[1] < 76) return <Rotulo p={b} s={s} color={color} dx={-10} dy={6} size={size} anchor="end" />;
  if (q[0] > 598) return <Rotulo p={b} s={s} color={color} dx={-6} dy={-10} size={size} anchor="end" />;
  return <Rotulo p={q} s={s} color={color} dx={0} dy={0} size={size} anchor="middle" />;
}

/** Extremos del tramo ordenados: el segundo es el más alejado de los planos (los rótulos van ahí, no junto a la L.T.). */
const ordena = ([p0, p1]: [P3, P3]): [P3, P3] => (p0[1] + p0[2] > p1[1] + p1[2] + 1e-6 ? [p1, p0] : [p0, p1]);

type Colocada = { v: boolean; p: boolean };

export function RectaPosicionPractica({ block }: { block: BenchBlock }) {
  const n = Math.round(block.params?.a ?? 0);
  const caso = CASOS_POSICION[Math.min(Math.max(n, 0), CASOS_POSICION.length - 1)];
  return <PosicionPractica key={caso.n} block={block} caso={caso} />;
}

function PosicionPractica({ block, caso }: { block: BenchBlock; caso: Caso }) {
  const { resultado, finalizar } = useBenchCheck();
  const [pos, setPos] = useState<Record<"v" | "p", Pt>>({ ...BANDEJA });
  const [col, setCol] = useState<Colocada>({ v: false, p: false });
  const [aviso, setAviso] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState<"v" | "p" | null>(null);
  /** Fallos seguidos de cada proyección: al llegar a FALLOS_GUIA se enseña la guía; al acertar, desaparece. */
  const [fallos, setFallos] = useState<Record<"v" | "p", number>>({ v: 0, p: 0 });
  const svgRef = useRef<SVGSVGElement>(null);
  const ultima = useRef<Pt | null>(null);
  const finalizarRef = useRef(finalizar);
  useEffect(() => {
    finalizarRef.current = finalizar;
  }, [finalizar]);

  const hecho = resultado !== null;
  const A = { p: h(caso.A), v: v(caso.A) };
  /* Al volver a un ejercicio ya superado se enseña una solución. */
  const vista: Record<"v" | "p", Pt> = hecho && !(col.v && col.p) ? { v: v(caso.B), p: h(caso.B) } : pos;
  const completa = hecho || (col.v && col.p);

  const onDown = (ev: ReactPointerEvent) => {
    if (completa || arrastra) return;
    const q = puntero(svgRef.current, ev);
    const cand = (["v", "p"] as const)
      .filter((k) => !col[k])
      .map((k) => ({ k, d: Math.hypot(pos[k][0] - q[0], pos[k][1] - q[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    ultima.current = pos[cand.k];
    setArrastra(cand.k);
    setAviso(null);
  };

  /** Imán: se pega a la altura de A (o a su vertical, o a la de la otra proyección de B) si queda muy cerca. */
  const imanta = (k: "v" | "p", q: Pt): Pt => {
    const ref = k === "v" ? A.v : A.p;
    let [x, y] = q;
    if (Math.abs(y - ref[1]) <= 6) y = ref[1];
    if (Math.abs(x - ref[0]) <= 6) x = ref[0];
    const otro = col[k === "v" ? "p" : "v"] ? pos[k === "v" ? "p" : "v"] : null;
    if (otro && Math.abs(x - otro[0]) <= 6) x = otro[0];
    return [x, y];
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const q = puntero(svgRef.current, ev);
    const nuevo = imanta(arrastra, [Math.min(Math.max(q[0], 30), 596), Math.min(Math.max(q[1], 48), 356)]);
    ultima.current = nuevo;
    setPos((s) => ({ ...s, [arrastra]: nuevo }));
  };

  /** Comprobaciones comunes: B tiene que quedar en el dibujo y en el primer diedro. */
  const general = (b: Pt, k: "v" | "p"): string | null => {
    if (b[0] < X0 - 12 || b[0] > X0 + XMAX + 12) return `Coloca ${k === "v" ? "B''" : "B'"} en el dibujo de la derecha, junto a A.`;
    /* B puede estar en cualquier diedro: lo que quede fuera del primero se ve de trazos (oculto). */
    if ((k === "v" && b[1] < LT_Y - COMAX) || (k === "p" && b[1] > LT_Y + ALMAX)) return "Acércalo un poco a la L.T.: así B queda dentro de los planos que se ven en el espacio.";
    return null;
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    let b = ultima.current ?? pos[k];
    /* Rectas de punta: la proyección que es un punto coincide exactamente con la de A. */
    const fija = k === "p" ? A.p : A.v;
    if (((caso.n === "a" && k === "p") || (caso.n === "d" && k === "v")) && Math.hypot(b[0] - fija[0], b[1] - fija[1]) <= SNAP) b = fija;
    const otro = col[k === "v" ? "p" : "v"] ? pos[k === "v" ? "p" : "v"] : null;
    const problema = general(b, k) ?? caso.revisa(b, k, A, otro);
    /* Recta que corta a la L.T. en P: se ajusta B exactamente sobre A''P o A'P, para que la recta pase de verdad por P. */
    if (!problema && caso.P) {
      const ref = k === "v" ? A.v : A.p;
      const P = v(caso.P);
      const x = otro ? otro[0] : b[0];
      b = [x, ref[1] + ((P[1] - ref[1]) * (x - ref[0])) / (P[0] - ref[0])];
    }
    if (problema) {
      const nuevos = { ...fallos, [k]: fallos[k] + 1 };
      setFallos(nuevos);
      const guia = nuevos[k] >= FALLOS_GUIA ? guiaDe(caso, k, A, otro) : null;
      setAviso(guia ? `${problema} ${guia.abanico ? "Te marco varias opciones en el dibujo: vale cualquiera, la inclinación la eliges tú." : "Te marco una guía en el dibujo."}` : problema);
      setPos((s) => ({ ...s, [k]: BANDEJA[k] }));
      return;
    }
    const nuevo = { ...col, [k]: true };
    setCol(nuevo);
    setPos((s) => ({ ...s, [k]: b }));
    setFallos((f) => ({ ...f, [k]: 0 }));
    if (nuevo.v && nuevo.p) {
      setAviso(caso.ok);
      finalizarRef.current();
    } else {
      setAviso(null);
    }
  };

  /* B en el espacio, cuando ya están sus dos proyecciones. */
  const B3 = completa ? desdeDibujo(vista.v, vista.p) : null;
  const seg = B3 ? tramo(caso.A, B3) : null;
  const oc = B3 ? oculto(caso.A, B3) : null;
  const tH = B3 ? traza(caso.A, B3, 2) : null;
  const tV = B3 ? traza(caso.A, B3, 1) : null;
  /** Lo que se ve de cada proyección de B mientras se coloca: solo si ya está en su sitio del dibujo. */
  const visible = (k: "v" | "p") => col[k] || completa || (arrastra === k && general(pos[k], k) === null);

  /* ───── Vista en el espacio ───── */
  const espacio = () => {
    const a = caso.A;
    return (
      <g data-testid="recta-espacio" pointerEvents="none">
        <polygon points={pts([S([0, 0, 0]), S([XMAX, 0, 0]), S([XMAX, 0, COMAX]), S([0, 0, COMAX])])} fill={AZUL} fillOpacity="0.1" stroke={AZUL} strokeWidth="1.3" />
        <polygon points={pts([S([0, 0, 0]), S([XMAX, 0, 0]), S([XMAX, ALMAX, 0]), S([0, ALMAX, 0])])} fill={AMBAR} fillOpacity="0.1" stroke={AMBAR} strokeWidth="1.3" />
        <Linea a={S([0, 0, 0])} b={S([XMAX, 0, 0])} color={INK} w={2.4} />
        <Rotulo p={S([8, 0, COMAX - 18])} s="PV" color={AZUL} dx={0} dy={0} size={14} />
        <Rotulo p={S([12, ALMAX - 14, 0])} s="PH" color={AMBAR} dx={0} dy={4} size={14} />
        {caso.P ? <Punto p={S(caso.P)} s="P" color={INK} dx={-4} dy={-9} r={3.8} /> : null}
        {seg ? (
          <g data-testid="recta-espacio-recta">
            {casi(S(enH(seg[0])), S(enH(seg[1]))) ? null : <Linea a={S(enH(seg[0]))} b={S(enH(seg[1]))} color={AMBAR} w={2.2} />}
            {casi(S(enV(seg[0])), S(enV(seg[1]))) ? null : <Linea a={S(enV(seg[0]))} b={S(enV(seg[1]))} color={AZUL} w={2.2} />}
            <Linea a={S(seg[0])} b={S(seg[1])} color={VERDE} w={3.2} />
            {oc ? (
              <g data-testid="recta-oculta">
                <Linea a={S(oc[0])} b={S(oc[1])} color={VERDE} w={2} d />
                {casi(S(enH(oc[0])), S(enH(oc[1]))) ? null : <Linea a={S(enH(oc[0]))} b={S(enH(oc[1]))} color={AMBAR} w={1.6} d />}
                {casi(S(enV(oc[0])), S(enV(oc[1]))) ? null : <Linea a={S(enV(oc[0]))} b={S(enV(oc[1]))} color={AZUL} w={1.6} d />}
              </g>
            ) : null}
            {(() => {
              const [o, e] = ordena(seg);
              return (
                <>
                  <RotuloFin a={S(o)} b={S(e)} s={caso.n} color={VERDE} size={15} />
                  {casi(S(enH(o)), S(enH(e))) ? null : <RotuloFin a={S(enH(o))} b={S(enH(e))} s={`${caso.n}'`} color={AMBAR} size={13} />}
                  {casi(S(enV(o)), S(enV(e))) ? null : <RotuloFin a={S(enV(o))} b={S(enV(e))} s={`${caso.n}''`} color={AZUL} size={13} />}
                </>
              );
            })()}
          </g>
        ) : null}
        {/* A y sus proyecciones. */}
        <Linea a={S(a)} b={S(enH(a))} color={INK} w={1} d />
        <Linea a={S(a)} b={S(enV(a))} color={INK} w={1} d />
        <Punto p={S(enV(a))} s={completa ? undefined : "A''"} color={AZUL} dx={-22} dy={-4} r={3.4} size={12} />
        <Punto p={S(enH(a))} s={completa ? undefined : "A'"} color={AMBAR} dx={6} dy={14} r={3.4} size={12} />
        <Punto p={S(a)} s="A" color={VERDE} dx={7} dy={-7} r={4.2} />
        {/* B: cada proyección aparece en su plano en cuanto se coloca. */}
        {visible("v") ? <Punto p={S(enV(desdeDibujo(vista.v, [0, LT_Y])))} s={completa ? undefined : "B''"} color={AZUL} dx={-24} dy={-4} r={3.4} size={12} /> : null}
        {visible("p") ? <Punto p={S(enH(desdeDibujo([vista.p[0], 0], vista.p)))} s={completa ? undefined : "B'"} color={AMBAR} dx={6} dy={14} r={3.4} size={12} /> : null}
        {B3 ? (
          <g>
            <Linea a={S(B3)} b={S(enH(B3))} color={INK} w={1} d />
            <Linea a={S(B3)} b={S(enV(B3))} color={INK} w={1} d />
            <Punto p={S(B3)} s="B" color={VERDE} dx={7} dy={-7} r={4.2} />
          </g>
        ) : null}
        {tH && !caso.P ? <Punto p={S(tH)} s="H" color={AMBAR} dx={-16} dy={14} r={4.6} size={14} /> : null}
        {tV && !caso.P ? <Punto p={S(tV)} s="V" color={AZUL} dx={7} dy={-8} r={4.6} size={14} /> : null}
      </g>
    );
  };

  /* ───── Dibujo (épura) ───── */
  const dibujo = () => (
    <g>
      <Linea a={[X0 - 18, LT_Y]} b={[X0 + XMAX + 16, LT_Y]} color={INK} w={2.2} />
      <Linea a={[X0 - 18, LT_Y + 6]} b={[X0 - 4, LT_Y + 6]} color={INK} w={2.2} />
      <Linea a={[X0 + XMAX + 2, LT_Y + 6]} b={[X0 + XMAX + 16, LT_Y + 6]} color={INK} w={2.2} />
      <text x={X0 - 18} y={LT_Y + 22} fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
      {seg ? (
        <g data-testid="recta-dibujo">
          {casi(h(seg[0]), h(seg[1])) ? null : <Linea a={h(seg[0])} b={h(seg[1])} color={AMBAR} w={2.2} />}
          {casi(v(seg[0]), v(seg[1])) ? null : <Linea a={v(seg[0])} b={v(seg[1])} color={AZUL} w={2.2} />}
          {oc && !casi(h(oc[0]), h(oc[1])) ? <Linea a={h(oc[0])} b={h(oc[1])} color={AMBAR} w={1.8} d /> : null}
          {oc && !casi(v(oc[0]), v(oc[1])) ? <Linea a={v(oc[0])} b={v(oc[1])} color={AZUL} w={1.8} d /> : null}
          {(() => {
            const [o, e] = ordena(seg);
            return (
              <>
                {casi(h(o), h(e)) ? null : <RotuloFin a={h(o)} b={h(e)} s={`${caso.n}'`} color={AMBAR} />}
                {casi(v(o), v(e)) ? null : <RotuloFin a={v(o)} b={v(e)} s={`${caso.n}''`} color={AZUL} />}
              </>
            );
          })()}
        </g>
      ) : null}
      <Linea a={A.v} b={A.p} color={INK} w={1} d />
      {/* Guía tras varios fallos: se quita en cuanto la proyección queda bien colocada. */}
      {completa
        ? null
        : (["v", "p"] as const)
            .filter((k) => !col[k] && fallos[k] >= FALLOS_GUIA)
            .map((k) => {
              const otro = col[k === "v" ? "p" : "v"] ? pos[k === "v" ? "p" : "v"] : null;
              const g = guiaDe(caso, k, A, otro);
              if (!g) return null;
              return (
                <g key={k} data-testid={`recta-guia-${k}`} data-abanico={g.abanico ? "true" : "false"} pointerEvents="none">
                  {g.lineas.map(([a, b], i) =>
                    g.abanico ? (
                      <g key={i}>
                        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={COLOR_GUIA} strokeWidth="2.4" strokeDasharray="6 4" strokeLinecap="round" opacity="0.8" />
                        <circle cx={b[0]} cy={b[1]} r="6" fill={COLOR_GUIA} fillOpacity="0.35" stroke={COLOR_GUIA} strokeWidth="1.5" />
                      </g>
                    ) : (
                      <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={COLOR_GUIA} strokeWidth="7" strokeLinecap="round" opacity="0.35" />
                    ),
                  )}
                  {g.abanico
                    ? g.lineas[0][1][0] < g.lineas[0][0][0]
                      ? <Rotulo p={g.lineas[0][1]} s="vale cualquiera" color="#b7791f" dx={-12} dy={4} size={11} anchor="end" />
                      : <Rotulo p={g.lineas[g.lineas.length - 1][1]} s="vale cualquiera" color="#b7791f" dx={0} dy={18} size={11} anchor="middle" />
                    : null}
                  {g.punto ? <circle cx={g.punto[0]} cy={g.punto[1]} r="11" fill="none" stroke={COLOR_GUIA} strokeWidth="3" opacity="0.8" /> : null}
                </g>
              );
            })}
      {/* Colocada una proyección de B, su línea de referencia indica dónde va la otra (a la altura que se quiera). */}
      {!completa && col.v !== col.p ? (
        <g data-testid="recta-referencia-b">
          <line x1={pos[col.v ? "v" : "p"][0]} y1={LT_Y - COMAX} x2={pos[col.v ? "v" : "p"][0]} y2={LT_Y + ALMAX} stroke={VERDE} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.7" />
          {/* Con el abanico de opciones a la vista, el rótulo sobra (se montaría encima). */}
          {fallos[col.v ? "p" : "v"] >= FALLOS_GUIA && (caso.n === "h" || caso.n === "f") ? null : <Rotulo p={[pos[col.v ? "v" : "p"][0], col.v ? LT_Y + ALMAX : LT_Y - COMAX]} s={col.v ? "B' va en esta línea" : "B'' va en esta línea"} color={VERDE} dx={pos[col.v ? "v" : "p"][0] > 470 ? -112 : 6} dy={col.v ? -4 : 12} size={11} />}
        </g>
      ) : null}
      {caso.P ? <Punto p={v(caso.P)} s="P" color={INK} dx={6} dy={-8} /> : null}
      <Punto p={A.v} s="A''" color={AZUL} dx={-24} dy={-6} />
      <Punto p={A.p} s="A'" color={AMBAR} dx={-20} dy={16} />
      {completa ? (
        <g>
          <Linea a={vista.v} b={vista.p} color={INK} w={1} d />
          <Punto p={vista.v} s="B''" color={VERDE} dx={8} dy={-6} />
          {casi(vista.p, A.p) ? null : <Punto p={vista.p} s="B'" color={VERDE} dx={8} dy={16} />}
        </g>
      ) : (
        (["v", "p"] as const).map((k) => {
          const [x, y] = pos[k];
          const color = k === "v" ? AZUL : AMBAR;
          return (
            <g key={k} data-testid={`recta-asa-${k}`} data-colocada={col[k]} style={{ cursor: col[k] ? "default" : "grab" }}>
              <circle cx={x} cy={y} r={col[k] ? 4.5 : 8} fill={color} fillOpacity={col[k] ? 1 : 0.9} stroke="#fff" strokeWidth={col[k] ? 0 : 1.5} />
              <text x={x + (col[k] ? 8 : 12)} y={y + 5} fontSize="13" fontWeight="700" fill={color} fontFamily={SANS}>{k === "v" ? "B''" : "B'"}</text>
            </g>
          );
        })
      )}
    </g>
  );

  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${completa ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>{caso.ok}</Resultado> : null}
    </div>
  );
  const accion = completa ? null : `elige otro punto B de la recta: arrastra B'' y B' para dibujar la ${caso.pide}`;
  const label = "Hoja con la vista en el espacio y el dibujo de una recta: un punto dado y dos proyecciones por colocar";

  return (
    <BenchShell scene="recta-posicion-practica" notes={block.notes} step={0} setStep={() => undefined} extra={extra} nav={<></>} accion={accion} label={label}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MV.w} ${MV.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label={label}
        data-testid="bench-practica"
        data-caso={caso.n}
        data-hecho={completa}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ cursor: arrastra ? "grabbing" : "default", outline: "none" }}
      >
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        <text x="30" y="36" fontSize="14" fontWeight="700" fill={INK} opacity="0.75" fontFamily={SANS}>{`Dibuja la ${caso.pide}`}</text>
        <text x="150" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b7480" fontFamily={SANS}>En el espacio</text>
        <text x={X0 + XMAX / 2} y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b7480" fontFamily={SANS}>En el dibujo</text>
        <line x1="300" y1="70" x2="300" y2="350" stroke="#6b7480" strokeWidth="1" strokeDasharray="2 5" opacity="0.5" />
        {espacio()}
        {dibujo()}
      </svg>
    </BenchShell>
  );
}
