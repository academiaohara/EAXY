"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 1. Instrumentos de dibujo y trazados básicos. */

/** Reto: el segmento AB está inclinado 30°. Girar la recta que pasa por su punto medio hasta que sea su mediatriz (120°). */
export const AB_DEG = 30;
export const TARGET = 120;

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.deg === "number" && Number.isInteger(s.deg) && s.deg % 15 === 0 && s.deg >= 0 && s.deg <= 165;
  return { deg: ok ? (s.deg as number) : 0, checked: s.checked === true };
};

/** Ángulo agudo (o recto) entre la recta y AB. */
export const angleWithAB = (deg: number) => {
  const d = Math.abs(deg - AB_DEG) % 180;
  return Math.min(d, 180 - d);
};

export function checkBisector(deg: number) {
  const a = angleWithAB(deg);
  if (a === 90) return { ok: true, message: "Conseguido: la recta forma 90° con AB y pasa por su punto medio. Es la mediatriz: cada punto suyo está a la misma distancia de A que de B." };
  if (a === 0) return { ok: false, message: "La recta coincide con AB. La mediatriz tiene que cortarlo en ángulo recto." };
  return { ok: false, message: `La recta forma ${a}° con AB. La mediatriz es perpendicular: tiene que formar 90°.` };
}

const A = { x: 140, y: 190 };
const L = 200;
const B = { x: A.x + L * Math.cos((AB_DEG * Math.PI) / 180), y: A.y - L * Math.sin((AB_DEG * Math.PI) / 180) };
const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
/** Marcas de compás (radio 120) desde A y B que se cortan sobre la mediatriz. */
const R_ARC = 120;
const H = Math.sqrt(R_ARC * R_ARC - (L / 2) * (L / 2));
const U = { x: Math.cos(((AB_DEG + 90) * Math.PI) / 180), y: -Math.sin(((AB_DEG + 90) * Math.PI) / 180) };
const TICKS = [A, B].flatMap((c) =>
  [1, -1].map((sgn) => {
    const p = { x: M.x + sgn * H * U.x, y: M.y + sgn * H * U.y };
    const f = Math.atan2(p.y - c.y, p.x - c.x);
    const at = (g: number) => `${c.x + R_ARC * Math.cos(g)},${c.y + R_ARC * Math.sin(g)}`;
    return `M${at(f - 0.22)} A${R_ARC},${R_ARC} 0 0 1 ${at(f + 0.22)}`;
  }),
);

