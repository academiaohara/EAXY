"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "./probabilidad-dibujo";
import { checkPrimos } from "./probabilidad";

export { checkPrimos };

type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => Number.isInteger(v) && v >= 1 && v <= 12) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

/** Caras de un dado de `n` caras dispuestas en filas, como fichas pentagonales/triangulares sencillas. */
function Faces({ n, on, perRow = 6, color = C.point, onTap }: { n: number; on: number[]; perRow?: number; color?: string; onTap?: (k: number) => void }) {
  const w = 56,
    gap = 12;
  const rows = Math.ceil(n / perRow);
  const x0 = 240 - (Math.min(n, perRow) * (w + gap) - gap) / 2;
  const y0 = 160 - (rows * (w + gap) - gap) / 2;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const k = i + 1;
        const x = x0 + (i % perRow) * (w + gap);
        const y = y0 + Math.floor(i / perRow) * (w + gap);
        const lit = on.includes(k);
        const shape = (
          <g>
            <path
              d={`M${x + w / 2},${y} L${x + w},${y + w * 0.38} L${x + w * 0.81},${y + w} L${x + w * 0.19},${y + w} L${x},${y + w * 0.38} Z`}
              fill={lit ? `${color}44` : "#fffef7"}
              stroke={lit ? color : C.ink}
              strokeWidth={lit ? 2.4 : 1.4}
            />
            <text x={x + w / 2} y={y + w * 0.68} textAnchor="middle" fontSize={18} fontWeight={700} fill={lit ? color : C.ink}>
              {k}
            </text>
          </g>
        );
        return onTap ? (
          <Tap key={k} label={`Cara ${k}`} pressed={lit} onTap={() => onTap(k)}>
            {shape}
          </Tap>
        ) : (
          <g key={k} pointerEvents="none">
            {shape}
          </g>
        );
      })}
    </g>
  );
}

export default function A106ProbLaplace() {
  const [state, setState] = useNotebookState("n4a-106", INITIAL, validate);
  const result = state.checked ? checkPrimos(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un dado de 12 caras",
      beats: 3,
      tutor: {
        say: ["En un dodecaedro perfecto, las 12 caras son igual de probables: cada una tiene probabilidad 1/12."],
        doubts: [{ id: "suceso", label: "¿Qué es un suceso?", message: "Un conjunto de resultados, como «sale impar». Su probabilidad es cuántos casos tiene entre 12." }],
      },
    },
    {
      title: "Un dado de 8 caras",
      beats: 3,
      tutor: {
        say: ["Con 8 caras, cada una vale 1/8. Se cuentan los casos favorables y se simplifica la fracción."],
        doubts: [{ id: "simplificar", label: "¿Hay que simplificar?", message: "Es mejor: 2/8 y 1/4 son la misma probabilidad, pero 1/4 se lee mejor." }],
      },
    },
    {
      title: "El suceso contrario",
      beats: 3,
      tutor: {
        say: ["El contrario de S son los casos que no están en S. Entre los dos suman 1."],
        doubts: [{ id: "cuando", label: "¿Cuándo conviene usarlo?", message: "Cuando el contrario tiene menos casos y es más fácil de contar." }],
      },
    },
    {
      title: "Reto: los primos del dodecaedro",
      done: solved,
      tutor: {
        say: ["Pulsa las caras que forman el suceso «sale un número primo»."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un primo tiene exactamente dos divisores: 1 y él mismo. El 1 no es primo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-106" title="Aplicar la ley de Laplace" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const on = beat === 0 ? [8] : beat === 1 ? [1, 2] : [1, 3, 5, 7, 9, 11];
          return (
            <>
              <PageHeading eyebrow="Explicar · casos favorables">Un dado de 12 caras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un dodecaedro perfecto con las caras numeradas del 1 al 12.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P[8] = \dfrac{1}{12}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{menor que } 3] = \dfrac{2}{12} = \dfrac{1}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[\text{impar}] = \dfrac{6}{12} = \dfrac{1}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las 12 caras del dodecaedro">
                    <Faces n={12} on={on} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const on = beat === 0 ? [3, 6] : beat === 1 ? [1, 2, 3, 4] : [2, 3, 5, 7];
          return (
            <>
              <PageHeading eyebrow="Explicar · otro dado">Un dado de 8 caras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un octaedro con caras del 1 al 8.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P[\text{múltiplo de } 3] = \dfrac{2}{8} = \dfrac{1}{4}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{menor que } 5] = \dfrac{4}{8} = \dfrac{1}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[\text{primo}] = \dfrac{4}{8} = \dfrac{1}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las 8 caras del octaedro">
                    <Faces n={8} on={on} perRow={4} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · P[no S] = 1 − P[S]">El suceso contrario</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En el octaedro, «no múltiplo de 3»:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Son las 6 caras que no son 3 ni 6.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{no múltiplo de } 3] = 1 - \dfrac{1}{4} = \dfrac{3}{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">S y su contrario reparten todos los casos: sus probabilidades suman 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caras que no son múltiplo de 3">
                    <Faces n={8} on={[1, 2, 4, 5, 7, 8]} perRow={4} color={C.tangent} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los primos del dodecaedro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa las caras del dodecaedro que forman el suceso <strong>«sale un número primo»</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar las caras con número primo" data-notebook-interactive="true">
                  <Faces n={12} on={state.marked} color={solved ? C.tangent : C.point} onTap={(k) => setState((s) => ({ marked: toggle(s.marked, k), checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
