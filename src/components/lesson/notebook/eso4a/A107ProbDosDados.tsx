"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { DiceGrid, toggle } from "./probabilidad-dibujo";
import { cells, checkDiferencia } from "./probabilidad";

export { checkDiferencia };

type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < 36) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

export default function A107ProbDosDados() {
  const [state, setState] = useNotebookState("n4a-107", INITIAL, validate);
  const result = state.checked ? checkDiferencia(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "36 casos igual de probables",
      beats: 3,
      tutor: {
        say: ["Con dos dados, cada pareja (rojo, verde) es un caso. Hay 6 · 6 = 36, todos con probabilidad 1/36."],
        doubts: [{ id: "orden", label: "¿(2, 5) y (5, 2) son el mismo caso?", message: "No: en uno el rojo saca 2 y en el otro saca 5. Por eso se distinguen los colores." }],
      },
    },
    {
      title: "La diferencia",
      beats: 3,
      tutor: {
        say: ["Se escribe en cada casilla la operación que interesa y se cuentan las casillas con cada valor."],
        doubts: [{ id: "signo", label: "¿La diferencia puede ser negativa?", message: "Se toma la mayor menos la menor: siempre va de 0 a 5." }],
      },
    },
    {
      title: "La menor puntuación",
      beats: 3,
      tutor: {
        say: ["La tabla de la menor puntuación tiene forma de escuadras: 11 unos, 9 doses, 7 treses…"],
        doubts: [{ id: "contrario", label: "¿Hay un atajo?", message: "«Menor que 4» es el contrario de «menor ≥ 4», que tiene 5 + 3 + 1 = 9 casos." }],
      },
    },
    {
      title: "Reto: diferencia mayor que 3",
      done: solved,
      tutor: {
        say: ["Marca en la tabla las casillas en las que la diferencia de los dados es mayor que 3."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Diferencia 4: (1, 5), (2, 6) y al revés. Diferencia 5: (1, 6) y al revés." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-107" title="Dos dados: espacio muestral" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · espacio muestral">36 casos igual de probables</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se lanzan un dado rojo y uno verde y se suman los puntos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La tabla tiene 36 casillas, una por cada pareja de resultados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma 7 sale en 6 casillas, en diagonal:</p>
                    <Formula tex="P[\text{suma } 7] = \dfrac{6}{36} = \dfrac{1}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Las sumas no son igual de probables: el 2 sale en 1 casilla y el 7 en 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de sumas de dos dados">
                    <DiceGrid text={(r, v) => String(r + v)} on={beat >= 1 ? cells((r, v) => r + v === 7) : []} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · otra operación">La diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ahora se anota la diferencia: mayor menos menor.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La diagonal principal tiene diferencia 0.</p>
                    <Formula tex="P[\text{diferencia } 0] = \dfrac{6}{36} = \dfrac{1}{6}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Diferencia 1: las dos diagonales vecinas, 10 casillas.</p>
                    <Formula tex="P[\text{diferencia } 1] = \dfrac{10}{36} = \dfrac{5}{18}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cada valor de la diferencia forma un par de diagonales paralelas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de diferencias de dos dados">
                    <DiceGrid
                      text={(r, v) => String(Math.abs(r - v))}
                      on={beat === 0 ? cells((r, v) => r === v) : cells((r, v) => Math.abs(r - v) === 1)}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el contrario">La menor puntuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se anota la menor de las dos puntuaciones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El 1 sale en 11 casillas; el 2, en 9; el 3, en 7…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{menor} < 4] = \dfrac{11 + 9 + 7}{36} = \dfrac{27}{36} = \dfrac{3}{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="1 - P[\text{menor} \ge 4] = 1 - \dfrac{9}{36} = \dfrac{3}{4}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de la menor puntuación">
                    <DiceGrid
                      text={(r, v) => String(Math.min(r, v))}
                      on={beat >= 2 ? cells((r, v) => Math.min(r, v) >= 4) : beat >= 1 ? cells((r, v) => Math.min(r, v) < 4) : cells((r, v) => Math.min(r, v) === 1)}
                      color={beat >= 2 ? C.derivative : C.point}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Diferencia mayor que 3</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa las casillas del suceso <strong>«la diferencia de los dos dados es mayor que 3»</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar las casillas con diferencia mayor que 3" data-notebook-interactive="true">
                  <DiceGrid on={state.marked} color={solved ? C.tangent : C.point} onTap={(i) => setState((s) => ({ marked: toggle(s.marked, i), checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
