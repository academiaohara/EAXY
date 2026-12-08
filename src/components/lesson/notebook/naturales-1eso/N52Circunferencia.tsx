"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "./shared";
import { board, Dot, GridLines, polar } from "./geo";

const U = 36,
  OX = 40,
  OY = 290;
const { px, py, unx } = board(U, OX, OY);
const R = 3,
  r = 2,
  X1 = 3.5,
  Y = 3.5;

/** Posición relativa de dos circunferencias de radios R ≥ r con centros a distancia d. */
export function circlesPosition(d: number, big = R, small = r) {
  if (d > big + small) return "exteriores";
  if (d === big + small) return "tangentes exteriores";
  if (d > big - small) return "secantes";
  if (d === big - small) return "tangentes interiores";
  return d === 0 ? "concéntricas" : "interiores";
}

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 10, X1, 10) * 2) / 2, checked: s.checked === true };
};

export function checkTangent(x: number) {
  const d = x - X1;
  const pos = circlesPosition(d);
  if (pos === "tangentes exteriores") return { ok: true, message: "Conseguido: d = 5 = R + r. Se tocan en un solo punto, por fuera." };
  return { ok: false, message: `Con d = ${dec(d, d % 1 ? 1 : 0)} son ${pos}. Tangentes exteriores: d = R + r.` };
}

