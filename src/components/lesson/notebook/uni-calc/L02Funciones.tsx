"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreX, BandaX, BandaY, Curva, Grafica, Horizontal, Punto, Recta, Rotulo, Segmento } from "./grafica";
import { L02_DOUBTS } from "./tema1-dudas";
import { L2, checkL2 } from "./tema1";

/** Cálculo · Tema 1 · 2. Funciones: dominio, simetría e inversa. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: L2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = typeof s.a === "number" && s.a >= L2.aMin && s.a <= L2.aMax ? s.a : L2.initial;
  return { a, checked: s.checked === true };
};

const semi = (x: number) => (Math.abs(x) <= 2 ? Math.sqrt(4 - x * x) : NaN);

function DominioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Dominio e imagen de la raíz de 4 − x²" vista={{ xMin: -3, xMax: 3, yMin: -1, yMax: 3 }}>
      {(e) => (
        <>
          {beat >= 1 && <BandaX e={e} x0={-2} x1={2} color={CAL.p} />}
          {beat >= 1 && <BandaY e={e} y0={0} y1={2} color={CAL.ok} />}
          <Curva e={e} f={semi} />
          <Punto e={e} x={-2} y={0} color={CAL.f} />
          <Punto e={e} x={2} y={0} color={CAL.f} />
          <Rotulo e={e} x={1.2} y={2.2} color={CAL.f} anchor="start">
            f(x) = √(4 − x²)
          </Rotulo>
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={0} y={-0.6} color={CAL.p} bold>
                Dom f = [−2; 2]
              </Rotulo>
              <Rotulo e={e} x={-2.6} y={1} color={CAL.ok} bold anchor="start">
                Im f = [0; 2]
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function SimetriaFigure({ beat }: { beat: number }) {
  const x = 1.3;
  return (
    <Grafica label="Función par y función impar" vista={{ xMin: -2.5, xMax: 2.5, yMin: -3, yMax: 3 }}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => t * t - 1} />
          <Segmento e={e} a={[-x, x * x - 1]} b={[x, x * x - 1]} color={CAL.f} dashed />
          <Punto e={e} x={x} y={x * x - 1} color={CAL.f} />
          <Punto e={e} x={-x} y={x * x - 1} color={CAL.f} />
          <Rotulo e={e} x={1.9} y={2.6} color={CAL.f}>
            par: x² − 1
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(t) => t ** 3 / 2} color={CAL.g} />
              <Segmento e={e} a={[-x, -(x ** 3) / 2]} b={[x, x ** 3 / 2]} color={CAL.g} dashed />
              <Punto e={e} x={x} y={x ** 3 / 2} color={CAL.g} />
              <Punto e={e} x={-x} y={-(x ** 3) / 2} color={CAL.g} />
              <Rotulo e={e} x={-1.7} y={-2.6} color={CAL.g}>
                impar: x³/2
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function InversaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La exponencial y el logaritmo, simétricos respecto a y = x" vista={{ xMin: -3, xMax: 4, yMin: -3, yMax: 4 }}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => Math.exp(t)} />
          <Rotulo e={e} x={1.6} y={3.6} color={CAL.f}>
            eˣ
          </Rotulo>
          {beat >= 0 && <Horizontal e={e} y={2} color={CAL.p} />}
          {beat >= 0 && <Punto e={e} x={Math.log(2)} y={2} color={CAL.p} />}
          {beat >= 1 && (
            <>
              <Recta e={e} x0={0} y0={0} m={1} color={CAL.muted} dashed width={1.4} />
              <Rotulo e={e} x={3.3} y={3.0} color={CAL.muted}>
                y = x
              </Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Curva e={e} f={(t) => (t > 0 ? Math.log(t) : NaN)} color={CAL.g} />
              <Segmento e={e} a={[Math.log(2), 2]} b={[2, Math.log(2)]} color={CAL.p} dashed />
              <Punto e={e} x={2} y={Math.log(2)} color={CAL.g} />
              <Rotulo e={e} x={3.4} y={0.8} color={CAL.g}>
                ln x
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  const f = (x: number) => (x >= a && x <= L2.b ? L2.f(x) : NaN);
  // Una horizontal que corte dos veces, si la hay.
  const h = a < 1 ? Math.min(L2.f(a), 4) * 0.6 : NaN;
  return (
    <Grafica
      label="Reto: tramo de la parábola donde es inyectiva"
      vista={{ xMin: -1.5, xMax: 3.5, yMin: -0.8, yMax: 4.6 }}
      interactive
      overlay={() => (
        <Lectura
          x={292}
          y={22}
          w={164}
          lines={[`[${n(a)}; 3]`, a < 1 ? "dos cortes: no inyectiva" : "un corte por altura"]}
          tone={solved ? "ok" : a < 1 ? "bad" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={L2.f} color={CAL.muted} width={1.4} dashed />
          <Curva e={e} f={f} />
          {Number.isFinite(h) && (
            <>
              <Horizontal e={e} y={h} color={CAL.bad} />
              <Punto e={e} x={1 - Math.sqrt(h)} y={h} color={CAL.bad} />
              <Punto e={e} x={1 + Math.sqrt(h)} y={h} color={CAL.bad} />
            </>
          )}
          <Punto e={e} x={L2.b} y={L2.f(L2.b)} color={CAL.f} />
          <ArrastreX
            e={e}
            x={a}
            f={L2.f}
            label={`Extremo izquierdo del tramo: a = ${n(a)}`}
            min={L2.aMin}
            max={L2.aMax}
            paso={L2.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
          <Rotulo e={e} x={a} y={L2.f(a)} dy={-14} color={CAL.p} bold>
            a
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function L02Funciones() {
  const [state, setState] = useNotebookState("cal1-02", INITIAL, validate);
  const result = state.checked ? checkL2(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Dominio e imagen", beats: 2, tutor: { doubts: L02_DOUBTS[0] } },
    { title: "Par, impar y periódica", beats: 2, tutor: { doubts: L02_DOUBTS[1] } },
    { title: "Inyectiva e inversa", beats: 3, tutor: { doubts: L02_DOUBTS[2] } },
    { title: "Cómo se calcula: la función inversa", tutor: { doubts: L02_DOUBTS[3] } },
    { title: "Reto: hazla inyectiva", done: solved, tutor: { doubts: L02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-02" title="Funciones: dominio, simetría e inversa" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde existe la función y qué valores da">Dominio e imagen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la función se da solo con su fórmula, su <strong>dominio</strong> son los x para los que la fórmula da un número real:</p>
                    <Formula tex={String.raw`\operatorname{Dom} f = \{x \in \mathbb{R} : f(x) \in \mathbb{R}\}`} />
                    <p>Lo que lo recorta: denominadores que se anulan, raíces de índice par de negativos y logaritmos de números no positivos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>imagen</strong> son los valores que toma. En la gráfica, el dominio es la sombra sobre el eje x y la imagen, la sombra sobre el eje y.</p>
                    <Note tone="blue">Aquí la raíz pide 4 − x² ≥ 0, así que el dominio es [−2; 2]; la altura va de 0 a 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <DominioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; simetrías que ahorran trabajo">Par, impar y periódica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es <strong>par</strong> si <M tex="f(-x) = f(x)" />: la gráfica es simétrica respecto al eje y.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>f es <strong>impar</strong> si <M tex="f(-x) = -f(x)" />: simétrica respecto al origen. Y es <strong>periódica</strong> de periodo T si <M tex="f(x + T) = f(x)" />, como sen x con T = 2π.</p>
                    <Note tone="blue">Con una simetría basta estudiar la función para x ≥ 0 y copiar el resultado.</Note>
                  </Reveal>
                </div>
                <div>
                  <SimetriaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; deshacer lo que hace la función">Inyectiva e inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es <strong>inyectiva</strong> si valores distintos dan imágenes distintas: <M tex={String.raw`f(x_1) = f(x_2) \Rightarrow x_1 = x_2`} />. En la gráfica, cada horizontal la corta como mucho una vez.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entonces existe la <strong>inversa</strong> <M tex="f^{-1}" />, que devuelve cada imagen a su origen: <M tex={String.raw`f^{-1}(f(x)) = x`} />.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Su gráfica es la de f reflejada en la recta y = x: el punto (a; b) pasa a (b; a). Así salen el logaritmo de la exponencial y el arcoseno del seno.</p>
                    <Formula tex={String.raw`\operatorname{Dom} f^{-1} = \operatorname{Im} f`} />
                  </Reveal>
                </div>
                <div>
                  <InversaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la función inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se da f por su fórmula y se pide la expresión de su inversa, con su dominio.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-02-calculo"
                  steps={[
                    { tex: String.raw`f(x_1) = f(x_2) \Rightarrow x_1 = x_2`, reason: "Se comprueba que es inyectiva (o se restringe a un tramo donde lo sea)." },
                    { tex: String.raw`y = f(x)`, reason: "Se escribe la igualdad con y." },
                    { tex: String.raw`x = g(y)`, reason: "Se despeja x en función de y." },
                    { tex: String.raw`f^{-1}(x) = g(x)`, reason: "Se cambia el nombre de la variable: la inversa se escribe otra vez en x." },
                    { tex: String.raw`\operatorname{Dom} f^{-1} = \operatorname{Im} f`, reason: "Su dominio es la imagen de f; se comprueba que f⁻¹(f(x)) = x." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: hazla inyectiva</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La parábola <M tex="(x - 1)^2" /> no tiene inversa en todo su dominio. Restríngela a un tramo [a; 3] donde sea inyectiva, lo más largo posible.</p>
                <p className="nb-caption">Arrastra el extremo izquierdo a por la curva. La horizontal roja marca una altura que se repite.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure a={state.a} solved={solved} onChange={(a) => setState({ a, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

