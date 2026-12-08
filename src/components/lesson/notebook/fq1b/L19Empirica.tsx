"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 05 Cantidad de sustancia · 3. Fórmula empírica y fórmula molecular. */

/** Reto: hidrocarburo con 85,7 % de C y M = 56 g/mol → empírica CH₂, molecular C₄H₈. */
export const TARGET = { c: 4, h: 8 };
export const TARGET_PC = 85.7;
export const TARGET_M = 56;
export const MAX_C = 6;
export const MAX_H = 12;

type State = { c: number; h: number; checked: boolean };
const INITIAL: State = { c: 1, h: 1, checked: false };
const inRange = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.c, MAX_C) && inRange(s.h, MAX_H) ? { c: s.c as number, h: s.h as number, checked: s.checked === true } : INITIAL;
};

export const molarMass = (c: number, h: number) => 12 * c + h;
export const percentC = (c: number, h: number) => ((12 * c) / molarMass(c, h)) * 100;
const SUB = ["", "", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉", "₁₀", "₁₁", "₁₂"];
export const hydrocarbon = (c: number, h: number) => `C${SUB[c]}H${SUB[h]}`;

export function checkFormula(c: number, h: number) {
  const m = molarMass(c, h);
  if (h !== 2 * c) return { ok: false, message: `${hydrocarbon(c, h)} tiene ${plainRelation(percentC(c, h), 1)} % de C. Con 85,7 % de C y 14,3 % de H: 85,7 / 12 ≈ 7,14 mol de C y 14,3 / 1 = 14,3 mol de H, es decir, 1 : 2.` };
  if (m !== TARGET_M) return { ok: false, message: `La proporción es buena (empírica CH₂, 14 g/mol), pero ${hydrocarbon(c, h)} tiene M = ${m} g/mol. Busca cuántas veces cabe CH₂ en 56.` };
  return { ok: true, message: "Conseguido: empírica CH₂ (14 g/mol), n = 56 / 14 = 4 y molecular C₄H₈, como el buteno." };
}

/** Indicador horizontal con marca de objetivo. */
function Gauge({ y, value, min, max, target, label, text, ok }: { y: number; value: number; min: number; max: number; target: number; label: string; text: string; ok: boolean }) {
  const X = (v: number) => 120 + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * 300;
  return (
    <g>
      <text x={110} y={y + 15} textAnchor="end" fontSize={13} fill={C.ink}>
        {label}
      </text>
      <rect x={120} y={y} width={300} height={22} fill="#fffef7" stroke={C.muted} />
      <rect x={120} y={y} width={X(value) - 120} height={22} fill={ok ? `${C.tangent}77` : `${C.curve}55`} />
      <line x1={X(target)} x2={X(target)} y1={y - 6} y2={y + 28} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.5} />
      <text x={X(target)} y={y - 9} textAnchor="middle" fontSize={10} fill={C.ink}>
        {String(target).replace(".", ",")}
      </text>
      <text x={428} y={y + 15} fontSize={12} fill={ok ? C.tangent : C.muted}>
        {text}
      </text>
    </g>
  );
}

const STEPS = [
  { a: "masas (100 g)", b: "C: 82,8 g · H: 17,2 g" },
  { a: "moles", b: "C: 6,9 · H: 17,2" },
  { a: "÷ el menor", b: "C: 1 · H: 2,49 ≈ 2,5" },
  { a: "× 2", b: "C₂H₅ (29 g/mol)" },
  { a: "n = 58 / 29 = 2", b: "C₄H₁₀" },
];

