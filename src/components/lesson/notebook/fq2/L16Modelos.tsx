"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 1. Los modelos atómicos. */

/** Reto: cinco haces de partículas alfa; solo el de la altura `HIT` rebota en la lámina. */
export const BEAMS = [80, 120, 160, 200, 240];
export const HIT = 200;
type State = { y: number; checked: boolean };
const INITIAL: State = { y: 120, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { y: typeof s.y === "number" && BEAMS.includes(s.y) ? s.y : 120, checked: s.checked === true };
};

export function checkNucleus(y: number) {
  if (y === HIT) return { ok: true, message: "Conseguido: el núcleo está donde rebota la partícula. Es tan pequeño que las demás pasan sin tocarlo." };
  return { ok: false, message: "Con el núcleo ahí, rebotaría otra partícula, no la que vemos rebotar. Ponlo en el camino de la que vuelve hacia atrás." };
}

const THOMSON_ELECTRONS: ReadonlyArray<readonly [number, number]> = [
  [322, 106],
  [378, 96],
  [348, 136],
  [398, 144],
  [318, 162],
  [368, 180],
];

const THOMSON_PLUS: ReadonlyArray<readonly [number, number]> = [
  [350, 90],
  [310, 134],
  [398, 112],
  [340, 178],
  [392, 170],
  [374, 136],
];

const RUTH_ELECTRONS: ReadonlyArray<readonly [number, number]> = [
  [150, 90],
  [348, 125],
  [150, 230],
];

