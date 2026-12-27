"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Rotulo, Vertical } from "./grafica";
import { N02_DOUBTS } from "./tema2-dudas";
import { M2, T_M2, areaM2, checkM2 } from "./tema2";

/** Cálculo · Tema 2 · 2. Cambio de variable: en la indefinida y con los límites de la definida. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: M2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.t === "number" && s.t >= M2.tMin && s.t <= M2.tMax ? s.t : M2.initial;
  return { t, checked: s.checked === true };
};

const original = (x: number) => 2 * x * Math.cos(x * x);

/** La cadena al revés: 2x · cos(x²) es la derivada de sen(x²). */
function CadenaFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="2x · cos(x²) y su primitiva sen(x²): la derivada de sen(x²) por la regla de la cadena"
      vista={{ xMin: -0.2, xMax: 2.2, yMin: -3.4, yMax: 2.2 }}
    >
      {(e) => (
        <>
          <Curva e={e} f={original} color={CAL.g} />
          <Rotulo e={e} x={0.9} y={1.85} color={CAL.g} bold>
            2x · cos(x²)
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => Math.sin(x * x)} />
              <Rotulo e={e} x={1.95} y={0.2} color={CAL.f} bold anchor="end">
                sen(x²)
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Misma área antes y después del cambio, con los límites cambiados. */
function LimitesFigure({ beat }: { beat: number }) {
  const b = 1;
  return (
    <Grafica
      label="Área bajo 2x · cos(x²) entre 0 y 1 y, tras el cambio t = x², área bajo cos t entre 0 y 1"
      vista={{ xMin: -0.2, xMax: 2.2, yMin: -1.4, yMax: 2.2 }}
    >
      {(e) => (
        <>
          {beat < 1 ? (
            <>
              <AreaEntre e={e} f={original} a={0} b={b} color={CAL.g} />
              <Curva e={e} f={original} color={CAL.g} />
              <Rotulo e={e} x={0.6} y={1.95} color={CAL.g} bold>
                en x: de 0 a 1
              </Rotulo>
            </>
          ) : (
            <>
              <AreaEntre e={e} f={Math.cos} a={0} b={b * b} color={CAL.f} />
              <Curva e={e} f={Math.cos} />
              <Rotulo e={e} x={0.6} y={1.95} color={CAL.f} bold>
                en t: de 0 a 1²
              </Rotulo>
            </>
          )}
          <Rotulo e={e} x={1.6} y={-1.1} color={CAL.ink}>
            área = sen 1 ≈ 0,84
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Cambio en una racional en eˣ: t = eˣ convierte la integral en una inmediata. */
function ExponencialFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="eˣ/(1 + e²ˣ) y su primitiva arctg(eˣ)"
      vista={{ xMin: -3, xMax: 3, yMin: -0.2, yMax: 1.8 }}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.exp(x) / (1 + Math.exp(2 * x))} color={CAL.g} />
          <Rotulo e={e} x={-1.8} y={0.42} color={CAL.g} bold>
            eˣ/(1 + e²ˣ)
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => Math.atan(Math.exp(x))} />
              <Rotulo e={e} x={2.2} y={1.62} color={CAL.f} bold>
                arctg eˣ
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ t, solved, onChange }: { t: number; solved: boolean; onChange: (t: number) => void }) {
  return (
    <Grafica
      label="Reto: área bajo cos t entre 0 y T igual a la de 2x · cos(x²) entre 0 y 1,2"
      vista={{ xMin: -0.2, xMax: 2.6, yMin: -1.4, yMax: 1.6 }}
      xLabel="t"
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }, { v: 1.5, label: "1,5" }, { v: 2, label: "2" }]}
      yMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => (
        <Lectura
          x={264}
          y={20}
          w={190}
          lines={[`T = ${n(t)}`, `área en t: ${n(areaM2(t), 3)}`, `área en x: ${n(Math.sin(T_M2), 3)}`]}
          tone={solved ? "ok" : "neutral"}
          align="start"
        />
      )}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={Math.cos} a={0} b={t} color={solved ? CAL.ok : CAL.f} opacity={0.22} />
          <Curva e={e} f={Math.cos} />
          <Vertical e={e} x={t} color={solved ? CAL.ok : CAL.p} dashed={false} width={1.4} />
          <ArrastreX
            e={e}
            x={t}
            f={Math.cos}
            label={`Límite superior T: ${n(t)}`}
            min={M2.tMin}
            max={M2.tMax}
            paso={M2.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Grafica>
  );
}

