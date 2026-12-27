"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { AreaEntre, Curva, Grafica, Rectangulos } from "./grafica";
import { N05_DOUBTS } from "./tema2-dudas";
import { M5, checkM5, fM5, inferiorM5, superiorM5 } from "./tema2";

/** Cálculo · Tema 2 · 5. Integral de Riemann: particiones, sumas superior e inferior, funciones integrables. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: M5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= M5.nMin && s.n <= M5.nMax ? s.n : M5.initial;
  return { n: k, checked: s.checked === true };
};

const f = (x: number) => 0.6 + 1.6 * x - 0.35 * x * x;
const VISTA = { xMin: -0.3, xMax: 4.4, yMin: -0.3, yMax: 2.8 };

function AreaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="El área bajo una curva entre a y b, aproximada con rectángulos" vista={VISTA} xMarcas={[{ v: 0.5, label: "a" }, { v: 4, label: "b" }]}>
      {(e) => (
        <>
          {beat < 1 && <AreaEntre e={e} f={f} a={0.5} b={4} />}
          {beat >= 1 && <Rectangulos e={e} f={f} a={0.5} b={4} n={5} modo="medio" />}
          <Curva e={e} f={f} />
        </>
      )}
    </Grafica>
  );
}

function SumasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Suma inferior (rectángulos por debajo) y suma superior (por encima)" vista={VISTA} xMarcas={[{ v: 0.5, label: "a" }, { v: 4, label: "b" }]}>
      {(e) => (
        <>
          <Rectangulos e={e} f={f} a={0.5} b={4} n={5} modo="superior" color={CAL.bad} />
          {beat >= 1 && <Rectangulos e={e} f={f} a={0.5} b={4} n={5} modo="inferior" color={CAL.ok} />}
          <Curva e={e} f={f} />
        </>
      )}
    </Grafica>
  );
}

function FinaFigure({ beat }: { beat: number }) {
  const k = beat >= 1 ? 14 : 5;
  return (
    <Grafica label="Al afinar la partición, las sumas superior e inferior se acercan" vista={VISTA} xMarcas={[{ v: 0.5, label: "a" }, { v: 4, label: "b" }]}>
      {(e) => (
        <>
          <Rectangulos e={e} f={f} a={0.5} b={4} n={k} modo="superior" color={CAL.bad} />
          <Rectangulos e={e} f={f} a={0.5} b={4} n={k} modo="inferior" color={CAL.ok} />
          <Curva e={e} f={f} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const S = superiorM5(k);
  const s = inferiorM5(k);
  return (
    <Grafica
      label="Reto: partición de [0; 1] para x² con suma superior menos inferior menor que 0,1"
      vista={{ xMin: -0.1, xMax: 1.15, yMin: -0.08, yMax: 1.25 }}
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      yMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={56} y={18} w={170} lines={[`n = ${k} trozos`, `S = ${n(S, 3)};  s = ${n(s, 3)}`, `S − s = ${n(S - s, 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={236} y={20} label="Menos trozos" text="−" disabled={k <= M5.nMin} onPress={() => onChange(k - 1)} />
          <BotonSvg x={272} y={20} label="Más trozos" text="+" disabled={k >= M5.nMax} onPress={() => onChange(k + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Rectangulos e={e} f={fM5} a={0} b={1} n={k} modo="derecha" color={CAL.bad} />
          <Rectangulos e={e} f={fM5} a={0} b={1} n={k} modo="izquierda" color={solved ? CAL.ok : CAL.g} />
          <Curva e={e} f={fM5} from={0} to={1} />
        </>
      )}
    </Grafica>
  );
}

export default function N05Riemann() {
  const [state, setState] = useNotebookState("cal2-05", INITIAL, validate);
  const result = state.checked ? checkM5(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "El área bajo una curva", beats: 2, tutor: { doubts: N05_DOUBTS[0] } },
    { title: "Suma superior y suma inferior", beats: 2, tutor: { doubts: N05_DOUBTS[1] } },
    { title: "Función integrable", beats: 2, tutor: { doubts: N05_DOUBTS[2] } },
    { title: "Cómo se calcula: una integral con la definición", tutor: { doubts: N05_DOUBTS[3] } },
    { title: "Reto: afinar la partición", done: solved, tutor: { doubts: N05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-05" title="La integral de Riemann" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; trocear y sumar rectángulos">El área bajo una curva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La integral definida responde a una pregunta: ¿cuánto mide el área entre la gráfica de f, el eje y las rectas x = a y x = b?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se parte [a; b] con una partición y en cada trozo se pone un rectángulo:</p>
                    <Formula tex={String.raw`P = \{a = x_0 < x_1 < \cdots < x_n = b\}`} />
                  </Reveal>
                </div>
                <div>
                  <AreaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; por debajo y por encima">Suma superior y suma inferior</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la altura máxima Mᵢ de cada trozo sale la suma superior; con la mínima mᵢ, la inferior:</p>
                    <Formula tex={String.raw`S(f, P) = \sum M_i\,(x_i - x_{i - 1});\quad s(f, P) = \sum m_i\,(x_i - x_{i - 1})`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El área queda encajada entre las dos, sea cual sea la partición:</p>
                    <Formula tex={String.raw`s(f, P) \le A \le S(f, P)`} />
                  </Reveal>
                </div>
                <div>
                  <SumasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando las dos sumas se juntan">Función integrable</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es integrable si hay un único número entre todas las sumas inferiores y superiores. Equivale a poder hacer S − s tan pequeño como se quiera:</p>
                    <Formula tex={String.raw`\forall \varepsilon > 0\ \exists P:\ S(f, P) - s(f, P) < \varepsilon`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las continuas y las monótonas en [a; b] son integrables.</p>
                    <Note tone="red">La función que vale 1 en los racionales y 2 en los irracionales no lo es: en cada trozo m = 1 y M = 2, y S − s no baja de b − a.</Note>
                  </Reveal>
                </div>
                <div>
                  <FinaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una integral con la definición</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la integral de una función monótona en [a; b] usando la definición, sin Barrow.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-05-calculo"
                  steps={[
                    { tex: String.raw`x_i = a + i\,\frac{b - a}{n}`, reason: "Partición en n trozos iguales." },
                    { tex: String.raw`S_n = \frac{b - a}{n}\sum_{i = 1}^{n} f(x_i)`, reason: "Si f es creciente, el máximo de cada trozo está a la derecha." },
                    { tex: String.raw`\sum_{i = 1}^{n} i = \frac{n(n + 1)}{2},\ \sum_{i = 1}^{n} i^2 = \frac{n(n + 1)(2n + 1)}{6}`, reason: "Se usan las sumas conocidas para cerrar la expresión." },
                    { tex: String.raw`\int_a^b f = \lim_{n \to \infty} S_n`, reason: "Se pasa al límite; la suma inferior da lo mismo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: afinar la partición</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Para <M tex="f(x) = x^2" /> en [0; 1], busca la partición en trozos iguales más gruesa con <M tex="S - s < 0{,}1" />.
                </p>
                <p className="nb-caption">Cambia el número de trozos con los botones del dibujo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.n} solved={solved} onChange={(k) => setState({ n: k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
