"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Ejes } from "../ejercicios/ejes";
import { Piece } from "../fq2/atomo";
import { num } from "../fq2/movimiento";
import { CubitoHielo } from "./termica";

/** Física y Química 3.º ESO · 08 Energía y calor · 4. Cambios de estado y calor latente. */

/** Calores latentes del agua (kJ/kg) y reto: 167 kJ deben fundir justo todo el hielo a 0 °C. */
export const L_FUSION = 334;
export const L_VAPOR = 2260;
export const Q_GIVEN = 167;

/** La masa se guarda en décimas de kg (1 a 10) para no arrastrar decimales. */
type State = { cubes: number[]; checked: boolean };
const INITIAL: State = { cubes: [0,1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & {m10?:number};
  if (Array.isArray(s.cubes) && s.cubes.length > 0 && s.cubes.every(i=>Number.isInteger(i) && i>=0 && i<10)
    && new Set(s.cubes).size===s.cubes.length) return {cubes:s.cubes,checked:s.checked===true};
  if (s.m10 && Number.isInteger(s.m10) && s.m10>=1 && s.m10<=10)
    return {cubes:Array.from({length:s.m10},(_,i)=>i),checked:s.checked===true};
  return INITIAL;
};

/** Calor (kJ) para fundir m10 décimas de kg de hielo a 0 °C. */
export const meltHeat = (m10: number) => (m10 * L_FUSION) / 10;

export function checkMelt(m10: number) {
  const need = meltHeat(m10);
  if (need === Q_GIVEN) return { ok: true, message: "Conseguido: Q = m · L = 0,5 · 334 = 167 kJ. Todo el hielo se funde y el agua queda a 0 °C." };
  if (need > Q_GIVEN) return { ok: false, message: `Para fundir ${num(m10 / 10)} kg hacen falta ${num(need)} kJ: con 167 kJ queda hielo sin fundir.` };
  return { ok: false, message: `Fundir ${num(m10 / 10)} kg cuesta ${num(need)} kJ: se funde todo y sobran ${num(Q_GIVEN - need)} kJ que calientan el agua por encima de 0 °C.` };
}

/** Curva de calentamiento de 1 kg de agua desde −20 °C: temperatura (°C) tras recibir Q kJ. */
export function heatingCurve(Q: number) {
  const iceC = 2.1;
  const waterC = 4.18;
  const q1 = 20 * iceC;
  const q2 = q1 + L_FUSION;
  const q3 = q2 + 100 * waterC;
  if (Q <= q1) return -20 + Q / iceC;
  if (Q <= q2) return 0;
  if (Q <= q3) return (Q - q2) / waterC;
  return 100;
}

export default function L38Latente() {
  const [state, setState] = useNotebookState("fq3-38", INITIAL, validate);
  const result = state.checked ? checkMelt(state.cubes.length) : null;
  const solved = result?.ok === true;
  const need = meltHeat(state.cubes.length);

  const pages: NotebookPage[] = [
    {
      title: "Calor sin cambio de temperatura",
      beats: 2,
      tutor: {
        say: ["Mientras una sustancia cambia de estado, su temperatura no cambia aunque siga recibiendo calor."],
        doubts: [{ id: "donde", label: "¿Adónde va ese calor?", message: "A vencer las fuerzas que mantienen unidas las partículas, no a agitarlas más." }],
      },
    },
    {
      title: "La curva de calentamiento",
      beats: 2,
      tutor: {
        say: ["En la curva de calentamiento, los tramos inclinados calientan una sola fase y los horizontales son cambios de estado."],
        doubts: [{ id: "sudor", label: "¿Por qué refresca el sudor?", message: "Para evaporarse, el agua del sudor toma calor latente de la piel." }],
      },
    },
    {
      title: "Funde el hielo justo",
      done: solved,
      tutor: {
        say: ["Tienes 167 kJ para fundir hielo que ya está a 0 °C. Pon la cantidad de hielo que se funde justo, sin que sobre ni falte calor."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · L, con L = 334 kJ/kg. Despeja la masa." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-38" title="Cambios de estado y calor latente" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const fusionH = Number((334 / 12).toFixed(1));
          const vaporH = Number((2260 / 12).toFixed(1));
          return (
            <>
              <PageHeading eyebrow="Explicar; el calor latente">Calor sin cambio de temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor que necesita 1 kg de sustancia para cambiar de estado es su <strong>calor latente</strong>:</p>
                    <Formula tex="Q = m \cdot L" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Agua: fusión, 334 kJ/kg; vaporización, 2260 kJ/kg. Evaporar cuesta casi siete veces más que fundir.</p>
                    <Note tone="blue">Al solidificarse o condensarse, la sustancia devuelve ese mismo calor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor latente de fusión y de vaporización del agua">
                    <rect x={86} y={14} width={224} height={28} rx={9} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={198} y={32} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      Calor latente (1 kg de agua)
                    </text>

                    <line x1={48} x2={432} y1={254} y2={254} stroke={C.ink} strokeWidth={1.6} />
                    <g pointerEvents="none">
                      <CubitoHielo x={125} y={196} w={46} h={40} />
                    </g>
                    <rect x={70} y={254 - fusionH} width={110} height={fusionH} rx={4} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.4} />
                    <text x={125} y={282} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      fundir · 334 kJ
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={188} y={136} width={96} height={36} rx={9} fill="#fffef7" stroke={C.derivative} strokeWidth={1.1} />
                      <text x={236} y={152} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        ≈ 6,8× más
                      </text>
                      <text x={236} y={166} textAnchor="middle" fontSize={11} fill={C.muted}>
                        calor latente
                      </text>

                      {/* Vapor subiendo */}
                      {[322, 348, 374].map((vx) => (
                        <path key={vx} d={`M${vx},56 q-4,-8 2,-14`} fill="none" stroke={C.derivative} strokeWidth={1.6} strokeLinecap="round" />
                      ))}
                      <rect x={294} y={254 - vaporH} width={110} height={vaporH} rx={4} fill={`${C.derivative}55`} stroke={C.derivative} strokeWidth={1.4} />
                      <text x={349} y={282} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                        evaporar · 2260 kJ
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; tramos y mesetas">La curva de calentamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tramos inclinados: se calienta una sola fase, Q = m · c · ΔT.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tramos horizontales: cambio de estado a temperatura constante (0 °C y 100 °C para el agua), Q = m · L.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={900} y0={-20} y1={120} sx={100} sy={20} step={2} label="Curva de calentamiento de 1 kg de agua desde −20 grados">
                    {(a) => (
                      <>
                        <text x={a.X(24)} y={a.Y(112)} fontSize={12} fill={C.muted}>
                          T (°C)
                        </text>
                        <text x={a.X(886)} y={a.Y(-14)} textAnchor="end" fontSize={12} fill={C.muted}>
                          Q (kJ)
                        </text>
                        <Curve a={a} f={heatingCurve} from={0} to={900} color={C.curve} />
                        <text x={a.X(395)} y={a.Y(60)} fontSize={11.5} fontWeight={600} fill={C.curve}>
                          agua líquida
                        </text>
                        {beat >= 1 && (
                          <>
                            <line x1={a.X(42)} y1={a.Y(0)} x2={a.X(376)} y2={a.Y(0)} stroke={C.derivative} strokeWidth={4} strokeLinecap="round" />
                            <rect x={a.X(110)} y={a.Y(0) - 30} width={132} height={22} rx={7} fill="#fffef7" stroke={C.derivative} strokeWidth={1.1} />
                            <text x={a.X(110) + 66} y={a.Y(0) - 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                              fusión · 0 °C (T cte)
                            </text>

                            <line x1={a.X(794)} y1={a.Y(100)} x2={a.X(900)} y2={a.Y(100)} stroke={C.derivative} strokeWidth={4} strokeLinecap="round" />
                            <rect x={a.X(590)} y={a.Y(100) - 30} width={152} height={22} rx={7} fill="#fffef7" stroke={C.derivative} strokeWidth={1.1} />
                            <text x={a.X(590) + 76} y={a.Y(100) - 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                              ebullición · 100 °C (T cte)
                            </text>
                          </>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const barAvail = 93;
        const barNeed = Math.round((need / L_FUSION) * 186);
        const statusColor = solved ? C.tangent : need > Q_GIVEN ? C.derivative : C.curve;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Funde el hielo justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes 167 kJ de calor y hielo que ya está a 0 °C (L de fusión = 334 kJ/kg). ¿Cuánto hielo se funde justo, sin que sobre ni falte calor?</p>
                <p className="nb-caption">Pulsa los cubitos de 100 g para añadirlos al recipiente o retirarlos. Compara el calor que necesitan con el disponible.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: masa de hielo que se funde con 167 kilojulios">
                  <text x={119} y={38} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={16}>Antes de calentar</text>
                  <path d="M25 57L36 179Q37 188 45 188H193Q201 188 202 179L213 57" fill="#eefaff" stroke={C.ink} strokeWidth={2} />
                  {state.cubes.map((id,i)=><CubitoHielo key={id} x={55+(i%5)*32} y={166-34*Math.floor(i/5)} w={33} />)}
                  <text x={119} y={215} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={16}>{num(state.cubes.length/10)} kg de hielo</text>
                  {/* Panel comparativo de calor */}
                  <rect x={236} y={36} width={224} height={200} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={348} y={62} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>
                    calor disponible: 167 kJ
                  </text>
                  <text x={348} y={88} textAnchor="middle" fontSize={15} fontWeight={700} fill={statusColor}>
                    {`para fundirlo: ${num(need)} kJ`}
                  </text>

                  <text x={255} y={114} fontSize={11} fill={C.muted}>
                    disponible
                  </text>
                  <rect x={255} y={120} width={186} height={12} rx={6} fill="#efe9da" />
                  <rect x={255} y={120} width={barAvail} height={12} rx={6} fill={`${C.tangent}aa`} />

                  <text x={255} y={154} fontSize={11} fill={C.muted}>
                    necesario
                  </text>
                  <rect x={255} y={160} width={186} height={12} rx={6} fill="#efe9da" />
                  <rect x={255} y={160} width={barNeed} height={12} rx={6} fill={`${statusColor}aa`} />

                  <rect x={255} y={194} width={186} height={26} rx={9} fill={`${statusColor}18`} stroke={statusColor} strokeWidth={1.1} />
                  <text x={348} y={211} textAnchor="middle" fontSize={12} fontWeight={600} fill={statusColor}>
                    {need === Q_GIVEN ? "Fusión justa a 0 °C" : need > Q_GIVEN ? `Quedan ${Math.round((need-Q_GIVEN)*1000/L_FUSION)} g de hielo` : `Sobran ${num(Q_GIVEN-need)} kJ`}
                  </text>

                  <rect x={9} y={245} width={462} height={67} rx={14} fill="#cedfec" />
                  {Array.from({length:10},(_,i)=>{
                    const used = state.cubes.includes(i);
                    return (
                      <Piece key={i} label={`${used ? "Retirar" : "Añadir"} cubito ${i+1}`}
                        disabled={used && state.cubes.length===1}
                        act={()=>setState({cubes:used ? state.cubes.filter(id=>id!==i) : [...state.cubes,i],checked:false})}>
                        <g transform={`translate(${37+i*45} 251)`}>
                          <rect x={-20} width={40} height={55} rx={8} fill={used ? "#aac2d6" : "white"} />
                          {used ? <path d="M-8 20L0 28L8 20M0 28V8" stroke={C.ink} fill="none" strokeWidth={2} /> :
                            <CubitoHielo x={0} y={18} w={33} />}
                          <text y={47} textAnchor="middle" fontSize={11} fill={C.ink}>{used ? "Retirar" : "100 g"}</text>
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
