"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const PODIO_SRC = "/lesson/notebook/estadistica-2eso/podio.png";

function PodioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y + 2} width={16} height={18} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 8} y={y - 10} width={16} height={30} rx={2} fill="#fde68a" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x + 8} y={y + 7} width={16} height={13} rx={2} fill="#ede9fe" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x} cy={y - 19} r={6} fill="#fde047" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

/** Calcula suma, media, mediana y modas de una lista de números. */
export function summarizeCentral(data: number[]) {
  const sum = data.reduce((a, b) => a + b, 0);
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  const median = n % 2 === 1 ? sorted[(n - 1) / 2]! : (sorted[n / 2 - 1]! + sorted[n / 2]!) / 2;
  const counts = new Map<number, number>();
  for (const v of sorted) counts.set(v, (counts.get(v) ?? 0) + 1);
  const top = Math.max(...counts.values());
  const modes = top > 1 ? [...counts.entries()].filter(([, c]) => c === top).map(([v]) => v) : [];
  return { sum, mean: sum / n, median, modes, sorted };
}

/** Validador puro: cinco datos con media 7, mediana 6 y moda única 5. */
export function checkCentralTendency(data: number[]) {
  const { sum, mean, median, modes, sorted } = summarizeCentral(data);
  const list = sorted.join(", ");
  if (Math.abs(mean - 7) > 1e-9) {
    return {
      ok: false,
      message: `La media es ${es(mean, 2)}: para que valga 7, los cinco datos tienen que sumar 35, y ahora suman ${sum}.`,
    };
  }
  if (Math.abs(median - 6) > 1e-9) {
    return {
      ok: false,
      message: `Ordenados: ${list}. La mediana actual es ${es(median, 2)}, y debe ser 6.`,
    };
  }
  if (modes.length === 0) {
    return {
      ok: false,
      message: `Ordenados: ${list}. Ningún valor se repite: no hay moda, y tiene que ser 5.`,
    };
  }
  if (modes.length > 1) {
    return {
      ok: false,
      message: `Ordenados: ${list}. Hay empate de modas (${modes.join(" y ")}). Solo el 5 debe repetirse más.`,
    };
  }
  if (modes[0] !== 5) {
    return {
      ok: false,
      message: `Ordenados: ${list}. La moda actual es ${modes[0]}, y tiene que ser 5.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: ${list}. Media 35 : 5 = 7, mediana 6 y moda 5.`,
  };
}

const RAW_NINE = [4, 1, 0, 7, 1, 2, 6, 1, 5];
const SORTED_NINE = [...RAW_NINE].sort((a, b) => a - b);
const EVEN_SIX = [1, 3, 3, 5, 7, 9];
const TABLE_ROWS = [
  { x: 0, f: 5, cum: 5 },
  { x: 1, f: 12, cum: 17 },
  { x: 2, f: 15, cum: 32 },
  { x: 3, f: 6, cum: 38 },
  { x: 4, f: 2, cum: 40 },
];

const OY = 278;
const U = 19;
const BAR_W = 40;
const colX = (i: number) => 86 + i * 72;

type State = { d: number[]; checked: boolean };
const INITIAL: State = { d: [3, 5, 7, 9, 11], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d =
    Array.isArray(s.d) && s.d.length === 5
      ? s.d.map((v, i) => Math.round(num(v, INITIAL.d[i]!, 1, 12)))
      : INITIAL.d;
  return { d, checked: s.checked === true };
};

export default function E68MediaMedianaModa() {
  const [state, setState] = useNotebookState("n2e-68", INITIAL, validate);
  const result = state.checked ? checkCentralTendency(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los tres promedios",
      beats: 3,
      tutor: {
        say: ["La media reparte el total por igual; la mediana es el dato central tras ordenar; la moda es el valor más frecuente."],
        doubts: [
          {
            id: "cualitativa",
            label: "¿Qué pasa con datos cualitativos?",
            message: "Con palabras no hay media ni mediana: solo se puede calcular la moda.",
          },
        ],
      },
    },
    {
      title: "Mediana par y extremos",
      beats: 3,
      tutor: {
        say: ["Con un número par de datos la mediana promedia los dos centrales, y resiste mejor los valores extremos."],
        doubts: [
          {
            id: "extremo",
            label: "¿Por qué la media cambia tanto?",
            message: "Porque la media suma todos los datos; un valor muy alto tira de la suma hacia arriba.",
          },
        ],
      },
    },
    {
      title: "Con tabla de frecuencias",
      beats: 3,
      tutor: {
        say: ["En una tabla se multiplica cada valor xᵢ por su frecuencia fᵢ antes de dividir entre N."],
        doubts: [
          {
            id: "mediana-tabla",
            label: "¿Cómo saco la mediana de la tabla?",
            message: "Con N = 40 busca los puestos 20.º y 21.º usando las frecuencias acumuladas: ambos caen en x = 2.",
          },
        ],
      },
    },
    {
      title: "Reto: tres condiciones",
      done: solved,
      tutor: {
        say: ["Ajusta las cinco barras para lograr media 7, mediana 6 y moda única 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Media 7 con 5 datos significa suma 35. Pon dos 5, un 6 en el centro y dos números distintos mayores que sumen 19.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-68"
      title="Media, mediana y moda"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const barX = (v: number) => 60 + v * 50;
          const fulcrum = barX(3);
          return (
            <>
              <PageHeading eyebrow="Explicar · tres medidas de centro">Los tres promedios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Goles marcados en 9 partidos: <strong>4, 1, 0, 7, 1, 2, 6, 1, 5</strong>.
                  </p>
                  <Formula tex="\bar{x} = \dfrac{27}{9} = 3" />
                  <p>La media es el punto donde las barras quedan en equilibrio.</p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ordenados: 0, 1, 1, 1, <strong>2</strong>, 4, 5, 6, 7. El dato central es la mediana:{" "}
                      <strong>Me = 2</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El 1 sale tres veces, más que ningún otro: <strong>Mo = 1</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Goles de nueve partidos: media 3, mediana 2 y moda 1"
                  >
                    <text x={240} y={40} textAnchor="middle" fontSize={14} fill={C.muted}>
                      {beat === 0 ? "Datos tal como se anotaron" : "Datos ordenados: el 5.º es el central"}
                    </text>
                    {(beat === 0 ? RAW_NINE : SORTED_NINE).map((v, i) => {
                      const cx = 54 + i * 46;
                      const isCenter = beat >= 1 && i === 4;
                      const isMode = beat >= 2 && v === 1;
                      const stroke = isCenter ? C.secant : isMode ? C.tangent : C.curve;
                      const fill = isCenter ? `${C.secant}33` : isMode ? `${C.tangent}28` : "#ffffff";
                      return (
                        <g key={i}>
                          <circle cx={cx} cy={80} r={18} fill={fill} stroke={stroke} strokeWidth={2} />
                          <text x={cx} y={86} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                            {v}
                          </text>
                        </g>
                      );
                    })}

                    {/* Barras de frecuencia de 0 a 7 goles */}
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((val) => {
                      const count = RAW_NINE.filter((x) => x === val).length;
                      const bx = barX(val);
                      const isMode = beat >= 2 && val === 1;
                      const isMedian = beat === 1 && val === 2;
                      const stroke = isMode ? C.tangent : isMedian ? C.secant : C.curve;
                      return (
                        <g key={val}>
                          {count > 0 && (
                            <rect
                              x={bx - 15}
                              y={260 - count * 40}
                              width={30}
                              height={count * 40}
                              fill={`${stroke}2a`}
                              stroke={stroke}
                              strokeWidth={2}
                            />
                          )}
                          <text x={bx} y={278} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {val}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={30} y1={260} x2={450} y2={260} stroke={C.ink} strokeWidth={1.6} />

                    {/* La media como punto de apoyo */}
                    <path
                      d={`M${fulcrum},286 L${fulcrum - 10},304 L${fulcrum + 10},304 Z`}
                      fill={`${C.point}55`}
                      stroke={C.point}
                      strokeWidth={1.6}
                    />
                    <text x={fulcrum + 16} y={302} fontSize={14} fontWeight={600} fill={C.point}>
                      x̄ = 3
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const withOutlier = [1, 3, 3, 5, 7, 27];
          const shown = beat >= 2 ? withOutlier : EVEN_SIX;
          return (
            <>
              <PageHeading eyebrow="Explicar · número par y valores extremos">Mediana par y extremos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si hay un número <strong>par</strong> de datos ordenados, la mediana es el promedio de los dos
                    centrales:
                  </p>
                  <Formula tex="1, 3, 3, 5, 7, 9 \;\Rightarrow\; Me = \dfrac{3 + 5}{2} = 4" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      La media es 28 : 6 ≈ {es(28 / 6, 2)}, algo mayor que 4: el 9 tira de ella hacia arriba.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Si el 9 pasa a ser 27, la media salta a 46 : 6 ≈ {es(46 / 6, 2)}, pero la mediana sigue en 4.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Mediana de seis datos y efecto de un dato extremo frente a la media"
                  >
                    {shown.map((v, i) => {
                      const cx = 68 + i * 68;
                      const central = i === 2 || i === 3;
                      const outlier = beat >= 2 && i === 5;
                      const stroke = outlier ? "#b3423d" : central ? C.secant : C.curve;
                      return (
                        <g key={i}>
                          <rect
                            x={cx - 24}
                            y={56}
                            width={48}
                            height={44}
                            rx={8}
                            fill={central ? `${C.secant}24` : outlier ? "#b3423d22" : "#ffffff"}
                            stroke={stroke}
                            strokeWidth={2}
                          />
                          <text x={cx} y={84} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink}>
                            {v}
                          </text>
                        </g>
                      );
                    })}
                    <text x={240} y={130} textAnchor="middle" fontSize={15} fill={C.secant}>
                      Centrales: 3 y 5 → Me = 4
                    </text>

                    {/* Escala 0..30 comparando Me y x̄ */}
                    <line x1={40} y1={226} x2={440} y2={226} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 5, 10, 15, 20, 25, 30].map((tick) => {
                      const tx = 40 + (tick / 30) * 400;
                      return (
                        <g key={tick}>
                          <line x1={tx} y1={221} x2={tx} y2={231} stroke={C.ink} strokeWidth={1.2} />
                          <text x={tx} y={248} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {tick}
                          </text>
                        </g>
                      );
                    })}

                    <circle cx={40 + (4 / 30) * 400} cy={226} r={7} fill={C.secant} />
                    <text x={40 + (4 / 30) * 400} y={206} textAnchor="middle" fontSize={13} fill={C.secant}>
                      Me = 4
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle
                          cx={40 + ((beat >= 2 ? 46 / 6 : 28 / 6) / 30) * 400}
                          cy={226}
                          r={7}
                          fill={beat >= 2 ? "#b3423d" : C.curve}
                        />
                        <text
                          x={40 + ((beat >= 2 ? 46 / 6 : 28 / 6) / 30) * 400}
                          y={274}
                          textAnchor="middle"
                          fontSize={13}
                          fill={beat >= 2 ? "#b3423d" : C.curve}
                        >
                          {beat >= 2 ? `x̄ ≈ ${es(46 / 6, 2)}` : `x̄ ≈ ${es(28 / 6, 2)}`}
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
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por la frecuencia">Con tabla de frecuencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una tabla con <strong>N = 40</strong> alumnos, cada valor x<sub>i</sub> aporta x<sub>i</sub> · f
                    <sub>i</sub> a la suma total:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\bar{x} = \dfrac{0\cdot 5 + 1\cdot 12 + 2\cdot 15 + 3\cdot 6 + 4\cdot 2}{40} = \dfrac{68}{40} = 1{,}7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los datos 20.º y 21.º quedan en el tramo acumulado 18–32 → <strong>Me = 2</strong> y{" "}
                      <strong>Mo = 2</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Tabla de frecuencias con acumuladas hasta 40 para hallar media y mediana"
                  >
                    <Sketch
                      src={PODIO_SRC}
                      x={430}
                      y={54}
                      w={50}
                      h={50}
                      fallback={<PodioFallback x={430} y={54} />}
                    />
                    <text x={58} y={38} textAnchor="middle" fontSize={13} fill={C.muted}>
                      x
                      <tspan dy={3} fontSize={10}>
                        i
                      </tspan>
                    </text>
                    <text x={136} y={38} textAnchor="middle" fontSize={13} fill={C.muted}>
                      f
                      <tspan dy={3} fontSize={10}>
                        i
                      </tspan>
                    </text>
                    {beat >= 1 && (
                      <text x={228} y={38} textAnchor="middle" fontSize={13} fill={C.muted}>
                        x
                        <tspan dy={3} fontSize={10}>
                          i
                        </tspan>
                        <tspan dy={-3}> · f</tspan>
                        <tspan dy={3} fontSize={10}>
                          i
                        </tspan>
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={332} y={38} textAnchor="middle" fontSize={13} fill={C.muted}>
                        F acum.
                      </text>
                    )}
                    <line x1={32} y1={48} x2={382} y2={48} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.3} />

                    {TABLE_ROWS.map((row, idx) => {
                      const y = 78 + idx * 34;
                      const highlight = beat >= 2 && row.x === 2;
                      return (
                        <g key={row.x}>
                          {highlight && (
                            <rect
                              x={32}
                              y={y - 18}
                              width={350}
                              height={28}
                              rx={6}
                              fill={`${C.tangent}22`}
                              stroke={C.tangent}
                              strokeWidth={1.3}
                            />
                          )}
                          <text x={58} y={y} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {row.x}
                          </text>
                          <text x={136} y={y} textAnchor="middle" fontSize={15} fill={C.curve}>
                            {row.f}
                          </text>
                          {beat >= 1 && (
                            <text x={228} y={y} textAnchor="middle" fontSize={15} fill={C.ink}>
                              {row.x * row.f}
                            </text>
                          )}
                          {beat >= 2 && (
                            <text x={332} y={y} textAnchor="middle" fontSize={15} fill={highlight ? C.tangent : C.muted}>
                              {row.cum}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <line x1={32} y1={232} x2={382} y2={232} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.3} />
                    <text x={58} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      Suma
                    </text>
                    <text x={136} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      40
                    </text>
                    {beat >= 1 && (
                      <text x={228} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        68
                      </text>
                    )}

                    {/* Tira acumulada de 40 datos */}
                    {beat >= 2 &&
                      TABLE_ROWS.map((row, idx) => {
                        const prev = idx === 0 ? 0 : TABLE_ROWS[idx - 1]!.cum;
                        const x0 = 32 + (prev / 40) * 416;
                        const w = (row.f / 40) * 416;
                        return (
                          <g key={`strip-${row.x}`}>
                            <rect
                              x={x0}
                              y={272}
                              width={w}
                              height={24}
                              fill={row.x === 2 ? `${C.tangent}44` : `${C.curve}22`}
                              stroke={row.x === 2 ? C.tangent : C.curve}
                              strokeWidth={1.3}
                            />
                            <text x={x0 + w / 2} y={289} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {row.x}
                            </text>
                          </g>
                        );
                      })}
                    {beat >= 2 && (
                      <line x1={32 + 208} y1={266} x2={32 + 208} y2={304} stroke={C.secant} strokeWidth={2.2} />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Tres condiciones</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Cada barra es una puntuación del 1 al 12. Arrastra su extremo superior hasta que las cinco
                  puntuaciones cumplan a la vez:
                </p>
                <Formula tex="\bar{x} = 7 \qquad Me = 6 \qquad Mo = 5\text{ (única)}" />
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
                  aria-label="Reto: cinco barras ajustables para media 7, mediana 6 y moda 5"
                >
                  <Sketch
                    src={PODIO_SRC}
                    x={436}
                    y={56}
                    w={52}
                    h={52}
                    fallback={<PodioFallback x={436} y={56} />}
                  />
                  <g pointerEvents="none">
                    {[3, 6, 9, 12].map((tick) => (
                      <g key={tick}>
                        <line
                          x1={44}
                          y1={OY - tick * U}
                          x2={412}
                          y2={OY - tick * U}
                          stroke="#e3e5f3"
                          strokeWidth={1.2}
                        />
                        <text x={34} y={OY - tick * U + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                          {tick}
                        </text>
                      </g>
                    ))}
                    <line
                      x1={44}
                      y1={OY - 7 * U}
                      x2={412}
                      y2={OY - 7 * U}
                      stroke={C.secant}
                      strokeDasharray="5 4"
                      strokeWidth={1.5}
                    />
                    <text x={418} y={OY - 7 * U + 4} fontSize={12} fill={C.secant}>
                      7
                    </text>
                    <line x1={44} y1={OY} x2={412} y2={OY} stroke={C.ink} strokeWidth={1.6} />
                  </g>

                  {state.d.map((val, i) => {
                    const x = colX(i);
                    const yTop = OY - val * U;
                    return (
                      <g key={i}>
                        <rect
                          x={x - BAR_W / 2}
                          y={yTop}
                          width={BAR_W}
                          height={val * U}
                          rx={4}
                          fill={`${col}38`}
                          stroke={col}
                          strokeWidth={2}
                          pointerEvents="none"
                        />
                        <text x={x} y={OY + 20} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink} pointerEvents="none">
                          {val}
                        </text>
                        <DraggablePoint
                          x={x}
                          y={yTop}
                          label={`Barra ${i + 1}`}
                          color={solved ? C.tangent : C.point}
                          step={U}
                          onMove={(_, my) => {
                            const next = Math.max(1, Math.min(12, Math.round((OY - my) / U)));
                            setState((s) => ({
                              d: s.d.map((w, j) => (j === i ? next : w)),
                              checked: false,
                            }));
                          }}
                        />
                      </g>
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
