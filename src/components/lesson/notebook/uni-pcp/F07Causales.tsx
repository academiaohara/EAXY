"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { SvgButton } from "./agrchart";
import { LEVEL1 } from "./prevchart";
import { C_ADS, C_FIT, C_SALES, DW_D, DW_D_OK, DW_OK, DW_RES, HYPOTHESES, checkPlots } from "./tema1-datos";
import { F07_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 6. Modelos causales y comprobación de la regresión. */

const r = String.raw;

/** Nube de puntos ventas–publicidad con la recta de regresión. */
function AdsScatter({ beat }: { beat: number }) {
  const x0 = 70;
  const y0 = 260;
  const W = 370;
  const H = 220;
  const X = (v: number) => q(x0 + ((v - 80) / 220) * W);
  const Y = (v: number) => q(y0 - ((v - 45) / 45) * H);
  const line = (v: number) => C_FIT[0] + C_FIT[1] * v;
  return (
    <g>
      {[50, 60, 70, 80, 90].map((v) => (
        <g key={v}>
          <line x1={x0} y1={Y(v)} x2={x0 + W} y2={Y(v)} stroke={P.grid} />
          <text x={x0 - 6} y={Y(v) + 4} fontSize={11} textAnchor="end" fill={P.muted}>
            {v}
          </text>
        </g>
      ))}
      {[100, 150, 200, 250, 300].map((v) => (
        <text key={v} x={X(v)} y={y0 + 16} fontSize={11} textAnchor="middle" fill={P.muted}>
          {v}
        </text>
      ))}
      <line x1={x0} y1={y0} x2={x0 + W} y2={y0} stroke={P.ink} strokeWidth={1.4} />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - H - 4} stroke={P.ink} strokeWidth={1.4} />
      <text x={x0 + W} y={y0 + 32} fontSize={11.5} textAnchor="end" fill={P.muted}>
        publicidad (miles de euros)
      </text>
      <text x={x0 - 6} y={y0 - H - 12} fontSize={11.5} textAnchor="end" fill={P.muted}>
        ventas
      </text>
      <line x1={X(90)} y1={Y(line(90))} x2={X(290)} y2={Y(line(290))} stroke={P.orange} strokeWidth={2.2} />
      {C_ADS.map((a, k) => (
        <circle key={a} cx={X(a)} cy={Y(C_SALES[k]!)} r={4} fill={P.ink} />
      ))}
      {beat >= 1 && (
        <g>
          <line x1={X(300)} y1={y0} x2={X(300)} y2={Y(line(300))} stroke={P.blue} strokeDasharray="5 4" />
          <circle cx={X(300)} cy={Y(line(300))} r={5.5} fill="#ffffff" stroke={P.blue} strokeWidth={2.2} />
          <text x={X(300) - 8} y={Y(line(300)) - 10} fontSize={12.5} textAnchor="end" fill={P.blue} fontWeight={600}>
            {`300 → ${fmt(line(300), 1)}`}
          </text>
        </g>
      )}
    </g>
  );
}

type Shape = "nube" | "curva" | "abanico" | "rachas" | "cierra" | "loma";
/** Residuos de ejemplo de cada forma, 16 puntos entre −1 y 1. */
const NOISE = [0.6, -0.8, 0.3, -0.4, 0.9, -0.2, -0.7, 0.5, -0.9, 0.2, 0.7, -0.5, 0.4, -0.3, 0.8, -0.6];
function residuals(shape: Shape): number[] {
  return NOISE.map((n, k) => {
    const u = k / 15;
    if (shape === "nube") return n * 0.8;
    if (shape === "curva") return 3.2 * (u - 0.5) ** 2 * 3 - 0.8 + n * 0.15;
    if (shape === "loma") return -(3.2 * (u - 0.5) ** 2 * 3 - 0.8) + n * 0.15;
    if (shape === "abanico") return n * (0.12 + 0.95 * u);
    if (shape === "cierra") return n * (1.05 - 0.95 * u);
    return 0.8 * Math.sin(u * Math.PI * 2.2) + n * 0.12;
  });
}

