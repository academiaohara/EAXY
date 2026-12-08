"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Scale, solvedValue, type Eq } from "./balanza";
import { BalanceReto, validBalance, type BalanceState } from "./BalanceReto";
import { FractionBar } from "./shared";

/** Reto: 2x + 3 = 11. */
export const START: Eq = { l: { x: 2, u: 3 }, r: { x: 0, u: 11 } };
const INITIAL: BalanceState = { eq: START, steps: [], wrong: null };

export default function N40TecnicasEcuaciones() {
  const [state, setState] = useNotebookState("n1e-40", INITIAL, (raw) => validBalance(raw, START));
  const done = solvedValue(state.eq) === 4;

  const pages: NotebookPage[] = [
    {
      title: "Lo que suma pasa restando",
      beats: 3,
      tutor: {
        say: ["Para deshacer una suma se resta lo mismo en los dos platos. La balanza sigue equilibrada."],
        doubts: [
          {
            id: "pasa",
            label: "¿Por qué «pasa al otro lado»?",
            message: "Es una forma de hablar: en realidad has quitado lo mismo de los dos miembros.",
          },
        ],
      },
    },
    {
      title: "Lo que multiplica pasa dividiendo",
      beats: 3,
      tutor: {
        say: ["Si tres cajas pesan 12, se reparte en tres grupos iguales: una caja pesa 4."],
        doubts: [
          {
            id: "cero",
            label: "¿Y si es 0 · x?",
            message: "0 · x = 6 no tiene solución; 0 · x = 0 tiene infinitas.",
          },
        ],
      },
    },
    {
      title: "Lo que divide pasa multiplicando",
      beats: 2,
      tutor: {
        say: ["Si x repartida en 4 partes da 3, x es cuatro veces 3."],
        doubts: [
          {
            id: "equivalentes",
            label: "¿Cambia la solución en cada paso?",
            message: "No: cada paso da una ecuación equivalente, con la misma solución.",
          },
        ],
      },
    },
    {
      title: "Reto: deja la x sola",
      done,
      tutor: {
        say: ["Haz la misma operación en los dos platos hasta que quede una caja sola."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Primero quita las pesas que acompañan a las cajas. Después reparte.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-40"
      title="Primeras técnicas de resolución"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const eq: Eq = beat === 0 ? { l: { x: 1, u: 3 }, r: { x: 0, u: 8 } } : { l: { x: 1, u: 0 }, r: { x: 0, u: 5 } };
          return (
            <>
              <PageHeading eyebrow="Explicar · x + a = b">Lo que suma pasa restando</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x + 3 = 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se quitan 3 pesas de cada plato:</p>
                    <Formula tex="x + 3 - 3 = 8 - 3 \quad\Rightarrow\quad x = 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Con x − a = b se hace al revés: se suma a en los dos miembros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza de x + 3 = 8">
                    <Scale eq={eq} tilt={0} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const eq: Eq = beat === 0 ? { l: { x: 3, u: 0 }, r: { x: 0, u: 12 } } : { l: { x: 1, u: 0 }, r: { x: 0, u: 4 } };
          return (
            <>
              <PageHeading eyebrow="Explicar · a · x = b">Lo que multiplica pasa dividiendo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3x = 12" />
                    <p>Tres cajas pesan lo mismo que 12 pesas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se reparte en tres grupos iguales en los dos platos:</p>
                    <Formula tex="\frac{3x}{3} = \frac{12}{3} \quad\Rightarrow\quad x = 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Se divide entre el número que multiplica a la x.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza de 3x = 12">
                    <Scale eq={eq} tilt={0} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · x : a = b">Lo que divide pasa multiplicando</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{x}{4} = 3" />
                    <p>x partido en 4 trozos iguales da 3 en cada trozo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = 3 \cdot 4 = 12" />
                    <Note tone="green">Se multiplican los dos miembros por 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="x partido en cuatro trozos de 3">
                    <FractionBar x={40} y={120} w={400} h={56} d={4} n={1} color={C.point} />
                    {[0, 1, 2, 3].map((k) => (
                      <text key={k} x={90 + k * 100} y={155} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.ink}>
                        {k === 0 || beat >= 1 ? "3" : ""}
                      </text>
                    ))}
                    <text x={240} y={106} textAnchor="middle" fontSize={18} fill={C.point}>
                      x
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={220} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.tangent}>
                        x = 12
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Deja la x sola</PageHeading>
            <BalanceReto start={START} state={state} setState={setState} ops={["cube", "divide"]} answer={4} />
          </>
        );
      }}
    </Notebook>
  );
}
