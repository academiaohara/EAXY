"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Coin } from "../naturales-1eso/azar";
import { DiceGrid, Tap, toggle } from "./probabilidad-dibujo";
import { cells, checkDosCaras, COINS3 } from "./probabilidad";

export { checkDosCaras };

type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < 8) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

/** Los 8 resultados de tres monedas, en dos columnas de cuatro. */
function ThreeCoins({ on, color = C.point, onTap }: { on: number[]; color?: string; onTap?: (i: number) => void }) {
  // Orden: de CCC a XXX.
  const order = [7, 6, 5, 3, 4, 2, 1, 0];
  return (
    <g>
      {order.map((idx, k) => {
        const x = 70 + Math.floor(k / 4) * 200;
        const y = 50 + (k % 4) * 64;
        const lit = on.includes(idx);
        const row = (
          <g>
            <rect x={x - 12} y={y - 26} width={170} height={52} rx={10} fill={lit ? `${color}2a` : "#fffef7"} stroke={lit ? color : "#c9d3e0"} strokeWidth={lit ? 2 : 1} />
            {COINS3[idx]!.map((b, j) => (
              <Coin key={j} x={x + 20 + j * 50} y={y} r={18} side={b ? "C" : "X"} />
            ))}
          </g>
        );
        const name = COINS3[idx]!.map((b) => (b ? "C" : "X")).join("");
        return onTap ? (
          <Tap key={idx} label={`Resultado ${name}`} pressed={lit} onTap={() => onTap(idx)}>
            {row}
          </Tap>
        ) : (
          <g key={idx} pointerEvents="none">
            {row}
          </g>
        );
      })}
    </g>
  );
}

export default function A109ProbIndependientes() {
  const [state, setState] = useNotebookState("n4a-109", INITIAL, validate);
  const result = state.checked ? checkDosCaras(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Se multiplican",
      beats: 3,
      tutor: {
        say: ["Si las experiencias son independientes, la probabilidad de que pasen las dos cosas es el producto."],
        doubts: [{ id: "por-que", label: "¿Por qué se multiplica?", message: "En la tabla de dos dados, «3 en el rojo» es 1 fila de 6 y «5 en el verde», 1 columna de 6: se cruzan en 1 casilla de 36." }],
      },
    },
    {
      title: "Sucesos con varios casos",
      beats: 3,
      tutor: {
        say: ["También vale con sucesos de varios casos: se multiplican sus probabilidades."],
        doubts: [{ id: "rectangulo", label: "¿Qué forma tiene en la tabla?", message: "Un rectángulo (o varios trozos): las filas de un suceso cruzadas con las columnas del otro." }],
      },
    },
    {
      title: "Tres monedas y el contrario",
      beats: 3,
      tutor: {
        say: ["Con tres monedas hay 2 · 2 · 2 = 8 resultados. «Alguna cara» es lo contrario de «ninguna cara»."],
        doubts: [{ id: "cinco", label: "¿Y con cinco monedas?", message: "P[cinco caras] = (1/2)⁵ = 1/32, y P[alguna cruz] = 1 − 1/32 = 31/32." }],
      },
    },
    {
      title: "Reto: exactamente dos caras",
      done: solved,
      tutor: {
        say: ["Pulsa los resultados de tres monedas en los que salen exactamente dos caras."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si hay dos caras, hay una cruz. ¿En cuántos sitios puede estar la cruz?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-109" title="Experiencias independientes" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P[S₁ y S₂] = P[S₁] · P[S₂]">Se multiplican</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dado rojo y dado verde: «3 en el rojo y 5 en el verde».</p>
                  <Reveal at={0} beat={beat}>
                    <p>«3 en el rojo» es una fila: 6 de 36, P = 1/6.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>«5 en el verde» es una columna. Las dos se cruzan en una casilla:</p>
                    <Formula tex="P = \dfrac{1}{6} \cdot \dfrac{1}{6} = \dfrac{1}{36}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[S_1 \text{ y } S_2] = P[S_1] \cdot P[S_2]" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fila del 3 rojo y columna del 5 verde">
                    <DiceGrid on={beat === 0 ? cells((r) => r === 3) : cells((r, v) => r === 3 && v === 5)} color={beat === 0 ? C.derivative : C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · sucesos compuestos">Sucesos con varios casos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">«Par en el rojo y mayor que 2 en el verde».</p>
                  <Reveal at={0} beat={beat}>
                    <p>Par en el rojo: 3 filas de 6, P = 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Mayor que 2 en el verde: 4 columnas de 6, P = 2/3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P = \dfrac{1}{2} \cdot \dfrac{2}{3} = \dfrac{1}{3} = \dfrac{12}{36}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Casillas de par en el rojo y mayor que 2 en el verde">
                    <DiceGrid
                      on={beat === 0 ? cells((r) => r % 2 === 0) : beat === 1 ? cells((_, v) => v > 2) : cells((r, v) => r % 2 === 0 && v > 2)}
                      color={beat === 2 ? C.point : beat === 0 ? C.derivative : C.tangent}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres monedas">Tres monedas y el contrario</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se lanzan tres monedas.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P[\text{tres caras}] = \tfrac{1}{2} \cdot \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{1}{8}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{ninguna cara}] = \tfrac{1}{8}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[\text{alguna cara}] = 1 - \tfrac{1}{8} = \tfrac{7}{8}" />
                    <Note tone="green">«Alguna» significa «al menos una»: su contrario es «ninguna».</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los ocho resultados de tres monedas">
                    <ThreeCoins on={beat === 0 ? [7] : beat === 1 ? [0] : [1, 2, 3, 4, 5, 6, 7]} color={beat === 1 ? C.derivative : C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Exactamente dos caras</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa los resultados de tres monedas en los que salen <strong>exactamente dos caras</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar los resultados con exactamente dos caras" data-notebook-interactive="true">
                  <ThreeCoins on={state.marked} color={solved ? C.tangent : C.point} onTap={(i) => setState((s) => ({ marked: toggle(s.marked, i), checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
