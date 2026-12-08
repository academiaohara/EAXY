"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { RuffiniTable } from "../eso4b/RuffiniTable";
import { checkK, es, p18, polyText } from "./algebra";

export { checkK };

type State = { k: number; checked: boolean };
const INITIAL: State = { k: -3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: Math.round(num(s.k, -3, -6, 6)), checked: s.checked === true };
};

const LX0 = 60,
  LX1 = 420,
  LY = 270;
const UNIT = (LX1 - LX0) / 12;
const lx = (k: number) => LX0 + (k + 6) * UNIT;

export default function G18Ruffini() {
  const [state, setState] = useNotebookState("n1b-18", INITIAL, validate);
  const result = state.checked ? checkK(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ruffini: dividir entre x − a",
      beats: 3,
      tutor: {
        say: ["Para dividir entre x − a basta con los coeficientes: se baja el primero, se multiplica por a y se suma a la siguiente columna."],
        doubts: [{ id: "signo", label: "¿Qué pongo si divido entre x + 2?", message: "x + 2 = x − (−2): a la izquierda va −2." }],
      },
    },
    {
      title: "Teorema del resto",
      beats: 3,
      tutor: {
        say: ["El resto de dividir P(x) entre x − a es P(a). Se puede calcular sin hacer la división."],
        doubts: [{ id: "por-que", label: "¿Por qué?", message: "P(x) = (x − a)·c(x) + r. Al sustituir x = a, el primer sumando vale 0 y queda P(a) = r." }],
      },
    },
    {
      title: "Divisible entre x − a",
      beats: 3,
      tutor: {
        say: ["x − a divide a P exactamente cuando P(a) = 0. Esto permite ajustar un coeficiente desconocido."],
        doubts: [{ id: "raiz", label: "¿Es lo mismo que ser raíz?", message: "Sí: a es raíz de P si y solo si x − a es un factor de P." }],
      },
    },
    {
      title: "Reto: hacerlo divisible",
      done: solved,
      tutor: {
        say: ["Mueve k hasta que x³ + kx − 10 sea divisible entre x − 2. La tabla de Ruffini se rehace sola."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira la última casilla de la tabla: tiene que ser 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-18" title="Regla de Ruffini y teorema del resto" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ruffini">Ruffini: dividir entre x − a</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(3x³ − 4x² + x + 3) : (x + 2)</p>
                  <Reveal at={0} beat={beat}>
                    <p>A la izquierda, a = −2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Fila de abajo: 3, −10, 21 y −39.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="c(x) = 3x^2 - 10x + 21 \qquad r = -39" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de Ruffini con a = −2">
                    <RuffiniTable c={[3, -4, 1, 3]} a={-2} upto={beat === 0 ? 1 : 4} x={50} y={90} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · resto sin dividir">Teorema del resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Resto de (x³ − 2x² + x − 5) : (x − 2)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P(2) = 8 - 8 + 2 - 5 = -3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con Ruffini sale el mismo resto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El resto de dividir entre x − a es P(a).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de x³ − 2x² + x − 5 entre x − 2">
                    {beat >= 1 && <RuffiniTable c={[1, -2, 1, -5]} a={2} x={50} y={90} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · divisibilidad">Divisible entre x − a</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Para qué m es 2x² + mx − 6 divisible entre x + 3?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P(-3) = 18 - 3m - 6 = 12 - 3m" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="12 - 3m = 0 \;\Rightarrow\; m = 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2x^2 + 4x - 6 = (x + 3)(2x - 2)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de 2x² + 4x − 6 entre x + 3">
                    {beat >= 1 && <RuffiniTable c={[2, 4, -6]} a={-3} x={80} y={90} />}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Hacerlo divisible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  P(x) = {polyText(p18(state.k))}. Mueve <strong>k</strong> hasta que P sea divisible entre <strong>x − 2</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: k para que sea divisible entre x − 2" data-notebook-interactive="true">
                  <RuffiniTable c={p18(state.k)} a={2} x={40} y={40} w={80} />
                  <g pointerEvents="none">
                    <line x1={LX0 - 14} x2={LX1 + 14} y1={LY} y2={LY} stroke={C.ink} strokeWidth={1.4} />
                    {Array.from({ length: 13 }, (_, i) => i - 6).map((k) => (
                      <g key={k}>
                        <line x1={lx(k)} x2={lx(k)} y1={LY - 4} y2={LY + 4} stroke={C.ink} />
                        <text x={lx(k)} y={LY + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(k)}
                        </text>
                      </g>
                    ))}
                    <text x={LX0 - 20} y={LY + 4} textAnchor="end" fontSize={15} fontWeight={700} fill={ink}>
                      k
                    </text>
                  </g>
                  <DraggablePoint
                    x={lx(state.k)}
                    y={LY}
                    label="Valor de k"
                    color={ink}
                    step={UNIT}
                    onMove={(mx) => setState(() => ({ k: Math.max(-6, Math.min(6, Math.round((mx - LX0) / UNIT - 6))), checked: false }))}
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
