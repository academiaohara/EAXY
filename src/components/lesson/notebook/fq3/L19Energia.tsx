"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { ArbolFinca, LlamaFuego, Surtidor } from "./industria";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 04 La reacción química · 4. Combustión, oxidación y energía de las reacciones. */

/** Reto: la combustión desprende 600 kJ; colocar el nivel de energía de los productos. */
export const RELEASED = 600;

type State = { E: number; checked: boolean };
const INITIAL: State = { E: 200, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.E === "number" && Number.isInteger(s.E / 100) && s.E >= -800 && s.E <= 400;
  return { E: ok ? (s.E as number) : 200, checked: s.checked === true };
};

/** Energía intercambiada (kJ) si los reactivos están en 0 y los productos en E: positiva si se desprende. */
export const releasedEnergy = (E: number) => -E;

export function checkLevel(E: number) {
  if (releasedEnergy(E) === RELEASED) return { ok: true, message: "Conseguido: los productos quedan 600 kJ por debajo de los reactivos. Esa energía se desprende: la combustión es exotérmica." };
  if (E > 0) return { ok: false, message: `Con los productos a +${E} kJ la reacción absorbería ${E} kJ: sería endotérmica. Una combustión desprende energía.` };
  if (E === 0) return { ok: false, message: "Si los productos tienen la misma energía que los reactivos, no se desprende nada." };
  return { ok: false, message: `Con los productos a −${-E} kJ se desprenden ${-E} kJ; tienen que ser 600 kJ.` };
}

