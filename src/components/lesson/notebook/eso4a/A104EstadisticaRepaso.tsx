"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, BoxPlot, DotPlot, Mark, scale } from "./estadistica-dibujo";
import { checkPercentil, es, NOTAS_A } from "./estadistica";

export { checkPercentil };

type State = { p: number; checked: boolean };
const INITIAL: State = { p: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: Math.round(num(s.p, INITIAL.p, 15, 38) * 2) / 2, checked: s.checked === true };
};

const NOTAS_B = [19, 21, 22, 25, 27, 30, 32];

export default function A104EstadisticaRepaso() {
  const [state, setState] = useNotebookState("n4a-104", INITIAL, validate);
  const result = state.checked ? checkPercentil(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Percentiles",
      beats: 3,
      tutor: {
        say: ["El percentil Pₖ deja por debajo el k % de los datos. Los cuartiles son P₂₅, P₅₀ y P₇₅."],
        doubts: [{ id: "ejemplo", label: "¿Qué significa estar en el percentil 90?", message: "Que el 90 % de los datos están por debajo del tuyo: solo te supera un 10 %." }],
      },
    },
    {
      title: "Mediana y cuartiles del grupo A",
      beats: 3,
      tutor: {
        say: ["Se ordenan los datos y se aplica la regla de la posición N · k/100."],
        doubts: [{ id: "orden", label: "¿Y si no están ordenados?", message: "Lo primero es ordenarlos. Las notas de A ya están ordenadas en la hoja." }],
      },
    },
    {
      title: "Comparar dos grupos",
      beats: 3,
      tutor: {
        say: ["Con la mediana y los cuartiles de cada grupo se comparan el centro y la dispersión."],
        doubts: [{ id: "tamano", label: "¿Importa que tengan distinto número de datos?", message: "No para comparar medianas y cuartiles: son posiciones relativas." }],
      },
    },
    {
      title: "Reto: el percentil 60",
      done: solved,
      tutor: {
        say: ["Arrastra P₆₀ sobre el eje hasta el percentil 60 de las notas del grupo A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "15 · 60/100 = 9, entera: media de los datos 9.º y 10.º." }],
      },
    },
  ];

  const s = scale(15, 38);

  return (
    <Notebook lessonId="n4a-104" title="Repaso: percentiles y comparación" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · percentiles">Percentiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Los cuartiles parten los datos en 4; los percentiles, en 100.</p>
                  <Reveal at={0} beat={beat}>
                    <p>P₁₀ deja por debajo el 10 % de los datos; P₉₀, el 90 %.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="Q_1 = P_{25} \qquad Me = P_{50} \qquad Q_3 = P_{75}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Posición de Pₖ: N · k/100. Si es entera, media de ese dato y el siguiente; si no, el dato siguiente.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra del 0 al 100 % con percentiles marcados">
                    <rect x={40} y={140} width={400} height={30} rx={6} fill="#eef2f7" stroke={C.muted} />
                    {beat >= 0 && <rect x={40} y={140} width={40} height={30} rx={6} fill={`${C.curve}66`} />}
                    {beat >= 0 && <rect x={40} y={140} width={360} height={30} rx={6} fill={`${C.curve}22`} />}
                    {[
                      [10, "P₁₀"],
                      [90, "P₉₀"],
                    ].map(([k, t]) => (
                      <text key={t as string} x={40 + (k as number) * 4} y={130} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        {t}
                      </text>
                    ))}
                    {beat >= 1 &&
                      [
                        [25, "Q₁"],
                        [50, "Me"],
                        [75, "Q₃"],
                      ].map(([k, t]) => (
                        <g key={t as string}>
                          <line x1={40 + (k as number) * 4} x2={40 + (k as number) * 4} y1={140} y2={170} stroke={C.point} strokeWidth={2.4} />
                          <text x={40 + (k as number) * 4} y={192} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                            {t}
                          </text>
                        </g>
                      ))}
                    <text x={40} y={220} fontSize={12} fill={C.muted}>
                      0 %
                    </text>
                    <text x={440} y={220} textAnchor="end" fontSize={12} fill={C.muted}>
                      100 %
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cálculo">Mediana y cuartiles del grupo A</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">15 notas del grupo A, ordenadas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Me: posición 15 · 0,5 = 7,5 → dato 8.º: Me = 25.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Q₁: posición 15 · 0,25 = 3,75 → dato 4.º: Q₁ = 22.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Q₃: posición 15 · 0,75 = 11,25 → dato 12.º: Q₃ = 30.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Notas del grupo A con su mediana y cuartiles">
                    <DotPlot s={s} y={260} values={NOTAS_A} r={6} />
                    <Axis s={s} y={260} step={1} labelEvery={5} />
                    {beat >= 0 && <Mark s={s} y={260} value={25} text="Me" height={150} />}
                    {beat >= 1 && <Mark s={s} y={260} value={22} text="Q₁" height={150} color={C.secant} />}
                    {beat >= 2 && <Mark s={s} y={260} value={30} text="Q₃" height={150} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar">Comparar dos grupos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El grupo B tiene 7 notas: 19, 21, 22, 25, 27, 30 y 32.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Me de B: posición 3,5 → dato 4.º = 25. Igual que A.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Q₁ de B = 21 (dato 2.º) y Q₃ = 30 (dato 6.º).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Mismo centro y cajas muy parecidas: los dos grupos han ido igual. Las diferencias están en los extremos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cajas de los grupos A y B">
                    <text x={20} y={104} fontSize={14} fontWeight={700} fill={C.curve}>
                      A
                    </text>
                    <BoxPlot s={s} y={100} lo={18} q1={22} me={25} q3={30} hi={35} />
                    {beat >= 1 && (
                      <>
                        <text x={20} y={194} fontSize={14} fontWeight={700} fill={C.point}>
                          B
                        </text>
                        <BoxPlot s={s} y={190} lo={19} q1={21} me={25} q3={30} hi={32} color={C.point} />
                      </>
                    )}
                    {beat < 1 && <DotPlot s={s} y={200} values={NOTAS_B} r={6} color={C.point} />}
                    <Axis s={s} y={270} step={1} labelEvery={5} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El percentil 60</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P₆₀</strong> sobre el eje hasta el percentil 60 de las 15 notas del grupo A.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar el percentil 60" data-notebook-interactive="true">
                  <DotPlot s={s} y={240} values={NOTAS_A} r={6} />
                  <Axis s={s} y={240} step={1} labelEvery={5} />
                  <line x1={s.sx(state.p)} x2={s.sx(state.p)} y1={120} y2={240} stroke={ink} strokeDasharray="4 4" pointerEvents="none" />
                  <text x={s.sx(state.p) + 12} y={114} fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                    P₆₀ ({es(state.p, 1)})
                  </text>
                  <AxisHandle s={s} y={120} value={state.p} label="Marcador P₆₀" color={ink} snap={0.5} onChange={(p) => setState(() => ({ p, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
