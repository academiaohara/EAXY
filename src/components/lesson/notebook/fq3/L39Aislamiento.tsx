"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Piece } from "../fq2/atomo";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Casa } from "./termica";

/** Física y Química 3.º ESO · 08 Energía y calor · 5. Transferencia de calor, aislamiento y rendimiento. */

/** Pared de 20 m² aislada con lana de roca (k = 0,04 W/m·°C) y 20 °C de diferencia. Reto: perder 100 W. */
export const K_WOOL = 0.04;
export const AREA = 20;
export const DT = 20;
export const TARGET_P = 100;

type State = { layers: number[]; checked: boolean };
const INITIAL: State = { layers:[4], checked:false };
const thickness = (layers:number[]) => layers.reduce((sum,n)=>sum+n,0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & {cm?:number};
  if (Array.isArray(s.layers) && s.layers.length && s.layers.every(cm=>[2,4,6,8].includes(cm))
    && thickness(s.layers)<=20) return {layers:s.layers,checked:s.checked===true};
  if (s.cm && Number.isInteger(s.cm/2) && s.cm>=2 && s.cm<=20)
    return {layers:Array(s.cm/2).fill(2),checked:s.checked===true};
  return INITIAL;
};

/** Calor que atraviesa la pared (W) con un espesor de `cm` centímetros: P = k · A · ΔT / e. */
export const heatLoss = (cm: number, k = K_WOOL) => (k * AREA * DT) / (cm / 100);

export function checkInsulation(cm: number) {
  const p = heatLoss(cm);
  if (Math.abs(p - TARGET_P) < 1e-9) return { ok: true, message: "Conseguido: P = 0,04 · 20 · 20 / 0,16 = 16 / 0,16 = 100 W." };
  return {
    ok: false,
    message: `Con ${cm} cm de lana de roca se pierden 16 / ${num(cm / 100)} ${plainRelation(p, 1)} W; tienen que ser 100 W. ${p > TARGET_P ? "Hace falta más espesor." : "Sobra espesor."}`,
  };
}

