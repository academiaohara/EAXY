"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 07 Cinemática · 5. Gráficas y seguridad vial. */

/** Reto: a 72 km/h (20 m/s), con 1 s de reacción y una frenada de 5 m/s², ¿a qué distancia mínima tiene que estar el obstáculo? */
export const V0 = 20;
export const T_REACT = 1;
export const DECEL = 5;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 10) && s.d >= 10 && s.d <= 100;
  return { d: ok ? (s.d as number) : 30, checked: s.checked === true };
};

/** Distancia de reacción, de frenado y total (m). */
export const reactionDistance = (v = V0, tr = T_REACT) => v * tr;
export const brakingDistance = (v = V0, a = DECEL) => (v * v) / (2 * a);
export const stoppingDistance = () => reactionDistance() + brakingDistance();

export function checkObstacle(d: number) {
  const s = stoppingDistance();
  if (d === s) return { ok: true, message: "Conseguido: 20 · 1 = 20 m mientras reacciona y 20² / (2 · 5) = 40 m frenando. En total, 60 m: el área bajo la gráfica v–t." };
  if (d < s) return { ok: false, message: `A ${d} m el coche choca: necesita más espacio para pararse.` };
  return { ok: false, message: `A ${d} m se para antes, pero sobra espacio: busca la distancia mínima, justo donde se detiene.` };
}

/** Gráfica v–t del frenado (0 a 5 s), en el recuadro (x0, y0) de 180 × 120. */
function VtGraph({ x0, y0, shade }: { x0: number; y0: number; shade: number }) {
  const sx = 180 / 5;
  const sy = 120 / 20;
  const P = (t: number, v: number) => `${x0 + t * sx},${y0 + 120 - v * sy}`;
  return (
    <g>
      <line x1={x0} y1={y0 + 120} x2={x0 + 190} y2={y0 + 120} stroke={C.ink} />
      <line x1={x0} y1={y0 + 120} x2={x0} y2={y0 - 10} stroke={C.ink} />
      <text x={x0 + 194} y={y0 + 124} fontSize={11} fill={C.muted}>
        t (s)
      </text>
      <text x={x0 - 4} y={y0 - 14} fontSize={11} fill={C.muted}>
        v (m/s)
      </text>
      {shade >= 1 && <polygon points={`${P(0, 0)} ${P(0, 20)} ${P(1, 20)} ${P(1, 0)}`} fill={`${C.curve}44`} />}
      {shade >= 2 && <polygon points={`${P(1, 0)} ${P(1, 20)} ${P(5, 0)}`} fill={`${C.derivative}44`} />}
      <polyline points={`${P(0, 20)} ${P(1, 20)} ${P(5, 0)}`} fill="none" stroke={C.ink} strokeWidth={2} />
      {[1, 5].map((t) => (
        <text key={t} x={x0 + t * sx} y={y0 + 134} textAnchor="middle" fontSize={11} fill={C.muted}>
          {t}
        </text>
      ))}
      <text x={x0 - 6} y={y0 + 4} textAnchor="end" fontSize={11} fill={C.muted}>
        20
      </text>
    </g>
  );
}

export default function L32SeguridadVial() {
  const [state, setState] = useNotebookState("fq4-32", INITIAL, validate);
  const result = state.checked ? checkObstacle(state.d) : null;
  const solved = result?.ok === true;
  const X = (m: number) => 50 + m * 3.8;

  const pages: NotebookPage[] = [
    {
      title: "Leer las gráficas",
      beats: 2,
      tutor: {
        say: ["En la gráfica x–t, la pendiente es la velocidad. En la v–t, la pendiente es la aceleración y el área es la distancia recorrida."],
        doubts: [{ id: "horizontal", label: "¿Qué indica un tramo horizontal?", message: "En x–t, que está parado. En v–t, que va a velocidad constante." }],
      },
    },
    {
      title: "Distancia de detención",
      beats: 2,
      tutor: {
        say: ["Antes de frenar, el conductor tarda en reaccionar: durante ese tiempo el coche sigue a la misma velocidad."],
        doubts: [{ id: "doble", label: "¿Si voy al doble de rápido?", message: "La distancia de reacción se duplica y la de frenado se multiplica por 4." }],
      },
    },
    {
      title: "Coloca el obstáculo",
      done: solved,
      tutor: {
        say: ["Un coche va a 72 km/h. Coloca el obstáculo a la distancia mínima en la que el coche consigue pararse."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula el área bajo la gráfica v–t: un rectángulo y un triángulo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-32" title="Gráficas y seguridad vial" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pendiente y área">Leer las gráficas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la gráfica v–t de un frenado, la recta que baja tiene pendiente −5: a = −5 m/s².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El área bajo la gráfica es la distancia: un rectángulo (reacción) y un triángulo (frenada).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica velocidad-tiempo de un frenado">
                    <VtGraph x0={150} y0={90} shade={beat >= 1 ? 2 : 0} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · reacción + frenado">Distancia de detención</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = v_0\,t_r + \dfrac{v_0^2}{2a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El alcohol, el cansancio o el móvil alargan el tiempo de reacción; el suelo mojado reduce la frenada.</p>
                    <Note tone="green">Por eso hay que guardar la distancia de seguridad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tramo de reacción y tramo de frenado">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} />
                    <rect x={60} y={210} width={120} height={10} fill={`${C.curve}66`} />
                    <text x={120} y={240} textAnchor="middle" fontSize={12} fill={C.curve}>
                      reacción
                    </text>
                    {beat >= 1 && <rect x={180} y={210} width={240} height={10} fill={`${C.derivative}66`} />}
                    {beat >= 1 && (
                      <text x={300} y={240} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        frenado
                      </text>
                    )}
                    <Car x={beat >= 1 ? 420 : 180} y={200} color={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el obstáculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche va a 72 km/h (20 m/s). El conductor tarda 1 s en reaccionar y frena a 5 m/s². ¿A qué distancia mínima tiene que estar el obstáculo para no chocar?</p>
                <p className="nb-caption">Arrastra el punto de la escala para mover el cono. La gráfica es la v–t del coche.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia mínima del obstáculo">
                  <VtGraph x0={150} y0={30} shade={0} />
                  <line x1={X(0)} x2={X(100)} y1={235} y2={235} stroke={C.ink} strokeWidth={2} />
                  <Car x={X(0)} y={235} color={C.curve} />
                  <path d={`M${X(state.d) - 9},235 L${X(state.d)},207 L${X(state.d) + 9},235 Z`} fill={solved ? C.tangent : "#e8873a"} stroke={C.ink} />
                  <Scale x0={X(0)} y={285} width={X(100) - X(0)} min={0} max={100} step={10} value={state.d} label="d" unit="m" color={C.point} onChange={(v) => {
                    const d = Math.max(10, v);
                    setState((s) => (s.d === d ? s : { d, checked: false }));
                  }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
