"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { RULE_VALUES, checkRegla } from "./complejos";
import { es } from "./reales";

export { checkRegla };

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: RULE_VALUES.includes(s.v as number) ? (s.v as number) : 1, checked: s.checked === true };
};

// Regla de cálculo: de 1 a 10 en escala logarítmica, a lo largo de L píxeles.
const X0 = 40,
  L = 400;
const MARKS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10];
const lx = (v: number, offset = 0) => X0 + offset + Math.log10(v) * L;

/** Una regla con escala logarítmica; las marcas fuera del marco no se dibujan. */
function Rule({ y, offset = 0, color, flip = false, highlight }: { y: number; offset?: number; color: string; flip?: boolean; highlight?: number[] }) {
  return (
    <g pointerEvents="none">
      <rect x={X0 + offset - 6} y={flip ? y - 34 : y} width={L + 12} height={34} rx={4} fill={`${color}14`} stroke={color} />
      {MARKS.map((m) => {
        const x = lx(m, offset);
        if (x > 470) return null;
        const hi = highlight?.includes(m);
        return (
          <g key={m}>
            <line x1={x} x2={x} y1={y} y2={flip ? y - 12 : y + 12} stroke={hi ? C.secant : color} strokeWidth={hi ? 2.6 : 1.4} />
            <text x={x} y={flip ? y - 17 : y + 27} textAnchor="middle" fontSize={11} fontWeight={hi ? 700 : 400} fill={hi ? C.secant : color}>
              {es(m)}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export default function R15PropiedadesLog() {
  const [state, setState] = useNotebookState("n1b-15", INITIAL, validate);
  const result = state.checked ? checkRegla(state.v) : null;
  const solved = result?.ok === true;
  const offset = Math.log10(state.v) * L;
  const idx = RULE_VALUES.indexOf(state.v);
  const move = (k: number) => setState(() => ({ v: RULE_VALUES[Math.max(0, Math.min(RULE_VALUES.length - 1, idx + k))], checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Producto y cociente",
      beats: 3,
      tutor: {
        say: ["El logaritmo de un producto es la suma de los logaritmos; el de un cociente, la resta. Vienen de las propiedades de las potencias."],
        doubts: [{ id: "suma", label: "¿log (a + b) = log a + log b?", message: "No. No hay ninguna regla para el logaritmo de una suma." }],
      },
    },
    {
      title: "Potencia y raíz",
      beats: 3,
      tutor: {
        say: ["El exponente baja multiplicando: log aⁿ = n log a. Una raíz es un exponente fraccionario."],
        doubts: [{ id: "raiz", label: "¿Y log √a?", message: "√a = a^(1/2), así que log √a = ½ log a." }],
      },
    },
    {
      title: "Cambio de base",
      beats: 3,
      tutor: {
        say: ["Para calcular un logaritmo en cualquier base con la calculadora: log_a b = log b / log a."],
        doubts: [{ id: "ln", label: "¿Vale con ln?", message: "Sí: log_a b = ln b / ln a da el mismo resultado." }],
      },
    },
    {
      title: "Reto: la regla de cálculo",
      done: solved,
      tutor: {
        say: ["Las reglas miden logaritmos. Desliza la de arriba para sumar log 4 + log 2,5 y lee el producto en la de abajo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El 1 de la regla de arriba tiene que quedar encima del 4 de la de abajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-15" title="Propiedades de los logaritmos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · producto y cociente">Producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log_a (x \cdot y) = \log_a x + \log_a y" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log_a \dfrac{x}{y} = \log_a x - \log_a y" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\log 5 + \log 20 = \log 100 = 2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de 2 que se multiplican sumando exponentes">
                    <text x={240} y={120} textAnchor="middle" fontSize={26} fill={C.curve} fontFamily="Georgia, serif">
                      2³ · 2⁴ = 2⁷
                    </text>
                    {beat >= 0 && (
                      <text x={240} y={180} textAnchor="middle" fontSize={22} fill={C.point} fontFamily="Georgia, serif">
                        log₂ 8 + log₂ 16 = log₂ 128
                      </text>
                    )}
                    {beat >= 0 && (
                      <text x={240} y={220} textAnchor="middle" fontSize={22} fill={C.point} fontFamily="Georgia, serif">
                        3 + 4 = 7
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · exponentes">Potencia y raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log_a x^n = n \log_a x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log_a \sqrt[n]{x} = \dfrac{1}{n} \log_a x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\log 1000^2 = 2 \log 1000 = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El exponente baja multiplicando">
                    <text x={240} y={140} textAnchor="middle" fontSize={30} fill={C.curve} fontFamily="Georgia, serif">
                      log x³
                    </text>
                    {beat >= 0 && (
                      <>
                        <path d="M262,112 C300,90 300,190 200,200" fill="none" stroke={C.secant} strokeWidth={1.6} strokeDasharray="5 4" />
                        <text x={240} y={230} textAnchor="middle" fontSize={30} fill={C.point} fontFamily="Georgia, serif">
                          3 · log x
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · otra base">Cambio de base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\log_a b = \dfrac{\log b}{\log a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\log_2 10 = \dfrac{\log 10}{\log 2} = \dfrac{1}{0{,}3010\ldots} \approx 3{,}32" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Comprobación: 2³ = 8 y 2⁴ = 16, así que log₂ 10 está entre 3 y 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="10 entre 8 y 16">
                    <line x1={40} x2={440} y1={160} y2={160} stroke={C.ink} />
                    {[
                      [8, 3],
                      [10, 3.32],
                      [16, 4],
                    ].map(([v, e]) => (
                      <g key={v}>
                        <circle cx={40 + (e - 2.5) * 200} cy={160} r={5} fill={v === 10 ? C.point : C.curve} />
                        <text x={40 + (e - 2.5) * 200} y={145} textAnchor="middle" fontSize={13} fontWeight={700} fill={v === 10 ? C.point : C.curve}>
                          {`2^${es(e)}`}
                        </text>
                        <text x={40 + (e - 2.5) * 200} y={184} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {`= ${v}`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const read = state.v * 2.5;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La regla de cálculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Las dos reglas miden logaritmos. Desliza la de <strong>arriba</strong> para multiplicar <strong>4 · 2,5</strong>: su 2,5 tiene que señalar el resultado en la de abajo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: multiplicar con la regla de cálculo" data-notebook-interactive="true">
                  <defs>
                    <clipPath id="regla-r15">
                      <rect x={0} y={0} width={480} height={320} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#regla-r15)">
                    <Rule y={150} offset={offset} color={ink} flip highlight={[1, 2.5]} />
                    <Rule y={150} color={C.curve} />
                  </g>
                  {read <= 10 && (
                    <line x1={lx(2.5, offset)} x2={lx(2.5, offset)} y1={100} y2={210} stroke={C.secant} strokeDasharray="4 3" pointerEvents="none" />
                  )}
                  <line x1={X0} x2={lx(state.v)} y1={240} y2={240} stroke={C.point} strokeWidth={3} pointerEvents="none" />
                  <text x={(X0 + lx(state.v)) / 2} y={258} textAnchor="middle" fontSize={12} fill={C.point} pointerEvents="none">
                    {state.v === 1 ? "" : `log ${es(state.v)}`}
                  </text>
                  <text x={240} y={300} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink} pointerEvents="none">
                    {read <= 10 ? `Bajo el 2,5 se lee ${es(read)}` : "El 2,5 se sale de la regla"}
                  </text>
                  <g
                    onKeyDownCapture={(ev) => {
                      const k = ev.key === "ArrowRight" || ev.key === "ArrowUp" ? 1 : ev.key === "ArrowLeft" || ev.key === "ArrowDown" ? -1 : 0;
                      if (!k) return;
                      ev.preventDefault();
                      ev.stopPropagation();
                      move(k);
                    }}
                  >
                    <DraggablePoint
                      x={lx(1, offset)}
                      y={96}
                      label="Regla de arriba"
                      color={ink}
                      step={20}
                      onMove={(mx) => {
                        const target = (mx - X0) / L;
                        const best = RULE_VALUES.reduce((b, v) => (Math.abs(Math.log10(v) - target) < Math.abs(Math.log10(b) - target) ? v : b), 1);
                        setState(() => ({ v: best, checked: false }));
                      }}
                    />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
