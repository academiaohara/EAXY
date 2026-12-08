"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ESCALERA_SRC = "/lesson/notebook/pitagoras-semejanza-2eso/escalera.png";

function EscaleraFallback({
  x1,
  y1,
  x2,
  y2,
  color = "#92400e",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 6;
  const ny = (dx / len) * 6;
  const rungs = 6;
  return (
    <g>
      <line x1={x1 - nx} y1={y1 - ny} x2={x2 - nx} y2={y2 - ny} stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      {Array.from({ length: rungs }, (_, i) => {
        const t = (i + 1) / (rungs + 1);
        const rx = x1 + dx * t;
        const ry = y1 + dy * t;
        return (
          <line
            key={i}
            x1={rx - nx}
            y1={ry - ny}
            x2={rx + nx}
            y2={ry + ny}
            stroke={color}
            strokeWidth={2}
          />
        );
      })}
    </g>
  );
}

const LADDER_LEN = 5;
const MIN_D = 0.5;
const MAX_D = 4.5;
const snapD = (v: number) => Math.round(num(v, 4, MIN_D, MAX_D) * 2) / 2;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    d: snapD(s.d ?? INITIAL.d),
    checked: s.checked === true,
  };
};

export function checkLadderChallenge(d: number) {
  const h2 = LADDER_LEN * LADDER_LEN - d * d;
  const h = Math.sqrt(Math.max(0, h2));
  if (Math.abs(d - 3) <= 1e-6) {
    return {
      ok: true,
      message: "Conseguido: con el pie a 3 m, h² = 25 − 9 = 16 y la escalera llega justo a 4 m (3² + 4² = 5²).",
    };
  }
  if (d < 3) {
    return {
      ok: false,
      message: `Con d = ${es(d)} m, h² = 25 − ${es(d * d)} = ${es(h2)} y h ${plainRelation(h)} m: pasa de la ventana. Necesitas h² = 16, así que d² = 25 − 16. Aleja el pie.`,
    };
  }
  return {
    ok: false,
    message: `Con d = ${es(d)} m, h² = 25 − ${es(d * d)} = ${es(h2)} y h ${plainRelation(h)} m: no llega a la ventana. Necesitas h² = 16, así que d² = 25 − 16. Acerca el pie.`,
  };
}

function LadderDrawing({
  wallX,
  groundY,
  scale,
  d,
  h,
  color,
}: {
  wallX: number;
  groundY: number;
  scale: number;
  d: number;
  h: number;
  color?: string;
}) {
  const footX = wallX + d * scale;
  const topY = groundY - h * scale;
  const cx = (wallX + footX) / 2;
  const cy = (topY + groundY) / 2;
  const pxLen = Math.hypot(footX - wallX, groundY - topY);
  const angle = (Math.atan2(-(footX - wallX), groundY - topY) * 180) / Math.PI;
  return (
    <Sketch
      src={ESCALERA_SRC}
      x={cx}
      y={cy}
      w={26}
      h={pxLen}
      rotate={angle}
      fallback={<EscaleraFallback x1={wallX} y1={topY} x2={footX} y2={groundY} color={color} />}
    />
  );
}

