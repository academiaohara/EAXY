"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 4 Inducción electromagnética · 5. Transformador y transporte de energía. */

/** Reto: primario de 1150 espiras a 230 V. V₂ = 230 · N₂ / 1150 = N₂ / 5 → 12 V con N₂ = 60. */
export const N1 = 1150;
export const N_MIN = 10;
export const N_MAX = 200;
export const N_STEP = 10;
export const TARGET = 12;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: N_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n / N_STEP) && s.n >= N_MIN && s.n <= N_MAX;
  return { n: ok ? (s.n as number) : N_MIN, checked: s.checked === true };
};

/** Tensión del secundario (V) con n espiras. */
export const secondary = (n: number) => round6((230 * n) / N1);

export function checkTransformer(n: number) {
  const v = secondary(n);
  if (v === TARGET)
    return { ok: true, message: "Conseguido: V₂ / V₁ = N₂ / N₁ → V₂ = 230 · 60 / 1150 = 12 V. Es un transformador reductor: la corriente del secundario es 230 / 12 veces mayor que la del primario." };
  return { ok: false, message: `Con ${n} espiras, el secundario da ${num(v)} V: ${v < TARGET ? "pon más espiras" : "quita espiras"}.` };
}

/** Bobinado esquemático sobre una columna del núcleo. */
function Winding({ x, y0, turns, color }: { x: number; y0: number; turns: number; color: string }) {
  const gap = 120 / turns;
  return (
    <g fill="none" stroke={color} strokeWidth={2}>
      {Array.from({ length: turns }, (_, k) => (
        <ellipse key={k} cx={x} cy={y0 + gap * (k + 0.5)} rx={26} ry={Math.min(5, gap / 2)} />
      ))}
    </g>
  );
}

