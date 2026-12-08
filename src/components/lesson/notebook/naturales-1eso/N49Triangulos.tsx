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
const A: P = [2, 1],
  B: P = [8, 1];

const d2 = (p: P, q: P) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
const dot = (v: P, p: P, q: P) => (p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1]);

/** Clasifica un triángulo por lados y por ángulos. */
export function classify(a: P, b: P, c: P) {
  const s = [d2(a, b), d2(b, c), d2(c, a)];
  const eq = new Set(s).size;
  const sides = eq === 1 ? "equilátero" : eq === 2 ? "isósceles" : "escaleno";
  const dots = [dot(a, b, c), dot(b, a, c), dot(c, a, b)];
  const angles = dots.some((d) => d === 0) ? "rectángulo" : dots.some((d) => d < 0) ? "obtusángulo" : "acutángulo";
  return { sides, angles };
}

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 3, y: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 3, 0, 10)), y: Math.round(num(s.y, 5, 2, 7)), checked: s.checked === true };
};

/** Reto: triángulo isósceles y rectángulo sobre la base AB. */
export function checkTriangle(x: number, y: number) {
  const { sides, angles } = classify(A, B, [x, y]);
  if (sides === "isósceles" && angles === "rectángulo")
    return { ok: true, message: "Conseguido: CA = CB y el ángulo en C mide 90°. Los otros dos miden 45° cada uno." };
  return { ok: false, message: `Ahora es ${sides} y ${angles}. Te piden isósceles y rectángulo.` };
}

