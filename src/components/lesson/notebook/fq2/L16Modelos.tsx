"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 1. Los modelos atómicos. */

/** Reto: cinco haces de partículas alfa; solo el de la altura `HIT` rebota en la lámina. */
export const BEAMS = [80, 120, 160, 200, 240];
export const HIT = 200;
type State = { y: number; checked: boolean };
const INITIAL: State = { y: 120, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { y: typeof s.y === "number" && BEAMS.includes(s.y) ? s.y : 120, checked: s.checked === true };
};

export function checkNucleus(y: number) {
  if (y === HIT) return { ok: true, message: "Conseguido: el núcleo está donde rebota la partícula. Es tan pequeño que las demás pasan sin tocarlo." };
  return { ok: false, message: "Con el núcleo ahí, rebotaría otra partícula, no la que vemos rebotar. Ponlo en el camino de la que vuelve hacia atrás." };
}

export default function L16Modelos() {
  const [state, setState] = useNotebookState("fq2-16", INITIAL, validate);
  const result = state.checked ? checkNucleus(state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Dalton y Thomson",
      beats: 2,
      tutor: {
        say: ["Los modelos atómicos han ido cambiando a medida que los experimentos mostraban algo nuevo."],
        doubts: [{ id: "modelo", label: "¿Qué es un modelo?", message: "Una forma simplificada de imaginar algo que no podemos ver. Se cambia cuando un experimento no encaja." }],
      },
    },
    {
      title: "El experimento de Rutherford",
      beats: 3,
      tutor: {
        say: ["Rutherford lanzó partículas alfa, positivas, contra una lámina de oro finísima."],
        doubts: [{ id: "vacio", label: "¿El átomo está vacío?", message: "Casi: si el átomo fuera un estadio, el núcleo sería una canica en el centro." }],
      },
    },
    {
      title: "Bohr y el modelo actual",
      beats: 2,
      tutor: {
        say: ["Bohr colocó los electrones en órbitas con energía definida."],
        doubts: [{ id: "actual", label: "¿Así es de verdad?", message: "El modelo actual no dibuja órbitas, sino zonas donde es probable encontrar el electrón. Para contar electrones, las capas de Bohr sirven." }],
      },
    },
    {
      title: "Busca el núcleo",
      done: result?.ok === true,
      tutor: {
        say: ["Casi todas las partículas atraviesan la lámina; una rebota. Coloca el núcleo donde tiene que estar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una partícula positiva rebota cuando choca de frente con algo pequeño, pesado y positivo: el núcleo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-16" title="Los modelos atómicos" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · esferas y pasas">Dalton y Thomson</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Dalton</strong> (1803): los átomos son esferas macizas e indivisibles, distintas para cada elemento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Thomson</strong> (1897): descubre el <strong>electrón</strong>, con carga negativa. Imagina el átomo como una masa positiva con electrones incrustados, como pasas en un bizcocho.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelos de Dalton y de Thomson">
                    <circle cx={130} cy={150} r={70} fill={`${C.muted}88`} stroke={C.ink} strokeWidth={2} />
                    <text x={130} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                      Dalton
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <circle cx={340} cy={150} r={70} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                      {[
                        [310, 120],
                        [360, 110],
                        [330, 160],
                        [375, 170],
                        [305, 185],
                        [350, 200],
                      ].map(([x, y], i) => (
                        <g key={i}>
                          <circle cx={x} cy={y} r={8} fill={C.curve} />
                          <text x={x} y={y! + 4} textAnchor="middle" fontSize={11} fill="#fffef7">
                            −
                          </text>
                        </g>
                      ))}
                      <text x={340} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                        Thomson
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · disparar contra el oro">El experimento de Rutherford</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Casi todas las partículas atravesaban la lámina sin desviarse: el átomo es casi todo espacio vacío.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Unas pocas se desviaban, y alguna rebotaba hacia atrás.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Conclusión (1911): en el centro hay un <strong>núcleo</strong> muy pequeño, positivo y con casi toda la masa. Los electrones están lejos, alrededor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas alfa contra una lámina de oro">
                    <rect x={236} y={40} width={8} height={240} fill="#e2b23c" />
                    {BEAMS.map((y) => {
                      const bounce = y === HIT && beat >= 1;
                      const deflect = y === 160 && beat >= 1;
                      return (
                        <g key={y}>
                          <line x1={30} x2={240} y1={y} y2={y} stroke={C.derivative} strokeWidth={1.6} />
                          {bounce ? (
                            <path d={`M240,${y} L60,${y + 40}`} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="5 4" fill="none" />
                          ) : deflect ? (
                            <path d={`M240,${y} L450,${y - 60}`} stroke={C.derivative} strokeWidth={1.6} fill="none" />
                          ) : (
                            <line x1={240} x2={450} y1={y} y2={y} stroke={C.derivative} strokeWidth={1.6} />
                          )}
                        </g>
                      );
                    })}
                    {beat >= 2 && <circle cx={240} cy={HIT} r={6} fill={C.ink} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · capas de electrones">Bohr y el modelo actual</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Bohr</strong> (1913): los electrones giran en <strong>órbitas</strong> o capas, cada una con una energía. En la primera caben 2 electrones y en la segunda, 8.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">El modelo actual habla de nubes de probabilidad, pero el de capas basta para contar electrones y entender la tabla periódica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de oxígeno según Bohr">
                    <Atom cx={240} cy={160} protons={8} neutrons={8} electrons={8} />
                    <text x={240} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                      oxígeno: 2 + 6 electrones
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Busca el núcleo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cuatro partículas atraviesan la lámina y una rebota. ¿Dónde está el núcleo del átomo de oro?</p>
                <p className="nb-caption">Arrastra el núcleo (punto morado) arriba o abajo, a la altura de uno de los haces.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: colocar el núcleo según las trayectorias">
                  <rect x={236} y={40} width={8} height={240} fill="#e2b23c" opacity={0.5} />
                  {BEAMS.map((y) => (
                    <g key={y}>
                      <line x1={30} x2={240} y1={y} y2={y} stroke={C.derivative} strokeWidth={1.6} />
                      {y === HIT ? (
                        <path d={`M240,${y} L60,${y + 40}`} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="5 4" fill="none" />
                      ) : (
                        <line x1={240} x2={450} y1={y} y2={y} stroke={C.derivative} strokeWidth={1.6} />
                      )}
                    </g>
                  ))}
                  <DraggablePoint
                    x={240}
                    y={state.y}
                    label={`Núcleo a la altura del haz ${BEAMS.indexOf(state.y) + 1}`}
                    color={solved ? C.tangent : C.point}
                    step={40}
                    onMove={(_, my) => {
                      const y = BEAMS.reduce((best, b) => (Math.abs(b - my) < Math.abs(best - my) ? b : best), BEAMS[0]!);
                      setState((s) => (s.y === y ? s : { y, checked: false }));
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
