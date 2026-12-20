"use client";

import { hsub } from "../svg-sub";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { StepButton } from "./agrchart";
import { LEVEL1, QUARTER, SeriesChart } from "./prevchart";
import { CH_LINE, LINE_DATA, LINE_FIT, Q_FIT, Q_MODEL, Q_NEXT, Q_R2, Q_SALES, checkLine, lineSse } from "./tema1-datos";
import { F04_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 5. Regresión con tendencia y variables de temporada. */

const r = String.raw;
const c = (k: number, d = 1) => fmt(Q_MODEL[k]!, d);
const sgn = (k: number) => (Q_MODEL[k]! < 0 ? `- ${fmt(-Q_MODEL[k]!, 1)}` : `+ ${c(k)}`);
const LINE_AX = { x: 60, y: 30, data: LINE_DATA, lo: 30, hi: 90, ticks: [30, 45, 60, 75, 90] } as const;
const lineValues = (b0: number, b1: number) => LINE_DATA.map((_, t) => b0 + b1 * (t + 1));

type State = { b0: number; b1: number; checked: boolean };
const INITIAL: State = { ...CH_LINE.start, checked: false };
const onGrid = (v: unknown, g: { min: number; max: number; step: number }) =>
  typeof v === "number" && v >= g.min && v <= g.max && Math.abs((v - g.min) / g.step - Math.round((v - g.min) / g.step)) < 1e-9;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return onGrid(s.b0, CH_LINE.b0) && onGrid(s.b1, CH_LINE.b1) ? { b0: s.b0!, b1: s.b1!, checked: s.checked === true } : INITIAL;
};

/** Salida de la regresión, como la da una hoja de cálculo: solo coeficientes y R². */
function OutputTable({ beat }: { beat: number }) {
  const rows = [
    ["Intercepción", c(0, 2)],
    ["T1", c(1, 2)],
    ["T2", c(2, 2)],
    ["T3", c(3, 2)],
    ["t", c(4, 2)],
  ];
  return (
    <g>
      <text x={60} y={36} fontSize={13} fontWeight={700} fill={P.ink}>
        Salida de la regresión
      </text>
      <rect x={60} y={48} width={360} height={28} fill="#eef2f8" stroke={P.grid} />
      <text x={76} y={67} fontSize={12.5} fontWeight={700} fill={P.ink}>
        Variable
      </text>
      <text x={400} y={67} fontSize={12.5} fontWeight={700} textAnchor="end" fill={P.ink}>
        Coeficiente
      </text>
      {rows.map(([name, v], k) => {
        const y = 76 + k * 28;
        const hi = beat >= 1 && (k === 0 || k === 3 || k === 4);
        return (
          <g key={name}>
            <rect x={60} y={y} width={360} height={28} fill={hi ? "#fde7c7" : "#ffffff"} stroke={P.grid} />
            <text x={76} y={y + 19} fontSize={13} fill={P.ink}>
              {name}
            </text>
            <text x={400} y={y + 19} fontSize={13} textAnchor="end" fill={P.blue} fontWeight={600}>
              {v}
            </text>
          </g>
        );
      })}
      <text x={60} y={244} fontSize={13} fill={P.ink}>
        {`R² = ${fmt(Q_R2, 3)}`}
      </text>
      {beat >= 1 && (
        <text x={60} y={276} fontSize={13} fill={P.orange} fontWeight={600}>
          {hsub(`Ŷ(15) = ${c(0, 2)} ${sgn(3)} + ${c(4, 2)} · 15 ≈ ${fmt(Q_NEXT[2]!, 2)}`)}
        </text>
      )}
    </g>
  );
}

