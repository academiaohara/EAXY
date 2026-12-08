"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines, polar } from "../naturales-1eso/geo";

const RUEDA_SRC = "/lesson/notebook/geo-plana-2eso/rueda-bici.png";

function RuedaFallback({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.ink} strokeWidth={2.4} />
      <circle cx={x} cy={y} r={r * 0.82} fill="none" stroke={C.curve} strokeWidth={1.2} />
      <circle cx={x} cy={y} r={3.5} fill={C.ink} />
      {[0, 45, 90, 135].map((deg) => {
        const [x1, y1] = polar(x, y, r * 0.8, deg);
        const [x2, y2] = polar(x, y, r * 0.8, deg + 180);
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.muted} strokeWidth={1.1} />;
      })}
    </g>
  );
}

const r2 = (v: number) => Math.round(v * 100) / 100;

const U = 34;
const OX = 46;
const OY = 280;
const { px, py, unx, uny } = board(U, OX, OY);

const CX = 4;
const CY = 4;
const BIG_R = 3;
const SMALL_R = 1;

export function linePosition(d: number, r = BIG_R) {
  if (d > r) return "exterior";
  if (d === r) return "tangente";
  return "secante";
}

export function circlesPosition(d: number, big = BIG_R, small = SMALL_R) {
  if (d > big + small) return "exteriores";
  if (d === big + small) return "tangentes exteriores";
  if (d > big - small) return "secantes";
  if (d === big - small) return "tangentes interiores";
  return d === 0 ? "concéntricas" : "interiores";
}

type State = { yLine: number; xCirc: number; checked: boolean };
const INITIAL: State = { yLine: 0, xCirc: 8.5, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yLine: Math.round(num(s.yLine, INITIAL.yLine, 0, 3) * 2) / 2,
    xCirc: Math.round(num(s.xCirc, INITIAL.xCirc, CX, 9) * 2) / 2,
    checked: s.checked === true,
  };
};

