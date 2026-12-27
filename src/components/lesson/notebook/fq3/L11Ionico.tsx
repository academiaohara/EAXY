"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "../fq2/atomo";
import { AtomBall, formula } from "./ciencia";
import { SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 2. El enlace iónico. */

/** Reto: juntar iones Al³⁺ y O²⁻ en la proporción mínima que deja el compuesto neutro (Al₂O₃). */
export const Q_AL = 3;
export const Q_O = -2;
const MAX = 6;

type State = { al: number; o: number; checked: boolean };
const INITIAL: State = { al: 1, o: 1, checked: false };
const ok = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { al: ok(s.al) ? s.al : 1, o: ok(s.o) ? s.o : 1, checked: s.checked === true };
};

/** Carga total de `al` iones Al³⁺ y `o` iones O²⁻. */
export const totalCharge = (al: number, o: number) => Q_AL * al + Q_O * o;
const signed = (q: number) => (q === 0 ? "0" : q > 0 ? `+${q}` : `−${-q}`);

export function checkNeutral(al: number, o: number) {
  if (al === 0 || o === 0) return { ok: false, message: "Hace falta al menos un ion de cada tipo: el aluminio cede electrones y el oxígeno los gana." };
  const q = totalCharge(al, o);
  if (q !== 0) return { ok: false, message: `Carga total: 3 · ${al} − 2 · ${o} = ${signed(q)}. El compuesto tiene que ser neutro.` };
  if (al !== 2) return { ok: false, message: `${al} Al³⁺ y ${o} O²⁻ dan un conjunto neutro, pero la fórmula usa la proporción mínima: simplifica ${al} : ${o}.` };
  return { ok: true, message: "Conseguido: 2 · (+3) + 3 · (−2) = 0. La unidad fórmula es Al₂O₃, el óxido de aluminio." };
}

