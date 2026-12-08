"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "./shared";
import { board, Dot, GridLines, regular } from "./geo";

const U = 30,
  OX = 60,
  OY = 290;
const { px, py, unx, uny } = board(U, OX, OY);
/** Vértices fijos A, B y C del cuadrilátero del reto (en cuadrículas). */
const A = [1, 1] as const,
  B = [7, 1] as const,
  CC = [7, 4] as const;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 1, y: 7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 1, 0, 6)), y: Math.round(num(s.y, 7, 4, 8)), checked: s.checked === true };
};

/** Área del cuadrilátero ABCD: triángulo ABC (9) más triángulo ACD. */
export function quadArea(x: number, y: number) {
  const acd = Math.abs((CC[0] - A[0]) * (y - A[1]) - (CC[1] - A[1]) * (x - A[0])) / 2;
  return { abc: 9, acd, total: 9 + acd };
}

const fmt = (v: number) => dec(v, Number.isInteger(v) ? 0 : 1);

/** Reto: mover D para que el cuadrilátero mida 15 cm². */
export function checkQuad(x: number, y: number) {
  const { acd, total } = quadArea(x, y);
  if (total === 15) return { ok: true, message: "Conseguido: el triángulo ABC mide 9 cm² y el ACD, 6 cm². 9 + 6 = 15 cm²." };
  return { ok: false, message: `El triángulo ABC mide 9 cm² y el ACD, ${fmt(acd)} cm²: en total ${fmt(total)} cm².` };
}

const IRR: [number, number][] = [
  [80, 240],
  [300, 262],
  [410, 150],
  [270, 56],
  [110, 110],
];

