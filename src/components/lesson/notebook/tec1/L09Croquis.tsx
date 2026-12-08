"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 2. Bocetos y croquis. */

/** Reto: croquis de una tapa de 60 × 40 mm con un agujero de Ø 20 mm, en papel cuadriculado de 10 mm por cuadro.
 *  Hay que encajar el contorno en 6 × 4 cuadros. */
export const W_MM = 60;
export const H_MM = 40;
export const CELL_MM = 10;

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 1, h: 1, checked: false };
const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 10 ? v : 1);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: int(s.w), h: int(s.h), checked: s.checked === true };
};

export function checkSketch(w: number, h: number) {
  const ww = W_MM / CELL_MM;
  const hh = H_MM / CELL_MM;
  if (w === ww && h === hh) return { ok: true, message: "Conseguido: 6 × 4 cuadros de 10 mm son 60 × 40 mm. El croquis guarda las proporciones de la tapa y ya se puede acotar." };
  if (w * hh === h * ww) return { ok: false, message: `${w} × ${h} cuadros tiene la forma de la tapa, pero no su tamaño: cada cuadro vale 10 mm.` };
  return { ok: false, message: `${w} × ${h} cuadros son ${w * CELL_MM} × ${h * CELL_MM} mm. La tapa mide 60 × 40 mm.` };
}

/** Cuadrícula del reto: 22 px por cuadro. */
const G = 22;
const GX = 120;
const GY = 20;

/** Trazo «a mano alzada»: un rectángulo con las esquinas algo movidas. */
const wobbly = (x: number, y: number, w: number, h: number) => `M${x + 2},${y - 1} L${x + w - 1},${y + 2} L${x + w + 2},${y + h - 2} L${x - 1},${y + h + 1} Z`;

