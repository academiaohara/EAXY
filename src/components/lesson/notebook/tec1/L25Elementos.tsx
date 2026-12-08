"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 2. Elementos estructurales: vigas, pilares, tirantes y arcos. */

/** Reto: una viga de 12 m apoyada en pilares en sus extremos. Hay dos pilares más que colocar, y ningún tramo de viga
 *  entre pilares puede pasar de 4 m. Solución: pilares en 4 y 8 m. */
export const LENGTH = 12;
export const MAX_SPAN = 4;

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 2, b: 10, checked: false };
const pos = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 11 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: pos(s.a, 2), b: pos(s.b, 10), checked: s.checked === true };
};

/** Tramos de viga entre pilares, en metros, de izquierda a derecha. */
export const spans = (a: number, b: number) => {
  const p = [0, Math.min(a, b), Math.max(a, b), LENGTH];
  return [p[1] - p[0], p[2] - p[1], p[3] - p[2]];
};

export function checkPillars(a: number, b: number) {
  if (a === b) return { ok: false, message: "Los dos pilares están en el mismo sitio: uno de ellos no trabaja." };
  const s = spans(a, b);
  const worst = Math.max(...s);
  if (worst <= MAX_SPAN) return { ok: true, message: "Conseguido: tres tramos de 4 m. La viga reparte la carga a cuatro pilares y ninguno de sus tramos se dobla de más." };
  return { ok: false, message: `Hay un tramo de ${worst} m sin apoyo: la viga se dobla demasiado. Ningún tramo puede pasar de 4 m.` };
}

/** Dibujo del reto: 30 px por metro. */
const X0 = 60;
const PX = 30;
const BEAM = 140;
const GROUND = 250;

