"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "../fq2/atomo";
import { AtomBall, ELEMENT_COLOR, formula } from "./ciencia";
import { GloboHelio, GotaAgua, MatrazEtiqueta, SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 1. Elementos, compuestos y tipos de sustancias. */

/** Reto: reunir los átomos de una molécula de ácido sulfúrico, H₂SO₄. */
export const TARGET = { H: 2, S: 1, O: 4 };
const ELS = ["H", "S", "O"] as const;
type El = (typeof ELS)[number];
const MAX: Record<El, number> = { H: 4, S: 2, O: 6 };
const NAMES: Record<El, string> = { H: "hidrógeno", S: "azufre", O: "oxígeno" };

type State = { H: number; S: number; O: number; checked: boolean };
const INITIAL: State = { H: 1, S: 1, O: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const pick = (el: El) => {
    const v = s[el];
    return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX[el] ? v : INITIAL[el];
  };
  return { H: pick("H"), S: pick("S"), O: pick("O"), checked: s.checked === true };
};

export const sulfuric = (H: number, S: number, O: number) => formula([["H", H], ["S", S], ["O", O]]);

export function checkMolecule(H: number, S: number, O: number) {
  const f = sulfuric(H, S, O) || "nada";
  const counts: Record<El, number> = { H, S, O };
  const wrong = ELS.filter((el) => counts[el] !== TARGET[el]);
  if (wrong.length === 0) return { ok: true, message: "Conseguido: H₂SO₄ tiene 2 + 1 + 4 = 7 átomos de 3 elementos distintos. Es un compuesto: sus elementos siempre van en esa proporción." };
  return { ok: false, message: `Has formado ${f}. Revisa los átomos de ${wrong.map((el) => NAMES[el]).join(" y ")}: el subíndice dice cuántos hay de cada elemento, y sin subíndice hay uno.` };
}

export default function L10Sustancias() {
  const [state, setState] = useNotebookState("fq3-10", INITIAL, validate);
  const result = state.checked ? checkMolecule(state.H, state.S, state.O) : null;
  const solved = result?.ok === true;
  const set = (el: El) => (v: number) => setState((s) => (s[el] === v ? s : { ...s, [el]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Elementos y compuestos",
      beats: 2,
      tutor: {
        say: ["Un elemento es un tipo de átomo. Una sustancia simple tiene un solo elemento; un compuesto, dos o más en proporción fija."],
        doubts: [{ id: "o2", label: "¿El O₂ es un compuesto?", message: "No: es una sustancia simple. Tiene dos átomos, pero los dos son de oxígeno." }],
      },
    },
    {
      title: "Átomos, moléculas e iones",
      beats: 3,
      tutor: {
        say: ["Las partículas de una sustancia pueden ser átomos sueltos, moléculas o redes de iones."],
        doubts: [{ id: "metales", label: "¿Y los metales?", message: "Forman redes de cationes rodeados de electrones libres. Lo verás con el enlace metálico." }],
      },
    },
    {
      title: "Reúne el ácido sulfúrico",
      done: solved,
      tutor: {
        say: ["Reúne los átomos de una molécula de ácido sulfúrico, H₂SO₄."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Lee la fórmula símbolo a símbolo: el número pequeño que sigue a cada uno es su cantidad de átomos." }],
      },
    },
  ];

  const totalAtoms = state.H + state.S + state.O;
  const fText = sulfuric(state.H, state.S, state.O) || "—";

  return (
    <Notebook lessonId="fq3-10" title="Elementos, compuestos y tipos de sustancias" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; uno o varios elementos">Elementos y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>sustancia simple</strong> tiene átomos de un solo elemento: O₂, Fe, C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un <strong>compuesto</strong> une átomos de dos o más elementos en proporción fija: H₂O, CO₂. Se puede descomponer en sus elementos con una reacción química.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustancias simples y compuestos">
                    {/* Tarjeta sustancia simple */}
                    <g pointerEvents="none">
                      <rect x={16} y={18} width={206} height={284} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.45} strokeWidth={1.4} />
                      <rect x={44} y={30} width={150} height={28} rx={14} fill={`${C.curve}18`} stroke={C.curve} strokeOpacity={0.5} />
                      <text x={119} y={49} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        Sustancia simple
                      </text>
                      <line x1={96} y1={101} x2={142} y2={101} stroke={C.ink} strokeWidth={2.2} />
                      <line x1={96} y1={107} x2={142} y2={107} stroke={C.ink} strokeWidth={2.2} />
                      <AtomBall x={94} y={104} el="O" r={18} />
                      <AtomBall x={144} y={104} el="O" r={18} />
                      <text x={119} y={142} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                        {hsub("O₂ (solo oxígeno)")}
                      </text>
                      {[
                        [104, 188],
                        [134, 188],
                        [104, 218],
                        [134, 218],
                      ].map(([x, y], i) => (
                        <AtomBall key={i} x={x} y={y} el="Fe" r={14} />
                      ))}
                      <text x={119} y={256} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                        Fe (solo hierro)
                      </text>
                      <text x={119} y={286} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        1 único elemento
                      </text>
                    </g>

                    {/* Tarjeta compuesto */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={256} y={18} width={208} height={284} rx={11} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.4} />
                        <rect x={286} y={30} width={148} height={28} rx={14} fill={`${C.tangent}18`} stroke={C.tangent} strokeOpacity={0.5} />
                        <text x={360} y={49} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          Compuesto
                        </text>
                        <GotaAgua x={426} y={100} w={28} h={36} />
                        <line x1={332} y1={94} x2={304} y2={120} stroke={C.ink} strokeWidth={2.4} />
                        <line x1={332} y1={94} x2={360} y2={120} stroke={C.ink} strokeWidth={2.4} />
                        <AtomBall x={332} y={94} el="O" r={18} />
                        <AtomBall x={304} y={120} el="H" r={13} />
                        <AtomBall x={360} y={120} el="H" r={13} />
                        <text x={332} y={152} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                          {hsub("H₂O (H y O)")}
                        </text>

                        <line x1={314} y1={199} x2={406} y2={199} stroke={C.ink} strokeWidth={2.2} />
                        <line x1={314} y1={205} x2={406} y2={205} stroke={C.ink} strokeWidth={2.2} />
                        <AtomBall x={314} y={202} el="O" r={17} />
                        <AtomBall x={360} y={202} el="C" r={17} />
                        <AtomBall x={406} y={202} el="O" r={17} />
                        <text x={360} y={244} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                          {hsub("CO₂ (C y O)")}
                        </text>
                        <text x={360} y={286} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          2+ elementos · proporción fija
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
              <PageHeading eyebrow="Explicar; cómo se agrupan">Átomos, moléculas e iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles son <strong>átomos sueltos</strong>: He, Ne, Ar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una <strong>molécula</strong> es un grupo definido de átomos unidos: O₂, H₂O, CO₂.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los compuestos iónicos forman <strong>redes de iones</strong>, sin moléculas sueltas: NaCl.</p>
                    <Note tone="blue">La fórmula NaCl solo dice la proporción: un Na⁺ por cada Cl⁻.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos sueltos, moléculas y red de iones">
                    {/* Tarjeta 1: Átomos sueltos */}
                    <g pointerEvents="none">
                      <rect x={16} y={18} width={140} height={282} rx={10} fill="#fffef7" stroke={C.point} strokeOpacity={0.4} strokeWidth={1.3} />
                      <text x={86} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.point}>
                        Átomos sueltos
                      </text>
                      {[
                        [56, 86],
                        [114, 110],
                        [68, 146],
                      ].map(([x, y], i) => (
                        <AtomBall key={i} x={x} y={y} el="He" r={14} />
                      ))}
                      <GloboHelio x={86} y={214} w={26} h={34} />
                      <text x={86} y={282} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        He · gases nobles
                      </text>
                    </g>

                    {/* Tarjeta 2: Moléculas */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={170} y={18} width={140} height={282} rx={10} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.4} strokeWidth={1.3} />
                        <text x={240} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                          Moléculas
                        </text>
                        {[
                          [220, 86],
                          [228, 138],
                        ].map(([x, y], i) => (
                          <g key={i}>
                            <line x1={x} y1={y - 2} x2={x + 28} y2={y - 2} stroke={C.ink} strokeWidth={1.8} />
                            <line x1={x} y1={y + 2} x2={x + 28} y2={y + 2} stroke={C.ink} strokeWidth={1.8} />
                            <AtomBall x={x} y={y} el="O" r={13} />
                            <AtomBall x={x + 28} y={y} el="O" r={13} />
                          </g>
                        ))}
                        <line x1={240} y1={196} x2={216} y2={220} stroke={C.ink} strokeWidth={2} />
                        <line x1={240} y1={196} x2={264} y2={220} stroke={C.ink} strokeWidth={2} />
                        <AtomBall x={240} y={196} el="O" r={14} />
                        <AtomBall x={216} y={220} el="H" r={10} />
                        <AtomBall x={264} y={220} el="H" r={10} />
                        <text x={240} y={282} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          {hsub("O₂, H₂O · grupos")}
                        </text>
                      </g>
                    )}

                    {/* Tarjeta 3: Red de iones */}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={324} y={18} width={140} height={282} rx={10} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.4} strokeWidth={1.3} />
                        <text x={394} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          Red de iones
                        </text>
                        {[0, 1, 2].map((r) => (
                          <line key={`h${r}`} x1={362} y1={82 + r * 30} x2={426} y2={82 + r * 30} stroke={C.muted} strokeOpacity={0.45} strokeWidth={1.3} />
                        ))}
                        {[0, 1, 2].map((c) => (
                          <line key={`v${c}`} x1={362 + c * 32} y1={82} x2={362 + c * 32} y2={142} stroke={C.muted} strokeOpacity={0.45} strokeWidth={1.3} />
                        ))}
                        {Array.from({ length: 9 }, (_, i) => {
                          const c = i % 3;
                          const r = Math.floor(i / 3);
                          const isCl = (c + r) % 2 === 1;
                          return <AtomBall key={i} x={362 + c * 32} y={82 + r * 30} el={isCl ? "Cl" : "Na"} r={11} label={isCl ? "Cl⁻" : "Na⁺"} />;
                        })}
                        <SalCristal x={394} y={214} w={34} />
                        <text x={394} y={282} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          NaCl · cristal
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reúne el ácido sulfúrico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reúne los átomos que forman una molécula de ácido sulfúrico, H₂SO₄.</p>
                <p className="nb-caption">Pulsa un elemento para añadir un átomo. Pulsa cualquier átomo de la bandeja para devolverlo. Al acertar verás cómo se unen.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: átomos de una molécula de ácido sulfúrico">
                  <rect x={14} y={14} width={269} height={201} rx={13} fill="#f3f8fc" stroke="#b6cfdf" />
                  {solved && (
                    <g stroke={C.ink} strokeWidth={2} fill="none">
                      <path d="M37 139 L81 114 H217 L261 139 M146 52 V176 M152 52 V176" />
                    </g>
                  )}
                  {ELS.map((el, row) => {
                    // En la molécula completa, los dos hidrógenos se unen a oxígenos distintos.
                    const positions = { H: [[37,139],[261,139]], S: [[149,114]], O: [[81,114],[217,114],[149,52],[149,176]] };
                    return (
                      <g key={el}>
                        {!solved && <text x={31} y={59+row*60} fill={C.muted} fontSize={14}>{el}</text>}
                        {Array.from({ length: state[el] }, (_, i) => {
                          const [x,y] = solved ? positions[el][i] : [67+i*36,54+row*60];
                          return (
                            <Piece key={i} label={`Devolver ${NAMES[el]} ${i+1}`} act={() => set(el)(state[el]-1)}>
                              <circle cx={x} cy={y} r={18} fill="transparent" />
                              <AtomBall x={x} y={y} el={el} r={solved && el === "S" ? 21 : 15} />
                            </Piece>
                          );
                        })}
                        <Piece label={`Añadir ${NAMES[el]}`} disabled={state[el] >= MAX[el]} act={() => set(el)(state[el]+1)}>
                          <g transform={`translate(${14+154*row} 234)`} opacity={state[el] >= MAX[el] ? 0.45 : 1}>
                            <rect width={144} height={68} rx={12} fill="white" stroke={ELEMENT_COLOR[el]} strokeWidth={1.5} />
                            <AtomBall x={29} y={34} el={el} r={19} />
                            <text x={92} y={31} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={14}>{NAMES[el]}</text>
                            <text x={92} y={49} textAnchor="middle" fill={C.muted} fontSize={12}>{state[el] >= MAX[el] ? "sin reserva" : "añadir"}</text>
                          </g>
                        </Piece>
                      </g>
                    );
                  })}
                  <rect x={298} y={14} width={168} height={201} rx={13} fill={solved ? "#e5f7ef" : "white"} stroke={solved ? C.tangent : "#b6cfdf"} />
                  <MatrazEtiqueta x={382} y={66} w={65} h={65} />
                  <text x={382} y={139} textAnchor="middle" fontSize={32} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(fText)}
                  </text>
                  <text x={382} y={181} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {totalAtoms} {totalAtoms === 1 ? "átomo" : "átomos"}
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
