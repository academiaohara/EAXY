"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { BalanzaPesasSketch, BombonaGasSketch, SalCristalSketch } from "./tema5-sketches";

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
  const h = Math.min(1, level) * 52;
  return (
    <g>
      <path d={`M${x - 66},${y} Q${x},${y + 24} ${x + 66},${y}`} fill="none" stroke={C.ink} strokeWidth={2} />
      <line x1={x} x2={x} y1={y + 12} y2={y + 56} stroke={C.ink} strokeWidth={2} />
      <rect x={x - 46} y={y + 56} width={92} height={8} rx={2} fill={C.ink} />
      {level > 0 && <path d={`M${x - 48},${y + 5} Q${x},${y - h * 2} ${x + 48},${y + 5} Z`} fill={`${color}55`} stroke={color} strokeWidth={1.6} />}
    </g>
  );
}

export default function L17Mol() {
  const [state, setState] = useNotebookState("fq1b-17", INITIAL, validate);
  const result = state.checked ? checkMethane(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;
  const ratio = Math.min(1, hAtoms(g) / TARGET_H);
  const exactH = g === TARGET_G;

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
    <Notebook lessonId="fq1b-17" title="Mol, masa molar y número de Avogadro" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mol">La cantidad de sustancia</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={236} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={150} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      1 mol: igual n.º de partículas
                    </text>
                    <BalanzaPesasSketch x={418} y={50} w={48} />

                    <Pan x={136} y={140} level={18 / 60} color={C.curve} />
                    <rect x={68} y={214} width={136} height={28} rx={9} fill="#fffef7" stroke={C.curve} />
                    <text x={136} y={232} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      {hsub("1 mol H₂O · 18 g")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Pan x={340} y={140} level={58.5 / 60} color={C.secant} />
                        <SalCristalSketch x={428} y={136} w={40} />
                        <rect x={264} y={214} width={152} height={28} rx={9} fill="#fffef7" stroke={C.secant} />
                        <text x={340} y={232} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                          1 mol NaCl · 58,5 g
                        </text>
                      </g>
                    )}

                    <rect x={96} y={260} width={288} height={28} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={279} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>
                      {hsub(beat >= 1 ? "los dos: 6,022 · 10²³ unidades" : "6,022 · 10²³ moléculas")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el puente de los moles">Gramos, moles y partículas</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={212} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={138} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Conversión masa → mol → partículas")}
                    </text>

                    {[
                      { x: 92, t: "m (g)", v: "9 g" },
                      { x: 240, t: "n (mol)", v: "0,5 mol" },
                      { x: 388, t: "N", v: "≈ 3,01 · 10²³" },
                    ].map((b, i) => (
                      <g key={b.t}>
                        <rect x={b.x - 54} y={118} width={108} height={74} rx={11} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                        <text x={b.x} y={146} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          {b.t}
                        </text>
                        {beat >= 1 && (
                          <rect x={b.x - 44} y={156} width={88} height={24} rx={7} fill={`${C.derivative}14`} />
                        )}
                        {beat >= 1 && (
                          <text x={b.x} y={172} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                            {hsub(b.v)}
                          </text>
                        )}
                        {i < 2 && (
                          <text x={b.x + 74} y={108} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                            {hsub(i === 0 ? "÷ M" : "· 6,022 · 10²³")}
                          </text>
                        )}
                        {i < 2 && <line x1={b.x + 56} x2={b.x + 92} y1={155} y2={155} stroke={C.secant} strokeWidth={2.2} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pesa el metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pon en la balanza el metano, CH₄ (M = 16 g/mol), que contiene 2,409 · 10²⁴ átomos de hidrógeno.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa: debajo del platillo se cuentan moles, moléculas y átomos de H.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de metano con 2,409; 10²⁴ átomos de hidrógeno">
                  <rect x={14} y={10} width={210} height={248} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <BombonaGasSketch x={46} y={40} w={42} />
                  <text x={134} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                    {hsub("CH₄ (16 g/mol)")}
                  </text>
                  <Pan x={119} y={136} level={g / G_MAX} color={solved ? C.tangent : C.curve} />
                  <rect x={54} y={218} width={130} height={26} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={119} y={235} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                    {`${g} g en platillo`}
                  </text>

                  <rect x={232} y={10} width={234} height={248} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={246} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Contador de Avogadro
                  </text>

                  {[
                    { y: 44, label: "Moles de metano", val: `n ${plainRelation(moles(g))} mol`, col: C.ink },
                    { y: 94, label: "Moléculas (× Nₐ)", val: sci(moles(g) * NA), col: C.secant },
                    { y: 144, label: "Átomos de H (× 4)", val: sci(hAtoms(g)), col: solved ? C.tangent : C.derivative },
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x={244} y={row.y} width={210} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                      <text x={256} y={row.y + 16} fontSize={10.5} fill={C.muted}>
                        {row.label}
                      </text>
                      <text x={256} y={row.y + 34} fontSize={13} fontWeight={700} fill={row.col}>
                        {hsub(row.val)}
                      </text>
                    </g>
                  ))}

                  <rect x={244} y={196} width={210} height={14} rx={7} fill="#fffef7" stroke="#d9d0be" />
                  {ratio > 0 && (
                    <rect x={244} y={196} width={ratio * 210} height={14} rx={7} fill={exactH ? C.tangent : hAtoms(g) > TARGET_H ? C.curve : C.derivative} />
                  )}
                  <text x={349} y={232} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactH ? C.tangent : C.muted}>
                    {hsub(exactH ? "2,409 · 10²⁴ átomos de H ✓" : "meta: 2,409 · 10²⁴ átomos de H")}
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
