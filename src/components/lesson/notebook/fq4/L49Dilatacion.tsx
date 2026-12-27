"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { PuenteJuntaSketch } from "./tema11-sketches";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 3. Transmisión del calor y dilatación. */

/** Reto: tramo de puente de acero de 100 m (α = 12 · 10⁻⁶ K⁻¹) que se calienta 50 °C. ¿Qué junta hay que dejar? ΔL = 60 mm. */
export const ALPHA = 12e-6;
export const LENGTH = 100;
export const DT = 50;

type State = { gap: number; checked: boolean };
const INITIAL: State = { gap: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.gap === "number" && Number.isInteger(s.gap / 10) && s.gap >= 0 && s.gap <= 100;
  return { gap: ok ? (s.gap as number) : 20, checked: s.checked === true };
};

/** Alargamiento (mm) de una barra: ΔL = α · L₀ · ΔT, redondeado a milésimas. */
export const expansion = (L = LENGTH, dT = DT, alpha = ALPHA) => Math.round(alpha * L * dT * 1000 * 1000) / 1000;

export function checkJoint(gap: number) {
  const dl = expansion();
  if (gap === dl) return { ok: true, message: "Conseguido: ΔL = 12 · 10⁻⁶ · 100 · 50 = 0,06 m = 60 mm. En verano el tramo cierra justo la junta." };
  if (gap < dl) return { ok: false, message: `Con ${gap} mm de junta, el tramo, que se alarga 60 mm, choca con el siguiente y se deforma.` };
  return { ok: false, message: `Con ${gap} mm de junta sobra hueco: el tramo solo se alarga 60 mm y queda una ranura de ${gap - dl} mm.` };
}

/** 1 mm = 2 px en la escena del reto. */
const MM = 2;

