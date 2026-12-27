"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { FlechaPaso, Hoja, MatrizSvg, Regla } from "./matriz";
import { C06_DOUBTS } from "./tema3-dudas";
import { LEVEL, R6, checkR6, matrizR6 } from "./tema3";
import { det, rango } from "./tema2";

/** Álgebra Lineal · Tema 3 · 6. Ecuaciones paramétricas e implícitas de un subespacio y paso de unas a otras. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R6.a, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = Number.isInteger(s.a) && (s.a as number) >= R6.min && (s.a as number) <= R6.max ? (s.a as number) : R6.a;
  return { a, checked: s.checked === true };
};

function ParametricasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De la base de U = ⟨(1, 0, 1), (0, 1, 1)⟩ a sus ecuaciones paramétricas">
      <text x={30} y={40} fontSize={15} fill={CAL.ink}>
        (x, y, z) = λ (1, 0, 1) + μ (0, 1, 1)
      </text>
      {beat >= 1 && (
        <>
          <FlechaPaso x={60} y={84} w={50} label="componente a componente" color={CAL.p} />
          <text x={150} y={130} fontSize={17} fill={CAL.f}>
            x = λ
          </text>
          <text x={150} y={162} fontSize={17} fill={CAL.f}>
            y = μ
          </text>
          <text x={150} y={194} fontSize={17} fill={CAL.f}>
            z = λ + μ
          </text>
          <text x={240} y={256} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Tantos parámetros como vectores de la base: dim U = 2.
          </text>
        </>
      )}
    </Hoja>
  );
}

function ImplicitasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Para eliminar los parámetros se impone que el vector genérico no añada rango a la base">
      <text x={30} y={34} fontSize={13} fill={CAL.muted}>
        La base y un vector genérico en filas
      </text>
      <MatrizSvg x={30} y={46} filas={[[1, 0, 1], [0, 1, 1], ["x", "y", "z"]]} cw={40} marca={(i) => (i === 2 ? CAL.pTint : undefined)} />
      {beat >= 1 && (
        <>
          <text x={220} y={80} fontSize={15} fill={CAL.ink}>
            rango 2 ⇔ det = 0
          </text>
          <text x={220} y={114} fontSize={15} fill={CAL.ink}>
            det = −x − y + z
          </text>
          <text x={220} y={152} fontSize={17} fill={CAL.ok}>
            U: x + y − z = 0
          </text>
          <text x={240} y={226} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            n.º de implícitas = dim V − dim U = 3 − 2 = 1
          </text>
        </>
      )}
    </Hoja>
  );
}

function VueltaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De las implícitas a una base: se resuelve el sistema homogéneo y cada incógnita libre da un vector">
      <text x={30} y={40} fontSize={17} fill={CAL.ok}>
        x + y − z = 0
      </text>
      {beat >= 1 && (
        <>
          <text x={30} y={86} fontSize={15} fill={CAL.ink}>
            z = x + y, con x = λ e y = μ libres
          </text>
          <text x={30} y={124} fontSize={15} fill={CAL.ink}>
            (λ, μ, λ + μ) = λ (1, 0, 1) + μ (0, 1, 1)
          </text>
          <text x={30} y={168} fontSize={16} fill={CAL.f}>
            Base: (1, 0, 1), (0, 1, 1)
          </text>
          <text x={240} y={240} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Variables libres = n − rango del sistema = dimensión de U.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  const m = matrizR6(a);
  const r = rango(m);
  return (
    <Hoja label="Reto: el valor de a para el que w = (1, 2, a) está en U" interactive>
      <text x={40} y={34} fontSize={13} fill={CAL.muted}>
        u₁, u₂ y w en filas
      </text>
      <MatrizSvg x={40} y={46} filas={m} cw={46} ch={34} color={solved ? CAL.ok : CAL.ink} marca={(i, j) => (i === 2 && j === 2 ? CAL.pTint : undefined)} />
      <Lectura x={250} y={50} w={200} lines={[`det = ${det(m)}`, `rango = ${r}`, r === 2 ? "w es combinación de u₁ y u₂" : "w no está en U"]} tone={solved ? "ok" : "neutral"} />
      <Regla x={90} y={230} w={330} min={R6.min} max={R6.max} valor={a} nombre="a" label={`Tercera componente de w: a = ${a}`} onChange={onChange} />
    </Hoja>
  );
}

export default function C06Ecuaciones() {
  const [state, setState] = useNotebookState("alg3-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Ecuaciones paramétricas", beats: 2, tutor: { doubts: C06_DOUBTS[0] } },
    { title: "Ecuaciones implícitas", beats: 2, tutor: { doubts: C06_DOUBTS[1] } },
    { title: "De las implícitas a una base", beats: 2, tutor: { doubts: C06_DOUBTS[2] } },
    { title: "Cómo se calcula: implícitas en ℝ⁴", tutor: { doubts: C06_DOUBTS[3] } },
    { title: "Reto: un vector dentro de U", done: solved, tutor: { doubts: C06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-06" title="Ecuaciones paramétricas e implícitas" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; describir U con parámetros">Ecuaciones paramétricas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si U tiene base u₁, …, uₖ, sus vectores son las combinaciones λ₁u₁ + … + λₖuₖ. Igualando componente a componente salen las <strong>ecuaciones paramétricas</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada parámetro recorre todos los reales. Con una base hay tantos parámetros como la dimensión; con un generador con vectores de sobra, sobrarían parámetros.</p>
                    <Note tone="blue">Antes de escribir las paramétricas, se quitan los vectores dependientes del generador.</Note>
                  </Reveal>
                </div>
                <div>
                  <ParametricasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; condiciones sin parámetros">Ecuaciones implícitas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las <strong>implícitas</strong> son ecuaciones lineales homogéneas que cumplen justo los vectores de U. Un vector (x, y, z) está en U si al añadirlo a la base el rango no sube.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esa condición, con menores nulos o escalonando, da las ecuaciones. Se necesitan tantas como lo que le falta a U para llenar V:</p>
                    <Formula tex={String.raw`\text{n.º de implícitas} = \dim V - \dim U`} />
                  </Reveal>
                </div>
                <div>
                  <ImplicitasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; resolver el sistema homogéneo">De las implícitas a una base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las implícitas son un sistema homogéneo. Resolverlo da las paramétricas: las incógnitas libres hacen de parámetros.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Separando lo que multiplica a cada parámetro sale una base. Así se pasa de una descripción a otra en los dos sentidos.</p>
                    <Note tone="blue">
                      Si las implícitas son independientes, <M tex="\dim U = n - \text{n.º de ecuaciones}" />.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <VueltaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: implícitas en ℝ⁴</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Base e implícitas de <M tex="U:\ x_1 = -4b,\ x_2 = -b + 2a,\ x_3 = b + c,\ x_4 = a + c" />, con a, b, c reales.
                  </p>
                  <p className="nb-caption">Se separan los parámetros para la base y se eliminan para las implícitas.</p>
                </div>
                <WorkedSteps
                  id="alg3-06-calculo"
                  steps={[
                    { tex: String.raw`(x_1, x_2, x_3, x_4) = a(0, 2, 0, 1) + b(-4, -1, 1, 0) + c(0, 0, 1, 1)`, reason: "Separamos lo que multiplica a cada parámetro." },
                    { tex: String.raw`\operatorname{rg} = 3 \Rightarrow \dim U = 3,\quad 4 - 3 = 1 \text{ implícita}`, reason: "Los tres vectores son libres: son base y falta una ecuación." },
                    { tex: String.raw`b = -\tfrac{x_1}{4},\quad c = x_3 + \tfrac{x_1}{4},\quad a = x_4 - x_3 - \tfrac{x_1}{4}`, reason: "Despejamos los parámetros con la primera, la tercera y la cuarta ecuación." },
                    { tex: String.raw`x_2 = -b + 2a = -\tfrac{x_1}{4} - 2x_3 + 2x_4`, reason: "Sustituimos en la segunda, la que no hemos usado." },
                    { tex: String.raw`U:\ x_1 + 4x_2 + 8x_3 - 8x_4 = 0`, reason: "Multiplicamos por 4 y pasamos todo a un lado." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un vector dentro de U</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">U = ⟨(1, 0, 1), (0, 1, 1)⟩. Mueve a hasta que w = (1, 2, a) esté en U.</p>
                <p className="nb-caption">La tarjeta da el determinante y el rango de la matriz con u₁, u₂ y w en filas.</p>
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
