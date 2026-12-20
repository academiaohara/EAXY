"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Tierra, Pieza } from "./instrumentos";
import { MOL, ReactionBench, type Species } from "../interactivos/Reaccion";
import { ArbolFinca, FabricaChimenea, seleccionMasas } from "./industria";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 04 La reacción química · 5. Aplicaciones industriales y ambientales. */

/** CH₄ + 2 O₂ → CO₂ + 2 H₂O: 16 g de metano consumen 64 g de O₂ y dan 44 g de CO₂ y 36 g de agua. */
export const PER16 = { ch4: 16, o2: 64, co2: 44, h2o: 36 };
export const TARGET_CO2 = 132;

const opciones = [8, 16, 24, 32];
const INITIAL = { masas: [16], checked: false };
const validate = seleccionMasas(opciones, INITIAL.masas, "m");

/** Masas (g) que intervienen al quemar m gramos de metano. */
export function burn(m: number) {
  const k = m / PER16.ch4;
  return { o2: k * PER16.o2, co2: k * PER16.co2, h2o: k * PER16.h2o };
}

export function checkEmission(m: number) {
  const b = burn(m);
  if (b.co2 === TARGET_CO2) return { ok: true, message: "Conseguido: 48 g de metano son 3 veces 16 g, así que emiten 3 · 44 = 132 g de CO₂. El CO₂ pesa más que el combustible: lleva el oxígeno del aire." };
  return { ok: false, message: `Quemar ${m} g de metano emite ${m} · 44 / 16 = ${num(b.co2)} g de CO₂; tienen que ser 132 g.` };
}

const HABER: Species[] = [
  { key: "N2", side: "R", label: "N₂", mol: MOL.N2 },
  { key: "H2", side: "R", label: "H₂", mol: MOL.H2 },
  { key: "NH3", side: "P", label: "NH₃", mol: MOL.NH3 },
];

