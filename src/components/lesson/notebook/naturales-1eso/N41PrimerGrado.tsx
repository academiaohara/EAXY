"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Scale, solvedValue, type Eq } from "./balanza";
import { BalanceReto, validBalance, type BalanceState } from "./BalanceReto";

/** Reto: 4x + 1 = x + 10. */
export const START: Eq = { l: { x: 4, u: 1 }, r: { x: 1, u: 10 } };
const INITIAL: BalanceState = { eq: START, steps: [], wrong: null };

export default function N41PrimerGrado() {
  const [state, setState] = useNotebookState("n1e-41", INITIAL, (raw) => validBalance(raw, START));
  const done = solvedValue(state.eq) === 3;

  const pages: NotebookPage[] = [
    {
      title: "Reducir y transponer",
      beats: 3,
      tutor: {
        say: ["Se reduce cada miembro y se pasan las x a un lado y los números al otro, hasta dejar la x sola."],
        doubts: [
          {
            id: "equivalente",
            label: "¿Qué es una ecuación equivalente?",
            message: "Otra ecuación con la misma solución, más sencilla.",
          },
        ],
      },
    },
    {
      title: "Comprobar la solución",
      beats: 2,
      tutor: {
        say: ["Se sustituye en la ecuación original, no en una de las reducidas."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué en la original?",
            message: "Así detectas también los errores de los pasos intermedios.",
          },
        ],
      },
    },
    {
      title: "La x en los dos miembros",
      beats: 3,
      tutor: {
        say: ["Si hay cajas en los dos platos, se quitan las mismas de cada uno."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Y si la solución no es entera?",
            message: "Puede ser una fracción, como x = 1/3. Se deja simplificada.",
          },
        ],
      },
    },
    {
      title: "Reto: cajas en los dos platos",
      done,
      tutor: {
        say: ["4x + 1 = x + 10. Haz la misma operación en los dos platos hasta dejar una caja sola."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Primero quita una caja de cada plato. Después, las pesas que sobran junto a las cajas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-41"
      title="Ecuaciones de primer grado"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · paso a paso">Reducir y transponer</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3x + 2x − 4 = 11</p>
                  {[
                    [String.raw`5x - 4 = 11`, "Se reduce: 3x + 2x = 5x."],
                    [String.raw`5x = 11 + 4 = 15`, "Lo que resta pasa sumando."],
                    [String.raw`x = \frac{15}{5} = 3`, "Lo que multiplica pasa dividiendo."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza en cada paso">
                    <Scale
                      eq={
                        beat === 0
                          ? { l: { x: 5, u: 0 }, r: { x: 0, u: 11 } }
                          : beat === 1
                            ? { l: { x: 5, u: 0 }, r: { x: 0, u: 15 } }
                            : { l: { x: 1, u: 0 }, r: { x: 0, u: 3 } }
                      }
                      tilt={beat === 0 ? -0.55 : 0}
                    />
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Sin las 4 unidades que se restan, 5x pesa más que 11: hay que sumar 4 a la derecha."
                      : beat === 1
                        ? "Al pasar el −4 sumando, queda equilibrada: 5x = 15."
                        : "Al repartir en 5 grupos iguales: x = 3."}
                  </p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · sustituir">Comprobar la solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Es x = 3 solución de 3x + 2x − 4 = 11?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3 \cdot 3 + 2 \cdot 3 - 4 = 9 + 6 - 4 = 11" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El primer miembro da 11, igual que el segundo. Sí es solución.</p>
                    <Note tone="green">Comprueba en la ecuación de partida.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza con cajas de peso 3">
                    <Scale eq={{ l: { x: 5, u: 0 }, r: { x: 0, u: 15 } }} tilt={0} label="3" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const eqs: Eq[] = [
            { l: { x: 3, u: 2 }, r: { x: 0, u: 11 } },
            { l: { x: 3, u: 0 }, r: { x: 0, u: 9 } },
            { l: { x: 1, u: 0 }, r: { x: 0, u: 3 } },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · cajas a los dos lados">La x en los dos miembros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">5x + 2 = 2x + 11</p>
                  {[
                    [String.raw`3x + 2 = 11`, "Se quitan 2 cajas de cada plato."],
                    [String.raw`3x = 9`, "Se quitan 2 pesas de cada plato."],
                    [String.raw`x = 3`, "Se reparte en 3 grupos."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza de 5x + 2 = 2x + 11">
                    <Scale eq={eqs[Math.min(beat, 2)]!} tilt={0} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Cajas en los dos platos</PageHeading>
            <BalanceReto start={START} state={state} setState={setState} ops={["box", "cube", "divide"]} answer={3} />
          </>
        );
      }}
    </Notebook>
  );
}
