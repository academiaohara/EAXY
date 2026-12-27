"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { StepButton } from "./agrchart";
import { ErrorBars } from "./prevchart";
import { meanSd, simPeriod } from "./hoja";
import { LEVEL8, Sheet } from "./hojachart";
import {
  DEMANDS,
  TRAMOS_START,
  TRAMOS_TARGET,
  checkTramos,
  demandFor,
  tramoWidths,
} from "./tema8-datos";
import { H03_DOUBTS } from "./tema8-dudas";

/** Número con coma decimal y espacio de miles. */
const sep = (v: number) => {
  const [i, d] = String(Math.abs(v)).split(".");
  return (
    (v < 0 ? "−" : "") +
    i!.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") +
    (d ? `,${d}` : "")
  );
};

/** Planificación de la Producción; Tema 8; 3. Simular con números aleatorios: tramos, BUSCARV y réplicas. */

const r = String.raw;
const COLORS = ["#cfe3f7", "#dcefe2", "#fde7c7", "#e3d3ef"];
const STROKES = [P.blue, P.green, P.orange, P.purple];
/** Aleatorios de ejemplo (fijos, para que el dibujo no cambie en cada visita). */
const RS = [0.6284, 0.6428, 0.0152, 0.6123, 0.2, 0.1627, 0.913] as const;
const COSTS = {
  price: 3,
  fixed: 45000,
  variable: 0.45,
  scrap: 0.5,
  production: 40000,
} as const;
const SIM = RS.map((v) => simPeriod(COSTS, demandFor(v, TRAMOS_TARGET)));
const PROFITS = SIM.map((s) => s.profit);
const STATS = meanSd(PROFITS);
const HALF = (1.96 * STATS.sd) / Math.sqrt(PROFITS.length);
const miles = (v: number) => fmt(v / 1000, 1);

/** Barra de 0 a 1 partida en los tramos de demanda; con `onMove`, botones para mover cada límite. */
function TramoBar({
  x,
  y,
  w,
  lim,
  marks = [],
  onMove,
}: {
  x: number;
  y: number;
  w: number;
  lim: readonly number[];
  marks?: readonly number[];
  onMove?: (k: number, d: 1 | -1) => void;
}) {
  const widths = tramoWidths(lim);
  const X = (v: number) => q(x + v * w);
  return (
    <g>
      {lim.map((l, k) => (
        <g key={k}>
          <rect
            x={X(l / 20)}
            y={y}
            width={q(widths[k]! * w)}
            height={44}
            fill={COLORS[k]}
            stroke={STROKES[k]}
            strokeWidth={1.4}
          />
          {widths[k]! >= 0.1 && (
            <text
              x={X(l / 20 + widths[k]! / 2)}
              y={y + 19}
              fontSize={12}
              textAnchor="middle"
              fontWeight={700}
              fill={STROKES[k]}
            >
              {`${DEMANDS[k]! / 1000} mil`}
            </text>
          )}
          {widths[k]! >= 0.1 && (
            <text
              x={X(l / 20 + widths[k]! / 2)}
              y={y + 36}
              fontSize={11.5}
              textAnchor="middle"
              fill={P.ink}
            >
              {`${Math.round(widths[k]! * 100)} %`}
            </text>
          )}
          <text
            x={X(l / 20)}
            y={y + 62}
            fontSize={11.5}
            textAnchor="middle"
            fill={P.muted}
          >
            {fmt(l / 20, 2)}
          </text>
          {onMove && k > 0 && (
            <g>
              <text
                x={x + (k - 1) * 140 + 50}
                y={y + 92}
                fontSize={11.5}
                textAnchor="middle"
                fill={STROKES[k]}
                fontWeight={600}
              >
                {`desde ${DEMANDS[k]! / 1000} mil`}
              </text>
              <StepButton
                cx={x + (k - 1) * 140 + 20}
                cy={y + 114}
                r={9}
                sign={-1}
                label={`Bajar el límite del tramo ${k + 1}`}
                onPress={() => onMove(k, -1)}
              />
              <text
                x={x + (k - 1) * 140 + 50}
                y={y + 119}
                fontSize={13}
                textAnchor="middle"
                fontWeight={700}
                fill={P.ink}
              >
                {fmt(l / 20, 2)}
              </text>
              <StepButton
                cx={x + (k - 1) * 140 + 80}
                cy={y + 114}
                r={9}
                sign={1}
                label={`Subir el límite del tramo ${k + 1}`}
                onPress={() => onMove(k, 1)}
              />
            </g>
          )}
        </g>
      ))}
      <text
        x={X(1)}
        y={y + 62}
        fontSize={11.5}
        textAnchor="middle"
        fill={P.muted}
      >
        1
      </text>
      {marks.map((m, k) => (
        <g key={k}>
          <line
            x1={X(m)}
            y1={y - 16}
            x2={X(m)}
            y2={y + 46}
            stroke={P.red}
            strokeWidth={1.8}
          />
          <circle cx={X(m)} cy={y - 18} r={3.5} fill={P.red} />
        </g>
      ))}
    </g>
  );
}

