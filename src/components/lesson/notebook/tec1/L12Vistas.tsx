"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 5. Vistas de un objeto: alzado, planta y perfil. */

/** Reto: pieza de cubos sobre una base de 2 × 2 casillas, todas ocupadas. Alzado (columnas izquierda y derecha): 2 y 3 cubos.
 *  Perfil (filas delantera y trasera): 1 y 3. Única pieza: delante 1 y 1, detrás 2 y 3. */
export const CELLS = ["delante izquierda", "delante derecha", "detrás izquierda", "detrás derecha"] as const;
export const TARGET_FRONT = [2, 3];
export const TARGET_SIDE = [1, 3];

type State = { h: number[]; checked: boolean };
const INITIAL: State = { h: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.h) && s.h.length === 4 && s.h.every((v) => Number.isInteger(v) && v >= 0 && v <= 3);
  return { h: ok ? (s.h as number[]) : INITIAL.h, checked: s.checked === true };
};

/** Alzado: altura de cada columna (izquierda, derecha). Perfil: altura de cada fila (delante, detrás). */
export const frontView = (h: number[]) => [Math.max(h[0], h[2]), Math.max(h[1], h[3])];
export const sideView = (h: number[]) => [Math.max(h[0], h[1]), Math.max(h[2], h[3])];
const same = (a: number[], b: number[]) => a.every((v, i) => v === b[i]);

export function checkViews(h: number[]) {
  const plan = h.every((v) => v > 0);
  const front = same(frontView(h), TARGET_FRONT);
  const side = same(sideView(h), TARGET_SIDE);
  if (plan && front && side) return { ok: true, message: "Conseguido: delante 1 y 1, detrás 2 y 3. Ninguna vista sola basta: el alzado no dice qué columnas están detrás y el perfil no dice cuáles a la izquierda." };
  const bad = [!plan && "la planta (las cuatro casillas tienen cubos)", !front && "el alzado", !side && "el perfil"].filter(Boolean);
  return { ok: false, message: `No coincide ${bad.join(", ni ")}.` };
}

/** Cubos de 18 px en las vistas. */
const U = 18;
const GROUND = 120;

/** Silueta de una vista: columnas de alturas dadas, desde x0. */
function View({ x0, heights, dashed, color }: { x0: number; heights: number[]; dashed?: boolean; color: string }) {
  return (
    <g>
      {heights.map((v, i) =>
        Array.from({ length: v }, (_, k) => (
          <rect key={`${i}-${k}`} x={x0 + i * U} y={GROUND - (k + 1) * U} width={U} height={U} fill={dashed ? "none" : `${color}33`} stroke={color} strokeWidth={dashed ? 1.5 : 1} strokeDasharray={dashed ? "4 3" : undefined} />
        )),
      )}
    </g>
  );
}

/** Proyección isométrica de la vista previa. */
const S = 22;
const OX = 380;
const OY = 110;
const P = (x: number, y: number, z: number) => `${OX + (x - y) * S * 0.866},${OY + (x + y) * S * 0.5 - z * S}`;
function Cube({ x, y, z, color }: { x: number; y: number; z: number; color: string }) {
  return (
    <g stroke={C.ink} strokeWidth={0.8}>
      <polygon points={[P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)].join(" ")} fill={`${color}55`} />
      <polygon points={[P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)].join(" ")} fill={`${color}88`} />
      <polygon points={[P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)].join(" ")} fill={`${color}33`} />
    </g>
  );
}

