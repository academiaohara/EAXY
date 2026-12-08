"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, Mark, scale, type Scale } from "./estadistica-dibujo";
import { checkDesviacion, es, mean } from "./estadistica";

export { checkDesviacion };

type State = { xs: number[]; checked: boolean };
const INITIAL: State = { xs: [4, 5, 6, 5], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const xs = Array.isArray(s.xs) && s.xs.length === 4 ? s.xs.map((v) => Math.round(num(v, 5, 0, 10))) : INITIAL.xs;
  return { xs, checked: s.checked === true };
};

const DATA = [2, 4, 4, 6, 9];

/**
 * Cada dato en su fila, con la desviación a la media como segmento y, si
 * `squares`, el cuadrado de lado la desviación (su área es la desviación al cuadrado).
 */
function Deviations({ s, xs, m, y0, gap, squares, color = C.curve }: { s: Scale; xs: number[]; m: number; y0: number; gap: number; squares: boolean; color?: string }) {
  const u = s.sx(1) - s.sx(0);
  return (
    <g pointerEvents="none">
      {xs.map((x, i) => {
        const y = y0 + i * gap;
        const d = x - m;
        const side = Math.abs(d) * u * 0.25;
        return (
          <g key={i}>
            <line x1={s.sx(m)} x2={s.sx(x)} y1={y} y2={y} stroke={d >= 0 ? C.secant : C.derivative} strokeWidth={3} />
            {squares && d !== 0 && (
              <rect
                x={d > 0 ? s.sx(x) + 6 : s.sx(x) - 6 - side}
                y={y - side / 2}
                width={side}
                height={side}
                fill={`${C.tangent}33`}
                stroke={C.tangent}
              />
            )}
            <circle cx={s.sx(x)} cy={y} r={6} fill={color} />
          </g>
        );
      })}
    </g>
  );
}

export default function A100EstadisticaDispersion() {
  const [state, setState] = useNotebookState("n4a-100", INITIAL, validate);
  const result = state.checked ? checkDesviacion(state.xs) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Lo que se alejan de la media",
      beats: 3,
      tutor: {
        say: ["La desviación de un dato es lo que se aleja de la media: xᵢ − x̄. Unas son positivas y otras negativas."],
        doubts: [{ id: "media", label: "¿Por qué no promediar las desviaciones?", message: "Porque siempre suman 0: las positivas y las negativas se anulan." }],
      },
    },
    {
      title: "Varianza y desviación típica",
      beats: 3,
      tutor: {
        say: ["La varianza es la media de los cuadrados de las desviaciones; la desviación típica, su raíz."],
        doubts: [{ id: "raiz", label: "¿Por qué la raíz?", message: "Para volver a las unidades de los datos: si son cm, la varianza está en cm² y σ en cm." }],
      },
    },
    {
      title: "La fórmula cómoda",
      beats: 3,
      tutor: {
        say: ["Con una tabla es más rápido usar Var = Σfᵢxᵢ²/N − x̄²."],
        doubts: [{ id: "columna", label: "¿Qué columna añado?", message: "La de fᵢ · xᵢ², además de la de fᵢ · xᵢ." }],
      },
    },
    {
      title: "Reto: media 5 y σ = 2",
      done: solved,
      tutor: {
        say: ["Mueve los cuatro datos para que su media sea 5 y su desviación típica 2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "σ = 2 ⇒ varianza 4 ⇒ los cuatro cuadrados de las desviaciones suman 16. Prueba con desviaciones iguales." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-100" title="Varianza y desviación típica" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1) {
          const s = scale(0, 10, 60, 420);
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · desviaciones" : "Explicar · varianza"}>
                {page === 0 ? "Lo que se alejan de la media" : "Varianza y desviación típica"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 ? (
                    <>
                      <p className="nb-lead">Datos 2, 4, 4, 6 y 9, de media 5.</p>
                      <Reveal at={0} beat={beat}>
                        <p>Desviaciones: −3, −1, −1, 1 y 4.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="-3 - 1 - 1 + 1 + 4 = 0" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="red">Siempre suman 0. Para medir la dispersión hay que quitar los signos: se elevan al cuadrado.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <p className="nb-lead">Cada desviación al cuadrado es el área de un cuadrado.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\text{Var} = \dfrac{\sum (x_i - \bar{x})^2}{N} = \dfrac{9 + 1 + 1 + 1 + 16}{5} = 5{,}6" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\sigma = \sqrt{5{,}6} \approx 2{,}37" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">σ está en las mismas unidades que los datos: los datos se alejan unas 2,37 unidades de la media.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desviaciones de 2, 4, 4, 6 y 9 respecto de la media 5">
                    <Deviations s={s} xs={DATA} m={5} y0={50} gap={42} squares={page === 1} />
                    <Mark s={s} y={290} value={5} text="" height={260} />
                    <Axis s={s} y={290} />
                    {page === 0 &&
                      beat >= 0 &&
                      DATA.map((x, i) => (
                        <text key={i} x={s.sx(x) + (x >= 5 ? 12 : -12)} y={54 + i * 42} textAnchor={x >= 5 ? "start" : "end"} fontSize={13} fontWeight={700} fill={x >= 5 ? C.secant : C.derivative}>
                          {es(x - 5)}
                        </text>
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
              <PageHeading eyebrow="Explicar · otra fórmula">La fórmula cómoda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con los mismos datos 2, 4, 4, 6 y 9:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\sum x_i^2 = 4 + 16 + 16 + 36 + 81 = 153" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Var} = \dfrac{\sum x_i^2}{N} - \bar{x}^2 = \dfrac{153}{5} - 25 = 5{,}6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con tabla de frecuencias: Var = Σfᵢxᵢ²/N − x̄². Sale lo mismo y se calcula con menos restas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrados de los datos">
                    {DATA.map((x, i) => {
                      const side = x * 9;
                      const X = 30 + DATA.slice(0, i).reduce((acc, v) => acc + v * 9 + 10, 0);
                      return (
                        <g key={i}>
                          <rect x={X} y={260 - side} width={side} height={side} fill={`${C.curve}26`} stroke={C.curve} />
                          <text x={X + side / 2} y={280} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {x}² = {x * x}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={240} y={40} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                        153 : 5 − 5² = 5,6
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const s = scale(0, 10, 60, 420);
        const m = mean(state.xs);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Media 5 y σ = 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mueve los cuatro datos para que su <strong>media sea 5</strong> y su <strong>desviación típica sea 2</strong>. Los cuadrados verdes son las desviaciones al cuadrado.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cuatro datos con media 5 y desviación típica 2" data-notebook-interactive="true">
                  <Deviations s={s} xs={state.xs} m={m} y0={60} gap={50} squares color={ink} />
                  <Mark s={s} y={290} value={m} text={`x̄ ${Number.isInteger(m * 100) ? "=" : "≈"} ${es(m)}`} height={250} color={C.muted} />
                  <Axis s={s} y={290} />
                  {state.xs.map((x, i) => (
                    <AxisHandle
                      key={i}
                      s={s}
                      y={60 + i * 50}
                      value={x}
                      label={`Dato ${i + 1}`}
                      color={ink}
                      onChange={(v) => setState((st) => ({ xs: st.xs.map((w, k) => (k === i ? v : w)), checked: false }))}
                    />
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