export default function L16Modelos() {
  const [state, setState] = useNotebookState("fq2-16", INITIAL, validate);
  const result = state.checked ? checkNucleus(state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Dalton y Thomson",
      beats: 2,
      tutor: {
        say: ["Los modelos atómicos han ido cambiando a medida que los experimentos mostraban algo nuevo."],
        doubts: [{ id: "modelo", label: "¿Qué es un modelo?", message: "Una forma simplificada de imaginar algo que no podemos ver. Se cambia cuando un experimento no encaja." }],
      },
    },
    {
      title: "El experimento de Rutherford",
      beats: 3,
      tutor: {
        say: ["Rutherford lanzó partículas alfa, positivas, contra una lámina de oro finísima."],
        doubts: [{ id: "vacio", label: "¿El átomo está vacío?", message: "Casi: si el átomo fuera un estadio, el núcleo sería una canica en el centro." }],
      },
    },
    {
      title: "Bohr y el modelo actual",
      beats: 2,
      tutor: {
        say: ["Bohr colocó los electrones en órbitas con energía definida."],
        doubts: [{ id: "actual", label: "¿Así es de verdad?", message: "El modelo actual no dibuja órbitas fijas, sino orbitales: regiones donde es más probable encontrar el electrón. Aun así, las capas sirven para contar electrones." }],
      },
    },
    {
      title: "Busca el núcleo",
      done: result?.ok === true,
      tutor: {
        say: ["Casi todas las partículas atraviesan la lámina; una rebota. Coloca el núcleo donde tiene que estar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una partícula positiva rebota cuando choca de frente con algo pequeño, pesado y positivo: el núcleo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-16" title="Los modelos atómicos" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; esferas y pasas">Dalton y Thomson</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Dalton</strong> (1803): los átomos son esferas macizas e indivisibles, distintas para cada elemento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Thomson</strong> (1897): descubre el <strong>electrón</strong>, con carga negativa. Imagina el átomo como una masa positiva con electrones incrustados, como pasas en un bizcocho.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelos de Dalton y de Thomson">
                    <defs>
                      <radialGradient id="fq2-16-dalton" cx="34%" cy="28%" r="70%">
                        <stop offset="0%" stopColor="#eef2f7" />
                        <stop offset="35%" stopColor="#b8c4d0" />
                        <stop offset="75%" stopColor="#7e8fa3" />
                        <stop offset="100%" stopColor="#526275" />
                      </radialGradient>
                      <radialGradient id="fq2-16-thomson" cx="34%" cy="28%" r="72%">
                        <stop offset="0%" stopColor="#fff1e8" />
                        <stop offset="45%" stopColor="#f7c7ae" />
                        <stop offset="82%" stopColor="#e69974" />
                        <stop offset="100%" stopColor="#cf754c" />
                      </radialGradient>
                      <radialGradient id="fq2-16-elec" cx="32%" cy="28%" r="70%">
                        <stop offset="0%" stopColor="#7cb5ff" />
                        <stop offset="45%" stopColor={C.curve} />
                        <stop offset="100%" stopColor="#103475" />
                      </radialGradient>
                    </defs>

                    {/* Dalton (1803) */}
                    <ellipse cx={122} cy={214} rx={48} ry={7.5} fill={C.ink} opacity={0.11} />
                    <circle cx={122} cy={134} r={66} fill="url(#fq2-16-dalton)" stroke={C.ink} strokeWidth={2} />
                    <path d="M 76,104 A 52,52 0 0,1 114,78" fill="none" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />
                    <circle cx={124} cy={76} r={2} fill="#ffffff" opacity={0.5} />
                    <path d="M 164,170 A 54,54 0 0,1 128,190" fill="none" stroke="#e2e8f0" strokeWidth={1.6} strokeLinecap="round" opacity={0.35} />
                    <text x={122} y={244} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                      Dalton (1803)
                    </text>
                    <text x={122} y={266} textAnchor="middle" fontSize={13} fill={C.muted}>
                      esfera maciza
                    </text>
                    <text x={122} y={283} textAnchor="middle" fontSize={13} fill={C.muted}>
                      e indivisible
                    </text>

                    {/* Transición */}
                    <g opacity={beat >= 1 ? 1 : 0}>
                      <line x1={206} x2={267} y1={134} y2={134} stroke={C.muted} strokeWidth={1.8} strokeLinecap="round" />
                      <path d={arrowHeadPath(206, 134, 274, 134, 9)} fill={C.muted} />
                      <text x={240} y={120} textAnchor="middle" fontSize={12.5} fill={C.curve}>
                        {hsub("descubre e⁻")}
                      </text>
                    </g>

                    {/* Thomson (1897) */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <ellipse cx={358} cy={214} rx={48} ry={7.5} fill={C.derivative} opacity={0.11} />
                      <circle cx={358} cy={134} r={66} fill="url(#fq2-16-thomson)" stroke={C.derivative} strokeWidth={2} />
                      <path d="M 312,104 A 52,52 0 0,1 350,78" fill="none" stroke="#ffffff" strokeWidth={3.2} strokeLinecap="round" opacity={0.5} />
                      {THOMSON_PLUS.map(([x, y], i) => (
                        <path
                          key={`p-${i}`}
                          d={`M${x - 4.5},${y} H${x + 4.5} M${x},${y - 4.5} V${y + 4.5}`}
                          stroke={C.derivative}
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          opacity={0.78}
                        />
                      ))}
                      {THOMSON_ELECTRONS.map(([x, y], i) => (
                        <g key={`e-${i}`}>
                          <circle cx={x + 1.5} cy={y + 2} r={10} fill="#7c2d12" opacity={0.18} />
                          <circle cx={x} cy={y} r={10} fill="url(#fq2-16-elec)" stroke="#123a7a" strokeWidth={1.2} />
                          <circle cx={x - 3.2} cy={y - 3.5} r={2} fill="#ffffff" opacity={0.55} />
                          <line x1={x - 4.5} x2={x + 4.5} y1={y} y2={y} stroke="#fffef7" strokeWidth={2} strokeLinecap="round" />
                        </g>
                      ))}
                      <text x={358} y={244} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                        Thomson (1897)
                      </text>
                      <text x={358} y={266} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        masa positiva (+)
                      </text>
                      <text x={358} y={283} textAnchor="middle" fontSize={13} fill={C.curve}>
                        con electrones (−)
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
              <PageHeading eyebrow="Explicar; disparar contra el oro">El experimento de Rutherford</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Rutherford</strong> (1911) disparó partículas alfa (<strong>positivas, +</strong>) contra una lámina finísima de oro. Casi todas la atravesaron sin desviarse: el átomo es casi todo <strong>espacio vacío</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero unas pocas se <strong>desviaban</strong> al pasar cerca de algo, y alguna <strong>rebotaba</strong> hacia atrás.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Conclusión:</strong> en el centro hay un <strong>núcleo</strong> diminuto, pesado y <strong>positivo (+)</strong>. Como dos cargas positivas se repelen, las partículas que pasan lejos siguen rectas, las que rozan el núcleo se desvían y la que choca de frente rebota.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas alfa contra una lámina de oro">
                    <defs>
                      <linearGradient id="fq2-16-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f6d876" />
                        <stop offset="50%" stopColor="#e2b23c" />
                        <stop offset="100%" stopColor="#c79115" />
                      </linearGradient>
                      <radialGradient id="fq2-16-nuc" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#fca5a5" />
                        <stop offset="50%" stopColor="#dc2626" />
                        <stop offset="100%" stopColor="#7f1d1d" />
                      </radialGradient>
                    </defs>

                    <text x={84} y={24} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                      partículas α (+)
                    </text>
                    <text x={240} y={24} textAnchor="middle" fontSize={13} fontWeight={600} fill="#9a6b00">
                      lámina de oro
                    </text>

                    <rect x={233} y={36} width={14} height={240} rx={3} fill="url(#fq2-16-gold)" opacity={0.38} stroke="#c79115" strokeWidth={1.2} />

                    {beat >= 2 && (
                      <g>
                        <circle cx={240} cy={160} r={114} fill={`${C.curve}0a`} stroke={C.curve} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />
                        <text x={186} y={84} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          espacio vacío
                        </text>
                        {RUTH_ELECTRONS.map(([x, y], i) => (
                          <g key={`re-${i}`}>
                            <circle cx={x} cy={y} r={5.5} fill={C.curve} />
                            <line x1={x - 2.6} x2={x + 2.6} y1={y} y2={y} stroke="#fffef7" strokeWidth={1.4} strokeLinecap="round" />
                          </g>
                        ))}
                        <text x={150} y={246} textAnchor="middle" fontSize={11.5} fill={C.curve}>
                          {hsub("e⁻")}
                        </text>
                      </g>
                    )}

                    {[58, 112, 160, 208, 264].map((y) => {
                      const isCenter = y === 160;
                      const isUpperNear = y === 112;
                      const isLowerNear = y === 208;
                      const isOuter = y === 58 || y === 264;
                      const bounce = isCenter && beat >= 1;
                      const beamColor = bounce ? "#b91c1c" : C.derivative;

                      return (
                        <g key={y}>
                          <circle cx={34} cy={y} r={6} fill={C.derivative} />
                          <path d={`M31,${y} H37 M34,${y - 3} V${y + 3}`} stroke="#fffef7" strokeWidth={1.4} strokeLinecap="round" />
                          <path d={arrowHeadPath(95, y, 122, y, 7.5)} fill={beamColor} />

                          {bounce ? (
                            <>
                              <line x1={42} x2={226} y1={y} y2={y} stroke="#b91c1c" strokeWidth={1.9} />
                              <path d="M 226,160 Q 190,164 78,180" stroke="#b91c1c" strokeWidth={1.9} strokeDasharray="5 4" fill="none" />
                              <path d={arrowHeadPath(120, 174, 71, 181, 8)} fill="#b91c1c" />
                              <text x={134} y={196} textAnchor="middle" fontSize={12} fontWeight={600} fill="#b91c1c">
                                rebota
                              </text>
                            </>
                          ) : isUpperNear && beat >= 1 ? (
                            <>
                              <path d="M 42,112 L 208,112 Q 242,112 272,104 L 376,82" stroke={C.derivative} strokeWidth={1.8} fill="none" />
                              <path d={arrowHeadPath(272, 104, 382, 81, 8)} fill={C.derivative} />
                              <text x={390} y={85} fontSize={12} fill={C.derivative}>
                                se desvía
                              </text>
                            </>
                          ) : isLowerNear && beat >= 1 ? (
                            <>
                              <path d="M 42,208 L 208,208 Q 242,208 272,216 L 376,238" stroke={C.derivative} strokeWidth={1.8} fill="none" />
                              <path d={arrowHeadPath(272, 216, 382, 239, 8)} fill={C.derivative} />
                              <text x={390} y={243} fontSize={12} fill={C.derivative}>
                                se desvía
                              </text>
                            </>
                          ) : (
                            <>
                              <line x1={42} x2={376} y1={y} y2={y} stroke={C.derivative} strokeWidth={1.7} />
                              <path d={arrowHeadPath(358, y, 382, y, 8)} fill={C.derivative} />
                              {isOuter && (
                                <text x={390} y={y + 4} fontSize={12} fill={C.muted}>
                                  sigue recta
                                </text>
                              )}
                            </>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 2 && (
                      <g>
                        <circle cx={240} cy={160} r={22} fill="#dc2626" opacity={0.12} />
                        <circle cx={240} cy={160} r={17} fill="none" stroke="#dc2626" strokeWidth={1} strokeDasharray="2 3" opacity={0.45} />
                        <circle cx={240} cy={160} r={10.5} fill="url(#fq2-16-nuc)" stroke="#7f1d1d" strokeWidth={1.3} />
                        <path d="M235.5,160 H244.5 M240,155.5 V164.5" stroke="#fffef7" strokeWidth={2} strokeLinecap="round" />
                        <line x1={255} x2={270} y1={160} y2={160} stroke="#b91c1c" strokeWidth={1.3} />
                        <text x={275} y={157} textAnchor="start" fontSize={13.5} fontWeight={700} fill="#b91c1c">
                          núcleo (+)
                        </text>
                        <text x={275} y={173} textAnchor="start" fontSize={12} fill={C.muted}>
                          repele las α (+)
                        </text>
                        <text x={240} y={297} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#b91c1c">
                          El núcleo (+) repele a las partículas α (+):
                        </text>
                        <text x={240} y={313} textAnchor="middle" fontSize={12} fill={C.ink}>
                          si pasan lejos siguen rectas; si pasan cerca se desvían; de frente rebotan.
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; capas de electrones">Bohr y el modelo actual</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Bohr (1913):</strong> los electrones se distribuyen en órbitas o capas alrededor del núcleo. Cada capa tiene una energía y una capacidad máxima: 2 electrones en la primera y 8 en la segunda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>El modelo actual</strong> describe los electrones mediante orbitales: regiones donde existe una mayor probabilidad de encontrarlos.</p>
                    <Note tone="blue">Aunque es una representación simplificada, el modelo de capas nos ayuda a visualizar cómo se distribuyen los electrones y a entender la organización de la tabla periódica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat ? "Oxígeno en capas y nube de probabilidad electrónica esquemática" : "Oxígeno con dos electrones en la primera capa y seis en la segunda"}>
                    <text x={240} y={28} textAnchor="middle" fill={C.ink} fontSize={18} fontWeight={700}>Oxígeno · 8 electrones</text>
                    <g transform={`translate(${beat ? 121 : 240} 153)`}>
                      <Atom cx={0} cy={0} protons={8} neutrons={8} electrons={8} scale={1.12} />
                      <text y={121} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>Modelo de capas</text>
                      <text y={142} textAnchor="middle" fontSize={14} fill={C.ink}>2 en la primera · 6 en la segunda</text>
                    </g>
                    {beat >= 1 && (
                      <g transform="translate(359 153)">
                        <path d="M-119 -95 V138" stroke={C.muted} opacity={0.3} />
                        {Array.from({ length: 720 }, (_, i) => {
                          const angle = i * 2.39996;
                          const r = 99 * Math.pow(((i * 331) % 721) / 721, 0.79);
                          return <circle key={i} cx={Math.cos(angle) * r} cy={Math.sin(angle) * r} r={1.7} fill={C.curve} opacity={0.78 - r / 155} />;
                        })}
                        <circle r={5} fill={C.derivative} stroke="#fff" />
                        <text y={121} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>Modelo actual</text>
                        <text y={142} textAnchor="middle" fontSize={14} fill={C.ink}>Más puntos, mayor probabilidad</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca el núcleo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cuatro partículas atraviesan la lámina y una rebota. ¿Dónde está el núcleo del átomo de oro?</p>
                <p className="nb-caption">Arrastra el núcleo (punto morado) arriba o abajo, a la altura de uno de los haces.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar el núcleo según las trayectorias">
                  <defs>
                    <linearGradient id="fq2-16-gold-reto" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f6d876" />
                      <stop offset="50%" stopColor="#e2b23c" />
                      <stop offset="100%" stopColor="#c79115" />
                    </linearGradient>
                  </defs>
                  <text x={240} y={26} textAnchor="middle" fontSize={13} fill="#9a6b00">
                    lámina de oro
                  </text>
                  <rect x={234} y={40} width={12} height={240} rx={3} fill="url(#fq2-16-gold-reto)" opacity={0.45} stroke="#c79115" strokeWidth={1.2} />
                  {BEAMS.map((y) => {
                    const isHit = y === HIT;
                    const color = isHit ? "#b91c1c" : C.derivative;
                    return (
                      <g key={y}>
                        <circle cx={34} cy={y} r={5.5} fill={C.derivative} />
                        <path d={`M31.5,${y} H36.5 M34,${y - 2.5} V${y + 2.5}`} stroke="#fffef7" strokeWidth={1.4} strokeLinecap="round" />
                        <line x1={40} x2={isHit ? 234 : 444} y1={y} y2={y} stroke={color} strokeWidth={1.7} />
                        <path d={arrowHeadPath(95, y, 122, y, 7.5)} fill={color} />
                        {isHit ? (
                          <>
                            <path d="M 234,200 Q 190,202 76,220" stroke="#b91c1c" strokeWidth={1.8} strokeDasharray="5 4" fill="none" />
                            <path d={arrowHeadPath(120, 213, 69, 221, 8)} fill="#b91c1c" />
                            <text x={132} y={232} textAnchor="middle" fontSize={11.5} fill="#b91c1c">
                              rebota
                            </text>
                          </>
                        ) : (
                          <path d={arrowHeadPath(425, y, 450, y, 8)} fill={C.derivative} />
                        )}
                      </g>
                    );
                  })}
                  <DraggablePoint
                    x={240}
                    y={state.y}
                    label={`Núcleo a la altura del haz ${BEAMS.indexOf(state.y) + 1}`}
                    color={solved ? C.tangent : C.point}
                    step={40}
                    onMove={(_, my) => {
                      const y = BEAMS.reduce((best, b) => (Math.abs(b - my) < Math.abs(best - my) ? b : best), BEAMS[0]!);
                      setState((s) => (s.y === y ? s : { y, checked: false }));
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