export default function L12Vistas() {
  const [state, setState] = useNotebookState("tec1-12", INITIAL, validate);
  const result = state.checked ? checkViews(state.h) : null;
  const solved = result?.ok === true;
  const col = solved ? C.tangent : C.secant;
  /** Casillas en la isométrica: x = columna, y = 0 detrás y 1 delante. Se pintan de atrás adelante. */
  const cubes = [
    { i: 2, x: 0, y: 0 },
    { i: 3, x: 1, y: 0 },
    { i: 0, x: 0, y: 1 },
    { i: 1, x: 1, y: 1 },
  ].flatMap((c) => Array.from({ length: state.h[c.i] }, (_, z) => ({ ...c, z })));
  const setH = (i: number, v: number) => setState((s) => (s.h[i] === v ? s : { h: s.h.map((w, j) => (j === i ? v : w)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Alzado, planta y perfil",
      beats: 3,
      tutor: {
        say: ["Cada vista es lo que se ve mirando la pieza desde un lado, sin perspectiva. Muestra dos de sus tres medidas."],
        doubts: [{ id: "cuantas", label: "¿Siempre hacen falta tres vistas?", message: "No: solo las necesarias. Una pieza sencilla, como una arandela, queda definida con dos." }],
      },
    },
    {
      title: "Cómo se colocan las vistas",
      beats: 2,
      tutor: {
        say: ["Las vistas se dibujan alineadas para poder pasar medidas de una a otra con una línea."],
        doubts: [{ id: "ocultas", label: "¿Cómo se dibuja lo que no se ve?", message: "Las aristas ocultas van con trazo discontinuo; las visibles, con trazo continuo grueso." }],
      },
    },
    {
      title: "Construye la pieza",
      done: solved,
      tutor: {
        say: ["Levanta cubos en las cuatro casillas para que el alzado y el perfil coincidan con los discontinuos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El perfil dice que la fila de delante solo tiene 1 cubo de alto: las dos casillas de delante llevan 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-12" title="Vistas de un objeto: alzado, planta y perfil" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mirar de frente, desde arriba y de lado">Alzado, planta y perfil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Alzado: la pieza vista de frente. Muestra el ancho y el alto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Planta: vista desde arriba. Muestra el ancho y el fondo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Perfil: vista de lado. Muestra el alto y el fondo.</p>
                    <Note tone="blue">Como alzado se elige la vista que más información da.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una pieza escalonada y sus tres vistas">
                    <Cube x={0} y={0} z={0} color={C.secant} />
                    <Cube x={0} y={0} z={1} color={C.secant} />
                    <Cube x={1} y={0} z={0} color={C.secant} />
                    <Cube x={0} y={1} z={0} color={C.secant} />
                    <Cube x={1} y={1} z={0} color={C.secant} />
                    <View x0={60} heights={[2, 1]} color={C.curve} />
                    <text x={78} y={GROUND + 18} textAnchor="middle" fontSize={12} fill={C.curve}>
                      alzado
                    </text>
                    {beat >= 1 && <rect x={60} y={150} width={2 * U} height={2 * U} fill={`${C.derivative}33`} stroke={C.derivative} />}
                    {beat >= 1 && <line x1={60 + U} x2={60 + U} y1={150} y2={150 + 2 * U} stroke={C.derivative} />}
                    {beat >= 1 && <line x1={60} x2={60 + 2 * U} y1={150 + U} y2={150 + U} stroke={C.derivative} />}
                    {beat >= 1 && (
                      <text x={78} y={210} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        planta
                      </text>
                    )}
                    {beat >= 2 && <View x0={150} heights={[1, 2]} color={C.tangent} />}
                    {beat >= 2 && (
                      <text x={168} y={GROUND + 18} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        perfil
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
              <PageHeading eyebrow="Explicar · vistas alineadas">Cómo se colocan las vistas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La planta va debajo del alzado y el perfil a su lado. Alzado y planta comparten el ancho; alzado y perfil, el alto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Planta y perfil comparten el fondo. Por eso una medida se traslada de una vista a otra con líneas finas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alzado, planta y perfil alineados con líneas de referencia">
                    <rect x={100} y={60} width={120} height={80} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <rect x={100} y={180} width={120} height={60} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2} />
                    <rect x={270} y={60} width={60} height={80} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                    <line x1={100} x2={100} y1={140} y2={180} stroke={C.muted} strokeDasharray="3 3" />
                    <line x1={220} x2={220} y1={140} y2={180} stroke={C.muted} strokeDasharray="3 3" />
                    <line x1={220} x2={270} y1={60} y2={60} stroke={C.muted} strokeDasharray="3 3" />
                    <line x1={220} x2={270} y1={140} y2={140} stroke={C.muted} strokeDasharray="3 3" />
                    {beat >= 1 && <path d="M220,180 L250,180 A20,20 0 0 0 270,160 L270,140" fill="none" stroke={C.muted} strokeDasharray="3 3" />}
                    {beat >= 1 && <path d="M220,240 L280,240 A50,50 0 0 0 330,190 L330,140" fill="none" stroke={C.muted} strokeDasharray="3 3" />}
                    <text x={160} y={104} textAnchor="middle" fontSize={12} fill={C.curve}>
                      alzado
                    </text>
                    <text x={160} y={214} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      planta
                    </text>
                    <text x={300} y={104} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      perfil
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye la pieza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una pieza de cubos ocupa las cuatro casillas de una base de 2 × 2. Levanta cubos en cada casilla para que el alzado y el perfil coincidan con los dibujados en discontinuo.</p>
                <p className="nb-caption">Arrastra los puntos de las cuatro escalas de altura. A la derecha se ve la pieza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: alturas de cubos que dan el alzado y el perfil pedidos">
                  <View x0={50} heights={frontView(state.h)} color={C.curve} />
                  <View x0={50} heights={TARGET_FRONT} dashed color={C.ink} />
                  <text x={68} y={GROUND + 16} textAnchor="middle" fontSize={12} fill={C.curve}>
                    alzado
                  </text>
                  <View x0={140} heights={sideView(state.h)} color={C.tangent} />
                  <View x0={140} heights={TARGET_SIDE} dashed color={C.ink} />
                  <text x={158} y={GROUND + 16} textAnchor="middle" fontSize={12} fill={C.tangent}>
                    perfil
                  </text>
                  <text x={158} y={GROUND + 30} textAnchor="middle" fontSize={10} fill={C.muted}>
                    delante · detrás
                  </text>
                  {[2, 3, 0, 1].map((i, k) => (
                    <rect key={i} x={50 + (k % 2) * U} y={160 + Math.floor(k / 2) * U} width={U} height={U} fill={state.h[i] > 0 ? `${C.derivative}44` : "none"} stroke={C.derivative} />
                  ))}
                  <text x={68} y={212} textAnchor="middle" fontSize={12} fill={C.derivative}>
                    planta
                  </text>
                  {cubes.map((c) => (
                    <Cube key={`${c.i}-${c.z}`} x={c.x} y={c.y} z={c.z} color={col} />
                  ))}
                  <polygon points={[P(0, 0, 0), P(2, 0, 0), P(2, 2, 0), P(0, 2, 0)].join(" ")} fill="none" stroke={C.muted} strokeDasharray="3 3" />
                  {CELLS.map((name, i) => (
                    <Scale key={name} x0={330} y={228 + i * 24} width={60} min={0} max={3} step={1} value={state.h[i]} label={name} unit="" color={i < 2 ? C.point : C.derivative} onChange={(v) => setH(i, v)} />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
