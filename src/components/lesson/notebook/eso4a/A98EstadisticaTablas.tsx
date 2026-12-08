"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, DotPlot, scale } from "./estadistica-dibujo";
import { checkHistograma, ESTATURAS, INTERVALOS } from "./estadistica";

export { checkHistograma };

type State = { bars: number[]; checked: boolean };
const INITIAL: State = { bars: [1, 1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.bars) && s.bars.length === 5 ? s.bars.map((v) => Math.round(num(v, 1, 0, 8))) : INITIAL.bars;
  return { bars: b, checked: s.checked === true };
};

// Ejemplo de la explicación: 16 tiempos (en minutos) de un trayecto.
const TIEMPOS = [12, 14, 15, 17, 18, 18, 19, 21, 22, 22, 23, 24, 26, 27, 29, 31];
const T_INT = [10, 15, 20, 25, 30, 35];
const T_FREQ = [2, 5, 5, 3, 1];
const HERMANOS = [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 4];

/** Histograma sobre el eje: barras de frecuencia, `u` px por unidad de frecuencia. */
function Histogram({ s, y, edges, freq, u, color = C.point }: { s: ReturnType<typeof scale>; y: number; edges: number[]; freq: number[]; u: number; color?: string }) {
  return (
    <g pointerEvents="none">
      {freq.map((f, i) => (
        <g key={i}>
          <rect x={s.sx(edges[i]!)} y={y - f * u} width={s.sx(edges[i + 1]!) - s.sx(edges[i]!)} height={f * u} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
          {f > 0 && (
            <text x={(s.sx(edges[i]!) + s.sx(edges[i + 1]!)) / 2} y={y - f * u - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
              {f}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function A98EstadisticaTablas() {
  const [state, setState] = useNotebookState("n4a-98", INITIAL, validate);
  const result = state.checked ? checkHistograma(state.bars) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tabla de frecuencias",
      beats: 3,
      tutor: {
        say: ["La frecuencia absoluta es cuántas veces sale cada valor; la relativa, qué parte del total representa."],
        doubts: [{ id: "suma", label: "¿Cuánto suman las relativas?", message: "Siempre 1 (o el 100 %): entre todas reparten el total." }],
      },
    },
    {
      title: "Agrupar en intervalos",
      beats: 3,
      tutor: {
        say: ["Con muchos valores distintos se agrupan en intervalos de la misma longitud."],
        doubts: [
          { id: "extremo", label: "¿Un dato en el borde a qué intervalo va?", message: "Los intervalos son [a, b): el extremo izquierdo entra y el derecho no. 15 va a [15, 20)." },
        ],
      },
    },
    {
      title: "El histograma",
      beats: 3,
      tutor: {
        say: ["En el histograma, cada intervalo es una barra pegada a la siguiente; su altura es la frecuencia."],
        doubts: [{ id: "barras", label: "¿Por qué van pegadas?", message: "Porque la variable es continua: entre un intervalo y el siguiente no hay hueco." }],
      },
    },
    {
      title: "Reto: el histograma de las estaturas",
      done: solved,
      tutor: {
        say: ["Arrastra la parte de arriba de cada barra hasta la frecuencia de su intervalo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuenta los puntos entre dos líneas grises. Un dato en una línea va al intervalo de la derecha." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-98" title="Tablas de frecuencias y datos agrupados" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const s = scale(-0.5, 4.5, 40, 240);
          const rows = [0, 1, 2, 3, 4].map((v) => ({ v, f: HERMANOS.filter((x) => x === v).length }));
          return (
            <>
              <PageHeading eyebrow="Explicar · frecuencias">Tabla de frecuencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Número de hermanos de 16 alumnos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Se cuenta cuántas veces sale cada valor: la <strong>frecuencia absoluta</strong> f<sub>i</sub>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>frecuencia relativa</strong> es f<sub>i</sub> entre el total:
                    </p>
                    <Formula tex="h_i = \dfrac{f_i}{N} \qquad \dfrac{7}{16} \approx 0{,}44" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las f<sub>i</sub> suman N = 16 y las h<sub>i</sub> suman 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de puntos y tabla de frecuencias del número de hermanos">
                    <DotPlot s={s} y={260} values={HERMANOS} />
                    <Axis s={scale(0, 4, s.sx(0), s.sx(4))} y={260} />
                    <g fontSize={14}>
                      <text x={300} y={70} fontWeight={700} fill={C.ink}>
                        x<tspan dy={4} fontSize={10}>i</tspan>
                      </text>
                      {beat >= 0 && (
                        <text x={350} y={70} fontWeight={700} fill={C.curve}>
                          f<tspan dy={4} fontSize={10}>i</tspan>
                        </text>
                      )}
                      {beat >= 1 && (
                        <text x={400} y={70} fontWeight={700} fill={C.point}>
                          h<tspan dy={4} fontSize={10}>i</tspan>
                        </text>
                      )}
                      <line x1={290} x2={460} y1={80} y2={80} stroke={C.muted} />
                      {rows.map((r, i) => (
                        <g key={r.v}>
                          <text x={304} y={104 + i * 28} fill={C.ink}>
                            {r.v}
                          </text>
                          {beat >= 0 && (
                            <text x={354} y={104 + i * 28} fill={C.curve}>
                              {r.f}
                            </text>
                          )}
                          {beat >= 1 && (
                            <text x={400} y={104 + i * 28} fill={C.point}>
                              {r.f}/16
                            </text>
                          )}
                        </g>
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const s = scale(10, 35);
          return (
            <>
              <PageHeading eyebrow="Explicar · datos agrupados">Agrupar en intervalos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">16 tiempos de un trayecto, de 12 a 31 minutos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>recorrido</strong> es la diferencia entre el mayor y el menor:</p>
                    <Formula tex="r = 31 - 12 = 19" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se toman 5 intervalos de 5 minutos desde 10: [10, 15), [15, 20)… Cubren 25 ≥ 19.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Cada intervalo se representa por su <strong>marca de clase</strong>, el punto medio: la de [15, 20) es 17,5.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tiempos agrupados en intervalos de 5 minutos">
                    {beat >= 1 &&
                      T_INT.map((e) => <line key={e} x1={s.sx(e)} x2={s.sx(e)} y1={90} y2={260} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />)}
                    <DotPlot s={s} y={260} values={TIEMPOS} r={5} />
                    <Axis s={s} y={260} step={1} labelEvery={5} />
                    {beat >= 0 && (
                      <g pointerEvents="none">
                        <line x1={s.sx(12)} x2={s.sx(31)} y1={290} y2={290} stroke={C.secant} strokeWidth={2} />
                        <text x={s.sx(21.5)} y={308} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.secant}>
                          recorrido 19
                        </text>
                      </g>
                    )}
                    {beat >= 2 &&
                      T_INT.slice(0, -1).map((e) => (
                        <text key={e} x={s.sx(e + 2.5)} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.point} pointerEvents="none">
                          {(e + 2.5).toLocaleString("es-ES")}
                        </text>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const s = scale(10, 35);
          return (
            <>
              <PageHeading eyebrow="Explicar · representación">El histograma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se cuenta cuántos datos caen en cada intervalo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>[10, 15): 2 · [15, 20): 5 · [20, 25): 5 · [25, 30): 3 · [30, 35): 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada intervalo es una barra pegada a la siguiente, de altura su frecuencia.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Al agrupar se pierde el valor exacto de cada dato, pero se ve mejor cómo se reparten.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Histograma de los tiempos">
                    <DotPlot s={s} y={beat >= 1 ? 120 : 260} values={TIEMPOS} r={5} />
                    {beat >= 1 && <Histogram s={s} y={260} edges={T_INT} freq={T_FREQ} u={24} />}
                    <Axis s={s} y={260} step={5} labelEvery={5} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const s = scale(150, 175);
        const u = 22;
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El histograma de las estaturas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arriba están las estaturas de 20 alumnos. Arrastra la parte de arriba de cada barra hasta la <strong>frecuencia</strong> de su intervalo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: histograma de las estaturas" data-notebook-interactive="true">
                  {INTERVALOS.map((e) => (
                    <line key={e} x1={s.sx(e)} x2={s.sx(e)} y1={20} y2={292} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />
                  ))}
                  <DotPlot s={s} y={100} values={ESTATURAS} r={4.5} />
                  <line x1={s.x0} x2={s.x1} y1={100} y2={100} stroke={C.muted} pointerEvents="none" />
                  <Histogram s={s} y={292} edges={INTERVALOS} freq={state.bars} u={u} color={ink} />
                  <Axis s={s} y={292} step={5} labelEvery={5} />
                  {state.bars.map((f, i) => (
                    <DraggablePoint
                      key={i}
                      x={(s.sx(INTERVALOS[i]!) + s.sx(INTERVALOS[i + 1]!)) / 2}
                      y={292 - f * u}
                      label={`Altura de la barra [${INTERVALOS[i]}, ${INTERVALOS[i + 1]})`}
                      color={ink}
                      step={u}
                      onMove={(_, my) =>
                        setState((st) => ({ bars: st.bars.map((v, k) => (k === i ? Math.max(0, Math.min(8, Math.round((292 - my) / u))) : v)), checked: false }))
                      }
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
