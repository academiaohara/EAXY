"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const PORTAPAPELES_SRC = "/lesson/notebook/estadistica-2eso/portapapeles.png";

function PortapapelesFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 18} y={y - 22} width={36} height={46} rx={4} fill="#fdf3ae" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 12} y={y - 16} width={24} height={34} rx={2} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
      <rect x={x - 8} y={y - 26} width={16} height={7} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.5} />
      {[-7, 1, 9].map((dy) => (
        <line key={dy} x1={x - 8} y1={y + dy} x2={x + 8} y2={y + dy} stroke={C.curve} strokeWidth={1.5} strokeLinecap="round" />
      ))}
    </g>
  );
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const clock = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  r2(cx + r * Math.sin((deg * Math.PI) / 180)),
  r2(cy - r * Math.cos((deg * Math.PI) / 180)),
];
const sector = (cx: number, cy: number, r: number, a: number, b: number) => {
  const [x0, y0] = clock(cx, cy, r, a);
  const [x1, y1] = clock(cx, cy, r, b);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
};

const EX_SPORTS = [
  { name: "fútbol", f: 20, color: C.curve },
  { name: "baloncesto", f: 10, color: C.secant },
  { name: "tenis", f: 5, color: C.tangent },
  { name: "natación", f: 5, color: C.point },
];

export const SURVEY_COLORS = [
  { name: "azul", f: 15, fill: "#2563eb" },
  { name: "verde", f: 10, fill: "#16a34a" },
  { name: "amarillo", f: 10, fill: "#ca8a04" },
  { name: "rojo", f: 5, fill: "#dc2626" },
];

const CX = 240;
const CY = 160;
const RR = 120;
const SNAP = 9; // 360° : 40 personas = 9° por persona

type State = { b: number[]; checked: boolean };
const INITIAL: State = { b: [90, 180, 270], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!Array.isArray(s.b) || s.b.length !== 3) return { b: INITIAL.b, checked: s.checked === true };
  const b = s.b.map((v, i) => Math.round(num(v, INITIAL.b[i]!, SNAP, 360 - SNAP) / SNAP) * SNAP);
  const ok = b[0]! < b[1]! && b[1]! < b[2]!;
  return { b: ok ? b : INITIAL.b, checked: s.checked === true };
};

export const colorSpans = (b: number[]) => [b[0]!, b[1]! - b[0]!, b[2]! - b[1]!, 360 - b[2]!];

