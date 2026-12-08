"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "../naturales-1eso/geo";
import { useTween } from "../tween";

const MAPA_SRC = "/lesson/notebook/pitagoras-semejanza-2eso/mapa-plano.png";

function MapaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 28},${y - 16} ${x - 8},${y - 20} ${x + 10},${y - 14} ${x + 28},${y - 18} ${x + 28},${y + 16} ${x + 10},${y + 20} ${x - 8},${y + 14} ${x - 28},${y + 18}`}
        fill="#f8fafc"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <line x1={x - 8} y1={y - 20} x2={x - 8} y2={y + 14} stroke={C.muted} strokeWidth={1.1} />
      <line x1={x + 10} y1={y - 14} x2={x + 10} y2={y + 20} stroke={C.muted} strokeWidth={1.1} />
      <path
        d={`M${x - 18},${y + 6} Q${x - 2},${y - 8} ${x + 18},${y + 2}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      <path
        d={`M${x + 14},${y - 2} L${x + 22},${y + 6} M${x + 22},${y - 2} L${x + 14},${y + 6}`}
        stroke={INK.red}
        strokeWidth={1.6}
      />
    </g>
  );
}

const MIN_W = 1;
const MAX_W = 9;
const MIN_H = 1;
const MAX_H = 6;
const snapW = (v: number) => Math.round(num(v, 3, MIN_W, MAX_W));
const snapH = (v: number) => Math.round(num(v, 4, MIN_H, MAX_H));

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 3, h: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    w: snapW(s.w ?? INITIAL.w),
    h: snapH(s.h ?? INITIAL.h),
    checked: s.checked === true,
  };
};

