"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines } from "./geo";

type P = readonly [number, number];
const U = 36,
  OX = 60,
  OY = 290;
const { px, py, unx, uny } = board(U, OX, OY);
const A: P = [1, 1],
  B: P = [6, 1],
  Cc: P = [8, 4];

const sub = (p: P, q: P): P => [p[0] - q[0], p[1] - q[1]];
const cross = (u: P, v: P) => u[0] * v[1] - u[1] * v[0];
const dotp = (u: P, v: P) => u[0] * v[0] + u[1] * v[1];
const len2 = (u: P) => dotp(u, u);

/** Clasifica el cuadrilátero ABCD. */
export function classifyQuad(a: P, b: P, c: P, d: P) {
  const ab = sub(b, a),
    dc = sub(c, d),
    ad = sub(d, a),
    bc = sub(c, b);
  const p1 = cross(ab, dc) === 0,
    p2 = cross(ad, bc) === 0;
  if (p1 && p2) {
    const right = dotp(ab, ad) === 0;
    const equal = len2(ab) === len2(ad);
    return right && equal ? "cuadrado" : right ? "rectángulo" : equal ? "rombo" : "romboide";
  }
  if (p1 || p2) return "trapecio";
  return "trapezoide";
}
const PARALELOGRAMOS = ["cuadrado", "rectángulo", "rombo", "romboide"];

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 2, y: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 2, 0, 10)), y: Math.round(num(s.y, 6, 2, 7)), checked: s.checked === true };
};

export function checkParallelogram(x: number, y: number) {
  const kind = classifyQuad(A, B, Cc, [x, y]);
  if (PARALELOGRAMOS.includes(kind))
    return { ok: true, message: `Conseguido: AB es paralelo a DC y AD a BC. Es un paralelogramo; en concreto, un ${kind}.` };
  return { ok: false, message: `Ahora es un ${kind}. ${kind === "trapecio" ? "Tiene un par de lados paralelos; te faltan los otros dos." : "No tiene lados paralelos."}` };
}

