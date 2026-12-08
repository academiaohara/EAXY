"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 08 Dinámica · 3. Plano inclinado. */

/** Reto (g = 10 m/s², sin rozamiento): inclinar la rampa para que el bloque baje con a = 5 m/s² → α = 30°. */
export const G = 10;
export const TARGET_A = 5;

type State = { alpha: number; checked: boolean };
const INITIAL: State = { alpha: 15, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.alpha === "number" && Number.isInteger(s.alpha / 5) && s.alpha >= 0 && s.alpha <= 60;
  return { alpha: ok ? (s.alpha as number) : 15, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Aceleración de bajada sin rozamiento, a = g · sen α (redondeada a milésimas). */
export const slideAccel = (alpha: number) => Math.round(G * Math.sin(rad(alpha)) * 1000) / 1000;

export function checkRamp(alpha: number) {
  const a = slideAccel(alpha);
  if (a === TARGET_A) return { ok: true, message: "Conseguido: a = g · sen 30° = 10 · 0,5 = 5 m/s². La componente Pₓ es la mitad del peso." };
  return { ok: false, message: `Con ${alpha}°, a = 10 · sen ${alpha}° ${plainRelation(a)} m/s². Tiene que salir 5 m/s².` };
}

/** Rampa con el vértice derecho en (400, 260), longitud 300 px, y un bloque a mitad. */
function Ramp({ alpha, color, showForces }: { alpha: number; color: string; showForces: boolean }) {
  const a = rad(alpha);
  const L = 300;
  const tx = 400 - L * Math.cos(a);
  const ty = 260 - L * Math.sin(a);
  const mx = 400 - (L / 2) * Math.cos(a);
  const my = 260 - (L / 2) * Math.sin(a);
  const nx = Math.sin(a);
  const ny = -Math.cos(a);
  const cx = mx + nx * 18;
  const cy = my + ny * 18;
  const P = 110;
  return (
    <g>
      <polygon points={`${tx},${ty} 400,260 ${tx},260`} fill="#f3ead6" stroke={C.ink} strokeWidth={1.6} />
      <g transform={`translate(${cx}, ${cy}) rotate(${alpha})`}>
        <rect x={-24} y={-18} width={48} height={36} rx={4} fill={`${color}33`} stroke={C.ink} />
      </g>
      {showForces && (
        <>
          <Arrow x1={cx} y1={cy} x2={cx} y2={cy + P} color={C.derivative} label="P" />
          {alpha > 0 && <Arrow x1={cx} y1={cy} x2={cx + P * Math.sin(a) * Math.cos(a)} y2={cy + P * Math.sin(a) * Math.sin(a)} color={color} label="Pₓ" />}
        </>
      )}
      {alpha > 0 && <path d={`M${400 - 40},260 A40,40 0 0 1 ${400 - 40 * Math.cos(a)},${260 - 40 * Math.sin(a)}`} fill="none" stroke={C.muted} />}
      <text x={340} y={252} textAnchor="end" fontSize={12} fill={C.muted}>
        α
      </text>
    </g>
  );
}

export default function L35PlanoInclinado() {
  const [state, setState] = useNotebookState("fq4-35", INITIAL, validate);
  const result = state.checked ? checkRamp(state.alpha) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Descomponer el peso",
      beats: 2,
      tutor: {
        say: ["En un plano inclinado conviene usar ejes paralelo y perpendicular a la rampa, y descomponer el peso en ellos."],
        doubts: [{ id: "angulo", label: "¿Por qué el ángulo aparece en el peso?", message: "El ángulo entre el peso y la perpendicular a la rampa es el mismo que la inclinación α." }],
      },
    },
    {
      title: "Con rozamiento",
      beats: 2,
      tutor: {
        say: ["Si hay rozamiento, se opone al deslizamiento y frena la bajada."],
        doubts: [{ id: "empieza", label: "¿Cuándo empieza a deslizar?", message: "Cuando Pₓ supera al rozamiento estático máximo: tg α = μₑ." }],
      },
    },
    {
      title: "Inclina la rampa",
      done: solved,
      tutor: {
        say: ["Sin rozamiento, inclina la rampa para que el bloque baje con una aceleración de 5 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "a = g · sen α. ¿Qué ángulo tiene un seno de 0,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-35" title="Plano inclinado" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · componentes del peso">Descomponer el peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P_x = m g \,\text{sen}\,\alpha \qquad P_y = m g \cos\alpha" />
                    <p>Pₓ tira del bloque rampa abajo; P<sub>y</sub> aprieta contra la rampa y la normal la compensa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin rozamiento: a = g · sen α. No depende de la masa.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque en un plano inclinado con su peso descompuesto">
                    <Ramp alpha={beat >= 1 ? 35 : 25} color={C.curve} showForces />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · a = g (sen α − μ cos α)">Con rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a = g\,(\text{sen}\,\alpha - \mu \cos\alpha)" />
                    <p>Si sale negativa, el bloque no baja solo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el bloque se lanza hacia arriba, el rozamiento apunta hacia abajo, como Pₓ: a = g (sen α + μ cos α).</p>
                    <Note tone="blue">Por eso se para antes de lo que lo haría sin rozamiento.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rampa con rozamiento">
                    <Ramp alpha={30} color={C.derivative} showForces={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Inclina la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque baja por una rampa sin rozamiento. ¿Qué inclinación hace que acelere a 5 m/s²? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo: la rampa se inclina.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: inclinación para una aceleración de 5 metros por segundo al cuadrado">
                  <Ramp alpha={state.alpha} color={solved ? C.tangent : C.curve} showForces={false} />
                  <Scale x0={110} y={295} width={240} min={0} max={60} step={5} value={state.alpha} label="α" unit="°" color={C.point} onChange={(alpha) => setState((s) => (s.alpha === alpha ? s : { alpha, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
