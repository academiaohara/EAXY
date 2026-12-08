"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Ball } from "../naturales-1eso/azar";
import { checkEstimacion, es, P_CHINCHETA, seeded } from "./probabilidad";

export { checkEstimacion };

type State = { n: number; p: number; checked: boolean };
const INITIAL: State = { n: 0, p: 0.8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 0, 0, 1000)), p: Math.round(num(s.p, 0.8, 0, 1) * 20) / 20, checked: s.checked === true };
};

/** Frecuencia relativa acumulada de «punta arriba» tras 1, 2, …, 1000 tiradas (serie fija). */
const FREQ: number[] = (() => {
  const r = seeded(2026);
  let ups = 0;
  return Array.from({ length: 1000 }, (_, i) => {
    if (r() < P_CHINCHETA) ups++;
    return ups / (i + 1);
  });
})();

/** Gráfica de la frecuencia relativa frente al número de tiradas (eje x hasta `max`). */
function FreqChart({ n, max, showP }: { n: number; max: number; showP: boolean }) {
  const X = (k: number) => 50 + (k / max) * 390;
  const Y = (h: number) => 270 - h * 230;
  const pts = FREQ.slice(0, n).map((h, i) => `${X(i + 1).toFixed(1)},${Y(h).toFixed(1)}`);
  return (
    <g pointerEvents="none">
      <line x1={50} x2={445} y1={270} y2={270} stroke={C.ink} />
      <line x1={50} x2={50} y1={270} y2={30} stroke={C.ink} />
      {[0, 0.25, 0.5, 0.75, 1].map((h) => (
        <g key={h}>
          <line x1={46} x2={50} y1={Y(h)} y2={Y(h)} stroke={C.ink} />
          <text x={42} y={Y(h) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
            {es(h)}
          </text>
        </g>
      ))}
      {[0, max / 2, max].map((k) => (
        <text key={k} x={X(k)} y={288} textAnchor="middle" fontSize={11} fill={C.muted}>
          {k}
        </text>
      ))}
      <text x={445} y={304} textAnchor="end" fontSize={11} fill={C.muted}>
        tiradas
      </text>
      {showP && <line x1={50} x2={445} y1={Y(P_CHINCHETA)} y2={Y(P_CHINCHETA)} stroke={C.tangent} strokeDasharray="5 4" />}
      {pts.length > 1 && <polyline points={pts.join(" ")} fill="none" stroke={C.point} strokeWidth={1.8} />}
    </g>
  );
}

const DADO = [0.154, 0.123, 0.236, 0.105, 0.201, 0.181];

export default function A105ProbExperiencias() {
  const [state, setState] = useNotebookState("n4a-105", INITIAL, validate);
  const result = state.checked ? checkEstimacion(state.n, state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Experiencias irregulares",
      beats: 3,
      tutor: {
        say: ["Si no hay forma de saber qué resultados son igual de probables, hay que experimentar."],
        doubts: [{ id: "cuantas", label: "¿Cuántas veces hay que repetir?", message: "Cuantas más, mejor: la frecuencia relativa se estabiliza alrededor de la probabilidad." }],
      },
    },
    {
      title: "Experiencias regulares: Laplace",
      beats: 3,
      tutor: {
        say: ["Si todos los casos son igual de probables, la probabilidad se calcula sin experimentar: favorables entre posibles."],
        doubts: [{ id: "iguales", label: "¿Por qué «idénticas salvo en el color»?", message: "Para que todas tengan la misma probabilidad de salir. Si unas fueran más grandes, no valdría." }],
      },
    },
    {
      title: "¿Es correcto este dado?",
      beats: 3,
      tutor: {
        say: ["En un dado correcto, tras muchas tiradas, cada cara sale cerca de 1/6 ≈ 0,167 de las veces."],
        doubts: [{ id: "seguro", label: "¿Puedo estar seguro de que está cargado?", message: "Con 1 000 tiradas, diferencias tan grandes son muy improbables en un dado correcto." }],
      },
    },
    {
      title: "Reto: la probabilidad de la chincheta",
      done: solved,
      tutor: {
        say: ["Lanza la chincheta al menos 100 veces y coloca P donde se estabiliza la frecuencia relativa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira hacia dónde va la línea morada al final, no al principio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-105" title="Experiencias regulares e irregulares" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · frecuencia relativa">Experiencias irregulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una chincheta puede caer con la punta hacia arriba o de lado. ¿Con qué probabilidad cae punta arriba?</p>
                  <Reveal at={0} beat={beat}>
                    <p>No hay casos iguales que contar: hay que lanzarla muchas veces.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La frecuencia relativa salta mucho al principio y luego se estabiliza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Ese valor estable se toma como probabilidad aproximada: P[punta arriba] ≈ 0,37.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frecuencia relativa de punta arriba en 1 000 tiradas">
                    <FreqChart n={beat === 0 ? 30 : 1000} max={1000} showP={beat >= 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ley de Laplace">Experiencias regulares: Laplace</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una bolsa con 40 bolas idénticas salvo en el color: 15 rojas y 25 azules.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Las 40 tienen la misma probabilidad de salir: es una experiencia <strong>regular</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[S] = \dfrac{\text{casos favorables}}{\text{casos posibles}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[\text{roja}] = \dfrac{15}{40} = \dfrac{3}{8} = 0{,}375" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bolsa con 15 bolas rojas y 25 azules">
                    <path d="M120,60 Q100,280 240,290 Q380,280 360,60 Z" fill="#f3ede0" stroke={C.muted} strokeWidth={2} />
                    {Array.from({ length: 40 }, (_, i) => (
                      <Ball key={i} x={150 + (i % 8) * 25} y={100 + Math.floor(i / 8) * 34} r={10} color={i < 15 ? C.derivative : C.curve} />
                    ))}
                    {beat >= 2 && (
                      <text x={240} y={40} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.derivative}>
                        15 de 40
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar con la teoría">¿Es correcto este dado?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tras 1 000 tiradas, las frecuencias relativas de las caras son estas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Si el dado fuera correcto, todas estarían cerca de 1/6 ≈ 0,167.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El 3 sale 0,236 y el 4 solo 0,105: demasiado lejos para 1 000 tiradas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">El dado parece cargado. Para él no vale Laplace: sus probabilidades se estiman con las frecuencias.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frecuencias relativas de las seis caras">
                    {DADO.map((h, i) => {
                      const far = Math.abs(h - 1 / 6) > 0.04;
                      return (
                        <g key={i}>
                          <rect x={70 + i * 62} y={270 - h * 900} width={40} height={h * 900} fill={beat >= 1 && far ? `${C.derivative}66` : `${C.curve}44`} stroke={beat >= 1 && far ? C.derivative : C.curve} />
                          <text x={90 + i * 62} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {i + 1}
                          </text>
                          <text x={90 + i * 62} y={262 - h * 900} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {es(h, 3)}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 0 && (
                      <g>
                        <line x1={60} x2={424} y1={270 - 900 / 6} y2={270 - 900 / 6} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
                        <text x={430} y={274 - 900 / 6} fontSize={12} fontWeight={700} fill={C.tangent}>
                          1/6
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const Y = (h: number) => 270 - h * 230;
        const throwMore = (k: number) => setState((s) => ({ ...s, n: Math.min(1000, s.n + k), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La probabilidad de la chincheta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Lanza la chincheta y mira cómo cambia la frecuencia relativa de «punta arriba». Cuando se estabilice, arrastra <strong>P</strong> hasta tu estimación.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => throwMore(10)} disabled={state.n >= 1000}>
                    Lanzar 10 veces
                  </button>
                  <button type="button" onClick={() => throwMore(100)} disabled={state.n >= 1000}>
                    Lanzar 100 veces
                  </button>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <p className="nb-caption">Tiradas: {state.n}</p>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: estimar la probabilidad de punta arriba" data-notebook-interactive="true">
                  <FreqChart n={state.n} max={1000} showP={false} />
                  <line x1={50} x2={445} y1={Y(state.p)} y2={Y(state.p)} stroke={ink} strokeWidth={2} strokeDasharray="6 4" pointerEvents="none" />
                  <text x={452} y={Y(state.p) + 4} fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                    P
                  </text>
                  <DraggablePoint
                    x={445}
                    y={Y(state.p)}
                    label="Estimación P"
                    color={ink}
                    step={230 * 0.05}
                    onMove={(_, my) => setState((s) => ({ ...s, p: Math.max(0, Math.min(1, Math.round(((270 - my) / 230) * 20) / 20)), checked: false }))}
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
