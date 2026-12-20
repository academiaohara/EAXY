"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";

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

const r2 = (n: number) => Number(n.toFixed(2));

/** Rampa con el vértice derecho en (400, 260), longitud 300 px, y un bloque a mitad. */
function Ramp({ alpha, color, showForces, showFriction = false }: { alpha: number; color: string; showForces: boolean; showFriction?: boolean }) {
  const a = rad(alpha);
  const L = 300;
  const tx = r2(400 - L * Math.cos(a));
  const ty = r2(260 - L * Math.sin(a));
  const mx = r2(400 - (L / 2) * Math.cos(a));
  const my = r2(260 - (L / 2) * Math.sin(a));
  const nx = Math.sin(a);
  const ny = -Math.cos(a);
  const cx = r2(mx + nx * 18);
  const cy = r2(my + ny * 18);
  const P = 104;
  const pxEndX = r2(cx + P * Math.sin(a) * Math.cos(a));
  const pxEndY = r2(cy + P * Math.sin(a) * Math.sin(a));
  const pyEndX = r2(cx - P * Math.cos(a) * Math.sin(a));
  const pyEndY = r2(cy + P * Math.cos(a) * Math.cos(a));
  const nEndX = r2(cx + P * Math.cos(a) * Math.sin(a));
  const nEndY = r2(cy - P * Math.cos(a) * Math.cos(a));
  const frEndX = r2(cx - 46 * Math.cos(a));
  const frEndY = r2(cy - 46 * Math.sin(a));
  return (
    <g pointerEvents="none">
      <line x1={68} y1={260} x2={426} y2={260} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      {alpha > 0 ? (
        <polygon points={`${tx},${ty} 400,260 ${tx},260`} fill="#f3ead6" stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
      ) : (
        <line x1={100} y1={260} x2={400} y2={260} stroke={C.ink} strokeWidth={2.4} />
      )}
      <g transform={`translate(${cx}, ${cy}) rotate(${alpha})`}>
        <rect x={-24} y={-18} width={48} height={36} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
        <rect x={-24} y={-18} width={48} height={36} rx={5} fill={`${color}30`} />
        <circle cx={0} cy={0} r={3} fill={C.ink} />
      </g>
      {showForces && (
        <>
          <line
            x1={r2(cx - 56 * Math.cos(a))}
            y1={r2(cy - 56 * Math.sin(a))}
            x2={r2(cx + 80 * Math.cos(a))}
            y2={r2(cy + 80 * Math.sin(a))}
            stroke={C.muted}
            strokeOpacity={0.5}
            strokeDasharray="3 3"
          />
          <Arrow x1={cx} y1={cy} x2={cx} y2={r2(cy + P)} color={C.derivative} label="P" />
          {alpha > 0 && (
            <>
              <Arrow x1={cx} y1={cy} x2={pxEndX} y2={pxEndY} color={color} />
              <text x={r2(pxEndX + 10)} y={r2(pxEndY + 4)} fontSize={12} fontWeight={700} fill={color}>
                {hsub("Pₓ")}
              </text>
              <Arrow x1={cx} y1={cy} x2={pyEndX} y2={pyEndY} color={C.muted} />
              <text x={r2(pyEndX - 18)} y={r2(pyEndY + 12)} fontSize={11.5} fontWeight={600} fill={C.muted}>
                {hsub("Pᵧ")}
              </text>
              <Arrow x1={cx} y1={cy} x2={nEndX} y2={nEndY} color={C.curve} label="N" />
              <line x1={pxEndX} y1={pxEndY} x2={cx} y2={r2(cy + P)} stroke={C.muted} strokeOpacity={0.55} strokeDasharray="3 3" />
              <line x1={pyEndX} y1={pyEndY} x2={cx} y2={r2(cy + P)} stroke={C.muted} strokeOpacity={0.55} strokeDasharray="3 3" />
            </>
          )}
          {showFriction && alpha > 0 && <Arrow x1={cx} y1={cy} x2={frEndX} y2={frEndY} color={C.tangent} label="Fr" />}
        </>
      )}
      {alpha > 0 && (
        <path
          d={`M${400 - 44},260 A44,44 0 0 1 ${r2(400 - 44 * Math.cos(a))},${r2(260 - 44 * Math.sin(a))}`}
          fill="none"
          stroke={C.muted}
          strokeWidth={1.5}
        />
      )}
      <text x={340} y={alpha < 16 ? 280 : 252} textAnchor="end" fontSize={12} fontWeight={600} fill={C.muted}>
        {`α = ${alpha}°`}
      </text>
    </g>
  );
}

