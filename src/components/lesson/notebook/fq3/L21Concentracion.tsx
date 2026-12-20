"use client";

import { Pieza } from "./instrumentos";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Beaker } from "../fq2/energia";
import { Arrow } from "../fq2/fuerzas";
import { SalCristal } from "./materiales";

/** Física y Química 3.º ESO · 05 Disoluciones · 1. Concentración de una disolución. */

/** Reto: 11,7 g de NaCl (M = 58,5 g/mol) enrasados hasta que la disolución sea 1 mol/L. */
export const SALT_G = 11.7;
export const M_NACL = 58.5;

type State = { V: number; checked: boolean };
const INITIAL: State = { V: 500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.V === "number" && Number.isInteger(s.V / 50) && s.V >= 100 && s.V <= 500;
  return { V: ok ? (s.V as number) : 500, checked: s.checked === true };
};

/** Molaridad (mol/L) de m gramos de soluto de masa molar M en V mililitros de disolución. */
export const molarity = (m: number, M: number, VmL: number) => m / M / (VmL / 1000);

export function checkMolarity(V: number) {
  const c = molarity(SALT_G, M_NACL, V);
  if (Math.abs(c - 1) < 1e-9) return { ok: true, message: "Conseguido: n = 11,7 / 58,5 = 0,2 mol, y 0,2 mol / 0,2 L = 1 mol/L." };
  return { ok: false, message: `Con ${V} mL la molaridad es 0,2 mol / ${num(V / 1000, 3)} L ${plainRelation(c, 3)} mol/L; tiene que ser 1 mol/L. ${c < 1 ? "Hay demasiada agua." : "Falta agua."}` };
}

