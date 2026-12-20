"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 01 La actividad científica · 2. Magnitudes, unidades y notación científica. */

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const supExp = (n: number) => (n < 0 ? "⁻" : "") + [...String(Math.abs(n))].map((d) => SUP[Number(d)]).join("");

/** Reto: mover la coma de 0,00042 hasta que quede en notación científica. */
export const DIGITS = ["0", "0", "0", "0", "4", "2"];
const START = 1; // 0,00042: una cifra delante de la coma
const GAP = 58;
const X0 = 70;
/** Posición de la coma cuando quedan `p` cifras delante. */
const gapX = (p: number) => X0 + p * GAP;

type State = { comma: number; checked: boolean };
const INITIAL: State = { comma: START, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.comma === "number" && Number.isInteger(s.comma) && s.comma >= 1 && s.comma <= DIGITS.length ? s.comma : START;
  return { comma: c, checked: s.checked === true };
};

/** Lo que se escribe con la coma tras `comma` cifras: parte de delante y exponente de 10. */
export function scientific(comma: number) {
  const left = DIGITS.slice(0, comma).join("").replace(/^0+(?=\d)/, "");
  const right = DIGITS.slice(comma).join("");
  const mant = right ? `${left},${right}` : left;
  const value = Number(`${left}.${right || "0"}`);
  return { mant, exp: START - comma, value };
}

export function checkComma(comma: number) {
  const { mant, value } = scientific(comma);
  if (value >= 1 && value < 10) return { ok: true, message: "Conseguido: 0,00042 = 4,2 · 10⁻⁴. La coma se ha movido 4 lugares a la derecha: el exponente es −4." };
  if (value < 1) return { ok: false, message: `La parte de delante, ${mant}, es menor que 1: tiene que quedar una sola cifra distinta de cero delante de la coma.` };
  return { ok: false, message: `La parte de delante, ${mant}, pasa de 10: has movido la coma un lugar de más.` };
}

/** Escalera de unidades de longitud: bajar un escalón multiplica por 10. */
const UNITS = ["km", "hm", "dam", "m", "dm", "cm", "mm"];