export default function N59AreasPoligonos() {
  const [state, setState] = useNotebookState("n1e-59", INITIAL, validate);
  const result = state.checked ? checkQuad(state.x, state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Polígonos irregulares",
      beats: 3,
      tutor: {
        say: ["Cualquier polígono se puede partir en triángulos: el área es la suma de sus áreas."],
        doubts: [
          {
            id: "como",
            label: "¿Cómo lo parto?",
            message: "Con diagonales desde un mismo vértice, o como te venga mejor para medir bases y alturas.",
          },
        ],
      },
    },
    {
      title: "Polígonos regulares",
      beats: 3,
      tutor: {
        say: ["Un polígono regular de n lados se parte en n triángulos iguales, con la apotema como altura."],
        doubts: [
          {
            id: "apotema",
            label: "¿Qué es la apotema?",
            message: "El segmento que va del centro al punto medio de un lado, perpendicular a él.",
          },
        ],
      },
    },
    {
      title: "Perímetro por apotema",
      beats: 2,
      tutor: {
        say: ["Si se colocan los triángulos en fila, alternando, forman un paralelogramo de base P/2 y altura a."],
        doubts: [
          {
            id: "hexagono",
            label: "¿Un ejemplo?",
            message: "Hexágono de lado 4 cm y apotema 3,46 cm: P = 24 y A = 24 · 3,46 / 2 = 41,52 cm².",
          },
        ],
      },
    },
    {
      title: "Reto: 15 cm²",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra el vértice D para que el cuadrilátero ABCD tenga 15 cm² de área."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La diagonal AC lo parte en dos triángulos. ABC mide 9 cm²: al ACD le faltan 6.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-59"
      title="Medidas en los polígonos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const tris = [
            [IRR[0]!, IRR[1]!, IRR[2]!],
            [IRR[0]!, IRR[2]!, IRR[3]!],
            [IRR[0]!, IRR[3]!, IRR[4]!],
          ];
          const colors = [C.curve, C.secant, C.derivative];
          return (
            <>
              <PageHeading eyebrow="Explicar · partir en triángulos">Polígonos irregulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un pentágono irregular no tiene fórmula propia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las diagonales desde un vértice lo parten en tres triángulos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="A = A_1 + A_2 + A_3" />
                    <Note tone="green">El perímetro sigue siendo la suma de los lados del contorno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pentágono irregular partido en tres triángulos">
                    {beat >= 1 &&
                      tris.map((t, i) => (
                        <path key={i} d={`M${t.map((p) => p.join(",")).join(" L")} Z`} fill={`${colors[i]}${beat >= 2 ? "55" : "22"}`} stroke={colors[i]} strokeWidth={1.6} />
                      ))}
                    <path d={`M${IRR.map((p) => p.join(",")).join(" L")} Z`} fill={beat >= 1 ? "none" : `${C.curve}22`} stroke={C.ink} strokeWidth={2.6} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const cx = 240,
            cy = 165,
            r = 130;
          const hex = regular(6, cx, cy, r);
          const ap = Math.round(r * Math.cos(Math.PI / 6) * 100) / 100;
          return (
            <>
              <PageHeading eyebrow="Explicar · n triángulos iguales">Polígonos regulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un triángulo con un lado l como base y la <strong>apotema</strong> a como altura.
                    </p>
                    <Formula tex="\dfrac{l \cdot a}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un hexágono regular tiene 6 triángulos como ese.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="A = n \cdot \dfrac{l \cdot a}{2} = \dfrac{P \cdot a}{2}" />
                    <p className="nb-caption">P = n · l es el perímetro.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hexágono regular partido en triángulos desde el centro">
                    {hex.map((p, k) => {
                      const q = hex[(k + 1) % 6]!;
                      const show = k === 0 || beat >= 1;
                      return show ? (
                        <path
                          key={k}
                          d={`M${cx},${cy} L${p.join(",")} L${q.join(",")} Z`}
                          fill={k === 0 ? `${C.secant}55` : `${C.curve}22`}
                          stroke={k === 0 ? C.secant : C.curve}
                          strokeWidth={1.6}
                        />
                      ) : null;
                    })}
                    <path d={`M${hex.map((p) => p.join(",")).join(" L")} Z`} fill="none" stroke={C.ink} strokeWidth={2.6} />
                    <line x1={cx} x2={cx} y1={cy} y2={cy + ap} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
                    <text x={cx + 8} y={cy + 70} fontSize={16} fill={C.derivative}>
                      a
                    </text>
                    <text x={cx} y={cy + ap + 20} textAnchor="middle" fontSize={16} fill={C.secant}>
                      l
                    </text>
                    <Dot x={cx} y={cy} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const l = 90,
            a = 78,
            x0 = 70,
            yb = 220;
          const up = [0, 1, 2].map((k) => `M${x0 + k * l},${yb} L${x0 + (k + 1) * l},${yb} L${x0 + (k + 0.5) * l},${yb - a} Z`);
          const down = [0, 1, 2].map((k) => `M${x0 + (k + 0.5) * l},${yb - a} L${x0 + (k + 1.5) * l},${yb - a} L${x0 + (k + 1) * l},${yb} Z`);
          return (
            <>
              <PageHeading eyebrow="Explicar · los triángulos en fila">Perímetro por apotema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los seis triángulos del hexágono, en fila: tres hacia arriba…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…y tres hacia abajo. Forman un paralelogramo de base 3 · l, la mitad del perímetro, y altura a.</p>
                    <Formula tex="A = \dfrac{P}{2} \cdot a = \dfrac{P \cdot a}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulos del hexágono colocados en fila formando un paralelogramo">
                    {up.map((d, k) => (
                      <path key={`u${k}`} d={d} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    ))}
                    {beat >= 1 &&
                      down.map((d, k) => (
                        <path key={`d${k}`} d={d} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />
                      ))}
                    <text x={x0 + 1.5 * l} y={yb + 26} textAnchor="middle" fontSize={15} fill={C.ink}>
                      3 · l = P / 2
                    </text>
                    <line x1={x0 + 0.5 * l} x2={x0 + 0.5 * l} y1={yb - a} y2={yb} stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={x0 + 0.5 * l + 8} y={yb - a / 2 + 18} fontSize={16} fill={C.derivative}>
                      a
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { x, y } = state;
        const solved = result?.ok === true;
        const pts = [A, B, CC, [x, y] as const];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">15 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A, B y C están fijos. Arrastra el vértice D para que el cuadrilátero ABCD tenga 15 cm² de área.</p>
                <p className="nb-caption">Cada cuadrícula es 1 cm. La diagonal AC está en gris.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cuadrilátero con un vértice móvil">
                  <GridLines u={U} ox={OX} oy={OY} cols={8} rows={8} />
                  <path
                    d={`M${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`}
                    fill={`${solved ? C.tangent : C.curve}44`}
                    stroke={solved ? C.tangent : C.curve}
                    strokeWidth={2.6}
                    pointerEvents="none"
                  />
                  <line x1={px(A[0])} y1={py(A[1])} x2={px(CC[0])} y2={py(CC[1])} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 4" pointerEvents="none" />
                  <Dot x={px(A[0])} y={py(A[1])} name="A" dx={-18} dy={18} />
                  <Dot x={px(B[0])} y={py(B[1])} name="B" dx={8} dy={18} />
                  <Dot x={px(CC[0])} y={py(CC[1])} name="C" dx={10} dy={4} />
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="D"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => setState((s) => ({ ...s, x: Math.max(0, Math.min(6, Math.round(unx(mx)))), y: Math.max(4, Math.min(8, Math.round(uny(my)))), checked: false }))}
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
