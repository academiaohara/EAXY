"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { N_SCALE, checkE, eSeq, es } from "./sucesiones";

export { checkE };

type State = { i: number; checked: boolean };
const INITIAL: State = { i: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { i: Math.round(num(s.i, 2, 0, N_SCALE.length - 1)), checked: s.checked === true };
};

const X0 = 50,
  X1 = 430;
const xi = (i: number) => X0 + (i / (N_SCALE.length - 1)) * (X1 - X0);
const VY = (v: number) => 230 - (v - 2) * 240;

/** Valores de (1 + 1/n)ⁿ en la escala de n, con la recta y = e. */
function EChart({ upto, color, mark }: { upto: number; color: string; mark?: number }) {
  return (
    <g pointerEvents="none">
      <line x1={X0 - 10} x2={X1 + 10} y1={230} y2={230} stroke={C.ink} />
      <text x={X0 - 14} y={234} textAnchor="end" fontSize={10} fill={C.muted}>
        2
      </text>
      <line x1={X0 - 10} x2={X1 + 10} y1={VY(Math.E)} y2={VY(Math.E)} stroke={C.tangent} strokeDasharray="6 4" />
      <text x={X1 + 12} y={VY(Math.E) + 4} fontSize={12} fontWeight={700} fill={C.tangent}>
        e
      </text>
      {N_SCALE.map((n, i) => (
        <g key={n}>
          <text x={xi(i)} y={250} textAnchor="middle" fontSize={10} fill={C.muted}>
            {n}
          </text>
          {i <= upto && <circle cx={xi(i)} cy={VY(eSeq(n))} r={i === mark ? 7 : 4.5} fill={i === mark ? color : C.curve} />}
        </g>
      ))}
      <text x={240} y={268} textAnchor="middle" fontSize={11} fill={C.muted}>
        n (escala logarítmica)
      </text>
    </g>
  );
}

export default function S39NumeroE() {
  const [state, setState] = useNotebookState("n1b-39", INITIAL, validate);
  const n = N_SCALE[state.i]!;
  const result = state.checked ? checkE(n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Repartir el crecimiento en más ciclos",
      beats: 3,
      tutor: {
        say: ["1 € al 100 % anual da 2 €. Si el interés se reparte en más periodos y se capitaliza cada vez, se obtiene algo más… pero no sin límite."],
        doubts: [{ id: "infinito", label: "¿Con infinitos periodos sería infinito?", message: "No: el capital se acerca a e ≈ 2,718 €." }],
      },
    },
    {
      title: "Definición del número e",
      beats: 3,
      tutor: {
        say: ["e es el límite de (1 + 1/n)ⁿ. Es irracional, como π."],
        doubts: [{ id: "uno", label: "¿Por qué no es 1?", message: "La base se acerca a 1, pero el exponente crece a la vez. Las dos tendencias se compensan." }],
      },
    },
    {
      title: "Generalización",
      beats: 3,
      tutor: {
        say: ["Del mismo modo, (1 + k/n)ⁿ tiende a eᵏ."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "(1 + 2/n)ⁿ → e² ≈ 7,39." }],
      },
    },
    {
      title: "Reto: e con dos decimales",
      done: solved,
      tutor: {
        say: ["Mueve n por la escala hasta que (1 + 1/n)ⁿ, redondeado a centésimas, dé 2,72."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La sucesión crece muy despacio: hacen falta varios cientos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-39" title="El número e" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · capitalizar más veces">Repartir el crecimiento en más ciclos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1 € al 100 % durante un año:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Un periodo: 1 · 2 = 2 €.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos periodos del 50 %: 1,5² = 2,25 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Doce periodos: (1 + 1/12)¹² ≈ 2,61 €.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valores de (1 + 1/n)ⁿ">
                    <EChart upto={[0, 1, 4][Math.min(beat, 2)]!} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1 || page === 2)
          return (
            <>
              <PageHeading eyebrow={page === 1 ? "Explicar · definición" : "Explicar · más general"}>{page === 1 ? "Definición del número e" : "Generalización"}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 1 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="e = \lim_{n \to \infty} \left(1 + \tfrac{1}{n}\right)^n" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="e = 2{,}718281828\ldots" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">La sucesión es creciente y está acotada: por eso tiene límite.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\lim \left(1 + \tfrac{k}{n}\right)^n = e^k" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\lim \left(1 + \tfrac{2}{n}\right)^n = e^2 \approx 7{,}39" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\lim \left(1 - \tfrac{1}{n}\right)^n = e^{-1} \approx 0{,}37" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valores que se acercan a e">
                    <EChart upto={N_SCALE.length - 1} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const v = eSeq(n);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">e con dos decimales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mueve <strong>n</strong> por la escala hasta que (1 + 1/n)ⁿ, redondeado a centésimas, dé <strong>2,72</strong>.
                </p>
                <p>
                  (1 + 1/{n})<sup>{n}</sup> ≈ {es(v, 4)}
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: aproximar e" data-notebook-interactive="true">
                  <EChart upto={state.i} color={ink} mark={state.i} />
                  <DraggablePoint
                    x={xi(state.i)}
                    y={290}
                    label="Valor de n"
                    color={ink}
                    step={(X1 - X0) / (N_SCALE.length - 1)}
                    onMove={(mx) => setState(() => ({ i: Math.max(0, Math.min(N_SCALE.length - 1, Math.round(((mx - X0) / (X1 - X0)) * (N_SCALE.length - 1)))), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