export default function L02Magnitudes() {
  const [state, setState] = useNotebookState("fq2-02", INITIAL, validate);
  const result = state.checked ? checkComma(state.comma) : null;
  const sci = scientific(state.comma);

  const pages: NotebookPage[] = [
    {
      title: "Magnitudes y unidades",
      beats: 2,
      tutor: {
        say: ["Medir es comparar con una unidad: 3 m es tres veces el metro."],
        doubts: [{ id: "si", label: "¿Qué es el SI?", message: "El Sistema Internacional: unidades comunes en todo el mundo, como el metro, el kilogramo, el segundo o el kelvin." }],
      },
    },
    {
      title: "Múltiplos y submúltiplos",
      beats: 3,
      tutor: {
        say: ["Para pasar a una unidad menor se multiplica; para pasar a una mayor, se divide."],
        doubts: [{ id: "prefijos", label: "¿Qué significa «kilo»?", message: "kilo = 1 000; centi = 0,01; mili = 0,001. Valen igual para metros, gramos o litros." }],
      },
    },
    {
      title: "Notación científica",
      beats: 2,
      tutor: {
        say: ["Los números muy grandes o muy pequeños se escriben como un número entre 1 y 10 por una potencia de 10."],
        doubts: [{ id: "signo", label: "¿Qué indica el signo del exponente?", message: "Positivo: número grande, la coma se ha movido a la izquierda. Negativo: número pequeño, se ha movido a la derecha." }],
      },
    },
    {
      title: "Mueve la coma",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve la coma de 0,00042 hasta que quede escrito en notación científica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Delante de la coma tiene que quedar una sola cifra, y no puede ser 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-02" title="Magnitudes, unidades y notación científica" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const u = 110;
          return (
            <>
              <PageHeading eyebrow="Explicar; medir es comparar">Magnitudes y unidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>magnitud</strong> es una propiedad que se puede medir: longitud, masa, tiempo, temperatura…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Medir es ver cuántas veces cabe la <strong>unidad</strong>. Esta mesa mide 3 m: el metro cabe tres veces.</p>
                    <Note tone="blue">Una medida sin unidad no dice nada: «3» puede ser 3 m o 3 cm.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una mesa de 3 metros medida con el metro">
                    <rect x={70} y={120} width={3 * u} height={22} rx={4} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />
                    <g stroke={C.secant} strokeWidth={2} fill={`${C.secant}22`}>
                      <rect x={85} y={142} width={3 * u - 30} height={12} />
                      {[85, 70 + 3 * u - 29].map((x) => (
                        <g key={x}>
                          <rect x={x} y={142} width={14} height={88} rx={2} fill="#fffef7" />
                          <path d={`M${x} 224 h14`} strokeWidth={4} />
                        </g>
                      ))}
                    </g>
                    {beat >= 1 &&
                      [0, 1, 2].map((i) => (
                        <g key={i}>
                          <rect x={70 + i * u} y={70} width={u} height={20} fill={i % 2 ? "#fffef7" : `${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
                          <g transform={`translate(${70 + i * u} 90)`} stroke={C.curve}>
                            {Array.from({ length: 9 }, (_, j) => (
                              <path key={j} d={`M${(j + 1) * u / 10} 0 v${j === 4 ? -12 : -6}`} />
                            ))}
                            <path d={`M0 0 V30${i === 2 ? ` M${u} 0 V30` : ""}`} strokeDasharray="3 3" />
                          </g>
                          <text x={70 + i * u + u / 2} y={60} textAnchor="middle" fontSize={15} fill={C.curve}>
                            1 m
                          </text>
                        </g>
                      ))}
                    {beat >= 1 && (
                      <text x={240} y={270} textAnchor="middle" fontSize={18} fill={C.ink}>
                        3 · 1 m = 3 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const sx = (i: number) => 32 + i * 62,
            sy = (i: number) => 54 + i * 36;
          return (
            <>
              <PageHeading eyebrow="Explicar; escalones de 10">Múltiplos y submúltiplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las unidades de longitud forman una escalera: de cada escalón al siguiente hay un factor 10.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al <strong>bajar</strong>, a una unidad menor, se <strong>multiplica</strong> por 10 en cada escalón; al subir, se divide.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De km a m hay tres escalones hacia abajo:</p>
                    <Formula tex="2{,}5\ \text{km} = 2{,}5 \cdot 1\,000\ \text{m} = 2\,500\ \text{m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de unidades de longitud">
                    {UNITS.map((t, i) => {
                      const on = beat >= 2 && i <= 3;
                      return (
                        <g key={t}>
                          <rect x={sx(i)} y={sy(i)} width={62} height={34} fill={on ? `${C.tangent}33` : `${C.curve}14`} stroke={on ? C.tangent : C.curve} strokeWidth={1.6} />
                          <text x={sx(i) + 31} y={sy(i) + 23} textAnchor="middle" fontSize={16} fill={on ? C.tangent : C.curve}>
                            {t}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 &&
                      UNITS.slice(0, -1).map((_, i) => {
                        const { arc, head } = curvedArrow(
                          sx(i) + 42,
                          sy(i) - 3,
                          sx(i) + 88,
                          sy(i) - 18,
                          sx(i) + 88,
                          sy(i) + 33,
                          { size: 7.5 },
                        );
                        return (
                          <g key={`jump-${i}`} opacity={beat >= 2 && i >= 3 ? 0.4 : 1}>
                            <path d={arc} fill="none" stroke={C.derivative} strokeWidth={1.6} strokeLinecap="round" />
                            <path d={head} fill={C.derivative} />
                            <text x={sx(i) + 78} y={sy(i) - 12} textAnchor="start" fontSize={13} fill={C.derivative}>
                              × 10
                            </text>
                          </g>
                        );
                      })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; números muy grandes o muy pequeños">Notación científica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La velocidad de la luz: 300 000 000 m/s. La coma se mueve 8 lugares a la izquierda hasta dejar un 3 delante.</p>
                    <Formula tex="300\,000\,000 = 3 \cdot 10^{8}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El grosor de un pelo, 0,00042 m: la coma se mueve 4 lugares a la derecha. El exponente es negativo.</p>
                    <Formula tex="0{,}00042 = 4{,}2 \cdot 10^{-4}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La coma se mueve hasta dejar una cifra delante">
                    {[
                      { y: 68, d: "300000000", from: 9, to: 1, color: C.curve, at: 0, move: "8 lugares a la izquierda", result: "3 · 10⁸" },
                      { y: 216, d: "000042", from: 1, to: 5, color: C.secant, at: 1, move: "4 lugares a la derecha", result: "4,2 · 10⁻⁴" },
                    ].map((row) => {
                      const g = 44;
                      const x0 = 240 - (row.d.length * g) / 2;
                      const c = beat >= row.at ? row.to : row.from;
                      const steps = Math.abs(row.to - row.from);
                      const dir = row.to > row.from ? 1 : -1;
                      const yArc = row.y + 14;
                      return (
                        <g key={row.y} opacity={beat >= row.at ? 1 : 0.3}>
                          {[...row.d].map((ch, i) => (
                            <text key={i} x={x0 + i * g + g / 2} y={row.y} textAnchor="middle" fontSize={26} fill={C.ink}>
                              {ch}
                            </text>
                          ))}
                          <text x={x0 + c * g} y={row.y + 4} textAnchor="middle" fontSize={30} fill={row.color}>
                            ,
                          </text>
                          {beat >= row.at && (
                            <>
                              <circle cx={x0 + row.from * g} cy={yArc} r={2.5} fill={row.color} />
                              {Array.from({ length: steps }, (_, step) => {
                                const xStart = x0 + (row.from + dir * step) * g;
                                const xEnd = x0 + (row.from + dir * (step + 1)) * g;
                                const xMid = (xStart + xEnd) / 2;
                                if (step < steps - 1) {
                                  return (
                                    <g key={step}>
                                      <path d={`M${xStart},${yArc} Q${xMid},${yArc + 16} ${xEnd},${yArc}`} fill="none" stroke={row.color} strokeWidth={1.6} />
                                      <text x={xMid} y={row.y + 36} textAnchor="middle" fontSize={13} fill={row.color}>
                                        {step + 1}
                                      </text>
                                    </g>
                                  );
                                }
                                const { arc, head } = curvedArrow(xStart, yArc, xMid, yArc + 16, xEnd, yArc, { size: 6.5, tipBack: 1 });
                                return (
                                  <g key={step}>
                                    <path d={arc} fill="none" stroke={row.color} strokeWidth={1.6} />
                                    <path d={head} fill={row.color} />
                                    <text x={xMid} y={row.y + 36} textAnchor="middle" fontSize={13} fill={row.color}>
                                      {step + 1}
                                    </text>
                                  </g>
                                );
                              })}
                              <text x={240} y={row.y + 64} textAnchor="middle" fontSize={15} fill={C.muted}>
                                {`${row.move}  →  `}
                                <tspan fill={row.color} fontSize={18} fontWeight={600}>
                                  {hsub(row.result)}
                                </tspan>
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const moved = Math.abs(state.comma - START);
        const dir = state.comma >= START ? 1 : -1;
        const arcColor = solved ? C.tangent : C.secant;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mueve la coma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Escribe 0,00042 en notación científica moviendo la coma.</p>
                <p className="nb-caption">Arrastra el punto de debajo de la coma a otro hueco entre cifras. El número de la derecha se escribe solo.</p>
                <Formula tex={`${sci.mant.replace(",", "{,}")} \\cdot 10^{${sci.exp}}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: la coma de 0,00042">
                  {DIGITS.map((d, i) => (
                    <text key={i} x={X0 + i * GAP + GAP / 2} y={150} textAnchor="middle" fontSize={40} fill={C.ink}>
                      {d}
                    </text>
                  ))}
                  <text x={gapX(state.comma)} y={156} textAnchor="middle" fontSize={44} fill={solved ? C.tangent : C.secant}>
                    ,
                  </text>
                  {moved > 0 && (
                    <g pointerEvents="none">
                      <circle cx={gapX(START)} cy={172} r={2.8} fill={arcColor} />
                      {Array.from({ length: moved }, (_, step) => {
                        const xStart = gapX(START + dir * step);
                        const xEnd = gapX(START + dir * (step + 1));
                        const xMid = (xStart + xEnd) / 2;
                        if (step < moved - 1) {
                          return (
                            <g key={step}>
                              <path d={`M${xStart},172 Q${xMid},192 ${xEnd},172`} fill="none" stroke={arcColor} strokeWidth={1.6} />
                              <text x={xMid} y={198} textAnchor="middle" fontSize={13} fill={arcColor}>
                                {step + 1}
                              </text>
                            </g>
                          );
                        }
                        const { arc, head } = curvedArrow(xStart, 172, xMid, 192, xEnd, 172, { size: 7, tipBack: 1 });
                        return (
                          <g key={step}>
                            <path d={arc} fill="none" stroke={arcColor} strokeWidth={1.6} />
                            <path d={head} fill={arcColor} />
                            <text x={xMid} y={198} textAnchor="middle" fontSize={13} fill={arcColor}>
                              {step + 1}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  )}
                  <DraggablePoint
                    x={gapX(state.comma)}
                    y={222}
                    label={`Coma tras ${state.comma} cifras`}
                    color={solved ? C.tangent : C.point}
                    step={GAP}
                    onMove={(mx) => {
                      const c = Math.max(1, Math.min(DIGITS.length, Math.round((mx - X0) / GAP)));
                      setState((s) => (s.comma === c ? s : { comma: c, checked: false }));
                    }}
                  />
                  <text x={240} y={280} textAnchor="middle" fontSize={14} fill={C.muted}>
                    {moved === 0 ? (
                      "la coma se ha movido 0 lugares"
                    ) : (
                      <>
                        {`la coma se ha movido ${moved} ${moved === 1 ? "lugar" : "lugares"}  →  `}
                        <tspan fill={arcColor} fontSize={16} fontWeight={600}>
                          {hsub(`${sci.mant} · 10${supExp(sci.exp)}`)}
                        </tspan>
                      </>
                    )}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
