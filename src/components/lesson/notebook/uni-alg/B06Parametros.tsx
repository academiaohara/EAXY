"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { Hoja, MatrizSvg } from "./matriz";
import { B06_DOUBTS } from "./tema2-dudas";
import { LEVEL, R6, checkR6, detR6 } from "./tema2";

/** Álgebra Lineal · Tema 2 · 6. Discutir un sistema con parámetros: determinante, valores especiales y homogéneos. */

type State = { valores: number[]; checked: boolean };
const INITIAL: State = { valores: R6.valores, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.valores) &&
    s.valores.length === 3 &&
    s.valores.every((v) => typeof v === "number" && v >= R6.min && v <= R6.max && Number.isInteger(v / R6.paso));
  return { valores: ok ? (s.valores as number[]) : R6.valores, checked: s.checked === true };
};

const detE = (a: number) => 8 - 2 * a * a;

function DetFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Determinante del sistema en función de a: 8 − 2a², que se anula en a = −2 y a = 2" vista={{ xMin: -4, xMax: 4, yMin: -12, yMax: 10 }} xLabel="a" yLabel="det">
      {(e) => (
        <>
          <Curva e={e} f={detE} />
          {beat >= 1 &&
            [-2, 2].map((a) => (
              <g key={a}>
                <Punto e={e} x={a} y={0} color={CAL.bad} />
                <Rotulo e={e} x={a} y={0} dy={22} color={CAL.bad}>{`a = ${n(a)}`}</Rotulo>
              </g>
            ))}
          {beat >= 1 && <Rotulo e={e} x={0} y={8} dx={10} dy={-6} color={CAL.ok} anchor="start">det ≠ 0: SCD</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function EspecialesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Ampliadas escalonadas para a = 2 y para a = −2: rango 2 en las dos">
      <text x={40} y={30} fontSize={14} fill={CAL.p} fontWeight={700}>
        a = 2
      </text>
      <MatrizSvg x={30} y={40} filas={[[1, 1, -2, 0], [0, 2, -1, 2], [0, 0, 0, 0]]} sep={3} cw={40} pivotes={[[0, 0], [1, 1]]} />
      <text x={40} y={160} fontSize={13} fill={CAL.ok}>
        rg A = rg A* = 2 {"<"} 3: SCI
      </text>
      {beat >= 1 && (
        <>
          <text x={270} y={30} fontSize={14} fill={CAL.p} fontWeight={700}>
            a = −2
          </text>
          <MatrizSvg x={260} y={40} filas={[[1, 1, 2, 0], [0, 2, 3, -2], [0, 0, 0, 0]]} sep={3} cw={40} pivotes={[[0, 0], [1, 1]]} />
          <text x={270} y={160} fontSize={13} fill={CAL.ok}>
            rg A = rg A* = 2 {"<"} 3: SCI
          </text>
          <text x={240} y={230} textAnchor="middle" fontSize={14} fill={CAL.muted}>
            Con det = 0 el rango baja; la ampliada decide entre SCI y SI.
          </text>
        </>
      )}
    </Hoja>
  );
}

function HomogeneoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un sistema homogéneo con rango 2 y tres incógnitas: soluciones en una recta">
      <text x={40} y={34} fontSize={13} fill={CAL.muted}>
        Homogéneo escalonado
      </text>
      <MatrizSvg x={30} y={46} filas={[[1, 1, 2, 0], [0, 1, 3, 0], [0, 0, 0, 0]]} sep={3} cw={40} pivotes={[[0, 0], [1, 1]]} />
      {beat >= 1 && (
        <>
          <text x={270} y={70} fontSize={15} fill={CAL.ink}>
            z = t (libre)
          </text>
          <text x={270} y={100} fontSize={15} fill={CAL.ink}>
            y = −3t
          </text>
          <text x={270} y={130} fontSize={15} fill={CAL.ink}>
            x = −y − 2z = t
          </text>
          <text x={240} y={210} textAnchor="middle" fontSize={16} fill={CAL.ok}>
            (x; y; z) = t (1; −3; 1)
          </text>
          <text x={240} y={240} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Con t = 0 sale la solución nula; con cualquier otro t, no nula.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ valores, solved, onChange }: { valores: number[]; solved: boolean; onChange: (v: number[]) => void }) {
  const ceros = valores.filter((v) => detR6(v) === 0).length;
  return (
    <Grafica
      label="Reto: los valores de α que anulan el determinante del sistema homogéneo"
      vista={{ xMin: -5.5, xMax: 3.5, yMin: -26, yMax: 42 }}
      xLabel="α"
      yLabel="det"
      interactive
      overlay={() => <Lectura x={42} y={14} w={176} lines={["det = (α − 2)(α + 2)(α + 4)", `asas en det = 0: ${ceros} de 3`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Curva e={e} f={detR6} color={solved ? CAL.ok : CAL.f} />
          {valores.map((v, k) => (
            <ArrastreX
              key={k}
              e={e}
              x={v}
              f={detR6}
              label={`Asa ${k + 1}: α = ${n(v)}`}
              min={R6.min}
              max={R6.max}
              paso={R6.paso}
              color={detR6(v) === 0 ? CAL.ok : CAL.p}
              onChange={(x) => onChange(valores.map((w, j) => (j === k ? x : w)))}
            />
          ))}
        </>
      )}
    </Grafica>
  );
}

export default function B06Parametros() {
  const [state, setState] = useNotebookState("alg2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.valores) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Con matriz cuadrada: mirar el determinante", beats: 2, tutor: { doubts: B06_DOUBTS[0] } },
    { title: "Los valores especiales, uno a uno", beats: 2, tutor: { doubts: B06_DOUBTS[1] } },
    { title: "Sistemas homogéneos", beats: 2, tutor: { doubts: B06_DOUBTS[2] } },
    { title: "Cómo se calcula: discutir según a", tutor: { doubts: B06_DOUBTS[3] } },
    { title: "Reto: soluciones no nulas", done: solved, tutor: { doubts: B06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-06" title="Discusión de sistemas con parámetros" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el caso general de un golpe">Con matriz cuadrada: mirar el determinante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el sistema tiene tantas ecuaciones como incógnitas, A es cuadrada. Cuando <M tex="\det A \ne 0" />, rg A = n y también rg A* = n: el sistema es <strong>compatible determinado</strong>.</p>
                    <Formula tex={String.raw`\begin{vmatrix} 1 & 1 & -a \\ a & a & -4 \\ -1 & 1 & 1 \end{vmatrix} = 8 - 2a^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así el estudio se reduce a los valores que anulan el determinante: aquí, a = 2 y a = −2. Para todos los demás, SCD.</p>
                  </Reveal>
                </div>
                <div>
                  <DetFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; sustituir y escalonar">Los valores especiales, uno a uno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En cada valor que anula el determinante se sustituye el parámetro y se escalona la ampliada. Con a = 2 en <M tex="x + y - az = 0,\ ax + ay - 4z = 0,\ -x + y + z = a" />, la segunda ecuación es el doble de la primera.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con a = −2 pasa algo parecido. En los dos casos rg A = rg A* = 2, menor que 3: compatible indeterminado, con un parámetro.</p>
                    <Note tone="blue">Si al escalonar queda una fila (0 0 0 | k) con k ≠ 0, el sistema es incompatible.</Note>
                  </Reveal>
                </div>
                <div>
                  <EspecialesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; siempre hay una solución">Sistemas homogéneos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un sistema <strong>homogéneo</strong> todos los términos independientes son 0. Siempre es compatible: X = 0 es solución. La pregunta es si hay otras.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay soluciones no nulas si y solo si rg A {"<"} n. Si A es cuadrada, equivale a <M tex="\det A = 0" />.</p>
                    <Note tone="blue">Las soluciones de un homogéneo forman una recta, un plano… que pasa por el origen.</Note>
                  </Reveal>
                </div>
                <div>
                  <HomogeneoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: discutir según a</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se discute <M tex="x_1 + x_2 = 1,\ x_2 - 2a\,x_3 = -a,\ x_1 + 3a\,x_3 = 5 - a" /> y se estudia cuándo su homogéneo tiene soluciones no nulas.</p>
                  <p className="nb-caption">Es un problema de examen.</p>
                </div>
                <WorkedSteps
                  id="alg2-06-calculo"
                  steps={[
                    { tex: String.raw`\det A = \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & -2a \\ 1 & 0 & 3a \end{vmatrix} = 3a - 2a = a`, reason: "Calculamos el determinante de la matriz de coeficientes." },
                    { tex: String.raw`a \ne 0:\ \text{SCD}`, reason: "Si no se anula, el rango es 3 en A y en A*." },
                    { tex: String.raw`a = 0:\ x_1 + x_2 = 1,\ x_2 = 0,\ x_1 = 5`, reason: "Sustituimos a = 0." },
                    { tex: String.raw`x_1 = 1\ \text{y}\ x_1 = 5:\ \text{SI}`, reason: "Las ecuaciones se contradicen: es incompatible." },
                    { tex: String.raw`\text{homogéneo: soluciones no nulas} \iff a = 0`, reason: "El homogéneo tiene soluciones no nulas justo cuando el determinante es 0." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: soluciones no nulas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este sistema homogéneo tiene soluciones no nulas para tres valores de α. Lleva las tres asas a esos valores.</p>
                <Formula tex={String.raw`\begin{aligned} (\alpha + 3)x - y + z &= 0 \\ 5x + (\alpha - 3)y + z &= 0 \\ 6x - 6y + (\alpha + 4)z &= 0 \end{aligned}`} />
                <p className="nb-caption">Las asas recorren la curva del determinante de 0,5 en 0,5.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure valores={state.valores} solved={solved} onChange={(valores) => setState({ valores, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
