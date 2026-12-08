"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines } from "../naturales-1eso/geo";

const COMETA_SRC = "/lesson/notebook/areas-3eso/cometa-rombo.png";

function CometaFallback({ x, y, w = 52 }: { x: number; y: number; w?: number }) {
  const rx = w * 0.38;
  const ryTop = w * 0.42;
  const ryBot = w * 0.62;
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x},${y - ryTop} ${x + rx},${y} ${x},${y + ryBot} ${x - rx},${y}`}
        fill={`${C.point}24`}
        stroke={C.ink}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <line x1={x} y1={y - ryTop} x2={x} y2={y + ryBot} stroke={C.secant} strokeWidth={1.5} />
      <line x1={x - rx} y1={y} x2={x + rx} y2={y} stroke={C.secant} strokeWidth={1.5} />
      <path
        d={`M${x},${y + ryBot} C${x - 8},${y + ryBot + 14} ${x + 10},${y + ryBot + 22} ${x - 2},${y + ryBot + 32}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.4}
      />
    </g>
  );
}

const U = 34;
const OX = 36;
const OY = 286;
const { px, py, unx, uny } = board(U, OX, OY);

const A_BASE = 1;
const B_BASE = 11;
const MID_X = 6;
const Y_BASE = 1;

type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: 9, cy: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cx: Math.round(num(s.cx, INITIAL.cx, 7, 10)),
    cy: Math.round(num(s.cy, INITIAL.cy, 2, 7)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: trapecio isósceles de base mayor B = 10 cm, lado oblicuo l = 5 cm
 * y área A = 28 cm² (solución única entera: cx = 8, cy = 5 → b = 4, h = 4).
 */
export function checkTrapezoid3(cx: number, cy: number) {
  const h = cy - Y_BASE;
  const bMinor = 2 * (cx - MID_X);
  const proj = B_BASE - cx;
  const side2 = proj * proj + h * h;
  const side = Math.sqrt(side2);
  const area = ((10 + bMinor) * h) / 2;

  if (side2 !== 25) {
    return {
      ok: false,
      message: `Ahora la altura es ${es(h)} cm y el saliente lateral mide ${es(proj)} cm, así que el lado oblicuo mide √(${es(side2)}) ${plainRelation(side, 2)} cm (debe medir 5 cm).`,
    };
  }
  if (area !== 28) {
    return {
      ok: false,
      message: `El lado oblicuo ya mide 5 cm, pero con bases 10 cm y ${es(bMinor)} cm y altura ${es(h)} cm el área es ${es(area)} cm² en lugar de 28 cm².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: saliente 3 cm y altura 4 cm dan lado oblicuo √(3² + 4²) = 5 cm, base menor 4 cm y área (10 + 4) · 4 / 2 = 28 cm².",
  };
}

export default function T52AreaCuadrilateros() {
  const [state, setState] = useNotebookState("n3e-52", INITIAL, validate);
  const result = state.checked ? checkTrapezoid3(state.cx, state.cy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Rectángulo, cuadrado y paralelogramo",
      beats: 3,
      tutor: {
        say: ["El paralelogramo tiene la misma área que un rectángulo de igual base y altura perpendicular."],
        doubts: [
          {
            id: "altura",
            label: "¿Por qué no multiplico por el lado inclinado?",
            message: "Al inclinar un paralelogramo conservando base y altura, el área no cambia, pero el lado oblicuo se alarga y aumenta el perímetro.",
          },
        ],
      },
    },
    {
      title: "Rombo y teorema de Pitágoras",
      beats: 3,
      tutor: {
        say: ["Las diagonales del rombo son perpendiculares y lo encajan justo en la mitad de un rectángulo d × d′."],
        doubts: [
          {
            id: "pitagoras",
            label: "¿Cómo hallo la otra diagonal si me dan el lado?",
            message: "Las diagonales se cortan en su punto medio formando 4 triángulos rectángulos de hipotenusa el lado l y catetos d/2 y d′/2.",
          },
        ],
      },
    },
    {
      title: "Trapecio y altura con Pitágoras",
      beats: 3,
      tutor: {
        say: ["Dos trapecios iguales, uno girado, forman un paralelogramo de base b + b′ y altura a."],
        doubts: [
          {
            id: "saliente",
            label: "¿Cómo saco la altura en un trapecio isósceles?",
            message: "Cada extremo que sobresale en la base mayor mide (b′ − b)/2. Con el lado oblicuo como hipotenusa aplicas Pitágoras.",
          },
        ],
      },
    },
    {
      title: "Reto: trapecio isósceles de 28 cm²",
      done: solved,
      tutor: {
        say: ["Ajusta el vértice C para que el trapecio isósceles tenga lado oblicuo 5 cm y área 28 cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca un triángulo rectángulo entero de hipotenusa 5 cm (catetos 3 y 4) en el saliente lateral y comprueba qué área da.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-52"
      title="Área de los cuadriláteros"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const shift = beat >= 1 ? 62 : 0;
          return (
            <>
              <PageHeading eyebrow="Explicar · base por altura perpendicular">Rectángulo, cuadrado y paralelogramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En un <strong>rectángulo</strong> de base b y altura a, o un <strong>cuadrado</strong> de lado l:
                    </p>
                    <Formula tex="A_{\text{rect}} = b \cdot a \qquad A_{\text{cuad}} = l^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si cortas el triángulo de un extremo de un <strong>paralelogramo</strong> y lo trasladas al otro, obtienes un rectángulo:
                    </p>
                    <Formula tex="A_{\text{paralelogramo}} = b \cdot a" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Multiplica siempre por la <strong>altura perpendicular</strong> a, nunca por el lado oblicuo (mayor que a). Misma base y misma altura dan igual área, pero distinto perímetro.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Equivalencia entre paralelogramo y rectángulo">
                    {/* Cuadrícula de fondo suave */}
                    <rect x={90} y={76} width={220} height={130} fill="none" stroke="#d9e3f0" strokeWidth={1} strokeDasharray="4 4" />
                    {/* Cuerpo central del paralelogramo */}
                    <polygon
                      points="152,76 310,76 310,206 90,206"
                      fill={`${C.curve}22`}
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    {/* Triángulo que se traslada en beat >= 1 */}
                    <g
                      style={{
                        transform: `translate(${beat >= 1 ? 220 : 0}px, 0px)`,
                        transition: "transform 0.8s ease",
                      }}
                    >
                      <polygon
                        points="90,206 152,76 152,206"
                        fill={`${C.tangent}36`}
                        stroke={C.tangent}
                        strokeWidth={2}
                      />
                    </g>
                    {/* Altura perpendicular */}
                    <line x1={152} y1={76} x2={152} y2={206} stroke={C.point} strokeWidth={2.2} strokeDasharray="5 4" />
                    <rect x={152} y={194} width={12} height={12} fill="none" stroke={C.point} strokeWidth={1.5} />
                    <text x={162} y={145} fontSize={14} fontWeight={600} fill={C.point}>
                      a
                    </text>
                    <text x={200 + shift * 0.4} y={230} textAnchor="middle" fontSize={15} fill={C.ink}>
                      b
                    </text>
                    {beat >= 2 && (
                      <g>
                        <line x1={90} y1={206} x2={152} y2={76} stroke={INK.red} strokeWidth={3} />
                        <text x={96} y={132} fontSize={13} fontWeight={600} fill={INK.red}>
                          lado &gt; a
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Misma área (b · a), mayor perímetro al inclinar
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
          return (
            <>
              <PageHeading eyebrow="Explicar · mitad del rectángulo y Pitágoras">Rombo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>rombo</strong> de diagonales d y d′ encaja justo en la mitad de un rectángulo de lados d y d′:
                    </p>
                    <Formula tex="A = \dfrac{d \cdot d'}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos diagonales lo dividen en 4 triángulos rectángulos iguales, idénticos a los 4 exteriores.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si el lado mide 13 cm y una diagonal d = 24 cm (semidiagonal 12 cm):</p>
                    <Formula tex="d' = 2\sqrt{13^2 - 12^2} = 10\text{ cm} \;\Rightarrow\; A = \dfrac{24 \cdot 10}{2} = 120\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área del rombo a partir de sus diagonales">
                    {/* Rectángulo exterior d x d' */}
                    <rect
                      x={70}
                      y={60}
                      width={260}
                      height={170}
                      fill={beat >= 1 ? `${C.secant}18` : "none"}
                      stroke={C.muted}
                      strokeWidth={1.6}
                      strokeDasharray="6 4"
                    />
                    {/* Rombo */}
                    <polygon
                      points="200,60 330,145 200,230 70,145"
                      fill={`${C.curve}24`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    {/* Diagonales */}
                    <line x1={70} y1={145} x2={330} y2={145} stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                    <line x1={200} y1={60} x2={200} y2={230} stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                    <text x={200} y={256} textAnchor="middle" fontSize={14} fill={C.point}>
                      d = 24 cm
                    </text>
                    <text x={54} y={149} textAnchor="end" fontSize={14} fill={C.point}>
                      d′
                    </text>

                    {beat >= 2 && (
                      <g>
                        <polygon
                          points="200,145 330,145 200,60"
                          fill={`${C.tangent}2e`}
                          stroke={C.tangent}
                          strokeWidth={2.4}
                        />
                        <rect x={200} y={133} width={12} height={12} fill="none" stroke={C.tangent} strokeWidth={1.5} />
                        <text x={274} y={96} fontSize={13} fontWeight={600} fill={C.ink}>
                          13 cm
                        </text>
                        <text x={265} y={162} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          12 cm
                        </text>
                        <text x={188} y={108} textAnchor="end" fontSize={13} fontWeight={600} fill={C.tangent}>
                          5 cm
                        </text>
                      </g>
                    )}

                    <Sketch
                      src={COMETA_SRC}
                      x={414}
                      y={128}
                      w={72}
                      h={92}
                      fallback={<CometaFallback x={414} y={128} w={68} />}
                    />
                    <text x={414} y={194} textAnchor="middle" fontSize={12} fill={C.muted}>
                      cometa
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · semisuma de bases por altura">Trapecio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos <strong>trapecios</strong> iguales, uno girado 180°, forman un paralelogramo de base b + b′ y altura a:
                    </p>
                    <Formula tex="A = \dfrac{(b + b') \cdot a}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Equivale a multiplicar la altura a por la media de las dos bases.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Trapecio isósceles de bases 10 cm y 18 cm y lado oblicuo 5 cm (saliente = (18 − 10)/2 = 4 cm):</p>
                    <Formula tex="a = \sqrt{5^2 - 4^2} = 3\text{ cm} \;\Rightarrow\; A = \dfrac{(10 + 18)\cdot 3}{2} = 42\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área del trapecio duplicándolo en paralelogramo y altura con Pitágoras">
                    {/* Trapecio principal */}
                    <polygon
                      points="70,210 250,210 210,110 110,110"
                      fill={`${C.curve}24`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    {/* Copia girada en beat >= 1 */}
                    {beat >= 1 && (
                      <polygon
                        points="250,210 350,210 390,110 210,110"
                        fill={`${C.secant}24`}
                        stroke={C.secant}
                        strokeWidth={2}
                        strokeDasharray="5 4"
                      />
                    )}
                    {/* Cotas */}
                    <text x={160} y={98} textAnchor="middle" fontSize={14} fill={C.curve}>
                      b = 10 cm
                    </text>
                    <text x={160} y={232} textAnchor="middle" fontSize={14} fill={C.curve}>
                      b′ = 18 cm
                    </text>
                    {beat >= 1 && (
                      <text x={300} y={232} textAnchor="middle" fontSize={14} fill={C.secant}>
                        b = 10 cm
                      </text>
                    )}

                    {/* Triángulo de Pitágoras en beat >= 2 */}
                    {beat >= 2 && (
                      <g>
                        <line x1={110} y1={110} x2={110} y2={210} stroke={C.tangent} strokeWidth={2.4} />
                        <rect x={110} y={198} width={11} height={11} fill="none" stroke={C.tangent} strokeWidth={1.5} />
                        <text x={122} y={162} fontSize={13} fontWeight={600} fill={C.tangent}>
                          a = 3
                        </text>
                        <text x={74} y={156} fontSize={13} fill={C.ink}>
                          5 cm
                        </text>
                        <text x={90} y={252} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          saliente 4 cm
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { cx, cy } = state;
        const dx = B_BASE - cx;
        const h = cy - Y_BASE;
        const bMinor = 2 * (cx - MID_X);
        const side2 = dx * dx + h * h;
        const side = Math.sqrt(side2);
        const area = ((10 + bMinor) * h) / 2;
        const lx = MID_X - (cx - MID_X);
        const color = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Trapecio isósceles de 28 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La base mayor mide <strong>10 cm</strong> y es fija. Arrastra el vértice <strong>C</strong> (el vértice D se mantiene simétrico) hasta construir un trapecio isósceles de{" "}
                  <strong>lado oblicuo 5 cm</strong> y <strong>área 28 cm²</strong>.
                </p>
                <Note tone="blue">
                  Actual: b = {es(bMinor)} cm · a = {es(h)} cm · lado {plainRelation(side, 2)} cm · A = {es(area)} cm²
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
                  aria-label="Reto: construir trapecio isósceles de área 28 cm² y lado oblicuo 5 cm"
                >
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={12} rows={7} />
                    {/* Eje de simetría */}
                    <line
                      x1={px(MID_X)}
                      y1={py(7)}
                      x2={px(MID_X)}
                      y2={py(1)}
                      stroke={C.muted}
                      strokeWidth={1.2}
                      strokeDasharray="4 4"
                    />
                    {/* Trapecio */}
                    <polygon
                      points={`${px(A_BASE)},${py(Y_BASE)} ${px(B_BASE)},${py(Y_BASE)} ${px(cx)},${py(cy)} ${px(lx)},${py(cy)}`}
                      fill={`${color}24`}
                      stroke={color}
                      strokeWidth={2.4}
                    />
                    {/* Altura en el lado derecho */}
                    <line
                      x1={px(cx)}
                      y1={py(cy)}
                      x2={px(cx)}
                      y2={py(Y_BASE)}
                      stroke={C.secant}
                      strokeWidth={2}
                      strokeDasharray="5 4"
                    />
                    <rect x={px(cx)} y={py(Y_BASE) - 10} width={10} height={10} fill="none" stroke={C.secant} strokeWidth={1.4} />
                    {/* Rótulos por fuera */}
                    <text x={px(MID_X)} y={py(Y_BASE) + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                      B = 10 cm
                    </text>
                    <text x={px(MID_X)} y={py(cy) - 10} textAnchor="middle" fontSize={13} fill={color}>
                      b = {es(bMinor)} cm
                    </text>
                    <text x={px(cx) - 8} y={py((cy + Y_BASE) / 2) + 4} textAnchor="end" fontSize={13} fill={C.secant}>
                      a = {es(h)}
                    </text>
                    <text x={(px(cx) + px(B_BASE)) / 2 + 12} y={(py(cy) + py(Y_BASE)) / 2 - 4} fontSize={13} fill={C.ink}>
                      l {plainRelation(side, 2)}
                    </text>
                    <Dot x={px(A_BASE)} y={py(Y_BASE)} name="A" dx={-18} dy={16} />
                    <Dot x={px(B_BASE)} y={py(Y_BASE)} name="B" dx={8} dy={16} />
                    <Dot x={px(lx)} y={py(cy)} name="D" dx={-18} dy={-8} color={color} />
                    <text x={px(cx) + 12} y={py(cy) - 8} fontSize={15} fontWeight={600} fill={C.point}>
                      C
                    </text>
                  </g>
                  <DraggablePoint
                    x={px(cx)}
                    y={py(cy)}
                    label="Vértice C"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        cx: Math.max(7, Math.min(10, Math.round(unx(mx)))),
                        cy: Math.max(2, Math.min(7, Math.round(uny(my)))),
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
