"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, NotebookFigure } from "./shared";

/** Reto: camino en décimos. Día 1: 2/5 del total. Día 2: 1/2 de lo que queda. */
type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 2, b: 9, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 2, 0, 10)), b: Math.round(num(s.b, 9, 0, 10)), checked: s.checked === true };
};

export function checkTrip(a: number, b: number) {
  if (a === 4 && b === 7)
    return { ok: true, message: "Conseguido: día 1, 2/5 = 4/10. Quedan 6/10; la mitad, 3/10. Día 3: los 3/10 restantes." };
  if (a !== 4) return { ok: false, message: `El primer corte está en ${a}/10. 2/5 del camino son 4/10.` };
  if (b < a) return { ok: false, message: "El corte 2 tiene que quedar a la derecha del corte 1: el segundo día sigue al primero." };
  if (b === 9) return { ok: false, message: "1/2 de lo que queda no es 1/2 del total: el segundo día va desde el primer corte." };
  return { ok: false, message: `El segundo día recorre ${b - a}/10. Quedaban 6/10: la mitad son 3/10.` };
}

export default function N32ProblemasFracciones() {
  const [state, setState] = useNotebookState("n1e-32", INITIAL, validate);
  const result = state.checked ? checkTrip(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Del total o del resto",
      beats: 3,
      tutor: {
        say: ["«De lo que queda» cambia todo: la segunda fracción actúa sobre un trozo más pequeño."],
        doubts: [
          {
            id: "pista",
            label: "¿Cómo lo distingo?",
            message: "Busca «de lo que queda», «del resto», «de esos»: entonces se multiplica.",
          },
        ],
      },
    },
    {
      title: "Un problema completo",
      beats: 3,
      tutor: {
        say: ["Marta gasta 1/2 y luego 1/3 de lo que le queda. Se dibuja paso a paso."],
        doubts: [
          {
            id: "queda",
            label: "¿Cuánto le queda?",
            message: "1 − 2/3 = 1/3 del dinero.",
          },
        ],
      },
    },
    {
      title: "Conocido lo que queda",
      beats: 3,
      tutor: {
        say: ["Si sabes cuánto queda y qué fracción es, divides entre el numerador y multiplicas por el denominador."],
        doubts: [
          {
            id: "orden",
            label: "¿Por dónde empiezo?",
            message: "Por la fracción que queda al final. Después, a qué cantidad corresponde.",
          },
        ],
      },
    },
    {
      title: "Reto: el camino en tres días",
      done: result?.ok === true,
      tutor: {
        say: ["El primer día se hace 2/5 del camino; el segundo, 1/2 de lo que queda; el tercero, el resto. Marca los dos cortes."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "2/5 = 4/10. Después quedan 6/10.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-32"
      title="Problemas con fracciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · leer el enunciado">Del total o del resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Gasto 1/2 y 1/3 de todo el dinero: se suman.</p>
                    <Formula tex="\frac{1}{2} + \frac{1}{3} = \frac{5}{6}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Gasto 1/2 y después 1/3 de lo que quedaba: 1/3 de 1/2.</p>
                    <Formula tex="\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">«De lo que queda», «del resto»: la segunda fracción se multiplica.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/notebook/del-total-o-del-resto.png" alt="Dos tabletas de chocolate comparando un tercio del total y un tercio del resto" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fracciones del total y del resto">
                    <rect x={30} y={60} width={342} height={44} fill="#fffef7" stroke={C.muted} strokeWidth={2} />
                    <rect x={30} y={60} width={171} height={44} fill={`${C.curve}66`} />
                    <rect x={201} y={60} width={114} height={44} fill={`${C.secant}66`} />
                    <text x={384} y={88} fontSize={14} fill={C.ink}>
                      del total
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={30} y={180} width={342} height={44} fill="#fffef7" stroke={C.muted} strokeWidth={2} />
                        <rect x={30} y={180} width={171} height={44} fill={`${C.curve}66`} />
                        <rect x={201} y={180} width={57} height={44} fill={`${C.secant}66`} />
                        <line x1={258} x2={258} y1={180} y2={224} stroke={C.secant} strokeDasharray="4 3" />
                        <line x1={315} x2={315} y1={180} y2={224} stroke={C.secant} strokeDasharray="4 3" />
                        <text x={384} y={208} fontSize={14} fill={C.ink}>
                          del resto
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Azul: 1/2. Naranja: 1/3, del total arriba y de lo que queda abajo.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · paso a paso">Un problema completo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Marta gasta 1/2 de su dinero en un concierto y 1/3 de lo que le quedaba en una revista.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Concierto: 1/2. Le queda 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Revista: 1/3 de 1/2 = 1/6.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\frac{1}{2} + \frac{1}{6} = \frac{3}{6} + \frac{1}{6} = \frac{4}{6} = \frac{2}{3}" />
                    <p>Ha gastado 2/3; le queda 1/3.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dinero de Marta en sextos">
                    <FractionBar x={40} y={100} w={360} h={54} d={6} n={0} color={C.muted} />
                    <rect x={40} y={100} width={180} height={54} fill={`${C.curve}66`} />
                    {beat >= 1 && <rect x={220} y={100} width={60} height={54} fill={`${C.secant}66`} />}
                    <text x={130} y={90} textAnchor="middle" fontSize={14} fill={C.curve}>
                      concierto
                    </text>
                    {beat >= 1 && (
                      <text x={250} y={90} textAnchor="middle" fontSize={14} fill={C.secant}>
                        revista
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={340} y={190} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                        queda 1/3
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
              <PageHeading eyebrow="Explicar · el problema al revés">Conocido lo que queda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Iván gasta 2/3 de su dinero y después 1/5 de lo que le queda. Aún tiene 12 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Tras el primer gasto le queda 1/3. Gasta 1/5 de eso: 1/15.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Le quedan 1/3 − 1/15 = 5/15 − 1/15 = 4/15, que son 12 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>1/15: 12 : 4 = 3 €. Todo: 3 · 15 = 45 €.</p>
                    <Note tone="green">Comprobación: 2/3 de 45 = 30; queda 15; 1/5 de 15 = 3; quedan 12.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dinero de Iván en quinceavos">
                    <FractionBar x={30} y={100} w={420} h={54} d={15} n={0} color={C.muted} />
                    <rect x={30} y={100} width={280} height={54} fill={`${C.curve}55`} />
                    {beat >= 0 && <rect x={310} y={100} width={28} height={54} fill={`${C.secant}66`} />}
                    {beat >= 1 && <rect x={338} y={100} width={112} height={54} fill={`${C.tangent}55`} />}
                    {beat >= 1 && (
                      <text x={394} y={185} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        4/15 = 12 €
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.ink}>
                        cada 1/15 = 3 € · total 45 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { a, b } = state;
        const x0 = 40,
          w = 400,
          y0 = 120;
        const xOf = (t: number) => x0 + (t * w) / 10;
        const solved = result?.ok === true;
        const hi = Math.max(a, b);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El camino en tres días</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Día 1: 2/5 del camino. Día 2: 1/2 de lo que queda. Día 3: el resto. Arrastra los cortes 1 y 2 para marcar dónde
                  acaba cada día.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: camino partido en décimos">
                  <FractionBar x={x0} y={y0} w={w} h={50} d={10} n={0} color={C.muted} />
                  <rect x={x0} y={y0} width={xOf(a) - x0} height={50} fill={`${C.curve}55`} />
                  {b > a && <rect x={xOf(a)} y={y0} width={xOf(b) - xOf(a)} height={50} fill={`${C.secant}55`} />}
                  {hi < 10 && <rect x={xOf(hi)} y={y0} width={x0 + w - xOf(hi)} height={50} fill={solved ? `${C.tangent}55` : `${C.point}22`} />}
                  {a >= 1 && (
                    <text x={(x0 + xOf(a)) / 2} y={y0 + 80} textAnchor="middle" fontSize={14} fill={C.curve}>
                      día 1
                    </text>
                  )}
                  {b - a >= 1 && (
                    <text x={(xOf(a) + xOf(b)) / 2} y={y0 + (b - a === 1 ? 98 : 80)} textAnchor="middle" fontSize={14} fill={C.secant}>
                      día 2
                    </text>
                  )}
                  {10 - hi >= 1 && (
                    <text x={(xOf(hi) + x0 + w) / 2} y={y0 + 80} textAnchor="middle" fontSize={14} fill={C.point}>
                      día 3
                    </text>
                  )}
                  {[
                    { v: a, name: "Corte 1", key: "a" as const },
                    { v: b, name: "Corte 2", key: "b" as const },
                  ].map((c) => (
                    <g key={c.key}>
                      <line x1={xOf(c.v)} x2={xOf(c.v)} y1={y0 - 24} y2={y0 + 56} stroke={C.ink} strokeWidth={2.4} />
                      <text x={xOf(c.v) + (a === b ? (c.key === "a" ? -10 : 10) : 0)} y={y0 - 34} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        {c.key === "a" ? "1" : "2"}
                      </text>
                      <DraggablePoint
                        x={xOf(c.v)}
                        y={y0 - 16}
                        label={c.name}
                        color={C.point}
                        step={w / 10}
                        onMove={(px) => {
                          const v = Math.max(0, Math.min(10, Math.round(((px - x0) * 10) / w)));
                          setState((s) => ({ ...s, [c.key]: v, checked: false }));
                        }}
                      />
                    </g>
                  ))}
                </svg>
                <p className="nb-caption">La barra es el camino entero, partida en décimos.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