/** Un gráfico pequeño de residuos frente a lo previsto (o al tiempo, para las rachas). */
function ResidualPlot({ x, y, shape, title, color = P.blue }: { x: number; y: number; shape: Shape; title?: string; color?: string }) {
  const w = 190;
  const h = 100;
  const pts = residuals(shape);
  const xLabel = shape === "rachas" ? "tiempo" : "previsto";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#ffffff" stroke={P.grid} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={P.muted} strokeDasharray="4 3" />
      {shape === "rachas" && <polyline points={pts.map((v, k) => `${q(x + 10 + (k / 15) * (w - 20))},${q(y + h / 2 - v * (h / 2 - 8))}`).join(" ")} fill="none" stroke={color} strokeWidth={1} opacity={0.5} />}
      {pts.map((v, k) => (
        <circle key={k} cx={q(x + 10 + (k / 15) * (w - 20))} cy={q(y + h / 2 - v * (h / 2 - 8))} r={3} fill={color} />
      ))}
      <text x={x + w - 4} y={y + h + 13} fontSize={10.5} textAnchor="end" fill={P.muted}>
        {xLabel}
      </text>
      {title && (
        <text x={x} y={y - 6} fontSize={12} fontWeight={700} fill={P.ink}>
          {title}
        </text>
      )}
    </g>
  );
}

/** Residuos en el tiempo, como barras, para Durbin-Watson. */
function ResidualBars({ x, y, values, color, label }: { x: number; y: number; values: readonly number[]; color: string; label: string }) {
  const w = 380;
  const h = 100;
  const n = values.length;
  const bw = (w / n) * 0.55;
  return (
    <g>
      <text x={x} y={y - 8} fontSize={12.5} fontWeight={700} fill={color}>
        {label}
      </text>
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={P.ink} strokeWidth={1.2} />
      {values.map((v, k) => {
        const cx = x + ((k + 0.5) / n) * w;
        const bh = (Math.abs(v) / 4) * (h / 2 - 4);
        return <rect key={k} x={q(cx - bw / 2)} y={q(v >= 0 ? y + h / 2 - bh : y + h / 2)} width={q(bw)} height={q(bh)} fill={color} opacity={0.75} />;
      })}
    </g>
  );
}

/** Formas del reto: abanico que se cierra, nube, rachas en el tiempo y loma. */
const CH_SHAPES: Shape[] = ["cierra", "nube", "rachas", "loma"];

type State = { choice: number[]; checked: boolean };
const INITIAL: State = { choice: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.choice) && s.choice.length === 4 && s.choice.every((c) => Number.isInteger(c) && c >= 0 && c < HYPOTHESES.length);
  return ok ? { choice: s.choice!, checked: s.checked === true } : INITIAL;
};