export default function L11Ionico() {
  const [state, setState] = useNotebookState("fq3-11", INITIAL, validate);
  const result = state.checked ? checkNeutral(state.al, state.o) : null;
  const solved = result?.ok === true;
  const q = totalCharge(state.al, state.o);

  const pages: NotebookPage[] = [
    {
      title: "Ceder y ganar",
      beats: 2,
      tutor: {
        say: ["En el enlace iónico, un metal cede electrones a un no metal. Los iones de carga opuesta se atraen."],
        doubts: [{ id: "red", label: "¿Forman moléculas?", message: "No: los iones se ordenan en una red cristalina enorme. La fórmula da solo la proporción." }],
      },
    },
    {
      title: "Cómo sale la fórmula",
      beats: 2,
      tutor: {
        say: ["El compuesto es neutro: las cargas positivas y negativas tienen que sumar cero."],
        doubts: [{ id: "cruzar", label: "¿Hay un truco?", message: "Cruzar las cargas: la carga de un ion da el subíndice del otro. Luego se simplifica si se puede." }],
      },
    },
    {
      title: "Neutraliza el óxido de aluminio",
      done: solved,
      tutor: {
        say: ["Junta iones Al³⁺ y O²⁻ hasta formar la unidad fórmula del óxido de aluminio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca el número más pequeño que sea a la vez múltiplo de 3 y de 2: esa es la carga que se compensa." }],
      },
    },
  ];

  const transferArrow = curvedArrow(174, 114, 240, 68, 306, 114, { size: 7.5 });
  const mgLeft = curvedArrow(208, 86, 162, 68, 128, 88, { size: 6.5 });
  const mgRight = curvedArrow(272, 86, 318, 68, 352, 88, { size: 6.5 });
  const neutral = state.al > 0 && state.o > 0 && q === 0;
  const pairs = Math.min(state.al * Q_AL, state.o * -Q_O);
  const add = (id: "al" | "o", change: number) => setState(s => ({
    ...s, [id]: Math.max(0, Math.min(MAX, s[id] + change)), checked: false,
  }));

  return (
    <Notebook lessonId="fq3-11" title="El enlace iónico" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un electrón que cambia de átomo">Ceder y ganar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sodio (2 – 8 – 1) cede su electrón de valencia al cloro (2 – 8 – 7). Los dos quedan con la última capa completa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se forman un catión Na⁺ y un anión Cl⁻, que se atraen con fuerza: es el <strong>enlace iónico</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sodio cede un electrón al cloro">
                    <g pointerEvents="none">
                      {beat === 0 && (
                        <>
                          <circle cx={130} cy={156} r={54} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                          <circle cx={350} cy={156} r={54} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                          <circle cx={168} cy={118} r={5} fill={C.curve} stroke="#fffef7" strokeWidth={1.2} />
                          <circle cx={312} cy={118} r={5} fill="none" stroke={C.curve} strokeDasharray="2 2" strokeWidth={1.5} />
                          <path d={transferArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.8} />
                          <path d={transferArrow.head} fill={C.curve} />
                          <text x={240} y={76} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                            {hsub("cede 1 e⁻")}
                          </text>
                        </>
                      )}

                      <AtomBall x={130} y={156} el="Na" r={beat >= 1 ? 30 : 38} label={beat >= 1 ? "Na⁺" : "Na"} />
                      <AtomBall x={350} y={156} el="Cl" r={beat >= 1 ? 42 : 34} label={beat >= 1 ? "Cl⁻" : "Cl"} />

                      {beat === 0 ? (
                        <>
                          <rect x={92} y={248} width={296} height={32} rx={16} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                          <text x={240} y={269} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                            ambos completan su última capa
                          </text>
                        </>
                      ) : (
                        <>
                          <SalCristal x={240} y={52} w={42} />
                          <line x1={182} y1={156} x2={290} y2={156} stroke={C.ink} strokeWidth={1.7} />
                          <path d={arrowHeadPath(250, 156, 294, 156, 7)} fill={C.ink} />
                          <path d={arrowHeadPath(230, 156, 178, 156, 7)} fill={C.ink} />
                          <text x={240} y={142} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                            atracción eléctrica
                          </text>
                          <rect x={80} y={248} width={320} height={32} rx={16} fill={`${C.tangent}18`} stroke={C.tangent} strokeOpacity={0.5} />
                          <text x={240} y={269} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                            {hsub("Na⁺ + Cl⁻ → enlace iónico (red de NaCl)")}
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; suma de cargas cero">Cómo sale la fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un Mg²⁺ necesita dos Cl⁻ para quedar neutro:</p>
                    <Formula tex="(+2) + 2 \cdot (-1) = 0 \;\Rightarrow\; \text{MgCl}_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La fórmula expresa la proporción mínima de iones: es la <strong>unidad fórmula</strong>.</p>
                    <Note tone="blue">Na⁺ y O²⁻ forman Na₂O: dos sodios por cada oxígeno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ion magnesio y dos iones cloruro">
                    <g pointerEvents="none">
                      <rect x={22} y={18} width={436} height={154} rx={11} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                      <path d={mgLeft.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                      <path d={mgLeft.head} fill={C.curve} />
                      <text x={162} y={62} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                        {hsub("1 e⁻")}
                      </text>
                      <path d={mgRight.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                      <path d={mgRight.head} fill={C.curve} />
                      <text x={318} y={62} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                        {hsub("1 e⁻")}
                      </text>

                      <AtomBall x={112} y={108} el="Cl" r={26} label="Cl⁻" />
                      <AtomBall x={240} y={100} el="Mg" r={28} label="Mg²⁺" />
                      <AtomBall x={368} y={108} el="Cl" r={26} label="Cl⁻" />

                      <text x={112} y={154} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                        −1
                      </text>
                      <text x={240} y={154} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.point}>
                        +2
                      </text>
                      <text x={368} y={154} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                        −1
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={188} width={436} height={112} rx={11} fill={`${C.tangent}10`} stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.3} />
                        <rect x={90} y={206} width={150} height={24} rx={5} fill={`${C.point}30`} stroke={C.point} strokeWidth={1.3} />
                        <text x={165} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.point}>
                          +2
                        </text>
                        <rect x={240} y={206} width={75} height={24} rx={5} fill={`${C.tangent}30`} stroke={C.tangent} strokeWidth={1.3} />
                        <text x={277.5} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          −1
                        </text>
                        <rect x={315} y={206} width={75} height={24} rx={5} fill={`${C.tangent}30`} stroke={C.tangent} strokeWidth={1.3} />
                        <text x={352.5} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          −1
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                          {hsub("(+2) + 2 · (−1) = 0  →  MgCl₂")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Neutraliza el óxido de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El aluminio forma iones Al³⁺ y el oxígeno, iones O²⁻. Junta los iones justos para la unidad fórmula del óxido de aluminio.</p>
                <p className="nb-caption">Añade iones de la bandeja. Cada signo + debe quedar frente a un −. Pulsa una pieza colocada para retirarla y busca el menor conjunto neutro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: iones aluminio y óxido hasta carga total cero">
                  <rect x={14} y={12} width={452} height={57} rx={12} fill={solved ? "#e1f6ec" : "#eef5fa"} stroke="#bcd1dd" />
                  <text x={105} y={49} textAnchor="middle" fontSize={26} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(formula([["Al", state.al], ["O", state.o]]) || "—")}
                  </text>
                  <text x={332} y={45} textAnchor="middle" fontSize={15} fontWeight={700} fill={neutral ? C.tangent : C.ink}>
                    {neutral ? "Carga total 0 · neutro" : `Carga total  ${signed(q)}`}
                  </text>
                  {Array.from({ length: pairs }, (_, i) => (
                    <path key={i} d={`M${36 + i*24} 134 v26`} stroke={C.tangent} strokeWidth={3} strokeLinecap="round" />
                  ))}
                  {(["al", "o"] as const).map((id, row) => {
                    const positive = id === "al";
                    const units = positive ? Q_AL : -Q_O;
                    const color = positive ? C.point : C.derivative;
                    const symbol = positive ? "Al³⁺" : "O²⁻";
                    const name = positive ? "aluminio" : "óxido";
                    return (
                      <g key={id}>
                        {Array.from({length: MAX}, (_, i) => {
                          const width = units*24;
                          const x = 24 + i*width;
                          const y = positive ? 83 : 153;
                          if (i >= state[id]) return <rect key={i} x={x+2} y={y} width={width-4} height={58}
                            fill="none" stroke="#bfd0dc" strokeDasharray="4 4" rx={8} />;
                          return (
                            <Piece key={i} label={`Retirar ion de ${name} ${i+1}`} act={() => add(id,-1)}>
                              <rect x={x+2} y={y} width={width-4} height={58} rx={8} fill={positive ? "#f2ebff" : "#fff0e4"} stroke={color} strokeWidth={1.6} />
                              <text x={x+width/2} y={y+(positive ? 22 : 48)} textAnchor="middle" fontSize={15} fontWeight={700} fill={color}>{hsub(symbol)}</text>
                              {Array.from({length: units}, (_, j) => (
                                <g key={j} transform={`translate(${x+12+j*24} ${y+(positive ? 43 : 15)})`}>
                                  <circle r={9} fill={color} />
                                  <path d={positive ? "M-5 0 H5 M0 -5 V5" : "M-5 0 H5"} stroke="white" strokeWidth={2} />
                                </g>
                              ))}
                            </Piece>
                          );
                        })}
                        <Piece label={`Añadir ion de ${name}`} disabled={state[id] === MAX} act={() => add(id,1)}>
                          <g transform={`translate(${24+row*224} 243)`} opacity={state[id] === MAX ? 0.45 : 1}>
                            <rect width={208} height={62} rx={12} stroke={color} fill="white" />
                            <AtomBall x={36} y={31} r={22} el={positive ? "Al" : "O"} label={symbol} />
                            <text x={127} y={37} textAnchor="middle" fontWeight={700} fontSize={15} fill={color}>Añadir {name}</text>
                          </g>
                        </Piece>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