/** Diagrama de energía: reactivos en 0, productos en E, con la joroba de activación. */
const Y = (E: number) => 104 - E * 0.18;
function Diagram({ E, hump = 300, color = C.curve, labels = true }: { E: number; hump?: number; color?: string; labels?: boolean }) {
  const col = E < 0 ? C.derivative : C.curve;
  return (
    <g pointerEvents="none">
      {/* Ejes */}
      <line x1={58} x2={58} y1={14} y2={264} stroke={C.ink} strokeWidth={1.6} />
      <path d={arrowHeadPath(58, 28, 58, 10, 6)} fill={C.ink} />
      <line x1={58} x2={412} y1={264} y2={264} stroke={C.muted} strokeWidth={1.3} />
      <text x={66} y={20} fontSize={11.5} fontWeight={600} fill={C.muted}>
        energía
      </text>
      <text x={410} y={279} textAnchor="end" fontSize={11} fill={C.muted}>
        avance →
      </text>
      {[400, 0, -400, -800].map((v) => (
        <g key={v}>
          <line x1={54} x2={62} y1={Y(v)} y2={Y(v)} stroke={C.muted} strokeWidth={1.2} />
          <text x={50} y={Y(v) + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
            {v < 0 ? `−${-v}` : v}
          </text>
        </g>
      ))}

      {/* Niveles y curva de activación */}
      <line x1={70} x2={162} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <path
        d={`M162,${Y(0)} C202,${Y(0)} 212,${Y(hump)} 238,${Y(hump)} C264,${Y(hump)} 274,${Y(E)} 312,${Y(E)}`}
        fill="none"
        stroke={C.muted}
        strokeDasharray="5 4"
        strokeWidth={1.7}
      />
      <text x={238} y={Y(hump) - 6} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
        {hsub("E_a")}
      </text>
      <line x1={312} x2={406} y1={Y(E)} y2={Y(E)} stroke={color} strokeWidth={3} strokeLinecap="round" />

      {labels && (
        <>
          <text x={116} y={Y(0) - 8} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
            reactivos
          </text>
          <text x={358} y={Y(E) - 10} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={color}>
            productos
          </text>
        </>
      )}

      {E !== 0 && (
        <>
          <line x1={162} x2={424} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeOpacity={0.5} strokeDasharray="2 4" />
          <Arrow x1={418} y1={Y(0)} x2={418} y2={Y(E)} color={col} />
          <text x={425} y={(Y(0) + Y(E)) / 2 + 4} fontSize={11.5} fontWeight={700} fill={col}>
            {E < 0 ? `−${-E}` : `+${E}`} kJ
          </text>
          <rect x={112} y={276} width={256} height={28} rx={14} fill={`${col}16`} stroke={col} strokeOpacity={0.45} />
          <text x={240} y={295} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={col}>
            {E < 0 ? `Exotérmica · desprende ${-E} kJ` : `Endotérmica · absorbe ${E} kJ`}
          </text>
        </>
      )}
    </g>
  );
}

export default function L19Energia() {
  const [state, setState] = useNotebookState("fq3-19", INITIAL, validate);
  const result = state.checked ? checkLevel(state.E) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustión y oxidación",
      beats: 2,
      tutor: {
        say: ["La combustión es la reacción de un combustible con oxígeno que desprende luz y calor. La oxidación es parecida, pero lenta y sin llama."],
        doubts: [{ id: "otras", label: "¿Qué otras reacciones son habituales?", message: "La neutralización (ácido + base → sal + agua), la fotosíntesis y la respiración de los seres vivos." }],
      },
    },
    {
      title: "Exotérmicas y endotérmicas",
      beats: 2,
      tutor: {
        say: ["Romper enlaces cuesta energía y formarlos la libera. El balance decide si la reacción desprende o absorbe energía."],
        doubts: [{ id: "joroba", label: "¿Qué es la joroba del dibujo?", message: "La energía de activación: lo que hay que aportar para empezar a romper enlaces, aunque luego se desprenda más." }],
      },
    },
    {
      title: "Dibuja el balance de la combustión",
      done: solved,
      tutor: {
        say: ["Una combustión desprende 600 kJ. Coloca el nivel de energía de los productos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si se desprende energía, los productos tienen menos que los reactivos: su nivel queda por debajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-19" title="Combustión, oxidación y energía de las reacciones" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reacciones con oxígeno">Combustión y oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la combustión de un combustible con carbono e hidrógeno se forman CO₂ y H₂O. El hierro, en cambio, se oxida despacio y forma herrumbre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para que haya fuego hacen falta tres cosas: <strong>combustible</strong>, <strong>comburente</strong> (oxígeno) y <strong>energía de activación</strong>. Basta quitar una para apagarlo.</p>
                    <Note tone="red">Una manta corta el oxígeno; el agua enfría.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Combustión, oxidación y el triángulo del fuego">
                    {beat === 0 ? (
                      <g pointerEvents="none">
                        <rect x={20} y={32} width={206} height={248} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={123} y={58} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                          Combustión
                        </text>
                        <LlamaFuego x={123} y={136} w={54} h={64} />
                        <text x={123} y={208} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          rápida · luz y calor
                        </text>
                        <text x={123} y={232} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                          {hsub("combustible + O₂ → CO₂ + H₂O")}
                        </text>

                        <rect x={254} y={32} width={206} height={248} rx={11} fill="#fffef7" stroke={C.secant} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={357} y={58} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.secant}>
                          Oxidación lenta
                        </text>
                        <rect x={312} y={118} width={90} height={32} rx={5} fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.5} />
                        <rect x={356} y={118} width={46} height={32} rx={4} fill={`${C.secant}55`} />
                        <text x={357} y={208} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          lenta · sin llama
                        </text>
                        <text x={357} y={232} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                          {hsub("Fe + O₂ → herrumbre")}
                        </text>
                      </g>
                    ) : (
                      <g pointerEvents="none">
                        <Surtidor x={54} y={148} w={36} h={46} />
                        <path d="M240,36 L372,248 H108 Z" fill={`${C.secant}0e`} stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
                        <LlamaFuego x={240} y={176} w={48} h={58} />
                        <rect x={80} y={120} width={104} height={26} rx={13} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.5} />
                        <text x={132} y={138} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                          combustible
                        </text>
                        <rect x={296} y={120} width={104} height={26} rx={13} fill="#fffef7" stroke={C.curve} strokeOpacity={0.5} />
                        <text x={348} y={138} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                          {hsub("oxígeno (O₂)")}
                        </text>
                        <rect x={150} y={236} width={180} height={26} rx={13} fill="#fffef7" stroke={C.secant} strokeOpacity={0.55} />
                        <text x={240} y={254} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                          energía de activación
                        </text>
                        <text x={240} y={294} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.muted}>
                          si falta uno de los tres, el fuego se apaga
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
              <PageHeading eyebrow="Explicar; el balance de energía">Exotérmicas y endotérmicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Exotérmica</strong>: desprende energía. Los productos quedan por debajo de los reactivos. Combustiones, oxidaciones, neutralizaciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Endotérmica</strong>: absorbe energía del entorno. Los productos quedan por encima. Fotosíntesis, descomposición de la caliza.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagramas de energía exotérmico y endotérmico">
                    <Diagram E={beat >= 1 ? 200 : -400} hump={beat >= 1 ? 340 : 240} color={beat >= 1 ? C.curve : C.derivative} />
                    {beat === 0 ? <LlamaFuego x={116} y={190} w={42} h={50} opacity={0.9} /> : <ArbolFinca x={116} y={190} w={46} h={54} opacity={0.9} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja el balance de la combustión</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La combustión de una cantidad de gas desprende 600 kJ. Los reactivos están en el nivel 0. ¿Dónde queda el nivel de los productos?</p>
                <p className="nb-caption">Arrastra arriba o abajo el punto de la línea de los productos. Cada paso son 100 kJ.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: nivel de energía de los productos de una combustión">
                  <Diagram E={state.E} hump={Math.min(490, Math.max(0, state.E) + 230)} color={solved ? C.tangent : C.point} />
                  <Surtidor x={112} y={194} w={34} h={44} opacity={0.8} />
                  <line x1={358} y1={Y(400)} x2={358} y2={Y(-800)} stroke={C.muted} strokeOpacity={0.3} strokeDasharray="3 4" pointerEvents="none" />
                  <DraggablePoint
                    x={358}
                    y={Y(state.E)}
                    label={`Productos en ${state.E > 0 ? "+" : state.E < 0 ? "−" : ""}${Math.abs(state.E)} kJ`}
                    color={C.point}
                    step={18}
                    onMove={(_, py) => {
                      const E = Math.max(-800, Math.min(400, Math.round((104 - py) / 18) * 100));
                      setState((s) => (s.E === E ? s : { E, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