export default function L25Elementos() {
  const [state, setState] = useNotebookState("tec1-25", INITIAL, validate);
  const result = state.checked ? checkPillars(state.a, state.b) : null;
  const solved = result?.ok === true;
  const posts = [0, Math.min(state.a, state.b), Math.max(state.a, state.b), LENGTH];
  const s = spans(state.a, state.b);
  const sag = (l: number) => Math.min(40, (l * l * l) / 8);
  const beamPath = `M${X0},${BEAM} ` + s.map((l, i) => `Q${X0 + (posts[i] + l / 2) * PX},${BEAM + 2 * sag(l)} ${X0 + posts[i + 1] * PX},${BEAM}`).join(" ");

  const pages: NotebookPage[] = [
    {
      title: "Piezas con una función",
      beats: 3,
      tutor: {
        say: ["Cada elemento de una estructura tiene una forma pensada para lo que hace."],
        doubts: [{ id: "perfil", label: "¿Por qué las vigas tienen forma de I?", message: "Al doblarse, la viga trabaja sobre todo arriba y abajo. La I pone allí el material y ahorra el del centro." }],
      },
    },
    {
      title: "El camino de las cargas",
      beats: 2,
      tutor: {
        say: ["Cada elemento recibe la carga y la pasa al siguiente, hasta el terreno."],
        doubts: [{ id: "zapata", label: "¿Para qué es la zapata?", message: "Reparte el peso del pilar en una superficie grande para que el terreno no se hunda." }],
      },
    },
    {
      title: "Coloca los pilares",
      done: solved,
      tutor: {
        say: ["Mueve los dos pilares para que ningún tramo de viga quede sin apoyo más de 4 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "12 m repartidos en tres tramos que no pasen de 4 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-25" title="Elementos estructurales: vigas, pilares, tirantes y arcos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pilar, viga, tirante, arco">Piezas con una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pilar: vertical, lleva las cargas hacia abajo. Viga: horizontal, apoyada en sus extremos, reparte la carga a los pilares.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tirante: cable o barra que trabaja estirándose para sujetar o colgar algo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Arco: curvo, lleva la carga a los apoyos empujando.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pilares y viga, un tirante y un arco">
                    <rect x={40} y={110} width={160} height={14} fill={`${C.secant}55`} stroke={C.ink} />
                    <rect x={50} y={124} width={14} height={110} fill={`${C.muted}55`} stroke={C.ink} />
                    <rect x={176} y={124} width={14} height={110} fill={`${C.muted}55`} stroke={C.ink} />
                    <text x={120} y={100} textAnchor="middle" fontSize={12} fill={C.secant}>
                      viga
                    </text>
                    <text x={57} y={254} textAnchor="middle" fontSize={12} fill={C.muted}>
                      pilar
                    </text>
                    {beat >= 1 && <line x1={250} x2={250} y1={40} y2={160} stroke={C.ink} strokeWidth={4} />}
                    {beat >= 1 && <line x1={250} x2={340} y1={60} y2={120} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <rect x={250} y={112} width={100} height={30} fill={`${C.secant}33`} stroke={C.ink} />}
                    {beat >= 1 && (
                      <text x={350} y={100} fontSize={12} fill={C.curve}>
                        tirante
                      </text>
                    )}
                    {beat >= 2 && <path d="M300,250 A80,70 0 0 1 460,250" fill="none" stroke={C.tangent} strokeWidth={8} />}
                    {beat >= 2 && (
                      <text x={380} y={270} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        arco
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de arriba abajo">El camino de las cargas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La cubierta y el suelo de cada planta cargan sobre las vigas; las vigas, sobre los pilares.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los pilares bajan la carga a los cimientos, que la reparten sobre el terreno.</p>
                    <Note tone="blue">Si un eslabón falla, la carga no llega al suelo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de la carga: cubierta, viga, pilar, cimiento, terreno">
                    {["cubierta", "viga", "pilar", "cimiento", "terreno"].map((t, i) => (
                      <g key={t}>
                        <Card x={240} y={36 + i * 60} w={150} h={36} label={t} color={i < 3 ? C.curve : C.tangent} active={i < 3 || beat >= 1} />
                        {i < 4 && (i < 2 || beat >= 1) && <Arrow x1={240} y1={56 + i * 60} x2={240} y2={74 + i * 60} color={C.muted} width={2} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca los pilares</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una viga de 12 m se apoya en dos pilares en sus extremos. Coloca dos pilares más para que ningún tramo de viga sin apoyo pase de 4 m.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas. La curva de la viga exagera cuánto se dobla cada tramo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de dos pilares bajo una viga de 12 metros">
                  <line x1={X0 - 20} x2={X0 + LENGTH * PX + 20} y1={GROUND} y2={GROUND} stroke={C.muted} strokeWidth={2} />
                  {posts.map((p, i) => (
                    <rect key={i} x={X0 + p * PX - 6} y={BEAM + 4} width={12} height={GROUND - BEAM - 4} fill={i === 0 || i === 3 ? `${C.muted}66` : `${C.point}66`} stroke={C.ink} />
                  ))}
                  <path d={beamPath} fill="none" stroke={solved ? C.tangent : C.secant} strokeWidth={8} strokeLinecap="round" />
                  {s.map((l, i) => (
                    <text key={i} x={X0 + (posts[i] + l / 2) * PX} y={BEAM - 14} textAnchor="middle" fontSize={12} fill={l > MAX_SPAN ? C.derivative : C.muted}>
                      {l > 0 ? `${l} m` : ""}
                    </text>
                  ))}
                  <Scale x0={150} y={276} width={220} min={1} max={11} step={1} value={state.a} label="pilar A" unit="m" color={C.point} onChange={(v) => setState((st) => (st.a === v ? st : { ...st, a: v, checked: false }))} />
                  <Scale x0={150} y={306} width={220} min={1} max={11} step={1} value={state.b} label="pilar B" unit="m" color={C.point} onChange={(v) => setState((st) => (st.b === v ? st : { ...st, b: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
