"use client";

import { Piece } from "../fq2/atomo";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { BalanzaPesas, SalCristal } from "./materiales";

/** Física y Química 3.º ESO · 05 Disoluciones · 3. Preparación y dilución de disoluciones. */

/** Reto: preparar 500 mL a 10 g/L tomando con la pipeta parte de una disolución de 100 g/L. */
export const STOCK = 100;
export const FINAL_V = 500;
export const TARGET_C = 10;

type State = { v1: number; checked: boolean };
const INITIAL: State = { v1: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v1 === "number" && Number.isInteger(s.v1 / 10) && s.v1 >= 0 && s.v1 <= 100;
  return { v1: ok ? (s.v1 as number) : 0, checked: s.checked === true };
};

/** C₂ = C₁ · V₁ / V₂: el soluto no cambia al añadir agua. */
export const diluted = (c1: number, v1: number, v2: number) => (c1 * v1) / v2;

export function checkDilution(v1: number) {
  const c = diluted(STOCK, v1, FINAL_V);
  if (c === TARGET_C) return { ok: true, message: "Conseguido: 100 · 50 = 10 · 500. Se toman 50 mL de la concentrada y se enrasa con 450 mL de agua." };
  return { ok: false, message: `Con ${v1} mL de la concentrada queda 100 · ${v1} / 500 = ${num(c)} g/L; tiene que quedar a 10 g/L.` };
}

const FLASK_DOT_POSITIONS: [number, number][] = [
  [-18, -22],
  [0, -16],
  [18, -24],
  [-24, -38],
  [-8, -32],
  [10, -36],
  [24, -40],
  [-16, -52],
  [2, -50],
  [17, -54],
];