export default function L49Dilatacion() {
  const [state, setState] = useNotebookState("fq4-49", INITIAL, validate);
  const result = state.checked ? checkJoint(state.gap) : null;
  const solved = result?.ok === true;
  const dl = expansion();
  const edge = 200;
  const next = edge + state.gap * MM;

  const pages: NotebookPage[] = [
    {
      title: "Cómo viaja el calor",
      beats: 3,
      tutor: {
        say: ["El calor pasa de un sitio a otro de tres formas: conducción, convección y radiación."],
        doubts: [{ id: "vacio", label: "¿Cuál funciona en el vacío?", message: "Solo la radiación: así nos llega el calor del Sol." }],
      },
    },
    {
      title: "Dilatación",
      beats: 2,
      tutor: {
        say: ["Al calentarse, las partículas vibran más y se separan: el cuerpo se alarga."],
        doubts: [
          {
            id: "agua",
            label: "¿Todo se dilata al calentarse?",
            message: "Casi todo. El agua entre 0 y 4 °C se contrae: por eso el hielo flota y los lagos se congelan por arriba.",
          },
        ],
      },
    },
    {
      title: "Deja la junta",
      done: solved,
      tutor: {
        say: ["Un tramo de puente de acero mide 100 m. Entre el invierno y el verano se calienta 50 °C. Ajusta la junta de dilatación."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ΔL = α · L₀ · ΔT = 12 · 10⁻⁶ · 100 · 50, en metros. Pásalo a milímetros." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-49"
      title="Transmisión del calor y dilatación"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; conducción, convección, radiación">Cómo viaja el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Conducción: por contacto, en los sólidos. Los metales conducen bien; la madera y el plástico, mal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Convección: en líquidos y gases. El fluido caliente sube y el frío baja.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Radiación: ondas infrarrojas, sin necesidad de materia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres formas de transmitir el calor">
                    <g pointerEvents="none">
                      <rect x={22} y={24} width={132} height={268} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                      <rect x={42} y={38} width={92} height={22} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.5} strokeWidth={1.1} />
                      <text x={88} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                        Conducción
                      </text>
                      <rect x={36} y={176} width={104} height={16} rx={3} fill="#9aa3ad" stroke={C.ink} strokeWidth={1.6} />
                      <path d="M40,210 q8,-12 16,0 q8,-12 16,0" fill="none" stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
                      <Arrow x1={48} y1={160} x2={132} y2={160} color={C.derivative} />
                      <text x={88} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                        en sólidos
                      </text>

                      <g opacity={beat >= 1 ? 1 : 0.18}>
                        <rect x={174} y={24} width={132} height={268} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                        <rect x={194} y={38} width={92} height={22} rx={11} fill="#fffef7" stroke={C.secant} strokeOpacity={0.5} strokeWidth={1.1} />
                        <text x={240} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.secant}>
                          Convección
                        </text>
                        <path d="M196,110 V222 H284 V110" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                        <rect x={198} y={134} width={84} height={86} fill={`${C.curve}12`} />
                        <path
                          d="M222 144 Q240 119 258 144 M258 206 Q240 225 222 206"
                          stroke="#7295ab"
                          fill="none"
                          strokeWidth="2"
                          strokeDasharray="4 3"
                        />
                        <Arrow x1={222} y1={206} x2={222} y2={144} color={C.derivative} />
                        <Arrow x1={258} y1={144} x2={258} y2={206} color={C.curve} />
                        <text x={240} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                          líquidos y gases
                        </text>
                      </g>

                      <g opacity={beat >= 2 ? 1 : 0.18}>
                        <rect x={326} y={24} width={132} height={268} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                        <rect x={346} y={38} width={92} height={22} rx={11} fill="#fffef7" stroke="#e0a400" strokeOpacity={0.6} strokeWidth={1.1} />
                        <text x={392} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#a87600">
                          Radiación
                        </text>
                        <circle cx={392} cy={104} r={22} fill="#f5c54266" stroke="#e0a400" strokeWidth={1.8} />
                        <path d="M392,134 q6,9 0,18 q-6,9 0,18 q6,9 0,18" fill="none" stroke="#e0a400" strokeWidth={2} strokeLinecap="round" />
                        <rect x={358} y={204} width={68} height={22} rx={4} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.6} />
                        <text x={392} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                          incluso en vacío
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ΔL = α L₀ ΔT">Dilatación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta L = \alpha \cdot L_0 \cdot \Delta T" />
                    <p>En los metales, α es del orden de 10⁻⁵ K⁻¹.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso los puentes, las vías y las aceras llevan juntas de dilatación.</p>
                    <Note tone="blue">Sin junta, el material se dobla o se agrieta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra que se alarga al calentarse">
                    <g pointerEvents="none">
                      <rect x={20} y={18} width={440} height={280} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <PuenteJuntaSketch x={400} y={66} w={56} opacity={0.85} />
                      <rect x={128} y={34} width={196} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={226} y={50} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        {hsub("ΔL = α · L₀ · ΔT")}
                      </text>
                      <rect x={86} y={118} width={254} height={26} rx={4} fill="#b2bac4" stroke={C.ink} strokeWidth={1.6} />
                      <rect
                        x={86}
                        y={178}
                        width={beat >= 1 ? 294 : 254}
                        height={26}
                        rx={4}
                        fill={`${C.derivative}55`}
                        stroke={C.derivative}
                        strokeWidth={1.8}
                      />
                      <line x1={340} x2={340} y1={106} y2={216} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
                      {beat >= 1 && <Arrow x1={340} y1={236} x2={380} y2={236} color={C.derivative} label="ΔL" />}
                      <text x={78} y={136} textAnchor="end" fontSize={12} fontWeight={600} fill={C.muted}>
                        frío
                      </text>
                      <text x={78} y={196} textAnchor="end" fontSize={12} fontWeight={600} fill={C.derivative}>
                        caliente
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Deja la junta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un tramo de puente de acero mide 100 m (α = 12 · 10⁻⁶ K⁻¹). Del invierno al verano se calienta 50 °C. ¿Qué junta hay que dejar para
                  que, en verano, el tramo llegue justo al siguiente?
                </p>
                <p className="nb-caption">
                  Arrastra el extremo del tramo derecho para abrir la junta en invierno. Al comprobar, compara el hueco con la dilatación del acero en
                  verano.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: junta de dilatación de un puente">
                  <text x="240" y="24" fontSize="16" fill={C.ink} textAnchor="middle">
                    {hsub(`L₀ = 100 m · junta de ${state.gap} mm`)}
                  </text>
                  {[false, true].map((summer) => {
                    const end = edge + (summer && state.checked ? dl * MM : 0);
                    return (
                      <g key={String(summer)} transform={`translate(0 ${summer ? 172 : 37})`}>
                        <rect x="16" y="0" width="448" height="122" rx="14" fill={summer ? "#fff1d8" : "#e6f4fb"} />
                        <path d="M16 98Q98 88 164 98T308 98T464 98V108Q464 122 450 122H30Q16 122 16 108Z" fill="#92c8da" />
                        <path d="M68 104H142M172 111H275M344 105H392" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <text x="40" y="27" fontSize="15" fill={summer ? C.derivative : C.curve}>
                          {summer ? "Verano · +50 °C" : "Invierno"}
                        </text>
                        {summer ? (
                          <circle cx="417" cy="24" r="13" fill="#ffbe40" />
                        ) : (
                          <path d="M417 10v28M405 17l24 14M405 31l24-14" stroke={C.curve} strokeWidth="3" strokeLinecap="round" />
                        )}
                        {summer && !state.checked ? (
                          <text x="240" y="70" textAnchor="middle" fill={C.ink} fontSize="14">
                            Comprueba la junta para ver la dilatación
                          </text>
                        ) : (
                          <>
                            {[88, 420].map((x) => (
                              <path key={x} d={`M${x - 10} 100V80l-8-10h36l-8 10v20Z`} fill="#93a6b1" stroke={C.ink} />
                            ))}
                            {[
                              [40, end],
                              [next, 440],
                            ].map(([x, x2], i) => (
                              <g key={i}>
                                <rect x={x} y="45" width={x2 - x} height="26" rx="2" fill={summer && !i ? "#c7774a" : "#577182"} stroke={C.ink} />
                                <path d={`M${x + 4} 57H${x2 - 4}`} stroke="white" strokeWidth="2" strokeDasharray="12 7" />
                                <rect x={x} y="69" height="6" width={x2 - x} fill="#b9c9d2" stroke={C.ink} />
                              </g>
                            ))}
                            {!summer && <path d={`M200 40V29H${next}V40`} stroke={C.ink} fill="none" />}
                            {summer && (
                              <text x="260" y="27" textAnchor="middle" fontSize="15" fill={solved ? C.tangent : C.ink}>
                                {solved ? "Encaje exacto" : state.gap < dl ? `Faltan ${dl - state.gap} mm` : `Sobran ${state.gap - dl} mm`}
                              </text>
                            )}
                            {summer && next < end && <rect x={next} y="44" width={end - next} height="32" fill="#e24f36" opacity=".8" />}
                          </>
                        )}
                      </g>
                    );
                  })}
                  <DraggablePoint
                    label={`junta: ${state.gap} mm`}
                    x={next}
                    y={95}
                    color={C.point}
                    step={10 * MM}
                    hitArea={{ x: next - 12, y: 76, width: 32, height: 37 }}
                    onMove={(x) => {
                      const gap = Math.min(100, Math.max(0, 10 * Math.round((x - edge) / (10 * MM))));
                      if (gap !== state.gap) setState({ gap, checked: false });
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
