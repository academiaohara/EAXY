"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 05 Cantidad de sustancia · 1. Mol, masa molar y número de Avogadro. */

export const NA = 6.022e23;
/** Reto: pesar el metano (CH₄, M = 16 g/mol) que contiene 2,409 · 10²⁴ átomos de H → 1 mol → 16 g. */
export const M_CH4 = 16;
export const TARGET_H = 2.409e24;
export const TARGET_G = 16;
export const G_MAX = 40;

type State = { g: number; checked: boolean };
const INITIAL: State = { g: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.g === "number" && Number.isInteger(s.g) && s.g >= 0 && s.g <= G_MAX;
  return { g: ok ? (s.g as number) : 0, checked: s.checked === true };
};

const SUPS: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
/** Notación científica con coma, «2,41 · 10²⁴», y si es exacta o redondeada. */
export function sciParts(x: number, digits = 3) {
  if (x === 0) return { text: "0", exact: true };
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = x / 10 ** e;
  const rounded = Number(m.toPrecision(digits));
  return { text: `${num(rounded, digits - 1)} · 10${String(e).split("").map((c) => SUPS[c]).join("")}`, exact: Math.abs(rounded - m) < 1e-9 };
}
/** «= 6,02 · 10²³» o «≈ 2,41 · 10²⁴». */
export const sci = (x: number, digits = 3) => {
  const p = sciParts(x, digits);
  return `${p.exact ? "=" : "≈"} ${p.text}`;
};

/** Moles, moléculas y átomos de H en g gramos de metano. */
export const moles = (g: number) => g / M_CH4;
export const hAtoms = (g: number) => 4 * moles(g) * NA;

export function checkMethane(g: number) {
  if (g === 0) return { ok: false, message: "Sin metano no hay ningún átomo de hidrógeno. Pon gramos en el platillo." };
  if (g === TARGET_G) return { ok: true, message: "Conseguido: 2,409 · 10²⁴ / 4 ≈ 6,02 · 10²³ moléculas = 1 mol de CH₄, y 1 mol pesa 16 g." };
  return { ok: false, message: `${g} g son ${plainRelation(moles(g))} mol de CH₄, con unos ${sciParts(hAtoms(g)).text} átomos de H. Cada molécula aporta 4 H: ${hAtoms(g) > TARGET_H ? "te sobran" : "te faltan"}.` };
}

/** Platillo de balanza con un montón proporcional a la masa. */
function Pan({ x, y, level, color }: { x: number; y: number; level: number; color: string }) {
  const h = Math.min(1, level) * 56;
  return (
    <g>
      <path d={`M${x - 70},${y} Q${x},${y + 26} ${x + 70},${y}`} fill="none" stroke={C.ink} strokeWidth={2} />
      <line x1={x} x2={x} y1={y + 13} y2={y + 60} stroke={C.ink} strokeWidth={2} />
      <rect x={x - 50} y={y + 60} width={100} height={8} fill={C.ink} />
      {level > 0 && <path d={`M${x - 52},${y + 6} Q${x},${y - h * 2} ${x + 52},${y + 6} Z`} fill={`${color}55`} stroke={color} />}
    </g>
  );
}

