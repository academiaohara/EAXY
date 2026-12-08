"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, angleOf, Dot, regular } from "../naturales-1eso/geo";

type Pt = readonly [number, number];

const r2 = (v: number) => Math.round(v * 100) / 100;
const poly = (pts: readonly Pt[]) => `M${pts.map((p) => p.join(",")).join(" L")} Z`;

/** Rayita de «lados iguales» en el punto medio de pq (píxeles). */
function Tick({ p, q, color }: { p: Pt; q: Pt; color: string }) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  const ux = (q[0] - p[0]) / len;
  const uy = (q[1] - p[1]) / len;
  const mx = (p[0] + q[0]) / 2;
  const my = (p[1] + q[1]) / 2;
  return <line x1={r2(mx - uy * 8)} y1={r2(my + ux * 8)} x2={r2(mx + uy * 8)} y2={r2(my - ux * 8)} stroke={color} strokeWidth={1.8} />;
}

/** Arco del ángulo central entre los radios que van a p y a q (en sentido antihorario de p a q). */
function CentralArc({ cx, cy, p, q, r, color, label }: { cx: number; cy: number; p: Pt; q: Pt; r: number; color: string; label?: string }) {
  return <AngleArc x={cx} y={cy} from={angleOf(cx, cy, p[0], p[1])} to={angleOf(cx, cy, q[0], q[1])} r={r} color={color} label={label} />;
}

export const POLYGON_NAMES: Record<number, string> = {
  3: "triángulo equilátero",
  4: "cuadrado",
  5: "pentágono regular",
  6: "hexágono regular",
  7: "heptágono regular",
  8: "octógono regular",
  9: "eneágono regular",
  10: "decágono regular",
  11: "endecágono regular",
  12: "dodecágono regular",
};

type State = { n: number; pos: number; exploreN: number; checked: boolean };
const INITIAL: State = { n: 5, pos: 2, exploreN: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    n: Math.round(num(s.n, INITIAL.n, 3, 12)),
    pos: Math.round(num(s.pos, INITIAL.pos, 0, 10)),
    exploreN: Math.round(num(s.exploreN, INITIAL.exploreN, 3, 10)),
    checked: s.checked === true,
  };
};