export default function L21Concentracion() {
  const [state, setState] = useNotebookState("fq3-21", INITIAL, validate);
  const result = state.checked ? checkMolarity(state.V) : null;
  const solved = result?.ok === true;
  const c = molarity(SALT_G, M_NACL, state.V);

  const pages: NotebookPage[] = [
    {
      title: "Soluto, disolvente y disolución",
      beats: 2,
      tutor: {
        say: ["Una disolución es una mezcla homogénea: el soluto se disuelve en el disolvente, casi siempre agua."],
        doubts: [{ id: "concentrada", label: "¿Concentrada o diluida?", message: "Son palabras útiles, pero para trabajar hace falta un número: la concentración." }],
      },
    },
    {
      title: "Formas de expresar la concentración",
      beats: 3,
      tutor: {
        say: ["La concentración relaciona el soluto con la disolución entera, no solo con el disolvente."],
        doubts: [{ id: "grado", label: "¿Qué es el grado alcohólico?", message: "El % en volumen de alcohol: 12 % vol son 12 mL de alcohol por cada 100 mL de bebida." }],
      },
    },
    {
      title: "Enrasa hasta 1 mol/L",
      done: solved,
      tutor: {
        say: ["En el matraz hay 11,7 g de sal. Añade agua hasta que la disolución sea 1 mol/L."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero pasa los gramos a moles con M = 58,5 g/mol. Luego, ¿en cuántos litros hay que repartirlos para tener 1 mol por litro?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-21" title="Concentración de una disolución" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; las partes de una disolución">Soluto, disolvente y disolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>soluto</strong> es lo que se disuelve y está en menor cantidad; el <strong>disolvente</strong>, donde se disuelve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma sal y más agua, la disolución es más diluida: la concentración baja.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma sal en poca y en mucha agua">
                    {/* Leyenda superior */}
                    <rect x={36} y={16} width={408} height={32} rx={10} fill="#fffef7" stroke={"#d9d0be"} strokeWidth={1.2} />
                    <circle cx={68} cy={32} r={4.5} fill={C.secant} />
                    <text x={80} y={36} fontSize={12.5} fill={C.ink}>
                      soluto (20 g de sal)
                    </text>
                    <path d="M250,37 C250,31 255,26 255,24 C255,26 260,31 260,37 A5,5 0 0 1 250,37 Z" fill={`${C.curve}66`} stroke={C.curve} strokeWidth={1.2} />
                    <text x={268} y={36} fontSize={12.5} fill={C.ink}>
                      disolvente (agua)
                    </text>

                    {/* Cristal de sal entrando en el primer vaso */}
                    <g pointerEvents="none">
                      <SalCristal x={48} y={136} w={46} h={46} />
                    </g>
                    <path d="M68,120 Q92,98 118,136" fill="none" stroke={C.secant} strokeWidth={1.5} strokeDasharray="4 3" />
                    <polygon points="121,140 113,136 119,131" fill={C.secant} />

                    {/* Vaso 1: concentrada */}
                    <rect x={82} y={76} width={116} height={24} rx={12} fill={`${C.secant}1c`} stroke={C.secant} strokeWidth={1.2} />
                    <text x={140} y={92} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                      más concentrada
                    </text>
                    <text x={140} y={134} textAnchor="middle" fontSize={12} fill={C.muted}>
                      200 g/L
                    </text>
                    <Beaker x={140} y={248} fill={0.35} color={C.curve} label="20 g de sal; 100 mL" />
                    {Array.from({ length: 10 }, (_, i) => (
                      <circle key={i} cx={112 + (i % 5) * 14} cy={226 + Math.floor(i / 5) * 12} r={3.1} fill={C.secant} />
                    ))}

                    {/* Vaso 2: diluida */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Arrow x1={194} y1={196} x2={296} y2={196} color={C.curve} label="+ 200 mL agua" labelSide="above" />
                      <rect x={297} y={76} width={116} height={24} rx={12} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.2} />
                      <text x={355} y={92} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        más diluida
                      </text>
                      <text x={355} y={134} textAnchor="middle" fontSize={12} fill={C.muted}>
                        ≈ 66,7 g/L
                      </text>
                      <Beaker x={355} y={248} fill={0.88} color={C.curve} label="20 g de sal; 300 mL" />
                      {Array.from({ length: 10 }, (_, i) => (
                        <circle key={i} cx={327 + (i % 5) * 14} cy={182 + Math.floor(i / 5) * 34 + (i % 2) * 12} r={3.1} fill={C.secant} />
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; soluto / disolución">Formas de expresar la concentración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\%\ \text{masa} = \dfrac{\text{g de soluto}}{\text{g de disolución}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{g/L} = \dfrac{\text{g de soluto}}{\text{L de disolución}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="M = \dfrac{\text{moles de soluto}}{\text{L de disolución}}" />
                    <Note tone="blue">15 g de azúcar en 250 mL: 15 / 0,25 = 60 g/L.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres maneras de medir la concentración">
                    {[
                      { title: "% en masa", num: "g soluto", den: "g disolución", factor: "· 100", hint: "mezclas en masa", color: C.secant },
                      { title: "g/L", num: "g soluto", den: "L disolución", factor: "", hint: "etiquetas y lab", color: C.curve },
                      { title: "M (mol/L)", num: "mol soluto", den: "L disolución", factor: "", hint: "moles por litro", color: C.tangent },
                    ].map((card, i) => {
                      const x = 22 + i * 150;
                      const cx = x + 68;
                      return (
                        <g key={card.title} opacity={beat >= i ? 1 : 0.15}>
                          <rect x={x} y={48} width={136} height={180} rx={12} fill="#fffef7" stroke={card.color} strokeWidth={1.8} />
                          <rect x={x} y={48} width={136} height={36} rx={12} fill={`${card.color}20`} />
                          <line x1={x} y1={84} x2={x + 136} y2={84} stroke={card.color} strokeWidth={1.2} />
                          <text x={cx} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={card.color}>
                            {card.title}
                          </text>
                          <rect x={x + 16} y={98} width={card.factor ? 74 : 104} height={28} rx={6} fill={`${C.secant}14`} stroke={C.secant} strokeWidth={1.1} />
                          <text x={x + 16 + (card.factor ? 37 : 52)} y={116} textAnchor="middle" fontSize={12.5} fill={C.ink}>
                            {card.num}
                          </text>
                          <line x1={x + 14} y1={136} x2={card.factor ? x + 92 : x + 122} y2={136} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
                          {card.factor && (
                            <text x={x + 112} y={140} textAnchor="middle" fontSize={14} fontWeight={600} fill={card.color}>
                              {card.factor}
                            </text>
                          )}
                          <rect x={x + 16} y={146} width={card.factor ? 74 : 104} height={28} rx={6} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.1} />
                          <text x={x + 16 + (card.factor ? 37 : 52)} y={164} textAnchor="middle" fontSize={12.5} fill={C.ink}>
                            {card.den}
                          </text>
                          <text x={cx} y={206} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                            {card.hint}
                          </text>
                        </g>
                      );
                    })}

                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <rect x={38} y={248} width={404} height={46} rx={10} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.4} />
                      <path d="M62,262 v18 q0,3 3,3 h12 q3,0 3,-3 v-18" fill="#fffef7" stroke={C.ink} strokeWidth={1.3} />
                      <rect x={63.5} y={270} width={15} height={11} fill={`${C.curve}44`} />
                      <text x={252} y={276} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        Ejemplo: 15 g de azúcar / 0,25 L = 60 g/L
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const tint = solved ? C.tangent : C.curve;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enrasa hasta 1 mol/L</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un matraz hay 11,7 g de cloruro de sodio (M = 58,5 g/mol). ¿Hasta qué volumen hay que añadir agua para que la disolución sea 1 mol/L?</p>
                <p className="nb-caption">Elige un matraz. En cada ensayo se disuelve la misma cantidad de sal y se añade agua hasta la marca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: volumen de disolución para 1 mol por litro">
                  {Array.from({ length: 9 }, (_, i) => {
                    const V = 100 + i * 50;
                    const active = state.V === V;
                    const scale = Math.cbrt(V / 500);
                    return (
                      <Pieza key={V} label={`Matraz de ${V} mL`} pressed={active}
                        onPress={() => setState({ V, checked:false })}>
                        <g transform={`translate(${49 + i%3*89} ${12+Math.floor(i/3)*101})`}>
                          <rect x={-40} width={80} height={94} rx={10} stroke={active ? tint : "#c0d0dc"}
                            strokeWidth={active ? 2.5 : 1} fill={active ? "#e4f4ff" : "#fffef9"} />
                          <g transform={`translate(0 65) scale(${scale})`} strokeLinejoin="round">
                            <path d="M-6 -57V-32C-30 -15 -19 0 -12 0H12C19 0 30 -15 6 -32V-57Z" stroke={C.ink} fill="white" strokeWidth={2} />
                            <path d="M-5 -43V-31C-26 -16 -18 -2 -11 -2H11C18 -2 26 -16 5 -31V-43Z" fill="#67bfeb" opacity={active ? 1 : 0.35} />
                            <path d="M-9 -43H9" stroke={C.derivative} strokeWidth={2} />
                          </g>
                          <text y={84} textAnchor="middle" fill={active ? tint : C.ink} fontSize={15} fontWeight={700}>{V} mL</text>
                        </g>
                      </Pieza>
                    );
                  })}
                  <rect x={282} y={12} width={188} height={296} rx={14} fill="#f3f8fa" stroke="#bfd3df" />
                  <SalCristal x={376} y={53} w={65} />
                  <text x={376} y={103} textAnchor="middle" fill={C.ink} fontSize={16}>11,7 g de NaCl</text>
                  <text x={376} y={143} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={18}>0,2 mol</text>
                  <path d="M326 154H426" stroke={C.ink} strokeWidth={1.6} />
                  <text x={376} y={178} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={18}>{num(state.V/1000, 3)} L</text>
                  <rect x={292} y={204} width={168} height={45} rx={10} fill={tint} />
                  <text x={376} y={232} textAnchor="middle" fill="white" fontWeight={700} fontSize={18}>{`M ${plainRelation(c, 3)} mol/L`}</text>
                  <text x={376} y={281} textAnchor="middle" fill={C.ink} fontSize={15}>Objetivo · 1 mol/L</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