export default function L09Croquis() {
  const [state, setState] = useNotebookState("tec1-09", INITIAL, validate);
  const result = state.checked ? checkSketch(state.w, state.h) : null;
  const solved = result?.ok === true;
  const r = Math.min(state.w, state.h) * G * 0.25;

  const pages: NotebookPage[] = [
    {
      title: "Boceto, croquis y plano",
      beats: 3,
      tutor: {
        say: ["Un objeto se dibuja de forma distinta según el momento del proyecto: para pensar, para comunicar o para fabricar."],
        doubts: [{ id: "mano", label: "¿A mano alzada es dibujar mal?", message: "No: las líneas deben ser claras y las proporciones razonables. Lo que cambia es que no se usan instrumentos." }],
      },
    },
    {
      title: "Cómo se hace un croquis",
      beats: 3,
      tutor: {
        say: ["El croquis se dibuja a mano, pero proporcionado y con medidas. El papel cuadriculado ayuda a mantener las proporciones."],
        doubts: [{ id: "medir", label: "¿Con qué tomo las medidas?", message: "Con una regla o, mejor, con un calibre (pie de rey) si la pieza es pequeña." }],
      },
    },
    {
      title: "Encaja el croquis",
      done: solved,
      tutor: {
        say: ["Dibuja el contorno de la tapa en la cuadrícula con sus proporciones reales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada cuadro vale 10 mm: 60 mm son 6 cuadros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-09" title="Bocetos y croquis" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pensar, comunicar, fabricar">Boceto, croquis y plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Boceto: dibujo rápido a mano alzada, sin medidas. Sirve para probar ideas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Croquis: a mano alzada, pero proporcionado y acotado. Sirve para comunicar una idea o tomar las medidas de un objeto real.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Plano: hecho con instrumentos, a escala y con normas. Es el documento con el que se fabrica.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma tapa en boceto, croquis y plano">
                    <path d={wobbly(30, 100, 110, 72)} fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <path d={wobbly(36, 104, 100, 66)} fill="none" stroke={C.muted} strokeWidth={1} />
                    <circle cx={86} cy={137} r={15} fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <text x={85} y={210} textAnchor="middle" fontSize={12} fill={C.curve}>
                      boceto
                    </text>
                    {beat >= 1 && <path d={wobbly(180, 100, 110, 72)} fill="none" stroke={C.ink} strokeWidth={1.5} />}
                    {beat >= 1 && <circle cx={235} cy={136} r={18} fill="none" stroke={C.ink} strokeWidth={1.5} />}
                    {beat >= 1 && (
                      <text x={235} y={92} textAnchor="middle" fontSize={11} fill={C.ink}>
                        60
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={296} y={140} fontSize={11} fill={C.ink}>
                        40
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={235} y={210} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        croquis
                      </text>
                    )}
                    {beat >= 2 && <rect x={330} y={100} width={110} height={72} fill="none" stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && <circle cx={385} cy={136} r={18} fill="none" stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && <line x1={330} x2={440} y1={88} y2={88} stroke={C.ink} strokeWidth={0.8} />}
                    {beat >= 2 && (
                      <text x={385} y={84} textAnchor="middle" fontSize={11} fill={C.ink}>
                        60
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={385} y={210} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        plano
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
              <PageHeading eyebrow="Explicar · de fuera hacia dentro">Cómo se hace un croquis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primero se encaja el contorno: un rectángulo con las proporciones de la pieza, contando cuadros.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se añaden los detalles: agujeros, rebajes, chaflanes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por último se mide la pieza real y se escriben las cotas.</p>
                    <Note tone="blue">El croquis guarda las proporciones aunque no esté a escala exacta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Croquis en papel cuadriculado paso a paso">
                    {Array.from({ length: 13 }, (_, i) => (
                      <line key={`v${i}`} x1={80 + i * 26} x2={80 + i * 26} y1={40} y2={274} stroke={C.muted} strokeWidth={0.4} />
                    ))}
                    {Array.from({ length: 10 }, (_, i) => (
                      <line key={`h${i}`} x1={80} x2={392} y1={40 + i * 26} y2={40 + i * 26} stroke={C.muted} strokeWidth={0.4} />
                    ))}
                    <path d={wobbly(132, 92, 156, 104)} fill="none" stroke={C.ink} strokeWidth={2} />
                    {beat >= 1 && <circle cx={210} cy={144} r={26} fill="none" stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={210} y={82} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        60
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={300} y={148} fontSize={12} fill={C.derivative}>
                        40
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={244} y={186} fontSize={12} fill={C.derivative}>
                        Ø 20
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encaja el croquis</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una tapa mide 60 × 40 mm y tiene un agujero en el centro. Encaja su contorno en el papel cuadriculado, donde cada cuadro vale 10 mm.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de ancho y alto, en cuadros.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: contorno de la tapa en cuadros de 10 milímetros">
                  {Array.from({ length: 11 }, (_, i) => (
                    <line key={`v${i}`} x1={GX + i * G} x2={GX + i * G} y1={GY} y2={GY + 10 * G} stroke={C.muted} strokeWidth={0.4} />
                  ))}
                  {Array.from({ length: 11 }, (_, i) => (
                    <line key={`h${i}`} x1={GX} x2={GX + 10 * G} y1={GY + i * G} y2={GY + i * G} stroke={C.muted} strokeWidth={0.4} />
                  ))}
                  <path d={wobbly(GX, GY, state.w * G, state.h * G)} fill={solved ? `${C.tangent}22` : "none"} stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                  <circle cx={GX + (state.w * G) / 2} cy={GY + (state.h * G) / 2} r={r} fill="none" stroke={C.ink} strokeWidth={1.5} />
                  <text x={GX - 10} y={GY + 14} textAnchor="end" fontSize={11} fill={C.muted}>
                    1 cuadro
                  </text>
                  <text x={GX - 10} y={GY + 28} textAnchor="end" fontSize={11} fill={C.muted}>
                    = 10 mm
                  </text>
                  <Scale x0={150} y={268} width={198} min={1} max={10} step={1} value={state.w} label="ancho" unit="cuadros" color={C.point} onChange={(v) => setState((s) => (s.w === v ? s : { ...s, w: v, checked: false }))} />
                  <Scale x0={150} y={302} width={198} min={1} max={10} step={1} value={state.h} label="alto" unit="cuadros" color={C.derivative} onChange={(v) => setState((s) => (s.h === v ? s : { ...s, h: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
