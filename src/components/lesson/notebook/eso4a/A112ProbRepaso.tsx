"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { DiceGrid, toggle } from "./probabilidad-dibujo";
import { cells, checkAlgun6 } from "./probabilidad";

export { checkAlgun6 };

type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < 36) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

export default function A112ProbRepaso() {
  const [state, setState] = useNotebookState("n4a-112", INITIAL, validate);
  const result = state.checked ? checkAlgun6(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué herramienta uso",
      beats: 3,
      tutor: {
        say: ["Dos dados: tabla de 36. Extracciones encadenadas: árbol. «Alguno»: el contrario."],
        doubts: [{ id: "varias", label: "¿Y si valen varias?", message: "Elige la que tenga menos casos que contar. Las dos dan el mismo resultado." }],
      },
    },
    {
      title: "Una baraja o dos",
      beats: 3,
      tutor: {
        say: ["Con dos barajas, las extracciones son independientes; con una, sin devolver, dependientes."],
        doubts: [{ id: "diferencia", label: "¿Cambia mucho?", message: "1/100 frente a 1/130: con una baraja es menos probable, porque el primer 7 ya no está." }],
      },
    },
    {
      title: "Uno mayor que el otro",
      beats: 3,
      tutor: {
        say: ["«Uno de los dados tiene más puntos que el otro» es lo contrario de «los dos sacan lo mismo»."],
        doubts: [{ id: "tabla", label: "¿Se ve en la tabla?", message: "Sí: todo menos la diagonal, 30 casillas de 36." }],
      },
    },
    {
      title: "Reto: un 6 en alguno",
      done: solved,
      tutor: {
        say: ["Marca en la tabla las casillas del suceso «sale un 6 en alguno de los dos dados»."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Toda la fila del 6 rojo y toda la columna del 6 verde. El (6, 6) es una sola casilla." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-112" title="Repaso de probabilidades" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Repaso · tabla de dos dados">Qué herramienta uso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">«Los dos dados sacan la misma puntuación».</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con dos dados se usa la tabla: son las casillas de la diagonal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{misma puntuación}] = \dfrac{6}{36} = \dfrac{1}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con un árbol también sale: salga lo que salga el rojo, el verde tiene que coincidir, 1/6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagonal de puntuaciones iguales">
                    <DiceGrid on={beat >= 0 ? cells((r, v) => r === v) : []} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Repaso · independientes y dependientes">Una baraja o dos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Probabilidad de sacar dos sietes (hay cuatro en cada baraja de 40).</p>
                  <Reveal at={0} beat={beat}>
                    <p>Una carta de cada una de dos barajas: independientes.</p>
                    <Formula tex="\tfrac{4}{40} \cdot \tfrac{4}{40} = \tfrac{1}{100}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos cartas de una sola baraja, sin devolver: dependientes.</p>
                    <Formula tex="\tfrac{4}{40} \cdot \tfrac{3}{39} = \tfrac{12}{1\,560} = \tfrac{1}{130}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: usar 4/40 dos veces con una sola baraja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una o dos barajas">
                    {[0, 1].map((k) => (
                      <g key={k} opacity={k === 1 && beat < 1 ? 0.15 : 1}>
                        <text x={k ? 360 : 120} y={60} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          {k ? "Una baraja" : "Dos barajas"}
                        </text>
                        {(k ? [0] : [0, 1]).map((d) =>
                          Array.from({ length: 5 }, (_, i) => (
                            <rect key={`${d}-${i}`} x={(k ? 330 : 70 + d * 70) + i * 3} y={90 - i * 3} width={56} height={84} rx={6} fill="#fffef7" stroke={C.ink} />
                          )),
                        )}
                        <text x={k ? 360 : 120} y={230} textAnchor="middle" fontSize={18} fontWeight={700} fill={k ? C.derivative : C.curve}>
                          {k ? "1/130" : "1/100"}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Repaso · el contrario">Uno mayor que el otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">«Uno de los dados tiene más puntos que el otro».</p>
                  <Reveal at={0} beat={beat}>
                    <p>Es lo contrario de «los dos sacan lo mismo» (1/6).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P = 1 - \tfrac{1}{6} = \tfrac{5}{6} = \tfrac{30}{36}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En la tabla: todas las casillas fuera de la diagonal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Casillas fuera de la diagonal">
                    <DiceGrid on={beat >= 1 ? cells((r, v) => r !== v) : cells((r, v) => r === v)} color={beat >= 1 ? C.point : C.derivative} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un 6 en alguno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa las casillas del suceso <strong>«sale un 6 en alguno de los dos dados»</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar las casillas con algún 6" data-notebook-interactive="true">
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
