"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "../fq2/atomo";
import { AtomBall, formula } from "./ciencia";
import { MatrazEtiqueta, SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 6. Nomenclatura de compuestos sencillos. */

const PREFIX = ["", "mono", "di", "tri", "tetra", "penta", "hexa"];
/** Reto: construir el pentaóxido de dinitrógeno, N₂O₅. */
export const TARGET = { n: 2, o: 5 };

type State = { n: number; o: number; checked: boolean };
const INITIAL: State = { n: 1, o: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okN = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 0 && s.n <= 4;
  const okO = typeof s.o === "number" && Number.isInteger(s.o) && s.o >= 0 && s.o <= 6;
  return { n: okN ? (s.n as number) : 1, o: okO ? (s.o as number) : 1, checked: s.checked === true };
};

/** Nombre con prefijos de un óxido de nitrógeno NₙOₒ («monóxido de nitrógeno», «pentaóxido de dinitrógeno»…). */
export function oxideName(n: number, o: number) {
  if (n === 0 || o === 0) return "";
  const ox = o === 1 ? "monóxido" : `${PREFIX[o]}óxido`;
  return `${ox} de ${n > 1 ? PREFIX[n] : ""}nitrógeno`;
}

export function checkName(n: number, o: number) {
  if (n === 0 || o === 0) return { ok: false, message: "Un óxido de nitrógeno necesita átomos de nitrógeno y de oxígeno." };
  if (n === TARGET.n && o === TARGET.o) return { ok: true, message: "Conseguido: N₂O₅. «Penta» son 5 oxígenos y «di», 2 nitrógenos." };
  return { ok: false, message: `Has formado ${formula([["N", n], ["O", o]])}, que se llama «${oxideName(n, o)}». Buscas el pentaóxido de dinitrógeno.` };
}

export default function L15Nomenclatura() {
  const [state, setState] = useNotebookState("fq3-15", INITIAL, validate);
  const result = state.checked ? checkName(state.n, state.o) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Compuestos iónicos",
      beats: 2,
      tutor: {
        say: ["La nomenclatura es el conjunto de reglas, iguales en todo el mundo, para nombrar las sustancias y escribir su fórmula."],
        doubts: [{ id: "iupac", label: "¿Quién pone las reglas?", message: "La IUPAC, la Unión Internacional de Química Pura y Aplicada." }],
      },
    },
    {
      title: "Compuestos con prefijos",
      beats: 2,
      tutor: {
        say: ["Cuando se unen dos no metales, los prefijos dicen cuántos átomos hay de cada uno."],
        doubts: [{ id: "comun", label: "¿Y el agua o el amoniaco?", message: "Tienen nombre común aceptado: H₂O agua, NH₃ amoniaco, CH₄ metano." }],
      },
    },
    {
      title: "Construye el pentaóxido",
      done: solved,
      tutor: {
        say: ["Construye la molécula de pentaóxido de dinitrógeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "mono 1 · di 2 · tri 3 · tetra 4 · penta 5. El prefijo va pegado al nombre del elemento que cuenta." }],
      },
    },
  ];

  const clArrow = curvedArrow(258, 86, 210, 108, 176, 128, { size: 6.5 });
  const naArrow = curvedArrow(208, 86, 256, 108, 290, 128, { size: 6.5 });
  const fText = formula([["N", state.n], ["O", state.o]]) || "—";
  const nameText = oxideName(state.n, state.o) || "añade N y O";

  return (
    <Notebook lessonId="fq3-15" title="Nomenclatura de compuestos sencillos" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; anión de metal">Compuestos iónicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los compuestos de metal y no metal se nombra primero el anión, acabado en <strong>-uro</strong> (cloruro, sulfuro) u <strong>óxido</strong>, y después «de» y el metal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>NaCl, cloruro de sodio; MgO, óxido de magnesio; Al₂S₃, sulfuro de aluminio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombre del cloruro de sodio">
                    <g pointerEvents="none">
                      <rect x={22} y={16} width={436} height={158} rx={11} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                      <SalCristal x={412} y={66} w={42} />
                      <text x={202} y={76} textAnchor="end" fontSize={40} fontWeight={700} fill={C.point}>
                        Na
                      </text>
                      <text x={268} y={76} textAnchor="start" fontSize={40} fontWeight={700} fill={C.tangent}>
                        Cl
                      </text>
                      <path d={clArrow.arc} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                      <path d={clArrow.head} fill={C.tangent} />
                      <path d={naArrow.arc} fill="none" stroke={C.point} strokeWidth={1.6} />
                      <path d={naArrow.head} fill={C.point} />
                      <text x={234} y={152} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.ink}>
                        <tspan fill={C.tangent}>cloruro</tspan> de <tspan fill={C.point}>sodio</tspan>
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={190} width={436} height={114} rx={11} fill={`${C.curve}0a`} stroke={C.curve} strokeOpacity={0.35} strokeWidth={1.3} />
                        <AtomBall x={58} y={222} el="Mg" r={13} />
                        <AtomBall x={86} y={222} el="O" r={13} />
                        <text x={114} y={227} fontSize={16} fontWeight={600} fill={C.ink}>
                          MgO → <tspan fill={C.derivative}>óxido</tspan> de <tspan fill={C.point}>magnesio</tspan>
                        </text>

                        <AtomBall x={58} y={270} el="Al" r={13} />
                        <AtomBall x={86} y={270} el="S" r={13} />
                        <text x={114} y={275} fontSize={16} fontWeight={600} fill={C.ink}>
                          {hsub("Al₂S₃")} → <tspan fill={C.secant}>sulfuro</tspan> de <tspan fill={C.point}>aluminio</tspan>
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
              <PageHeading eyebrow="Explicar; mono, di, tri…">Compuestos con prefijos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con dos no metales: mono- (1), di- (2), tri- (3), tetra- (4), penta- (5). El «mono» del primer elemento se omite.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>CO, monóxido de carbono; CO₂, dióxido de carbono; SO₃, trióxido de azufre.</p>
                    <Note tone="blue">El HCl disuelto en agua es el ácido clorhídrico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Monóxido y dióxido de carbono">
                    {/* Tira de prefijos */}
                    <g pointerEvents="none">
                      {["1 mono-", "2 di-", "3 tri-", "4 tetra-", "5 penta-"].map((p, i) => (
                        <g key={p}>
                          <rect x={18 + i * 90} y={14} width={84} height={28} rx={14} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                          <text x={60 + i * 90} y={32} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                            {p}
                          </text>
                        </g>
                      ))}
                    </g>

                    {/* Tarjeta CO */}
                    <g pointerEvents="none">
                      <rect x={22} y={56} width={436} height={114} rx={11} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                      <line x1={82} y1={94} x2={138} y2={94} stroke={C.ink} strokeWidth={2} />
                      <line x1={82} y1={100} x2={138} y2={100} stroke={C.ink} strokeWidth={2} />
                      <line x1={82} y1={106} x2={138} y2={106} stroke={C.ink} strokeWidth={2} />
                      <AtomBall x={82} y={100} el="C" r={19} />
                      <AtomBall x={138} y={100} el="O" r={19} />
                      <text x={186} y={96} fontSize={17} fontWeight={700} fill={C.ink}>
                        CO · <tspan fill={C.derivative}>mon</tspan>óxido de carbono
                      </text>
                      <text x={186} y={118} fontSize={12} fill={C.muted}>
                        1 O y 1 C (sin «mono» en el primer elemento)
                      </text>
                    </g>

                    {/* Tarjeta CO2 */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={184} width={436} height={118} rx={11} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.3} />
                        <line x1={62} y1={224} x2={146} y2={224} stroke={C.ink} strokeWidth={2} />
                        <line x1={62} y1={230} x2={146} y2={230} stroke={C.ink} strokeWidth={2} />
                        <AtomBall x={62} y={227} el="O" r={16} />
                        <AtomBall x={104} y={227} el="C" r={16} />
                        <AtomBall x={146} y={227} el="O" r={16} />
                        <text x={186} y={222} fontSize={17} fontWeight={700} fill={C.ink}>
                          {hsub("CO₂ · ")}<tspan fill={C.derivative}>di</tspan>óxido de carbono
                        </text>
                        <text x={186} y={244} fontSize={12} fill={C.muted}>
                          2 O y 1 C
                        </text>
                        <MatrazEtiqueta x={422} y={244} w={34} h={42} opacity={0.85} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el pentaóxido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de pentaóxido de dinitrógeno.</p>
                <p className="nb-caption">Elige un grupo de átomos por elemento para imprimir la etiqueta. Pulsa de nuevo para quitarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: molécula de pentaóxido de dinitrógeno">
                  <rect x={20} y={14} width={440} height={108} rx={14} fill="#fffef7" stroke={solved ? C.tangent : "#264e8240"} strokeWidth={1.6} />
                  <MatrazEtiqueta x={77} y={66} w={76} h={92} />
                  <path d="M132 28v80" stroke="#264e8240" strokeDasharray="4 4" />
                  <text x={294} y={64} textAnchor="middle" fontSize={34} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(fText)}
                  </text>
                  <text x={294} y={96} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>{nameText}</text>
                  {(["n","o"] as const).map((id, row) => {
                    const color = row ? C.derivative : C.curve;
                    const name = row ? "oxígeno" : "nitrógeno";
                    return (
                      <g key={id} transform={`translate(0 ${172 + 85*row})`}>
                        <text x={69} y={-4} textAnchor="middle" fontSize={16} fontWeight={700} fill={color}>{name}</text>
                        <text x={69} y={17} textAnchor="middle" fontSize={14} fill={C.ink}>{state[id] ? PREFIX[state[id]] + "–" : "…"}</text>
                        {Array.from({ length: row ? 6 : 4 }, (_, i) => {
                          const count = i + 1;
                          const active = state[id] === count;
                          return (
                            <Piece key={count} label={`${count} ${count === 1 ? "átomo" : "átomos"} de ${name}`}
                              act={() => setState({ ...state, [id]: active ? 0 : count, checked: false })}>
                              <g transform={`translate(${150 + 57*i} 0)`}>
                                <rect x={-25} y={-31} width={50} height={62} rx={10} stroke={color} strokeOpacity={active ? 1 : 0.35}
                                  strokeWidth={active ? 2.5 : 1.2} fill={active ? color : "#fffef7"} />
                                {Array.from({length: count}, (_, j) => {
                                  const a = 2*Math.PI*j/count - (count === 2 ? 0 : Math.PI/2);
                                  const r = count === 1 ? 0 : count === 2 ? 9 : 15;
                                  return <circle key={j} cx={Math.round(r*Math.cos(a))} cy={Math.round(r*Math.sin(a))} r={6.5} fill={active ? "white" : color} />;
                                })}
                              </g>
                            </Piece>
                          );
                        })}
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
