"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale, num } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 07 Cinemática · 2. MRU y MRUA. */

/** Reto: A sale de 0 m a 20 m/s; B sale de 300 m a 10 m/s en sentido contrario. ¿Dónde se cruzan? */
export const VA = 20;
export const XB0 = 300;
export const VB = -10;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x / 50) && s.x >= 0 && s.x <= 300;
  return { x: ok ? (s.x as number) : 100, checked: s.checked === true };
};

/** Instante en que A llega a x y posición de B en ese instante. */
export const timeA = (x: number) => x / VA;
export const posB = (t: number) => XB0 + VB * t;

export function checkMeeting(x: number) {
  const t = timeA(x);
  const b = posB(t);
  if (b === x) return { ok: true, message: "Conseguido: 20 t = 300 − 10 t → t = 10 s. Los dos están en x = 200 m." };
  return { ok: false, message: `A llega a ${x} m en ${num(t)} s, pero entonces B está en 300 − 10 · ${num(t)} = ${num(b)} m. Tienen que coincidir.` };
}

const PX = (x: number) => 70 + x * 1.15;

export default function L29Encuentro() {
  const [state, setState] = useNotebookState("fq4-29", INITIAL, validate);
  const result = state.checked ? checkMeeting(state.x) : null;
  const solved = result?.ok === true;
  const t = timeA(state.x);
  const b = posB(t);

  const pages: NotebookPage[] = [
    {
      title: "Movimiento uniforme",
      beats: 2,
      tutor: {
        say: ["En un MRU la velocidad es constante: se recorren distancias iguales en tiempos iguales."],
        doubts: [{ id: "signo", label: "¿Qué indica el signo de v?", message: "El sentido: positivo hacia donde crece x, negativo hacia el otro lado." }],
      },
    },
    {
      title: "Movimiento acelerado",
      beats: 2,
      tutor: {
        say: ["En un MRUA la aceleración es constante: la velocidad cambia lo mismo cada segundo."],
        doubts: [{ id: "frenar", label: "¿Y si frena?", message: "La aceleración tiene signo contrario a la velocidad. Las mismas ecuaciones valen con a negativa." }],
      },
    },
    {
      title: "Encuentra el punto de cruce",
      done: solved,
      tutor: {
        say: ["Dos coches salen a la vez en sentidos contrarios. Coloca la bandera donde se cruzan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Escribe x de cada coche: xA = 20 t, xB = 300 − 10 t. Se cruzan cuando xA = xB." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-29" title="MRU y MRUA" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · v constante">Movimiento uniforme</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = x_0 + v \cdot t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un coche que sale de x₀ = 50 m a 15 m/s está en 50 + 15 · 4 = 110 m a los 4 s.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche en movimiento uniforme">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <g key={k} opacity={beat >= 1 || k === 0 ? 1 : 0.15}>
                        <Car x={110 + k * 70} y={200} color={C.curve} opacity={k === 4 ? 1 : 0.35} />
                        <text x={95 + k * 70} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {`${k} s`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · a constante">Movimiento acelerado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = v_0 + a\,t \qquad x = x_0 + v_0 t + \tfrac12 a t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin el tiempo: v² = v₀² + 2 a Δx.</p>
                    <Note tone="blue">Un coche que arranca con a = 2 m/s² recorre 1, 4, 9, 16… m en 1, 2, 3, 4… s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que acelera: cada segundo recorre más">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <g key={k} opacity={beat >= 1 || k === 0 ? 1 : 0.15}>
                        <Car x={90 + k * k * 20} y={200} color={C.derivative} opacity={k === 4 ? 1 : 0.35} />
                        <text x={75 + k * k * 20} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {`${k} s`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encuentra el punto de cruce</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El coche A sale de x = 0 m a 20 m/s. A la vez, el coche B sale de x = 300 m a 10 m/s hacia A. ¿En qué posición se cruzan?</p>
                <p className="nb-caption">Arrastra la bandera. Se dibuja dónde está B cuando A llega a la bandera.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto donde se cruzan dos coches">
                  <line x1={PX(0)} x2={PX(300)} y1={170} y2={170} stroke={C.ink} strokeWidth={2} />
                  {[0, 100, 200, 300].map((m) => (
                    <text key={m} x={PX(m)} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {`${m} m`}
                    </text>
                  ))}
                  <path d={`M${PX(state.x)},170 V90 l26,9 l-26,9`} fill={solved ? C.tangent : C.point} stroke={C.ink} />
                  <Car x={PX(state.x)} y={170} color={C.curve} />
                  <g transform={`translate(${2 * PX(b)}, 0) scale(-1, 1)`}>
                    <Car x={PX(b)} y={170} color={C.derivative} />
                  </g>
                  <text x={PX(state.x) - 18} y={138} textAnchor="middle" fontSize={12} fill={C.curve}>
                    A
                  </text>
                  <text x={PX(b) + 18} y={138} textAnchor="middle" fontSize={12} fill={C.derivative}>
                    B
                  </text>
                  <text x={PX(state.x)} y={80} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`A llega en ${num(t)} s`}
                  </text>
                  <Scale x0={PX(0)} y={260} width={PX(300) - PX(0)} min={0} max={300} step={50} value={state.x} label="x" unit="m" color={C.point} onChange={(x) => setState((s) => (s.x === x ? s : { x, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