export default function E42AplicacionesPitagoras() {
  const [state, setState] = useNotebookState("n2e-42", INITIAL, validate);
  const result = state.checked ? checkLadderChallenge(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Diagonal del rectángulo y lado del rombo",
      beats: 3,
      tutor: {
        say: ["Busca el ángulo recto oculto: en el rectángulo está en la esquina y en el rombo, en el cruce de las diagonales."],
        doubts: [
          {
            id: "rombo",
            label: "¿Por qué usamos la mitad de cada diagonal?",
            message: "Porque las diagonales de un rombo se cortan en su punto medio formando cuatro ángulos rectos.",
          },
        ],
      },
    },
    {
      title: "Altura de un triángulo y apotema",
      beats: 3,
      tutor: {
        say: ["La altura de un triángulo equilátero o isósceles divide la base en dos mitades iguales."],
        doubts: [
          {
            id: "hexagono",
            label: "¿Por qué vale lo mismo en el hexágono regular?",
            message: "Un hexágono regular se divide en 6 triángulos equiláteros de lado igual al del hexágono.",
          },
        ],
      },
    },
    {
      title: "Escalera apoyada en la pared",
      beats: 3,
      tutor: {
        say: ["La escalera es siempre la hipotenusa del triángulo rectángulo que forma con la pared y el suelo."],
        doubts: [
          {
            id: "error",
            label: "¿Por qué no es 2,5 − 1,5 = 1 m?",
            message: "Pitágoras relaciona cuadrados de lados, nunca las longitudes directamente.",
          },
        ],
      },
    },
    {
      title: "Reto: apoya la escalera a 4 m",
      done: solved,
      tutor: {
        say: ["La escalera mide siempre 5 m. Mueve su base hasta alcanzar la marca de 4 m en la pared."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Se cumple d² + 4² = 5², es decir, d² = 25 − 16 = 9.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-42"
      title="Aplicaciones de Pitágoras"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulos ocultos">
                Diagonal del rectángulo y lado del rombo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La diagonal de un rectángulo forma un triángulo rectángulo cuyos catetos son el largo y el ancho:
                  </p>
                  <Formula tex="d = \sqrt{8^2 + 6^2} = \sqrt{100} = 10" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      En un <strong>rombo</strong> de diagonales 16 cm y 12 cm, las diagonales se cortan en perpendicular por su mitad (8 y 6):
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El lado del rombo es la hipotenusa:</p>
                    <Formula tex="l = \sqrt{8^2 + 6^2} = \sqrt{100} = 10\text{ cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Triángulo rectángulo en la diagonal de un rectángulo y en las semidiagonales de un rombo"
                  >
                    {/* Rectángulo */}
                    <g>
                      <text x={115} y={40} textAnchor="middle" fontSize={14} fill={C.curve}>
                        Rectángulo 8 × 6
                      </text>
                      <rect
                        x={45}
                        y={66}
                        width={140}
                        height={105}
                        fill={`${C.curve}14`}
                        stroke={C.ink}
                        strokeWidth={2}
                      />
                      <polygon points="45,171 185,171 185,66" fill={`${C.curve}28`} />
                      <line x1={45} y1={171} x2={185} y2={66} stroke={C.point} strokeWidth={2.4} />
                      <path d="M171,171 V157 H185" fill="none" stroke={C.ink} strokeWidth={1.5} />
                      <text x={115} y={190} textAnchor="middle" fontSize={14} fill={C.ink}>
                        8
                      </text>
                      <text x={196} y={122} fontSize={14} fill={C.ink}>
                        6
                      </text>
                      <text x={104} y={100} textAnchor="end" fontSize={14} fontWeight={700} fill={C.point}>
                        d = 10
                      </text>
                    </g>

                    {/* Rombo de diagonales 16 y 12: 12 px por cm, semidiagonales 8 → 96 px y 6 → 72 px */}
                    {beat >= 1 && (
                      <g>
                        <text x={356} y={40} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Rombo de diagonales 16 y 12
                        </text>
                        <polygon
                          points="356,64 452,136 356,208 260,136"
                          fill={`${C.tangent}14`}
                          stroke={C.ink}
                          strokeWidth={2}
                        />
                        <polygon points="356,136 452,136 356,64" fill={`${C.tangent}2e`} />
                        <line x1={260} y1={136} x2={452} y2={136} stroke={C.muted} strokeDasharray="5 4" strokeWidth={1.6} />
                        <line x1={356} y1={64} x2={356} y2={208} stroke={C.muted} strokeDasharray="5 4" strokeWidth={1.6} />
                        <path d="M356,122 H370 V136" fill="none" stroke={C.ink} strokeWidth={1.5} />
                        <text x={404} y={154} textAnchor="middle" fontSize={13} fill={C.ink}>
                          8
                        </text>
                        <text x={346} y={104} textAnchor="end" fontSize={13} fill={C.ink}>
                          6
                        </text>
                        {beat >= 2 && (
                          <>
                            <line x1={356} y1={64} x2={452} y2={136} stroke={C.tangent} strokeWidth={3.2} />
                            <text x={416} y={88} fontSize={14} fontWeight={700} fill={C.tangent}>
                              l = 10
                            </text>
                          </>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · alturas y apotemas">
                Altura de un triángulo y apotema
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En un triángulo equilátero de lado 10 cm, la altura cae en el punto medio de la base y forma un triángulo rectángulo de hipotenusa 10 y cateto 5:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="h = \sqrt{10^2 - 5^2} = \sqrt{75} \approx 8{,}66\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      La <strong>apotema</strong> de un hexágono regular de lado 12 cm es la altura de uno de sus 6 triángulos equiláteros:
                    </p>
                    <Formula tex="a = \sqrt{12^2 - 6^2} = \sqrt{108} \approx 10{,}39\text{ cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Altura de un triángulo equilátero de lado 10 y apotema de un hexágono regular de lado 12"
                  >
                    {/* Triángulo equilátero */}
                    <g>
                      <text x={115} y={40} textAnchor="middle" fontSize={14} fill={C.curve}>
                        Triángulo equilátero
                      </text>
                      <polygon
                        points="45,220 185,220 115,98"
                        fill={`${C.curve}12`}
                        stroke={C.ink}
                        strokeWidth={2}
                      />
                      <polygon points="115,220 185,220 115,98" fill={`${C.curve}26`} />
                      <line x1={115} y1={98} x2={115} y2={220} stroke={C.curve} strokeWidth={2.2} strokeDasharray="5 4" />
                      <path d="M115,206 H129 V220" fill="none" stroke={C.ink} strokeWidth={1.4} />
                      <text x={150} y={240} textAnchor="middle" fontSize={13} fill={C.ink}>
                        5 cm
                      </text>
                      <text x={164} y={156} fontSize={13} fill={C.ink}>
                        10 cm
                      </text>
                      <text x={109} y={212} textAnchor="end" fontSize={12} fontWeight={700} fill={C.curve}>
                        {beat >= 1 ? "h ≈ 8,66" : "h"}
                      </text>
                    </g>

                    {/* Hexágono regular */}
                    {beat >= 2 && (
                      <g>
                        <text x={352} y={40} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Hexágono (lado 12 cm)
                        </text>
                        {(() => {
                          const cx = 352;
                          const cy = 158;
                          const r = 82;
                          const verts = Array.from({ length: 6 }, (_, k) => {
                            const ang = (Math.PI / 3) * k;
                            return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)] as const;
                          });
                          const p1 = verts[1]!;
                          const p2 = verts[2]!;
                          const midX = (p1[0] + p2[0]) / 2;
                          const midY = (p1[1] + p2[1]) / 2;
                          return (
                            <>
                              <polygon
                                points={verts.map(([vx, vy]) => `${vx.toFixed(1)},${vy.toFixed(1)}`).join(" ")}
                                fill={`${C.tangent}10`}
                                stroke={C.ink}
                                strokeWidth={2}
                              />
                              <polygon
                                points={`${cx},${cy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`}
                                fill={`${C.tangent}28`}
                                stroke={C.tangent}
                                strokeWidth={1.5}
                              />
                              <line x1={cx} y1={cy} x2={midX} y2={midY} stroke={C.tangent} strokeWidth={2.2} strokeDasharray="5 4" />
                              <path
                                d={`M${midX},${midY - 10} H${midX + 10} V${midY}`}
                                fill="none"
                                stroke={C.ink}
                                strokeWidth={1.3}
                              />
                              <text x={cx - 10} y={midY - 14} textAnchor="end" fontSize={14} fontWeight={700} fill={C.tangent}>
                                a
                              </text>
                              <text
                                x={(cx + p1[0]) / 2 + 12}
                                y={(cy + p1[1]) / 2 - 4}
                                fontSize={13}
                                fill={C.ink}
                              >
                                12
                              </text>
                              <text x={(midX + p1[0]) / 2} y={midY + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                                6
                              </text>
                            </>
                          );
                        })()}
                      </g>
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
              <PageHeading eyebrow="Ejemplo desarrollado · problema de escalera">
                Escalera apoyada en la pared
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una escalera de <strong>2,5 m</strong> se apoya en una pared con su pie a <strong>1,5 m</strong> de ella. ¿A qué altura llega?
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>La escalera es la hipotenusa; la pared y el suelo forman el ángulo recto:</p>
                    <Formula tex="h^2 + 1{,}5^2 = 2{,}5^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Despejamos el cateto restando cuadrados:</p>
                    <Formula tex="h^2 = 6{,}25 - 2{,}25 = 4 \;\Rightarrow\; h = \sqrt{4} = 2\text{ m}" />
                    <Note tone="red">
                      Restar 2,5 − 1,5 = 1 m está mal: Pitágoras relaciona los cuadrados de los lados.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Escalera de 2,5 m apoyada a 1,5 m de la pared alcanzando 2 m"
                  >
                    <line x1={120} y1={42} x2={120} y2={266} stroke={C.ink} strokeWidth={4} />
                    <line x1={84} y1={266} x2={396} y2={266} stroke={C.ink} strokeWidth={3} />
                    {beat >= 1 && (
                      <>
                        <polygon points="120,266 240,266 120,106" fill={`${C.curve}1a`} stroke="none" />
                        <path d="M120,248 H138 V266" fill="none" stroke={C.ink} strokeWidth={1.5} />
                      </>
                    )}
                    {beat >= 2 && <line x1={120} y1={266} x2={120} y2={106} stroke={C.tangent} strokeWidth={5} />}
                    <LadderDrawing wallX={120} groundY={266} scale={80} d={1.5} h={2} />
                    <text x={180} y={288} textAnchor="middle" fontSize={15} fill={C.ink}>
                      1,5 m
                    </text>
                    <text x={202} y={178} fontSize={15} fill={C.point}>
                      2,5 m
                    </text>
                    <text x={106} y={188} textAnchor="end" fontSize={15} fill={C.tangent}>
                      {beat >= 2 ? "h = 2 m" : "h"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const wallX = 96;
        const groundY = 276;
        const scale = 44;
        const hNow = Math.sqrt(Math.max(0, LADDER_LEN * LADDER_LEN - state.d * state.d));
        const footX = wallX + state.d * scale;
        const winY = groundY - 4 * scale;
        const leaning = state.checked;
        const ladderColor = solved ? C.tangent : leaning ? INK.red : "#92400e";

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Apoya la escalera a 4 m
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La escalera mide <strong>5 m</strong>. Coloca su pie en el suelo para que, al apoyarla, llegue justo a la ventana, a <strong>4 m</strong> de altura.
                </p>
                <Formula tex={String.raw`d^2 + 4^2 = 5^2`} />
                <Note tone="blue">
                  Calcula d antes de mover el pie. Al pulsar «Comprobar», la escalera se apoya en la pared.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label={`Reto: pie de la escalera a ${es(state.d)} m de la pared`}
                >
                  {/* Marcas métricas fijas */}
                  {[1, 2, 3, 4, 5].map((m) => (
                    <g key={m} pointerEvents="none">
                      <line
                        x1={wallX + m * scale}
                        y1={groundY - 5}
                        x2={wallX + m * scale}
                        y2={groundY + 5}
                        stroke={C.muted}
                        strokeWidth={1.5}
                      />
                      <text
                        x={wallX + m * scale}
                        y={groundY + 22}
                        textAnchor="middle"
                        fontSize={12}
                        fill={C.muted}
                      >
                        {m} m
                      </text>
                      <line
                        x1={wallX - 5}
                        y1={groundY - m * scale}
                        x2={wallX + 5}
                        y2={groundY - m * scale}
                        stroke={C.muted}
                        strokeWidth={1.5}
                      />
                      <text
                        x={wallX - 12}
                        y={groundY - m * scale + 4}
                        textAnchor="end"
                        fontSize={12}
                        fill={C.muted}
                      >
                        {m} m
                      </text>
                    </g>
                  ))}

                  {/* Pared, suelo y ventana a 4 m */}
                  <g pointerEvents="none">
                    <line x1={wallX} y1={36} x2={wallX} y2={groundY} stroke={C.ink} strokeWidth={4} />
                    <line x1={wallX - 18} y1={groundY} x2={wallX + 5.5 * scale} y2={groundY} stroke={C.ink} strokeWidth={3} />
                    <rect
                      x={wallX - 24}
                      y={winY - 22}
                      width={20}
                      height={22}
                      fill="#dbeafe"
                      stroke={C.curve}
                      strokeWidth={1.8}
                    />
                    <line x1={wallX} y1={winY} x2={wallX + 36} y2={winY} stroke={C.curve} strokeDasharray="4 4" strokeWidth={1.5} />
                    <text x={wallX + 42} y={winY + 4} fontSize={12} fill={C.curve}>
                      ventana
                    </text>

                    {/* La escalera de 5 m, tumbada como referencia hasta comprobar */}
                    {!leaning && (
                      <>
                        <Sketch
                          src={ESCALERA_SRC}
                          x={wallX + 4.5 * scale}
                          y={52}
                          w={26}
                          h={5 * scale}
                          rotate={90}
                          fallback={<EscaleraFallback x1={wallX + 2 * scale} y1={52} x2={wallX + 7 * scale} y2={52} />}
                        />
                        <text x={wallX + 4.5 * scale} y={80} textAnchor="middle" fontSize={13} fill="#92400e">
                          escalera: 5 m
                        </text>
                      </>
                    )}

                    {/* Distancia del pie a la pared */}
                    <line
                      x1={wallX}
                      y1={groundY - 12}
                      x2={footX - 12}
                      y2={groundY - 12}
                      stroke={C.point}
                      strokeWidth={2}
                      strokeDasharray="5 4"
                    />
                    <text x={(wallX + footX) / 2} y={groundY - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      d
                    </text>

                    {leaning && (
                      <>
                        <path d={`M${wallX},${groundY - 14} H${wallX + 14} V${groundY}`} fill="none" stroke={C.ink} strokeWidth={1.4} />
                        <text
                          x={wallX + 12}
                          y={groundY - hNow * scale - 8}
                          fontSize={13}
                          fontWeight={700}
                          fill={ladderColor}
                        >
                          h {plainRelation(hNow)} m
                        </text>
                      </>
                    )}
                  </g>

                  {leaning && (
                    <LadderDrawing
                      wallX={wallX}
                      groundY={groundY}
                      scale={scale}
                      d={state.d}
                      h={hNow}
                      color={ladderColor}
                    />
                  )}

                  <DraggablePoint
                    x={footX}
                    y={groundY}
                    label="Pie de la escalera"
                    color={solved ? C.tangent : C.point}
                    step={scale * 0.5}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        d: snapD((mx - wallX) / scale),
                        checked: false,
                      }))
                    }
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