export default function N50Cuadrilateros() {
  const [state, setState] = useNotebookState("n1e-50", INITIAL, validate);
  const result = state.checked ? checkParallelogram(state.x, state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Tres familias",
      beats: 3,
      tutor: {
        say: ["Los cuadriláteros se agrupan según cuántos pares de lados paralelos tienen: dos, uno o ninguno."],
        doubts: [
          {
            id: "suma",
            label: "¿Cuánto suman sus ángulos?",
            message: "360°: una diagonal lo parte en dos triángulos.",
          },
        ],
      },
    },
    {
      title: "Paralelogramos",
      beats: 3,
      tutor: {
        say: ["Del romboide al cuadrado: con ángulos rectos sale el rectángulo; con lados iguales, el rombo; con las dos cosas, el cuadrado."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿Un cuadrado es un rombo?",
            message: "Sí: tiene los cuatro lados iguales. Y también es un rectángulo.",
          },
        ],
      },
    },
    {
      title: "Trapecios",
      beats: 2,
      tutor: {
        say: ["Un trapecio tiene un solo par de lados paralelos: las bases. La altura es la distancia entre ellas."],
        doubts: [
          {
            id: "tipos",
            label: "¿Qué tipos hay?",
            message: "Rectángulo (con dos ángulos rectos), isósceles (lados no paralelos iguales) y escaleno.",
          },
        ],
      },
    },
    {
      title: "Reto: un paralelogramo",
      done: result?.ok === true,
      tutor: {
        say: ["A, B y C están fijos. Mueve D para que ABCD sea un paralelogramo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De A a B se avanza 5 a la derecha. De D a C tiene que pasar lo mismo.",
          },
        ],
      },
    },
  ];

  const shape = (pts: P[], color: string, label?: string, at?: P) => (
    <g>
      <path d={`M${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`} fill={`${color}22`} stroke={color} strokeWidth={2} />
      {label && at && (
        <text x={px(at[0])} y={py(at[1])} textAnchor="middle" fontSize={13} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );

  return (
    <Notebook
      lessonId="n1e-50"
      title="Cuadriláteros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lados paralelos">Tres familias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Paralelogramos:</strong> dos pares de lados paralelos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Trapecios:</strong> un solo par.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Trapezoides:</strong> ninguno.
                    </p>
                    <Note tone="green">Todos tienen 4 lados, 2 diagonales y ángulos que suman 360°.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paralelogramo, trapecio y trapezoide">
                    {shape([[0.5, 4], [3, 4], [3.8, 6.5], [1.3, 6.5]], C.curve, "paralelogramo", [2.15, 3.3])}
                    {beat >= 1 && shape([[4.5, 4], [8, 4], [7, 6.5], [5.5, 6.5]], C.secant, "trapecio", [6.25, 3.3])}
                    {beat >= 2 && shape([[2.5, 0.5], [6, 1], [7, 2.8], [3.2, 2.2]], C.point, "trapezoide", [4.75, -0.1])}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const shapes: [P[], string][] = [
            [[[0.5, 4.2], [3.5, 4.2], [4.3, 6.4], [1.3, 6.4]], "romboide"],
            [[[5.5, 4.2], [8.5, 4.2], [8.5, 6.4], [5.5, 6.4]], "rectángulo"],
            [[[1, 0.6], [3, 0.2], [4, 1.9], [2, 2.3]], "rombo"],
            [[[6, 0.3], [8.2, 0.3], [8.2, 2.5], [6, 2.5]], "cuadrado"],
          ];
          const shown = beat === 0 ? 1 : beat === 1 ? 3 : 4;
          return (
            <>
              <PageHeading eyebrow="Explicar · del romboide al cuadrado">Paralelogramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Romboide:</strong> lados contiguos distintos y ángulos no rectos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con ángulos rectos: <strong>rectángulo</strong>. Con los cuatro lados iguales: <strong>rombo</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con las dos cosas a la vez: <strong>cuadrado</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Romboide, rectángulo, rombo y cuadrado">
                    {shapes.slice(0, shown).map(([pts, label], i) => (
                      <g key={label}>
                        {shape(pts, [C.curve, C.secant, C.point, C.tangent][i]!)}
                        <text x={px(pts[0]![0] + 1.4)} y={py(Math.min(...pts.map((p) => p[1]))) + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un par de paralelas">Trapecios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las dos paralelas son las <strong>bases</strong>. La <strong>altura</strong> es la distancia entre ellas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tipos: rectángulo, isósceles y escaleno.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trapecio con bases y altura">
                    {shape([[1, 1], [9, 1], [7, 5], [3, 5]], C.secant)}
                    <line x1={px(3)} x2={px(3)} y1={py(5)} y2={py(1)} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
                    <text x={px(3) + 8} y={py(3)} fontSize={14} fill={C.tangent}>
                      altura
                    </text>
                    <text x={px(5)} y={py(1) + 20} textAnchor="middle" fontSize={14} fill={C.secant}>
                      base mayor
                    </text>
                    <text x={px(5)} y={py(5) - 8} textAnchor="middle" fontSize={14} fill={C.secant}>
                      base menor
                    </text>
                    {beat >= 1 && (
                      <>
                        {shape([[0, 5.8], [2.2, 5.8], [1.4, 7], [0, 7]], C.curve, "rectángulo", [1.1, 5.1])}
                        {shape([[7.6, 5.8], [10, 5.8], [9.2, 7], [8.4, 7]], C.point, "isósceles", [8.8, 5.1])}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { x, y } = state;
        const kind = classifyQuad(A, B, Cc, [x, y]);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un paralelogramo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A, B y C están fijos. Mueve D hasta que ABCD sea un paralelogramo.</p>
                <p className="nb-caption">D salta de cuadrícula en cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cuadrilátero con vértice D móvil">
                  <GridLines u={U} ox={OX} oy={OY} cols={10} rows={7} />
                  <path d={`M${[A, B, Cc, [x, y] as P].map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`} fill={solved ? `${C.tangent}33` : `${C.curve}22`} stroke={solved ? C.tangent : C.curve} strokeWidth={2.4} />
                  <Dot x={px(A[0])} y={py(A[1])} name="A" dx={-18} dy={16} />
                  <Dot x={px(B[0])} y={py(B[1])} name="B" dx={8} dy={16} />
                  <Dot x={px(Cc[0])} y={py(Cc[1])} name="C" dx={10} dy={-4} />
                  <text x={px(x) - 20} y={py(y) - 10} fontSize={15} fontWeight={600} fill={C.point}>
                    D
                  </text>
                  <text x={240} y={314} textAnchor="middle" fontSize={14} fill={C.muted}>
                    ahora: {kind}
                  </text>
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="D"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => setState((s) => ({ ...s, x: Math.max(0, Math.min(10, Math.round(unx(mx)))), y: Math.max(2, Math.min(7, Math.round(uny(my)))), checked: false }))}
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