/** Validador puro del diagrama de sectores para 40 encuestados (9° por persona). */
export function checkSectorChart(b: number[]) {
  const sp = colorSpans(b);
  const idx = sp.findIndex((deg, k) => deg !== SURVEY_COLORS[k]!.f * SNAP);
  if (idx >= 0) {
    const item = SURVEY_COLORS[idx]!;
    const target = item.f * SNAP;
    const people = sp[idx]! / SNAP;
    return {
      ok: false,
      message: `El sector ${item.name} ocupa ${sp[idx]}° (${es(people, 1)} personas), pero lo eligieron ${item.f} de 40 personas (${item.f} · 9° = ${target}°).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 360° : 40 = 9° por persona. Azul 135°, verde 90°, amarillo 90° y rojo 45°.",
  };
}

export default function E67GraficosEstadisticos() {
  const [state, setState] = useNotebookState("n2e-67", INITIAL, validate);
  const result = state.checked ? checkSectorChart(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Barras e histograma",
      beats: 3,
      tutor: {
        say: ["En el diagrama de barras los valores están separados; en el histograma los intervalos van pegados."],
        doubts: [
          {
            id: "poligono",
            label: "¿Qué es el polígono de frecuencias?",
            message: "Es la línea quebrada que une los puntos medios del borde superior de cada barra o rectángulo.",
          },
        ],
      },
    },
    {
      title: "Diagrama de sectores",
      beats: 3,
      tutor: {
        say: ["Cada valor ocupa un ángulo proporcional a su frecuencia: (360° / N) · fₐ."],
        doubts: [
          {
            id: "grados",
            label: "¿Cómo hallo los grados por persona?",
            message: "Divide la vuelta entera (360°) entre el total de datos N. Con 40 datos, 360° : 40 = 9° por dato.",
          },
        ],
      },
    },
    {
      title: "Qué gráfico conviene",
      beats: 3,
      tutor: {
        say: ["Elige el gráfico según la variable: valores aislados, intervalos continuos o partes de un total."],
        doubts: [
          {
            id: "sectores-o-barras",
            label: "¿Cuándo prefiero sectores frente a barras?",
            message: "Cuando hay pocas categorías y interesa comparar qué fracción o porcentaje del total representa cada una.",
          },
        ],
      },
    },
    {
      title: "Reto: encuesta de colores",
      done: solved,
      tutor: {
        say: ["Arrastra las tres separaciones para repartir los 360° entre las 40 personas encuestadas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con 40 personas, cada persona vale 360° : 40 = 9°. Por ejemplo, rojo (5 personas) ocupa 5 · 9° = 45°.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-67"
      title="Gráficos estadísticos"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const bars = [4, 9, 5, 2];
          const hist = [3, 7, 10, 6, 4];
          const hx = 250;
          const hw = 38;
          const base = 256;
          const k = 18;
          return (
            <>
              <PageHeading eyebrow="Explicar · barras separadas o pegadas">Barras e histograma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>diagrama de barras</strong> representa variables cualitativas o discretas con barras{" "}
                    <strong>separadas</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>histograma</strong> agrupa variables continuas en intervalos consecutivos, con
                      rectángulos <strong>adosados</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Uniendo los puntos medios de los techos, y bajando al eje por los dos extremos, se traza el{" "}
                      <strong>polígono de frecuencias</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Diagrama de barras, histograma y polígono de frecuencias"
                  >
                    <line x1={20} y1={base} x2={212} y2={base} stroke={C.ink} strokeWidth={1.6} />
                    {bars.map((f, i) => (
                      <g key={i}>
                        <rect
                          x={36 + i * 44}
                          y={base - f * k}
                          width={24}
                          height={f * k}
                          fill={`${C.curve}44`}
                          stroke={C.curve}
                          strokeWidth={1.8}
                        />
                        <text x={48 + i * 44} y={base + 18} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {i}
                        </text>
                      </g>
                    ))}
                    <text x={116} y={294} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Goles (discreta): barras separadas
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={hx - hw / 2 - 4} y1={base} x2={hx + 5.5 * hw + 4} y2={base} stroke={C.ink} strokeWidth={1.6} />
                        {hist.map((f, i) => (
                          <rect
                            key={i}
                            x={hx + i * hw}
                            y={base - f * k}
                            width={hw}
                            height={f * k}
                            fill={`${C.tangent}38`}
                            stroke={C.tangent}
                            strokeWidth={1.8}
                          />
                        ))}
                        {[150, 155, 160, 165, 170, 175].map((v, i) => (
                          <text key={v} x={hx + i * hw} y={base + 18} textAnchor="middle" fontSize={11} fill={C.ink}>
                            {v}
                          </text>
                        ))}
                        <text x={hx + 2.5 * hw} y={294} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Estatura en cm (continua): pegados
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <polyline
                          points={[
                            `${hx - 0.5 * hw},${base}`,
                            ...hist.map((f, i) => `${hx + (i + 0.5) * hw},${base - f * k}`),
                            `${hx + 5.5 * hw},${base}`,
                          ].join(" ")}
                          fill="none"
                          stroke={C.secant}
                          strokeWidth={2.5}
                        />
                        {hist.map((f, i) => (
                          <circle
                            key={`p-${i}`}
                            cx={hx + (i + 0.5) * hw}
                            cy={base - f * k}
                            r={4}
                            fill={C.secant}
                          />
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const starts = EX_SPORTS.map((_, i) => EX_SPORTS.slice(0, i).reduce((a, s) => a + s.f * 9, 0));
          return (
            <>
              <PageHeading eyebrow="Explicar · partes de un total">Diagrama de sectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cada valor ocupa un sector circular cuyo <strong>ángulo</strong> es proporcional a su frecuencia:
                  </p>
                  <Formula tex="\text{ángulo} = \dfrac{360^\circ}{N} \cdot f_a" />
                  <Reveal at={1} beat={beat}>
                    <p>Para N = 40 personas, cada persona corresponde a:</p>
                    <Formula tex="\dfrac{360^\circ}{40} = 9^\circ \text{ por persona}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Así, 5 personas de tenis son 5 · 9° = 45°, y todos los sectores suman 360°.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Diagrama de sectores para 40 personas con 9 grados por persona"
                  >
                    {EX_SPORTS.map((s, i) => {
                      const a = starts[i]!;
                      const b = a + s.f * 9;
                      const [lx, ly] = clock(170, 160, 78, (a + b) / 2);
                      return (
                        <g key={s.name}>
                          <path
                            d={sector(170, 160, 124, a, b)}
                            fill={`${s.color}44`}
                            stroke={s.color}
                            strokeWidth={2}
                          />
                          {beat >= 2 && (
                            <text x={lx} y={ly + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                              {s.f * 9}°
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <path
                        d={sector(170, 160, 124, 0, 9)}
                        fill={C.secant}
                        fillOpacity={0.55}
                        stroke={C.ink}
                        strokeWidth={1.4}
                      />
                    )}
                    {beat >= 1 && (
                      <text x={170} y={24} textAnchor="middle" fontSize={13} fill={C.secant}>
                        1 persona = 9°
                      </text>
                    )}

                    {EX_SPORTS.map((s, i) => (
                      <g key={`leg-${s.name}`}>
                        <rect
                          x={322}
                          y={84 + i * 38}
                          width={16}
                          height={16}
                          rx={3}
                          fill={`${s.color}55`}
                          stroke={s.color}
                          strokeWidth={1.5}
                        />
                        <text x={346} y={97 + i * 38} fontSize={14} fill={C.ink}>
                          {s.name} · {s.f}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const base = 206;
          const panelX = [20, 170, 320];
          const goals = [4, 9, 5, 2];
          const weights = [3, 7, 8, 4];
          const pieStarts = EX_SPORTS.map((_, i) => EX_SPORTS.slice(0, i).reduce((a, s) => a + s.f * 9, 0));
          const captions = [
            { name: "Barras", variable: "goles por partido", color: C.curve },
            { name: "Histograma", variable: "peso en kg", color: C.tangent },
            { name: "Sectores", variable: "deporte favorito", color: C.point },
          ];
          const panelOpacity = (i: number) => (beat === i ? 1 : 0.4);
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir según los datos">Qué gráfico conviene</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El gráfico se elige según la variable y lo que se quiere destacar.</p>
                  <p>
                    <strong>Goles por partido:</strong> valores aislados → <strong>diagrama de barras</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Peso en tramos de 5 kg:</strong> variable continua → <strong>histograma</strong>, sin
                      huecos entre rectángulos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Deporte favorito de 40 alumnos:</strong> qué parte del total es cada grupo →{" "}
                      <strong>diagrama de sectores</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Tres gráficos: barras para goles, histograma para pesos y sectores para deportes"
                  >
                    <g opacity={panelOpacity(0)}>
                      <line x1={panelX[0]!} y1={base} x2={panelX[0]! + 140} y2={base} stroke={C.ink} strokeWidth={1.6} />
                      {goals.map((f, i) => {
                        const x = panelX[0]! + 26 + i * 30;
                        return (
                          <g key={i}>
                            <rect
                              x={x - 8}
                              y={base - f * 13}
                              width={16}
                              height={f * 13}
                              fill={`${C.curve}44`}
                              stroke={C.curve}
                              strokeWidth={1.8}
                            />
                            <text x={x} y={base + 16} textAnchor="middle" fontSize={11} fill={C.ink}>
                              {i}
                            </text>
                          </g>
                        );
                      })}
                    </g>

                    {beat >= 1 && (
                      <g opacity={panelOpacity(1)}>
                        <line x1={panelX[1]!} y1={base} x2={panelX[1]! + 140} y2={base} stroke={C.ink} strokeWidth={1.6} />
                        {weights.map((f, i) => (
                          <rect
                            key={i}
                            x={panelX[1]! + 14 + i * 28}
                            y={base - f * 13}
                            width={28}
                            height={f * 13}
                            fill={`${C.tangent}38`}
                            stroke={C.tangent}
                            strokeWidth={1.8}
                          />
                        ))}
                        {[40, 45, 50, 55, 60].map((v, i) => (
                          <text key={v} x={panelX[1]! + 14 + i * 28} y={base + 16} textAnchor="middle" fontSize={11} fill={C.ink}>
                            {v}
                          </text>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g opacity={panelOpacity(2)}>
                        {EX_SPORTS.map((sport, i) => (
                          <path
                            key={sport.name}
                            d={sector(panelX[2]! + 70, base - 62, 60, pieStarts[i]!, pieStarts[i]! + sport.f * 9)}
                            fill={`${sport.color}44`}
                            stroke={sport.color}
                            strokeWidth={2}
                          />
                        ))}
                      </g>
                    )}

                    {captions.map((c, i) =>
                      beat >= i ? (
                        <g key={c.name} opacity={panelOpacity(i)}>
                          <text x={panelX[i]! + 70} y={base + 46} textAnchor="middle" fontSize={15} fontWeight={600} fill={c.color}>
                            {c.name}
                          </text>
                          <text x={panelX[i]! + 70} y={base + 66} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {c.variable}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const b = state.b;
        const bounds = [0, ...b, 360];
        const moveHandle = (i: number) => (mx: number, my: number) => {
          let deg = (Math.atan2(mx - CX, CY - my) * 180) / Math.PI;
          if (deg < 0) deg += 360;
          const snapped = Math.round(deg / SNAP) * SNAP;
          setState((s) => {
            const lo = i === 0 ? SNAP : s.b[i - 1]! + SNAP;
            const hi = i === 2 ? 360 - SNAP : s.b[i + 1]! - SNAP;
            return {
              b: s.b.map((v, j) => (j === i ? Math.max(lo, Math.min(hi, snapped)) : v)),
              checked: false,
            };
          });
        };

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encuesta de colores</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En una encuesta a <strong>40 personas</strong>, estos fueron sus colores favoritos. Arrastra las tres
                  separaciones del círculo hasta que cada sector tenga su ángulo.
                </p>
                <table className="nb-table">
                  <tbody>
                    {SURVEY_COLORS.map((c) => (
                      <tr key={c.name}>
                        <td>
                          <span
                            style={{
                              display: "inline-block",
                              width: 11,
                              height: 11,
                              borderRadius: 2,
                              background: c.fill,
                              opacity: 0.7,
                              marginRight: 8,
                            }}
                          />
                          {c.name}
                        </td>
                        <td>{c.f} personas</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="nb-caption">Cada marquita del borde es un salto de 9°.</p>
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
                  aria-label="Reto: diagrama de sectores con tres separaciones móviles"
                >
                  <Sketch
                    src={PORTAPAPELES_SRC}
                    x={426}
                    y={62}
                    w={46}
                    h={56}
                    fallback={<PortapapelesFallback x={426} y={62} />}
                  />
                  <g pointerEvents="none">
                    {SURVEY_COLORS.map((c, i) => (
                      <path
                        key={c.name}
                        d={sector(CX, CY, RR, bounds[i]!, bounds[i + 1]!)}
                        fill={solved ? `${C.tangent}44` : `${c.fill}38`}
                        stroke={solved ? C.tangent : c.fill}
                        strokeWidth={2}
                      />
                    ))}
                    {/* Una marca por persona (9°) y una más larga cada 90° */}
                    {Array.from({ length: 360 / SNAP }, (_, k) => {
                      const deg = k * SNAP;
                      const long = deg % 90 === 0;
                      const [x0, y0] = clock(CX, CY, RR + 3, deg);
                      const [x1, y1] = clock(CX, CY, RR + (long ? 12 : 7), deg);
                      return <line key={deg} x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.muted} strokeWidth={long ? 1.6 : 1} />;
                    })}
                    {[0, 90, 180, 270].map((deg) => {
                      const [lx, ly] = clock(CX, CY, RR + 30, deg);
                      return (
                        <text key={deg} x={lx} y={ly + 5} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {deg}°
                        </text>
                      );
                    })}
                  </g>
                  {b.map((deg, i) => {
                    const [hx, hy] = clock(CX, CY, RR, deg);
                    return (
                      <DraggablePoint
                        key={i}
                        x={hx}
                        y={hy}
                        label={`Separación ${i + 1}`}
                        color={solved ? C.tangent : C.ink}
                        step={SNAP}
                        onMove={moveHandle(i)}
                      />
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
