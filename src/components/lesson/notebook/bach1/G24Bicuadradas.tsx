"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { GraphStrip, gx } from "./ecuaciones-dibujo";
import { checkBicuadrada } from "./ecuaciones";
import { es } from "./algebra";

export { checkBicuadrada };

const VALUES = Array.from({ length: 11 }, (_, i) => i - 5);
type State = { marks: number[]; checked: boolean };
const INITIAL: State = { marks: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { marks: Array.isArray(s.marks) ? [...new Set(s.marks.filter((v): v is number => VALUES.includes(v)))] : [], checked: s.checked === true };
};

const LY = 250;

export default function G24Bicuadradas() {
  const [state, setState] = useNotebookState("n1b-24", INITIAL, validate);
  const result = state.checked ? checkBicuadrada(state.marks) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cambio de variable: t = x²",
      beats: 3,
      tutor: {
        say: ["En ax⁴ + bx² + c = 0 solo aparecen potencias pares. Con t = x² queda una ecuación de segundo grado en t."],
        doubts: [{ id: "deshacer", label: "¿Y después?", message: "Se deshace el cambio: x = ±√t para cada t que salga." }],
      },
    },
    {
      title: "Cuidado con t negativo",
      beats: 3,
      tutor: {
        say: ["t = x² no puede ser negativo: un t negativo no da ninguna solución real."],
        doubts: [{ id: "cero", label: "¿Y si t = 0?", message: "Da una sola solución, x = 0." }],
      },
    },
    {
      title: "Cuántas soluciones",
      beats: 3,
      tutor: {
        say: ["Una bicuadrada tiene como mucho 4 soluciones reales: dos por cada t positivo."],
        doubts: [{ id: "grafica", label: "¿Cómo es su gráfica?", message: "Simétrica respecto al eje Y: si x es solución, −x también." }],
      },
    },
    {
      title: "Reto: x⁴ − 13x² + 36 = 0",
      done: solved,
      tutor: {
        say: ["Toca en la recta todas las soluciones de x⁴ − 13x² + 36 = 0. Al tocar un número verás su t = x²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "t² − 13t + 36 = 0 tiene dos soluciones positivas. Cada una da dos valores de x." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-24" title="Ecuaciones bicuadradas y factorizables" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cambio de variable">Cambio de variable: t = x²</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x⁴ − 5x² + 4 = 0</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="t^2 - 5t + 4 = 0 \;\Rightarrow\; t = 1,\; t = 4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^2 = 1 \Rightarrow x = \pm 1 \qquad x^2 = 4 \Rightarrow x = \pm 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cuatro soluciones: −2, −1, 1 y 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de x⁴ − 5x² + 4">
                    <GraphStrip axisY={200} unit={16} bottom={300} fns={[{ f: (x) => x ** 4 - 5 * x * x + 4, color: C.curve }]}>
                      {beat >= 2 && [-2, -1, 1, 2].map((r) => <circle key={r} cx={gx(r)} cy={200} r={6} fill={C.point} />)}
                    </GraphStrip>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · descartar">Cuidado con t negativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x⁴ + x² − 6 = 0</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="t^2 + t - 6 = 0 \;\Rightarrow\; t = 2,\; t = -3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>x² = −3 no tiene solución real: se descarta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^2 = 2 \;\Rightarrow\; x = \pm\sqrt{2} \approx \pm 1{,}41" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de x⁴ + x² − 6 con dos cortes">
                    <GraphStrip axisY={200} unit={14} bottom={300} fns={[{ f: (x) => x ** 4 + x * x - 6, color: C.curve }]}>
                      {beat >= 2 && [-Math.SQRT2, Math.SQRT2].map((r) => <circle key={r} cx={gx(r)} cy={200} r={6} fill={C.point} />)}
                    </GraphStrip>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar">Cuántas soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos t positivos: 4 soluciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un t positivo y otro negativo: 2 soluciones.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ningún t positivo: ninguna solución real.</p>
                    <Note tone="blue">x⁴ + 3x² + 2 = 0 da t = −1 y t = −2: ninguna.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bicuadradas con 4, 2 y 0 soluciones">
                    <GraphStrip
                      axisY={200}
                      unit={14}
                      bottom={300}
                      fns={[
                        [{ f: (x: number) => x ** 4 - 5 * x * x + 4, color: C.curve }],
                        [{ f: (x: number) => x ** 4 + x * x - 6, color: C.secant }],
                        [{ f: (x: number) => x ** 4 + 3 * x * x + 2, color: C.point }],
                      ][Math.min(beat, 2)]!}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">x⁴ − 13x² + 36 = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca en la recta <strong>todas</strong> las soluciones. Encima de cada número marcado verás su t = x².
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: soluciones de la bicuadrada" data-notebook-interactive="true">
                  <g pointerEvents="none">
                    <line x1={gx(-5.6)} x2={gx(5.6)} y1={LY} y2={LY} stroke={C.ink} strokeWidth={1.6} />
                    <text x={240} y={60} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.curve} fontFamily="Georgia, serif">
                      x⁴ − 13x² + 36 = 0
                    </text>
                  </g>
                  {VALUES.map((v) => {
                    const on = state.marks.includes(v);
                    return (
                      <Tap key={v} label={`Número ${es(v)}`} pressed={on} onTap={() => setState((s) => ({ marks: toggle(s.marks, v), checked: false }))}>
                        <rect x={gx(v) - 15} y={LY - 30} width={30} height={60} fill="transparent" />
                        <line x1={gx(v)} x2={gx(v)} y1={LY - 5} y2={LY + 5} stroke={C.ink} />
                        <text x={gx(v)} y={LY + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {es(v)}
                        </text>
                        {on && <circle cx={gx(v)} cy={LY} r={9} fill={`${ink}55`} stroke={ink} strokeWidth={2.4} />}
                        {on && (
                          <text x={gx(v)} y={LY - 46} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink}>
                            {`t = ${es(v * v)}`}
                          </text>
                        )}
                      </Tap>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
