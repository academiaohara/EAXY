"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { ComplexPlane, ZHandle, ZPoint } from "./complejos-dibujo";
import { bin, checkRaicesCuadrado, mul, type Z } from "./complejos";

export { checkRaicesCuadrado };

type State = { p: Z; q: Z; checked: boolean };
const INITIAL: State = { p: [1, 1], q: [-1, 1], checked: false };
const zOf = (v: unknown, fb: Z): Z =>
  Array.isArray(v) && v.length === 2 ? [Math.round(num(v[0], fb[0], -5, 5)), Math.round(num(v[1], fb[1], -5, 5))] : fb;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: zOf(s.p, INITIAL.p), q: zOf(s.q, INITIAL.q), checked: s.checked === true };
};

const POWERS: [Z, string][] = [
  [[1, 0], "i⁰ = 1"],
  [[0, 1], "i¹ = i"],
  [[-1, 0], "i² = −1"],
  [[0, -1], "i³ = −i"],
];

export default function R08NumeroI() {
  const [state, setState] = useNotebookState("n1b-08", INITIAL, validate);
  const result = state.checked ? checkRaicesCuadrado(state.p, state.q) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una ecuación sin solución real",
      beats: 3,
      tutor: {
        say: ["x² + 1 = 0 no tiene solución real: ningún cuadrado real es negativo. Se inventa un número, i, con i² = −1."],
        doubts: [{ id: "inventar", label: "¿Se puede inventar un número?", message: "Igual que se inventaron los negativos para restar siempre: amplían los números sin contradicciones." }],
      },
    },
    {
      title: "Forma binómica",
      beats: 3,
      tutor: {
        say: ["Un complejo es a + bi: a es la parte real y b la parte imaginaria. Si b = 0, es un número real."],
        doubts: [{ id: "im", label: "¿La parte imaginaria incluye la i?", message: "No: en 3 − 5i, Im(z) = −5, sin la i." }],
      },
    },
    {
      title: "Las potencias de i se repiten",
      beats: 3,
      tutor: {
        say: ["Las potencias de i van 1, i, −1, −i y vuelven a empezar: se repiten de 4 en 4."],
        doubts: [{ id: "resto", label: "¿Cómo calculo i²³?", message: "Divide 23 entre 4: el resto es 3, así que i²³ = i³ = −i." }],
      },
    },
    {
      title: "Reto: x² + 4 = 0",
      done: solved,
      tutor: {
        say: ["Coloca en el plano complejo las dos soluciones de x² + 4 = 0. Al lado de cada punto se ve su cuadrado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "x² = −4 = 4 · (−1). ¿Qué número al cuadrado da 4? ¿Y cuál da −1?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-08" title="El número i y los complejos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un número nuevo">Una ecuación sin solución real</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x² + 1 = 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>x² = −1, y ningún número real al cuadrado es negativo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="i^2 = -1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las soluciones son x = i y x = −i. Fuera de la recta real: en el eje vertical.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="i y −i en el plano complejo">
                    <ComplexPlane>
                      {beat >= 2 && <ZPoint z={[0, 1]} name="i" color={C.point} />}
                      {beat >= 2 && <ZPoint z={[0, -1]} name="−i" color={C.point} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · a + bi">Forma binómica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">z = 3 − 5i</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{Re}(z) = 3 \qquad \operatorname{Im}(z) = -5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada complejo es un punto: la parte real en horizontal, la imaginaria en vertical.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Los reales son los complejos con b = 0: están en el eje horizontal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El complejo 3 − 5i en el plano">
                    <ComplexPlane>
                      {beat >= 1 && <ZPoint z={[3, -5]} name="3 − 5i" color={C.curve} />}
                      {beat >= 2 && [-4, -1, 2, 4].map((a) => <ZPoint key={a} z={[a, 0]} color={C.tangent} />)}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ciclo de 4">Las potencias de i se repiten</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="i^0 = 1,\; i^1 = i,\; i^2 = -1,\; i^3 = -i" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="i^4 = i^2 \cdot i^2 = (-1)(-1) = 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="i^{23} = i^{4 \cdot 5 + 3} = i^3 = -i" />
                    <Note tone="green">Multiplicar por i es girar 90° alrededor del origen.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de i girando de 90 en 90 grados">
                    <ComplexPlane>
                      {POWERS.map(([z, t], k) => (
                        <ZPoint key={t} z={[z[0] * 3, z[1] * 3]} name={t} color={k <= beat + 1 ? C.point : "#ccc"} vector dx={z[0] < 0 ? -8 : 8} />
                      ))}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const label = (z: Z) => `(${bin(z)})² = ${bin(mul(z, z))}`;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">x² + 4 = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los dos puntos hasta las <strong>dos soluciones</strong> de x² + 4 = 0.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: soluciones de x² + 4 = 0" data-notebook-interactive="true">
                  <ComplexPlane>
                    <ZPoint z={state.p} name={label(state.p)} color={ink} />
                    <ZPoint z={state.q} name={label(state.q)} color={C.secant} dx={-8} />
                    <ZHandle z={state.p} label="Solución 1" color={ink} onChange={(p) => setState((s) => ({ ...s, p, checked: false }))} />
                    <ZHandle z={state.q} label="Solución 2" color={C.secant} onChange={(q) => setState((s) => ({ ...s, q, checked: false }))} />
                  </ComplexPlane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
