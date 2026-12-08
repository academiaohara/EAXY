"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { Plane } from "../eso4a/analitica-dibujo";
import { PLANE } from "../eso4a/analitica";
import { HALF_PLANES, checkRegion, clipPolygon } from "./sistemas";

export { checkRegion };

type State = { sides: boolean[]; checked: boolean };
const INITIAL: State = { sides: [false, true, true], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sides: [0, 1, 2].map((i) => (typeof s.sides?.[i] === "boolean" ? (s.sides[i] as boolean) : INITIAL.sides[i]!)), checked: s.checked === true };
};

type HP = { a: number; b: number; c: number; le: boolean };
const RECT: [number, number][] = [
  [PLANE.xMin, PLANE.yMin],
  [PLANE.xMax, PLANE.yMin],
  [PLANE.xMax, PLANE.yMax],
  [PLANE.xMin, PLANE.yMax],
];
const COLORS = [C.curve, C.secant, C.point];

const poly = (plot: Plot, pts: [number, number][]) => pts.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ");

/** Recta a·x + b·y = c dibujada de borde a borde del plano. */
function BoundaryLine({ plot, h, color }: { plot: Plot; h: { a: number; b: number; c: number }; color: string }) {
  const pts: [number, number][] =
    h.b === 0
      ? [
          [h.c / h.a, PLANE.yMin],
          [h.c / h.a, PLANE.yMax],
        ]
      : [
          [PLANE.xMin, (h.c - h.a * PLANE.xMin) / h.b],
          [PLANE.xMax, (h.c - h.a * PLANE.xMax) / h.b],
        ];
  return <line x1={plot.x(pts[0][0])} y1={plot.y(pts[0][1])} x2={plot.x(pts[1][0])} y2={plot.y(pts[1][1])} stroke={color} strokeWidth={2.2} pointerEvents="none" />;
}

/** Semiplanos sombreados y su intersección. */
function Regions({ plot, hs }: { plot: Plot; hs: HP[] }) {
  const inter = hs.reduce((p, h) => clipPolygon(p, h.a, h.b, h.c, h.le), RECT);
  return (
    <g pointerEvents="none">
      {hs.map((h, i) => (
        <polygon key={i} points={poly(plot, clipPolygon(RECT, h.a, h.b, h.c, h.le))} fill={`${COLORS[i]}14`} />
      ))}
      {hs.length > 1 && inter.length > 2 && <polygon points={poly(plot, inter)} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={2} />}
    </g>
  );
}