export default function F04Regresion() {
  const [state, setState] = useNotebookState("pcp1-04", INITIAL, validate);
  const result = state.checked ? checkLine(state.b0, state.b1) : null;
  const solved = result?.ok === true;
  const move = (key: "b0" | "b1", d: 1 | -1) =>
    setState((s) => {
      const g = CH_LINE[key];
      return { ...s, [key]: Math.min(g.max, Math.max(g.min, Math.round((s[key] + d * g.step) * 100) / 100)), checked: false };
    });

  const pages: NotebookPage[] = [
    { title: "Una recta de tendencia", beats: 2, tutor: { doubts: F04_DOUBTS[0] } },
    { title: "Variables de temporada", beats: 3, tutor: { doubts: F04_DOUBTS[1] } },
    { title: "Leer la salida y prever", beats: 2, tutor: { doubts: F04_DOUBTS[2] } },
    { title: "Cómo se calcula: regresión trimestral", tutor: { doubts: F04_DOUBTS[3] } },
    { title: "Reto: la recta de mínimos cuadrados", done: solved, tutor: { doubts: F04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp1-04" title="Regresión con tendencia y estacionalidad" level={LEVEL1} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la tendencia como una recta">Una recta de tendencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si las ventas crecen de forma regular, se ajusta una recta en función del periodo t:</p>
                    <Formula tex={r`\hat{Y}_t = b_0 + b_1\,t`} />
                    <p>
                      Cada distancia vertical entre un dato y la recta es un <strong>residuo</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los <strong>mínimos cuadrados</strong> eligen la recta con la menor suma de residuos al cuadrado. Aquí sale b₀ ={" "}
                      {fmt(LINE_FIT[0], 2)} y b₁ = {fmt(LINE_FIT[1], 2)}.
                    </p>
                    <Note tone="blue">Para prever, se sustituye el periodo que viene: Ŷ(9) = 40 + 5 · 9 = 85.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas con su recta de tendencia y sus residuos">
                  <SeriesChart {...LINE_AX} w={390} h={230} lines={[{ values: lineValues(LINE_FIT[0], LINE_FIT[1]), color: P.orange, label: "recta" }]} errorsOf={beat >= 1 ? 0 : undefined} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un escalón para cada trimestre">Variables de temporada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para la estacionalidad se añaden <strong>variables ficticias</strong>: T1 vale 1 en los primeros trimestres y 0 en el resto; lo mismo
                      T2 y T3. El cuarto trimestre es la referencia.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={r`\hat{Y} = b_0 + b_1 T_1 + b_2 T_2 + b_3 T_3 + b_4\,t`} />
                    <p>Cada coeficiente de temporada es lo que ese trimestre vende de más o de menos que el cuarto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={r`\hat{Y} = ${c(0)} ${sgn(1)} T_1 ${sgn(2)} T_2`} />
                    <Formula tex={r`${sgn(3)} T_3 + ${c(4)}\,t`} />
                    <Note tone="purple">El modelo sigue la forma de cada año y la prolonga: la línea discontinua es la previsión del año 4.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas trimestrales, modelo con variables de temporada y previsión del año siguiente">
                  <SeriesChart
                    x={60}
                    y={30}
                    w={390}
                    h={230}
                    data={Q_SALES}
                    periods={16}
                    lo={80}
                    hi={140}
                    ticks={[80, 100, 120, 140]}
                    colors={Q_SALES.map((_, t) => QUARTER[t % 4]!)}
                    lines={
                      beat >= 2
                        ? [
                            { values: Q_FIT, color: P.orange, label: "modelo" },
                            { values: [Q_FIT.at(-1)!, ...Q_NEXT], from: 12, color: P.orange, dashed: true, dots: true },
                          ]
                        : []
                    }
                  />
                  {["T1", "T2", "T3", "T4"].map((t, k) => (
                    <g key={t}>
                      <circle cx={q(90 + k * 60)} cy={306} r={4} fill={QUARTER[k]} />
                      <text x={q(98 + k * 60)} y={310} fontSize={12} fill={P.ink}>
                        {k < 3 ? `${t} = 1` : "todas 0"}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué mirar antes de usar el modelo">Leer la salida y prever</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La hoja de cálculo da cada coeficiente con su <strong>probabilidad</strong> (p-valor). Si es menor que 0,05 el regresor es
                      significativo. El <strong>R²</strong> dice qué parte de la variación explica el modelo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para prever el trimestre 3 del año 4 se pone t = 15, T3 = 1 y T1 = T2 = 0. Solo cuentan la intercepción, T3 y t.
                    </p>
                    <Note tone="blue">El periodo t sigue contando: el primer trimestre del año 4 es t = 13.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coeficientes de la regresión y previsión del periodo 15">
                  <OutputTable beat={beat} />
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: regresión trimestral</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: ventas de cada trimestre de varios años.</p>
                  <p className="nb-caption">La regresión la hace la hoja de cálculo; lo que se pide es preparar las columnas y leer el resultado.</p>
                </div>
                <WorkedSteps
                  id="pcp1-04-calculo"
                  steps={[
                    { tex: r`t = 1;\ 2;\ 3;\ \text{hasta } n`, reason: "Columna del periodo, sin reiniciar cada año." },
                    { tex: r`T_1;\ T_2;\ T_3 \in \{0;\ 1\}`, reason: "Una columna por trimestre, salvo el de referencia." },
                    { tex: r`Y = b_0 + b_1 T_1 + b_2 T_2 + b_3 T_3 + b_4\,t`, reason: "Regresión por mínimos cuadrados." },
                    { tex: r`p < 0{,}05;\ R^2 \text{ alto}`, reason: "Se comprueba que los regresores son significativos." },
                    { tex: r`\hat{Y}_{n+k} = b_0 + b_j + b_4\,(n+k)`, reason: "Se sustituye el periodo y la temporada que se quiere prever." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la recta de mínimos cuadrados</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve la recta hasta que la suma de los residuos al cuadrado sea la menor posible.</p>
                <p className="nb-caption">La ordenada b₀ cambia de 2 en 2 y la pendiente b₁ de 0,5 en 0,5. Las líneas rojas son los residuos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Datos, recta elegida y sus residuos">
                <SeriesChart {...LINE_AX} w={390} h={190} lines={[{ values: lineValues(state.b0, state.b1), color: P.orange }]} errorsOf={0} />
                <text x={60} y={282} fontSize={13} fill={P.ink}>
                  b₀
                </text>
                <StepButton cx={92} cy={278} sign={-1} label="Ordenada menos" onPress={() => move("b0", -1)} />
                <text x={124} y={283} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.orange}>
                  {fmt(state.b0, 1)}
                </text>
                <StepButton cx={156} cy={278} sign={1} label="Ordenada más" onPress={() => move("b0", 1)} />
                <text x={60} y={310} fontSize={13} fill={P.ink}>
                  b₁
                </text>
                <StepButton cx={92} cy={306} sign={-1} label="Pendiente menos" onPress={() => move("b1", -1)} />
                <text x={124} y={311} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.orange}>
                  {fmt(state.b1, 1)}
                </text>
                <StepButton cx={156} cy={306} sign={1} label="Pendiente más" onPress={() => move("b1", 1)} />
                <text x={440} y={296} fontSize={14} textAnchor="end" fill={P.red} fontWeight={700}>
                  {`Σ residuos² = ${fmt(lineSse(state.b0, state.b1), 2)}`}
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
