"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
export const BOX_DATA = [1, 3, 4, 5, 6, 8, 9, 10, 12, 13, 15, 16];
const EX_FOURTEEN = [1, 2, 2, 2, 3, 4, 5, 6, 6, 7, 8, 8, 8, 9];
const QUART_DATA = [1, 2, 4, 5, 7, 10, 11, 15];

/** Validador puro del diagrama de caja para BOX_DATA (n = 12). */
export function checkBoxPlot(q1: number, q2: number, q3: number) {
  if (Math.abs(q1 - 4.5) > 1e-9) {
    return {
      ok: false,
      message: `El cuartil inferior Q₁ marca ${es(q1, 1)}. En la mitad inferior (1, 3, 4, 5, 6, 8) el promedio de los dos centrales es (4 + 5) : 2 = 4,5.`,
    };
  }
  if (Math.abs(q2 - 8.5) > 1e-9) {
    return {
      ok: false,
      message: `La mediana Q₂ marca ${es(q2, 1)}. Con 12 datos ordenados, es el promedio del 6.º (8) y el 7.º (9): 8,5.`,
    };
  }
  if (Math.abs(q3 - 12.5) > 1e-9) {
    return {
      ok: false,
      message: `El cuartil superior Q₃ marca ${es(q3, 1)}. En la mitad superior (9, 10, 12, 13, 15, 16) el promedio de los dos centrales es (12 + 13) : 2 = 12,5.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: Q₁ = 4,5, Q₂ = 8,5 y Q₃ = 12,5. La caja recoge el 50 % central de los datos.",
  };
}

const LEFT = 36;
const RIGHT = 444;
const MAX_X = 17;
const xPos = (v: number) => LEFT + (v / MAX_X) * (RIGHT - LEFT);
const HALF_STEP_PX = ((RIGHT - LEFT) / MAX_X) * 0.5;
const snapHalf = (v: number) => Math.round(v * 2) / 2;

type State = { q1: number; q2: number; q3: number; checked: boolean };
const INITIAL: State = { q1: 3, q2: 7, q3: 11, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const q1 = snapHalf(num(s.q1, INITIAL.q1, 1, 14.5));
  const q2 = snapHalf(num(s.q2, INITIAL.q2, 1.5, 15));
  const q3 = snapHalf(num(s.q3, INITIAL.q3, 2, 16));
  const ordered = q1 < q2 && q2 < q3;
  return ordered ? { q1, q2, q3, checked: s.checked === true } : { ...INITIAL, checked: s.checked === true };
};

export default function E70CuartilesCaja() {
  const [state, setState] = useNotebookState("n2e-70", INITIAL, validate);
  const result = state.checked ? checkBoxPlot(state.q1, state.q2, state.q3) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los cuartiles",
      beats: 3,
      tutor: {
        say: ["Los cuartiles Q₁, Q₂ y Q₃ parten los datos ordenados en cuatro cuartos de 25 % cada uno."],
        doubts: [
          {
            id: "q2",
            label: "¿Q₂ siempre coincide con la mediana?",
            message: "Sí: deja la mitad de los datos a cada lado (50 %), igual que la mediana.",
          },
        ],
      },
    },
    {
      title: "Calcular cuartiles",
      beats: 3,
      tutor: {
        say: ["Primero halla la mediana Q₂ para partir la lista en dos mitades; luego busca la mediana de cada mitad."],
        doubts: [
          {
            id: "impar-mitad",
            label: "¿Qué pasa si cada mitad tiene número par de datos?",
            message: "Como en cualquier mediana par, se promedian los dos datos centrales de esa mitad.",
          },
        ],
      },
    },
    {
      title: "Diagrama de caja y bigotes",
      beats: 3,
      tutor: {
        say: ["La caja va de Q₁ a Q₃ con el 50 % central, y los bigotes llegan hasta el mínimo y el máximo."],
        doubts: [
          {
            id: "ancho-caja",
            label: "¿Qué indica una caja muy estrecha?",
            message: "Que el 50 % central de los datos está muy concentrado y tiene poca dispersión.",
          },
        ],
      },
    },
    {
      title: "Reto: construye la caja",
      done: solved,
      tutor: {
        say: ["Arrastra las tres marcas Q₁, Q₂ y Q₃ sobre la escala hasta sus posiciones exactas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con 12 datos, Q₂ cae entre el 6.º y el 7.º. Después busca el centro de cada mitad de 6 datos: también cae entre dos datos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-70"
      title="Cuartiles y diagrama de caja"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const xq = (v: number) => 40 + v * 25;
          const axisY = 170;
          const bracket = (a: number, b: number, y: number) =>
            `M${xq(a)},${y - 8} V${y} H${xq(b)} V${y - 8}`;
          const halves = [
            { a: 1, b: 6, color: C.curve },
            { a: 6, b: 15, color: C.point },
          ];
          const quarters = [
            { a: 1, b: 3, color: C.curve },
            { a: 3, b: 6, color: C.tangent },
            { a: 6, b: 10.5, color: C.point },
            { a: 10.5, b: 15, color: C.secant },
          ];
          const cuts = [
            { v: 3, label: "Q₁", color: C.curve, at: 1 },
            { v: 6, label: "Q₂", color: C.secant, at: 0 },
            { v: 10.5, label: "Q₃", color: C.point, at: 1 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro partes con los mismos datos">Los cuartiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los <strong>cuartiles</strong> cortan los datos ordenados en <strong>cuatro partes</strong> con el
                    mismo número de datos. Aquí hay 8 datos.
                  </p>
                  <p>
                    <strong>
                      Q<sub>2</sub> = Me
                    </strong>{" "}
                    deja la mitad de los datos (50 %) a cada lado.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>
                        Q<sub>1</sub>
                      </strong>{" "}
                      deja el 25 % de los datos a su izquierda y{" "}
                      <strong>
                        Q<sub>3</sub>
                      </strong>
                      , el 75 %.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Cada tramo tiene 2 de los 8 datos (25 %), aunque unos tramos son más anchos que otros.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Ocho datos sobre una recta cortados por Q1, Q2 y Q3 en cuatro tramos de dos datos"
                  >
                    <line x1={xq(0)} y1={axisY} x2={xq(16)} y2={axisY} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => (
                      <g key={t}>
                        <line x1={xq(t)} y1={axisY - 4} x2={xq(t)} y2={axisY + 4} stroke={C.ink} strokeWidth={1.2} />
                        <text x={xq(t)} y={axisY + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {t}
                        </text>
                      </g>
                    ))}

                    {cuts.map((c) =>
                      beat >= c.at ? (
                        <g key={c.label}>
                          <line x1={xq(c.v)} y1={84} x2={xq(c.v)} y2={axisY} stroke={c.color} strokeWidth={2.4} />
                          <text x={xq(c.v)} y={74} textAnchor="middle" fontSize={15} fontWeight={600} fill={c.color}>
                            {c.label}
                          </text>
                        </g>
                      ) : null,
                    )}

                    {QUART_DATA.map((d) => (
                      <g key={d}>
                        <circle cx={xq(d)} cy={146} r={7} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={xq(d)} y={126} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {d}
                        </text>
                      </g>
                    ))}

                    {(beat >= 2 ? quarters : halves).map((t) => (
                      <g key={`${t.a}-${t.b}`}>
                        <path d={bracket(t.a, t.b, 226)} fill="none" stroke={t.color} strokeWidth={1.8} />
                        <text x={(xq(t.a) + xq(t.b)) / 2} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={t.color}>
                          {beat >= 2 ? "25 %" : "50 %"}
                        </text>
                        <text x={(xq(t.a) + xq(t.b)) / 2} y={266} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {beat >= 2 ? "2 datos" : "4 datos"}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; mitad inferior y mitad superior">Calcular cuartiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Con 14 datos ordenados, la mediana parte la lista en dos mitades de 7 datos:</p>
                  <Formula tex="Q_2 = Me = \dfrac{5 + 6}{2} = 5{,}5" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Mitad inferior (7 datos): el 4.º es <strong>Q<sub>1</sub> = 2</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Mitad superior (7 datos): el 4.º es <strong>Q<sub>3</sub> = 8</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Cálculo de Q1, Q2 y Q3 sobre catorce datos ordenados"
                  >
                    {EX_FOURTEEN.map((v, i) => {
                      const x = 30 + i * 31;
                      const isLowMid = beat >= 1 && i === 3;
                      const isMedPair = i === 6 || i === 7;
                      const isHighMid = beat >= 2 && i === 10;
                      const stroke = isLowMid ? C.curve : isHighMid ? C.point : isMedPair ? C.secant : "#94a3b8";
                      const fill = isLowMid
                        ? `${C.curve}30`
                        : isHighMid
                          ? `${C.point}30`
                          : isMedPair
                            ? `${C.secant}24`
                            : "#ffffff";
                      return (
                        <g key={i}>
                          <rect x={x - 13} y={100} width={26} height={34} rx={5} fill={fill} stroke={stroke} strokeWidth={1.8} />
                          <text x={x} y={123} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                            {v}
                          </text>
                        </g>
                      );
                    })}

                    <line x1={231} y1={72} x2={231} y2={152} stroke={C.secant} strokeWidth={2.2} strokeDasharray="4 3" />
                    <text x={231} y={62} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                      {hsub("Q₂ = 5,5")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M17,146 V158 H222 V146" fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <text x={123} y={182} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          {hsub("Q₁ = 2 (4.º de la mitad inferior)")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <path d="M240,146 V158 H445 V146" fill="none" stroke={C.point} strokeWidth={1.6} />
                        <text x={340} y={214} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("Q₃ = 8 (4.º de la mitad superior)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const xEx = (v: number) => 44 + (v / 10) * 392;
          return (
            <>
              <PageHeading eyebrow="Explicar; los cinco números">Diagrama de caja y bigotes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>diagrama de caja y bigotes</strong> resume los datos con cinco valores: mínimo, Q<sub>1</sub>,
                    Q<sub>2</sub>, Q<sub>3</sub> y máximo.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>caja</strong> va de Q<sub>1</sub> = 2 a Q<sub>3</sub> = 8 con la barra de la mediana en
                      5,5: encierra el <strong>50 % central</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los <strong>bigotes</strong> se extienden desde la caja hasta 1 y 9 (el 25 % menor y el 25 % mayor).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Diagrama de caja y bigotes del ejemplo con mínimo 1, Q1=2, Q2=5,5, Q3=8 y máximo 9"
                  >
                    <line x1={44} y1={220} x2={436} y2={220} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 2, 4, 6, 8, 10].map((t) => (
                      <g key={t}>
                        <line x1={xEx(t)} y1={215} x2={xEx(t)} y2={225} stroke={C.ink} strokeWidth={1.3} />
                        <text x={xEx(t)} y={244} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {t}
                        </text>
                      </g>
                    ))}

                    {[
                      { v: 1, label: "mín = 1", c: C.muted },
                      { v: 2, label: "Q₁ = 2", c: C.curve },
                      { v: 5.5, label: "Q₂ = 5,5", c: C.secant },
                      { v: 8, label: "Q₃ = 8", c: C.point },
                      { v: 9, label: "máx = 9", c: C.muted },
                    ].map((pt, idx) => (
                      <g key={pt.label}>
                        <circle cx={xEx(pt.v)} cy={220} r={5} fill={pt.c} />
                        <text
                          x={xEx(pt.v)}
                          y={idx % 2 === 0 ? 270 : 288}
                          textAnchor="middle"
                          fontSize={12}
                          fill={pt.c}
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <rect
                          x={xEx(2)}
                          y={104}
                          width={xEx(8) - xEx(2)}
                          height={64}
                          fill={`${C.curve}22`}
                          stroke={C.curve}
                          strokeWidth={2.2}
                        />
                        <line x1={xEx(5.5)} y1={104} x2={xEx(5.5)} y2={168} stroke={C.secant} strokeWidth={3} />
                        <text x={xEx(5)} y={88} textAnchor="middle" fontSize={13} fill={C.curve}>
                          Caja: 50 % central
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <line x1={xEx(1)} y1={136} x2={xEx(2)} y2={136} stroke={C.ink} strokeWidth={2} />
                        <line x1={xEx(1)} y1={120} x2={xEx(1)} y2={152} stroke={C.ink} strokeWidth={2} />
                        <line x1={xEx(8)} y1={136} x2={xEx(9)} y2={136} stroke={C.ink} strokeWidth={2} />
                        <line x1={xEx(9)} y1={120} x2={xEx(9)} y2={152} stroke={C.ink} strokeWidth={2} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const boxColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye la caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Para los 12 datos ordenados: <strong>{BOX_DATA.join(", ")}</strong>, arrastra las marcas de{" "}
                  <strong>Q<sub>1</sub></strong>, <strong>Q<sub>2</sub></strong> y <strong>Q<sub>3</sub></strong> sobre
                  la escala hasta formar su diagrama de caja.
                </p>
                <p className="nb-caption">Las marcas se mueven de 0,5 en 0,5 sobre la escala.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: diagrama de caja con marcas móviles Q1, Q2 y Q3"
                >
                  <g pointerEvents="none">
                    {/* Puntos de los 12 datos sobre la parte superior */}
                    <text x={240} y={32} textAnchor="middle" fontSize={13} fill={C.muted}>
                      Los 12 datos sobre la escala
                    </text>
                    {BOX_DATA.map((d) => (
                      <g key={d}>
                        <circle cx={xPos(d)} cy={62} r={5.5} fill={C.curve} fillOpacity={0.75} />
                        <text x={xPos(d)} y={84} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {d}
                        </text>
                      </g>
                    ))}

                    {/* Escala inferior */}
                    <line x1={LEFT} y1={246} x2={RIGHT} y2={246} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => (
                      <g key={t}>
                        <line x1={xPos(t)} y1={241} x2={xPos(t)} y2={251} stroke={C.ink} strokeWidth={1.2} />
                        <text x={xPos(t)} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {t}
                        </text>
                      </g>
                    ))}

                    {/* Bigotes desde mín=1 y máx=16 */}
                    <line x1={xPos(1)} y1={164} x2={xPos(state.q1)} y2={164} stroke={C.ink} strokeWidth={2} />
                    <line x1={xPos(1)} y1={148} x2={xPos(1)} y2={180} stroke={C.ink} strokeWidth={2} />
                    <line x1={xPos(state.q3)} y1={164} x2={xPos(16)} y2={164} stroke={C.ink} strokeWidth={2} />
                    <line x1={xPos(16)} y1={148} x2={xPos(16)} y2={180} stroke={C.ink} strokeWidth={2} />

                    {/* Caja Q1..Q3 y mediana Q2 */}
                    <rect
                      x={xPos(state.q1)}
                      y={128}
                      width={xPos(state.q3) - xPos(state.q1)}
                      height={72}
                      fill={`${boxColor}28`}
                      stroke={boxColor}
                      strokeWidth={2.2}
                    />
                    <line
                      x1={xPos(state.q2)}
                      y1={128}
                      x2={xPos(state.q2)}
                      y2={200}
                      stroke={solved ? C.tangent : C.secant}
                      strokeWidth={3}
                    />

                    <text x={xPos(state.q1) - 4} y={114} textAnchor="end" fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("Q₁")}
                    </text>
                    <text x={xPos(state.q2)} y={114} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      {hsub("Q₂")}
                    </text>
                    <text x={xPos(state.q3) + 4} y={114} textAnchor="start" fontSize={13} fontWeight={600} fill={C.point}>
                      {hsub("Q₃")}
                    </text>
                  </g>

                  <DraggablePoint
                    x={xPos(state.q1)}
                    y={200}
                    label="Cuartil inferior Q1"
                    color={solved ? C.tangent : C.curve}
                    step={HALF_STEP_PX}
                    onMove={(mx) => {
                      const raw = ((mx - LEFT) / (RIGHT - LEFT)) * MAX_X;
                      const next = Math.max(1, Math.min(state.q2 - 0.5, snapHalf(raw)));
                      setState((s) => ({ ...s, q1: next, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={xPos(state.q2)}
                    y={200}
                    label="Mediana Q2"
                    color={solved ? C.tangent : C.secant}
                    step={HALF_STEP_PX}
                    onMove={(mx) => {
                      const raw = ((mx - LEFT) / (RIGHT - LEFT)) * MAX_X;
                      const next = Math.max(state.q1 + 0.5, Math.min(state.q3 - 0.5, snapHalf(raw)));
                      setState((s) => ({ ...s, q2: next, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={xPos(state.q3)}
                    y={200}
                    label="Cuartil superior Q3"
                    color={solved ? C.tangent : C.point}
                    step={HALF_STEP_PX}
                    onMove={(mx) => {
                      const raw = ((mx - LEFT) / (RIGHT - LEFT)) * MAX_X;
                      const next = Math.max(state.q2 + 0.5, Math.min(16, snapHalf(raw)));
                      setState((s) => ({ ...s, q3: next, checked: false }));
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