export default function N49Triangulos() {
  const [state, setState] = useNotebookState("n1e-49", INITIAL, validate);
  const result = state.checked ? checkTriangle(state.x, state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Clasificar triángulos",
      beats: 3,
      tutor: {
        say: ["Un triángulo se clasifica por sus lados y por sus ángulos. Las dos clasificaciones van a la vez."],
        doubts: [
          {
            id: "agudos",
            label: "¿Cuántos ángulos agudos tiene?",
            message: "Al menos dos. El tercero decide si es acutángulo, rectángulo u obtusángulo.",
          },
        ],
      },
    },
    {
      title: "Medianas y baricentro",
      beats: 2,
      tutor: {
        say: ["Una mediana va de un vértice al punto medio del lado opuesto. Las tres se cortan en el baricentro."],
        doubts: [
          {
            id: "equilibrio",
            label: "¿Qué tiene de especial?",
            message: "Es el centro de equilibrio: un triángulo de cartón se sostiene sobre él.",
          },
        ],
      },
    },
    {
      title: "Alturas y ortocentro",
      beats: 2,
      tutor: {
        say: ["Una altura va de un vértice al lado opuesto en perpendicular. Las tres se cortan en el ortocentro."],
        doubts: [
          {
            id: "fuera",
            label: "¿Puede quedar fuera?",
            message: "Sí: en un triángulo obtusángulo el ortocentro queda fuera.",
          },
        ],
      },
    },
    {
      title: "Reto: isósceles y rectángulo",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve C para que el triángulo sea isósceles y rectángulo a la vez."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Isósceles: C en la mediatriz de AB. Rectángulo: el ángulo en C de 90°.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-49"
      title="Triángulos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const tris: { pts: [P, P, P]; label: string }[] = [
            { pts: [[0.5, 4], [3.5, 4], [2, 6.6]], label: "equilátero" },
            { pts: [[4.5, 4], [7.5, 4], [6, 6.8]], label: "isósceles" },
            { pts: [[8, 4], [10, 4], [9.4, 6.4]], label: "escaleno" },
            { pts: [[0.5, 0.5], [3.5, 0.5], [2, 2.4]], label: "acutángulo" },
            { pts: [[4.5, 0.5], [7.5, 0.5], [4.5, 2.8]], label: "rectángulo" },
            { pts: [[8, 0.5], [10, 0.5], [7, 1.6]], label: "obtusángulo" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · lados y ángulos">Clasificar triángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Por los lados: <strong>equilátero</strong> (tres iguales), <strong>isósceles</strong> (dos iguales),{" "}
                      <strong>escaleno</strong> (ninguno igual).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Por los ángulos: <strong>acutángulo</strong> (tres agudos), <strong>rectángulo</strong> (uno recto),{" "}
                      <strong>obtusángulo</strong> (uno obtuso).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Un triángulo tiene un nombre de cada lista: por ejemplo, isósceles rectángulo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis tipos de triángulos">
                    {tris.map((t, i) =>
                      (i < 3 ? beat >= 0 : beat >= 1) ? (
                        <g key={t.label}>
                          <path d={`M${t.pts.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`} fill={i < 3 ? `${C.curve}22` : `${C.secant}22`} stroke={i < 3 ? C.curve : C.secant} strokeWidth={2} />
                          <text x={px(t.pts[0][0] + 1.4)} y={py(t.pts[0][1]) + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {t.label}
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
        const T: [P, P, P] = [
          [1, 1],
          [9, 1],
          [6, 6],
        ];
        if (page === 1) {
          const mids = T.map((p, i) => {
            const q = T[(i + 1) % 3]!;
            return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as P;
          });
          const G: P = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
          return (
            <>
              <PageHeading eyebrow="Explicar · rectas notables">Medianas y baricentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>mediana</strong> une un vértice con el punto medio del lado opuesto.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las tres se cortan en el <strong>baricentro</strong> G, que está a doble distancia del vértice que del lado.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medianas de un triángulo">
                    <path d={`M${T.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`} fill="#264e820c" stroke={C.ink} strokeWidth={2.2} />
                    {mids.slice(0, beat === 0 ? 1 : 3).map((m, i) => {
                      const v = T[(i + 2) % 3]!;
                      return (
                        <g key={i}>
                          <line x1={px(v[0])} y1={py(v[1])} x2={px(m[0])} y2={py(m[1])} stroke={C.secant} strokeWidth={1.8} />
                          <Dot x={px(m[0])} y={py(m[1])} color={C.secant} />
                        </g>
                      );
                    })}
                    {beat >= 1 && <Dot x={px(G[0])} y={py(G[1])} name="G" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          // Alturas del triángulo T: pie de la perpendicular desde cada vértice.
          const foot = (v: P, p: P, q: P): P => {
            const dx = q[0] - p[0],
              dy = q[1] - p[1];
            const t = ((v[0] - p[0]) * dx + (v[1] - p[1]) * dy) / (dx * dx + dy * dy);
            return [p[0] + t * dx, p[1] + t * dy];
          };
          const feet = [foot(T[2], T[0], T[1]), foot(T[0], T[1], T[2]), foot(T[1], T[2], T[0])];
          const from = [T[2], T[0], T[1]];
          // Ortocentro: la altura desde C es x = 6; la de A, (1 + 5t, 1 + 3t), la corta en t = 1.
          const H: P = [6, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · perpendiculares">Alturas y ortocentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>altura</strong> va de un vértice al lado opuesto, en perpendicular.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las tres se cortan en el <strong>ortocentro</strong> H.
                    </p>
                    <Note tone="green">En un triángulo rectángulo, H es el vértice del ángulo recto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alturas de un triángulo">
                    <path d={`M${T.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`} fill="#264e820c" stroke={C.ink} strokeWidth={2.2} />
                    {feet.slice(0, beat === 0 ? 1 : 3).map((f, i) => (
                      <line key={i} x1={px(from[i]![0])} y1={py(from[i]![1])} x2={px(f[0])} y2={py(f[1])} stroke={C.point} strokeWidth={1.8} strokeDasharray={i === 0 ? undefined : "5 4"} />
                    ))}
                    {beat >= 1 && <Dot x={px(H[0])} y={py(H[1])} name="H" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { x, y } = state;
        const cls = classify(A, B, [x, y]);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Isósceles y rectángulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La base AB está fija. Mueve C hasta que el triángulo sea isósceles y rectángulo.</p>
                <p className="nb-caption">C salta de cuadrícula en cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: triángulo con vértice C móvil">
                  <GridLines u={U} ox={OX} oy={OY} cols={10} rows={7} />
                  <path d={`M${px(A[0])},${py(A[1])} L${px(B[0])},${py(B[1])} L${px(x)},${py(y)} Z`} fill={solved ? `${C.tangent}33` : `${C.curve}22`} stroke={solved ? C.tangent : C.curve} strokeWidth={2.4} />
                  <Dot x={px(A[0])} y={py(A[1])} name="A" dx={-18} dy={16} />
                  <Dot x={px(B[0])} y={py(B[1])} name="B" dx={8} dy={16} />
                  <text x={px(x) + 12} y={py(y) - 10} fontSize={15} fontWeight={600} fill={C.point}>
                    C
                  </text>
                  <text x={240} y={314} textAnchor="middle" fontSize={14} fill={C.muted}>
                    ahora: {cls.sides} · {cls.angles}
                  </text>
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="C"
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
