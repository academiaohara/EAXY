"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkDivision, polyText } from "./polinomios";

export { checkDivision };

type State = { q: number; r: number; checked: boolean };
const INITIAL: State = { q: 0, r: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { q: Math.round(num(s.q, 0, -6, 6)), r: Math.round(num(s.r, 4, -4, 9)), checked: s.checked === true };
};

/** Esquema de la división larga, línea a línea (como en el cuaderno). */
function LongDivision({ rows, beat }: { rows: { text: string; at: number; color?: string; underline?: boolean; x?: number }[]; beat: number }) {
  return (
    <g fontFamily="Georgia, serif" fontSize={20} pointerEvents="none">
      <line x1={250} x2={250} y1={40} y2={110} stroke={C.ink} strokeWidth={1.6} />
      <line x1={250} x2={420} y1={75} y2={75} stroke={C.ink} strokeWidth={1.6} />
      <text x={262} y={64} fill={C.ink}>
        x − 2
      </text>
      {rows.map((r, i) =>
        beat >= r.at ? (
          <g key={i}>
            <text x={r.x ?? 40} y={64 + i * 42} fill={r.color ?? C.ink}>
              {r.text}
            </text>
            {r.underline && <line x1={40} x2={230} y1={74 + i * 42} y2={74 + i * 42} stroke={C.muted} />}
          </g>
        ) : null,
      )}
    </g>
  );
}

