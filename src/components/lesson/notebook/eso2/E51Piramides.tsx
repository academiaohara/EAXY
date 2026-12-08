"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { regular } from "../naturales-1eso/geo";
import { Solid } from "../naturales-1eso/solidos";

const TIENDA_SRC = "/lesson/notebook/cuerpos-2eso/tienda-piramidal.png";

function TiendaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon points={`${x},${y - 28} ${x - 28},${y + 20} ${x + 14},${y + 24}`} fill={`${C.secant}26`} stroke={C.ink} strokeWidth={1.6} />
      <polygon points={`${x},${y - 28} ${x + 14},${y + 24} ${x + 32},${y + 10}`} fill={`${C.curve}1e`} stroke={C.ink} strokeWidth={1.6} />
      <polygon points={`${x - 10},${y + 22} ${x - 2},${y - 2} ${x + 6},${y + 23}`} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

const MIN_HALF = 2;
const MAX_HALF = 8;
const MIN_H = 3;
const MAX_H = 15;

type State = { halfSide: number; h: number; checked: boolean };
const INITIAL: State = { halfSide: 3, h: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    halfSide: Math.round(num(s.halfSide, INITIAL.halfSide, MIN_HALF, MAX_HALF)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/** Reto: pirámide cuadrangular regular con base 100 cm² (lado 10 cm, a′ = 5 cm) y apotema 13 cm (h = 12 cm). */
export function checkPyramidArea(halfSide: number, h: number) {
  const side = 2 * halfSide;
  const baseArea = side * side;
  const apothem = Math.hypot(h, halfSide);
  if (halfSide !== 5) {
    return {
      ok: false,
      message: `Con lado l = ${es(side)} cm (a′ = ${es(halfSide)} cm), la base cuadrada mide ${es(baseArea)} cm², y debe medir 100 cm².`,
    };
  }
  if (h !== 12) {
    const apTxt = Number.isInteger(apothem) ? `= ${es(apothem)}` : `≈ ${es(apothem, 2)}`;
    return {
      ok: false,
      message: `La base ya mide 100 cm² (a′ = 5 cm), pero con altura h = ${es(h)} cm la apotema de la pirámide vale a ${apTxt} cm, y debe ser 13 cm.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con lado 10 cm (a′ = 5 cm) y altura 12 cm, la apotema es √(12² + 5²) = 13 cm, el área lateral 260 cm² y el total 360 cm².",
  };
}

const SCALE = 11;
const CX = 250;
const CY = 250;

export default function E51Piramides() {
  const [state, setState] = useNotebookState("n2e-51", INITIAL, validate);
  const result = state.checked ? checkPyramidArea(state.halfSide, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Altura y dos apotemas",
      beats: 3,
      tutor: {
        say: ["La altura h baja al centro de la base; la apotema a baja por la cara lateral hasta un lado."],
        doubts: [
          {
            id: "diferencia",
            label: "¿Por qué hay dos apotemas?",
            message: "a′ es la apotema del polígono de la base (en un cuadrado de lado l vale l/2); a es la altura de cada triángulo lateral.",
          },
        ],
      },
    },
    {
      title: "Superficie de una pirámide regular",
      beats: 3,
      tutor: {
        say: ["Al abrirla salen una sola base y n triángulos iguales de base l y altura a."],
        doubts: [
          {
            id: "una-base",
            label: "¿Por qué no se suma 2A_base?",
            message: "Porque la pirámide termina en una cúspide: solo tiene una base, a diferencia del prisma.",
          },
        ],
      },
    },
    {
      title: "La pirámide de Keops",
      beats: 3,
      tutor: {
        say: ["Cuando faltan datos de la cara lateral, halla primero la apotema con Pitágoras."],
        doubts: [
          {
            id: "redondeo",
            label: "¿Por qué lleva el símbolo ≈?",
            message: "√34 541 no es exacta (185,85…), así que al aproximar a 186 m el resultado también es aproximado.",
          },
        ],
      },
    },
    {
      title: "Reto: pirámide de 360 cm²",
      done: solved,
      tutor: {
        say: ["Fija primero la base de 100 cm² arrastrando M y después sube la cúspide H hasta que la apotema sea 13 cm."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Un cuadrado de área 100 cm² tiene lado 10 cm, luego a′ = 5 cm. Con a = 13 cm, h = √(13² − 5²) = 12 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-51"
      title="Área de pirámides"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · elementos y Pitágoras">Altura y dos apotemas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una pirámide regular, la <strong>altura h</strong> va de la cúspide al centro de la base, y la{" "}
                    <strong>apotema de la pirámide a</strong> baja por la cara lateral al punto medio de un lado.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Desde el centro de la base hasta ese punto medio va la <strong>apotema de la base a′</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las tres forman un triángulo rectángulo interior de hipotenusa a:</p>
                    <Formula tex="a = \sqrt{h^2 + a'^2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide regular con altura h, apotema de la base a prima y apotema lateral a">
                    <Sketch
                      src={TIENDA_SRC}
                      x={74}
                      y={74}
                      w={80}
                      h={76}
                      fallback={<TiendaFallback x={74} y={74} />}
                    />
                    <Solid kind="piramide" n={4} cx={274} cy={246} r={126} h={184} color={C.curve} />
                    {/* Altura h */}
                    <line x1={274} y1={62} x2={274} y2={246} stroke={C.secant} strokeWidth={2.2} strokeDasharray="5 4" />
                    <text x={262} y={162} textAnchor="end" fontSize={15} fontWeight={600} fill={C.secant}>
                      h
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={274} y1={246} x2={363} y2={246} stroke={C.point} strokeWidth={2.4} />
                        <rect x={274} y={234} width={12} height={12} fill="none" stroke={C.point} strokeWidth={1.4} />
                        <text x={318} y={266} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          a′
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <polygon points="274,62 274,246 363,246" fill={`${C.tangent}20`} />
                        <line x1={274} y1={62} x2={363} y2={246} stroke={C.tangent} strokeWidth={2.6} />
                        <text x={334} y={148} fontSize={16} fontWeight={700} fill={C.tangent}>
                          a
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const base = regular(4, 240, 160, 62);
          return (
            <>
              <PageHeading eyebrow="Explicar · una sola base">Superficie de una pirámide regular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La base es un único polígono regular de perímetro{" "}
                    <strong>
                      P<sub>base</sub>
                    </strong>
                    .
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sus n caras laterales son triángulos iguales de base l y altura a. Juntas suman:
                    </p>
                    <Formula tex="A_{\text{lat}} = n \cdot \dfrac{l \cdot a}{2} = \dfrac{P_{\text{base}} \cdot a}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para el área total se añade una sola base:</p>
                    <Formula tex="A_{\text{total}} = A_{\text{lat}} + A_{\text{base}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo plano de una pirámide cuadrangular">
                    <path d={`M${base.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.secant}30`} stroke={C.secant} strokeWidth={2.2} />
                    <text x={240} y={165} textAnchor="middle" fontSize={13} fill={C.secant}>
                      1 base
                    </text>

                    {beat >= 1 &&
                      base.map((p, k) => {
                        const q = base[(k + 1) % 4]!;
                        const mx = (p[0] + q[0]) / 2 - 240;
                        const my = (p[1] + q[1]) / 2 - 160;
                        const len = Math.hypot(mx, my);
                        const tip: [number, number] = [
                          Math.round(240 + (mx / len) * (len + 90)),
                          Math.round(160 + (my / len) * (len + 90)),
                        ];
                        return (
                          <g key={k}>
                            <path
                              d={`M${p.join(",")} L${q.join(",")} L${tip.join(",")} Z`}
                              fill={`${C.curve}1e`}
                              stroke={C.curve}
                              strokeWidth={2}
                            />
                            {k === 0 && (
                              <>
                                <line
                                  x1={(p[0] + q[0]) / 2}
                                  y1={(p[1] + q[1]) / 2}
                                  x2={tip[0]}
                                  y2={tip[1]}
                                  stroke={C.tangent}
                                  strokeWidth={2}
                                  strokeDasharray="4 4"
                                />
                                <text x={((p[0] + q[0]) / 2 + tip[0]) / 2} y={tip[1] - 8} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                                  a
                                </text>
                              </>
                            )}
                          </g>
                        );
                      })}
                    {beat >= 2 && (
                      <text x={24} y={44} fontSize={14} fontWeight={600} fill={C.ink}>
                        4 triángulos + 1 cuadrado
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
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">La pirámide de Keops</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La pirámide de Keops es cuadrangular regular: altura <strong>146 m</strong> y lado de la base{" "}
                    <strong>230 m</strong>. ¿Cuál es su superficie lateral?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Apotema de la base (mitad del lado):</p>
                    <Formula tex="a' = 230 : 2 = 115\text{ m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Apotema de la pirámide con Pitágoras:</p>
                    <Formula tex="a = \sqrt{146^2 + 115^2} = \sqrt{34\,541} \approx 186\text{ m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Superficie lateral:</p>
                    <Formula tex="A_{\text{lat}} \approx \dfrac{(4 \cdot 230) \cdot 186}{2} = 85\,560\text{ m}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corte vertical de la pirámide de Keops">
                    <polygon points="96,246 384,246 240,68" fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={2.2} />
                    <line x1={240} y1={68} x2={240} y2={246} stroke={C.curve} strokeWidth={2.2} strokeDasharray="5 4" />
                    <rect x={240} y={234} width={12} height={12} fill="none" stroke={C.curve} strokeWidth={1.4} />
                    <text x={228} y={210} textAnchor="end" fontSize={14} fill={C.curve}>
                      h = 146 m
                    </text>

                    <line x1={240} y1={246} x2={384} y2={246} stroke={C.point} strokeWidth={2.8} />
                    <text x={312} y={268} textAnchor="middle" fontSize={14} fill={C.point}>
                      a′ = 115 m
                    </text>
                    <text x={240} y={292} textAnchor="middle" fontSize={13} fill={C.muted}>
                      lado completo = 230 m
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={240} y1={68} x2={384} y2={246} stroke={C.tangent} strokeWidth={3} />
                        <text x={324} y={144} fontSize={15} fontWeight={600} fill={C.tangent}>
                          a ≈ 186 m
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={42} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                        4 · (230 · 186 / 2) = 85 560 m²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { halfSide, h } = state;
        const side = 2 * halfSide;
        const dx = halfSide * SCALE;
        const dy = halfSide * SCALE * 0.34;
        const skew = halfSide * SCALE * 0.28;
        const topY = CY - h * SCALE;
        const col = solved ? C.tangent : C.curve;

        // Vértices de la base cuadrada en perspectiva oblicua (punto medio lado derecho = (CX + dx, CY))
        const pFL: [number, number] = [CX - dx - skew, CY + dy];
        const pFR: [number, number] = [CX + dx - skew, CY + dy];
        const pBR: [number, number] = [CX + dx + skew, CY - dy];
        const pBL: [number, number] = [CX - dx + skew, CY - dy];
        const apex: [number, number] = [CX, topY];
        const midR: [number, number] = [CX + dx, CY];
        // Cota de la altura a la izquierda de toda la pirámide (nunca cruza aristas).
        const hDimX = pFL[0] - 14;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pirámide de 360 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye una pirámide cuadrangular regular cuya <strong>base mida 100 cm²</strong> y cuya{" "}
                  <strong>apotema lateral sea a = 13 cm</strong> (área total <strong>360 cm²</strong>). Arrastra{" "}
                  <strong>M</strong> para ajustar la base y <strong>H</strong> para la altura.
                </p>
                <Note tone="blue">Cada paso mueve 1 cm en a′ (mitad del lado) o en la altura h.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: pirámide cuadrangular con base y altura ajustables">
                  <g pointerEvents="none">
                    {/* Base */}
                    <polygon
                      points={`${pFL.join(",")} ${pFR.join(",")} ${pBR.join(",")} ${pBL.join(",")}`}
                      fill={`${col}18`}
                      stroke="none"
                    />
                    {/* Aristas ocultas de la base y lateral trasera */}
                    <line x1={pFL[0]} y1={pFL[1]} x2={pBL[0]} y2={pBL[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />
                    <line x1={pBL[0]} y1={pBL[1]} x2={pBR[0]} y2={pBR[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />
                    <line x1={pBL[0]} y1={pBL[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />

                    {/* Aristas visibles */}
                    <line x1={pFL[0]} y1={pFL[1]} x2={pFR[0]} y2={pFR[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFR[0]} y1={pFR[1]} x2={pBR[0]} y2={pBR[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFL[0]} y1={pFL[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFR[0]} y1={pFR[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pBR[0]} y1={pBR[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />

                    {/* Triángulo interior (h, a', a) */}
                    <polygon points={`${CX},${CY} ${midR[0]},${midR[1]} ${apex[0]},${apex[1]}`} fill={`${C.point}1c`} />
                    <line x1={CX} y1={CY} x2={apex[0]} y2={apex[1]} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                    <line x1={CX} y1={CY} x2={midR[0]} y2={midR[1]} stroke={C.point} strokeWidth={2.2} />
                    <line x1={apex[0]} y1={apex[1]} x2={midR[0]} y2={midR[1]} stroke={solved ? C.tangent : C.ink} strokeWidth={2.2} />
                    <rect x={CX} y={CY - 10} width={10} height={10} fill="none" stroke={C.point} strokeWidth={1.3} />

                    {/* Rótulos por fuera */}
                    <path d={`M${hDimX + 5},${CY} H${hDimX} V${topY} H${hDimX + 5}`} fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={hDimX - 8} y={(CY + topY) / 2 + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={C.secant}>
                      h = {es(h)} cm
                    </text>
                    <text x={CX + dx + 18} y={CY + 5} fontSize={14} fontWeight={600} fill={C.point}>
                      a′ = {es(halfSide)} cm
                    </text>
                    <text x={(pFL[0] + pFR[0]) / 2} y={pFL[1] + 24} textAnchor="middle" fontSize={14} fill={col}>
                      lado l = {es(side)} cm
                    </text>
                  </g>

                  <DraggablePoint
                    x={midR[0]}
                    y={midR[1]}
                    label="Punto medio M del lado"
                    color={solved ? C.tangent : C.point}
                    step={SCALE}
                    onMove={(mx) => {
                      const nextHalf = Math.max(MIN_HALF, Math.min(MAX_HALF, Math.round((mx - CX) / SCALE)));
                      setState((s) => ({ ...s, halfSide: nextHalf, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={apex[0]}
                    y={apex[1]}
                    label="Cúspide H"
                    color={solved ? C.tangent : C.secant}
                    step={SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round((CY - my) / SCALE)));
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
