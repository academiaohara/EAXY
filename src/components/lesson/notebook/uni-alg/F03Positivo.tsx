"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Vector } from "./plano";
import { Hoja, Linea, MatrizSvg, Regla } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRango } from "./hojas";
import { CurvaNivel } from "./euclides";
import { F03_DOUBTS } from "./tema6-dudas";
import { LEVEL, R3, checkR3, matrizR3 } from "./tema6";

/** Álgebra Lineal · Tema 6 · 3. ¿Es un producto escalar?: descartes rápidos, criterio de Sylvester y método de Gauss. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R3.a, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R3.min, R3.max, R3.paso) ? s.a : R3.a, checked: s.checked === true };
};

/** Tres matrices que se descartan de un vistazo. */
function DescarteFigure({ beat }: { beat: number }) {
  const casos = [
    { m: [[1, 2], [0, 3]], por: "no es simétrica", marca: (i: number, j: number) => (i !== j ? CAL.badTint : undefined) },
    { m: [[2, 1], [1, 0]], por: "un 0 en la diagonal", marca: (i: number, j: number) => (i === 1 && j === 1 ? CAL.badTint : undefined) },
    { m: [[1, 3], [3, 2]], por: "determinante −7", marca: undefined },
  ];
  return (
    <Hoja label="Tres matrices que no pueden ser de Gram: una no es simétrica, otra tiene un cero en la diagonal y otra tiene determinante negativo">
      {casos.slice(0, beat >= 1 ? 3 : 2).map((c, k) => (
        <g key={k}>
          <MatrizSvg x={70} y={24 + k * 98} filas={c.m} cw={46} ch={36} marca={c.marca} />
          <path d={`M212,${50 + k * 98} l20,20 m0,-20 l-20,20`} stroke={CAL.bad} strokeWidth={3} strokeLinecap="round" />
          <Tx x={256} y={66 + k * 98} size={18} color={CAL.bad}>{c.por}</Tx>
        </g>
      ))}
    </Hoja>
  );
}

const G: number[][] = [[1, 1, -1], [1, 2, 0], [-1, 0, 3]];
/** Menores principales de (1 1 −1; 1 2 0; −1 0 3): 1, 1 y 1. */
function SylvesterFigure({ beat }: { beat: number }) {
  const c = 54;
  const colores = [CAL.f, CAL.g, CAL.ok];
  return (
    <Hoja label="Los tres menores principales de G, encajados desde la esquina superior izquierda, valen 1, 1 y 1">
      <MatrizSvg x={40} y={64} filas={G} cw={c} ch={c} fontSize={22} />
      {[1, 2, 3].slice(0, beat >= 1 ? 3 : 1).reverse().map((k) => (
        <rect key={k} x={50 + 5 - k} y={64 + 5 - k} width={k * c - 10 + 2 * k} height={k * c - 10 + 2 * k} rx={8} fill="none" stroke={colores[k - 1]} strokeWidth={2.4} />
      ))}
      <Tx x={270} y={96} size={20} color={CAL.f}>1 &gt; 0</Tx>
      {beat >= 1 && (
        <>
          <Tx x={270} y={152} size={20} color={CAL.g}>1 · 2 − 1 · 1 = 1 &gt; 0</Tx>
          <Tx x={270} y={208} size={20} color={CAL.ok}>det G = 1 &gt; 0</Tx>
          <Tx x={240} y={280} size={18} anchor="middle" color={CAL.ok} bold>sí es una matriz de Gram</Tx>
        </>
      )}
    </Hoja>
  );
}

