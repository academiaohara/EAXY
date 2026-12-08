"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GraphStrip, gx } from "./ecuaciones-dibujo";
import { checkUnica } from "./ecuaciones";
import { es, polyText } from "./algebra";

export { checkUnica };

type State = { c: number; checked: boolean };
const INITIAL: State = { c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: Math.round(num(s.c, 1, -4, 10)), checked: s.checked === true };
};

const AY = 200,
  UNIT = 14;

export default function G23SegundoGrado() {
  const [state, setState] = useNotebookState("n1b-23", INITIAL, validate);
  const result = state.checked ? checkUnica(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La fórmula y el discriminante",
      beats: 3,
      tutor: {
        say: ["Las soluciones de ax² + bx + c = 0 salen de la fórmula. Lo que hay bajo la raíz, Δ = b² − 4ac, dice cuántas hay."],
        doubts: [{ id: "delta", label: "¿Por qué Δ decide?", message: "Si Δ < 0, la raíz cuadrada no existe en los reales; si Δ = 0, el ± da el mismo valor." }],
      },
    },
    {
      title: "Un ejemplo completo",
      beats: 3,
      tutor: {
        say: ["Se identifican a, b y c con su signo, se calcula Δ y después las dos soluciones."],
        doubts: [{ id: "signos", label: "¿Cuál es b en 2x² − x − 3?", message: "b = −1: el signo va con el coeficiente." }],
      },
    },
    {
      title: "Ecuaciones incompletas",
      beats: 3,
      tutor: {
        say: ["Si falta b, se despeja x²; si falta c, se saca x factor común. No hace falta la fórmula."],
        doubts: [{ id: "perder", label: "¿Puedo dividir entre x?", message: "No: se perdería la solución x = 0. Saca factor común." }],
      },
    },
    {
      title: "Reto: una única solución",
      done: solved,
      tutor: {
        say: ["Sube o baja la parábola y = x² − 4x + c (arrastrando el vértice) hasta que la ecuación x² − 4x + c = 0 tenga una sola solución."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una sola solución: Δ = 0. La parábola toca el eje solo en el vértice." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-23" title="Ecuaciones de segundo grado" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula">La fórmula y el discriminante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\Delta = b^2 - 4ac" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Δ &gt; 0: dos soluciones. Δ = 0: una. Δ &lt; 0: ninguna real.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres parábolas con dos, una y ninguna solución">
                    <GraphStrip
                      axisY={AY}
                      unit={UNIT}
                      bottom={300}
                      fns={[
                        { f: (x) => (x + 3) ** 2 - 4, color: C.curve },
                        ...(beat >= 2
                          ? [
                              { f: (x: number) => x * x, color: C.point },
                              { f: (x: number) => (x - 3.5) ** 2 + 3, color: C.secant },
                            ]
                          : []),
                      ]}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo">Un ejemplo completo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2x² − x − 3 = 0</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta = (-1)^2 - 4 \cdot 2 \cdot (-3) = 25" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{1 \pm 5}{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = \dfrac{3}{2} = 1{,}5 \qquad x = -1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola 2x² − x − 3 con sus cortes">
                    <GraphStrip axisY={AY} unit={UNIT} bottom={300} fns={[{ f: (x) => 2 * x * x - x - 3, color: C.curve }]}>
                      {beat >= 2 &&
                        [-1, 1.5].map((r) => <circle key={r} cx={gx(r)} cy={AY} r={6} fill={C.point} />)}
                    </GraphStrip>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · atajos">Ecuaciones incompletas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^2 - 9 = 0 \;\Rightarrow\; x^2 = 9 \;\Rightarrow\; x = \pm 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^2 - 5x = 0 \;\Rightarrow\; x(x - 5) = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 0 \quad \text{o} \quad x = 5" />
                    <Note tone="blue">Un producto vale 0 cuando alguno de sus factores vale 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábolas de las ecuaciones incompletas">
                    <GraphStrip
                      axisY={AY}
                      unit={10}
                      bottom={300}
                      fns={[{ f: (x) => x * x - 9, color: C.curve }, ...(beat >= 1 ? [{ f: (x: number) => x * x - 5 * x, color: C.secant }] : [])]}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const d = 16 - 4 * state.c;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una única solución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  {polyText([1, -4, state.c])} = 0. Arrastra el <strong>vértice</strong> para subir o bajar la parábola hasta que la ecuación tenga <strong>una sola solución</strong>.
                </p>
                <p>Δ = 16 − 4c = {es(d)}</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parábola con una única solución" data-notebook-interactive="true">
                  <GraphStrip axisY={AY} unit={UNIT} bottom={300} fns={[{ f: (x) => x * x - 4 * x + state.c, color: ink }]} />
                  <DraggablePoint
                    x={gx(2)}
                    y={AY - (state.c - 4) * UNIT}
                    label="Vértice de la parábola"
                    color={ink}
                    step={UNIT}
                    onMove={(_, my) => setState(() => ({ c: Math.max(-4, Math.min(10, Math.round((AY - my) / UNIT) + 4)), checked: false }))}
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
