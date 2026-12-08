"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round } from "../naturales-1eso/solidos";

const GLOBO_SRC = "/lesson/notebook/cuerpos-2eso/globo-terraqueo.png";

function GloboFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 6} r={24} fill={`${C.curve}20`} stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x - 10},${y - 18} Q${x + 2},${y - 14} ${x - 2},${y - 4} Q${x - 12},${y + 2} ${x - 14},${y - 10} Z`} fill={`${C.tangent}44`} />
      <path d={`M${x + 6},${y - 12} Q${x + 16},${y - 6} ${x + 12},${y + 8} Q${x + 4},${y + 4} ${x + 6},${y - 12} Z`} fill={`${C.tangent}44`} />
      <path d={`M${x - 4},${y - 34} A28,28 0 0 1 ${x - 4},${y + 22}`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} y1={y + 22} x2={x} y2={y + 32} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x - 14} y1={y + 32} x2={x + 14} y2={y + 32} stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

const MIN_R = 10;
const MAX_R = 24;
const MIN_H = 1;
const MAX_H = 10;

type State = { radius: number; h: number; checked: boolean };
const INITIAL: State = { radius: 14, h: 5, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    radius: Math.round(num(s.radius, INITIAL.radius, MIN_R, MAX_R)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/** Reto: esfera terrestre de R = 20 cm (superficie ≈ 5 024 cm²) y casquete polar de h = 2 cm (≈ 251,2 cm²). */
export function checkSphereCap(radius: number, h: number) {
  const aSphere = Number((4 * 3.14 * radius * radius).toFixed(2));
  const aCap = Number((2 * 3.14 * radius * h).toFixed(2));
  if (radius !== 20) {
    return {
      ok: false,
      message: `Con radio R = ${es(radius)} cm, la superficie total de la esfera es ≈ ${es(aSphere)} cm², y debe ser ≈ 5024 cm² (R = 20 cm).`,
    };
  }
  if (h !== 2) {
    return {
      ok: false,
      message: `La esfera ya tiene radio R = 20 cm, pero un casquete de altura h = ${es(h)} cm mide ≈ ${es(aCap)} cm², y debe medir ≈ 251,2 cm².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con R = 20 cm y casquete polar de altura h = 2 cm, la esfera mide ≈ 5024 cm² y el casquete ≈ 251,2 cm².",
  };
}

const SCALE = 5.2;
const CX = 244;
const CY = 162;