/** x² + 4xy + 5y² = (x + 2y)² + y²: en la base (1; 0), (−2; 1) la matriz es la identidad. */
function CuadradosFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La elipse de x · x = 1 para el cuadrado escalar x₁² + 4x₁x₂ + 5x₂², con la base u₁ = (1; 0), u₂ = (−2; 1) en la que G es diagonal" centro={[0, 0]} alto={3.8} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <CurvaNivel e={e} g={[[1, 2], [2, 5]]} color={CAL.f} />
          <Rotulo e={e} x={1.6} y={-1} dx={14} dy={18} color={CAL.f} anchor="start" size={15}>x · x = 1</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[1, 0]} color={CAL.ok} width={2.8} />
              <Vector e={e} b={[-2, 1]} color={CAL.ok} width={2.8} />
              <Rotulo e={e} x={1} y={0} dx={10} dy={-10} color={CAL.ok} anchor="start" size={15}>u₁ = (1; 0)</Rotulo>
              <Rotulo e={e} x={-2} y={1} dx={-6} dy={-12} color={CAL.ok} size={15}>u₂ = (−2; 1)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  return (
    <PlanoUnidad
      label="Reto: mover a hasta el primer valor en el que deja de haber producto escalar"
      centro={[0, -0.6]}
      alto={5}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={16} y={14} w={128} lines={[`a = ${n(a)}`, `det G = ${n(4 - a * a)}`]} tone={solved ? "ok" : "neutral"} />
          <rect x={56} y={254} width={376} height={56} rx={10} fill={CAL.card} stroke={CAL.cardBorder} />
          <Regla x={104} y={274} w={300} min={R3.min} max={R3.max} valor={a} paso={R3.paso} nombre="a" label={`Valor de a: ${n(a)}`} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </g>
      )}
    >
      {(e) => (
        <>
          {Math.abs(a) === 2 ? (
            <>
              <Linea e={e} a={1} b={a} c={1} color={solved ? CAL.ok : CAL.f} />
              <Linea e={e} a={1} b={a} c={-1} color={solved ? CAL.ok : CAL.f} />
            </>
          ) : (
            <CurvaNivel e={e} g={matrizR3(a)} color={CAL.f} />
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F03Positivo() {
  const [state, setState] = useNotebookState("alg6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.a) : null;
  return (
    <Leccion
      id="alg6-03"
      title="¿Es un producto escalar?"
      level={LEVEL}
      dudas={F03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Descartar de un vistazo",
          eyebrow: "lo que toda matriz de Gram cumple",
          textos: [
            <p key="a">Una matriz de Gram es simétrica y tiene la diagonal positiva, porque en ella están los cuadrados de los vectores de la base. Si falla algo de esto, no hay producto escalar.</p>,
            <>
              <p>También su determinante es positivo.</p>
              <Note tone="blue">Cumplir esto no siempre basta: en orden 3 o más hay que aplicar el criterio completo.</Note>
            </>,
          ],
          figura: (beat) => <DescarteFigure beat={beat} />,
        },
        {
          titulo: "Criterio de Sylvester",
          eyebrow: "todos los menores principales",
          textos: [
            <p key="a">
              Los <strong>menores principales</strong> son los determinantes que crecen desde la esquina superior izquierda: el de orden 1, el de orden 2, hasta el de toda la matriz.
            </p>,
            <>
              <p>Una matriz simétrica G es de un producto escalar si y solo si todos son positivos:</p>
              <Formula tex={String.raw`\Delta_1 > 0,\quad \Delta_2 > 0,\ \dots,\ \Delta_n > 0`} />
              <Note tone="blue">Es la forma más rápida cuando hay un parámetro.</Note>
            </>,
          ],
          figura: (beat) => <SylvesterFigure beat={beat} />,
        },
        {
          titulo: "Método de Gauss",
          eyebrow: "completar cuadrados",
          textos: [
            <>
              <p>Se escribe el cuadrado escalar como suma de cuadrados. Si hay n, todos con coeficiente positivo, es un producto escalar.</p>
              <Formula tex={String.raw`x_1^2 + 4x_1x_2 + 5x_2^2 = (x_1 + 2x_2)^2 + x_2^2`} />
            </>,
            <>
              <p>Cada paréntesis es una coordenada nueva. En la base que les corresponde, la matriz de Gram es diagonal:</p>
              <Formula tex={String.raw`G_1 = C^t G\, C = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`} />
              <Note tone="blue">Este método, además de decidir, da una base en la que G es diagonal.</Note>
            </>,
          ],
          figura: (beat) => <CuadradosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el método de Gauss",
        lead: (
          <>
            ¿Es <M tex="q(x, y, z) = x^2 + 2y^2 + 3z^2 + 2xy - 2xz" /> un cuadrado escalar? Si lo es, da una base en la que su matriz sea diagonal.
          </>
        ),
        caption: "Se agrupa todo lo que lleva x, después lo que lleva y, y así hasta el final.",
        steps: [
          { tex: String.raw`q = (x + y - z)^2 + y^2 + 2yz + 2z^2`, reason: "Metemos en un cuadrado todo lo que lleva x y compensamos lo que sobra: −y² − z² + 2yz." },
          { tex: String.raw`q = (x + y - z)^2 + (y + z)^2 + z^2`, reason: "Repetimos con y. Salen tres cuadrados con coeficiente positivo: sí es un cuadrado escalar." },
          { tex: String.raw`\hat x = x + y - z,\quad \hat y = y + z,\quad \hat z = z`, reason: "Cada paréntesis es una coordenada nueva." },
          { tex: String.raw`z = \hat z,\quad y = \hat y - \hat z,\quad x = \hat x - \hat y + 2\hat z`, reason: "Despejamos las coordenadas de partida, empezando por la última." },
          { tex: String.raw`B' = \{(1, 0, 0),\ (-1, 1, 0),\ (2, -1, 1)\},\quad G' = I`, reason: "Los coeficientes de cada coordenada nueva dan los vectores de la base. En la diagonal van los coeficientes de los cuadrados." },
        ],
      }}
      reto={{
        titulo: "Reto: cuándo deja de serlo",
        lead: (
          <>
            Desde a = 0, mueve a hasta el primer valor con el que <M tex="G = \begin{pmatrix} 1 & a \\ a & 4 \end{pmatrix}" /> deja de dar un producto escalar.
          </>
        ),
        caption: "La curva son los vectores con x · x = 1. Mientras sea una elipse, hay producto escalar.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} solved={result?.ok === true} onChange={(a) => setState({ a, checked: false })} />,
      }}
    />
  );
}
