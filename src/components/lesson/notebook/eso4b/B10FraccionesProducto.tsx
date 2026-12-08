"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { checkCociente } from "./polinomios";

export { checkCociente };

const PAIRS = ["x − 1", "x"] as const;
type State = { flipped: boolean; crossed: string[]; checked: boolean };
const INITIAL: State = { flipped: false, crossed: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = Array.isArray(s.crossed) ? s.crossed.filter((v): v is string => (PAIRS as readonly string[]).includes(v as string)) : [];
  return { flipped: s.flipped === true, crossed: s.flipped === true ? [...new Set(c)] : [], checked: s.checked === true };
};

/** Un factor dibujado como ficha; tachado si `crossed`. */
function Chip({ x, y, text, crossed, color = C.ink }: { x: number; y: number; text: string; crossed: boolean; color?: string }) {
  const w = text.length * 11 + 22;
  return (
    <g>
      <rect x={x - w / 2} y={y - 22} width={w} height={34} rx={8} fill={crossed ? `${C.derivative}14` : "#fffef7"} stroke={crossed ? C.derivative : color} />
      <text x={x} y={y + 2} textAnchor="middle" fontSize={18} fontFamily="Georgia, serif" fill={crossed ? C.muted : color}>
        {text}
      </text>
      {crossed && <line x1={x - w / 2 + 4} x2={x + w / 2 - 4} y1={y + 8} y2={y - 18} stroke={C.derivative} strokeWidth={2.6} />}
    </g>
  );
}