/** Reto 2.º ESO: recta tangente (d = R = 3) y circunferencia pequeña tangente interior (d = R − r = 2). */
export function checkPositions(yLine: number, xCirc: number) {
  const dLine = CY - yLine;
  const dCirc = xCirc - CX;
  const linePos = linePosition(dLine, BIG_R);
  const circPos = circlesPosition(dCirc, BIG_R, SMALL_R);
  if (linePos !== "tangente") {
    return {
      ok: false,
      message: `La recta está a distancia d = ${es(dLine, 1)} del centro y es ${linePos}. Para que sea tangente necesita d = R = 3.`,
    };
  }
  if (circPos !== "tangentes interiores") {
    return {
      ok: false,
      message: `La recta ya es tangente, pero las circunferencias tienen centros a distancia ${es(dCirc, 1)} y son ${circPos}. Para ser tangentes interiores hace falta d = R − r = 2.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: recta tangente (d = R = 3) y circunferencias tangentes interiores (d = R − r = 2).",
  };
}

export default function E48Circunferencias() {
  const [state, setState] = useNotebookState("n2e-48", INITIAL, validate);
  const result = state.checked ? checkPositions(state.yLine, state.xCirc) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Elementos de la circunferencia",
      beats: 3,
      tutor: {
        say: ["La circunferencia es la línea cerrada cuyos puntos equidistan del centro; el círculo es la superficie interior."],
        doubts: [
          {
            id: "cuerda-diametro",
            label: "¿Qué diferencia hay entre cuerda y diámetro?",
            message: "Toda cuerda une dos puntos de la circunferencia; el diámetro es la cuerda que pasa por el centro y mide el doble del radio: diámetro = 2r.",
          },
        ],
      },
    },
    {
      title: "Recta y circunferencia",
      beats: 3,
      tutor: {
        say: ["La distancia d del centro a la recta decide la posición: exterior (d > r), tangente (d = r) o secante (d < r)."],
        doubts: [
          {
            id: "perpendicular",
            label: "¿Qué ángulo forma la tangente con el radio?",
            message: "Siempre 90°: la recta tangente es perpendicular al radio en el punto de contacto.",
          },
        ],
      },
    },
    {
      title: "Dos circunferencias",
      beats: 3,
      tutor: {
        say: ["Compara la distancia d entre centros con la suma R + r y la diferencia R − r de los radios."],
        doubts: [
          {
            id: "ejemplo-secantes",
            label: "¿Cuándo son secantes?",
            message: "Cuando la distancia entre centros está entre R − r y R + r. Por ejemplo, con R = 4, r = 2 y d = 5: 2 < 5 < 6.",
          },
        ],
      },
    },
    {
      title: "Recta tangente y tangente interior",
      done: solved,
      tutor: {
        say: ["Coloca la recta tangente a la circunferencia de radio 3 y sitúa la pequeña de radio 1 tangente interior."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Recta tangente: distancia d = 3 desde el centro. Tangente interior: distancia entre centros d = 3 − 1 = 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-48"
      title="Circunferencias"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cx = 220;
          const cy = 160;
          const rr = 104;
          const [ax, ay] = polar(cx, cy, rr, 145);
          const [bx, by] = polar(cx, cy, rr, 35);
          return (
            <>
              <PageHeading eyebrow="Explicar · línea y superficie">Elementos de la circunferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>circunferencia</strong> es la línea que rodea al <strong>círculo</strong>. Todos sus puntos distan el <strong>radio</strong> r del centro O.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una <strong>cuerda</strong> une dos puntos de la circunferencia; el trozo de línea entre ellos es un <strong>arco</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>diámetro</strong> es la cuerda mayor: pasa por el centro y mide dos radios.</p>
                    <Formula tex={String.raw`\text{diámetro} = 2r`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circunferencia con radio, cuerda, arco y diámetro">
                    <circle cx={cx} cy={cy} r={rr} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={cx} y1={cy} x2={cx} y2={cy + rr} stroke={C.secant} strokeWidth={2.4} />
                    <text x={cx + 8} y={cy + 56} fontSize={14} fill={C.secant}>
                      radio (r)
                    </text>
                    <Dot x={cx} y={cy} name="O" dx={-20} dy={-8} />
                    <Sketch
                      src={RUEDA_SRC}
                      x={410}
                      y={70}
                      w={62}
                      h={62}
                      fallback={<RuedaFallback x={410} y={70} />}
                    />
                    {beat >= 1 && (
                      <>
                        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.point} strokeWidth={2.4} />
                        <path d={`M${ax},${ay} A${rr},${rr} 0 0 1 ${bx},${by}`} fill="none" stroke={C.tangent} strokeWidth={5} strokeOpacity={0.6} />
                        <text x={cx} y={ay + 18} textAnchor="middle" fontSize={13} fill={C.point}>
                          cuerda
                        </text>
                        <text x={cx} y={cy - rr - 10} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          arco
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={cx - rr} y1={cy} x2={cx + rr} y2={cy} stroke={C.derivative} strokeWidth={2.4} />
                        <text x={cx + rr - 64} y={cy - 8} fontSize={13} fill={C.derivative}>
                          diámetro
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const rr = 64;
          const items = [
            { cx: 88, d: 88, name: "exterior", cond: "d > r" },
            { cx: 240, d: 64, name: "tangente", cond: "d = r" },
            { cx: 392, d: 34, name: "secante", cond: "d < r" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar d y r">Recta y circunferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Llamamos <strong>d</strong> a la distancia del centro a la recta, medida en perpendicular (el trazo discontinuo).
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>d &gt; r:</strong> recta <strong>exterior</strong> (ningún punto común).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>d = r:</strong> recta <strong>tangente</strong> (un punto común y perpendicular al radio).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>d &lt; r:</strong> recta <strong>secante</strong> (corta en dos puntos).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posiciones relativas de recta y circunferencia">
                    {items.slice(0, beat + 1).map((it) => (
                      <g key={it.name}>
                        <circle cx={it.cx} cy={145} r={rr} fill={`${C.curve}10`} stroke={C.curve} strokeWidth={2} />
                        <line x1={it.cx - 68} x2={it.cx + 68} y1={145 + it.d} y2={145 + it.d} stroke={C.secant} strokeWidth={2.4} />
                        <line x1={it.cx} x2={it.cx} y1={145} y2={145 + it.d} stroke={C.muted} strokeDasharray="4 3" />
                        <text x={it.cx - 6} y={145 + it.d / 2 + 5} textAnchor="end" fontSize={14} fontStyle="italic" fill={C.muted}>
                          d
                        </text>
                        <Dot x={it.cx} y={145} />
                        {it.name === "tangente" && (
                          <>
                            <rect x={it.cx} y={145 + it.d - 10} width={10} height={10} fill="none" stroke={C.tangent} strokeWidth={1.4} />
                            <circle cx={it.cx} cy={145 + it.d} r={5} fill={C.tangent} />
                          </>
                        )}
                        {it.name === "secante" &&
                          [-1, 1].map((sg) => (
                            <circle key={sg} cx={r2(it.cx + sg * Math.sqrt(rr * rr - it.d * it.d))} cy={145 + it.d} r={5} fill={C.tangent} />
                          ))}
                        <text x={it.cx} y={266} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          {it.name}
                        </text>
                        <text x={it.cx} y={286} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {it.cond}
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
          const cases = [
            { y: 54, d: 4.5, name: "exteriores (d > R + r)", show: beat >= 0 },
            { y: 110, d: 3.2, name: "tangentes exteriores (d = R + r)", show: beat >= 0 },
            { y: 166, d: 2.2, name: "secantes (R − r < d < R + r)", show: beat >= 1 },
            { y: 222, d: 0.8, name: "tangentes interiores (d = R − r)", show: beat >= 2 },
            { y: 278, d: 0.35, name: "interiores (d < R − r)", show: beat >= 2 },
          ];
          const k = 13;
          return (
            <>
              <PageHeading eyebrow="Explicar · suma y resta de radios">Dos circunferencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Exteriores:</strong> d &gt; R + r. <strong>Tangentes exteriores:</strong> d = R + r.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Secantes:</strong> R − r &lt; d &lt; R + r. Se cortan en dos puntos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Tangentes interiores:</strong> d = R − r. <strong>Interiores:</strong> d &lt; R − r (<strong>concéntricas</strong> si d = 0).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las posiciones relativas de dos circunferencias">
                    <text x={92} y={18} textAnchor="middle" fontSize={13} fill={C.muted}>
                      <tspan fill={C.curve}>R</tspan> y <tspan fill={C.secant}>r</tspan>
                    </text>
                    {cases
                      .filter((c) => c.show)
                      .map((c) => (
                        <g key={c.name}>
                          <circle cx={92} cy={c.y} r={2 * k} fill="none" stroke={C.curve} strokeWidth={2} />
                          <circle cx={r2(92 + c.d * k)} cy={c.y} r={r2(1.2 * k)} fill="none" stroke={C.secant} strokeWidth={2} />
                          <circle cx={92} cy={c.y} r={2.5} fill={C.curve} />
                          <circle cx={r2(92 + c.d * k)} cy={c.y} r={2.5} fill={C.secant} />
                          <text x={208} y={c.y + 4} fontSize={13} fill={C.ink}>
                            {c.name}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const lineColor = solved ? C.tangent : C.secant;
        const circColor = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Recta tangente y tangente interior</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La circunferencia azul tiene centro <strong>O</strong> y radio <strong>R = 3</strong>. Mueve:
                </p>
                <p>
                  1. El asa de la recta <strong>s</strong> hasta que sea <strong>tangente</strong>.
                </p>
                <p>
                  2. El centro <strong>P</strong> de la circunferencia pequeña (<strong>r = 1</strong>) hasta que sea <strong>tangente interior</strong>.
                </p>
                <p className="nb-caption">La recta y P se mueven de media en media casilla; cada casilla mide 1.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar recta tangente y circunferencia tangente interior">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={11} rows={7} />
                    {/* Circunferencia fija R = 3 */}
                    <circle
                      cx={px(CX)}
                      cy={py(CY)}
                      r={BIG_R * U}
                      fill={`${solved ? C.tangent : C.curve}14`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth={2.4}
                    />
                    <Dot x={px(CX)} y={py(CY)} name="O" dx={-18} dy={-8} />

                    {/* Recta s */}
                    <line
                      x1={px(0.5)}
                      y1={py(state.yLine)}
                      x2={px(8.5)}
                      y2={py(state.yLine)}
                      stroke={lineColor}
                      strokeWidth={2.4}
                    />
                    <line
                      x1={px(CX)}
                      y1={py(CY)}
                      x2={px(CX)}
                      y2={py(state.yLine)}
                      stroke={C.muted}
                      strokeDasharray="4 4"
                    />
                    <text x={px(0.5) - 8} y={py(state.yLine) + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={lineColor}>
                      s
                    </text>

                    {/* Circunferencia pequeña r = 1 */}
                    <circle
                      cx={px(state.xCirc)}
                      cy={py(CY)}
                      r={SMALL_R * U}
                      fill={`${circColor}16`}
                      stroke={circColor}
                      strokeWidth={2.4}
                    />
                    <line
                      x1={px(CX)}
                      y1={py(CY)}
                      x2={px(state.xCirc)}
                      y2={py(CY)}
                      stroke={C.muted}
                      strokeDasharray="4 4"
                    />
                    <text x={px(state.xCirc)} y={py(CY) - SMALL_R * U - 8} textAnchor="middle" fontSize={13} fontWeight={600} fill={circColor}>
                      P
                    </text>

                  </g>

                  <DraggablePoint
                    x={px(2)}
                    y={py(state.yLine)}
                    label="Altura de la recta s"
                    color={lineColor}
                    step={U / 2}
                    onMove={(_, my) =>
                      setState((s) => ({
                        ...s,
                        yLine: Math.max(0, Math.min(3, Math.round(uny(my) * 2) / 2)),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={px(state.xCirc)}
                    y={py(CY)}
                    label="Centro P de la circunferencia pequeña"
                    color={circColor}
                    step={U / 2}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        xCirc: Math.max(CX, Math.min(9, Math.round(unx(mx) * 2) / 2)),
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