export default function N02Cambio() {
  const [state, setState] = useNotebookState("cal2-02", INITIAL, validate);
  const result = state.checked ? checkM2(state.t) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La regla de la cadena al revés", beats: 2, tutor: { doubts: N02_DOUBTS[0] } },
    { title: "Cambio de variable en la integral definida", beats: 2, tutor: { doubts: N02_DOUBTS[1] } },
    { title: "Cambios habituales", beats: 2, tutor: { doubts: N02_DOUBTS[2] } },
    { title: "Cómo se calcula: un cambio de variable", tutor: { doubts: N02_DOUBTS[3] } },
    { title: "Reto: los nuevos límites", done: solved, tutor: { doubts: N02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-02" title="Cambio de variable" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una función y su derivada juntas">La regla de la cadena al revés</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si en el integrando aparece una función g(x) y también su derivada, se llama t a g(x):</p>
                    <Formula tex={String.raw`\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt,\quad t = g(x)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con t = x², dt = 2x dx y la integral de 2x · cos(x²) pasa a ser la de cos t:</p>
                    <Formula tex={String.raw`\int 2x\cos(x^2)\,dx = \int \cos t\,dt = \operatorname{sen}(x^2) + c`} />
                    <Note tone="blue">Al final se deshace el cambio: el resultado va en x.</Note>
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
              <PageHeading eyebrow="Explicar; si cambia la variable, cambian los límites">Cambio de variable en la integral definida</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una integral definida, los límites son valores de x. Al cambiar a t hay que pasarlos a t:</p>
                    <Formula tex={String.raw`\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La región cambia de forma, pero el área es la misma. Así no hace falta deshacer el cambio.</p>
                    <Note tone="red">Error típico: cambiar la función y dejar los límites de x.</Note>
                  </Reveal>
                </div>
                <div>
                  <LimitesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; elegir el cambio">Cambios habituales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se elige t para que la integral nueva sea inmediata o racional:</p>
                    <Formula tex={String.raw`t = e^{x}:\ \int \frac{e^{x}}{1 + e^{2x}}\,dx = \int \frac{dt}{1 + t^2} = \operatorname{arctg} e^{x} + c`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con raíces se busca quitarlas: en √(a² − x²), x = a sen t; en √(a² + x²), x = a tg t; en √(x − 5), t² = x − 5.</p>
                    <Note tone="purple">En las trigonométricas, si la función es impar en seno se toma t = cos x; si es impar en coseno, t = sen x.</Note>
                  </Reveal>
                </div>
                <div>
                  <ExponencialFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un cambio de variable</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide una integral definida en la que aparecen una función y su derivada.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-02-calculo"
                  steps={[
                    { tex: String.raw`t = g(x),\quad dt = g'(x)\,dx`, reason: "Se elige t y se deriva para sustituir el dx." },
                    { tex: String.raw`x = a \to t = g(a);\quad x = b \to t = g(b)`, reason: "Se pasan los límites a la nueva variable." },
                    { tex: String.raw`\int_{g(a)}^{g(b)} f(t)\,dt = F(g(b)) - F(g(a))`, reason: "Se integra en t con Barrow, sin volver a x." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: los nuevos límites</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Con el cambio <M tex="t = x^2" />, la integral <M tex={String.raw`\int_0^{1{,}2} 2x\cos(x^2)\,dx`} /> pasa a ser el área bajo cos t entre 0 y un límite T. Lleva T a su sitio.
                </p>
                <p className="nb-caption">Arrastra el punto por la curva cos t: el área sombreada va de 0 a T.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure t={state.t} solved={solved} onChange={(t) => setState({ t, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