export default function B03Division() {
  const [state, setState] = useNotebookState("n4b-03", INITIAL, validate);
  const result = state.checked ? checkDivision(state.q, state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dividir paso a paso",
      beats: 3,
      tutor: {
        say: ["Se divide el primer término del dividendo entre el primero del divisor, se multiplica y se resta. Y se repite."],
        doubts: [{ id: "parar", label: "¿Cuándo se para?", message: "Cuando lo que queda tiene grado menor que el divisor: eso es el resto." }],
      },
    },
    {
      title: "La prueba de la división",
      beats: 3,
      tutor: {
        say: ["Dividendo = divisor · cociente + resto. Si no se cumple, la división está mal."],
        doubts: [{ id: "grafica", label: "¿Se ve en una gráfica?", message: "Sí: la curva de d · c + r coincide exactamente con la de D." }],
      },
    },
    {
      title: "Términos que faltan",
      beats: 3,
      tutor: {
        say: ["Antes de dividir se ordena de mayor a menor grado y se deja un 0 donde falte un término."],
        doubts: [{ id: "grado", label: "¿Qué grado tiene el cociente?", message: "El grado del dividendo menos el del divisor: 3 − 1 = 2." }],
      },
    },
    {
      title: "Reto: cociente y resto en la gráfica",
      done: solved,
      tutor: {
        say: ["Mueve Q (el cociente x + q) y R (el resto) hasta que la curva morada (x − 2)(x + q) + r coincida con D."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En x = 2 el divisor vale 0: allí la curva morada vale solo r. ¿Cuánto vale D(2)?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-03" title="División de polinomios" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · división larga">Dividir paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x² − 5x + 7) : (x − 2)</p>
                  <Reveal at={0} beat={beat}>
                    <p>x² : x = x. Se multiplica x · (x − 2) = x² − 2x y se resta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Queda −3x + 7. −3x : x = −3. Se multiplica −3 · (x − 2) = −3x + 6 y se resta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{cociente } x - 3 \qquad \text{resto } 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="División larga de x² − 5x + 7 entre x − 2">
                    <LongDivision
                      beat={beat}
                      rows={[
                        { text: "x² − 5x + 7", at: 0 },
                        { text: "−x² + 2x", at: 0, color: C.secant, underline: true },
                        { text: "−3x + 7", at: 1, x: 88 },
                        { text: "+3x − 6", at: 1, color: C.secant, underline: true, x: 88 },
                        { text: "1", at: 2, color: C.tangent, x: 170 },
                      ]}
                    />
                    {beat >= 0 && (
                      <text x={262} y={104} fontFamily="Georgia, serif" fontSize={20} fill={C.point}>
                        {beat >= 1 ? "x − 3" : "x"}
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
              <PageHeading eyebrow="Explicar · D = d · c + r">La prueba de la división</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se comprueba multiplicando:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(x - 2)(x - 3) = x^2 - 5x + 6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^2 - 5x + 6 + 1 = x^2 - 5x + 7 \quad\checkmark" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">En la gráfica: (x − 2)(x − 3) queda 1 por debajo de D en todas partes. Al sumar el resto, coinciden.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="D(x) y (x − 2)(x − 3)" xMin={-1} xMax={6} yMin={-2} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 5 * x + 7} color={C.curve} width={4} />
                        {beat >= 0 && <Curve plot={plot} f={(x) => (x - 2) * (x - 3) + (beat >= 1 ? 1 : 0)} color={C.point} />}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · huecos">Términos que faltan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x³ − 1) : (x − 1)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Faltan x² y x. Se escriben con coeficiente 0:</p>
                    <Formula tex="x^3 + 0x^2 + 0x - 1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así cada término queda en su columna al restar.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^3 - 1 = (x - 1)(x^2 + x + 1)" />
                    <Note tone="green">Resto 0: la división es exacta. El cociente tiene grado 3 − 1 = 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Columnas por grados con ceros en los huecos">
                    {["x³", "x²", "x", "1"].map((h, i) => (
                      <g key={h}>
                        <text x={90 + i * 90} y={90} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.muted}>
                          {h}
                        </text>
                        <rect x={55 + i * 90} y={110} width={70} height={50} rx={8} fill={(i === 1 || i === 2) && beat >= 0 ? `${C.secant}22` : "#fffef7"} stroke={C.ink} />
                        <text x={90 + i * 90} y={142} textAnchor="middle" fontSize={20} fontFamily="Georgia, serif" fill={C.ink}>
                          {["1", "0", "0", "−1"][i]}
                        </text>
                      </g>
                    ))}
                    {beat >= 2 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={18} fontFamily="Georgia, serif" fill={C.tangent}>
                        cociente x² + x + 1, resto 0
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Cociente y resto en la gráfica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La curva azul es D(x) = x² − 5x + 7. Mueve <strong>Q</strong> (corte de la recta c(x) = x + q) y <strong>R</strong> (el resto) hasta que (x − 2) · c(x) + r coincida con D.
                </p>
                <Formula tex={`(x - 2)\\,(${polyText([1, state.q])}) + ${state.r < 0 ? `(${polyText([state.r])})` : polyText([state.r])}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: D(x) = (x − 2)·c(x) + r" xMin={-1} xMax={6} yMin={-5} yMax={9}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 5 * x + 7} color={C.curve} width={4} />
                        <Curve plot={plot} f={(x) => x + state.q} color={C.tangent} width={1.8} />
                        <Curve plot={plot} f={(x) => (x - 2) * (x + state.q) + state.r} color={ink} width={2.4} />
                        <line x1={plot.x(2)} x2={plot.x(2)} y1={plot.top} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" />
                        <text x={plot.x(0) + 12} y={plot.y(state.q) + 18} fontSize={14} fontWeight={700} fill={C.tangent}>
                          Q
                        </text>
                        <text x={plot.x(2) + 12} y={plot.y(state.r) - 8} fontSize={14} fontWeight={700} fill={ink}>
                          R
                        </text>
                      </g>
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.q)}
                        label="Punto Q de la recta cociente"
                        color={C.tangent}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) => setState((s) => ({ ...s, q: Math.max(-5, Math.min(6, Math.round(plot.uny(my)))), checked: false }))}
                      />
                      <DraggablePoint
                        x={plot.x(2)}
                        y={plot.y(state.r)}
                        label="Punto R del resto"
                        color={ink}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) => setState((s) => ({ ...s, r: Math.max(-4, Math.min(9, Math.round(plot.uny(my)))), checked: false }))}
                      />
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
