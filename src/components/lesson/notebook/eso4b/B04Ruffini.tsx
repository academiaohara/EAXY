"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, scale } from "../eso4a/estadistica-dibujo";
import { RuffiniTable } from "./RuffiniTable";
import { checkRuffiniSigno, P04, polyText, ruffini } from "./polinomios";

export { checkRuffiniSigno };

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 0, -4, 4)), checked: s.checked === true };
};

const P = [2, 0, 3, 1];

export default function B04Ruffini() {
  const [state, setState] = useNotebookState("n4b-04", INITIAL, validate);
  const result = state.checked ? checkRuffiniSigno(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dividir sin escribir las x",
      beats: 3,
      tutor: {
        say: ["Ruffini divide entre x − a usando solo los coeficientes: bajar, multiplicar por a y sumar."],
        doubts: [{ id: "cuando", label: "¿Vale para cualquier divisor?", message: "Solo para divisores de la forma x − a. Para otros, división larga." }],
      },
    },
    {
      title: "Leer el cociente y el resto",
      beats: 3,
      tutor: {
        say: ["La última casilla es el resto; las demás son los coeficientes del cociente, un grado menos."],
        doubts: [{ id: "grado", label: "¿Qué grado tiene el cociente?", message: "Uno menos que el dividendo: 2x³… da un cociente de grado 2." }],
      },
    },
    {
      title: "El signo de a",
      beats: 3,
      tutor: {
        say: ["El divisor se escribe siempre como x − a. Si es x + 4, entonces a = −4."],
        doubts: [{ id: "error", label: "¿Por qué tanto lío con el signo?", message: "Es el error más frecuente con Ruffini: con el signo cambiado, toda la tabla sale mal." }],
      },
    },
    {
      title: "Reto: dividir entre x + 2",
      done: solved,
      tutor: {
        say: ["Arrastra a sobre la recta hasta que la tabla divida 2x³ − 5x² + 3 entre x + 2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "x + 2 = x − (−2)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-04" title="Regla de Ruffini" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la tabla">Dividir sin escribir las x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(2x³ + 3x + 1) : (x − 1). Coeficientes 2, 0, 3, 1 (falta x²) y a = 1.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se baja el primer coeficiente: 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se multiplica por a y se suma a la columna siguiente: 2 · 1 = 2; 0 + 2 = 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y se repite: 2 · 1 = 2, 3 + 2 = 5; 5 · 1 = 5, 1 + 5 = 6.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de Ruffini de 2x³ + 3x + 1 entre x − 1">
                    <RuffiniTable c={P} a={1} upto={beat === 0 ? 1 : beat === 1 ? 2 : 4} y={100} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1) {
          const r = ruffini(P, 1);
          return (
            <>
              <PageHeading eyebrow="Explicar · resultado">Leer el cociente y el resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La fila de abajo es 2, 2, 5 | 6.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El cociente tiene un grado menos que el dividendo:</p>
                    <Formula tex={`c(x) = ${polyText(r.quotient).replace(/²/g, "^2")}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`r = ${r.rest}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2x^3 + 3x + 1 = (x - 1)(2x^2 + 2x + 5) + 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cociente y resto en la tabla de Ruffini">
                    <RuffiniTable c={P} a={1} y={100} />
                    {beat >= 0 && <rect x={124} y={170} width={202} height={34} rx={6} fill="none" stroke={C.curve} strokeWidth={2} />}
                    {beat >= 0 && (
                      <text x={225} y={232} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                        cociente
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={365} y={232} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                        resto
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · x + a">El signo de a</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Para dividir entre x + 4:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x + 4 = x - (-4) \;\Rightarrow\; a = -4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>(x² + 6x + 9) : (x + 4): la tabla con a = −4 da cociente x + 2 y resto 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Con a = 4 se estaría dividiendo entre x − 4: sale otro cociente y otro resto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini con a = −4">
                    <RuffiniTable c={[1, 6, 9]} a={beat >= 2 ? 4 : -4} upto={beat >= 1 ? 3 : 1} y={100} x={110} />
                  </svg>
                </div>
              </div>
            </>
          );

        const s = scale(-4, 4, 80, 400);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dividir entre x + 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>a</strong> sobre la recta para que la tabla divida <strong>2x³ − 5x² + 3</strong> entre <strong>x + 2</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir a para dividir entre x + 2" data-notebook-interactive="true">
                  <RuffiniTable c={P04} a={state.a} y={40} x={60} highlightRest={false} />
                  <Axis s={s} y={270} />
                  <text x={s.sx(state.a)} y={240} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink} pointerEvents="none">
                    a
                  </text>
                  <AxisHandle s={s} y={270} value={state.a} label="Valor de a" color={ink} onChange={(a) => setState(() => ({ a, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
