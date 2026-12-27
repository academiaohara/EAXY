"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { ArrastreY, Curva, Grafica, Punto, Recta, Rotulo, Vertical } from "./grafica";
import { N01_DOUBTS } from "./tema2-dudas";
import { M1, checkM1, primitivaM1 } from "./tema2";

/** Cálculo · Tema 2 · 1. Primitiva e integral indefinida; linealidad e integrales inmediatas. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: M1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= M1.cMin && s.c <= M1.cMax ? s.c : M1.initial;
  return { c, checked: s.checked === true };
};

/** La pendiente de F en cada punto es la altura de f: F = sen x y f = cos x. */
function PendienteFigure({ beat }: { beat: number }) {
  const x0 = 1;
  return (
    <Grafica
      label="La primitiva sen x tiene en cada punto una pendiente igual a la altura de cos x"
      vista={{ xMin: -0.6, xMax: 4.4, yMin: -1.6, yMax: 1.8 }}
      xMarcas={[{ v: 1, label: "x₀" }, { v: Math.PI / 2, label: "π/2" }, { v: Math.PI, label: "π" }]}
      yMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={Math.cos} color={CAL.g} />
          <Curva e={e} f={Math.sin} />
          <Rotulo e={e} x={3.6} y={-0.62} color={CAL.f} bold>
            F(x) = sen x
          </Rotulo>
          <Rotulo e={e} x={3.7} y={-1.2} color={CAL.g} bold>
            f(x) = cos x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={x0} y0={Math.sin(x0)} m={Math.cos(x0)} color={CAL.ok} />
              <Punto e={e} x={x0} y={Math.sin(x0)} color={CAL.ok} />
              <Vertical e={e} x={x0} color={CAL.muted} />
              <Punto e={e} x={x0} y={Math.cos(x0)} color={CAL.g} />
              <Rotulo e={e} x={x0} y={Math.cos(x0)} dx={8} dy={16} anchor="start" color={CAL.g}>
                altura = pendiente
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Familia de primitivas de 2x: parábolas desplazadas en vertical. */
function FamiliaFigure({ beat }: { beat: number }) {
  const cs = beat >= 1 ? [-2, -1, 0, 1, 2] : [0];
  return (
    <Grafica
      label="Primitivas de 2x: parábolas x² + c desplazadas en vertical, todas con la misma pendiente en cada x"
      vista={{ xMin: -2.4, xMax: 2.4, yMin: -2.6, yMax: 5.2 }}
    >
      {(e) => (
        <>
          {cs.map((c) => (
            <Curva key={c} e={e} f={primitivaM1(c)} color={c === 0 ? CAL.f : CAL.p} width={c === 0 ? 2.8 : 1.8} opacity={c === 0 ? 1 : 0.7} />
          ))}
          {beat >= 1 &&
            cs.map((c) => <Recta key={`t${c}`} e={e} x0={1} y0={1 + c} m={2} color={CAL.ok} width={1} dashed />)}
          <Rotulo e={e} x={1.75} y={3.3} color={CAL.f} anchor="end" bold>
            x²
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Linealidad: la integral de 3x² + 2 se hace término a término. */
function LinealFigure({ beat }: { beat: number }) {
  const f = (x: number) => 3 * x * x + 2;
  const F = (x: number) => x ** 3 + 2 * x;
  return (
    <Grafica
      label="f(x) = 3x² + 2 y su primitiva x³ + 2x, que se obtiene sumando las primitivas de cada término"
      vista={{ xMin: -1.8, xMax: 1.8, yMin: -4.5, yMax: 7 }}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} color={CAL.g} />
          <Rotulo e={e} x={-1.3} y={6.2} color={CAL.g} bold>
            3x² + 2
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={F} />
              <Rotulo e={e} x={1.25} y={1.2} color={CAL.f} bold anchor="start">
                x³ + 2x
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const F = primitivaM1(c);
  const [px, py] = M1.punto;
  return (
    <Grafica
      label="Reto: primitiva de 2x que pasa por el punto (2; 1)"
      vista={{ xMin: -3, xMax: 3, yMin: -5.6, yMax: 8 }}
      interactive
      overlay={() => (
        <Lectura x={300} y={22} w={150} lines={[`F(x) = x² ${c < 0 ? "−" : "+"} ${n(Math.abs(c))}`, `F(2) = ${n(F(2))}`]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={F} color={solved ? CAL.ok : CAL.f} />
          <Punto e={e} x={px} y={py} color={CAL.bad} r={5.5} />
          <Rotulo e={e} x={px} y={py} dx={10} dy={-8} anchor="start" color={CAL.bad} bold>
            (2; 1)
          </Rotulo>
          <ArrastreY
            e={e}
            x={0}
            y={c}
            label={`Corte de la primitiva con el eje y: ${n(c)}`}
            min={M1.cMin}
            max={M1.cMax}
            paso={M1.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Grafica>
  );
}

export default function N01Primitivas() {
  const [state, setState] = useNotebookState("cal2-01", INITIAL, validate);
  const result = state.checked ? checkM1(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Primitiva de una función", beats: 2, tutor: { doubts: N01_DOUBTS[0] } },
    { title: "Integral indefinida: la familia + c", beats: 2, tutor: { doubts: N01_DOUBTS[1] } },
    { title: "Linealidad e inmediatas", beats: 2, tutor: { doubts: N01_DOUBTS[2] } },
    { title: "Cómo se calcula: la primitiva que pasa por un punto", tutor: { doubts: N01_DOUBTS[3] } },
    { title: "Reto: la primitiva por un punto", done: solved, tutor: { doubts: N01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-01" title="Primitivas e integral indefinida" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; derivar al revés">Primitiva de una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>F es una primitiva de f si su derivada es f en todo el dominio:</p>
                    <Formula tex={String.raw`F'(x) = f(x)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el dibujo: la pendiente de F en cada punto es la altura de f en ese punto. sen x es primitiva de cos x.</p>
                    <Note tone="blue">Buscar una primitiva es leer la tabla de derivadas de derecha a izquierda.</Note>
                  </Reveal>
                </div>
                <div>
                  <PendienteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una constante no cambia la pendiente">Integral indefinida: la familia + c</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si F es primitiva de f, también lo es F + c: la derivada de una constante es 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La integral indefinida es toda la familia. Son curvas iguales desplazadas en vertical, con la misma pendiente en cada x:</p>
                    <Formula tex={String.raw`\int 2x\,dx = x^2 + c,\quad c \in \mathbb{R}`} />
                    <Note tone="purple">En un intervalo no hay más primitivas que esas: dos primitivas tienen derivada igual y, por el valor medio, se diferencian en una constante.</Note>
                  </Reveal>
                </div>
                <div>
                  <FamiliaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; término a término">Linealidad e inmediatas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La integral de una suma es la suma de las integrales, y las constantes salen fuera:</p>
                    <Formula tex={String.raw`\int (k f + g) = k \int f + \int g`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con eso y las inmediatas se hacen muchas integrales:</p>
                    <Formula tex={String.raw`\int x^{n}\,dx = \frac{x^{n + 1}}{n + 1}\ (n \ne -1);\quad \int \frac{dx}{x} = \ln|x|`} />
                    <Formula tex={String.raw`\int e^{x}\,dx = e^{x};\quad \int \frac{dx}{1 + x^2} = \operatorname{arctg} x`} />
                    <Note tone="red">No hay regla para el producto: la integral de f · g no es el producto de integrales.</Note>
                  </Reveal>
                </div>
                <div>
                  <LinealFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la primitiva que pasa por un punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la primitiva de f que cumple F(x₀) = y₀: de toda la familia, la que pasa por ese punto.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-01-calculo"
                  steps={[
                    { tex: String.raw`F(x) = \int f(x)\,dx = G(x) + c`, reason: "Primero cualquier primitiva G, con su constante." },
                    { tex: String.raw`G(x_0) + c = y_0`, reason: "Se impone que pase por el punto." },
                    { tex: String.raw`c = y_0 - G(x_0)`, reason: "Se despeja la constante: solo una de la familia cumple la condición." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la primitiva por un punto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Entre las primitivas de <M tex="f(x) = 2x" />, coloca la que pasa por el punto (2; 1).
                </p>
                <p className="nb-caption">Arrastra el corte de la parábola con el eje y: toda la curva sube o baja con él.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c={state.c} solved={solved} onChange={(c) => setState({ c, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