export default function L08Trazados() {
  const [state, setState] = useNotebookState("tec1-08", INITIAL, validate);
  const result = state.checked ? checkBisector(state.deg) : null;
  const solved = result?.ok === true;
  const t = (state.deg * Math.PI) / 180;
  const dx = 130 * Math.cos(t);
  const dy = -130 * Math.sin(t);

  const pages: NotebookPage[] = [
    {
      title: "Los instrumentos",
      beats: 3,
      tutor: {
        say: ["El dibujo técnico es un lenguaje con normas: un plano hecho en Madrid se puede fabricar en Tokio sin hablar el mismo idioma."],
        doubts: [{ id: "angulos", label: "¿Qué ángulos tienen la escuadra y el cartabón?", message: "La escuadra tiene 90°, 45° y 45°. El cartabón, 90°, 60° y 30°. Combinándolos salen también 15°, 75°, 105°…" }],
      },
    },
    {
      title: "Paralelas, perpendiculares y mediatriz",
      beats: 3,
      tutor: {
        say: ["Con escuadra y cartabón se trazan paralelas y perpendiculares; con el compás, la mediatriz."],
        doubts: [{ id: "mediatriz", label: "¿Qué tiene de especial la mediatriz?", message: "Cada uno de sus puntos está a la misma distancia de los dos extremos del segmento." }],
      },
    },
    {
      title: "Traza la mediatriz",
      done: solved,
      tutor: {
        say: ["Gira la recta que pasa por el punto medio de AB hasta que sea su mediatriz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "AB está inclinado 30°. Una perpendicular forma 90° con él." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-08" title="Instrumentos de dibujo y trazados básicos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada instrumento, su trabajo">Los instrumentos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La regla mide y traza rectas. El trazo debe ser fino y seguro: un trazo grueso cambia la medida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La escuadra (90°, 45°, 45°) y el cartabón (90°, 60°, 30°) trazan paralelas, perpendiculares y ángulos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El compás traza arcos y circunferencias; el transportador mide ángulos.</p>
                    <Note tone="blue">Un lápiz afilado y una hoja limpia son parte del dibujo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla, escuadra, cartabón y compás">
                    <rect x={40} y={40} width={400} height={30} fill={`${C.secant}33`} stroke={C.ink} />
                    {Array.from({ length: 21 }, (_, i) => (
                      <line key={i} x1={50 + i * 19} x2={50 + i * 19} y1={40} y2={i % 5 === 0 ? 56 : 50} stroke={C.ink} />
                    ))}
                    {beat >= 1 && <polygon points="60,260 200,260 60,120" fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <polygon points="230,260 390,260 230,168" fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={96} y={250} fontSize={12} fill={C.curve}>
                        escuadra
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={250} y={250} fontSize={12} fill={C.derivative}>
                        cartabón
                      </text>
                    )}
                    {beat >= 2 && <circle cx={400} cy={150} r={40} fill="none" stroke={C.tangent} strokeWidth={2} />}
                    {beat >= 2 && <line x1={400} x2={430} y1={150} y2={95} stroke={C.ink} strokeWidth={3} />}
                    {beat >= 2 && <line x1={440} x2={430} y1={150} y2={95} stroke={C.ink} strokeWidth={3} />}
                    {beat >= 2 && (
                      <text x={400} y={210} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        compás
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
              <PageHeading eyebrow="Explicar · trazados básicos">Paralelas, perpendiculares y mediatriz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Paralelas: nunca se cortan. Se apoya la escuadra en el cartabón y se desliza sin girarla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Perpendiculares: se cortan a 90°. Se apoya un cateto en la recta y se traza por el otro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Mediatriz de AB: dos arcos del mismo radio desde A y desde B se cortan en dos puntos; la recta que los une es la mediatriz.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas paralelas, perpendicular y mediatriz">
                    {beat === 0 && [0, 1, 2].map((k) => <line key={k} x1={60} x2={420} y1={90 + k * 60} y2={60 + k * 60} stroke={k === 0 ? C.ink : C.curve} strokeWidth={2} />)}
                    {beat === 1 && <line x1={60} x2={420} y1={200} y2={200} stroke={C.ink} strokeWidth={2} />}
                    {beat === 1 && <line x1={240} x2={240} y1={60} y2={260} stroke={C.derivative} strokeWidth={2} />}
                    {beat === 1 && <polyline points="240,186 254,186 254,200" fill="none" stroke={C.derivative} />}
                    {beat === 2 && (
                      <g>
                        <line x1={140} x2={340} y1={170} y2={170} stroke={C.ink} strokeWidth={2.5} />
                        <circle cx={140} cy={170} r={4} fill={C.ink} />
                        <circle cx={340} cy={170} r={4} fill={C.ink} />
                        <text x={130} y={190} textAnchor="end" fontSize={13} fill={C.ink}>
                          A
                        </text>
                        <text x={350} y={190} fontSize={13} fill={C.ink}>
                          B
                        </text>
                        <path d="M 240,47 A 160,160 0 0 1 240,293" fill="none" stroke={C.muted} strokeDasharray="4 4" />
                        <path d="M 240,47 A 160,160 0 0 0 240,293" fill="none" stroke={C.muted} strokeDasharray="4 4" />
                        <line x1={240} x2={240} y1={40} y2={300} stroke={C.tangent} strokeWidth={2.5} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Traza la mediatriz</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El segmento AB está inclinado 30° sobre la horizontal. Gira la recta que pasa por su punto medio hasta que sea su mediatriz.</p>
                <p className="nb-caption">Arrastra el punto de la escala de giro. El giro se mide desde la horizontal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: girar la recta hasta la mediatriz de AB">
                  <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.ink} strokeWidth={2.5} />
                  <circle cx={A.x} cy={A.y} r={4} fill={C.ink} />
                  <circle cx={B.x} cy={B.y} r={4} fill={C.ink} />
                  <text x={A.x - 10} y={A.y + 16} textAnchor="end" fontSize={13} fill={C.ink}>
                    A
                  </text>
                  <text x={B.x + 10} y={B.y - 6} fontSize={13} fill={C.ink}>
                    B
                  </text>
                  <line x1={M.x - dx} y1={M.y - dy} x2={M.x + dx} y2={M.y + dy} stroke={solved ? C.tangent : C.point} strokeWidth={2.5} />
                  <circle cx={M.x} cy={M.y} r={4} fill={C.point} />
                  {solved && TICKS.map((d, k) => <path key={k} d={d} fill="none" stroke={C.muted} strokeWidth={1.5} />)}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`ángulo con AB: ${angleWithAB(state.deg)}°`}
                  </text>
                  <Scale x0={150} y={300} width={220} min={0} max={165} step={15} value={state.deg} label="giro" unit="°" color={C.point} onChange={(v) => setState((s) => (s.deg === v ? s : { deg: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
