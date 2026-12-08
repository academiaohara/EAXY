"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot, regular } from "./geo";

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 4, 3, 10)), checked: s.checked === true };
};

/** Lado de un polígono regular de n lados y radio 1. */
export const sideOverRadius = (n: number) => 2 * Math.sin(Math.PI / n);

export function checkSideRadius(n: number) {
  if (n === 6) return { ok: true, message: "Conseguido: en el hexágono regular, el lado mide lo mismo que el radio. Se parte en seis triángulos equiláteros." };
  return { ok: false, message: `Con ${n} lados, el lado es ${sideOverRadius(n) > 1 ? "más largo" : "más corto"} que el radio.` };
}

export default function N51PoligonosRegulares() {
  const [state, setState] = useNotebookState("n1e-51", INITIAL, validate);
  const result = state.checked ? checkSideRadius(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Centro y radio",
      beats: 2,
      tutor: {
        say: ["Un polígono regular tiene lados iguales y ángulos iguales. Siempre cabe en una circunferencia: su centro y su radio son los del polígono."],
        doubts: [
          {
            id: "rombo",
            label: "¿Un rombo es regular?",
            message: "No: tiene los lados iguales, pero no los ángulos.",
          },
        ],
      },
    },
    {
      title: "La apotema",
      beats: 3,
      tutor: {
        say: ["La apotema va del centro al punto medio de un lado, en perpendicular. Con el radio y medio lado forma un triángulo rectángulo."],
        doubts: [
          {
            id: "corta",
            label: "¿La apotema es más corta que el radio?",
            message: "Sí: es un cateto, y el radio es la hipotenusa.",
          },
        ],
      },
    },
    {
      title: "Reto: lado igual al radio",
      done: result?.ok === true,
      tutor: {
        say: ["Añade o quita lados hasta que el lado del polígono mida lo mismo que el radio."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con más lados, los lados se acortan. Busca cuándo el triángulo central es equilátero.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-51"
      title="Polígonos regulares"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pts = regular(5, 240, 160, 120);
          return (
            <>
              <PageHeading eyebrow="Explicar · lados y ángulos iguales">Centro y radio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un polígono es <strong>regular</strong> si tiene todos sus lados iguales y todos sus ángulos iguales.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sus vértices están en una circunferencia: el <strong>centro</strong> O y el <strong>radio</strong> r de esa
                      circunferencia son los del polígono.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pentágono regular con su circunferencia">
                    {beat >= 1 && <circle cx={240} cy={160} r={120} fill="none" stroke={C.muted} strokeDasharray="5 4" />}
                    <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={2.4} />
                    {beat >= 1 && (
                      <>
                        <line x1={240} y1={160} x2={pts[0]![0]} y2={pts[0]![1]} stroke={C.secant} strokeWidth={2.4} />
                        <text x={250} y={110} fontSize={15} fontStyle="italic" fill={C.secant}>
                          r
                        </text>
                        <Dot x={240} y={160} name="O" dx={8} dy={18} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const pts = regular(6, 240, 160, 130);
          const a = pts[0]!,
            b = pts[1]!;
          const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          return (
            <>
              <PageHeading eyebrow="Explicar · del centro al lado">La apotema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>apotema</strong> a va del centro al punto medio de un lado, en perpendicular.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con el radio r y la mitad del lado forma un triángulo rectángulo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="r^2 = a^2 + \left(\tfrac{l}{2}\right)^2" />
                    <Note tone="green">Se usará con el teorema de Pitágoras en 2.º de ESO.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hexágono con radio, apotema y medio lado">
                    <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={240} y1={160} x2={m[0]} y2={m[1]} stroke={C.tangent} strokeWidth={2.6} />
                    {beat >= 1 && (
                      <>
                        <line x1={240} y1={160} x2={a[0]} y2={a[1]} stroke={C.secant} strokeWidth={2.4} />
                        <path d={`M240,160 L${a[0]},${a[1]} L${m[0]},${m[1]} Z`} fill={`${C.secant}22`} />
                      </>
                    )}
                    <text x={(240 + m[0]) / 2 - 18} y={(160 + m[1]) / 2 + 4} fontSize={15} fontStyle="italic" fill={C.tangent}>
                      a
                    </text>
                    {beat >= 1 && (
                      <text x={(240 + a[0]) / 2 + 8} y={(160 + a[1]) / 2 + 4} fontSize={15} fontStyle="italic" fill={C.secant}>
                        r
                      </text>
                    )}
                    <Dot x={240} y={160} name="O" dx={-22} dy={4} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const n = state.n;
        const R = 120;
        const pts = regular(n, 200, 165, R);
        const a = pts[0]!,
          b = pts[1]!;
        const side = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Lado igual al radio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Añade o quita lados hasta que el lado del polígono regular mida lo mismo que su radio.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={n <= 3} onClick={() => setState((s) => ({ n: s.n - 1, checked: false }))}>
                    Un lado menos
                  </button>
                  <button type="button" disabled={n >= 10} onClick={() => setState((s) => ({ n: s.n + 1, checked: false }))}>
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
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: polígono regular con radio y lado">
                  <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill={solved ? `${C.tangent}22` : `${C.curve}14`} stroke={solved ? C.tangent : C.curve} strokeWidth={2.2} />
                  <line x1={200} y1={165} x2={a[0]} y2={a[1]} stroke={C.secant} strokeWidth={3} />
                  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.point} strokeWidth={4} />
                  <text x={330} y={60} fontSize={14} fill={C.muted}>
                    comparar:
                  </text>
                  <line x1={330} x2={330 + R * 0.6} y1={90} y2={90} stroke={C.secant} strokeWidth={4} />
                  <text x={330} y={110} fontSize={13} fill={C.secant}>
                    radio
                  </text>
                  <line x1={330} x2={330 + side * 0.6} y1={140} y2={140} stroke={C.point} strokeWidth={4} />
                  <text x={330} y={160} fontSize={13} fill={C.point}>
                    lado
                  </text>
                  <text x={200} y={312} textAnchor="middle" fontSize={15} fill={C.ink}>
                    {n} lados
                  </text>
                </svg>
                <p className="nb-caption">Arriba a la derecha, el radio y el lado puestos uno encima del otro.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
