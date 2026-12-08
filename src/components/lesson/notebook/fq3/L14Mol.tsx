"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Beaker } from "../fq2/energia";
import { AtomBall, pow10 } from "./ciencia";
import { scientific } from "./L02Notacion";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 5. Fórmulas, masa molecular y mol. */

export const MASS: Record<string, number> = { H: 1, C: 12, N: 14, O: 16, Na: 23, Cl: 35.5 };
export const AVOGADRO = 6.022e23;
/** Reto: pesar 1,5 mol de agua (M = 18 g/mol). */
export const TARGET_MOL = 1.5;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 18, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m / 9) && s.m >= 0 && s.m <= 72;
  return { m: ok ? (s.m as number) : 18, checked: s.checked === true };
};

/** Masa molecular (u) a partir de [elemento, átomos]. */
export const molecularMass = (parts: [string, number][]) => parts.reduce((a, [el, n]) => a + MASS[el] * n, 0);
export const M_WATER = molecularMass([
  ["H", 2],
  ["O", 1],
]);

/** Moléculas en n moles, escritas como «9,03 · 10²³». */
export function molecules(n: number) {
  if (n === 0) return "0";
  const s = scientific(n * AVOGADRO);
  return `${num(s.mant)} · ${pow10(s.exp)}`;
}

export function checkMoles(m: number) {
  const n = m / M_WATER;
  if (n === TARGET_MOL) return { ok: true, message: `Conseguido: n = 27 / 18 = 1,5 mol, unas ${molecules(1.5)} moléculas de agua.` };
  return { ok: false, message: `${m} g de agua son n = ${m} / 18 = ${num(n)} mol; tienen que ser 1,5 mol.` };
}

export default function L14Mol() {
  const [state, setState] = useNotebookState("fq3-14", INITIAL, validate);
  const result = state.checked ? checkMoles(state.m) : null;
  const solved = result?.ok === true;
  const n = state.m / M_WATER;

  const pages: NotebookPage[] = [
    {
      title: "Leer una fórmula",
      beats: 2,
      tutor: {
        say: ["La fórmula dice qué elementos hay y cuántos átomos de cada uno."],
        doubts: [{ id: "coef", label: "¿Subíndice o coeficiente?", message: "El subíndice afecta solo al símbolo de delante. El coeficiente, delante de todo, multiplica la fórmula entera: 3 H₂O son 3 moléculas." }],
      },
    },
    {
      title: "El mol",
      beats: 2,
      tutor: {
        say: ["Los átomos no se pueden contar de uno en uno: se cuentan por moles."],
        doubts: [{ id: "docena", label: "¿Es como una docena?", message: "Sí: una docena son 12 cosas; un mol son 6,022 · 10²³ partículas." }],
      },
    },
    {
      title: "Pesa 1,5 mol de agua",
      done: solved,
      tutor: {
        say: ["Echa en el vaso de la balanza 1,5 mol de agua."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja la masa de n = m / M, con M = 18 g/mol." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-14" title="Fórmulas, masa molecular y mol" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · subíndices y masas">Leer una fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la glucosa, C₆H₁₂O₆, hay 6 C, 12 H y 6 O: 24 átomos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>masa molecular</strong> suma las masas atómicas de todos los átomos (H = 1 u, O = 16 u):</p>
                    <Formula tex="M(\text{H}_2\text{O}) = 2 \cdot 1 + 16 = 18\ \text{u}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fórmula de la glucosa y molécula de agua">
                    <text x={240} y={80} textAnchor="middle" fontSize={40} fill={C.ink}>
                      C₆H₁₂O₆
                    </text>
                    <text x={240} y={115} textAnchor="middle" fontSize={14} fill={C.muted}>
                      6 + 12 + 6 = 24 átomos
                    </text>
                    {beat >= 1 && (
                      <g>
                        <AtomBall x={240} y={200} el="O" r={26} />
                        <AtomBall x={200} y={235} el="H" r={17} />
                        <AtomBall x={280} y={235} el="H" r={17} />
                        <text x={150} y={205} textAnchor="end" fontSize={14} fill={C.derivative}>
                          16 u
                        </text>
                        <text x={330} y={240} fontSize={14} fill={C.muted}>
                          1 u + 1 u
                        </text>
                        <text x={240} y={292} textAnchor="middle" fontSize={16} fill={C.ink}>
                          H₂O · 18 u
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
              <PageHeading eyebrow="Explicar · contar por montones">El mol</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un <strong>mol</strong> son 6,022 · 10²³ partículas (número de Avogadro). Su masa en gramos, la <strong>masa molar</strong> M, vale lo mismo que la masa molecular en u.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n = \dfrac{m}{M} \qquad 36\ \text{g de agua} = \dfrac{36}{18} = 2\ \text{mol}" />
                    <Note tone="blue">Agua: M = 18 g/mol · CO₂: M = 44 g/mol</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de agua pesa 18 gramos">
                    <Beaker x={150} y={230} fill={0.3} color={C.curve} label="18 g de agua" />
                    <text x={150} y={90} textAnchor="middle" fontSize={15} fill={C.ink}>
                      1 mol
                    </text>
                    {beat >= 1 && (
                      <>
                        <Beaker x={330} y={230} fill={0.6} color={C.curve} label="36 g de agua" />
                        <text x={330} y={90} textAnchor="middle" fontSize={15} fill={C.tangent}>
                          2 mol
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pesa 1,5 mol de agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El agua tiene una masa molar de 18 g/mol. Echa en el vaso 1,5 mol de agua.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa. La balanza marca los gramos; debajo, los moles y las moléculas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de agua para tener 1,5 moles">
                  <Beaker x={180} y={170} fill={state.m / 80} color={C.curve} label="" />
                  <rect x={100} y={175} width={160} height={36} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                  <text x={180} y={199} textAnchor="middle" fontSize={16} fill={C.ink}>
                    {`${state.m} g`}
                  </text>
                  <text x={360} y={120} textAnchor="middle" fontSize={18} fill={solved ? C.tangent : C.ink}>
                    {`n = ${num(n)} mol`}
                  </text>
                  <text x={360} y={150} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {state.m > 0 ? `≈ ${molecules(n)} moléculas` : "sin moléculas"}
                  </text>
                  <Scale x0={110} y={280} width={240} min={0} max={72} step={9} value={state.m} label="m" unit="g" color={C.curve} onChange={(m) => setState((s) => (s.m === m ? s : { m, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
