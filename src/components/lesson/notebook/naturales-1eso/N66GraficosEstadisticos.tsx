"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const r2 = (v: number) => Math.round(v * 100) / 100;
/** Punto de la circunferencia con el ángulo medido desde arriba, en el sentido de las agujas del reloj. */
const clock = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  r2(cx + r * Math.sin((deg * Math.PI) / 180)),
  r2(cy - r * Math.cos((deg * Math.PI) / 180)),
];
/** Sector entre dos ángulos (desde arriba, sentido horario). */
const sector = (cx: number, cy: number, r: number, a: number, b: number) => {
  const [x0, y0] = clock(cx, cy, r, a),
    [x1, y1] = clock(cx, cy, r, b);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
};
const SHADES = [C.curve, C.secant, C.tangent, C.point];

/** Explicación: 20 personas. */
const EX = [
  { n: "fútbol", f: 10 },
  { n: "baloncesto", f: 5 },
  { n: "tenis", f: 3 },
  { n: "natación", f: 2 },
];
/** Reto: 30 alumnos. */
export const SPORTS = [
  { n: "fútbol", f: 12 },
  { n: "baloncesto", f: 9 },
  { n: "tenis", f: 6 },
  { n: "natación", f: 3 },
];

const CX = 240,
  CY = 160,
  RR = 125,
  SNAP = 6;

type State = { b: number[]; checked: boolean };
const INITIAL: State = { b: [90, 180, 270], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!Array.isArray(s.b) || s.b.length !== 3) return { b: INITIAL.b, checked: s.checked === true };
  const b = s.b.map((v, i) => Math.round(num(v, INITIAL.b[i]!, SNAP, 360 - SNAP) / SNAP) * SNAP);
  const ok = b[0]! < b[1]! && b[1]! < b[2]!;
  return { b: ok ? b : INITIAL.b, checked: s.checked === true };
};

export const spans = (b: number[]) => [b[0]!, b[1]! - b[0]!, b[2]! - b[1]!, 360 - b[2]!];

/** Reto: diagrama de sectores de los deportes de 30 alumnos (12° por alumno). */
export function checkPie(b: number[]) {
  const sp = spans(b);
  const i = sp.findIndex((a, k) => a !== SPORTS[k]!.f * 12);
  if (i < 0) return { ok: true, message: "Conseguido: 360° : 30 = 12° por alumno. 144°, 108°, 72° y 36°." };
  return { ok: false, message: `${SPORTS[i]!.n[0]!.toUpperCase()}${SPORTS[i]!.n.slice(1)} ocupa ${sp[i]}°, y lo eligieron ${SPORTS[i]!.f} de los 30 alumnos.` };
}