export function checkSimilarRectangle(w: number, h: number) {
  const kw = w / 3;
  const kh = h / 2;
  const similar = Math.abs(kw - kh) <= 1e-6;
  const area = w * h;

  if (!similar) {
    return {
      ok: false,
      message: `No es semejante al azul (3 × 2): la base se multiplica por ${es(w)} : 3 ${plainRelation(kw)} y la altura por ${es(h)} : 2 ${plainRelation(kh)}. Las dos tienen que multiplicarse por la misma razón k.`,
    };
  }
  if (Math.abs(area - 24) > 1e-6) {
    return {
      ok: false,
      message: `Ya es semejante (k = ${es(kw)}), pero su área es ${es(w)} · ${es(h)} = ${es(area)} u² (6 · ${es(kw)}²), no 24 u². El área cambia por k²: busca el k con 6 · k² = 24.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el rectángulo 6 × 4 es semejante al de 3 × 2 con razón k = 2, y su área es 6 · 4 = 24 u² (6 · 2²).",
  };
}

/** Hoja 1: rectángulos colocados en la misma esquina; los semejantes comparten la diagonal. */
function SameCornerRectangles({ beat }: { beat: number }) {
  const u = 34;
  const ox = 60;
  const oy = 280;
  const X = (v: number) => ox + v * u;
  const Y = (v: number) => oy - v * u;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Rectángulos 3 × 2 y 6 × 4 en la misma esquina, y un 4 × 3 que no es semejante"
    >
      <g pointerEvents="none">
        <rect x={X(0)} y={Y(4)} width={6 * u} height={4 * u} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={2.2} />
        {beat >= 1 && (
          <rect x={X(0)} y={Y(3)} width={4 * u} height={3 * u} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={2.2} />
        )}
        <rect x={X(0)} y={Y(2)} width={3 * u} height={2 * u} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.2} />

        <text x={X(2.2)} y={Y(0) - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
          3 × 2
        </text>
        <text x={X(5)} y={Y(0) - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
          6 × 4
        </text>
        {beat >= 1 && (
          <text x={X(1.2)} y={Y(2.5) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK.red}>
            4 × 3
          </text>
        )}

        {beat >= 2 && (
          <g>
            <line x1={X(0)} y1={Y(0)} x2={X(7.2)} y2={Y(4.8)} stroke={C.point} strokeWidth={2} strokeDasharray="7 5" />
            <circle cx={X(3)} cy={Y(2)} r={5} fill={C.curve} />
            <circle cx={X(6)} cy={Y(4)} r={5} fill={C.tangent} />
            <circle cx={X(4)} cy={Y(3)} r={5} fill="#fffef7" stroke={INK.red} strokeWidth={2} />
          </g>
        )}
      </g>
    </svg>
  );
}

/** Hoja 2: dos reglas paralelas, plano en cm y realidad en m, a escala 1 : 2 000. */
function ScaleRulers({ beat }: { beat: number }) {
  const target = beat >= 2 ? 2.5 : beat === 1 ? 6 : 1;
  const v = useTween(target, beat);
  const X = (cm: number) => 50 + cm * 60;
  const xv = X(v);
  const caption = `${es(target)} cm → ${es(target * 20)} m`;
  const right = target <= 3.5;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label={`Escala 1 : 2 000: ${caption}`}
    >
      <g pointerEvents="none">
        <text x={50} y={44} fontSize={16} fontWeight={700} fill={C.point}>
          Escala 1 : 2 000
        </text>
        <Sketch src={MAPA_SRC} x={428} y={52} w={64} h={48} fallback={<MapaFallback x={428} y={52} />} />

        <text x={50} y={100} fontSize={13} fill={C.curve}>
          plano (cm)
        </text>
        <line x1={X(0)} y1={120} x2={X(v)} y2={120} stroke={C.curve} strokeWidth={9} strokeOpacity={0.3} />
        <line x1={X(0)} y1={120} x2={X(6)} y2={120} stroke={C.curve} strokeWidth={2.5} />
        {[0, 1, 2, 3, 4, 5, 6].map((cm) => (
          <g key={`p${cm}`}>
            <line x1={X(cm)} y1={113} x2={X(cm)} y2={127} stroke={C.curve} strokeWidth={1.8} />
            <text x={X(cm)} y={146} textAnchor="middle" fontSize={13} fill={C.curve}>
              {cm}
            </text>
          </g>
        ))}

        <line x1={X(0)} y1={220} x2={X(v)} y2={220} stroke={C.tangent} strokeWidth={9} strokeOpacity={0.3} />
        <line x1={X(0)} y1={220} x2={X(6)} y2={220} stroke={C.tangent} strokeWidth={2.5} />
        {[0, 1, 2, 3, 4, 5, 6].map((cm) => (
          <g key={`r${cm}`}>
            <line x1={X(cm)} y1={213} x2={X(cm)} y2={227} stroke={C.tangent} strokeWidth={1.8} />
            <text x={X(cm)} y={246} textAnchor="middle" fontSize={13} fill={C.tangent}>
              {cm * 20}
            </text>
          </g>
        ))}
        <text x={50} y={276} fontSize={13} fill={C.tangent}>
          realidad (m)
        </text>

        <line x1={xv} y1={156} x2={xv} y2={210} stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
        <circle cx={xv} cy={120} r={5} fill={C.point} />
        <circle cx={xv} cy={220} r={5} fill={C.point} />
        <text
          x={right ? xv + 10 : xv - 10}
          y={186}
          textAnchor={right ? "start" : "end"}
          fontSize={14}
          fontWeight={700}
          fill={C.point}
        >
          {caption}
        </text>
      </g>
    </svg>
  );
}

/** Hoja 3: al duplicar los lados caben 4 copias de la figura original. */
function AreaCopies({ beat }: { beat: number }) {
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Al duplicar el lado de un cuadrado y de un triángulo, caben 4 copias y el área se multiplica por 4"
    >
      <g pointerEvents="none">
        {/* Cuadrados de lado 2 y 4 (26 px por unidad) */}
        <text x={70} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
          A = 4
        </text>
        <rect x={44} y={62} width={52} height={52} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2} />
        <text x={70} y={132} textAnchor="middle" fontSize={13} fill={C.ink}>
          2
        </text>

        <text x={228} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
          A = 16
        </text>
        <rect x={176} y={62} width={104} height={104} fill={`${C.tangent}1f`} stroke={C.tangent} strokeWidth={2} />
        <line x1={228} y1={62} x2={228} y2={166} stroke={C.tangent} strokeDasharray="4 4" strokeWidth={1.5} />
        <line x1={176} y1={114} x2={280} y2={114} stroke={C.tangent} strokeDasharray="4 4" strokeWidth={1.5} />
        {[
          [202, 93],
          [254, 93],
          [202, 145],
          [254, 145],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y} textAnchor="middle" fontSize={12} fill={C.tangent}>
            {i + 1}
          </text>
        ))}
        <text x={228} y={184} textAnchor="middle" fontSize={13} fill={C.ink}>
          4
        </text>

        {/* Triángulos 3-4-5 y 6-8-10 (15 px por unidad) */}
        {beat >= 1 && (
          <g>
            <polygon points="44,274 104,274 44,229" fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2} />
            <text x={74} y={292} textAnchor="middle" fontSize={13} fill={C.ink}>
              4
            </text>
            <text x={36} y={256} textAnchor="end" fontSize={13} fill={C.ink}>
              3
            </text>
            <text x={112} y={268} fontSize={13} fontWeight={700} fill={C.curve}>
              A = 6
            </text>

            <polygon points="176,274 296,274 176,184" fill={`${C.point}1f`} stroke={C.point} strokeWidth={2} />
            <text x={236} y={292} textAnchor="middle" fontSize={13} fill={C.ink}>
              8
            </text>
            <text x={168} y={234} textAnchor="end" fontSize={13} fill={C.ink}>
              6
            </text>
            <text x={304} y={268} fontSize={13} fontWeight={700} fill={C.point}>
              A = 24
            </text>
          </g>
        )}
        {beat >= 2 && (
          <g>
            <line x1={236} y1={274} x2={236} y2={229} stroke={C.point} strokeDasharray="4 4" strokeWidth={1.4} />
            <line x1={176} y1={229} x2={236} y2={229} stroke={C.point} strokeDasharray="4 4" strokeWidth={1.4} />
            <line x1={176} y1={229} x2={236} y2={274} stroke={C.point} strokeDasharray="4 4" strokeWidth={1.4} />
            {[
              [194, 264],
              [254, 264],
              [194, 222],
              [218, 250],
            ].map(([x, y], i) => (
              <text key={i} x={x} y={y} textAnchor="middle" fontSize={12} fill={C.point}>
                {i + 1}
              </text>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}

const { px, py, unx, uny } = board(26, 44, 266);

export default function E43FigurasSemejantes() {
  const [state, setState] = useNotebookState("n2e-43", INITIAL, validate);
  const result = state.checked ? checkSimilarRectangle(state.w, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Misma forma, razón de semejanza",
      beats: 3,
      tutor: {
        say: ["Dos figuras son semejantes si conservan los ángulos y todos los lados cambian por el mismo factor k."],
        doubts: [
          {
            id: "rectangulos",
            label: "¿Cómo sé si dos rectángulos son semejantes?",
            message: "Divide base entre base y altura entre altura: si los dos cocientes coinciden, son semejantes.",
          },
        ],
      },
    },
    {
      title: "Escalas en planos y mapas",
      beats: 3,
      tutor: {
        say: ["La escala 1 : n significa que 1 unidad del plano equivale a n unidades iguales en la realidad."],
        doubts: [
          {
            id: "unidades",
            label: "¿Por qué pasar primero a centímetros?",
            message: "Porque una escala compara la misma unidad en el papel y en el terreno.",
          },
          {
            id: "hallar-escala",
            label: "¿Cómo hallo la escala de un mapa?",
            message: "Pasa las dos medidas a la misma unidad y divide. Si 35 cm del mapa son 700 km: 700 km = 70 000 000 cm y 70 000 000 : 35 = 2 000 000, así que la escala es 1 : 2 000 000.",
          },
        ],
      },
    },
    {
      title: "Longitudes por k, áreas por k²",
      beats: 3,
      tutor: {
        say: ["Si multiplicas los lados por k, el área queda multiplicada por k², no por k."],
        doubts: [
          {
            id: "cuadrados",
            label: "¿Por qué k²?",
            message: "Porque tanto la base como la altura se multiplican por k, así que el producto base · altura se multiplica por k · k = k².",
          },
        ],
      },
    },
    {
      title: "Reto: rectángulo semejante de área 24 u²",
      done: solved,
      tutor: {
        say: ["Multiplica base y altura del rectángulo 3 × 2 por la misma razón k para llegar a 24 u²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El azul tiene área 6 u². Para pasar de 6 a 24 multiplicamos el área por 4 = 2², luego k = 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-43"
      title="Figuras semejantes"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · proporción entre lados">
                Misma forma, razón de semejanza
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos figuras son <strong>semejantes</strong> si tienen los mismos ángulos y todos sus lados se multiplican por el mismo número, la <strong>razón de semejanza k</strong>.
                  </p>
                  <Formula tex={String.raw`\text{base: } \dfrac{6}{3} = 2, \qquad \text{altura: } \dfrac{4}{2} = 2 \;\Rightarrow\; k = 2`} />
                  <Reveal at={1} beat={beat}>
                    <p>El rectángulo 4 × 3 no es semejante al 3 × 2: base y altura crecen distinto.</p>
                    <Formula tex={String.raw`\dfrac{4}{3} \approx 1{,}33 \neq \dfrac{3}{2} = 1{,}5`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Colocados en la misma esquina, los semejantes comparten la <strong>diagonal</strong>. El que no lo es se sale de ella.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <SameCornerRectangles beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · planos y maquetas">
                Escalas en planos y mapas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>escala 1 : n</strong> dice que 1 cm del plano son n cm en la realidad. A escala 1 : 2 000:
                  </p>
                  <Formula tex={String.raw`1\text{ cm} \to 2\,000\text{ cm} = 20\text{ m}`} />
                  <Reveal at={1} beat={beat}>
                    <p>Del plano a la realidad, se <strong>multiplica</strong> por 2 000:</p>
                    <Formula tex={String.raw`6\text{ cm} \to 6 \cdot 2\,000 = 12\,000\text{ cm} = 120\text{ m}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De la realidad al plano, se <strong>divide</strong>, con todo en centímetros:</p>
                    <Formula tex={String.raw`50\text{ m} = 5\,000\text{ cm} \to 5\,000 : 2\,000 = 2{,}5\text{ cm}`} />
                  </Reveal>
                </div>
                <div>
                  <ScaleRulers beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuidado con la superficie">
                Longitudes por k, áreas por k²
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si dos figuras son semejantes con razón k, las <strong>longitudes</strong> se multiplican por k, pero las <strong>áreas</strong> se multiplican por <strong>k²</strong>.
                  </p>
                  <Formula tex={String.raw`\text{lado } 2 \to 4\ (k = 2): \quad A = 4 \to 16 = 4 \cdot 2^2`} />
                  <Reveal at={1} beat={beat}>
                    <p>Lo mismo en el triángulo 3, 4, 5 ampliado con k = 2:</p>
                    <Formula tex={String.raw`A = \dfrac{4 \cdot 3}{2} = 6 \;\longrightarrow\; A' = \dfrac{8 \cdot 6}{2} = 24 = 6 \cdot 2^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`A' = k^2 \cdot A`} />
                    <Note tone="red">
                      Al duplicar los lados, el área no se duplica: caben 4 copias de la figura original.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <AreaCopies beat={beat} />
                </div>
              </div>
            </>
          );
        }

        const color = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Rectángulo semejante de área 24 u²
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el vértice P para construir un rectángulo <strong>semejante</strong> al azul (3 × 2, base horizontal) que tenga <strong>área 24 u²</strong>.
                </p>
                <Formula tex={String.raw`A_{\text{azul}} = 6\text{ u}^2 \qquad A = 24\text{ u}^2`} />
                <Note tone="blue">
                  Base y altura deben multiplicarse por el mismo k. Piensa cuánto crece el área.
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
                  aria-label={`Reto: rectángulo de base ${es(state.w)} y altura ${es(state.h)} junto al modelo 3 por 2`}
                >
                  <g pointerEvents="none">
                    <GridLines u={26} ox={44} oy={266} cols={15} rows={8} />
                    {/* Modelo azul 3 × 2 en [1, 1]..[4, 3] */}
                    <rect
                      x={px(1)}
                      y={py(3)}
                      width={3 * 26}
                      height={2 * 26}
                      fill={`${C.curve}26`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    <text x={px(2.5)} y={py(3) - 10} textAnchor="middle" fontSize={13} fill={C.curve}>
                      modelo
                    </text>
                    <text x={px(2.5)} y={py(1) + 18} textAnchor="middle" fontSize={13} fill={C.curve}>
                      3
                    </text>
                    <text x={px(1) - 8} y={py(2) + 4} textAnchor="end" fontSize={13} fill={C.curve}>
                      2
                    </text>

                    {/* Construcción del alumno desde (5, 1) */}
                    <rect
                      x={px(5)}
                      y={py(1 + state.h)}
                      width={state.w * 26}
                      height={state.h * 26}
                      fill={`${color}24`}
                      stroke={color}
                      strokeWidth={2.2}
                    />
                    <text x={px(5 + state.w / 2)} y={py(1) + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
                      {es(state.w)}
                    </text>
                    <text x={px(5) - 8} y={py(1 + state.h / 2) + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={color}>
                      {es(state.h)}
                    </text>
                  </g>

                  <DraggablePoint
                    x={px(5 + state.w)}
                    y={py(1 + state.h)}
                    label="Vértice P del rectángulo"
                    color={color}
                    step={26}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        w: snapW(unx(mx) - 5),
                        h: snapH(uny(my) - 1),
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