export default function L21Transformador() {
  const [state, setState] = useNotebookState("fis2b-21", INITIAL, validate);
  const result = state.checked ? checkTransformer(state.n) : null;
  const solved = result?.ok === true;
  const v2 = secondary(state.n);
  const color = solved ? C.tangent : C.derivative;

  const pages: NotebookPage[] = [
    {
      title: "Transformador",
      beats: 3,
      tutor: {
        say: ["El transformador solo funciona con alterna: necesita un flujo que cambie."],
        doubts: [{ id: "continua", label: "¿Y con corriente continua?", message: "El flujo sería constante y el secundario no tendría fem. Por eso las redes eléctricas son de alterna." }],
      },
    },
    {
      title: "Transporte de la energía",
      beats: 3,
      tutor: {
        say: ["Las líneas de alta tensión existen para perder menos energía por el camino."],
        doubts: [{ id: "peligro", label: "¿Por qué no se usa alta tensión en casa?", message: "Por seguridad y aislamiento. Por eso se eleva al salir de la central y se reduce en subestaciones y transformadores antes de llegar a casa." }],
      },
    },
    {
      title: "Bobina el secundario",
      done: solved,
      tutor: {
        say: ["Elige las espiras del secundario para que el transformador pase de 230 V a 12 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "V₂ / V₁ = N₂ / N₁ con N₁ = 1150." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-21" title="Transformador y transporte de energía" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; V₂ / V₁ = N₂ / N₁">Transformador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos bobinas sobre el mismo núcleo de hierro. La corriente alterna del primario crea un flujo variable que el núcleo lleva al secundario.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada espira de las dos bobinas tiene la misma fem, así que la tensión es proporcional al número de espiras:</p>
                    <Formula tex="\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si no hay pérdidas, la potencia se conserva: V₁·I₁ = V₂·I₂. Lo que gana en tensión lo pierde en corriente.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformador con primario y secundario sobre un núcleo">
                    <rect x={130} y={70} width={220} height={180} fill="none" stroke={C.muted} strokeWidth={22} />
                    <Winding x={130} y0={100} turns={10} color={C.point} />
                    <Winding x={350} y0={100} turns={beat >= 1 ? 5 : 10} color={C.derivative} />
                    <text x={80} y={165} textAnchor="end" fontSize={12} fill={C.point}>primario</text>
                    <text x={400} y={165} fontSize={12} fill={C.derivative}>secundario</text>
                    <path d="M190,90 H290 M290,230 H190" fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                    <text x={240} y={160} textAnchor="middle" fontSize={12} fill={C.secant}>Φ</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; P(perdida) = I²·R">Transporte de la energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una línea de resistencia R que lleva una potencia P a tensión V pierde por efecto Joule:</p>
                    <Formula tex="P_{perdida} = I^2 R = \left(\dfrac{P}{V}\right)^2 R" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicar la tensión por 10 divide la corriente por 10 y las pérdidas por 100.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por eso se eleva a cientos de kilovoltios para el transporte y se reduce antes de llegar a casa.</p>
                    <Note tone="blue">En España, la red de transporte trabaja a 220 kV y 400 kV.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Central, transformador elevador, línea de alta tensión, transformador reductor y casa">
                    <rect x={20} y={150} width={60} height={50} fill={`${C.muted}33`} stroke={C.ink} />
                    <text x={50} y={220} textAnchor="middle" fontSize={11} fill={C.ink}>central</text>
                    <rect x={110} y={160} width={30} height={30} fill="#fff" stroke={C.point} strokeWidth={2} />
                    <text x={125} y={150} textAnchor="middle" fontSize={11} fill={C.point}>↑ V</text>
                    <line x1={80} y1={175} x2={110} y2={175} stroke={C.ink} />
                    <line x1={140} y1={175} x2={330} y2={175} stroke={C.secant} strokeWidth={beat >= 1 ? 2 : 5} />
                    <text x={235} y={165} textAnchor="middle" fontSize={11} fill={C.secant}>{beat >= 2 ? "400 kV; poca corriente" : "línea"}</text>
                    <rect x={330} y={160} width={30} height={30} fill="#fff" stroke={C.derivative} strokeWidth={2} />
                    <text x={345} y={150} textAnchor="middle" fontSize={11} fill={C.derivative}>↓ V</text>
                    <line x1={360} y1={175} x2={390} y2={175} stroke={C.ink} />
                    <path d="M390,200 V165 L420,140 L450,165 V200 Z" fill={`${C.curve}22`} stroke={C.ink} />
                    <text x={420} y={220} textAnchor="middle" fontSize={11} fill={C.ink}>casa; 230 V</text>
                    {beat >= 1 && <Arrow x1={235} y1={200} x2={235} y2={250} color={C.curve} label="pérdidas I²·R" labelSide="below" width={beat >= 2 ? 1 : 2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Bobina el secundario</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El primario de un transformador tiene 1150 espiras y se conecta a 230 V. Elige las espiras del secundario para obtener 12 V.</p>
                <p className="nb-caption">Arrastra el punto de la escala de espiras. Cada vuelta dibujada son 10 espiras.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: espiras del secundario para 12 V">
                  <rect x={140} y={70} width={200} height={170} fill="none" stroke={C.muted} strokeWidth={22} />
                  <rect x={114} y={95} width={52} height={120} fill={`${C.point}22`} stroke={C.point} strokeWidth={2} />
                  <text x={100} y={180} textAnchor="end" fontSize={11} fill={C.point}>1150 espiras</text>
                  <Winding x={340} y0={95} turns={state.n / 10} color={color} />
                  <text x={90} y={160} textAnchor="end" fontSize={13} fill={C.point}>230 V</text>
                  <text x={390} y={160} fontSize={13} fill={solved ? C.tangent : C.ink}>{`${num(v2)} V`}</text>
                  <text x={390} y={180} fontSize={11} fill={color}>{`${state.n} espiras`}</text>
                  <Scale x0={180} y={290} width={180} min={N_MIN} max={N_MAX} step={N_STEP} value={state.n} label="espiras" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.n === v ? s : { n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