export default function L35PlanoInclinado() {
  const [state, setState] = useNotebookState("fq4-35", INITIAL, validate);
  const result = state.checked ? checkRamp(state.alpha) : null;
  const solved = result?.ok === true;

  const angle = rad(state.alpha);
  const pivotX = 386,
    pivotY = 272,
    length = 258;
  const dx = Math.cos(angle),
    dy = Math.sin(angle);
  const ax = pivotX - (length * dx) / 2 + 16 * dy,
    ay = pivotY - (length * dy) / 2 - 16 * dx;
  const pages: NotebookPage[] = [
    {
      title: "Descomponer el peso",
      beats: 2,
      tutor: {
        say: ["En un plano inclinado conviene usar ejes paralelo y perpendicular a la rampa, y descomponer el peso en ellos."],
        doubts: [
          {
            id: "angulo",
            label: "¿Por qué el ángulo aparece en el peso?",
            message: "El ángulo entre el peso y la perpendicular a la rampa es el mismo que la inclinación α.",
          },
        ],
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
    <Notebook lessonId="fq4-35" title="Plano inclinado" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; componentes del peso">Descomponer el peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P_x = m g \,\text{sen}\,\alpha \qquad P_y = m g \cos\alpha" />
                    <p>
                      Pₓ tira del bloque rampa abajo; P<sub>y</sub> aprieta contra la rampa y la normal la compensa.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin rozamiento: a = g · sen α. No depende de la masa.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque en un plano inclinado con su peso descompuesto">
                    <rect x={22} y={14} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={118} y={26} width={244} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve} pointerEvents="none">
                      {hsub(`Cuanto mayor es α, mayor es Pₓ`)}
                    </text>
                    <Ramp alpha={beat >= 1 ? 35 : 25} color={C.curve} showForces />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; a = g (sen α − μ cos α)">Con rozamiento</PageHeading>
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
                    <rect x={22} y={14} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={108} y={26} width={264} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={240}
                      y={42}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={600}
                      fill={beat >= 1 ? C.tangent : C.muted}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "El bloque baja y el rozamiento apunta hacia arriba" : "El rozamiento frena la caída por la rampa"}
                    </text>
                    <Ramp alpha={30} color={C.derivative} showForces={beat >= 1} showFriction={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Inclina la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque baja por una rampa sin rozamiento. ¿Qué inclinación hace que acelere a 5 m/s²? (g = 10 m/s²)</p>
                <p className="nb-caption">
                  Levanta la rampa por el punto morado. La flecha muestra la aceleración de bajada. También puedes usar las teclas ↑ y ↓.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: inclinación para una aceleración de 5 metros por segundo al cuadrado"
                >
                  <rect x={22} y={10} width={436} height={293} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={32}
                    y={20}
                    width={182}
                    height={24}
                    rx={12}
                    fill="#fffef7"
                    stroke={solved ? C.tangent : "#d9d0be"}
                    strokeWidth={1.2}
                    pointerEvents="none"
                  />
                  <text x={123} y={36} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {`α = ${state.alpha}° · sin rozamiento`}
                  </text>
                  <g transform="translate(42 48.4) scale(.86)">
                    <Ramp alpha={state.alpha} color={solved ? C.tangent : C.curve} showForces={false} />
                  </g>
                  <circle cx={pivotX} cy={pivotY} r="6" fill={C.ink} stroke="white" strokeWidth="2" />
                  {state.alpha > 0 && (
                    <Arrow
                      x1={ax}
                      y1={ay}
                      x2={ax + slideAccel(state.alpha) * 12 * dx}
                      y2={ay + slideAccel(state.alpha) * 12 * dy}
                      color={C.derivative}
                    />
                  )}
                  <text x="111" y="82" textAnchor="middle" fill={C.derivative} fontSize="16">
                    a {plainRelation(slideAccel(state.alpha))} m/s²
                  </text>
                  <DraggablePoint
                    x={pivotX - length * dx}
                    y={pivotY - length * dy}
                    label={`Rampa a ${state.alpha} grados`}
                    step={24}
                    color={C.point}
                    onMove={(x, y) => {
                      const alpha = Math.max(0, Math.min(60, 5 * Math.round((Math.atan2(pivotY - y, pivotX - x) * 36) / Math.PI)));
                      if (alpha !== state.alpha) setState({ alpha, checked: false });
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
