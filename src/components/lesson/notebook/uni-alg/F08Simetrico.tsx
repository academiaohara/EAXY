"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { BotonSvg, CAL, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { AnguloRecto, Vector } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRango } from "./hojas";
import { F08_DOUBTS } from "./tema6-dudas";
import { G8, LEVEL, R8, checkR8, matrizR8 } from "./tema6";
import { producto } from "./tema2";

/** Álgebra Lineal · Tema 6 · 8. Operador simétrico: definición, criterio GA simétrica y propiedades. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R8.a, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R8.min, R8.max) ? s.a : R8.a, checked: s.checked === true };
};

const fuera = (i: number, j: number) => (i !== j ? CAL.okTint : undefined);

/** A = (2 1; 1 2), u = (1; 0), v = (1; 1): T(u) = (2; 1), T(v) = (3; 3) y los dos productos valen 3. */
function DefinicionFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Con T(x; y) = (2x + y; x + 2y), u = (1; 0) y v = (1; 1), los productos u · T(v) y T(u) · v valen 3" centro={[1.9, 1.4]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={[3, 3]} color={CAL.g} dashed />
          <Vector e={e} b={[1, 1]} color={CAL.g} width={3} />
          <Vector e={e} b={[2, 1]} color={CAL.f} dashed />
          <Vector e={e} b={[1, 0]} color={CAL.f} width={3} />
          <Rotulo e={e} x={1} y={0} dx={4} dy={-8} color={CAL.f} anchor="start" size={16}>u</Rotulo>
          <Rotulo e={e} x={2} y={1} dx={12} dy={6} color={CAL.f} anchor="start" size={16}>T(u) = (2; 1)</Rotulo>
          <Rotulo e={e} x={1} y={1} dx={-12} dy={-2} color={CAL.g} anchor="end" size={16}>v</Rotulo>
          <Rotulo e={e} x={3} y={3} dx={12} dy={10} color={CAL.g} anchor="start" size={16}>T(v) = (3; 3)</Rotulo>
          {beat >= 1 && (
            <Rotulo e={e} x={3.4} y={1.9} color={CAL.ok} size={17} bold>u · T(v) = T(u) · v = 3</Rotulo>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

/** G = (1 0; 0 2), A = (3 2; 1 2): A no es simétrica, GA = (3 2; 2 4) sí. */
function CriterioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La matriz A = (3 2; 1 2) no es simétrica, pero G por A sí lo es: el operador es simétrico">
      <Tx x={44} y={90} size={19}>G =</Tx>
      <MatrizSvg x={86} y={46} filas={G8} cw={46} ch={38} fontSize={19} />
      <Tx x={262} y={90} size={19}>A =</Tx>
      <MatrizSvg x={304} y={46} filas={matrizR8(2)} cw={46} ch={38} fontSize={19} marca={(i, j) => (i !== j ? CAL.badTint : undefined)} />
      <Tx x={360} y={148} size={15} anchor="middle" color={CAL.bad}>no es simétrica</Tx>
      {beat >= 1 && (
        <>
          <Tx x={134} y={234} size={20} color={CAL.ok} bold>GA =</Tx>
          <MatrizSvg x={190} y={184} filas={producto(G8, matrizR8(2))} cw={56} ch={42} fontSize={20} marca={fuera} />
          <Tx x={256} y={298} size={16} anchor="middle" color={CAL.ok}>sí es simétrica: T es un operador simétrico</Tx>
        </>
      )}
    </Hoja>
  );
}

