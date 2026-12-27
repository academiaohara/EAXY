"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { LamparaColganteSketch, PoleaAtwoodSketch } from "./tema8-sketches";

/** Física y Química 4.º ESO · 08 Dinámica · 4. Tensión y poleas. */

/** Reto (g = 10 m/s²): máquina de Atwood con m₁ = 2 kg. ¿Qué m₂ da a = 5 m/s²? (m₂ − 2) · 10 / (m₂ + 2) = 5 → m₂ = 6 kg. */
export const M1 = 2;
export const G = 10;
export const TARGET_A = 5;
export const MAX_M2 = 8;

type State = { m2: number; checked: boolean };
const INITIAL: State = { m2: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m2 === "number" && Number.isInteger(s.m2) && s.m2 >= 1 && s.m2 <= MAX_M2;
  return { m2: ok ? (s.m2 as number) : 3, checked: s.checked === true };
};

/** Aceleración (positiva si baja m₂) y tensión de la máquina de Atwood. */
export const atwoodAccel = (m2: number, m1 = M1) => ((m2 - m1) * G) / (m1 + m2);
export const atwoodTension = (m2: number, m1 = M1) => (2 * m1 * m2 * G) / (m1 + m2);

export function checkAtwood(m2: number) {
  const a = atwoodAccel(m2);
  if (a === TARGET_A) return { ok: true, message: "Conseguido: a = (6 − 2) · 10 / (6 + 2) = 5 m/s². La tensión vale 2 · 2 · 6 · 10 / 8 = 30 N." };
  if (a === 0) return { ok: false, message: "Con masas iguales el sistema está en equilibrio: a = 0." };
  const who = a > 0 ? "baja m₂" : "baja m₁";
  return {
    ok: false,
    message: `Con m₂ = ${m2} kg, ${who} con a = |${m2} − 2| · 10 / ${m2 + 2} ${plainRelation(Math.abs(a))} m/s². Tiene que bajar m₂ a 5 m/s².`,
  };
}