export default function L19Empirica() {
  const [state, setState] = useNotebookState("fq1b-19", INITIAL, validate);
  const result = state.checked ? checkFormula(state.c, state.h) : null;
  const solved = result?.ok === true;
  const set = (key: "c" | "h") => (v: number) => setState((s) => (s[key] === v || v < 1 ? s : { ...s, [key]: v, checked: false }));
  const pc = percentC(state.c, state.h);
  const m = molarMass(state.c, state.h);

  const pages: NotebookPage[] = [
    {
      title: "Empírica frente a molecular",
      beats: 2,
      tutor: {
        say: ["La fórmula empírica da la proporción más sencilla; la molecular, los átomos reales de la molécula."],
        doubts: [{ id: "ionico", label: "¿El NaCl tiene fórmula molecular?", message: "No: los compuestos iónicos no forman moléculas, solo tienen fórmula empírica." }],
      },
    },
    {
      title: "De los porcentajes a la fórmula",
      beats: 5,
      tutor: {
        say: ["Se toman 100 g, se pasa a moles, se divide entre el menor y se buscan enteros. La masa molar da el múltiplo."],
        doubts: [{ id: "redondeo", label: "¿Cuándo se redondea?", message: "Solo si sale casi entero (2,98 → 3). Un 2,5 o un 1,33 obligan a multiplicar por 2 o por 3." }],
      },
    },
    {
      title: "Construye el hidrocarburo",
      done: solved,
      tutor: {
        say: ["Un hidrocarburo tiene un 85,7 % de carbono y M = 56 g/mol. Ajusta sus átomos de C y de H hasta que cuadren los dos datos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero la proporción: 85,7 / 12 y 14,3 / 1. Después, cuántas veces cabe la empírica en 56 g/mol." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-19" title="Fórmula empírica y fórmula molecular" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · proporción y número real">Empírica frente a molecular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La empírica es la proporción entera más sencilla entre los átomos. La molecular es un múltiplo suyo:</p>
                    <Formula tex="\text{molecular} = (\text{empírica})_n" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La glucosa (C₆H₁₂O₆) y el ácido acético (C₂H₄O₂) tienen la misma empírica, CH₂O. Para distinguirlas hace falta la masa molar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La glucosa y el ácido acético comparten la fórmula empírica CH₂O">
                    <text x={240} y={90} textAnchor="middle" fontSize={30} fill={C.derivative}>
                      CH₂O
                    </text>
                    <text x={240} y={115} textAnchor="middle" fontSize={12} fill={C.muted}>
                      empírica · 30 g/mol
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={220} y1={125} x2={140} y2={185} stroke={C.muted} />
                        <line x1={260} y1={125} x2={340} y2={185} stroke={C.muted} />
                        <text x={130} y={215} textAnchor="middle" fontSize={24} fill={C.ink}>
                          C₂H₄O₂
                        </text>
                        <text x={130} y={240} textAnchor="middle" fontSize={12} fill={C.muted}>
                          n = 2 · ácido acético
                        </text>
                        <text x={350} y={215} textAnchor="middle" fontSize={24} fill={C.ink}>
                          C₆H₁₂O₆
                        </text>
                        <text x={350} y={240} textAnchor="middle" fontSize={12} fill={C.muted}>
                          n = 6 · glucosa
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
              <PageHeading eyebrow="Explicar · el método">De los porcentajes a la fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un hidrocarburo con 82,8 % de C, 17,2 % de H y M = 58 g/mol.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada masa se divide por su masa atómica.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se divide todo entre el menor número de moles.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>2,5 no es entero: se multiplica todo por 2.</p>
                  </Reveal>
                  <Reveal at={4} beat={beat}>
                    <Note tone="blue">La masa molar dice cuántas veces se repite la empírica: es el butano.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos para hallar la fórmula del butano">
                    {STEPS.slice(0, beat + 1).map((st, i) => (
                      <g key={st.a}>
                        <text x={150} y={70 + i * 50} textAnchor="end" fontSize={13} fill={C.muted}>
                          {st.a}
                        </text>
                        <text x={170} y={70 + i * 50} fontSize={16} fill={i === STEPS.length - 1 ? C.tangent : C.ink}>
                          {st.b}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el hidrocarburo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un hidrocarburo tiene un 85,7 % de carbono y su masa molar es 56 g/mol. ¿Cuál es su fórmula molecular? (C = 12, H = 1)</p>
                <p className="nb-caption">Arrastra el punto de cada carril. Las barras comparan el % de C y la masa molar con los datos (rayas discontinuas).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: átomos de carbono e hidrógeno del hidrocarburo">
                  <text x={240} y={50} textAnchor="middle" fontSize={28} fill={solved ? C.tangent : C.ink}>
                    {hydrocarbon(state.c, state.h)}
                  </text>
                  <Gauge y={90} value={pc} min={70} max={100} target={TARGET_PC} label="% de C" text={`${plainRelation(pc, 1)} %`} ok={Math.abs(pc - TARGET_PC) < 0.05} />
                  <Gauge y={150} value={m} min={0} max={90} target={TARGET_M} label="M (g/mol)" text={`= ${m}`} ok={m === TARGET_M} />
                  <Rail x0={150} y={232} width={150} value={state.c} max={MAX_C} label="carbonos" color={C.ink} onChange={set("c")} />
                  <Rail x0={150} y={282} width={240} value={state.h} max={MAX_H} label="hidrógenos" color={C.curve} onChange={set("h")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