export default function L17Mol() {
  const [state, setState] = useNotebookState("fq1b-17", INITIAL, validate);
  const result = state.checked ? checkMethane(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;

  const pages: NotebookPage[] = [
    {
      title: "La cantidad de sustancia",
      beats: 2,
      tutor: {
        say: ["Un mol es una cantidad fija de partículas, 6,022 · 10²³. Su masa en gramos coincide con la masa molecular en u."],
        doubts: [{ id: "nacl", label: "¿El NaCl tiene moléculas?", message: "No: es una red de iones. Se habla de unidades fórmula, pero el mol funciona igual: 58,5 g son 6,022 · 10²³ unidades NaCl." }],
      },
    },
    {
      title: "Gramos, moles y partículas",
      beats: 2,
      tutor: {
        say: ["Para pasar de masa a partículas siempre se pasa por los moles."],
        doubts: [{ id: "atomos", label: "¿Y los átomos de un elemento?", message: "Se multiplica por los átomos de ese elemento en la fórmula: 1 mol de H₂O tiene 2 mol de átomos de H." }],
      },
    },
    {
      title: "Pesa el metano",
      done: solved,
      tutor: {
        say: ["Pon en el platillo el metano que contiene 2,409 · 10²⁴ átomos de hidrógeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada molécula de CH₄ tiene 4 átomos de H. Divide entre 4 y compara con el número de Avogadro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-17" title="Mol, masa molar y número de Avogadro" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el mol">La cantidad de sustancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La masa molecular suma las masas atómicas: H₂O, 2 · 1 + 16 = 18 u.</p>
                    <p>Un mol contiene N<sub>A</sub> = 6,022 · 10²³ entidades: átomos, moléculas o iones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La masa molar M es la masa de un mol, en g/mol: el mismo número que la masa molecular. 1 mol de agua pesa 18 g.</p>
                    <Note tone="blue">1 mol de cualquier sustancia tiene el mismo número de partículas, no la misma masa.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de agua y un mol de cloruro de sodio en la balanza">
                    <Pan x={140} y={150} level={18 / 60} color={C.curve} />
                    <text x={140} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                      1 mol H₂O · 18 g
                    </text>
                    {beat >= 1 && <Pan x={340} y={150} level={58.5 / 60} color={C.secant} />}
                    {beat >= 1 && (
                      <text x={340} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                        1 mol NaCl · 58,5 g
                      </text>
                    )}
                    <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {beat >= 1 ? "los dos: 6,022 · 10²³ unidades" : "6,022 · 10²³ moléculas"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el puente de los moles">Gramos, moles y partículas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="n = \dfrac{m}{M}\qquad N = n \cdot N_A" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>9 g de agua: n = 9 / 18 = 0,5 mol, que son 0,5 · 6,022 · 10²³ ≈ 3,01 · 10²³ moléculas, y el doble de átomos de H.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paso de gramos a moles y de moles a partículas">
                    {[
                      { x: 80, t: "m (g)", v: "9 g" },
                      { x: 240, t: "n (mol)", v: "0,5 mol" },
                      { x: 400, t: "N", v: "≈ 3,01 · 10²³" },
                    ].map((b, i) => (
                      <g key={b.t}>
                        <rect x={b.x - 62} y={120} width={124} height={60} rx={10} fill={`${C.curve}18`} stroke={C.curve} />
                        <text x={b.x} y={146} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {b.t}
                        </text>
                        {beat >= 1 && (
                          <text x={b.x} y={168} textAnchor="middle" fontSize={13} fill={C.derivative}>
                            {b.v}
                          </text>
                        )}
                        {i < 2 && (
                          <text x={b.x + 80} y={110} textAnchor="middle" fontSize={13} fill={C.secant}>
                            {i === 0 ? "÷ M" : "· 6,022 · 10²³"}
                          </text>
                        )}
                        {i < 2 && <line x1={b.x + 64} x2={b.x + 96} y1={150} y2={150} stroke={C.secant} strokeWidth={2} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pesa el metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pon en la balanza el metano, CH₄ (M = 16 g/mol), que contiene 2,409 · 10²⁴ átomos de hidrógeno.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa: debajo del platillo se cuentan moles, moléculas y átomos de H.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de metano con 2,409 · 10²⁴ átomos de hidrógeno">
                  <Pan x={240} y={128} level={g / G_MAX} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={224} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`n ${plainRelation(moles(g))} mol · moléculas ${sci(moles(g) * NA)}`}
                  </text>
                  <text x={240} y={248} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.derivative}>
                    {`átomos de H ${sci(hAtoms(g))}`}
                  </text>
                  <Scale x0={150} y={292} width={220} min={0} max={G_MAX} step={1} value={g} label="metano" unit="g" color={C.point} onChange={(v) => setState((s) => (s.g === v ? s : { g: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
