"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";
import { nat } from "./shared";
import { AngleArc, angleOf } from "./geo";
import { regular } from "./geo";

/** Reto: polígono regular cuyos ángulos miden 140°. */
type State = { n: number; checked: boolean };
const INITIAL: State = { n: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 5, 3, 12)), checked: s.checked === true };
};

export const interior = (n: number) => ((n - 2) * 180) / n;

export function checkPolygon(n: number) {
  const a = interior(n);
  const f = decimalNumber(a, 1);
  const txt = f.exact ? `${f.plain}°` : `≈ ${f.plain}°`;
  if (n === 9) return { ok: true, message: `Conseguido: un eneágono regular. (9 − 2) · 180° = ${nat(1260)}°; ${nat(1260)}° : 9 = 140°.` };
  return { ok: false, message: `Con ${n} lados, cada ángulo mide ${txt}: ${a < 140 ? "faltan lados" : "sobran lados"}.` };
}

/** Vértices de un polígono regular de n lados centrado en (cx, cy). */
export { regular } from "./geo";

export default function N48Poligonos() {
  const [state, setState] = useNotebookState("n1e-48", INITIAL, validate);
  const result = state.checked ? checkPolygon(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Los ángulos de un triángulo suman 180°",
      beats: 3,
      tutor: {
        say: ["Por un vértice se traza la paralela al lado opuesto: los tres ángulos aparecen juntos formando un llano."],
        doubts: [
          {
            id: "dos-rectos",
            label: "¿Puede tener dos ángulos rectos?",
            message: "No: ya sumarían 180° y no quedaría nada para el tercero.",
          },
        ],
      },
    },
    {
      title: "Ángulos de un polígono",
      beats: 3,
      tutor: {
        say: ["Desde un vértice, un polígono de n lados se parte en n − 2 triángulos."],
        doubts: [
          {
            id: "cuadrilatero",
            label: "¿Y un cuadrilátero?",
            message: "Dos triángulos: 2 · 180° = 360°.",
          },
        ],
      },
    },
    {
      title: "Polígonos regulares",
      beats: 2,
      tutor: {
        say: ["En un polígono regular todos los ángulos son iguales: cada uno es la suma entre n."],
        doubts: [
          {
            id: "crece",
            label: "¿Qué pasa con muchos lados?",
            message: "Cada ángulo se acerca a 180°: el polígono se parece a un círculo.",
          },
        ],
      },
    },
    {
      title: "Reto: ángulos de 140°",
      done: result?.ok === true,
      tutor: {
        say: ["Añade o quita lados hasta que cada ángulo del polígono regular mida 140°."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cada ángulo es (n − 2) · 180° : n. Prueba con 8, 9 y 10 lados.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-48"
      title="Ángulos en los polígonos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const A: [number, number] = [70, 270],
            B: [number, number] = [410, 270],
            P: [number, number] = [190, 80];
          const aA = angleOf(...A, ...P),
            aB = angleOf(...B, ...P);
          return (
            <>
              <PageHeading eyebrow="Explicar · la paralela">Los ángulos de un triángulo suman 180°</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un triángulo con ángulos a, b y c.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por el vértice de c se traza la paralela al lado de abajo. Los alternos internos copian a y b arriba.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>a, c y b quedan juntos formando un ángulo llano:</p>
                    <Formula tex="a + b + c = 180^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo y la paralela por un vértice">
                    <path d={`M${A.join(",")} L${B.join(",")} L${P.join(",")} Z`} fill="#264e820c" stroke={C.ink} strokeWidth={2.4} />
                    <AngleArc x={A[0]} y={A[1]} from={0} to={aA} r={36} color={C.curve} label="a" />
                    <AngleArc x={B[0]} y={B[1]} from={aB} to={180} r={36} color={C.secant} label="b" />
                    <AngleArc x={P[0]} y={P[1]} from={aA + 180} to={aB + 180} r={30} color={C.tangent} label="c" />
                    {beat >= 1 && (
                      <>
                        <line x1={20} x2={460} y1={P[1]} y2={P[1]} stroke={C.point} strokeWidth={2} strokeDasharray="6 4" />
                        <AngleArc x={P[0]} y={P[1]} from={180} to={aA + 180} r={36} color={C.curve} label="a" />
                        <AngleArc x={P[0]} y={P[1]} from={aB + 180} to={360} r={36} color={C.secant} label="b" />
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Morado discontinuo: la paralela al lado de abajo.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const n = beat === 0 ? 4 : beat === 1 ? 5 : 6;
          const pts = regular(n, 240, 160, 120);
          return (
            <>
              <PageHeading eyebrow="Explicar · partir en triángulos">Ángulos de un polígono</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuadrilátero: 2 triángulos, 2 · 180° = 360°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pentágono: 3 triángulos, 540°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Hexágono: 4 triángulos, 720°. En general:</p>
                    <Formula tex="\text{suma} = (n - 2) \cdot 180^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polígono partido en triángulos desde un vértice">
                    <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill="#264e820c" stroke={C.ink} strokeWidth={2.4} />
                    {pts.slice(2, n - 1).map((p, k) => (
                      <line key={k} x1={pts[0]![0]} y1={pts[0]![1]} x2={p[0]} y2={p[1]} stroke={C.secant} strokeWidth={1.8} strokeDasharray="5 4" />
                    ))}
                    <text x={240} y={310} textAnchor="middle" fontSize={15} fill={C.ink}>
                      {n} lados · {n - 2} triángulos · {(n - 2) * 180}°
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const pts = regular(6, 240, 150, 120);
          return (
            <>
              <PageHeading eyebrow="Explicar · todos iguales">Polígonos regulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un hexágono regular: sus ángulos suman 720° y son seis iguales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="720^\circ : 6 = 120^\circ" />
                    <Note tone="green">Cada ángulo de un regular de n lados: (n − 2) · 180° : n.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hexágono regular con sus ángulos">
                    <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill="#264e820c" stroke={C.ink} strokeWidth={2.4} />
                    {beat >= 1 &&
                      pts.map((p, k) => {
                        const prev = pts[(k + 5) % 6]!,
                          next = pts[(k + 1) % 6]!;
                        const a1 = angleOf(p[0], p[1], next[0], next[1]),
                          a2 = angleOf(p[0], p[1], prev[0], prev[1]);
                        return <AngleArc key={k} x={p[0]} y={p[1]} from={a2} to={a1} r={22} color={C.secant} />;
                      })}
                    {beat >= 1 && (
                      <text x={240} y={310} textAnchor="middle" fontSize={15} fill={C.secant}>
                        seis ángulos de 120°
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const n = state.n;
        const pts = regular(n, 240, 160, 130);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Ángulos de 140°</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Añade o quita lados hasta que cada ángulo del polígono regular mida 140°.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={n <= 3} onClick={() => setState((s) => ({ n: s.n - 1, checked: false }))}>
                    Un lado menos
                  </button>
                  <button type="button" disabled={n >= 12} onClick={() => setState((s) => ({ n: s.n + 1, checked: false }))}>
                    Un lado más
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: polígono regular">
                  <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill={solved ? `${C.tangent}22` : "#264e820c"} stroke={solved ? C.tangent : C.ink} strokeWidth={2.4} />
                  {(() => {
                    const p = pts[0]!,
                      prev = pts[n - 1]!,
                      next = pts[1]!;
                    return <AngleArc x={p[0]} y={p[1]} from={angleOf(p[0], p[1], prev[0], prev[1])} to={angleOf(p[0], p[1], next[0], next[1])} r={26} color={C.secant} />;
                  })()}
                  <text x={240} y={310} textAnchor="middle" fontSize={16} fill={C.ink}>
                    {n} lados
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