type State = { lim: number[]; checked: boolean };
const INITIAL: State = { lim: [...TRAMOS_START], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const l = s.lim;
  const ok =
    Array.isArray(l) &&
    l.length === 4 &&
    l[0] === 0 &&
    l.every(
      (v, k) => Number.isInteger(v) && (k === 0 || v > l[k - 1]!) && v < 20,
    );
  return ok ? { lim: [...l], checked: s.checked === true } : INITIAL;
};

export default function H03Simulacion() {
  const [state, setState] = useNotebookState("pcp8-03", INITIAL, validate);
  const result = state.checked ? checkTramos(state.lim) : null;
  const solved = result?.ok === true;
  const move = (k: number, d: 1 | -1) =>
    setState((s) => {
      const lim = [...s.lim];
      const v = lim[k]! + d;
      if (v <= lim[k - 1]! || v >= (lim[k + 1] ?? 20)) return s;
      lim[k] = v;
      return { lim, checked: false };
    });

  const pages: NotebookPage[] = [
    {
      title: "Un aleatorio para cada periodo",
      beats: 2,
      tutor: { doubts: H03_DOUBTS[0] },
    },
    {
      title: "Del aleatorio a la demanda",
      beats: 2,
      tutor: { doubts: H03_DOUBTS[1] },
    },
    {
      title: "Réplicas, media e intervalo",
      beats: 2,
      tutor: { doubts: H03_DOUBTS[2] },
    },
    { title: "Cómo se calcula: simulación", tutor: { doubts: H03_DOUBTS[3] } },
    {
      title: "Reto: la tabla de tramos",
      done: solved,
      tutor: { doubts: H03_DOUBTS[4] },
    },
  ];

  return (
    <Notebook
      lessonId="pcp8-03"
      title="Simular con números aleatorios"
      level={LEVEL8}
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que no se sabe, se sortea">
                Un aleatorio para cada periodo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cuando la demanda es incierta, se <strong>simula</strong>:
                      se sortea la demanda de cada periodo según su distribución
                      y se calcula lo que pasaría.
                    </p>
                    <p>
                      ALEATORIO() da un número entre 0 y 1, todos igual de
                      probables. ALEATORIO.ENTRE(a; b) da un entero entre a y b.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una fábrica produce {sep(COSTS.production)} zumos por
                      periodo y no sabe cuántos venderá. Pone un aleatorio r en
                      cada fila, uno por periodo.
                    </p>
                    <Note tone="blue">
                      Con F9 se recalcula todo: otra simulación con otros
                      números.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Un número aleatorio por periodo"
                >
                  <Sheet
                    x={110}
                    y={40}
                    cols={2}
                    rows={8}
                    cw={110}
                    cell={(c, rr) => {
                      if (rr === 1)
                        return { text: c === 1 ? "Periodo" : "r", bold: true };
                      if (c === 1) return { text: String(rr - 1) };
                      return beat >= 1
                        ? { text: fmt(RS[rr - 2]!, 4), fill: "#fdf1c7" }
                        : { text: "=ALEATORIO()", mono: true, color: P.blue };
                    }}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada demanda, un trozo de 0 a 1">
                Del aleatorio a la demanda
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Se parte el intervalo de 0 a 1 en tramos tan anchos como
                      la probabilidad de cada demanda: 10 %; 45 %; 30 %; 15 %.
                      Cada tramo empieza donde acaba el anterior: es la
                      probabilidad <strong>acumulada</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La demanda es la del tramo donde cae r. Con los límites
                      inferiores en una tabla, lo hace la búsqueda aproximada:
                    </p>
                    <Formula tex={r`\text{BUSCARV(r; \$A\$8:\$B\$11; 2; 1)}`} />
                    <Note tone="red">
                      Las marcas rojas son los siete aleatorios de la hoja
                      anterior.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Intervalo de 0 a 1 partido en los tramos de demanda"
                >
                  <TramoBar
                    x={40}
                    y={90}
                    w={400}
                    lim={TRAMOS_TARGET}
                    marks={beat >= 1 ? RS : []}
                  />
                  {beat >= 1 && (
                    <text
                      x={240}
                      y={220}
                      fontSize={13}
                      textAnchor="middle"
                      fill={P.ink}
                    >
                      {`r = ${fmt(RS[2]!, 4)} → ${sep(DEMANDS[0]!)};  r = ${fmt(RS[6]!, 4)} → ${sep(DEMANDS[3]!)}`}
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; muchas repeticiones y su media">
                Réplicas, media e intervalo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con la demanda de cada periodo se calcula lo vendido, lo
                      desechado y el beneficio: 3 € por zumo vendido, menos 45
                      000 € fijos, 0,45 € por zumo fabricado y 0,50 € por zumo
                      desechado.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada periodo es una <strong>réplica</strong>. Su media
                      estima el beneficio esperado: aquí, {miles(STATS.mean)}{" "}
                      mil €. Con pocas réplicas la estimación es poco fiable; el
                      intervalo al 95 % lo dice:
                    </p>
                    <Formula tex={r`\bar{x} \pm 1{,}96\,\tfrac{s}{\sqrt{n}}`} />
                    <Note tone="purple">{`Con 7 réplicas: de ${miles(STATS.mean - HALF)} a ${miles(STATS.mean + HALF)} mil €. Hacen falta muchas más.`}</Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Beneficio de cada periodo simulado"
                >
                  <ErrorBars
                    x={50}
                    y={50}
                    w={400}
                    h={220}
                    values={PROFITS.map((v) => v / 1000)}
                    lim={70}
                    title="Beneficio de cada periodo (miles de €)"
                  />
                  {beat >= 1 && (
                    <line
                      x1={50}
                      y1={q(160 - (STATS.mean / 1000 / 70) * 110)}
                      x2={450}
                      y2={q(160 - (STATS.mean / 1000 / 70) * 110)}
                      stroke={P.red}
                      strokeWidth={1.6}
                      strokeDasharray="6 4"
                    />
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
                Cómo se calcula: simulación
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Datos: la distribución de la variable incierta y las reglas
                    que dan el resultado de cada periodo.
                  </p>
                  <p className="nb-caption">
                    Una fila por réplica; las fórmulas se escriben en la primera
                    fila y se arrastran hacia abajo.
                  </p>
                </div>
                <WorkedSteps
                  id="pcp8-03-calculo"
                  steps={[
                    {
                      tex: r`\text{tabla: límite inferior acumulado; valor}`,
                      reason: "Ordenada, empezando en 0.",
                    },
                    {
                      tex: r`r = \text{ALEATORIO()}`,
                      reason: "Un aleatorio por fila.",
                    },
                    {
                      tex: r`D = \text{BUSCARV(r; tabla; 2; 1)}`,
                      reason: "Tabla con referencias absolutas.",
                    },
                    {
                      tex: r`\text{vendido} = \text{MIN(D; producción)}`,
                      reason: "Y el resto de las fórmulas del periodo.",
                    },
                    {
                      tex: r`\bar{x} \pm 1{,}96\,s/\sqrt{n}`,
                      reason: "Media e intervalo de todas las réplicas.",
                    },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Reto: la tabla de tramos
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Coloca los límites para que la demanda de 10 000 salga un 10 %
                  de las veces; la de 20 000, un 45 %; la de 40 000, un 30 %; y
                  la de 60 000, un 15 %.
                </p>
                <p className="nb-caption">
                  Mueve el límite inferior de cada tramo con «−» y «+»; cada
                  pulsación lo mueve 0,05.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  />
                </div>
                <Feedback result={result} />
              </div>
              <svg
                className="nb-graph"
                viewBox="0 0 480 320"
                role="img"
                aria-label="Tramos de demanda con los límites elegidos"
              >
                <TramoBar x={40} y={60} w={400} lim={state.lim} onMove={move} />
                <text x={40} y={262} fontSize={12.5} fill={P.ink}>
                  Tabla de búsqueda (A8:B11)
                </text>
                {state.lim.map((l, k) => (
                  <text
                    key={k}
                    x={40 + k * 104}
                    y={286}
                    fontSize={12.5}
                    fill={STROKES[k]}
                    fontWeight={600}
                  >
                    {`${fmt(l / 20, 2)} → ${DEMANDS[k]! / 1000} mil`}
                  </text>
                ))}
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
