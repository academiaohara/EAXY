"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar } from "./shared";

type State = { d: number; n: number; checked: boolean };
const INITIAL: State = { d: 4, n: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Math.round(num(s.d, 4, 1, 24));
  return { d, n: Math.round(num(s.n, 0, 0, d)), checked: s.checked === true };
};

/** Reto: construir 1/2 + 1/3 = 5/6 en una barra. */
export function checkSum(d: number, n: number) {
  if (n * 6 === 5 * d) return { ok: true, message: `Conseguido: 1/2 + 1/3 = 3/6 + 2/6 = 5/6${d === 6 ? "" : ` (${n}/${d} es lo mismo)`}.` };
  if (n === 2 && d === 5) return { ok: false, message: "2/5 sería sumar numeradores y denominadores. Eso no vale: los trozos no son del mismo tamaño." };
  if (d % 6 !== 0) return { ok: false, message: `Con ${d} trozos, la suma no acaba en un corte. Prueba con un múltiplo de 2 y de 3.` };
  return { ok: false, message: `${n}/${d} ${n * 6 < 5 * d ? "se queda corto" : "se pasa"}: compara con la barra de arriba.` };
}

export default function N30SumaRestaFracciones() {
  const [state, setState] = useNotebookState("n1e-30", INITIAL, validate);
  const result = state.checked ? checkSum(state.d, state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Mismo denominador",
      beats: 3,
      tutor: {
        say: ["Con el mismo denominador se suman o restan los numeradores. El tamaño del trozo no cambia."],
        doubts: [
          {
            id: "denominadores",
            label: "¿Y los denominadores?",
            message: "Se quedan igual: 2/4 + 3/4 = 5/4, no 5/8.",
          },
        ],
      },
    },
    {
      title: "Distinto denominador",
      beats: 3,
      tutor: {
        say: ["Primero se igualan los trozos reduciendo a común denominador; después se suman."],
        doubts: [
          {
            id: "simplificar",
            label: "¿Hay que simplificar al final?",
            message: "Sí: la respuesta es la fracción irreducible.",
          },
        ],
      },
    },
    {
      title: "Un entero es una fracción",
      beats: 2,
      tutor: {
        say: ["Un entero se escribe con denominador 1: 2 = 2/1. Después se opera como cualquier fracción."],
        doubts: [
          {
            id: "mental",
            label: "¿Y de cabeza?",
            message: "1 − 1/4 = 4/4 − 1/4 = 3/4.",
          },
        ],
      },
    },
    {
      title: "Reto: construye 1/2 + 1/3",
      done: result?.ok === true,
      tutor: {
        say: ["Arriba están 1/2 y 1/3 puestos uno detrás de otro. Construye abajo una fracción que mida lo mismo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Necesitas trozos en los que quepan medios y tercios: sextos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-30"
      title="Suma y resta de fracciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar trozos">Mismo denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2 séptimos y 3 séptimos: 5 séptimos.</p>
                    <Formula tex="\frac{2}{7} + \frac{3}{7} = \frac{5}{7}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\frac{5}{9} + \frac{8}{9} - \frac{7}{9} = \frac{6}{9} = \frac{2}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Los denominadores no se suman: 2/4 + 3/4 = 5/4, no 5/8.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos séptimos más tres séptimos">
                    <FractionBar x={40} y={60} w={360} h={44} d={7} n={2} />
                    <rect x={40 + (360 * 2) / 7} y={60} width={(360 * 3) / 7} height={44} fill={`${C.secant}66`} />
                    <text x={412} y={88} fontSize={16} fill={C.ink}>
                      5/7
                    </text>
                    {beat >= 2 && (
                      <>
                        <FractionBar x={40} y={170} w={170} h={44} d={4} n={4} color={C.derivative} />
                        <FractionBar x={230} y={170} w={170} h={44} d={4} n={1} color={C.derivative} />
                        <text x={220} y={250} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          2/4 + 3/4 = 5 cuartos = 5/4: más de una unidad
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Azul: 2/7. Naranja: 3/7. Juntos, 5 trozos de séptimo.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · igualar y sumar">Distinto denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1/4 + 1/6</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cuartos y sextos no se pueden contar juntos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con el m.c.m., 12:</p>
                    <Formula tex="\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \frac{5}{12}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cuarto más un sexto en doceavos">
                    <FractionBar x={40} y={100} w={360} h={54} d={beat >= 1 ? 12 : 1} n={0} color={C.muted} />
                    <rect x={40} y={100} width={90} height={54} fill={`${C.curve}66`} />
                    <rect x={130} y={100} width={60} height={54} fill={`${C.secant}66`} />
                    <text x={85} y={90} textAnchor="middle" fontSize={14} fill={C.curve}>
                      1/4
                    </text>
                    <text x={160} y={90} textAnchor="middle" fontSize={14} fill={C.secant}>
                      1/6
                    </text>
                    {beat >= 2 && (
                      <text x={115} y={190} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.tangent}>
                        5/12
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
              <PageHeading eyebrow="Explicar · denominador 1">Un entero es una fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2 − 7/3 + 5/6</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{2}{1} - \frac{7}{3} + \frac{5}{6} = \frac{12}{6} - \frac{14}{6} + \frac{5}{6}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \frac{12 - 14 + 5}{6} = \frac{3}{6} = \frac{1}{2}" />
                    <Note tone="green">Se termina simplificando: 3/6 = 1/2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos unidades en sextos">
                    <FractionBar x={40} y={70} w={330} h={40} d={6} n={12} gap={12} color={C.curve} />
                    <text x={382} y={120} fontSize={15} fill={C.curve}>
                      2 = 12/6
                    </text>
                    {beat >= 1 && (
                      <>
                        <FractionBar x={40} y={200} w={330} h={40} d={6} n={3} color={C.tangent} />
                        <text x={382} y={225} fontSize={15} fill={C.tangent}>
                          3/6
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { d, n } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Construye 1/2 + 1/3</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arriba, 1/2 y 1/3 uno detrás de otro. Abajo, parte la barra con los botones y pulsa partes para colorear una
                  fracción que mida lo mismo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={d <= 1} onClick={() => setState((s) => ({ ...s, d: s.d - 1, n: Math.min(s.n, s.d - 1), checked: false }))}>
                    Un trozo menos
                  </button>
                  <button type="button" disabled={d >= 24} onClick={() => setState((s) => ({ ...s, d: s.d + 1, checked: false }))}>
                    Un trozo más
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barra para construir la suma">
                  <rect x={40} y={50} width={360} height={44} fill="#fffef7" stroke={C.muted} strokeWidth={2} />
                  <rect x={40} y={50} width={180} height={44} fill={`${C.curve}66`} />
                  <rect x={220} y={50} width={120} height={44} fill={`${C.secant}66`} />
                  <text x={130} y={78} textAnchor="middle" fontSize={15} fill={C.ink}>
                    1/2
                  </text>
                  <text x={280} y={78} textAnchor="middle" fontSize={15} fill={C.ink}>
                    1/3
                  </text>
                  <line x1={340} x2={340} y1={40} y2={240} stroke={C.secant} strokeDasharray="5 4" />
                  <g data-notebook-interactive>
                    <FractionBar
                      x={40}
                      y={170}
                      w={360}
                      h={50}
                      d={d}
                      n={n}
                      color={solved ? C.tangent : C.point}
                      onPart={(i) => setState((s) => ({ ...s, n: s.n === i + 1 ? i : i + 1, checked: false }))}
                    />
                  </g>
                  <text x={412} y={200} fontSize={16} fill={solved ? C.tangent : C.point}>
                    {n}/{d}
                  </text>
                </svg>
                <p className="nb-caption">Línea naranja: hasta dónde llega la suma.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