/** Reto 2.º ESO: polígono con ángulo central 45° (octógono) y apotema trazada al punto medio (pos = 5 de 10). */
export function checkRegularChallenge(n: number, pos: number) {
  const central = 360 / n;
  if (n !== 8) {
    return {
      ok: false,
      message: `Con ${n} lados, el ángulo central mide 360° : ${n} ${plainRelation(central, 2)}°. ${central > 45 ? "Es mayor que 45°: hacen falta más lados." : "Es menor que 45°: sobran lados."}`,
    };
  }
  if (pos !== 5) {
    return {
      ok: false,
      message: `El ángulo central ya mide 360° : 8 = 45°, pero OM no es la apotema: M está al ${pos * 10} % del lado. La apotema es perpendicular al lado y cae en su punto medio.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: octógono regular (ángulo central 360° : 8 = 45°) y OM es su apotema, perpendicular al lado en su punto medio.",
  };
}

export default function E47PoligonosRegulares() {
  const [state, setState] = useNotebookState("n2e-47", INITIAL, validate);
  const result = state.checked ? checkRegularChallenge(state.n, state.pos) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Polígono regular y ángulo central",
      beats: 3,
      tutor: {
        say: ["Un polígono regular cumple dos condiciones a la vez: lados iguales y ángulos iguales. Su ángulo central vale 360° : n."],
        doubts: [
          {
            id: "rombo-rect",
            label: "¿Por qué un rombo o un rectángulo no son regulares?",
            message: "El rombo tiene los lados iguales pero ángulos distintos; el rectángulo tiene los ángulos iguales (90°) pero lados desiguales.",
          },
        ],
      },
    },
    {
      title: "Apotema, radio y Pitágoras",
      beats: 3,
      tutor: {
        say: ["La apotema a es perpendicular al lado y lo corta en su punto medio. Forma un triángulo rectángulo con el radio r como hipotenusa."],
        doubts: [
          {
            id: "hexagono",
            label: "¿Por qué en el hexágono r = l?",
            message: "Porque su ángulo central es 360° : 6 = 60°: los seis triángulos centrales son equiláteros.",
          },
        ],
      },
    },
    {
      title: "Más lados, ángulo central menor",
      beats: 2,
      tutor: {
        say: ["Cuantos más lados tiene un polígono regular, menor es su ángulo central y más se acerca la apotema al radio."],
        doubts: [
          {
            id: "circunferencia",
            label: "¿A qué tiende el polígono al crecer n?",
            message: "Se parece cada vez más a la circunferencia circunscrita.",
          },
        ],
      },
    },
    {
      title: "Ángulo central de 45° y su apotema",
      done: solved,
      tutor: {
        say: ["Ajusta el número de lados para que el ángulo central mida 45° y lleva M al pie de la apotema en el lado de abajo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si cada ángulo central mide 45°, ¿cuántos caben en una vuelta de 360°? La apotema cae en el punto medio del lado.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-47"
      title="Polígonos regulares"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cx = 230;
          const cy = 160;
          const pent = regular(5, cx, cy, 112);
          return (
            <>
              <PageHeading eyebrow="Explicar · lados, ángulos y circunferencia">Polígono regular y ángulo central</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>polígono regular</strong> tiene todos sus <strong>lados iguales</strong> y todos sus <strong>ángulos iguales</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sus vértices están en una <strong>circunferencia</strong> de centro O. La distancia de O a cada vértice es el <strong>radio</strong> r.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Dos radios seguidos forman el <strong>ángulo central</strong>. Los n ángulos centrales completan una vuelta:
                    </p>
                    <Formula tex={String.raw`\text{ángulo central} = \dfrac{360^\circ}{n} \qquad \dfrac{360^\circ}{5} = 72^\circ`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pentágono regular: lados y ángulos iguales, circunferencia circunscrita y ángulo central de 72°">
                    {beat >= 1 && <circle cx={cx} cy={cy} r={112} fill="none" stroke={C.muted} strokeDasharray="5 4" />}
                    <path d={poly(pent)} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2.4} />
                    {beat === 0 &&
                      pent.map((v, k) => {
                        const prev = pent[(k + 4) % 5]!;
                        const next = pent[(k + 1) % 5]!;
                        return (
                          <g key={k}>
                            <Tick p={v} q={next} color={C.ink} />
                            <AngleArc x={v[0]} y={v[1]} from={angleOf(v[0], v[1], prev[0], prev[1])} to={angleOf(v[0], v[1], next[0], next[1])} r={16} color={C.secant} />
                          </g>
                        );
                      })}
                    {beat >= 1 && (
                      <>
                        {pent.map((v, k) => (
                          <line key={k} x1={cx} y1={cy} x2={v[0]} y2={v[1]} stroke={C.secant} strokeWidth={k <= 1 ? 2.4 : 1.2} strokeOpacity={k <= 1 ? 1 : 0.55} />
                        ))}
                        {/* r bajo el radio que va a pent[1]: fuera del sector del ángulo central. */}
                        <text x={r2((cx + pent[1]![0]) / 2 + 4)} y={r2((cy + pent[1]![1]) / 2 + 20)} fontSize={15} fontStyle="italic" fontWeight={600} fill={C.secant}>
                          r
                        </text>
                        <Dot x={cx} y={cy} name="O" dx={-26} dy={12} />
                      </>
                    )}
                    {beat >= 2 && <CentralArc cx={cx} cy={cy} p={pent[1]!} q={pent[0]!} r={32} color={C.point} label="72°" />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const cx = 230;
          const cy = 160;
          const hex = regular(6, cx, cy, 118);
          // hex[2] y hex[3] forman el lado horizontal de abajo; hex[2] es el extremo derecho.
          const v1 = hex[2]!;
          const v2 = hex[3]!;
          const mid: Pt = [r2((v1[0] + v2[0]) / 2), r2((v1[1] + v2[1]) / 2)];
          const nums = beat >= 2;
          return (
            <>
              <PageHeading eyebrow="Explicar · un triángulo rectángulo dentro">Apotema, radio y Pitágoras</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>apotema</strong> a va del centro O a un lado, perpendicular a él. Lo corta en su <strong>punto medio</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Radio, apotema y medio lado forman un triángulo rectángulo. El radio es la hipotenusa:</p>
                    <Formula tex={String.raw`r^2 = a^2 + \left(\dfrac{l}{2}\right)^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el hexágono regular, r = l. Con l = 10 cm:</p>
                    <Formula tex={String.raw`a = \sqrt{10^2 - 5^2} = \sqrt{75} \approx 8{,}66\text{ cm}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hexágono regular con su apotema, un radio y medio lado formando un triángulo rectángulo">
                    <path d={poly(hex)} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.2} />
                    {beat >= 1 && <path d={poly([[cx, cy], v1, mid])} fill={`${C.secant}22`} />}
                    <line x1={cx} y1={cy} x2={mid[0]} y2={mid[1]} stroke={C.tangent} strokeWidth={2.8} />
                    <rect x={mid[0]} y={mid[1] - 12} width={12} height={12} fill="none" stroke={C.tangent} strokeWidth={1.5} />
                    <Tick p={v2} q={mid} color={C.ink} />
                    <Tick p={mid} q={v1} color={C.ink} />
                    {/* a a la izquierda de la apotema; el triángulo sombreado queda a la derecha. */}
                    <text x={mid[0] - 10} y={r2((cy + mid[1]) / 2 + 5)} textAnchor="end" fontSize={14} fontStyle="italic" fontWeight={600} fill={C.tangent}>
                      {nums ? "a ≈ 8,66" : "a"}
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={cx} y1={cy} x2={v1[0]} y2={v1[1]} stroke={C.secant} strokeWidth={2.6} />
                        <text x={r2((cx + v1[0]) / 2 + 12)} y={r2((cy + v1[1]) / 2)} fontSize={13} fontStyle="italic" fontWeight={600} fill={C.secant}>
                          {nums ? "r = 10" : "r"}
                        </text>
                        <text x={r2((mid[0] + v1[0]) / 2)} y={mid[1] + 22} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          {nums ? "5" : "l/2"}
                        </text>
                      </>
                    )}
                    <Dot x={cx} y={cy} name="O" dx={-22} dy={-6} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const n = state.exploreN;
          const cx = 240;
          const cy = 158;
          const R = 112;
          const pts = regular(n, cx, cy, R);
          const i1 = Math.floor((n - 1) / 2);
          const p1 = pts[i1]!;
          const p2 = pts[i1 + 1]!;
          const mid: Pt = [r2((p1[0] + p2[0]) / 2), r2((p1[1] + p2[1]) / 2)];
          const central = 360 / n;
          const apotRatio = Math.cos(Math.PI / n);
          const gap = -Math.PI / 2 + (n % 2 === 0 ? 0 : -Math.PI / n);
          const oLabel: Pt = [r2(cx + 22 * Math.cos(gap)), r2(cy + 22 * Math.sin(gap))];
          return (
            <>
              <PageHeading eyebrow="Explorar · cambia el número de lados">Más lados, ángulo central menor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los radios parten un polígono regular de <strong>n</strong> lados en <strong>n</strong> triángulos isósceles iguales. Cada uno tiene en O un ángulo central.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al añadir lados, el ángulo central se hace más pequeño y la apotema se acerca al radio.</p>
                    <div className="nb-controls" data-notebook-interactive="true">
                      <button
                        type="button"
                        disabled={state.exploreN <= 3}
                        onClick={() => setState((s) => ({ ...s, exploreN: s.exploreN - 1 }))}
                      >
                        Un lado menos
                      </button>
                      <button
                        type="button"
                        disabled={state.exploreN >= 10}
                        onClick={() => setState((s) => ({ ...s, exploreN: s.exploreN + 1 }))}
                      >
                        Un lado más
                      </button>
                    </div>
                    <Note tone="blue">
                      {POLYGON_NAMES[n]}: ángulo central 360° : {n} {plainRelation(central, 2)}° · a/r {plainRelation(apotRatio, 2)}
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polígono regular partido en triángulos isósceles iguales, con su apotema y su ángulo central">
                    <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                    <path d={poly(pts)} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.2} />
                    <path d={poly([[cx, cy], p1, p2])} fill={`${C.secant}24`} />
                    {pts.map((v, k) => (
                      <line key={k} x1={cx} y1={cy} x2={v[0]} y2={v[1]} stroke={C.secant} strokeWidth={k === i1 || k === i1 + 1 ? 2.2 : 1.1} strokeOpacity={k === i1 || k === i1 + 1 ? 1 : 0.5} />
                    ))}
                    <CentralArc cx={cx} cy={cy} p={p2} q={p1} r={26} color={C.point} />
                    {beat >= 1 && <line x1={cx} y1={cy} x2={mid[0]} y2={mid[1]} stroke={C.tangent} strokeWidth={2.6} />}
                    <Dot x={cx} y={cy} />
                    {/* O en el hueco entre el último radio y el primero, por arriba: nunca sobre un radio. */}
                    <text x={oLabel[0]} y={oLabel[1] + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      O
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const n = state.n;
        const R = 112;
        const cx = 240;
        const cy = 150;
        const pts = regular(n, cx, cy, R);
        // El lado de abajo es horizontal: une pts[i1] (derecha) con pts[i1 + 1] (izquierda).
        const i1 = Math.floor((n - 1) / 2);
        const rightPt = pts[i1]!;
        const leftPt = pts[i1 + 1]!;
        const t = state.pos / 10;
        const mx = r2(leftPt[0] + t * (rightPt[0] - leftPt[0]));
        const my = r2(leftPt[1]);
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ángulo central de 45° y su apotema</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cambia el número de lados hasta que el <strong>ángulo central</strong> (el arco en O) mida <strong>45°</strong>. Después arrastra <strong>M</strong> por el lado de abajo
                  hasta que <strong>OM</strong> sea la <strong>apotema</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    disabled={n <= 3}
                    onClick={() => setState((s) => ({ ...s, n: s.n - 1, checked: false }))}
                  >
                    Un lado menos
                  </button>
                  <button
                    type="button"
                    disabled={n >= 12}
                    onClick={() => setState((s) => ({ ...s, n: s.n + 1, checked: false }))}
                  >
                    Un lado más
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: polígono regular con ángulo central de 45° y su apotema">
                  <g pointerEvents="none">
                    <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                    <path d={poly(pts)} fill={`${col}14`} stroke={col} strokeWidth={2.2} />
                    <line x1={cx} y1={cy} x2={leftPt[0]} y2={leftPt[1]} stroke={C.secant} strokeWidth={1.8} />
                    <line x1={cx} y1={cy} x2={rightPt[0]} y2={rightPt[1]} stroke={C.secant} strokeWidth={1.8} />
                    <CentralArc cx={cx} cy={cy} p={leftPt} q={rightPt} r={24} color={C.secant} />
                    <line x1={leftPt[0]} y1={leftPt[1]} x2={rightPt[0]} y2={rightPt[1]} stroke={col} strokeWidth={3.2} />
                    <line x1={cx} y1={cy} x2={mx} y2={my} stroke={solved ? C.tangent : C.point} strokeWidth={2.6} />
                    {solved && <rect x={mx} y={my - 10} width={10} height={10} fill="none" stroke={C.tangent} strokeWidth={1.4} />}
                    <Dot x={cx} y={cy} name="O" dx={-22} dy={-8} />
                    {/* M debajo del lado: siempre fuera del polígono y lejos del asa. */}
                    <text x={mx} y={my + 26} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      M
                    </text>
                  </g>
                  <DraggablePoint
                    x={mx}
                    y={my}
                    label="Punto M sobre el lado"
                    color={C.point}
                    step={Math.max(4, Math.abs(rightPt[0] - leftPt[0]) / 10)}
                    onMove={(pxVal) => {
                      const span = rightPt[0] - leftPt[0];
                      const ratio = span > 0 ? (pxVal - leftPt[0]) / span : 0.5;
                      const nextPos = Math.max(0, Math.min(10, Math.round(ratio * 10)));
                      setState((s) => ({ ...s, pos: nextPos, checked: false }));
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