export default function L20Industria() {
  const [state, setState] = useNotebookState("fq3-20", INITIAL, validate);
  const total = state.masas.reduce((a,b) => a+b, 0);
  const result = state.checked ? checkEmission(total) : null;
  const solved = result?.ok === true;
  const b = burn(total);

  const pages: NotebookPage[] = [
    {
      title: "La química en la industria",
      beats: 2,
      tutor: {
        say: ["Fertilizantes, plásticos, medicamentos o cemento salen de reacciones químicas industriales."],
        doubts: [{ id: "catalizador", label: "¿Para qué sirven los catalizadores aquí?", message: "Para obtener más producto, más deprisa y con menos energía. El proceso Haber-Bosch usa un catalizador de hierro." }],
      },
    },
    {
      title: "Impacto ambiental",
      beats: 2,
      tutor: {
        say: ["Quemar combustibles fósiles emite CO₂, un gas de efecto invernadero que contribuye al cambio climático."],
        doubts: [{ id: "verde", label: "¿Qué es la química verde?", message: "La que busca procesos con menos energía, menos residuos y materias primas renovables." }],
      },
    },
    {
      title: "Cuánto CO₂ se emite",
      done: solved,
      tutor: {
        say: ["Al quemar 16 g de metano se forman 44 g de CO₂. Quema el metano justo para emitir 132 g de CO₂."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las masas son proporcionales: ¿cuántas veces 44 g son 132 g?" }],
      },
    },
  ];



  return (
    <Notebook lessonId="fq3-20" title="Aplicaciones industriales y ambientales" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reacciones a gran escala">La química en la industria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El amoniaco se fabrica con el proceso Haber-Bosch, N₂ + 3 H₂ → 2 NH₃, y se usa para hacer fertilizantes que alimentan a miles de millones de personas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cal y el cemento se obtienen calentando caliza: CaCO₃ → CaO + CO₂. Esa reacción también emite CO₂.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Síntesis del amoniaco">
                    <ReactionBench species={HABER} counts={{ N2: 1, H2: 3, NH3: 2 }} interactive={false} done />
                    <g pointerEvents="none">
                      <rect
                        x={24}
                        y={242}
                        width={432}
                        height={32}
                        rx={16}
                        fill={beat >= 1 ? `${C.secant}16` : `${C.curve}14`}
                        stroke={beat >= 1 ? C.secant : C.curve}
                        strokeOpacity={0.45}
                      />
                      <text x={240} y={263} textAnchor="middle" fontSize={13} fontWeight={600} fill={beat >= 1 ? C.secant : C.curve}>
                        {hsub(beat >= 1 ? "Cal y cemento: CaCO₃ → CaO + CO₂ (emite CO₂)" : "Haber-Bosch · catalizador de Fe · fertilizantes")}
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
              <PageHeading eyebrow="Explicar; emisiones">Impacto ambiental</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si falta oxígeno, la combustión es <strong>incompleta</strong> y se forma CO, un gas tóxico, o hollín.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los óxidos de azufre y de nitrógeno se disuelven en el agua de las nubes y causan la <strong>lluvia ácida</strong>.</p>
                    <Note tone="green">Ahorrar energía y usar renovables reduce todas estas emisiones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Chimenea que emite gases y lluvia ácida">
                    <g pointerEvents="none">
                      <FabricaChimenea x={112} y={208} w={104} h={104} />

                      {/* Volutas de humo y etiquetas de gases */}
                      <circle cx={114} cy={148} r={7} fill={C.muted} fillOpacity={0.22} />
                      <circle cx={128} cy={126} r={10} fill={C.muted} fillOpacity={0.18} />
                      {[
                        { g: "CO₂", x: 162, y: 120, col: C.ink, show: true },
                        { g: "CO · tóxico", x: 178, y: 88, col: C.secant, show: true },
                        { g: "SO₂", x: 204, y: 56, col: C.derivative, show: beat >= 1 },
                        { g: "NO₂", x: 256, y: 42, col: C.derivative, show: beat >= 1 },
                      ].map((item) => (
                        <g key={item.g} opacity={item.show ? 1 : 0.14}>
                          <rect x={item.x - 24} y={item.y - 16} width={item.g.length > 4 ? 86 : 48} height={22} rx={11} fill={`${item.col}14`} stroke={item.col} strokeOpacity={0.4} />
                          <text x={item.x + (item.g.length > 4 ? 19 : 0)} y={item.y - 1} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={item.col}>
                            {hsub(item.g)}
                          </text>
                        </g>
                      ))}

                      {beat >= 1 && (
                        <>
                          <Tierra x={438} y={44} w={36} />
                          {/* Nube ácida */}
                          <path
                            d="M294,104 h88 a18,18 0 0 0 2,-35 a26,26 0 0 0 -48,-10 a22,22 0 0 0 -40,14 a16,16 0 0 0 -2,31 z"
                            fill={`${C.muted}2e`}
                            stroke={C.muted}
                            strokeWidth={1.5}
                          />
                          {Array.from({ length: 7 }, (_, i) => (
                            <line key={i} x1={296 + i * 15} y1={116 + (i % 2) * 10} x2={290 + i * 15} y2={136 + (i % 2) * 10} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />
                          ))}
                          <ArbolFinca x={312} y={230} w={44} h={52} />
                          <ArbolFinca x={372} y={236} w={38} h={46} opacity={0.85} />
                          <rect x={246} y={272} width={196} height={26} rx={13} fill={`${C.derivative}18`} stroke={C.derivative} strokeOpacity={0.45} />
                          <text x={344} y={289} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                            {hsub("lluvia ácida (SO₂, NO₂ + H₂O)")}
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cuánto CO₂ se emite</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Al quemar 16 g de metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O) se forman 44 g de CO₂. ¿Cuánto metano hay que quemar para emitir 132 g de CO₂?</p>
                <p className="nb-caption">Conecta depósitos de metano a la fábrica. Pulsa de nuevo para cerrar una válvula y observa cómo cambian las emisiones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: metano necesario para emitir 132 gramos de CO₂">
                  <rect x={14} y={12} width={452} height={46} rx={10} fill="#edf5fb" />
                  <text x={240} y={41} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={17}>
                    {hsub(`CH₄ + 2 O₂ → CO₂ + 2 H₂O · ${total+b.o2} g por lado`)}
                  </text>
                  <path d="M92 206V180H219V136 M236 100H286V88H308 M286 100V158H308" fill="none" stroke="#7995ae" strokeWidth={6} strokeLinejoin="round" />
                  <FabricaChimenea x={211} y={128} w={108} />
                  <text x={92} y={109} textAnchor="middle" fontSize={16} fill={C.muted}>{hsub(`O₂ · ${b.o2} g`)}</text>
                  <path d="M87 121h55l-7-6m7 6-7 6" fill="none" stroke={C.muted} strokeWidth={2} />
                  <text x={89} y={162} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>{hsub(`CH₄ · ${total} g`)}</text>
                  <rect x={306} y={68} width={156} height={63} rx={12} stroke={solved ? C.tangent : C.derivative} fill={solved ? "#def6eb" : "#fff3e8"} />
                  <text x={384} y={93} textAnchor="middle" fontSize={19} fontWeight={700} fill={solved ? C.tangent : C.derivative}>{hsub(`CO₂ · ${b.co2} g`)}</text>
                  <text x={384} y={117} textAnchor="middle" fontSize={14} fill={C.ink}>Objetivo · {TARGET_CO2} g</text>
                  <rect x={306} y={139} width={156} height={40} rx={10} stroke="#90bfd9" fill="#eff9ff" />
                  <text x={384} y={165} textAnchor="middle" fontSize={17} fill={C.ink}>{hsub(`H₂O · ${b.h2o} g`)}</text>
                  <path d="M65 206H413" stroke="#7995ae" strokeWidth={6} strokeLinecap="round" />
                  {opciones.map((m,i) => {
                    const open = state.masas.includes(m);
                    const tint = open ? C.curve : C.muted;
                    return (
                      <Pieza key={m} label={`Depósito de ${m} g de metano`} pressed={open}
                        onPress={() => setState({masas: open ? state.masas.filter(v=>v!==m) : [...state.masas,m],checked:false})}>
                        <g transform={`translate(${65+116*i} 206)`}>
                          <rect x={-48} y={-13} width={96} height={120} fill="transparent" />
                          <path d="M0 0V30" stroke={tint} strokeWidth={7} />
                          <circle cy={13} r={10} fill="white" stroke={tint} strokeWidth={2} />
                          <path d={open ? "M0 7V19" : "M-6 13H6"} stroke={tint} strokeWidth={4} strokeLinecap="round" />
                          <rect x={-39} y={28} width={78} height={73} rx={17} fill={open ? "#d9efff" : "#f2f4f6"} stroke={tint} strokeWidth={2} />
                          <text y={59} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.ink}>{m} g</text>
                          <text y={82} textAnchor="middle" fontSize={14} fill={tint}>{open ? "abierto" : "cerrado"}</text>
                        </g>
                      </Pieza>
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
