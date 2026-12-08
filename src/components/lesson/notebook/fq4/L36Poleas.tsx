"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
  return { ok: false, message: `Con m₂ = ${m2} kg, ${who} con a = |${m2} − 2| · 10 / ${m2 + 2} ${plainRelation(Math.abs(a))} m/s². Tiene que bajar m₂ a 5 m/s².` };
}

/** Polea con dos masas colgando; la más pesada, más abajo. */
function Atwood({ m1, m2, color, showForces = false }: { m1: number; m2: number; color: string; showForces?: boolean }) {
  const shift = Math.max(-60, Math.min(60, (m2 - m1) * 12));
  const y1 = 170 - shift;
  const y2 = 170 + shift;
  const side = (m: number) => 26 + m * 3;
  return (
    <g>
      <line x1={160} x2={320} y1={30} y2={30} stroke={C.ink} strokeWidth={3} />
      <line x1={240} x2={240} y1={30} y2={60} stroke={C.ink} />
      <circle cx={240} cy={80} r={30} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <circle cx={240} cy={80} r={4} fill={C.ink} />
      <line x1={210} x2={210} y1={80} y2={y1} stroke={C.ink} />
      <line x1={270} x2={270} y1={80} y2={y2} stroke={C.ink} />
      <rect x={210 - side(m1) / 2} y={y1} width={side(m1)} height={side(m1)} fill={`${C.curve}33`} stroke={C.curve} />
      <text x={210} y={y1 + side(m1) / 2 + 5} textAnchor="middle" fontSize={12} fill={C.ink}>
        {`${m1} kg`}
      </text>
      <rect x={270 - side(m2) / 2} y={y2} width={side(m2)} height={side(m2)} fill={`${color}33`} stroke={color} />
      <text x={270} y={y2 + side(m2) / 2 + 5} textAnchor="middle" fontSize={12} fill={C.ink}>
        {`${m2} kg`}
      </text>
      {showForces && (
        <>
          <Arrow x1={170} y1={y1 + side(m1)} x2={170} y2={y1 + side(m1) + m1 * 10} color={C.derivative} label="P₁" />
          <Arrow x1={170} y1={y1} x2={170} y2={y1 - 30} color={C.point} label="T" />
          <Arrow x1={320} y1={y2 + side(m2)} x2={320} y2={y2 + side(m2) + m2 * 10} color={C.derivative} label="P₂" />
          <Arrow x1={320} y1={y2} x2={320} y2={y2 - 30} color={C.point} label="T" />
        </>
      )}
    </g>
  );
}

export default function L36Poleas() {
  const [state, setState] = useNotebookState("fq4-36", INITIAL, validate);
  const result = state.checked ? checkAtwood(state.m2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La tensión",
      beats: 2,
      tutor: {
        say: ["Una cuerda tensa tira de los cuerpos que une con una fuerza llamada tensión, a lo largo de la cuerda."],
        doubts: [{ id: "ideal", label: "¿Es igual en toda la cuerda?", message: "Sí, si la cuerda y la polea tienen masa despreciable y no hay rozamiento en la polea." }],
      },
    },
    {
      title: "Máquina de Atwood",
      beats: 2,
      tutor: {
        say: ["Dos masas colgadas de una polea: la más pesada baja y la otra sube con la misma aceleración."],
        doubts: [{ id: "sistema", label: "¿Cómo se plantea?", message: "Se escribe ΣF = m · a para cada masa y se suman las dos ecuaciones: la tensión se cancela." }],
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
    <Notebook lessonId="fq4-36" title="Tensión y poleas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · T a lo largo de la cuerda">La tensión</PageHeading>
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
                    <line x1={160} x2={320} y1={40} y2={40} stroke={C.ink} strokeWidth={3} />
                    <line x1={240} x2={240} y1={40} y2={160} stroke={C.ink} />
                    <path d="M215,190 Q240,150 265,190 Z" fill={`${C.derivative}33`} stroke={C.ink} />
                    <Arrow x1={260} y1={160} x2={260} y2={beat >= 1 ? 88 : 100} color={C.point} label={beat >= 1 ? "24 N" : "20 N"} />
                    <Arrow x1={240} y1={190} x2={240} y2={250} color={C.derivative} label="20 N" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos masas y una polea">Máquina de Atwood</PageHeading>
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
                    <Atwood m1={1} m2={3} color={C.derivative} showForces={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra la polea</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En una máquina de Atwood, m₁ = 2 kg. ¿Qué masa m₂ hace que baje con una aceleración de 5 m/s²? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto del carril de m₂.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa para que la polea acelere a 5 metros por segundo al cuadrado">
                  <Atwood m1={M1} m2={state.m2} color={solved ? C.tangent : C.derivative} />
                  <Rail x0={140} y={295} width={200} value={state.m2} max={MAX_M2} label="m₂ (kg)" color={C.derivative} onChange={(v) => {
                    const m2 = Math.max(1, v);
                    setState((s) => (s.m2 === m2 ? s : { m2, checked: false }));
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