export default function N52Circunferencia() {
  const [state, setState] = useNotebookState("n1e-52", INITIAL, validate);
  const result = state.checked ? checkTangent(state.x) : null;

  const pages: NotebookPage[] = [
    {
      title: "Circunferencia y círculo",
      beats: 3,
      tutor: {
        say: ["La circunferencia es la línea; el círculo, la superficie que encierra."],
        doubts: [
          {
            id: "diametro",
            label: "¿Qué es el diámetro?",
            message: "La cuerda más larga: pasa por el centro y mide dos radios.",
          },
        ],
      },
    },
    {
      title: "Una recta y una circunferencia",
      beats: 3,
      tutor: {
        say: ["Se compara la distancia d del centro a la recta con el radio."],
        doubts: [
          {
            id: "tangente",
            label: "¿Cómo es la recta tangente?",
            message: "Toca en un solo punto y es perpendicular al radio en ese punto.",
          },
        ],
      },
    },
    {
      title: "Dos circunferencias",
      beats: 3,
      tutor: {
        say: ["Se compara la distancia entre los centros con la suma y la resta de los radios."],
        doubts: [
          {
            id: "monedas",
            label: "¿Un ejemplo real?",
            message: "Dos monedas que se tocan sobre la mesa son tangentes exteriores: d = R + r.",
          },
        ],
      },
    },
    {
      title: "Reto: que se toquen por fuera",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve la circunferencia pequeña hasta que sea tangente exterior a la grande."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "R = 3 y r = 2: la distancia entre los centros tiene que ser 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-52"
      title="Circunferencia"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cx = 240,
            cy = 160,
            rr = 110;
          const [ax, ay] = polar(cx, cy, rr, 150),
            [bx, by] = polar(cx, cy, rr, 30);
          return (
            <>
              <PageHeading eyebrow="Explicar · elementos">Circunferencia y círculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>circunferencia</strong> son los puntos a la misma distancia del <strong>centro</strong>: el{" "}
                      <strong>radio</strong>. El <strong>círculo</strong> es la superficie de dentro.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una <strong>cuerda</strong> une dos puntos de la circunferencia; el <strong>arco</strong> es el trozo entre ellos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El <strong>diámetro</strong> es la cuerda que pasa por el centro: mide dos radios.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circunferencia con radio, cuerda, arco y diámetro">
                    <circle cx={cx} cy={cy} r={rr} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={cx} y1={cy} x2={cx} y2={cy + rr} stroke={C.secant} strokeWidth={2.4} />
                    <text x={cx + 8} y={cy + 60} fontSize={14} fill={C.secant}>
                      radio
                    </text>
                    <Dot x={cx} y={cy} name="O" dx={-20} dy={-8} />
                    {beat >= 1 && (
                      <>
                        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.point} strokeWidth={2.4} />
                        <path d={`M${ax},${ay} A${rr},${rr} 0 0 1 ${bx},${by}`} fill="none" stroke={C.tangent} strokeWidth={5} strokeOpacity={0.6} />
                        <text x={cx} y={ay + 18} textAnchor="middle" fontSize={14} fill={C.point}>
                          cuerda
                        </text>
                        <text x={cx} y={cy - rr - 10} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          arco
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={cx - rr} y1={cy} x2={cx + rr} y2={cy} stroke={C.derivative} strokeWidth={2.4} />
                        <text x={cx + rr - 60} y={cy - 8} fontSize={14} fill={C.derivative}>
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
          const rr = 70;
          const items = [
            { cx: 90, d: 95, name: "exterior" },
            { cx: 240, d: 70, name: "tangente" },
            { cx: 390, d: 35, name: "secante" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia y radio">Una recta y una circunferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      d &gt; r: la recta es <strong>exterior</strong>, no la toca.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      d = r: <strong>tangente</strong>, la toca en un punto.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      d &lt; r: <strong>secante</strong>, la corta en dos puntos.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta exterior, tangente y secante">
                    {items.slice(0, beat + 1).map((it) => (
                      <g key={it.name}>
                        <circle cx={it.cx} cy={150} r={rr} fill={`${C.curve}10`} stroke={C.curve} strokeWidth={2} />
                        <line x1={it.cx - 75} x2={it.cx + 75} y1={150 + it.d} y2={150 + it.d} stroke={C.secant} strokeWidth={2.4} />
                        <line x1={it.cx} x2={it.cx} y1={150} y2={150 + it.d} stroke={C.muted} strokeDasharray="4 3" />
                        <text x={it.cx} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {it.name}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Gris: la distancia d del centro a la recta.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const cases = [
            { d: 4.6, name: "exteriores" },
            { d: 2.6, name: "secantes" },
            { d: 0.8, name: "interiores" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia entre centros">Dos circunferencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>d &gt; R + r: exteriores. d = R + r: tangentes exteriores.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>R − r &lt; d &lt; R + r: secantes, se cortan en dos puntos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>d = R − r: tangentes interiores. d &lt; R − r: interiores (concéntricas si d = 0).</p>
                    <Note tone="green">R es el radio mayor y r el menor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circunferencias exteriores, secantes e interiores">
                    {cases.slice(0, beat + 1).map((c, i) => {
                      const cy = 60 + i * 95,
                        k = 22;
                      return (
                        <g key={c.name}>
                          <circle cx={120} cy={cy} r={2 * k} fill="none" stroke={C.curve} strokeWidth={2} />
                          <circle cx={120 + c.d * k} cy={cy} r={1.2 * k} fill="none" stroke={C.secant} strokeWidth={2} />
                          <text x={330} y={cy + 5} fontSize={14} fill={C.ink}>
                            {c.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const x = state.x;
        const d = x - X1;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Que se toquen por fuera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La grande tiene radio 3 y la pequeña, radio 2. Arrastra el centro de la pequeña hasta que sean tangentes exteriores.</p>
                <p className="nb-caption">El centro se mueve de media cuadrícula en media cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos circunferencias">
                  <GridLines u={U} ox={OX} oy={OY} cols={11} rows={7} />
                  <circle cx={px(X1)} cy={py(Y)} r={R * U} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2.4} />
                  <circle cx={px(x)} cy={py(Y)} r={r * U} fill={`${C.secant}14`} stroke={solved ? C.tangent : C.secant} strokeWidth={2.4} />
                  <line x1={px(X1)} x2={px(x)} y1={py(Y)} y2={py(Y)} stroke={C.muted} strokeDasharray="4 3" />
                  <Dot x={px(X1)} y={py(Y)} />
                  <text x={240} y={314} textAnchor="middle" fontSize={14} fill={C.muted}>
                    ahora: {circlesPosition(d)}
                  </text>
                  <DraggablePoint
                    x={px(x)}
                    y={py(Y)}
                    label="Centro"
                    color={C.point}
                    step={U / 2}
                    onMove={(mx) => setState((s) => ({ ...s, x: Math.max(X1, Math.min(10, Math.round(unx(mx) * 2) / 2)), checked: false }))}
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
