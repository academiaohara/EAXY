"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 5. Átomos, moléculas e iones: fórmulas. */

/** Reto: construir la molécula de metano, CH₄ (C = 12 u, H = 1 u). */
type State = { c: number; h: number; checked: boolean };
const INITIAL: State = { c: 2, h: 2, checked: false };
const n = (v: unknown, max: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: n(s.c, 3, 2), h: n(s.h, 8, 2), checked: s.checked === true };
};

export const molarMass = (c: number, h: number) => 12 * c + h;

export function checkMethane(c: number, h: number) {
  if (c === 1 && h === 4) return { ok: true, message: "Conseguido: CH₄, un carbono y cuatro hidrógenos. Su masa molecular es 12 + 4 · 1 = 16 u." };
  if (c !== 1) return { ok: false, message: `La fórmula CH₄ no lleva subíndice en el C: hay un solo carbono, y tú has puesto ${c}.` };
  return { ok: false, message: `El subíndice 4 del H dice que hay cuatro hidrógenos; tú has puesto ${h}.` };
}

/** Molécula: carbonos en fila y los hidrógenos alrededor. */
function Molecule({ c, h, cx, cy }: { c: number; h: number; cx: number; cy: number }) {
  const cs = Array.from({ length: c }, (_, i) => [cx + (i - (c - 1) / 2) * 56, cy] as const);
  const spots: [number, number][] = [];
  cs.forEach(([x, y]) => spots.push([x, y - 44], [x, y + 44], [x - 40, y - 24], [x + 40, y + 24]));
  if (c === 0) for (let i = 0; i < h; i++) spots.push([cx - 60 + i * 30, cy]);
  return (
    <g>
      {spots.slice(0, h).map(([x, y], i) => {
        const near = cs.reduce<readonly [number, number] | null>((best, p) => (!best || Math.hypot(p[0] - x, p[1] - y) < Math.hypot(best[0] - x, best[1] - y) ? p : best), null);
        return (
          <g key={`h${i}`}>
            {near && <line x1={near[0]} y1={near[1]} x2={x} y2={y} stroke={C.muted} strokeWidth={3} />}
            <circle cx={x} cy={y} r={13} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
            <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
              H
            </text>
          </g>
        );
      })}
      {cs.map(([x, y], i) => (
        <g key={`c${i}`}>
          {i > 0 && <line x1={cs[i - 1]![0]} y1={y} x2={x} y2={y} stroke={C.muted} strokeWidth={3} />}
          <circle cx={x} cy={y} r={20} fill={C.ink} />
          <text x={x} y={y + 6} textAnchor="middle" fontSize={16} fill="#fffef7">
            C
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L20Formulas() {
  const [state, setState] = useNotebookState("fq2-20", INITIAL, validate);
  const result = state.checked ? checkMethane(state.c, state.h) : null;
  const formula = `${state.c > 0 ? `\\mathrm{C}${state.c > 1 ? `_{${state.c}}` : ""}` : ""}${state.h > 0 ? `\\mathrm{H}${state.h > 1 ? `_{${state.h}}` : ""}` : ""}`;

  const pages: NotebookPage[] = [
    {
      title: "Átomos, moléculas y cristales",
      beats: 3,
      tutor: {
        say: ["Los átomos se unen formando moléculas o grandes redes llamadas cristales."],
        doubts: [{ id: "sal", label: "¿La sal tiene moléculas?", message: "No: es un cristal de iones Na⁺ y Cl⁻ colocados en red. NaCl indica la proporción, 1 a 1." }],
      },
    },
    {
      title: "Leer una fórmula",
      beats: 2,
      tutor: {
        say: ["Una fórmula dice qué elementos hay y cuántos átomos de cada uno."],
        doubts: [{ id: "uno", label: "¿Y si no hay subíndice?", message: "Significa 1: en CO₂ hay un carbono y dos oxígenos." }],
      },
    },
    {
      title: "Masa molecular",
      beats: 2,
      tutor: {
        say: ["La masa molecular es la suma de las masas de todos los átomos de la molécula."],
        doubts: [{ id: "u", label: "¿Qué es la u?", message: "La unidad de masa atómica: la doceava parte de la masa de un átomo de carbono-12." }],
      },
    },
    {
      title: "Construye el metano",
      done: result?.ok === true,
      tutor: {
        say: ["Construye una molécula de metano, CH₄."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Lee los subíndices: C sin número y H con un 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-20" title="Átomos, moléculas e iones: fórmulas" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cómo se agrupan los átomos">Átomos, moléculas y cristales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles existen como <strong>átomos</strong> sueltos, como el helio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Muchas sustancias forman <strong>moléculas</strong>: grupos de átomos unidos, como O₂ o H₂O. Si tienen un solo elemento son sustancias simples; si tienen varios, compuestos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Otras forman <strong>cristales</strong>: redes enormes, como la sal, con iones Na⁺ y Cl⁻ alternados.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de helio, molécula de agua y cristal de sal">
                    <circle cx={70} cy={150} r={16} fill={C.point} />
                    <text x={70} y={210} textAnchor="middle" fontSize={13} fill={C.ink}>
                      He
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <circle cx={200} cy={150} r={20} fill={C.derivative} />
                      <circle cx={176} cy={170} r={12} fill={C.curve} />
                      <circle cx={224} cy={170} r={12} fill={C.curve} />
                      <text x={200} y={210} textAnchor="middle" fontSize={13} fill={C.ink}>
                        H₂O
                      </text>
                    </g>
                    <g opacity={beat >= 2 ? 1 : 0.2}>
                      {Array.from({ length: 16 }, (_, i) => (
                        <circle key={i} cx={320 + (i % 4) * 30} cy={105 + Math.floor(i / 4) * 30} r={(i + Math.floor(i / 4)) % 2 ? 9 : 13} fill={(i + Math.floor(i / 4)) % 2 ? C.secant : C.tangent} />
                      ))}
                      <text x={365} y={240} textAnchor="middle" fontSize={13} fill={C.ink}>
                        NaCl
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
              <PageHeading eyebrow="Explicar · símbolos y subíndices">Leer una fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En H₂O, el 2 es un <strong>subíndice</strong>: dos átomos de hidrógeno. El O no lleva número: uno de oxígeno.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La glucosa, C₆H₁₂O₆, tiene 6 + 12 + 6 = 24 átomos por molécula.</p>
                    <Note tone="blue">Un número delante, como 2 H₂O, cuenta moléculas: dos moléculas de agua.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fórmula del agua con su subíndice">
                    <text x={240} y={170} textAnchor="middle" fontSize={80} fill={C.ink}>
                      H
                      <tspan fontSize={44} dy={22} fill={C.derivative}>
                        2
                      </tspan>
                      <tspan dy={-22}>O</tspan>
                    </text>
                    <text x={222} y={230} textAnchor="middle" fontSize={14} fill={C.derivative}>
                      dos átomos de H
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar átomos">Masa molecular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con H = 1 u y O = 16 u, el agua:</p>
                    <Formula tex="M(\mathrm{H_2O}) = 2 \cdot 1 + 16 = 18\ \text{u}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con C = 12 u, el dióxido de carbono:</p>
                    <Formula tex="M(\mathrm{CO_2}) = 12 + 2 \cdot 16 = 44\ \text{u}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de masa de los átomos del agua y del CO2">
                    {[
                      { y: 100, parts: [1, 1, 16], cols: [C.curve, C.curve, C.derivative], t: "H₂O: 18 u", k: 0 },
                      { y: 200, parts: [12, 16, 16], cols: [C.ink, C.derivative, C.derivative], t: "CO₂: 44 u", k: 1 },
                    ].map((r) => {
                      let x = 60;
                      return (
                        <g key={r.y} opacity={beat >= r.k ? 1 : 0.2}>
                          {r.parts.map((m, i) => {
                            const left = x;
                            x += m * 8;
                            return <rect key={i} x={left} y={r.y} width={m * 8} height={34} fill={`${r.cols[i]}88`} stroke="#fffef7" />;
                          })}
                          <text x={60} y={r.y - 8} fontSize={14} fill={C.ink}>
                            {r.t}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de metano, CH₄.</p>
                <p className="nb-caption">Arrastra los puntos de los carriles para poner carbonos e hidrógenos.</p>
                <Formula tex={`${formula || "\\varnothing"} \\qquad M = ${molarMass(state.c, state.h)}\\ \\text{u}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir una molécula con carbonos e hidrógenos">
                  <Molecule c={state.c} h={state.h} cx={200} cy={130} />
                  <Rail x0={150} y={250} width={90} value={state.c} max={3} label="C" color={C.ink} onChange={(v) => setState((s) => (s.c === v ? s : { ...s, c: v, checked: false }))} />
                  <Rail x0={300} y={250} width={120} value={state.h} max={8} label="H" color={solved ? C.tangent : C.curve} onChange={(v) => setState((s) => (s.h === v ? s : { ...s, h: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