export default function N66GraficosEstadisticos() {
  const [state, setState] = useNotebookState("n1e-66", INITIAL, validate);
  const result = state.checked ? checkPie(state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Barras e histograma",
      beats: 3,
      tutor: {
        say: ["En los dos, la altura de cada barra es la frecuencia."],
        doubts: [
          {
            id: "huecos",
            label: "¿Por qué el histograma no tiene huecos?",
            message: "Porque los intervalos son continuos: donde acaba uno empieza el siguiente, 150–155, 155–160…",
          },
        ],
      },
    },
    {
      title: "Diagrama de sectores",
      beats: 3,
      tutor: {
        say: ["Cada valor ocupa un sector con un ángulo proporcional a su frecuencia."],
        doubts: [
          {
            id: "porcentaje",
            label: "¿Y con porcentajes?",
            message: "Un 25 % es la cuarta parte del círculo: 90°. Cada 1 % son 3,6°.",
          },
        ],
      },
    },
    {
      title: "Reto: los deportes",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra las tres separaciones para que cada deporte tenga el ángulo que le corresponde."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "360° entre 30 alumnos: cada alumno vale 12°.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-66"
      title="Gráficos estadísticos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const bars = [8, 5, 3, 4];
          const hist = [2, 5, 8, 4, 1];
          const hx = 260,
            hw = 38,
            base = 260,
            k = 22;
          return (
            <>
              <PageHeading eyebrow="Explicar · la altura es la frecuencia">Barras e histograma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Diagrama de barras:</strong> barras separadas. Para variables cualitativas o con pocos valores, como el deporte favorito.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Histograma:</strong> rectángulos pegados. Para muchos valores numéricos agrupados en intervalos, como la estatura.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Uniendo los puntos medios de lo alto de cada rectángulo sale el polígono de frecuencias.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de barras e histograma">
                    <line x1={20} x2={220} y1={base} y2={base} stroke={C.ink} strokeWidth={1.6} />
                    {bars.map((f, i) => (
                      <g key={i}>
                        <rect x={40 + i * 46} y={base - f * k} width={22} height={f * k} fill={`${SHADES[i]}55`} stroke={SHADES[i]} strokeWidth={2} />
                        <text x={51 + i * 46} y={base + 18} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {EX[i]!.n.slice(0, 4)}.
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <line x1={hx - 10} x2={hx + 5 * hw + 20} y1={base} y2={base} stroke={C.ink} strokeWidth={1.6} />
                        {hist.map((f, i) => (
                          <rect key={i} x={hx + i * hw} y={base - f * k} width={hw} height={f * k} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                        ))}
                        {[150, 155, 160, 165, 170, 175].map((v, i) => (
                          <text key={v} x={hx + i * hw} y={base + 18} textAnchor="middle" fontSize={11} fill={C.ink}>
                            {v}
                          </text>
                        ))}
                        <text x={hx + 2.5 * hw} y={base + 40} textAnchor="middle" fontSize={12} fill={C.muted}>
                          estatura (cm)
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <polyline
                        points={[`${hx - hw / 2},${base}`, ...hist.map((f, i) => `${hx + (i + 0.5) * hw},${base - f * k}`), `${hx + 5.5 * hw},${base}`].join(" ")}
                        fill="none"
                        stroke={C.secant}
                        strokeWidth={2.6}
                      />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const starts = EX.map((_, i) => EX.slice(0, i).reduce((a, e) => a + e.f * 18, 0));
          return (
            <>
              <PageHeading eyebrow="Explicar · ángulos proporcionales">Diagrama de sectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Deporte favorito de 20 personas: 10, 5, 3 y 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El círculo entero, 360°, se reparte entre las 20 personas:</p>
                    <Formula tex="360^\circ : 20 = 18^\circ \text{ por persona}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada sector: frecuencia por 18°. Juntos suman 360°.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de sectores de cuatro deportes">
                    {EX.map((e, i) => {
                      const a = starts[i]!,
                        b = a + e.f * 18;
                      const [lx, ly] = clock(170, 160, 80, (a + b) / 2);
                      return (
                        <g key={e.n}>
                          <path d={sector(170, 160, 130, a, b)} fill={`${SHADES[i]}55`} stroke={SHADES[i]} strokeWidth={2} />
                          {beat >= 2 && (
                            <text x={lx} y={ly + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
                              {e.f * 18}°
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {EX.map((e, i) => (
                      <g key={`l${e.n}`}>
                        <rect x={330} y={80 + i * 34} width={16} height={16} fill={`${SHADES[i]}55`} stroke={SHADES[i]} />
                        <text x={354} y={93 + i * 34} fontSize={14} fill={C.ink}>
                          {e.n} · {e.f}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const b = state.b;
        const sp = spans(b);
        const bounds = [0, ...b, 360];
        const solved = result?.ok === true;
        const moveHandle = (i: number) => (mx: number, my: number) => {
          let deg = (Math.atan2(mx - CX, CY - my) * 180) / Math.PI;
          if (deg < 0) deg += 360;
          const snapped = Math.round(deg / SNAP) * SNAP;
          setState((s) => {
            const lo = i === 0 ? SNAP : s.b[i - 1]! + SNAP;
            const hi = i === 2 ? 360 - SNAP : s.b[i + 1]! - SNAP;
            return { b: s.b.map((v, j) => (j === i ? Math.max(lo, Math.min(hi, snapped)) : v)), checked: false };
          });
        };
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los deportes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Deporte favorito de 30 alumnos. Arrastra las separaciones para que cada sector tenga su ángulo.</p>
                <table className="nb-table">
                  <tbody>
                    {SPORTS.map((s, i) => (
                      <tr key={s.n}>
                        <td>
                          <span style={{ display: "inline-block", width: 12, height: 12, background: `${SHADES[i]}88`, marginRight: 8 }} />
                          {s.n}
                        </td>
                        <td>{s.f} alumnos</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="nb-caption">Las separaciones se mueven de 6° en 6°.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de sectores con separaciones móviles">
                  {SPORTS.map((s, i) => {
                    const [lx, ly] = clock(CX, CY, RR * 0.62, (bounds[i]! + bounds[i + 1]!) / 2);
                    return (
                      <g key={s.n} pointerEvents="none">
                        <path d={sector(CX, CY, RR, bounds[i]!, bounds[i + 1]!)} fill={`${SHADES[i]}${solved ? "88" : "55"}`} stroke={solved ? C.tangent : SHADES[i]} strokeWidth={2} />
                        <text x={lx} y={ly + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {sp[i]}°
                        </text>
                      </g>
                    );
                  })}
                  {b.map((deg, i) => {
                    const [hx, hy] = clock(CX, CY, RR, deg);
                    return <DraggablePoint key={i} x={hx} y={hy} label={`Separación ${i + 1}`} color={solved ? C.tangent : C.ink} step={6} onMove={moveHandle(i)} />;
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
