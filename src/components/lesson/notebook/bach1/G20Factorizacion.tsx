"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { RuffiniTable } from "../eso4b/RuffiniTable";
import { P20, checkFactorizacion, es, evalPoly, polyText } from "./algebra";

/** Redondeo a centésimas: servidor y navegador dibujan exactamente el mismo trazo. */
const r2 = (v: number) => Math.round(v * 100) / 100;

export { checkFactorizacion };

const ROOTS = [-3, -2, -1, 0, 1, 2, 3];
type State = { roots: number[]; checked: boolean };
const INITIAL: State = { roots: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const roots = Array.isArray(s.roots) ? s.roots.filter((v): v is number => ROOTS.includes(v)).slice(0, 5) : [];
  return { roots, checked: s.checked === true };
};

const factor = (a: number) => (a === 0 ? "x" : `(x ${a > 0 ? "−" : "+"} ${es(Math.abs(a))})`);

export default function G20Factorizacion() {
  const [state, setState] = useNotebookState("n1b-20", INITIAL, validate);
  const result = state.checked ? checkFactorizacion(state.roots) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Descomponer en factores",
      beats: 3,
      tutor: {
        say: ["Si P tiene grado n y n raíces reales, P = a(x − x₁)(x − x₂)…(x − xₙ), con a el coeficiente principal."],
        doubts: [{ id: "irreducible", label: "¿Y si no tiene raíces?", message: "Ese factor se queda como está: por ejemplo x² + 1 no se descompone en los reales." }],
      },
    },
    {
      title: "Raíces que se repiten",
      beats: 3,
      tutor: {
        say: ["Después de dividir por x − a, hay que volver a probar a en el cociente: puede ser raíz otra vez."],
        doubts: [{ id: "doble", label: "¿Qué se ve en la gráfica?", message: "En una raíz doble la gráfica toca el eje y rebota, sin cruzarlo." }],
      },
    },
    {
      title: "Factor común e identidades",
      beats: 3,
      tutor: {
        say: ["Antes de Ruffini conviene sacar factor común y reconocer identidades notables."],
        doubts: [{ id: "diferencia", label: "¿Qué identidad es x² − 1?", message: "Suma por diferencia: (x + 1)(x − 1)." }],
      },
    },
    {
      title: "Reto: factoriza x³ − 4x² + 5x − 2",
      done: solved,
      tutor: {
        say: ["Toca una raíz para añadir su factor (x − a). La curva naranja es el producto de tus factores: tiene que tapar a P."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con 1 y, tras dividir, vuelve a probar con 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-20" title="Factorización de polinomios" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · factores">Descomponer en factores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x³ − 6x² + 11x − 6 tiene raíces 1, 2 y 3.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada raíz a da un factor x − a.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2x^2 - 2 = 2(x - 1)(x + 1)" />
                    <Note tone="blue">Si el coeficiente principal no es 1, va delante.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Raíces y factores" xMin={-1} xMax={5} yMin={-4} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x - 1) * (x - 2) * (x - 3)} color={C.curve} />
                        {[1, 2, 3].map((r) => (
                          <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.point} />
                        ))}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · raíz doble">Raíces que se repiten</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x³ − 3x − 2</p>
                  <Reveal at={0} beat={beat}>
                    <p>−1 es raíz; el cociente es x² − x − 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>−1 vuelve a ser raíz del cociente; queda x − 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^3 - 3x - 2 = (x + 1)^2 (x - 2)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini dos veces con −1">
                    <RuffiniTable c={[1, 0, -3, -2]} a={-1} x={40} y={20} w={66} highlightRest={false} />
                    {beat >= 1 && <RuffiniTable c={[1, -1, -2]} a={-1} x={40} y={170} w={66} highlightRest={false} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · atajos">Factor común e identidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^3 - x = x(x^2 - 1)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= x(x - 1)(x + 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^2 - 6x + 9 = (x - 3)^2" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de x³ − x" xMin={-2} xMax={2} yMin={-3} yMax={3}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x ** 3 - x} color={C.curve} />
                        {beat >= 1 &&
                          [-1, 0, 1].map((r) => <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.point} />)}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const prod = (x: number) => state.roots.reduce((acc, a) => acc * (x - a), 1);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Factoriza x³ − 4x² + 5x − 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca un número a para añadir el factor (x − a); toca un factor para quitarlo. La curva naranja es su producto: haz que tape a la azul.
                </p>
                <p style={{ fontSize: 20, fontFamily: "Georgia, serif" }}>
                  {state.roots.length ? state.roots.map(factor).join(" · ") : "—"}
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: factorizar con raíces" data-notebook-interactive="true">
                  <CartesianPlaneInline prod={state.roots.length ? prod : null} ink={ink} />
                  {ROOTS.map((a, i) => (
                    <Tap key={a} label={`Añadir factor con raíz ${es(a)}`} pressed={false} onTap={() => setState((s) => ({ roots: s.roots.length < 5 ? [...s.roots, a] : s.roots, checked: false }))}>
                      <rect x={52 + i * 56} y={250} width={44} height={36} rx={8} fill="#fff" stroke={C.curve} strokeWidth={2} />
                      <text x={74 + i * 56} y={274} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                        {es(a)}
                      </text>
                    </Tap>
                  ))}
                  {state.roots.map((a, k) => (
                    <Tap key={k} label={`Quitar factor ${k + 1} ${factor(a)}`} pressed onTap={() => setState((s) => ({ roots: s.roots.filter((_, j) => j !== k), checked: false }))}>
                      <rect x={60 + k * 76} y={296} width={70} height={22} rx={6} fill={`${ink}22`} stroke={ink} />
                      <text x={95 + k * 76} y={312} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink}>
                        {`${factor(a)} ✕`}
                      </text>
                    </Tap>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

/** Gráfica pequeña de P y del producto de los factores, en la parte de arriba del marco. */
function CartesianPlaneInline({ prod, ink }: { prod: ((x: number) => number) | null; ink: string }) {
  const X0 = 240,
    Y0 = 140,
    UX = 50,
    UY = 22;
  const path = (f: (x: number) => number) =>
    Array.from({ length: 161 }, (_, k) => -3.2 + k * 0.04)
      .map((x) => [X0 + x * UX, Y0 - f(x) * UY] as const)
      .filter(([, y]) => y > 4 && y < 236)
      .map(([x, y], i) => `${i ? "L" : "M"}${r2(x)},${r2(y)}`)
      .join(" ");
  return (
    <g pointerEvents="none">
      <line x1={X0 - 3.4 * UX} x2={X0 + 3.4 * UX} y1={Y0} y2={Y0} stroke={C.ink} />
      <line x1={X0} x2={X0} y1={6} y2={234} stroke={C.ink} />
      {[-3, -2, -1, 1, 2, 3].map((v) => (
        <text key={v} x={X0 + v * UX} y={Y0 + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
          {es(v)}
        </text>
      ))}
      <path d={path((x) => evalPoly(P20, x))} fill="none" stroke={C.curve} strokeWidth={4} />
      {prod && <path d={path(prod)} fill="none" stroke={C.secant} strokeWidth={2.4} strokeDasharray="7 5" />}
      <text x={X0 + 3.4 * UX} y={24} textAnchor="end" fontSize={12} fontWeight={700} fill={C.curve}>
        {polyText(P20)}
      </text>
      <text x={X0 + 3.4 * UX} y={42} textAnchor="end" fontSize={12} fontWeight={700} fill={ink}>
        {prod ? "producto de tus factores" : ""}
      </text>
    </g>
  );
}