export default function B10FraccionesProducto() {
  const [state, setState] = useNotebookState("n4b-10", INITIAL, validate);
  const result = state.checked ? checkCociente(state.flipped, state.crossed) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Producto",
      beats: 3,
      tutor: {
        say: ["Se multiplican numeradores entre sí y denominadores entre sí."],
        doubts: [{ id: "antes", label: "¿Opero o dejo indicado?", message: "Conviene dejarlo indicado y factorizado: así se ve qué se puede tachar." }],
      },
    },
    {
      title: "Cociente",
      beats: 3,
      tutor: {
        say: ["Dividir es multiplicar por la inversa: se da la vuelta a la segunda fracción."],
        doubts: [{ id: "cruz", label: "¿Es el producto cruzado?", message: "Es lo mismo: numerador de la 1.ª por denominador de la 2.ª, arriba; y al revés, abajo." }],
      },
    },
    {
      title: "Simplificar el resultado",
      beats: 3,
      tutor: {
        say: ["Antes de multiplicar, se factoriza todo y se tachan los factores repetidos arriba y abajo."],
        doubts: [{ id: "sumandos", label: "¿Puedo tachar la x de x + 2?", message: "No: dentro de x + 2 la x es un sumando. Solo se tachan factores completos." }],
      },
    },
    {
      title: "Reto: divide y simplifica",
      done: solved,
      tutor: {
        say: ["Pulsa la segunda fracción para darle la vuelta. Después pulsa los factores que se pueden tachar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "x² − 1 = (x − 1)(x + 1). Busca factores que estén arriba y abajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-10" title="Producto y cociente de fracciones algebraicas" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · producto">Producto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(2x − 7)/x · 3/(x + 1)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{(2x - 7) \cdot 3}{x \cdot (x + 1)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \dfrac{6x - 21}{x^2 + x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">No hay factores repetidos arriba y abajo: no se puede simplificar más.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Numeradores con numeradores y denominadores con denominadores">
                    <Chip x={150} y={110} text="2x − 7" crossed={false} color={C.curve} />
                    <Chip x={310} y={110} text="3" crossed={false} color={C.secant} />
                    <line x1={80} x2={380} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                    <Chip x={150} y={185} text="x" crossed={false} color={C.curve} />
                    <Chip x={310} y={185} text="x + 1" crossed={false} color={C.secant} />
                    {beat >= 0 && (
                      <>
                        <text x={230} y={115} textAnchor="middle" fontSize={22} fill={C.ink}>
                          ·
                        </text>
                        <text x={230} y={190} textAnchor="middle" fontSize={22} fill={C.ink}>
                          ·
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente">Cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x + 2)/x : (x − 3)/5</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se da la vuelta a la segunda fracción:</p>
                    <Formula tex="\dfrac{x + 2}{x} \cdot \dfrac{5}{x - 3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \dfrac{5(x + 2)}{x(x - 3)} = \dfrac{5x + 10}{x^2 - 3x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: dar la vuelta a la primera fracción. Siempre se invierte la que divide.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La segunda fracción se da la vuelta">
                    <Chip x={120} y={110} text="x + 2" crossed={false} color={C.curve} />
                    <line x1={70} x2={170} y1={135} y2={135} stroke={C.ink} strokeWidth={2} />
                    <Chip x={120} y={175} text="x" crossed={false} color={C.curve} />
                    <text x={230} y={150} textAnchor="middle" fontSize={26} fill={C.ink}>
                      {beat >= 0 ? "·" : ":"}
                    </text>
                    <Chip x={340} y={110} text={beat >= 0 ? "5" : "x − 3"} crossed={false} color={C.secant} />
                    <line x1={290} x2={390} y1={135} y2={135} stroke={C.ink} strokeWidth={2} />
                    <Chip x={340} y={175} text={beat >= 0 ? "x − 3" : "5"} crossed={false} color={C.secant} />
                    {beat >= 0 && (
                      <path d="M400,110 C430,120 430,165 400,175" fill="none" stroke={C.point} strokeWidth={2} />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tachar factores">Simplificar el resultado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x + 2)/(x² − 9) · (x + 3)/(x + 2)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se factoriza: x² − 9 = (x + 3)(x − 3).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>(x + 2) y (x + 3) están arriba y abajo: se tachan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \dfrac{1}{x - 3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factores tachados arriba y abajo">
                    <Chip x={160} y={110} text="x + 2" crossed={beat >= 1} color={C.curve} />
                    <Chip x={300} y={110} text="x + 3" crossed={beat >= 1} color={C.secant} />
                    <line x1={80} x2={400} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                    <Chip x={120} y={185} text="x + 3" crossed={beat >= 1} color={C.curve} />
                    <Chip x={225} y={185} text="x − 3" crossed={false} color={C.curve} />
                    <Chip x={330} y={185} text="x + 2" crossed={beat >= 1} color={C.secant} />
                  </svg>
                </div>
              </div>
            </>
          );

        const tapPair = (name: string) => () => setState((s) => ({ ...s, crossed: s.flipped ? toggle(s.crossed, name) : s.crossed, checked: false }));
        const cx = (n: string) => state.crossed.includes(n);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Divide y simplifica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Efectúa <strong>(x² − 1)/x : (x − 1)/x²</strong>. Pulsa la segunda fracción para darle la vuelta y después pulsa los factores que se tachan. (x² − 1 = (x − 1)(x + 1).)
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dividir y simplificar fracciones algebraicas" data-notebook-interactive="true">
                  {/* Primera fracción: (x − 1)(x + 1) / x */}
                  <Tap label="Factor x − 1 del numerador" pressed={cx("x − 1")} onTap={tapPair("x − 1")}>
                    <Chip x={70} y={110} text="x − 1" crossed={cx("x − 1")} color={C.curve} />
                  </Tap>
                  <Chip x={160} y={110} text="x + 1" crossed={false} color={C.curve} />
                  <line x1={20} x2={210} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                  <Tap label="Factor x del denominador" pressed={cx("x")} onTap={tapPair("x")}>
                    <Chip x={115} y={185} text="x" crossed={cx("x")} color={C.curve} />
                  </Tap>
                  <text x={240} y={150} textAnchor="middle" fontSize={28} fill={C.ink}>
                    {state.flipped ? "·" : ":"}
                  </text>
                  {/* Segunda fracción: (x − 1)/(x · x), o al revés si se ha invertido */}
                  <Tap label="Dar la vuelta a la segunda fracción" pressed={state.flipped} onTap={() => setState((s) => ({ flipped: !s.flipped, crossed: [], checked: false }))}>
                    <rect x={270} y={80} width={200} height={130} fill="transparent" />
                    {state.flipped ? (
                      <>
                        <Chip x={325} y={110} text="x" crossed={cx("x")} color={C.secant} />
                        <Chip x={405} y={110} text="x" crossed={false} color={C.secant} />
                        <line x1={280} x2={460} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                        <Chip x={365} y={185} text="x − 1" crossed={cx("x − 1")} color={C.secant} />
                      </>
                    ) : (
                      <>
                        <Chip x={365} y={110} text="x − 1" crossed={false} color={C.secant} />
                        <line x1={280} x2={460} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                        <Chip x={325} y={185} text="x" crossed={false} color={C.secant} />
                        <Chip x={405} y={185} text="x" crossed={false} color={C.secant} />
                      </>
                    )}
                  </Tap>
                  {solved && (
                    <text x={240} y={270} textAnchor="middle" fontSize={22} fontFamily="Georgia, serif" fill={C.tangent}>
                      = x(x + 1)
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
