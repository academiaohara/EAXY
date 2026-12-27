"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreY, Curva, Grafica, Punto, Recta, Rotulo, Segmento } from "./grafica";
import { L08_DOUBTS } from "./tema1-dudas";
import { L8, checkL8, inversaL8, pendienteL8 } from "./tema1";

/** Cálculo · Tema 1 · 8. Reglas de derivación: cadena, inversa y diferencial. */

type State = { y: number; checked: boolean };
const INITIAL: State = { y: L8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const y = typeof s.y === "number" && s.y >= L8.yMin && s.y <= L8.yMax ? s.y : L8.initial;
  return { y, checked: s.checked === true };
};

function CadenaFigure({ beat }: { beat: number }) {
  // Tres engranajes: x mueve u = f(x) y u mueve y = g(u). Cada uno multiplica la velocidad por su derivada.
  const gear = (cx: number, r: number, color: string, label: string, sub: string) => (
    <g>
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6;
        return (
          <rect
            key={k}
            x={cx - 5}
            y={150 - r - 8}
            width={10}
            height={12}
            rx={2}
            fill={color}
            opacity={0.75}
            transform={`rotate(${(a * 180) / Math.PI} ${cx} 150)`}
          />
        );
      })}
      <circle cx={cx} cy={150} r={r} fill="#fffef7" stroke={color} strokeWidth={2.4} />
      <circle cx={cx} cy={150} r={6} fill={color} />
      <text x={cx} y={150 + r + 30} textAnchor="middle" fontSize={15} fontWeight={700} fill={color}>
        {label}
      </text>
      <text x={cx} y={150 + r + 48} textAnchor="middle" fontSize={12} fill={CAL.muted}>
        {sub}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla de la cadena como engranajes">
      {gear(80, 42, CAL.f, "x", "variable")}
      {gear(225, 52, CAL.g, "u = f(x)", "du/dx = f′(x)")}
      {beat >= 1 && gear(385, 44, CAL.ok, "y = g(u)", "dy/du = g′(u)")}
      {beat >= 1 && (
        <Lectura x={110} y={14} w={260} lines={["dy/dx = dy/du · du/dx", "las velocidades se multiplican"]} tone="ok" />
      )}
    </svg>
  );
}