export default function G30SistemasInecuaciones() {
  const [state, setState] = useNotebookState("n1b-30", INITIAL, validate);
  const result = state.checked ? checkRegion(state.sides) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una inecuación es un semiplano",
      beats: 3,
      tutor: {
        say: ["La recta ax + by = c divide el plano en dos semiplanos. La inecuación se cumple en uno de ellos."],
        doubts: [{ id: "borde", label: "¿La recta entra?", message: "Con ≤ o ≥, sí (línea continua). Con < o >, no." }],
      },
    },
    {
      title: "Cómo se dibuja",
      beats: 3,
      tutor: {
        say: ["Se dibuja la recta y se prueba un punto que no esté en ella, normalmente el origen. Si lo cumple, ese es su lado."],
        doubts: [{ id: "origen", label: "¿Y si la recta pasa por el origen?", message: "Prueba otro punto, por ejemplo (1, 0)." }],
      },
    },
    {
      title: "Un sistema es una intersección",
      beats: 3,
      tutor: {
        say: ["La solución de un sistema de inecuaciones es la zona común a todos los semiplanos."],
        doubts: [{ id: "vacia", label: "¿Puede no haber solución?", message: "Sí, si los semiplanos no tienen ninguna zona en común." }],
      },
    },
    {
      title: "Reto: la región solución",
      done: solved,
      tutor: {
        say: ["Toca la flecha de cada recta para elegir su semiplano. La zona verde es la intersección: tiene que ser la solución de las tres."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba el origen en cada inecuación: 0 + 0 ≤ 4 sí; 0 − 0 ≥ 1 no." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-30" title="Sistemas de inecuaciones con dos incógnitas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page <= 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · semiplano" : "Explicar · el punto de prueba"}>{page === 0 ? "Una inecuación es un semiplano" : "Cómo se dibuja"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x + y ≤ 4</p>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>La recta x + y = 4 pasa por (4, 0) y (0, 4).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Divide el plano en dos mitades.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>En una, x + y &lt; 4; en la otra, x + y &gt; 4.</p>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Probamos el origen: 0 + 0 ≤ 4. Se cumple.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>El semiplano es el que contiene al origen.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Un punto basta: todos los del mismo lado se comportan igual.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <Plane label="Recta x + y = 4 y su semiplano">
                    {(plot) => (
                      <>
                        {page === 1 && beat >= 1 && <Regions plot={plot} hs={[{ a: 1, b: 1, c: 4, le: true }]} />}
                        <BoundaryLine plot={plot} h={{ a: 1, b: 1, c: 4 }} color={C.curve} />
                        {page === 1 && <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill={C.point} pointerEvents="none" />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · zona común">Un sistema es una intersección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x \geq 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y \geq 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x + y \leq 3" />
                    <Note tone="blue">La solución es el triángulo de vértices (0, 0), (3, 0) y (0, 3).</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Intersección de tres semiplanos">
                    {(plot) => {
                      const hs: HP[] = [
                        { a: 1, b: 0, c: 0, le: false },
                        { a: 0, b: 1, c: 0, le: false },
                        { a: 1, b: 1, c: 3, le: true },
                      ].slice(0, beat + 1);
                      return (
                        <>
                          <Regions plot={plot} hs={hs} />
                          {hs.map((h, i) => (
                            <BoundaryLine key={i} plot={plot} h={h} color={COLORS[i]!} />
                          ))}
                        </>
                      );
                    }}
                  </Plane>
                </div>
              </div>
            </>
          );

        const hs: HP[] = HALF_PLANES.map((h, i) => ({ a: h.a, b: h.b, c: h.c, le: state.sides[i]! }));
        const anchors: [number, number][] = [
          [1.5, 2.5],
          [6, 5],
          [8, 0],
        ];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La región solución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca la flecha de cada recta para elegir su semiplano y construir la solución de
                </p>
                <Formula tex="x + y \leq 4,\quad x - y \geq 1,\quad y \geq 0" />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div data-notebook-interactive="true">
                <Plane label="Reto: región solución del sistema">
                  {(plot) => (
                    <>
                      <Regions plot={plot} hs={hs} />
                      {hs.map((h, i) => (
                        <BoundaryLine key={i} plot={plot} h={h} color={COLORS[i]!} />
                      ))}
                      {hs.map((h, i) => {
                        const [ax, ay] = anchors[i]!;
                        const n = Math.hypot(h.a, h.b);
                        const dir = h.le ? -1 : 1;
                        const dx = ((dir * h.a) / n) * 26;
                        const dy = ((-dir * h.b) / n) * 26;
                        const px = plot.x(ax);
                        const py = plot.y(ay);
                        return (
                          <Tap
                            key={i}
                            label={`Lado de ${HALF_PLANES[i]!.text}`}
                            pressed={state.sides[i]!}
                            onTap={() => setState((s) => ({ sides: s.sides.map((v, j) => (j === i ? !v : v)), checked: false }))}
                          >
                            <circle cx={px} cy={py} r={16} fill="#fff" stroke={COLORS[i]} strokeWidth={2} />
                            <line x1={px} y1={py} x2={px + dx} y2={py + dy} stroke={COLORS[i]} strokeWidth={3} />
                            <circle cx={px + dx} cy={py + dy} r={4} fill={COLORS[i]} />
                            <text x={px + 20} y={py - 14} fontSize={11} fontWeight={700} fill={COLORS[i]}>
                              {HALF_PLANES[i]!.text}
                            </text>
                          </Tap>
                        );
                      })}
                    </>
                  )}
                </Plane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
