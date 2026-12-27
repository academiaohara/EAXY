"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { Poligono, Vector, type Cx } from "./plano";
import { Hoja, MatrizSvg, Regla } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRango } from "./hojas";
import { E02_DOUBTS } from "./tema5-dudas";
import { AR2, R2, caracteristico, checkR2, menosLambda } from "./tema5";

/** Álgebra Lineal · Tema 5 · 2. Polinomio característico: raíces, traza y determinante. */

type State = { l: number; checked: boolean };
const INITIAL: State = { l: R2.l, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { l: enRango(s.l, R2.min, R2.max) ? s.l : R2.l, checked: s.checked === true };
};

function EcuacionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De Av = λv se llega a (A − λI)v = 0; hay solución no nula si el determinante de A − λI es 0">
      <Tx x={240} y={44} anchor="middle" size={18}>Av = λv</Tx>
      <Tx x={240} y={78} anchor="middle" size={18}>(A − λI)v = 0</Tx>
      <Tx x={240} y={102} anchor="middle" size={13} color={CAL.muted}>sistema homogéneo</Tx>
      {beat >= 1 && (
        <>
          <MatrizSvg x={40} y={134} filas={[["3 − λ", 1], [2, "2 − λ"]]} cw={64} ch={38} marca={(i, j) => (i === j ? CAL.pTint : undefined)} />
          <Tx x={210} y={176} size={15}>tiene solución no nula si</Tx>
          <Tx x={240} y={252} anchor="middle" size={19} color={CAL.ok} bold>det(A − λI) = 0</Tx>
          <Tx x={240} y={280} anchor="middle" size={13} color={CAL.muted}>λ solo se resta en la diagonal</Tx>
        </>
      )}
    </Hoja>
  );
}

function PolinomioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="El polinomio característico p(λ) = λ² − 5λ + 4 corta el eje en λ = 1 y λ = 4, los valores propios" vista={{ xMin: -0.6, xMax: 5.6, yMin: -3.2, yMax: 6 }} xLabel="λ" yLabel="p(λ)">
      {(e) => (
        <>
          <Curva e={e} f={(x) => x * x - 5 * x + 4} />
          <Rotulo e={e} x={2.5} y={3} color={CAL.f}>p(λ) = λ² − 5λ + 4</Rotulo>
          {beat >= 1 && (
            <>
              <Punto e={e} x={1} y={0} color={CAL.ok} r={6} />
              <Punto e={e} x={4} y={0} color={CAL.ok} r={6} />
              <Rotulo e={e} x={1} y={0} dx={12} dy={-12} color={CAL.ok} anchor="start">λ₁ = 1</Rotulo>
              <Rotulo e={e} x={4} y={0} dx={-12} dy={-12} color={CAL.ok} anchor="end">λ₂ = 4</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function TrazaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La suma de los valores propios es la traza y su producto, el determinante; en una triangular están en la diagonal">
      <MatrizSvg x={40} y={40} filas={AR2} cw={48} ch={38} marca={(i, j) => (i === j ? CAL.pTint : undefined)} />
      <Tx x={190} y={64} size={16} color={CAL.p}>λ₁ + λ₂ = tr A = 3 + 2 = 5</Tx>
      <Tx x={190} y={96} size={16} color={CAL.f}>λ₁λ₂ = det A = 6 − 2 = 4</Tx>
      {beat >= 1 && (
        <>
          <line x1={30} y1={146} x2={450} y2={146} stroke={CAL.cardBorder} strokeWidth={1.4} />
          <MatrizSvg x={40} y={172} filas={[[2, 5, 1], [0, 2, 4], [0, 0, 7]]} cw={42} ch={34} marca={(i, j) => (i === j ? CAL.okTint : undefined)} />
          <Tx x={220} y={208} size={16}>triangular</Tx>
          <Tx x={220} y={236} size={16} color={CAL.ok}>λ = 2 (doble) y λ = 7</Tx>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ l, solved, onChange }: { l: number; solved: boolean; onChange: (l: number) => void }) {
  const m = menosLambda(AR2, l);
  const c1: Cx = [m[0]![0]!, m[1]![0]!];
  const c2: Cx = [m[0]![1]!, m[1]![1]!];
  return (
    <PlanoUnidad
      label="Reto: mover λ hasta que las columnas de A − λI queden alineadas con el mayor valor propio"
      centro={[0.6, -0.5]}
      alto={9.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={34} y={14} w={146} lines={[`λ = ${n(l)}`, `det(A − λI) = ${n(caracteristico(AR2, l))}`]} tone={solved ? "ok" : "neutral"} />
          <rect x={62} y={252} width={376} height={50} rx={8} fill="#fffef7" stroke={CAL.cardBorder} />
          <Regla x={104} y={270} w={310} min={R2.min} max={R2.max} valor={l} nombre="λ" label={`Valor de λ: ${n(l)}`} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={solved ? CAL.ok : CAL.p} fill={solved ? CAL.okTint : CAL.pTint} />
          <Vector e={e} b={c1} color={CAL.f} />
          <Vector e={e} b={c2} color={CAL.g} />
          <Rotulo e={e} x={c1[0]} y={c1[1]} dx={c1[0] > 0 ? 10 : -10} dy={-8} color={CAL.f} anchor={c1[0] > 0 ? "start" : "end"}>c₁</Rotulo>
          <Rotulo e={e} x={c2[0]} y={c2[1]} dx={12} dy={12} color={CAL.g} anchor="start">c₂</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E02Caracteristico() {
  const [state, setState] = useNotebookState("alg5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.l) : null;
  return (
    <Leccion
      id="alg5-02"
      title="Polinomio característico"
      dudas={E02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De la definición a un determinante",
          eyebrow: "cómo se encuentran los valores propios",
          textos: [
            <p key="a">Con la matriz A de T, buscar vectores propios es buscar soluciones no nulas de un sistema homogéneo.</p>,
            <>
              <p>Un sistema homogéneo cuadrado tiene solución no nula justo cuando su determinante es 0. Por eso λ es valor propio si y solo si:</p>
              <Formula tex={String.raw`\det(A - \lambda I) = 0`} />
            </>,
          ],
          figura: (beat) => <EcuacionFigure beat={beat} />,
        },
        {
          titulo: "El polinomio característico",
          eyebrow: "sus raíces son los valores propios",
          textos: [
            <>
              <p>
                Al desarrollar ese determinante sale un polinomio en λ de grado n, el <strong>polinomio característico</strong>:
              </p>
              <Formula tex={String.raw`p(\lambda) = \det(A - \lambda I)`} />
            </>,
            <>
              <p>Sus raíces son los valores propios. Hay como mucho n, contando cada una tantas veces como se repite.</p>
              <Note tone="blue">No depende de la base: dos matrices semejantes tienen el mismo polinomio característico.</Note>
            </>,
          ],
          figura: (beat) => <PolinomioFigure beat={beat} />,
        },
        {
          titulo: "Traza, determinante y triangulares",
          eyebrow: "para comprobar y para ahorrar cuentas",
          textos: [
            <>
              <p>Si se cuentan todas las raíces, también las complejas, la suma es la traza y el producto, el determinante:</p>
              <Formula tex={String.raw`\lambda_1 + \dots + \lambda_n = \operatorname{tr} A,\quad \lambda_1 \cdots \lambda_n = \det A`} />
            </>,
            <>
              <p>En una matriz triangular o diagonal, los valores propios son los números de la diagonal.</p>
              <Note tone="blue">
                En orden 2 se escribe directo: <M tex="p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A" />.
              </Note>
            </>,
          ],
          figura: (beat) => <TrazaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: valores propios en orden 3",
        lead: (
          <>
            Halla los valores propios de <M tex="A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}" />.
          </>
        ),
        caption: "Antes de desarrollar, conviene hacer ceros para que el polinomio salga ya factorizado.",
        steps: [
          { tex: String.raw`p(\lambda) = \begin{vmatrix} 2-\lambda & -1 & -1 \\ -1 & 2-\lambda & -1 \\ -1 & -1 & 2-\lambda \end{vmatrix}`, reason: "Restamos λ en la diagonal." },
          { tex: String.raw`= \begin{vmatrix} -\lambda & -1 & -1 \\ -\lambda & 2-\lambda & -1 \\ -\lambda & -1 & 2-\lambda \end{vmatrix}`, reason: "Sumamos a la primera columna las otras dos: todas las filas suman −λ." },
          { tex: String.raw`= \begin{vmatrix} -\lambda & -1 & -1 \\ 0 & 3-\lambda & 0 \\ 0 & 0 & 3-\lambda \end{vmatrix} = -\lambda(3-\lambda)^2`, reason: "Restamos la primera fila a las otras dos y multiplicamos la diagonal." },
          { tex: String.raw`\lambda = 0\ \text{(simple)},\quad \lambda = 3\ \text{(doble)}`, reason: "Leemos las raíces. Comprobación: 0 + 3 + 3 = 6, que es la traza." },
        ],
      }}
      reto={{
        titulo: "Reto: anular el determinante",
        lead: (
          <>
            Mueve λ en la regla hasta el <strong>mayor</strong> valor propio de <M tex="A = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}" />.
          </>
        ),
        caption: "c₁ y c₂ son las columnas de A − λI. El área del paralelogramo es el valor absoluto del determinante.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure l={state.l} solved={result?.ok === true} onChange={(l) => setState({ l, checked: false })} />,
      }}
    />
  );
}