function InversaFigure({ beat }: { beat: number }) {
  const f = L8.f;
  return (
    <Grafica label="La tangente de la inversa es la simétrica de la tangente de f" vista={{ xMin: -0.5, xMax: 3.5, yMin: -0.5, yMax: 3.5 }}>
      {(e) => (
        <>
          <Recta e={e} x0={0} y0={0} m={1} color={CAL.muted} dashed width={1.2} />
          <Curva e={e} f={f} />
          <Punto e={e} x={1} y={2} color={CAL.f} />
          <Rotulo e={e} x={1.2} y={3.2} color={CAL.f}>
            f(x) = x³ + x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={1} y0={2} m={4} color={CAL.f} dashed width={1.8} />
              <Rotulo e={e} x={1} y={2} dx={-10} dy={4} color={CAL.f} anchor="end">
                pendiente 4
              </Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Curva e={e} f={(x) => (x >= -0.5 ? inversaL8(x) : NaN)} color={CAL.g} />
              <Segmento e={e} a={[1, 2]} b={[2, 1]} color={CAL.p} dashed />
              <Recta e={e} x0={2} y0={1} m={0.25} color={CAL.g} dashed width={1.8} />
              <Punto e={e} x={2} y={1} color={CAL.g} />
              <Rotulo e={e} x={2.4} y={1.1} dy={18} color={CAL.g} anchor="start">
                pendiente 1/4
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function DiferencialFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.5 * x * x;
  const x0 = 1;
  const dx = 1.2;
  return (
    <Grafica
      label="La diferencial dy frente al incremento Δy"
      vista={{ xMin: -0.3, xMax: 3, yMin: -0.3, yMax: 3 }}
      xMarcas={[{ v: x0, label: "x₀" }, { v: x0 + dx, label: "x₀ + dx" }]}
      yMarcas={[]}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} />
          <Recta e={e} x0={x0} y0={f(x0)} m={x0} color={CAL.ok} />
          <Punto e={e} x={x0} y={f(x0)} color={CAL.f} />
          <Segmento e={e} a={[x0, f(x0)]} b={[x0 + dx, f(x0)]} color={CAL.muted} dashed />
          {beat >= 0 && (
            <>
              <Segmento e={e} a={[x0 + dx, f(x0)]} b={[x0 + dx, f(x0) + x0 * dx]} color={CAL.ok} width={3.5} />
              <Rotulo e={e} x={x0 + dx} y={f(x0) + 0.6} dx={10} color={CAL.ok} anchor="start" bold>
                dy
              </Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[x0 + dx + 0.12, f(x0)]} b={[x0 + dx + 0.12, f(x0 + dx)]} color={CAL.g} width={3.5} />
              <Punto e={e} x={x0 + dx} y={f(x0 + dx)} color={CAL.g} />
              <Rotulo e={e} x={x0 + dx + 0.12} y={f(x0 + dx) - 0.3} dx={10} color={CAL.g} anchor="start" bold>
                Δy
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ y, solved, onChange }: { y: number; solved: boolean; onChange: (y: number) => void }) {
  const m = pendienteL8(y);
  return (
    <Grafica
      label="Reto: tangente a la inversa de x³ + x en el punto (2; 1)"
      vista={{ xMin: -0.5, xMax: 4.5, yMin: -0.5, yMax: 3.5 }}
      interactive
      overlay={() => <Lectura x={292} y={262} w={170} lines={[`pendiente ${n(m, 3)}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Recta e={e} x0={0} y0={0} m={1} color={CAL.muted} dashed width={1.2} />
          <Curva e={e} f={L8.f} color={CAL.muted} width={1.6} />
          <Rotulo e={e} x={1.15} y={3.2} color={CAL.muted}>
            x³ + x
          </Rotulo>
          <Curva e={e} f={(x) => inversaL8(x)} />
          <Rotulo e={e} x={4.1} y={inversaL8(4.1)} dy={-10} color={CAL.f}>
            f⁻¹
          </Rotulo>
          <Recta e={e} x0={2} y0={1} m={m} color={solved ? CAL.ok : CAL.g} />
          <Punto e={e} x={2} y={1} color={CAL.f} />
          <ArrastreY
            e={e}
            x={L8.handleX}
            y={y}
            label={`Altura de la recta en x = 4: ${n(y, 2)}`}
            min={L8.yMin}
            max={L8.yMax}
            paso={L8.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L08Reglas() {
  const [state, setState] = useNotebookState("cal1-08", INITIAL, validate);
  const result = state.checked ? checkL8(state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Regla de la cadena", beats: 2, tutor: { doubts: L08_DOUBTS[0] } },
    { title: "Derivada de la función inversa", beats: 3, tutor: { doubts: L08_DOUBTS[1] } },
    { title: "La diferencial", beats: 2, tutor: { doubts: L08_DOUBTS[2] } },
    { title: "Cómo se calcula: la derivada de una inversa", tutor: { doubts: L08_DOUBTS[3] } },
    { title: "Reto: la tangente de la inversa", done: solved, tutor: { doubts: L08_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-08" title="Reglas de derivación, inversa y diferencial" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; derivar una función dentro de otra">Regla de la cadena</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las reglas de la suma, el producto y el cociente se dan por sabidas. La importante es la de la composición: si u = f(x) cambia f′(x) veces más deprisa que x…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…e y = g(u) cambia g′(u) veces más deprisa que u, entonces y cambia el producto de las dos veces más deprisa que x:</p>
                    <Formula tex={String.raw`(g \circ f)'(x) = g'\big(f(x)\big)\,f'(x)`} />
                    <Note tone="red">La derivada de fuera se evalúa en f(x), no en x: es el error más frecuente.</Note>
                  </Reveal>
                </div>
                <div>
                  <CadenaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la pendiente al reflejar en y = x">Derivada de la función inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La gráfica de f⁻¹ es la de f reflejada en y = x. El punto (1; 2) de f pasa a (2; 1).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tangente también se refleja: lo que avanzaba en horizontal ahora avanza en vertical…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>…así que la pendiente se invierte:</p>
                    <Formula tex={String.raw`(f^{-1})'(y_0) = \frac{1}{f'(x_0)},\quad y_0 = f(x_0),\ f'(x_0) \ne 0`} />
                    <p>De ahí salen las de los arcos: <M tex={String.raw`(\arctan x)' = \frac{1}{1 + x^2}`} />, <M tex={String.raw`(\operatorname{arcsen} x)' = \frac{1}{\sqrt{1 - x^2}}`} />.</p>
                  </Reveal>
                </div>
                <div>
                  <InversaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; aproximar un incremento con la tangente">La diferencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>diferencial</strong> de f en x₀ es lo que sube la tangente al avanzar dx:</p>
                    <Formula tex={String.raw`dy = f'(x_0)\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lo que sube de verdad la función es Δy. Para dx pequeño, Δy ≈ dy, y el error se hace pequeño más deprisa que dx.</p>
                    <Formula tex={String.raw`f(x_0 + dx) \approx f(x_0) + f'(x_0)\,dx`} />
                    <Note tone="blue">Es la aproximación lineal: el polinomio de Taylor de grado 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <DiferencialFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la derivada de una inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la derivada de f⁻¹ en un punto y₀ sin conocer la fórmula de la inversa.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-08-calculo"
                  steps={[
                    { tex: String.raw`f(x_0) = y_0`, reason: "Buscamos el x₀ que f lleva a y₀ (a menudo, a ojo o por tanteo)." },
                    { tex: String.raw`f'(x_0)`, reason: "Derivamos f, que sí conocemos, y evaluamos en x₀." },
                    { tex: String.raw`f'(x_0) \ne 0`, reason: "Comprobamos que no se anula: si fuera 0, la inversa tendría tangente vertical." },
                    { tex: String.raw`(f^{-1})'(y_0) = \frac{1}{f'(x_0)}`, reason: "La derivada de la inversa es la inversa de la derivada." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la tangente de la inversa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La curva azul es la inversa de <M tex="f(x) = x^3 + x" />. Gira la recta que pasa por (2; 1) hasta que sea su tangente.</p>
                <p className="nb-caption">Arrastra el punto de la recta en x = 4. La curva gris es f.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure y={state.y} solved={solved} onChange={(y) => setState({ y, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