export default function L39Aislamiento() {
  const [state, setState] = useNotebookState("fq3-39", INITIAL, validate);
  const cm = thickness(state.layers);
  const result = state.checked ? checkInsulation(cm) : null;
  const solved = result?.ok === true;
  const p = heatLoss(cm);
  const wall = cm * 8;

  const pages: NotebookPage[] = [
    {
      title: "Cómo viaja el calor",
      beats: 3,
      tutor: {
        say: ["El calor se transmite por conducción, por convección y por radiación."],
        doubts: [{ id: "plumas", label: "¿Por qué abrigan las plumas?", message: "Atrapan aire, que conduce muy mal el calor: es un buen aislante." }],
      },
    },
    {
      title: "Aislar y aprovechar",
      beats: 2,
      tutor: {
        say: ["Un buen aislante deja pasar poco calor: tiene una conductividad térmica baja."],
        doubts: [{ id: "rendimiento", label: "¿Qué es el rendimiento?", message: "La energía útil dividida entre la consumida, por 100. Una bombilla incandescente apenas aprovecha un 5 % en luz." }],
      },
    },
    {
      title: "Elige el espesor del aislante",
      done: solved,
      tutor: {
        say: ["Una pared de 20 m² separa 20 °C de diferencia. Elige el espesor de lana de roca para que solo se pierdan 100 W."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "P = k · A · ΔT / e = 0,04 · 20 · 20 / e = 16 / e. ¿Para qué espesor, en metros, sale 100?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-39" title="Transferencia de calor, aislamiento y rendimiento" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres caminos">Cómo viaja el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Conducción</strong>: de partícula a partícula en un sólido. Los metales conducen bien; la madera o el aire, mal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Convección</strong>: un fluido caliente sube y se lleva el calor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Radiación</strong>: ondas electromagnéticas, incluso en el vacío.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conducción, convección y radiación">
                    {/* Tarjeta 1: Conducción */}
                    <rect x={22} y={32} width={136} height={248} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.5} />
                    <rect x={22} y={32} width={136} height={34} rx={12} fill={`${C.derivative}1e`} />
                    <text x={90} y={54} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                      conducción
                    </text>
                    <rect x={44} y={128} width={96} height={20} rx={4} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.3} />
                    {[C.derivative, C.derivative, C.secant, C.curve, C.curve].map((col, idx) => (
                      <circle key={idx} cx={54 + idx * 19} cy={138} r={4.5} fill={col} />
                    ))}
                    <circle cx={42} cy={138} r={10} fill={`${C.derivative}88`} />
                    <Arrow x1={48} y1={178} x2={132} y2={178} color={C.derivative} width={2.4} />
                    <text x={90} y={244} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      sólidos · contacto
                    </text>

                    {/* Tarjeta 2: Convección */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={172} y={32} width={136} height={248} rx={12} fill="#fffef7" stroke={C.curve} strokeWidth={1.5} />
                      <rect x={172} y={32} width={136} height={34} rx={12} fill={`${C.curve}1e`} />
                      <text x={240} y={54} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        convección
                      </text>
                      <rect x={196} y={96} width={88} height={116} rx={8} fill={`${C.curve}0e`} stroke="#d9d0be" strokeWidth={1.2} />
                      <path d="M214,196 C214,116 266,116 266,196" fill="none" stroke={C.secant} strokeWidth={1.8} strokeDasharray="4 3" />
                      <Arrow x1={214} y1={186} x2={214} y2={132} color={C.derivative} width={2.6} />
                      <Arrow x1={266} y1={132} x2={266} y2={186} color={C.curve} width={2.6} />
                      <text x={240} y={244} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        fluidos · corrientes
                      </text>
                    </g>

                    {/* Tarjeta 3: Radiación */}
                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <rect x={322} y={32} width={136} height={248} rx={12} fill="#fffef7" stroke={C.secant} strokeWidth={1.5} />
                      <rect x={322} y={32} width={136} height={34} rx={12} fill={`${C.secant}1e`} />
                      <text x={390} y={54} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                        radiación
                      </text>
                      <circle cx={390} cy={104} r={20} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={1.6} />
                      {[0, 1, 2].map((i) => (
                        <path key={i} d={`M${368 + i * 22},138 q5,12 0,24 q-5,12 0,24`} fill="none" stroke={C.secant} strokeWidth={2} strokeLinecap="round" />
                      ))}
                      <text x={390} y={244} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        ondas · en el vacío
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
              <PageHeading eyebrow="Explicar; menos pérdidas">Aislar y aprovechar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor que atraviesa una pared crece con su área y la diferencia de temperatura, y baja con el espesor:</p>
                    <Formula tex="P = \dfrac{k \cdot A \cdot \Delta T}{e}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Doble espesor, la mitad de pérdidas. Aislar ahorra calefacción y emisiones de CO₂.</p>
                    <Note tone="green">Lana de roca, corcho, poliestireno o el aire de una doble ventana: conductividad baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pared fina y pared gruesa con el calor que pasa">
                    {/* Pared fina */}
                    <rect x={24} y={30} width={204} height={220} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={126} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      Pared fina · espesor e
                    </text>
                    <rect x={42} y={70} width={74} height={160} fill={`${C.derivative}10`} />
                    <rect x={136} y={70} width={74} height={160} fill={`${C.curve}10`} />
                    <rect x={116} y={70} width={20} height={160} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.4} />
                    <path d="M126,78 q5,12 0,24 t0,24 t0,24 t0,24 t0,24 t0,24" fill="none" stroke={C.secant} strokeWidth={1.1} />
                    <Arrow x1={50} y1={154} x2={202} y2={154} color={C.derivative} width={10} label="2 P" labelSide="above" />

                    {/* Pared doble */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={252} y={30} width={204} height={220} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={354} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                        Pared doble · espesor 2 e
                      </text>
                      <rect x={270} y={70} width={64} height={160} fill={`${C.derivative}10`} />
                      <rect x={374} y={70} width={64} height={160} fill={`${C.curve}10`} />
                      <rect x={334} y={70} width={40} height={160} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.4} />
                      <path d="M346,78 q5,12 0,24 t0,24 t0,24 t0,24 t0,24 t0,24" fill="none" stroke={C.secant} strokeWidth={1.1} />
                      <path d="M362,78 q5,12 0,24 t0,24 t0,24 t0,24 t0,24 t0,24" fill="none" stroke={C.secant} strokeWidth={1.1} />
                      <Arrow x1={278} y1={154} x2={430} y2={154} color={C.tangent} width={5} label="P (mitad)" labelSide="above" />
                    </g>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={68} y={266} width={344} height={30} rx={9} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.1} />
                      <text x={240} y={285} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                        Doble espesor de aislante → mitad de calor perdido
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const wallX = 240 - wall / 2;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el espesor del aislante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una pared de 20 m² separa una casa a 20 °C del exterior a 0 °C. Se aísla con lana de roca (k = 0,04 W/m·°C). ¿Qué espesor hace que solo se pierdan 100 W?</p>
                <p className="nb-caption">Pulsa un panel para instalarlo. Para retirarlo, pulsa su capa en la pared. Observa cómo cambia la pérdida de calor.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: espesor de aislante para perder 100 vatios">
                  {/* Zona interior cálida y exterior fría */}
                  <rect x={28} y={46} width={wallX - 28} height={164} rx={6} fill={`${C.derivative}14`} />
                  <text x={44} y={68} fontSize={13} fontWeight={700} fill={C.derivative}>
                    Casa · 20 °C
                  </text>
                  <g pointerEvents="none">
                    <Casa x={64} y={178} w={42} h={38} />
                  </g>

                  <rect x={wallX + wall} y={46} width={452 - (wallX + wall)} height={164} rx={6} fill={`${C.curve}12`} />
                  <text x={436} y={68} textAnchor="end" fontSize={13} fontWeight={700} fill={C.curve}>
                    Exterior · 0 °C
                  </text>

                  {/* Muro aislante de grosor variable */}
                  {state.layers.map((size,i)=>{
                    const x = wallX+thickness(state.layers.slice(0,i))*8;
                    return (
                      <Piece key={i} label={`Retirar capa ${i+1} de ${size} cm`} disabled={state.layers.length===1}
                        act={()=>setState({layers:state.layers.filter((_,idx)=>idx!==i),checked:false})}>
                        <g transform={`translate(${x} 46)`}>
                          <rect width={size*8} height={164} fill={i%2 ? "#ffd889":"#ffeba9"} stroke="#986533" />
                          {Array.from({length:size/2},(_,j)=><path key={j} d={`M${8+j*16} 3q8 8 0 16t0 16t0 16t0 16t0 16t0 16t0 16t0 16t0 16t0 16`} stroke="#c99349" fill="none" />)}
                          <text x={size*4} y={150} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={14}>{size}</text>
                        </g>
                      </Piece>
                    );
                  })}
                  <line x1={wallX} x2={wallX + wall} y1={34} y2={34} stroke={C.secant} strokeWidth={1.4} />
                  <text x={240} y={26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.secant}>
                    {`${cm} cm`}
                  </text>

                  <Arrow x1={86} y1={126} x2={416} y2={126} color={solved ? C.tangent : C.derivative} width={Math.max(2, Math.min(26, p / 22))} />

                  <rect x={68} y={224} width={344} height={34} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={240} y={246} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`se pierden P ${plainRelation(p, 1)} W · meta: 100 W`}
                  </text>

                  {[2,4,6,8].map((size,i)=>(
                    <Piece key={size} label={`Instalar panel de ${size} cm`} disabled={cm+size>20}
                      act={()=>setState({layers:[...state.layers,size],checked:false})}>
                      <g transform={`translate(${17+113*i} 267)`} opacity={cm+size>20 ? 0.4:1}>
                        <rect width={104} height={46} rx={10} stroke="#b7975a" fill="#fffdf3" />
                        <rect x={27-size*2} y={9} width={size*4} height={28} fill="#ffdb8d" stroke="#99622f" />
                        <text x={72} y={29} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>{size} cm</text>
                      </g>
                    </Piece>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