/** Matraz aforado con el fondo en (x, y); el color se intensifica con la concentración. */
function Flask({
  x,
  y,
  conc,
  max = 100,
  label,
  full = true,
  dots = 0,
  solved = false,
}: {
  x: number;
  y: number;
  conc: number;
  max?: number;
  label: string;
  full?: boolean;
  dots?: number;
  solved?: boolean;
}) {
  const alpha = Math.round(28 + (Math.min(conc, max) / max) * 188)
    .toString(16)
    .padStart(2, "0");
  const liquidColor = !conc ? C.curve : solved ? C.tangent : C.point;
  return (
    <g>
      {full && (
        <>
          <path d={`M${x - 8},${y - 110} V${y - 80} C${x - 50},${y - 70} ${x - 50},${y} ${x},${y} C${x + 50},${y} ${x + 50},${y - 70} ${x + 8},${y - 80} V${y - 110} z`} fill={`${liquidColor}${alpha}`} />
          {/* Menisco cóncavo en la línea de aforo */}
          <path d={`M${x - 8},${y - 110} q8,4 16,0`} fill="none" stroke={liquidColor} strokeWidth={1.6} />
        </>
      )}
      {dots > 0 &&
        FLASK_DOT_POSITIONS.slice(0, dots).map(([dx, dy], i) => (
          <circle key={i} cx={x + dx} cy={y + dy} r={2.8} fill={C.secant} stroke="#fffef7" strokeWidth={0.8} pointerEvents="none" />
        ))}
      {/* Brillo especular sobre el vidrio */}
      <path d={`M${x - 24},${y - 52} C${x - 32},${y - 40} ${x - 30},${y - 20} ${x - 18},${y - 12}`} fill="none" stroke="#fffef7" strokeWidth={2.4} strokeLinecap="round" opacity={0.65} pointerEvents="none" />
      <line x1={x - 4} y1={y - 144} x2={x - 4} y2={y - 90} stroke="#fffef7" strokeWidth={1.6} strokeLinecap="round" opacity={0.6} pointerEvents="none" />
      {/* Contorno del matraz y boca */}
      <path d={`M${x - 8},${y - 150} V${y - 80} C${x - 50},${y - 70} ${x - 50},${y} ${x},${y} C${x + 50},${y} ${x + 50},${y - 70} ${x + 8},${y - 80} V${y - 150}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <ellipse cx={x} cy={y - 150} rx={9} ry={2.8} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      {/* Marca de aforo */}
      <line x1={x - 13} x2={x + 13} y1={y - 110} y2={y - 110} stroke={C.derivative} strokeWidth={1.6} />
      <text x={x} y={y + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

export default function L23Dilucion() {
  const [state, setState] = useNotebookState("fq3-23", INITIAL, validate);
  const result = state.checked ? checkDilution(state.v1) : null;
  const solved = result?.ok === true;
  const c = diluted(STOCK, state.v1, FINAL_V);

  const pages: NotebookPage[] = [
    {
      title: "Preparar una disolución",
      beats: 2,
      tutor: {
        say: ["Para preparar una disolución se calcula, se pesa, se disuelve y se enrasa."],
        doubts: [{ id: "menisco", label: "¿Cómo se enrasa bien?", message: "Con la vista a la altura de la marca: la parte baja del menisco tiene que quedar justo sobre ella." }],
      },
    },
    {
      title: "Diluir",
      beats: 2,
      tutor: {
        say: ["Al diluir se añade disolvente: el soluto es el mismo, el volumen crece y la concentración baja."],
        doubts: [{ id: "acido", label: "¿Y con un ácido concentrado?", message: "Siempre el ácido sobre el agua, despacio. Nunca el agua sobre el ácido: puede salpicar con violencia." }],
      },
    },
    {
      title: "Prepara la dilución",
      done: solved,
      tutor: {
        say: ["Prepara 500 mL de disolución de 10 g/L a partir de otra de 100 g/L."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "C₁ · V₁ = C₂ · V₂: 100 · V₁ = 10 · 500. Despeja V₁." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-23" title="Preparación y dilución de disoluciones" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro pasos">Preparar una disolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para 500 mL de sal a 20 g/L, la masa es m = 20 · 0,5 = 10 g. Se pesa en la balanza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se disuelve en un vaso con algo de agua, se pasa al <strong>matraz aforado</strong> y se añade agua hasta la marca: se <strong>enrasa</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pesar el soluto y enrasar en el matraz aforado">
                    {/* Paso 1: pesar */}
                    <rect x={60} y={30} width={108} height={24} rx={12} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.2} />
                    <text x={114} y={46} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                      1. Pesar sal
                    </text>
                    <g pointerEvents="none">
                      <BalanzaPesas x={56} y={96} w={42} h={42} opacity={0.85} />
                      <SalCristal x={114} y={168} w={46} h={46} />
                    </g>
                    {/* Platillo y báscula digital */}
                    <rect x={68} y={186} width={92} height={6} rx={3} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={114} y1={192} x2={114} y2={198} stroke={C.ink} strokeWidth={2} />
                    <rect x={54} y={198} width={120} height={46} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={72} y={208} width={84} height={26} rx={5} fill={`${C.curve}12`} stroke={"#d9d0be"} strokeWidth={1.1} />
                    <text x={114} y={226} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      10,0 g
                    </text>
                    <text x={114} y={270} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      masa exacta de soluto
                    </text>

                    {/* Paso 2 y 3: disolver y enrasar */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={268} y={30} width={144} height={24} rx={12} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.2} />
                      <text x={340} y={46} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        2. Disolver y enrasar
                      </text>
                      <Arrow x1={188} y1={188} x2={264} y2={188} color={C.muted} label="al matraz" labelSide="above" />
                      <Flask x={334} y={248} conc={20} dots={8} label="500 mL · 20 g/L" />
                      {/* Llamada a la marca de enrase */}
                      <line x1={349} y1={138} x2={376} y2={138} stroke={C.derivative} strokeWidth={1.2} strokeDasharray="3 2" />
                      <rect x={378} y={120} width={84} height={36} rx={8} fill="#fffef7" stroke={C.derivative} strokeWidth={1.1} />
                      <text x={420} y={135} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        marca de
                      </text>
                      <text x={420} y={149} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        enrase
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
              <PageHeading eyebrow="Explicar; el soluto no cambia">Diluir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="C_1 \cdot V_1 = C_2 \cdot V_2" />
                    <p>Soluto antes = soluto después.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>100 mL de 50 g/L diluidos hasta 250 mL:</p>
                    <Formula tex="C_2 = \dfrac{50 \cdot 100}{250} = 20\ \text{g/L}" />
                    <Note tone="blue">Se toma la concentrada con una pipeta y se enrasa en el matraz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una disolución concentrada y la misma diluida">
                    {/* Banner superior de conservación del soluto */}
                    <rect x={60} y={16} width={360} height={32} rx={10} fill="#fffef7" stroke={"#d9d0be"} strokeWidth={1.2} />
                    <text x={240} y={36} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      {hsub("soluto antes = soluto después (5 g) · C₁ · V₁ = C₂ · V₂")}
                    </text>

                    <rect x={76} y={66} width={98} height={22} rx={11} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.1} />
                    <text x={125} y={81} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      concentrada
                    </text>
                    <Flask x={125} y={252} conc={50} dots={10} label="50 g/L; 100 mL" />

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Arrow x1={186} y1={178} x2={290} y2={178} color={C.curve} label="+ 150 mL agua" labelSide="above" />
                      <rect x={312} y={66} width={86} height={22} rx={11} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.1} />
                      <text x={355} y={81} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        diluida
                      </text>
                      <Flask x={355} y={252} conc={20} dots={10} label="20 g/L; 250 mL" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const pipFillH = state.v1 * 1.35;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara la dilución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una disolución de 100 g/L. ¿Cuántos mililitros tienes que tomar con la pipeta para preparar 500 mL de una disolución de 10 g/L?</p>
                <p className="nb-caption">Carga la pipeta con una o varias tomas. El matraz muestra cómo quedará la mezcla al completar con agua hasta 500 mL. Pulsa la pipeta para vaciarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: volumen de disolución concentrada para preparar 10 gramos por litro">
                  {/* Frasco madre 100 g/L */}
                  <rect x={70} y={76} width={22} height={10} rx={3} fill={`${C.muted}55`} stroke={C.ink} strokeWidth={1.4} />
                  <path d="M72,86 V96 L48,112 V222 q0,6 6,6 H108 q6,0 6,-6 V112 L90,96 V86" fill="#fffef7" stroke={C.ink} strokeWidth={1.7} strokeLinejoin="round" />
                  <path d="M49,124 H113 V221 q0,5 -5,5 H54 q-5,0 -5,-5 Z" fill={`${C.point}d4`} />
                  <rect x={54} y={146} width={54} height={34} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.1} />
                  <text x={81} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                    100 g/L
                  </text>
                  <text x={81} y={248} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                    madre
                  </text>

                  <Piece label="Vaciar pipeta" act={() => setState(INITIAL)}>
                  <rect x={155} y={14} width={44} height={201} rx={14} fill="#f3f8fa" stroke="#bfd3df" />
                  <ellipse cx={182} cy={32} rx={9} ry={11} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.5} />
                  <rect x={176} y={42} width={12} height={144} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                  <rect x={177} y={185 - pipFillH} width={10} height={pipFillH} fill={`${C.point}dc`} />
                  <polygon points="176,186 188,186 183,208 181,208" fill="#fffef7" stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => (
                    <line key={t} x1={176} x2={t % 2 === 0 ? 182 : 180} y1={185 - (t + 1) * 13.5} y2={185 - (t + 1) * 13.5} stroke={C.ink} strokeWidth={1} />
                  ))}
                  <text x={180} y={237} textAnchor="middle" fill={C.curve} fontSize={14}>Vaciar</text>
                  </Piece>
                  <rect x={198} y={46} width={92} height={26} rx={8} fill="#fffef7" stroke={C.point} strokeWidth={1.2} />
                  <text x={244} y={63} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                    {`pipeta: ${state.v1} mL`}
                  </text>

                  <Arrow x1={206} y1={174} x2={292} y2={174} color={C.curve} label="+ agua" labelSide="above" />

                  {/* Badge superior de meta o confirmación */}
                  <rect x={298} y={24} width={152} height={26} rx={12} fill={solved ? `${C.tangent}20` : "#fffef7"} stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                  <text x={374} y={41} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                    {solved ? "+ 450 mL de agua · ¡10 g/L!" : "meta: 10 g/L en 500 mL"}
                  </text>

                  <Flask x={374} y={236} conc={c} dots={state.v1 / 10} solved={solved} label={`500 mL · ${num(c)} g/L`} />

                  {[10,20,30].map((dose,i) => {
                    const full = state.v1 + dose > 100;
                    return (
                      <Piece key={dose} label={`Aspirar ${dose} mL`} disabled={full} act={() => {
                        setState({v1:state.v1+dose,checked:false});
                      }}>
                        <g transform={`translate(${14+i*151} 268)`} opacity={full ? 0.4 : 1}>
                          <rect width={140} height={44} rx={10} fill="#f9f4ff" stroke={C.point} />
                          {Array.from({length:i+1},(_,j) => <path key={j} transform={`translate(${28+(j-i/2)*12} 12)`}
                            d="M0 0Q-10 15 0 16Q10 15 0 0" fill={C.point} />)}
                          <text x={90} y={28} textAnchor="middle" fontWeight={700} fontSize={16} fill={C.ink}>{dose} mL</text>
                        </g>
                      </Piece>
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