/** A = (2 1; 1 2) con el producto usual: rectas propias y = x (λ = 3) e y = −x (λ = 1), perpendiculares. */
function PropiedadesFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Los subespacios propios de un operador simétrico son ortogonales: S(3), la recta y = x, y S(1), la recta y = −x" centro={[0, 0.2]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} width={1.6} />
          <Linea e={e} a={1} b={1} c={0} color={CAL.g} width={1.6} />
          <Rotulo e={e} x={1.8} y={1.8} dx={14} dy={8} color={CAL.f} anchor="start" size={16}>S(3)</Rotulo>
          <Rotulo e={e} x={-1.8} y={1.8} dx={-14} dy={8} color={CAL.g} anchor="end" size={16}>S(1)</Rotulo>
          {beat >= 1 && (
            <>
              <AnguloRecto e={e} u={[1, 1]} v={[-1, 1]} />
              <Vector e={e} b={[1, 1]} color={CAL.f} width={3} />
              <Vector e={e} b={[-1, 1]} color={CAL.g} width={3} />
              <Rotulo e={e} x={1} y={1} dx={12} dy={16} color={CAL.f} anchor="start" size={16}>(1; 1)</Rotulo>
              <Rotulo e={e} x={-1} y={1} dx={-12} dy={16} color={CAL.g} anchor="end" size={16}>(−1; 1)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  return (
    <Hoja label="Reto: cambiar a hasta que G por A sea simétrica" interactive>
      <Tx x={38} y={84} size={19}>G =</Tx>
      <MatrizSvg x={80} y={40} filas={G8} cw={46} ch={38} fontSize={19} />
      <Tx x={236} y={84} size={19}>A =</Tx>
      <MatrizSvg x={278} y={40} filas={matrizR8(a)} cw={46} ch={38} fontSize={19} marca={(i, j) => (i === 0 && j === 1 ? CAL.pTint : undefined)} />
      <BotonSvg x={410} y={30} w={40} h={30} label="Aumentar a" text="+" disabled={a >= R8.max} onPress={() => onChange(a + 1)} />
      <Tx x={430} y={84} size={17} anchor="middle" color={CAL.p} bold>{`a = ${n(a)}`}</Tx>
      <BotonSvg x={410} y={98} w={40} h={30} label="Disminuir a" text="−" disabled={a <= R8.min} onPress={() => onChange(a - 1)} />
      <Tx x={134} y={228} size={20} color={solved ? CAL.ok : CAL.ink} bold>GA =</Tx>
      <MatrizSvg x={190} y={178} filas={producto(G8, matrizR8(a))} cw={56} ch={42} fontSize={20} color={solved ? CAL.ok : CAL.ink} marca={(i, j) => (i !== j ? (solved ? CAL.okTint : CAL.gTint) : undefined)} />
    </Hoja>
  );
}

export default function F08Simetrico() {
  const [state, setState] = useNotebookState("alg6-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.a) : null;
  return (
    <Leccion
      id="alg6-08"
      title="Operadores simétricos"
      level={LEVEL}
      dudas={F08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué es un operador simétrico",
          eyebrow: "T puede cambiar de lado",
          textos: [
            <>
              <p>
                Un endomorfismo T de un espacio euclídeo es un <strong>operador simétrico</strong> si, dentro del producto escalar, se puede pasar de un vector al otro:
              </p>
              <Formula tex={String.raw`u \cdot T(v) = T(u) \cdot v \quad \forall u, v \in V`} />
            </>,
            <>
              <p>En el dibujo, T(x, y) = (2x + y, x + 2y) con el producto usual. Los dos productos dan 3.</p>
              <Note tone="blue">Es una propiedad de T y del producto escalar juntos: con otro producto, el mismo T puede no ser simétrico.</Note>
            </>,
          ],
          figura: (beat) => <DefinicionFigure beat={beat} />,
        },
        {
          titulo: "El criterio con matrices",
          eyebrow: "se mira GA, no A",
          textos: [
            <>
              <p>Con G la matriz de Gram y A la matriz de T, las dos en la misma base, la condición queda así:</p>
              <Formula tex={String.raw`GA = A^t G`} />
            </>,
            <>
              <p>
                Es decir, T es simétrico si y solo si la matriz <strong>GA es simétrica</strong>.
              </p>
              <Note tone="blue">Si la base es ortonormal, G = I y basta con que A sea simétrica. En otra base, mirar solo A lleva a error.</Note>
            </>,
          ],
          figura: (beat) => <CriterioFigure beat={beat} />,
        },
        {
          titulo: "Lo que se puede asegurar",
          eyebrow: "valores y vectores propios",
          textos: [
            <p key="a">Todas las raíces del polinomio característico de un operador simétrico son reales, y en cada una la dimensión del subespacio propio es igual a la multiplicidad: siempre es diagonalizable.</p>,
            <>
              <p>Además, los vectores propios de valores distintos son ortogonales:</p>
              <Formula tex={String.raw`\lambda \ne \mu \Rightarrow S(\lambda) \perp S(\mu)`} />
              <Note tone="blue">Si T no es simétrico esto puede fallar: dos vectores propios de valores distintos son independientes, pero no tienen por qué ser ortogonales.</Note>
            </>,
          ],
          figura: (beat) => <PropiedadesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un parámetro para que sea simétrico",
        lead: (
          <>
            ¿Para qué valor de a es simétrico el operador de matriz <M tex="A = \begin{pmatrix} 3 & a & 0 \\ 0 & -1 & 0 \\ -2 & 4 & -1 \end{pmatrix}" /> con el producto de matriz <M tex="G = \begin{pmatrix} 2 & -3 & 3 \\ -3 & 5 & -4 \\ 3 & -4 & 6 \end{pmatrix}" />?
          </>
        ),
        caption: "Las dos matrices están en la misma base. Se multiplica y se comparan las parejas.",
        steps: [
          { tex: String.raw`GA = \begin{pmatrix} 0 & 2a + 15 & -3 \\ -1 & -3a - 21 & 4 \\ -3 & 3a + 28 & -6 \end{pmatrix}`, reason: "Multiplicamos G por A, en ese orden." },
          { tex: String.raw`2a + 15 = -1,\quad -3 = -3,\quad 3a + 28 = 4`, reason: "Igualamos cada número con el de la posición simétrica." },
          { tex: String.raw`a = -8`, reason: "Las dos ecuaciones con a dan el mismo valor. Si dieran valores distintos, no habría ninguno que sirviera." },
        ],
      }}
      reto={{
        titulo: "Reto: arreglar GA",
        lead: "T tiene matriz A en una base con matriz de Gram G. Cambia a hasta que T sea un operador simétrico.",
        caption: "Fíjate en los dos números marcados de GA. La matriz A puede no quedar simétrica.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} solved={result?.ok === true} onChange={(a) => setState({ a, checked: false })} />,
      }}
    />
  );
}
