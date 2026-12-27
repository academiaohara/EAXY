"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { FlechaPaso, Hoja, MatrizSvg, Regla } from "./matriz";
import { B04_DOUBTS } from "./tema2-dudas";
import { LEVEL, R4, checkR4, escalonadaR4, pivotes, rango, matrizR4 } from "./tema2";

/** Álgebra Lineal · Tema 2 · 4. Matriz escalonada, método de Gauss y rango. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R4.a, b: R4.b, checked: false };
const entero = (v: unknown, fb: number) => (typeof v === "number" && Number.isInteger(v) && v >= R4.min && v <= R4.max ? v : fb);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: entero(s.a, R4.a), b: entero(s.b, R4.b), checked: s.checked === true };
};

/** Escalera que separa los ceros de debajo de los pivotes. */
function Escalera({ x, y, cw, ch, piv }: { x: number; y: number; cw: number; ch: number; piv: [number, number][] }) {
  let d = "";
  piv.forEach(([i, j], k) => {
    const px = x + 10 + j * cw;
    const py = y + i * ch;
    d += `${k === 0 ? "M" : "L"}${px},${py} L${px},${py + ch} `;
    const next = piv[k + 1];
    if (next) d += `L${x + 10 + next[1] * cw},${py + ch} `;
  });
  return <path d={d} fill="none" stroke={CAL.ok} strokeWidth={1.6} strokeDasharray="5 4" />;
}

function EscalonadaFigure({ beat }: { beat: number }) {
  const esc = [
    [2, 1, -1, 3],
    [0, 3, 2, 1],
    [0, 0, 0, 4],
  ];
  const red = [
    [1, 0, -1, 0],
    [0, 1, 2, 0],
    [0, 0, 0, 1],
  ];
  const piv = pivotes(esc);
  return (
    <Hoja label="Matriz escalonada con sus pivotes y su escalonada reducida">
      <text x={40} y={34} fontSize={13} fill={CAL.muted}>
        Escalonada
      </text>
      <MatrizSvg x={30} y={46} filas={esc} pivotes={piv} />
      <Escalera x={30} y={46} cw={44} ch={30} piv={piv} />
      {beat >= 1 && (
        <>
          <text x={270} y={34} fontSize={13} fill={CAL.muted}>
            Escalonada reducida
          </text>
          <MatrizSvg x={262} y={46} filas={red} pivotes={pivotes(red)} cw={44} />
        </>
      )}
      <text x={240} y={200} textAnchor="middle" fontSize={15} fill={CAL.ok}>
        Cada pivote está a la derecha del de arriba
      </text>
      {beat >= 1 && (
        <text x={240} y={232} textAnchor="middle" fontSize={15} fill={CAL.p}>
          Reducida: pivotes 1 y ceros encima de ellos
        </text>
      )}
    </Hoja>
  );
}

function GaussFigure({ beat }: { beat: number }) {
  const a = [
    [1, 3, 1, 0],
    [2, -1, 1, 1],
    [-1, 11, 1, -2],
    [-1, 1, 1, 3],
  ];
  const b = [
    [1, 3, 1, 0],
    [0, -7, -1, 1],
    [0, 14, 2, -2],
    [0, 4, 2, 3],
  ];
  const cw = 36;
  return (
    <Hoja label="Gauss sobre una matriz 4 × 4: ceros bajo los pivotes, columna a columna">
      <MatrizSvg x={2} y={70} filas={a} cw={cw} ch={30} fontSize={15} />
      {beat >= 1 && (
        <>
          <FlechaPaso x={170} y={130} w={32} label="1.ª col." />
          <MatrizSvg x={206} y={70} filas={b} cw={cw} ch={30} fontSize={15} marca={(i, j) => (i > 0 && j === 0 ? CAL.okTint : undefined)} />
        </>
      )}
      {beat >= 2 && (
        <>
          <text x={240} y={250} textAnchor="middle" fontSize={14} fill={CAL.p}>
            F₃ + 2F₂ = 0 y 7F₄ + 4F₂ = (0 0 10 25)
          </text>
          <text x={240} y={276} textAnchor="middle" fontSize={14} fill={CAL.ok}>
            Quedan 3 filas no nulas: rango 3
          </text>
        </>
      )}
    </Hoja>
  );
}