export default function E54Esferas() {
  const [state, setState] = useNotebookState("n2e-54", INITIAL, validate);
  const result = state.checked ? checkSphereCap(state.radius, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La esfera y su cilindro",
      beats: 3,
      tutor: {
        say: ["La esfera nace al girar un semicírculo sobre su diámetro y encaja en un cilindro de radio R y altura 2R."],
        doubts: [
          {
            id: "desarrollo",
            label: "¿Por qué no tiene desarrollo plano?",
            message: "Porque su superficie es curva en todas direcciones: no se puede extender en un plano sin deformarla, igual que ocurre en los mapamundis.",
          },
        ],
      },
    },
    {
      title: "Superficie de la esfera",
      beats: 3,
      tutor: {
        say: ["Arquímedes demostró que la esfera tiene exactamente el mismo área que el lateral del cilindro que la envuelve."],
        doubts: [
          {
            id: "formula",
            label: "¿De dónde sale 4πR²?",
            message: "El cilindro envolvente tiene radio R y altura 2R, así que su área lateral es 2πR · (2R) = 4πR².",
          },
        ],
      },
    },
    {
      title: "Casquetes y zonas esféricas",
      beats: 3,
      tutor: {
        say: ["Cualquier casquete o zona de altura h tiene la misma área que una franja de altura h del cilindro tangente: 2πRh."],
        doubts: [
          {
            id: "diferencia",
            label: "¿En qué se distinguen casquete y zona?",
            message: "El casquete es la parte superior (o inferior) cortada por un plano; la zona es la franja entre dos planos paralelos.",
          },
        ],
      },
    },
    {
      title: "Reto: esfera terrestre escolar",
      done: solved,
      tutor: {
        say: ["Arrastra R para conseguir una esfera de área ≈ 5024 cm² y ajusta H hasta un casquete de ≈ 251,2 cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De 4 · 3,14 · R² = 5024 sale R² = 400 → R = 20 cm. Luego 2 · 3,14 · 20 · h = 251,2 te da h = 2 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-54"
      title="Esferas"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · semicírculo que gira">La esfera y su cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al girar un <strong>semicírculo</strong> alrededor de su diámetro se genera una{" "}
                    <strong>esfera</strong> de radio <strong>R</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      La superficie esférica no tiene desarrollo plano: no puede extenderse sin deformarse.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Cabe exactamente dentro de un <strong>cilindro tangente</strong> de radio R y altura{" "}
                      <strong>2R</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Semicírculo girando para generar una esfera dentro de un cilindro">
                    <Sketch
                      src={GLOBO_SRC}
                      x={74}
                      y={76}
                      w={72}
                      h={84}
                      fallback={<GloboFallback x={74} y={76} />}
                    />
                    <line x1={276} y1={42} x2={276} y2={278} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <path d="M276,72 A88,88 0 0 1 276,248 Z" fill={`${C.secant}40`} stroke={C.secant} strokeWidth={2} />
                    {beat >= 1 && <Round kind="esfera" cx={276} cy={248} r={88} h={0} color={C.curve} />}

                    {beat >= 2 && (
                      <g>
                        <rect x={188} y={72} width={176} height={176} fill="none" stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                        <ellipse cx={276} cy={72} rx={88} ry={30} fill="none" stroke={C.point} strokeWidth={1.6} />
                        <ellipse cx={276} cy={248} rx={88} ry={30} fill="none" stroke={C.point} strokeWidth={1.6} />
                        <text x={378} y={165} fontSize={14} fontWeight={600} fill={C.point}>
                          2R
                        </text>
                      </g>
                    )}

                    <line x1={276} y1={160} x2={364} y2={160} stroke={C.secant} strokeWidth={2.2} />
                    <text x={320} y={152} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                      R
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · teorema de Arquímedes">Superficie de la esfera</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Arquímedes descubrió que la superficie de la esfera coincide con el área lateral del cilindro que la envuelve.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Ese lateral es un rectángulo de 2πR por 2R. Equivale a cuatro círculos de radio R:</p>
                    <Formula tex="A = 2\pi R \cdot 2R = 4\pi R^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para R = 5 cm (con π ≈ 3,14):</p>
                    <Formula tex="A \approx 4 \cdot 3{,}14 \cdot 5^2 = 314\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Proyección de la esfera sobre el cilindro envolvente: 4πR²">
                    {/* Lateral del cilindro envolvente (lo que mide lo mismo que la esfera) */}
                    <rect x={66} y={74} width={176} height={176} fill={`${C.point}1a`} stroke={C.point} strokeWidth={1.6} strokeDasharray="5 4" />
                    <Round kind="esfera" cx={154} cy={250} r={88} h={0} color={C.curve} />
                    <text x={154} y={276} textAnchor="middle" fontSize={13} fill={C.point}>
                      lateral = 2πR · 2R
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={360} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          4 círculos de radio R
                        </text>
                        {(
                          [
                            [326, 126],
                            [394, 126],
                            [326, 196],
                            [394, 196],
                          ] as const
                        ).map(([cx, cy], idx) => (
                          <g key={idx}>
                            <circle cx={cx} cy={cy} r={30} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={2} />
                            {beat >= 2 && (
                              <text x={cx} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                                78,5
                              </text>
                            )}
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={360} y={256} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        4 · 78,5 = 314 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · misma altura en el cilindro">Casquetes y zonas esféricas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>casquete</strong> de altura <strong>h</strong> (la esfera cortada por un plano) mide lo mismo que la franja de
                    altura h del cilindro tangente:
                  </p>
                  <Formula tex="A = 2\pi R h" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Lo mismo vale para una <strong>zona esférica</strong>: la franja entre dos planos paralelos separados h.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Una cúpula de altura h = 4 m en una esfera de radio R = 9 m (con π ≈ 3,14):</p>
                    <Formula tex="A \approx 2 \cdot 3{,}14 \cdot 9 \cdot 4 = 226{,}08\text{ m}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Casquete esférico superior y zona esférica proyectados en el cilindro">
                    {/* Casquete a la izquierda */}
                    <Round kind="esfera" cx={136} cy={244} r={82} h={0} color={C.curve} />
                    <rect x={54} y={80} width={164} height={164} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                    <path d="M69.5,114 A82,82 0 0 1 202.5,114 Z" fill={`${C.secant}45`} stroke={C.secant} strokeWidth={2} />
                    <rect x={54} y={80} width={164} height={34} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={1.4} />
                    <text x={228} y={101} fontSize={13} fontWeight={600} fill={C.secant}>
                      h
                    </text>
                    <text x={136} y={274} textAnchor="middle" fontSize={13} fill={C.secant}>
                      casquete
                    </text>

                    {/* Zona esférica a la derecha */}
                    {beat >= 1 && (
                      <g>
                        <Round kind="esfera" cx={352} cy={244} r={82} h={0} color={C.curve} />
                        <rect x={270} y={80} width={164} height={164} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                        <rect x={270} y={132} width={164} height={42} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.5} />
                        <line x1={276} y1={132} x2={428} y2={132} stroke={C.tangent} strokeWidth={2} />
                        <line x1={272} y1={174} x2={432} y2={174} stroke={C.tangent} strokeWidth={2} />
                        <text x={444} y={157} fontSize={13} fontWeight={600} fill={C.tangent}>
                          h
                        </text>
                        <text x={352} y={274} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          zona esférica
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={306} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        cúpula: R = 9 m, h = 4 m → ≈ 226,08 m²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { radius, h } = state;
        const rPx = radius * SCALE;
        const hPx = h * SCALE;
        const topY = CY - rPx;
        const cutY = topY + hPx;
        const dyCenter = radius - h;
        const halfChord = Math.sqrt(Math.max(0, radius * radius - dyCenter * dyCenter)) * SCALE;
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Esfera terrestre escolar</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye una esfera terrestre (con <strong>π ≈ 3,14</strong>) cuya{" "}
                  <strong>superficie total sea ≈ 5024 cm²</strong> y cuyo <strong>casquete polar</strong> mida{" "}
                  <strong>≈ 251,2 cm²</strong>. Arrastra <strong>R</strong> para fijar el radio y{" "}
                  <strong>H</strong> para la altura del casquete.
                </p>
                <Note tone="blue">Cada paso mueve 1 cm en el radio R o en la altura h del casquete.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: esfera y casquete polar con radio y altura ajustables">
                  <g pointerEvents="none">
                    {/* Cilindro envolvente de referencia */}
                    <rect
                      x={CX - rPx}
                      y={CY - rPx}
                      width={2 * rPx}
                      height={2 * rPx}
                      fill="none"
                      stroke={C.muted}
                      strokeWidth={1.2}
                      strokeDasharray="4 4"
                    />
                    {/* Esfera */}
                    <circle cx={CX} cy={CY} r={rPx} fill={`${col}14`} stroke={col} strokeWidth={2.2} />
                    <path d={`M${CX - rPx},${CY} A${rPx},${rPx * 0.32} 0 0 0 ${CX + rPx},${CY}`} fill="none" stroke={col} strokeWidth={1.3} />
                    <path d={`M${CX - rPx},${CY} A${rPx},${rPx * 0.32} 0 0 1 ${CX + rPx},${CY}`} fill="none" stroke={col} strokeWidth={1} strokeDasharray="4 4" strokeOpacity={0.55} />

                    {/* Casquete polar sombreado */}
                    <path
                      d={`M${CX - halfChord},${cutY} A${rPx},${rPx} 0 0 1 ${CX + halfChord},${cutY} A${halfChord},${Math.max(2, halfChord * 0.25)} 0 0 1 ${CX - halfChord},${cutY} Z`}
                      fill={`${C.secant}44`}
                      stroke={C.secant}
                      strokeWidth={1.8}
                    />
                    {/* Franja proyectada en el cilindro */}
                    <rect x={CX - rPx} y={topY} width={2 * rPx} height={hPx} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.3} />

                    {/* Eje vertical y radio */}
                    <line x1={CX} y1={topY - 8} x2={CX} y2={CY + rPx + 8} stroke={C.ink} strokeOpacity={0.35} strokeDasharray="4 4" />
                    <line x1={CX} y1={CY} x2={CX + rPx} y2={CY} stroke={C.point} strokeWidth={2.2} />

                    {/* Cota de h fuera a la izquierda */}
                    <path d={`M${CX - rPx - 6},${topY} H${CX - rPx - 12} V${cutY} H${CX - rPx - 6}`} fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={CX - rPx - 18} y={(topY + cutY) / 2 + 4} textAnchor="end" fontSize={14} fontWeight={600} fill={C.secant}>
                      h = {es(h)} cm
                    </text>

                    {/* Cota de R fuera a la derecha */}
                    <text x={CX + rPx + 18} y={CY + 5} fontSize={14} fontWeight={600} fill={C.point}>
                      R = {es(radius)} cm
                    </text>
                  </g>

                  <DraggablePoint
                    x={CX + rPx}
                    y={CY}
                    label="Radio R"
                    color={solved ? C.tangent : C.point}
                    step={SCALE}
                    onMove={(mx) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round((mx - CX) / SCALE)));
                      setState((s) => ({ ...s, radius: nextR, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={CX}
                    y={cutY}
                    label="Altura h del casquete"
                    color={solved ? C.tangent : C.secant}
                    step={SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round((my - topY) / SCALE)));
                      setState((s) => ({ ...s, h: nextH, checked: false }));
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
