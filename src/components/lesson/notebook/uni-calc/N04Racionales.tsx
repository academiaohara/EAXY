"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_2, Lectura } from "./dibujo";
import { Curva, Grafica, Rotulo, Vertical } from "./grafica";
import { N04_DOUBTS } from "./tema2-dudas";
import { M4, checkM4, racionalM4, simplesM4 } from "./tema2";

/** Cálculo · Tema 2 · 4. Integrales racionales: división y descomposición en fracciones simples. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: M4.initial[0], b: M4.initial[1], checked: false };
const inRange = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= M4.min && v <= M4.max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: inRange(s.a) ? (s.a as number) : INITIAL.a,
    b: inRange(s.b) ? (s.b as number) : INITIAL.b,
    checked: s.checked === true,
  };
};

const VISTA = { xMin: -5, xMax: 4, yMin: -8, yMax: 8 };

/** Raíces simples: cada una aporta una asíntota y una fracción A/(x − α). */
function SimplesFigure({ beat }: { beat: number }) {
  const f = (x: number) => 1 / (x * x - 1);
  return (
    <Grafica label="1/(x² − 1) tiene dos asíntotas, en x = 1 y x = −1: se parte en dos fracciones simples" vista={{ xMin: -3, xMax: 3, yMin: -4, yMax: 4 }}>
      {(e) => (
        <>
          <Vertical e={e} x={1} />
          <Vertical e={e} x={-1} />
          <Curva e={e} f={f} />
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => 0.5 / (x - 1)} color={CAL.g} width={1.6} dashed />
              <Curva e={e} f={(x) => -0.5 / (x + 1)} color={CAL.p} width={1.6} dashed />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Raíz doble: (x − 1)² en el denominador da dos fracciones, con potencias 1 y 2. */
function DobleFigure({ beat }: { beat: number }) {
  const f = (x: number) => (x + 1) / ((x - 1) ** 2 * (x + 3));
  return (
    <Grafica label="Con una raíz doble en x = 1, la función no cambia de signo al cruzar la asíntota" vista={{ xMin: -5, xMax: 3, yMin: -4, yMax: 6 }}>
      {(e) => (
        <>
          <Vertical e={e} x={1} />
          <Vertical e={e} x={-3} />
          <Curva e={e} f={f} />
          {beat >= 1 && (
            <Rotulo e={e} x={1.2} y={5.2} anchor="start" color={CAL.bad} bold>
              raíz doble
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Raíz compleja: x² + 4x + 13 no corta el eje y da un ln y una arctg. */
function ComplejaFigure({ beat }: { beat: number }) {
  const den = (x: number) => x * x + 4 * x + 13;
  return (
    <Grafica label="x² + 4x + 13 no se anula: su inversa no tiene asíntotas y da una arcotangente" vista={{ xMin: -7, xMax: 3, yMin: -0.05, yMax: 0.2 }} yMarcas={[{ v: 0.1, label: "0,1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => 1 / den(x)} />
          {beat >= 1 && (
            <Rotulo e={e} x={-2} y={0.13} color={CAL.f} bold>
              (x + 2)² + 3²
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (a: number, b: number) => void }) {
  return (
    <Grafica
      label="Reto: ajustar A y B para que A/(x − 1) + B/(x + 2) coincida con 3x/((x − 1)(x + 2))"
      vista={VISTA}
      interactive
      overlay={() => (
        <g>
          <Lectura x={56} y={18} w={118} lines={[`A = ${a}`, `B = ${b}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={184} y={20} label="Bajar A" text="A −" w={40} disabled={a <= M4.min} onPress={() => onChange(a - 1, b)} />
          <BotonSvg x={228} y={20} label="Subir A" text="A +" w={40} disabled={a >= M4.max} onPress={() => onChange(a + 1, b)} />
          <BotonSvg x={184} y={50} label="Bajar B" text="B −" w={40} disabled={b <= M4.min} onPress={() => onChange(a, b - 1)} />
          <BotonSvg x={228} y={50} label="Subir B" text="B +" w={40} disabled={b >= M4.max} onPress={() => onChange(a, b + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Vertical e={e} x={1} />
          <Vertical e={e} x={-2} />
          <Curva e={e} f={racionalM4} width={4.2} color={CAL.f} opacity={0.35} />
          <Curva e={e} f={simplesM4(a, b)} color={solved ? CAL.ok : CAL.p} width={2.2} />
        </>
      )}
    </Grafica>
  );
}

export default function N04Racionales() {
  const [state, setState] = useNotebookState("cal2-04", INITIAL, validate);
  const result = state.checked ? checkM4(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Raíces reales simples", beats: 2, tutor: { doubts: N04_DOUBTS[0] } },
    { title: "Raíces múltiples", beats: 2, tutor: { doubts: N04_DOUBTS[1] } },
    { title: "Raíces complejas", beats: 2, tutor: { doubts: N04_DOUBTS[2] } },
    { title: "Cómo se calcula: una integral racional", tutor: { doubts: N04_DOUBTS[3] } },
    { title: "Reto: las fracciones simples", done: solved, tutor: { doubts: N04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-04" title="Integrales racionales" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una fracción por cada raíz del denominador">Raíces reales simples</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el grado de arriba no es menor que el de abajo, se divide primero. Después, cada raíz simple α del denominador da un sumando:</p>
                    <Formula tex={String.raw`\frac{A}{x - \alpha} \ \to\ \int \frac{A}{x - \alpha}\,dx = A\ln|x - \alpha|`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el dibujo, cada fracción simple lleva una de las asíntotas:</p>
                    <Formula tex={String.raw`\frac{1}{x^2 - 1} = \frac{1/2}{x - 1} - \frac{1/2}{x + 1}`} />
                  </Reveal>
                </div>
                <div>
                  <SimplesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una fracción por cada potencia">Raíces múltiples</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una raíz α de multiplicidad n da n fracciones, una por cada potencia:</p>
                    <Formula tex={String.raw`\frac{A_1}{x - \alpha} + \frac{A_2}{(x - \alpha)^2} + \cdots + \frac{A_n}{(x - \alpha)^n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las de potencia 2 o más se integran como potencias, sin logaritmo:</p>
                    <Formula tex={String.raw`\int \frac{dx}{(x - \alpha)^2} = -\frac{1}{x - \alpha} + c`} />
                  </Reveal>
                </div>
                <div>
                  <DobleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; completar el cuadrado">Raíces complejas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un factor x² + rx + s sin raíces reales da una fracción (Ax + B)/(x² + rx + s). Se completa el cuadrado:</p>
                    <Formula tex={String.raw`x^2 + 4x + 13 = (x + 2)^2 + 3^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La parte con la derivada del denominador da un logaritmo y el resto, una arcotangente:</p>
                    <Formula tex={String.raw`\int \frac{dx}{(x + 2)^2 + 9} = \frac{1}{3}\operatorname{arctg}\frac{x + 2}{3} + c`} />
                    <Note tone="purple">El logaritmo no lleva valor absoluto: x² + 4x + 13 siempre es positivo.</Note>
                  </Reveal>
                </div>
                <div>
                  <ComplejaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una integral racional</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la integral de P(x)/Q(x), con Q factorizado en raíces reales.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-04-calculo"
                  steps={[
                    { tex: String.raw`\operatorname{gr} P \ge \operatorname{gr} Q \Rightarrow \frac{P}{Q} = C(x) + \frac{R(x)}{Q(x)}`, reason: "Si hace falta, se divide: queda un polinomio más una fracción propia." },
                    { tex: String.raw`\frac{R}{Q} = \frac{A}{x - \alpha} + \frac{B}{x - \beta}`, reason: "Una fracción simple por cada raíz (y por cada potencia, si es múltiple)." },
                    { tex: String.raw`R(x) = A\,(x - \beta) + B\,(x - \alpha)`, reason: "Se quita el denominador y se dan a x los valores de las raíces para sacar A y B." },
                    { tex: String.raw`\int \frac{P}{Q} = \int C + A\ln|x - \alpha| + B\ln|x - \beta| + c`, reason: "Cada sumando es inmediato." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: las fracciones simples</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Descompón <M tex={String.raw`\frac{3x}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}`} />: ajusta A y B hasta que la curva morada se pose sobre la azul.
                </p>
                <p className="nb-caption">A manda cerca de x = 1 y B cerca de x = −2.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure a={state.a} b={state.b} solved={solved} onChange={(a, b) => setState({ a, b, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
