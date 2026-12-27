"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, type Cx } from "./plano";
import { A07_DOUBTS } from "./tema1-dudas";
import { LEVEL, R7, binomica, checkR7, coeficientes } from "./tema1";

/** Álgebra Lineal · Tema 1 · 7. Polinomios con coeficientes reales: teorema fundamental y raíces conjugadas. */

type State = { w: Cx; checked: boolean };
const INITIAL: State = { w: R7.w, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const w = Array.isArray(s.w) && s.w.length === 2 && s.w.every((v) => Number.isInteger(v)) ? (s.w as unknown as Cx) : R7.w;
  const inside = w[0] >= R7.min[0] && w[0] <= R7.max[0] && w[1] >= R7.min[1] && w[1] <= R7.max[1];
  return { w: inside ? w : R7.w, checked: s.checked === true };
};

const S5 = Math.sqrt(5);
const S2 = Math.SQRT2;

function Raiz({ e, z, label, color = CAL.f }: { e: Parameters<typeof Punto>[0]["e"]; z: Cx; label: string; color?: string }) {
  return (
    <>
      <Punto e={e} x={z[0]} y={z[1]} color={color} />
      <Rotulo e={e} x={z[0]} y={z[1]} dx={10} dy={z[1] < 0 ? 16 : -6} color={color} anchor="start">
        {label}
      </Rotulo>
    </>
  );
}

function FundamentalFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Raíces de (x − 1)(x² + 4): 1, 2i y −2i" alto={5.4}>
      {(e) => (
        <>
          <Raiz e={e} z={[1, 0]} label="1" />
          {beat >= 1 && (
            <>
              <Raiz e={e} z={[0, 2]} label="2i" color={CAL.p} />
              <Raiz e={e} z={[0, -2]} label="−2i" color={CAL.p} />
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function ConjugadasFigure({ beat }: { beat: number }) {
  const pares: Cx[] = [[2, 1], [-1.5, 2]];
  return (
    <Plano label="Con coeficientes reales, las raíces no reales van en parejas simétricas respecto del eje real" alto={5.4}>
      {(e) => (
        <>
          {pares.map((z, k) => (
            <g key={k}>
              <Raiz e={e} z={z} label={binomica(z)} color={k ? CAL.g : CAL.f} />
              {beat >= 1 && (
                <>
                  <Segmento e={e} a={z} b={[z[0], -z[1]]} color={CAL.muted} dashed width={1.2} />
                  <Raiz e={e} z={[z[0], -z[1]]} label={binomica([z[0], -z[1]])} color={k ? CAL.g : CAL.f} />
                </>
              )}
            </g>
          ))}
          {beat >= 2 && <Raiz e={e} z={[-3, 0]} label="−3" color={CAL.ok} />}
        </>
      )}
    </Plano>
  );
}

function FactorizarFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Raíces de x⁴ + 3x² − 10: ±√2 reales y ±√5·i imaginarias" alto={6}>
      {(e) => (
        <>
          <Raiz e={e} z={[S2, 0]} label="√2" color={CAL.ok} />
          <Raiz e={e} z={[-S2, 0]} label="−√2" color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Raiz e={e} z={[0, S5]} label="√5 i" color={CAL.p} />
              <Raiz e={e} z={[0, -S5]} label="−√5 i" color={CAL.p} />
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ w, solved, onChange }: { w: Cx; solved: boolean; onChange: (w: Cx) => void }) {
  const c = coeficientes([...R7.fijas, w]);
  const coef = (z: Cx | undefined) => binomica(z ?? [0, 0]);
  return (
    <Plano
      label="Reto: la tercera raíz para que el polinomio tenga coeficientes reales"
      centro={[0.4, 0.5]}
      alto={8}
      interactive
      overlay={() => (
        <Lectura
          x={318}
          y={14}
          w={150}
          align="start"
          lines={["x³ + a₂x² + a₁x + a₀", `a₂ = ${coef(c[1])}`, `a₁ = ${coef(c[2])}`, `a₀ = ${coef(c[3])}`]}
          tone={solved ? "ok" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Raiz e={e} z={R7.fijas[0]!} label="−3" color={CAL.g} />
          <Raiz e={e} z={R7.fijas[1]!} label="2 + i" color={CAL.g} />
          <ArrastreRejilla e={e} z={w} label={`Tercera raíz: ${binomica(w)}`} min={R7.min} max={R7.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function A07Polinomios() {
  const [state, setState] = useNotebookState("alg1-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.w) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Teorema fundamental del álgebra", beats: 2, tutor: { doubts: A07_DOUBTS[0] } },
    { title: "Raíces conjugadas", beats: 3, tutor: { doubts: A07_DOUBTS[1] } },
    { title: "Factorizar en los reales y en los complejos", beats: 2, tutor: { doubts: A07_DOUBTS[2] } },
    { title: "Cómo se calcula: un polinomio a partir de una raíz", tutor: { doubts: A07_DOUBTS[3] } },
    { title: "Reto: completar las raíces", done: solved, tutor: { doubts: A07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-07" title="Polinomios con coeficientes reales" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; en los complejos no faltan raíces">Teorema fundamental del álgebra</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todo polinomio de grado n ≥ 1 tiene exactamente <strong>n raíces complejas</strong>, contando cada una tantas veces como su multiplicidad. Por eso se factoriza en n factores de grado 1:</p>
                    <Formula tex={String.raw`p(x) = a_n (x - z_1)(x - z_2)\cdots(x - z_n)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En los reales pueden faltar: <M tex="x^2 + 4" /> no corta el eje, pero en los complejos tiene las raíces 2i y −2i.</p>
                  </Reveal>
                </div>
                <div>
                  <FundamentalFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; parejas simétricas">Raíces conjugadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si los coeficientes son <strong>reales</strong> y z es raíz, su conjugado también lo es: al conjugar p(z) = 0 los coeficientes no cambian.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada pareja da un factor real de grado 2:</p>
                    <Formula tex={String.raw`(x - z)(x - \overline{z}) = x^2 - 2\operatorname{Re}(z)\,x + |z|^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las no reales van de dos en dos, así que un polinomio real de <strong>grado impar</strong> tiene un número impar de raíces reales: al menos una.</p>
                    <Note tone="blue">«Un polinomio real de grado impar tiene un número par de raíces reales» es falso: es la afirmación de examen al revés.</Note>
                  </Reveal>
                </div>
                <div>
                  <ConjugadasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde se para la factorización">Factorizar en los reales y en los complejos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><M tex="x^4 + 3x^2 - 10" /> es bicuadrada: con t = x² queda t² + 3t − 10 = 0, de raíces 2 y −5. Con t = 2 salen las reales ±√2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con t = −5 salen ±√5·i, una pareja conjugada. En los reales el factor de grado 2 se queda sin partir; en los complejos se parte:</p>
                    <Formula tex={String.raw`(x - \sqrt{2})(x + \sqrt{2})(x^2 + 5) = (x - \sqrt{2})(x + \sqrt{2})(x - \sqrt{5}\,i)(x + \sqrt{5}\,i)`} />
                  </Reveal>
                </div>
                <div>
                  <FactorizarFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un polinomio a partir de una raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se busca un polinomio de grado 3 con coeficientes reales que tenga la raíz i y cumpla p(0) = −5.</p>
                  <p className="nb-caption">Hay muchos: la tercera raíz y el coeficiente principal solo quedan ligados por p(0).</p>
                </div>
                <WorkedSteps
                  id="alg1-07-calculo"
                  steps={[
                    { tex: String.raw`i \Rightarrow -i`, reason: "Con coeficientes reales, si i es raíz también lo es su conjugado." },
                    { tex: String.raw`(x - i)(x + i) = x^2 + 1`, reason: "La pareja da un factor real de grado 2." },
                    { tex: String.raw`p(x) = a\,(x^2 + 1)(x - r)`, reason: "Falta una raíz real r, y el coeficiente principal a." },
                    { tex: String.raw`p(0) = -a\,r = -5`, reason: "Imponemos la condición p(0) = −5." },
                    { tex: String.raw`a = 1,\ r = 5:\ p(x) = x^3 - 5x^2 + x - 5`, reason: "Elegimos a = 1, que da r = 5, y desarrollamos." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: completar las raíces</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un polinomio de grado 3 tiene las raíces −3 y 2 + i. Coloca la tercera para que todos sus coeficientes sean reales.</p>
                <p className="nb-caption">La raíz salta de nudo en nudo; la tarjeta muestra los coeficientes de (x + 3)(x − 2 − i)(x − w).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure w={state.w} solved={solved} onChange={(w) => setState({ w, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