export default function F07Causales() {
  const [state, setState] = useNotebookState("pcp1-07", INITIAL, validate);
  const result = state.checked ? checkPlots(state.choice) : null;
  const solved = result?.ok === true;
  const cycle = (k: number) => setState((s) => ({ choice: s.choice.map((c, j) => (j === k ? (c + 1) % HYPOTHESES.length : c)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "Prever con otras variables", beats: 2, tutor: { doubts: F07_DOUBTS[0] } },
    { title: "Cuatro hipótesis sobre los residuos", beats: 2, tutor: { doubts: F07_DOUBTS[1] } },
    { title: "Residuos encadenados: Durbin-Watson", beats: 2, tutor: { doubts: F07_DOUBTS[2] } },
    { title: "Regresores que se repiten", beats: 2, tutor: { doubts: F07_DOUBTS[3] } },
    { title: "Cómo se calcula: un modelo causal", tutor: { doubts: F07_DOUBTS[4] } },
    { title: "Reto: qué falla en cada gráfico", done: solved, tutor: { doubts: F07_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp1-07" title="Modelos causales y validación" level={LEVEL1} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la causa en lugar del tiempo">Prever con otras variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>modelo causal</strong> explica la demanda con variables que la mueven: publicidad, precio, renta, tipos de interés… Se
                      ajusta con regresión múltiple:
                    </p>
                    <Formula tex={r`\hat{Y} = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_k x_k`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para prever hace falta conocer las x del periodo: un presupuesto ya decidido o un <strong>indicador adelantado</strong>, que se mueve
                      antes que la demanda (las obras iniciadas, para el cemento).
                    </p>
                    <Note tone="blue">Fuera del rango de x de los datos, la recta ya no está comprobada: no conviene extrapolar mucho.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas frente a publicidad con su recta de regresión">
                  <AdsScatter beat={beat} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; antes de fiarse del modelo">Cuatro hipótesis sobre los residuos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La regresión solo es fiable si los residuos se portan así:</p>
                    <ul>
                      <li>
                        <strong>Linealidad</strong>: no dibujan ninguna curva.
                      </li>
                      <li>
                        <strong>Varianza constante</strong> (homocedasticidad): no se abren en abanico.
                      </li>
                      <li>
                        <strong>Normalidad</strong>: siguen una campana alrededor del 0.
                      </li>
                      <li>
                        <strong>Independencia</strong>: uno no arrastra al siguiente.
                      </li>
                    </ul>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si fallan, las previsiones o sus intervalos no valen. Se arregla transformando una variable (Box-Cox), añadiendo un regresor o usando
                      otro modelo.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro gráficos de residuos: bien, curva, abanico y rachas">
                  <ResidualPlot x={30} y={30} shape="nube" title="Bien: nube sin forma" color={P.green} />
                  <ResidualPlot x={260} y={30} shape="curva" title={beat >= 1 ? "Curva: no es lineal" : "¿?"} />
                  <ResidualPlot x={30} y={190} shape="abanico" title={beat >= 1 ? "Abanico: varianza que crece" : "¿?"} />
                  <ResidualPlot x={260} y={190} shape="rachas" title={beat >= 1 ? "Rachas: no independientes" : "¿?"} />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; autocorrelación en series temporales">Residuos encadenados: Durbin-Watson</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En series temporales es frecuente que un residuo positivo vaya seguido de otro positivo. Se mide con el estadístico de{" "}
                      <strong>Durbin-Watson</strong>, que va de 0 a 4:
                    </p>
                    <Formula tex={r`d = \tfrac{\sum_{t=2}^{n} (e_t - e_{t-1})^2}{\sum_{t=1}^{n} e_t^2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cerca de 2, no hay autocorrelación. Muy por debajo, la hay positiva: aquí d = {fmt(DW_D, 2)} frente a {fmt(DW_D_OK, 2)}. Las tablas dan
                      dos límites, <M tex={r`d_L`} /> y <M tex={r`d_U`} />, según n y el número de regresores.
                    </p>
                    <Note tone="purple">Por debajo de d_L hay autocorrelación; por encima de d_U, no; entre los dos, el test no decide.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Residuos con rachas y residuos que cambian de signo, con su Durbin-Watson">
                  <ResidualBars x={50} y={40} values={DW_RES} color={P.orange} label={beat >= 1 ? `Con rachas; d = ${fmt(DW_D, 2)}` : "Con rachas"} />
                  <ResidualBars x={50} y={190} values={DW_OK} color={P.blue} label={beat >= 1 ? `Sin rachas; d = ${fmt(DW_D_OK, 2)}` : "Sin rachas"} />
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; multicolinealidad">Regresores que se repiten</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si dos regresores van casi juntos, el modelo no sabe a cuál atribuir el efecto: los coeficientes cambian mucho con pocos datos y sus
                      intervalos se hacen enormes.
                    </p>
                    <Note tone="blue">Señal típica: el modelo en conjunto es significativo (p de la F baja) pero ningún regresor lo es (p de las t altas).</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se detecta con el <strong>factor de inflación de la varianza</strong>: se hace la regresión de cada regresor con los demás y se
                      calcula
                    </p>
                    <Formula tex={r`\text{VIF}_j = \tfrac{1}{1 - R_j^2}`} />
                    <p>Si pasa de 10 hay problema, y se quita uno de los regresores afectados.</p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos regresores casi alineados">
                  <line x1={80} y1={270} x2={440} y2={270} stroke={P.ink} strokeWidth={1.4} />
                  <line x1={80} y1={270} x2={80} y2={40} stroke={P.ink} strokeWidth={1.4} />
                  <text x={440} y={290} fontSize={12} textAnchor="end" fill={P.muted}>
                    x₁: publicidad en televisión
                  </text>
                  <text x={86} y={36} fontSize={12} fill={P.muted}>
                    x₂: publicidad en radio
                  </text>
                  {NOISE.map((n, k) => (
                    <circle key={k} cx={q(100 + k * 21)} cy={q(250 - k * 12.5 + n * 9)} r={4} fill={P.purple} />
                  ))}
                  {beat >= 1 && (
                    // Arriba a la izquierda, el hueco que deja la nube al subir hacia la derecha; en dos renglones para que
                    // la flecha no se pegue a «VIF».
                    <text x={104} y={78} fontSize={15} fill={P.red} fontWeight={700}>
                      <tspan x={104}>R² ≈ 0,97</tspan>
                      <tspan x={104} dy={22}>
                        → VIF ≈ 33
                      </tspan>
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un modelo causal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la demanda y los regresores de varios periodos, y los valores de los regresores del periodo que se prevé.</p>
                  <p className="nb-caption">La regresión la hace la hoja de cálculo; lo que se pide es comprobarla y usarla.</p>
                </div>
                <WorkedSteps
                  id="pcp1-07-calculo"
                  steps={[
                    { tex: r`Y = b_0 + b_1 x_1 + \dots + b_k x_k`, reason: "Regresión por mínimos cuadrados." },
                    { tex: r`p < 0{,}05;\ R^2_{\text{aj}}\ \text{alto};\ \text{VIF} < 10`, reason: "Regresores que aportan y no se repiten." },
                    { tex: r`e_t \text{ sin forma};\ d \approx 2`, reason: "Gráficos de residuos y Durbin-Watson." },
                    { tex: r`\hat{Y}_0 = b_0 + b_1 x_{1,0} + \dots + b_k x_{k,0}`, reason: "Se sustituyen los regresores del periodo." },
                    { tex: r`\hat{Y}_0 \pm t_{n-k-1;\,\alpha/2}\; s_R \sqrt{1 + d_0}`, reason: "Intervalo de previsión; d₀ crece al alejarse de los datos." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: qué falla en cada gráfico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estos son los residuos de cuatro modelos. Pon a cada uno la hipótesis que incumple, o «ninguna».</p>
                <p className="nb-caption">Pulsa un gráfico para cambiar su rótulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro gráficos de residuos para clasificar">
                {CH_SHAPES.map((shape, k) => {
                  const x = k % 2 === 0 ? 30 : 260;
                  const y = k < 2 ? 22 : 178;
                  const c = state.choice[k]!;
                  return (
                    <SvgButton key={shape} label={`Gráfico ${k + 1}: ${HYPOTHESES[c]}`} onPress={() => cycle(k)}>
                      <ResidualPlot x={x} y={y} shape={shape} color={P.blue} />
                      <rect x={x} y={y + 117} width={190} height={22} rx={6} fill={c === 0 ? "#eef2f8" : "#fde7c7"} stroke={c === 0 ? P.muted : P.orange} />
                      <text x={x + 95} y={y + 132} fontSize={12.5} textAnchor="middle" fill={P.ink} fontWeight={600}>
                        {`${k + 1}. ${c === 0 ? "ninguna" : `falla: ${HYPOTHESES[c]}`}`}
                      </text>
                    </SvgButton>
                  );
                })}
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