function RangoFigure({ beat }: { beat: number }) {
  const m = [
    [1, 2, 0, 1],
    [0, 0, 3, 1],
    [0, 0, 0, 0],
  ];
  return (
    <Hoja label="Rango: número de pivotes de una escalonada; aquí, 2">
      <MatrizSvg x={130} y={50} filas={m} pivotes={beat >= 1 ? pivotes(m) : []} cw={48} ch={36} />
      {beat >= 1 && (
        <>
          <text x={240} y={210} textAnchor="middle" fontSize={16} fill={CAL.ok}>
            2 pivotes: rango 2
          </text>
          <text x={240} y={240} textAnchor="middle" fontSize={14} fill={CAL.muted}>
            2 filas independientes; la tercera era combinación de las otras
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (a: number, b: number) => void }) {
  const esc = escalonadaR4(a, b);
  const r = rango(matrizR4(a, b));
  return (
    <Hoja label="Reto: valores de a y b que dejan la matriz con rango 2" interactive>
      <text x={30} y={22} fontSize={13} fill={CAL.muted}>
        Escalonada de M(a; b)
      </text>
      <MatrizSvg x={20} y={32} filas={esc} cw={48} ch={32} pivotes={pivotes(esc)} color={solved ? CAL.ok : CAL.ink} />
      <Lectura x={300} y={60} w={160} lines={[`a = ${a};  b = ${b}`, `rango = ${r}`]} tone={solved ? "ok" : "neutral"} />
      <Regla x={60} y={204} w={380} min={R4.min} max={R4.max} valor={a} nombre="a" label={`Parámetro a: ${a}`} onChange={(v) => onChange(v, b)} />
      <Regla x={60} y={266} w={380} min={R4.min} max={R4.max} valor={b} nombre="b" label={`Parámetro b: ${b}`} color={CAL.g} onChange={(v) => onChange(a, v)} />
    </Hoja>
  );
}

export default function B04Rango() {
  const [state, setState] = useNotebookState("alg2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Matriz escalonada", beats: 2, tutor: { doubts: B04_DOUBTS[0] } },
    { title: "El método de Gauss", beats: 3, tutor: { doubts: B04_DOUBTS[1] } },
    { title: "Rango de una matriz", beats: 2, tutor: { doubts: B04_DOUBTS[2] } },
    { title: "Cómo se calcula: el rango con parámetros", tutor: { doubts: B04_DOUBTS[3] } },
    { title: "Reto: bajar el rango a 2", done: solved, tutor: { doubts: B04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-04" title="Escalonada y rango" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una escalera de pivotes">Matriz escalonada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>pivote</strong> de una fila es su primer número distinto de 0. Una matriz es <strong>escalonada</strong> si cada pivote está más a la derecha que el de la fila de arriba y las filas de ceros van al final.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es <strong>escalonada reducida</strong> si además los pivotes valen 1 y son lo único que no es 0 en su columna. Cada matriz tiene una sola escalonada reducida.</p>
                  </Reveal>
                </div>
                <div>
                  <EscalonadaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ceros columna a columna">El método de Gauss</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para escalonar se usan las <strong>operaciones elementales</strong>: intercambiar filas, multiplicar una fila por un número no nulo y sumar a una fila un múltiplo de otra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se toma un pivote y se hacen ceros debajo de él con <M tex="F_i - \frac{a_{i1}}{a_{11}}F_1" />. Después se pasa a la columna siguiente sin tocar la primera fila.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si aparece una fila de ceros, se manda al final. Lo que queda es una escalonada <strong>equivalente</strong>: tiene el mismo rango que la de partida.</p>
                  </Reveal>
                </div>
                <div>
                  <GaussFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuántas filas cuentan de verdad">Rango de una matriz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>rango</strong> es el número de filas linealmente independientes, que coincide con el de columnas independientes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se lee en una escalonada: es el <strong>número de pivotes</strong>. También es el mayor orden de un menor con determinante distinto de 0.</p>
                    <Formula tex={String.raw`\operatorname{rg} A \le \min(m,\ n)`} />
                    <Note tone="blue">Una matriz cuadrada n × n tiene rango n si y solo si su determinante no es 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <RangoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el rango con parámetros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Rango, según a y b, de <M tex="M = \begin{pmatrix} 1 & 1 & 1 & 0 \\ 1 & 1-a & 1-a & 0 \\ 3 & 3-2a & 4-3a & b-2 \\ 2 & 2-a & 3-2a & b-2 \end{pmatrix}" />.</p>
                  <p className="nb-caption">Se escalona sin dividir entre nada que pueda ser 0, y al final se mira qué pivotes dependen de los parámetros.</p>
                </div>
                <WorkedSteps
                  id="alg2-04-calculo"
                  steps={[
                    { tex: String.raw`F_2 - F_1,\ F_3 - 3F_1,\ F_4 - 2F_1:\ (0\ \ {-a}\ \ {-a}\ \ 0),\ (0\ \ {-2a}\ \ 1{-}3a\ \ b{-}2),\ (0\ \ {-a}\ \ 1{-}2a\ \ b{-}2)`, reason: "Hacemos ceros en la primera columna." },
                    { tex: String.raw`F_3 - 2F_2,\ F_4 - F_2:\ (0\ \ 0\ \ 1{-}a\ \ b{-}2),\ (0\ \ 0\ \ 1{-}a\ \ b{-}2)`, reason: "Restamos la segunda fila para hacer ceros en la segunda columna." },
                    { tex: String.raw`F_4 - F_3 = (0\ \ 0\ \ 0\ \ 0)`, reason: "Las dos últimas filas son iguales: una se anula." },
                    { tex: String.raw`a \ne 0,\ a \ne 1:\ \operatorname{rg} M = 3`, reason: "Con a distinto de 0 y de 1 hay tres pivotes." },
                    { tex: String.raw`a = 0:\ \operatorname{rg} M = 2;\quad a = 1:\ \operatorname{rg} M = 3\ (b \ne 2),\ 2\ (b = 2)`, reason: "Estudiamos aparte los valores que anulan un pivote." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: bajar el rango a 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve a y b hasta que la matriz M del examen tenga rango 2.</p>
                <p className="nb-caption">La escalonada y sus pivotes se recalculan al momento. Las asas saltan de 1 en 1; con el teclado, ← y →.</p>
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
