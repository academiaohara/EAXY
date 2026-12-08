"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 7. Perspectiva isométrica y representación de piezas. */

/** Reto: la misma caja de 60 × 40 × 50 mm, ahora en isométrica. Ejes inclinados 30° sobre la horizontal (120° entre ellos)
 *  y el fondo en verdadera magnitud, 50 mm (sin la reducción de la caballera). */
export const LEN = 60;
export const HEIGHT = 40;
export const DEPTH = 50;

type State = { deg: number; depth: number; checked: boolean };
const INITIAL: State = { deg: 0, depth: 0, checked: false };
const pick = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % 5 === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: pick(s.deg, 60), depth: pick(s.depth, 60), checked: s.checked === true };
};

/** Ángulo entre los dos ejes inclinados. */
export const between = (deg: number) => 180 - 2 * deg;

export function checkIso(deg: number, depth: number) {
  const angleOk = deg === 30;
  const depthOk = depth === DEPTH;
  if (angleOk && depthOk) return { ok: true, message: "Conseguido: ejes a 30° de la horizontal, que forman 120° entre sí, y las tres medidas en verdadera magnitud: 60, 40 y 50 mm." };
  if (!angleOk) return { ok: false, message: `Con ejes a ${deg}° de la horizontal, forman ${between(deg)}° entre sí. En isométrica los tres ejes forman 120°.` };
  if (depth === DEPTH / 2) return { ok: false, message: "Esa es la reducción de la caballera. En isométrica el fondo va en verdadera magnitud, como el largo y el alto." };
  return { ok: false, message: `El fondo dibujado mide ${depth} mm y la caja tiene 50 mm de fondo.` };
}

/** Caja del reto: 1,4 px por mm, esquina inferior delantera en O. */
const K = 1.4;
const O = { x: 250, y: 230 };

function IsoBox({ deg, depth, color }: { deg: number; depth: number; color: string }) {
  const t = (deg * Math.PI) / 180;
  const ax = { x: Math.cos(t), y: -Math.sin(t) };
  const ay = { x: -Math.cos(t), y: -Math.sin(t) };
  const P = (l: number, d: number, h: number) => `${O.x + (l * ax.x + d * ay.x) * K},${O.y + (l * ax.y + d * ay.y - h) * K}`;
  return (
    <g stroke={C.ink} strokeWidth={2}>
      <polygon points={[P(0, 0, 0), P(LEN, 0, 0), P(LEN, 0, HEIGHT), P(0, 0, HEIGHT)].join(" ")} fill={`${color}44`} />
      <polygon points={[P(0, 0, 0), P(0, depth, 0), P(0, depth, HEIGHT), P(0, 0, HEIGHT)].join(" ")} fill={`${color}22`} />
      <polygon points={[P(0, 0, HEIGHT), P(LEN, 0, HEIGHT), P(LEN, depth, HEIGHT), P(0, depth, HEIGHT)].join(" ")} fill={`${color}66`} />
    </g>
  );
}

export default function L14Isometrica() {
  const [state, setState] = useNotebookState("tec1-14", INITIAL, validate);
  const result = state.checked ? checkIso(state.deg, state.depth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tres ejes iguales",
      beats: 3,
      tutor: {
        say: ["Isométrica quiere decir «igual medida»: los tres ejes se tratan igual y forman 120° entre sí."],
        doubts: [{ id: "trazar", label: "¿Cómo trazo los ejes a 30°?", message: "Con el cartabón apoyado en la regla horizontal: su ángulo de 30° da directamente la inclinación." }],
      },
    },
    {
      title: "Caballera frente a isométrica",
      beats: 2,
      tutor: {
        say: ["La caballera es rápida y respeta el frente; la isométrica da una imagen más natural, pero deforma todas las caras."],
        doubts: [{ id: "circulos", label: "¿Qué pasa con los círculos?", message: "En isométrica se convierten en elipses. Para piezas con muchos agujeros suele ser mejor la caballera." }],
      },
    },
    {
      title: "Dibuja la caja en isométrica",
      done: solved,
      tutor: {
        say: ["Inclina los ejes y ajusta el fondo para dibujar la caja de 60 × 40 × 50 mm en isométrica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tres ejes que reparten la vuelta: 360° ÷ 3 = 120°. Y aquí no hay reducción." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-14" title="Perspectiva isométrica y representación de piezas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejes a 120°">Tres ejes iguales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un eje vertical para el alto y dos inclinados 30° sobre la horizontal para el largo y el fondo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los tres forman 120° entre sí: se reparten la vuelta completa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las medidas se llevan sobre cada eje en verdadera magnitud y se cierran las caras con paralelas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejes isométricos y una caja dibujada sobre ellos">
                    <line x1={O.x} x2={O.x} y1={O.y} y2={40} stroke={C.muted} />
                    <line x1={O.x} x2={O.x + 190 * 0.866} y1={O.y} y2={O.y - 95} stroke={C.muted} />
                    <line x1={O.x} x2={O.x - 190 * 0.866} y1={O.y} y2={O.y - 95} stroke={C.muted} />
                    <line x1={O.x - 40} x2={O.x + 40} y1={O.y} y2={O.y} stroke={C.muted} strokeDasharray="3 3" />
                    <text x={O.x + 48} y={O.y - 6} fontSize={12} fill={C.curve}>
                      30°
                    </text>
                    {beat >= 1 && (
                      <text x={O.x + 10} y={56} fontSize={12} fill={C.derivative}>
                        120°
                      </text>
                    )}
                    {beat >= 2 && <IsoBox deg={30} depth={DEPTH} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuál conviene">Caballera frente a isométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Caballera: frente real, fondo a 45° y a la mitad. Un agujero frontal sigue siendo un círculo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Isométrica: tres ejes con la misma escala y una imagen más equilibrada, pero el círculo se ve como una elipse.</p>
                    <Note tone="blue">Muchos círculos: caballera. Caras parecidas sin círculos: isométrica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Círculo en caballera y elipse en isométrica">
                    <rect x={50} y={110} width={120} height={100} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={2} />
                    <circle cx={110} cy={160} r={32} fill="#fff" stroke={C.ink} strokeWidth={2} />
                    <text x={110} y={240} textAnchor="middle" fontSize={12} fill={C.curve}>
                      caballera
                    </text>
                    {beat >= 1 && <polygon points="270,190 374,130 374,30 270,90" fill={`${C.secant}33`} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 1 && <ellipse cx={322} cy={110} rx={24} ry={38} transform="rotate(-30 322 110)" fill="#fff" stroke={C.ink} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={322} y={240} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        isométrica
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja la caja en isométrica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La caja mide 60 mm de largo, 40 de alto y 50 de fondo. Inclina los ejes y ajusta el fondo para dibujarla en perspectiva isométrica.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas. El ángulo se mide desde la horizontal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: inclinación de los ejes y fondo de la caja en isométrica">
                  <IsoBox deg={state.deg} depth={state.depth} color={solved ? C.tangent : C.secant} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`ángulo entre ejes: ${between(state.deg)}°`}
                  </text>
                  <Scale x0={190} y={270} width={180} min={0} max={60} step={5} value={state.deg} label="inclinación de los ejes" unit="°" color={C.point} onChange={(v) => setState((s) => (s.deg === v ? s : { ...s, deg: v, checked: false }))} />
                  <Scale x0={190} y={302} width={180} min={0} max={60} step={5} value={state.depth} label="fondo dibujado" unit="mm" color={C.derivative} onChange={(v) => setState((s) => (s.depth === v ? s : { ...s, depth: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