/** Polea con dos masas colgando; la más pesada, más abajo. */
function Atwood({ m1, m2, color, showForces = false }: { m1: number; m2: number; color: string; showForces?: boolean }) {
  const shift = Math.max(-44, Math.min(44, (m2 - m1) * 10));
  const y1 = 152 - shift;
  const y2 = 152 + shift;
  const side = (m: number) => 26 + m * 2.8;
  const s1 = side(m1);
  const s2 = side(m2);
  return (
    <g pointerEvents="none">
      <rect x={156} y={24} width={168} height={10} rx={3} fill="#e8dfd0" stroke={C.ink} strokeWidth={1.3} />
      <line x1={156} x2={324} y1={34} y2={34} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={240} x2={240} y1={34} y2={76} stroke={C.ink} strokeWidth={2.2} />
      <circle cx={240} cy={76} r={28} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <circle cx={240} cy={76} r={22} fill="none" stroke="#d9d0be" strokeWidth={1.3} strokeDasharray="4 3" />
      <circle cx={240} cy={76} r={4.5} fill={C.ink} />
      <line x1={212} x2={212} y1={76} y2={y1} stroke={C.ink} strokeWidth={1.8} />
      <line x1={268} x2={268} y1={76} y2={y2} stroke={C.ink} strokeWidth={1.8} />
      <rect x={212 - s1 / 2} y={y1} width={s1} height={s1} rx={5} fill="#fffef7" stroke={C.curve} strokeWidth={1.8} />
      <rect x={212 - s1 / 2} y={y1} width={s1} height={s1} rx={5} fill={`${C.curve}2b`} />
      <text x={212} y={y1 + s1 / 2 + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {`${m1} kg`}
      </text>
      <rect x={268 - s2 / 2} y={y2} width={s2} height={s2} rx={5} fill="#fffef7" stroke={color} strokeWidth={1.8} />
      <rect x={268 - s2 / 2} y={y2} width={s2} height={s2} rx={5} fill={`${color}2b`} />
      <text x={268} y={y2 + s2 / 2 + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {`${m2} kg`}
      </text>
      {showForces && (
        <>
          <Arrow x1={174} y1={y1 + s1} x2={174} y2={y1 + s1 + m1 * 10} color={C.derivative} />
          <text x={164} y={y1 + s1 + m1 * 10 + 2} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.derivative}>
            {hsub("P₁")}
          </text>
          <Arrow x1={174} y1={y1} x2={174} y2={y1 - atwoodTension(m2, m1)} color={C.point} label="T" />
          <Arrow x1={314} y1={y2 + s2} x2={314} y2={y2 + s2 + m2 * 10} color={C.derivative} />
          <text x={324} y={y2 + s2 + m2 * 10 + 2} fontSize={11.5} fontWeight={600} fill={C.derivative}>
            {hsub("P₂")}
          </text>
          <Arrow x1={314} y1={y2} x2={314} y2={y2 - atwoodTension(m2, m1)} color={C.point} label="T" />
        </>
      )}
    </g>
  );
}

export default function L36Poleas() {
  const [state, setState] = useNotebookState("fq4-36", INITIAL, validate);
  const result = state.checked ? checkAtwood(state.m2) : null;
  const solved = result?.ok === true;

  const change = (kg: number) => {
    const m2 = Math.min(MAX_M2, Math.max(1, state.m2 + kg));
    if (m2 !== state.m2) setState({ m2, checked: false });
  };
  const massY = 152 + Math.min(44, (state.m2 - M1) * 10);
  const pages: NotebookPage[] = [
    {
      title: "La tensión",
      beats: 2,
      tutor: {
        say: ["Una cuerda tensa tira de los cuerpos que une con una fuerza llamada tensión, a lo largo de la cuerda."],
        doubts: [
          {
            id: "ideal",
            label: "¿Es igual en toda la cuerda?",
            message: "Sí, si la cuerda y la polea tienen masa despreciable y no hay rozamiento en la polea.",
          },
        ],
      },
    },
    {
      title: "Máquina de Atwood",
      beats: 2,
      tutor: {
        say: ["Dos masas colgadas de una polea: la más pesada baja y la otra sube con la misma aceleración."],
        doubts: [
          {
            id: "sistema",
            label: "¿Cómo se plantea?",
            message: "Se escribe ΣF = m · a para cada masa y se suman las dos ecuaciones: la tensión se cancela.",
          },
        ],
      },
    },
    {
      title: "Equilibra la polea",
      done: solved,
      tutor: {
        say: ["En una máquina de Atwood, m₁ = 2 kg. Ajusta m₂ para que baje con una aceleración de 5 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "a = (m₂ − m₁) · g / (m₁ + m₂). Prueba masas y mira cuál da la mitad de g." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-36" title="Tensión y poleas" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; T a lo largo de la cuerda">La tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una lámpara de 2 kg colgada en reposo: T − P = 0, así que T = 20 N.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la cuerda la sube acelerando a 2 m/s²: T − P = m a → T = 20 + 4 = 24 N.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lámpara colgada de una cuerda">
                    <g pointerEvents="none">
                      <rect x={24} y={16} width={432} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <LamparaColganteSketch x={84} y={122} w={58} opacity={0.85} />
                      <rect x={156} y={32} width={168} height={10} rx={3} fill="#e8dfd0" stroke={C.ink} strokeWidth={1.3} />
                      <line x1={156} x2={324} y1={42} y2={42} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
                      <line x1={240} x2={240} y1={42} y2={156} stroke={C.ink} strokeWidth={2} />
                      <path d="M214,190 Q240,148 266,190 Z" fill={`${C.derivative}3a`} stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
                      <path d="M232,190 a8,8 0 0 0 16,0" fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                      <Arrow x1={270} y1={156} x2={270} y2={beat >= 1 ? 84 : 96} color={C.point} label={beat >= 1 ? "T = 24 N" : "T = 20 N"} />
                      <Arrow x1={240} y1={194} x2={240} y2={254} color={C.derivative} />
                      <text x="260" y="229" fontSize="13" fill={C.derivative}>
                        P = 20 N
                      </text>
                      <rect
                        x={122}
                        y={262}
                        width={236}
                        height={24}
                        rx={12}
                        fill="#fffef7"
                        stroke={beat >= 1 ? C.point : "#d9d0be"}
                        strokeWidth={1.1}
                      />
                      <text x={240} y={278} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 1 ? C.point : C.ink}>
                        {hsub(beat >= 1 ? "T > P → sube con a = 2 m/s²" : "T = P → lámpara en equilibrio")}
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
              <PageHeading eyebrow="Explicar; dos masas y una polea">Máquina de Atwood</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a = \dfrac{(m_2 - m_1)\,g}{m_1 + m_2} \qquad T = \dfrac{2\,m_1 m_2\,g}{m_1 + m_2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 3 kg y 1 kg: a = 2 · 10 / 4 = 5 m/s² y T = 60 / 4 = 15 N.</p>
                    <Note tone="blue">La tensión queda entre los dos pesos: más que 10 N y menos que 30 N.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Máquina de Atwood con sus fuerzas">
                    <rect x={24} y={14} width={432} height={286} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <PoleaAtwoodSketch x={80} y={120} w={56} opacity={0.85} />
                    <Atwood m1={1} m2={3} color={C.derivative} showForces={beat >= 1} />
                    <rect x={118} y={264} width={244} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={280} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted} pointerEvents="none">
                      {hsub("m₂ = 3 kg tira hacia abajo · a = 5 m/s²")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra la polea</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En una máquina de Atwood, m₁ = 2 kg. ¿Qué masa m₂ hace que baje con una aceleración de 5 m/s²? (g = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Cuelga pesas de 1 o 2 kg en el lado derecho. Pulsa la masa naranja para retirar 1 kg. Observa qué lado baja y con qué aceleración.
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
                  aria-label="Reto: masa para que la polea acelere a 5 metros por segundo al cuadrado"
                >
                  <rect x={22} y={10} width={436} height={252} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <text x="100" y="132" textAnchor="middle" fill={C.ink} fontSize="16">
                    {state.m2 === M1 ? "Equilibrio" : hsub(state.m2 > M1 ? "Baja m₂" : "Baja m₁")}
                  </text>
                  <text x="100" y="156" textAnchor="middle" fill={C.curve} fontSize="15">
                    a {plainRelation(Math.abs(atwoodAccel(state.m2)))} m/s²
                  </text>
                  <rect
                    x={324}
                    y={26}
                    width={118}
                    height={24}
                    rx={12}
                    fill="#fffef7"
                    stroke={solved ? C.tangent : "#d9d0be"}
                    strokeWidth={1.1}
                    pointerEvents="none"
                  />
                  <text x={383} y={42} textAnchor="middle" fontSize={11} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {hsub(`m₁ = 2 kg · m₂ = ${state.m2} kg`)}
                  </text>
                  <Atwood m1={M1} m2={state.m2} color={solved ? C.tangent : C.derivative} />
                  <g
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        e.stopPropagation();
                        change(e.key === "ArrowRight" ? 1 : -1);
                      }
                    }}
                  >
                    <Control label={`m₂ (kg): ${state.m2}`} act={() => change(-1)}>
                      <rect x="241" y={massY - 5} width="54" height="58" fill="transparent" />
                      <rect
                        x="303"
                        y={massY}
                        width="94"
                        height="33"
                        rx="10"
                        stroke={C.derivative}
                        fill="#ffefdf"
                        opacity={state.m2 === 1 ? 0.4 : 1}
                      />
                      <text x="350" y={massY + 22} textAnchor="middle" fill={C.derivative} fontSize="14">
                        − 1 kg
                      </text>
                    </Control>
                  </g>
                  {[1, 2].map((kg) => (
                    <Control key={kg} label={`Colgar ${kg} kg`} disabled={state.m2 + kg > MAX_M2} act={() => change(kg)}>
                      <g transform={`translate(${kg === 1 ? 155 : 325} 291)`}>
                        <rect x="-76" y="-23" width="152" height="46" rx="12" fill="#e1f1f3" stroke="#448490" />
                        <circle cx="-42" cy="-10" r="7" stroke={C.ink} strokeWidth="3" fill="none" />
                        <path d="M-54 -6h24l5 20h-34Z" fill="#fac762" stroke={C.ink} strokeWidth="1.5" />
                        <text x="16" y="6" textAnchor="middle" fontSize="17" fill={C.ink}>
                          + {kg} kg
                        </text>
                      </g>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
