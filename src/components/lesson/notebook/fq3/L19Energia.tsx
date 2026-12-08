"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 04 La reacción química · 4. Combustión, oxidación y energía de las reacciones. */

/** Reto: la combustión desprende 600 kJ; colocar el nivel de energía de los productos. */
export const RELEASED = 600;

type State = { E: number; checked: boolean };
const INITIAL: State = { E: 200, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.E === "number" && Number.isInteger(s.E / 100) && s.E >= -800 && s.E <= 400;
  return { E: ok ? (s.E as number) : 200, checked: s.checked === true };
};

/** Energía intercambiada (kJ) si los reactivos están en 0 y los productos en E: positiva si se desprende. */
export const releasedEnergy = (E: number) => -E;

export function checkLevel(E: number) {
  if (releasedEnergy(E) === RELEASED) return { ok: true, message: "Conseguido: los productos quedan 600 kJ por debajo de los reactivos. Esa energía se desprende: la combustión es exotérmica." };
  if (E > 0) return { ok: false, message: `Con los productos a +${E} kJ la reacción absorbería ${E} kJ: sería endotérmica. Una combustión desprende energía.` };
  if (E === 0) return { ok: false, message: "Si los productos tienen la misma energía que los reactivos, no se desprende nada." };
  return { ok: false, message: `Con los productos a −${-E} kJ se desprenden ${-E} kJ; tienen que ser 600 kJ.` };
}

/** Diagrama de energía: reactivos en 0, productos en E, con la joroba de activación. */
const Y = (E: number) => 90 - E / 5;
function Diagram({ E, hump = 300, color = C.curve, labels = true }: { E: number; hump?: number; color?: string; labels?: boolean }) {
  return (
    <g>
      <line x1={60} x2={60} y1={10} y2={265} stroke={C.ink} />
      <text x={66} y={20} fontSize={12} fill={C.muted}>
        energía
      </text>
      <line x1={70} x2={170} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={3} />
      <path d={`M170,${Y(0)} C210,${Y(0)} 220,${Y(hump)} 250,${Y(hump)} C280,${Y(hump)} 290,${Y(E)} 330,${Y(E)}`} fill="none" stroke={C.muted} strokeDasharray="5 4" />
      <line x1={330} x2={430} y1={Y(E)} y2={Y(E)} stroke={color} strokeWidth={3} />
      {labels && (
        <>
          <text x={120} y={Y(0) - 8} textAnchor="middle" fontSize={13} fill={C.ink}>
            reactivos
          </text>
          <text x={380} y={Y(E) - 8} textAnchor="middle" fontSize={13} fill={color}>
            productos
          </text>
        </>
      )}
      {E !== 0 && (
        <>
          <Arrow x1={450} y1={Y(0)} x2={450} y2={Y(E)} color={E < 0 ? C.derivative : C.curve} />
          <line x1={330} x2={455} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeDasharray="2 4" />
          <text x={445} y={(Y(0) + Y(E)) / 2 + 4} textAnchor="end" fontSize={13} fill={E < 0 ? C.derivative : C.curve}>
            {E < 0 ? `desprende ${-E} kJ` : `absorbe ${E} kJ`}
          </text>
        </>
      )}
    </g>
  );
}

export default function L19Energia() {
  const [state, setState] = useNotebookState("fq3-19", INITIAL, validate);
  const result = state.checked ? checkLevel(state.E) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustión y oxidación",
      beats: 2,
      tutor: {
        say: ["La combustión es la reacción de un combustible con oxígeno que desprende luz y calor. La oxidación es parecida, pero lenta y sin llama."],
        doubts: [{ id: "otras", label: "¿Qué otras reacciones son habituales?", message: "La neutralización (ácido + base → sal + agua), la fotosíntesis y la respiración de los seres vivos." }],
      },
    },
    {
      title: "Exotérmicas y endotérmicas",
      beats: 2,
      tutor: {
        say: ["Romper enlaces cuesta energía y formarlos la libera. El balance decide si la reacción desprende o absorbe energía."],
        doubts: [{ id: "joroba", label: "¿Qué es la joroba del dibujo?", message: "La energía de activación: lo que hay que aportar para empezar a romper enlaces, aunque luego se desprenda más." }],
      },
    },
    {
      title: "Dibuja el balance de la combustión",
      done: solved,
      tutor: {
        say: ["Una combustión desprende 600 kJ. Coloca el nivel de energía de los productos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si se desprende energía, los productos tienen menos que los reactivos: su nivel queda por debajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-19" title="Combustión, oxidación y energía de las reacciones" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · reacciones con oxígeno">Combustión y oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la combustión de un combustible con carbono e hidrógeno se forman CO₂ y H₂O. El hierro, en cambio, se oxida despacio y forma herrumbre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para que haya fuego hacen falta tres cosas: <strong>combustible</strong>, <strong>comburente</strong> (oxígeno) y <strong>energía de activación</strong>. Basta quitar una para apagarlo.</p>
                    <Note tone="red">Una manta corta el oxígeno; el agua enfría.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El triángulo del fuego">
                    <path d="M240,170 c-30,-30 -10,-70 0,-90 c10,30 40,40 25,80 c-5,15 -20,15 -25,10 z" fill={`${C.secant}88`} stroke={C.derivative} />
                    {beat >= 1 && (
                      <g>
                        <path d="M240,40 L380,270 H100 z" fill="none" stroke={C.ink} strokeWidth={2.4} />
                        <text x={150} y={150} textAnchor="end" fontSize={13} fill={C.ink}>
                          combustible
                        </text>
                        <text x={330} y={150} fontSize={13} fill={C.ink}>
                          oxígeno
                        </text>
                        <text x={240} y={295} textAnchor="middle" fontSize={13} fill={C.ink}>
                          energía de activación
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el balance de energía">Exotérmicas y endotérmicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Exotérmica</strong>: desprende energía. Los productos quedan por debajo de los reactivos. Combustiones, oxidaciones, neutralizaciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Endotérmica</strong>: absorbe energía del entorno. Los productos quedan por encima. Fotosíntesis, descomposición de la caliza.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagramas de energía exotérmico y endotérmico">
                    <Diagram E={beat >= 1 ? 200 : -400} hump={beat >= 1 ? 350 : 250} color={beat >= 1 ? C.curve : C.derivative} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja el balance de la combustión</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La combustión de una cantidad de gas desprende 600 kJ. Los reactivos están en el nivel 0. ¿Dónde queda el nivel de los productos?</p>
                <p className="nb-caption">Arrastra arriba o abajo el punto de la línea de los productos. Cada paso son 100 kJ.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: nivel de energía de los productos de una combustión">
                  <Diagram E={state.E} hump={Math.min(420, Math.max(0, state.E) + 250)} color={solved ? C.tangent : C.point} />
                  <text x={56} y={Y(0) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                    0
                  </text>
                  <DraggablePoint
                    x={380}
                    y={Y(state.E)}
                    label={`Productos en ${state.E > 0 ? "+" : state.E < 0 ? "−" : ""}${Math.abs(state.E)} kJ`}
                    color={C.point}
                    step={20}
                    onMove={(_, py) => {
                      const E = Math.max(-800, Math.min(400, Math.round(((90 - py) * 5) / 100) * 100));
                      setState((s) => (s.E === E ? s : { E, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
