"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja, MatrizSvg } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { Sup } from "./euclides";
import { F02_DOUBTS } from "./tema6-dudas";
import { G2, LEVEL, R2, checkR2, gramEnBase } from "./tema6";

/** Álgebra Lineal · Tema 6 · 2. Matriz de Gram: productos de la base, x · y = XᵗGY y cambio de base CᵗGC. */

type State = { u2: Cx; checked: boolean };
const INITIAL: State = { u2: R2.u2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { u2: enRejilla(s.u2, R2.min, R2.max) ? s.u2 : R2.u2, checked: s.checked === true };
};

const diagonal = (i: number, j: number) => (i === j ? CAL.fTint : CAL.gTint);

function GramFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La matriz de Gram lleva en cada posición el producto escalar de dos vectores de la base">
      <Tx x={56} y={92} size={19}>G =</Tx>
      <MatrizSvg x={100} y={36} filas={[["e₁ · e₁", "e₁ · e₂"], ["e₂ · e₁", "e₂ · e₂"]]} cw={104} ch={50} marca={diagonal} fontSize={19} />
      {beat >= 1 && (
        <>
          <Tx x={240} y={182} size={17} anchor="middle" color={CAL.muted}>x · x = 2x₁² + 2x₁x₂ + x₂²</Tx>
          <Tx x={130} y={250} size={19}>G =</Tx>
          <MatrizSvg x={174} y={208} filas={[[2, 1], [1, 1]]} cw={52} ch={38} marca={diagonal} fontSize={19} />
          <Tx x={318} y={250} size={15} color={CAL.g}>2 repartido: 1 y 1</Tx>
        </>
      )}
    </Hoja>
  );
}

/** x = (1; 2), y = (3; −1): XᵗG = (4; 3) y el producto, 9. */
function CuentaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con x = (1; 2) e y = (3; −1), la fila de x por G da (4; 3), y por la columna de y da 9">
      <MatrizSvg x={60} y={66} filas={[[1, 2]]} cw={42} ch={34} marca={() => CAL.fTint} />
      <MatrizSvg x={176} y={48} filas={[[2, 1], [1, 1]]} cw={42} ch={36} />
      <MatrizSvg x={294} y={48} filas={[[3], [-1]]} cw={42} ch={36} marca={() => CAL.pTint} />
      <Tx x={112} y={144} size={16} anchor="middle" color={CAL.f}>x en fila</Tx>
      <Tx x={228} y={144} size={16} anchor="middle">G</Tx>
      <Tx x={326} y={144} size={16} anchor="middle" color={CAL.p}>y en columna</Tx>
      {beat >= 1 && (
        <>
          <MatrizSvg x={92} y={200} filas={[[4, 3]]} cw={42} ch={34} marca={() => CAL.fTint} />
          <MatrizSvg x={208} y={182} filas={[[3], [-1]]} cw={42} ch={36} marca={() => CAL.pTint} />
          <Tx x={288} y={224} size={20} color={CAL.ok} bold>= 12 − 3 = 9</Tx>
        </>
      )}
    </Hoja>
  );
}

/** Base u₁ = (1; 1), u₂ = (−1; 1) con G = (2 1; 1 1): G₁ = (5 −1; −1 1). */
function CambioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La matriz de Gram en la base nueva es la traspuesta de C por G por C">
      <Tx x={34} y={40} size={16} color={CAL.f}>u₁ = (1; 1)</Tx>
      <Tx x={150} y={40} size={16} color={CAL.g}>u₂ = (−1; 1)</Tx>
      <Tx x={34} y={104} size={18}>C =</Tx>
      <MatrizSvg x={74} y={64} filas={[[1, -1], [1, 1]]} cw={44} ch={36} marca={(_, j) => (j === 0 ? CAL.fTint : CAL.gTint)} />
      <Tx x={270} y={104} size={18}>G =</Tx>
      <MatrizSvg x={312} y={64} filas={[[2, 1], [1, 1]]} cw={44} ch={36} />
      {beat >= 1 && (
        <>
          <text x={74} y={226} fontSize={20} fill={CAL.ok} fontWeight={700}>
            <Sup antes="G₁ = C" sup="t" despues="GC =" />
          </text>
          <MatrizSvg x={204} y={178} filas={[[5, -1], [-1, 1]]} cw={56} ch={42} marca={() => CAL.okTint} />
          <Tx x={240} y={296} size={15} anchor="middle" color={CAL.muted}>u₁ · u₁ = 5; u₁ · u₂ = −1; u₂ · u₂ = 1</Tx>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ u2, solved, onChange }: { u2: Cx; solved: boolean; onChange: (u2: Cx) => void }) {
  const g = gramEnBase(G2, [[R2.u1[0], u2[0]], [R2.u1[1], u2[1]]]);
  return (
    <PlanoUnidad
      label="Reto: mover u₂ hasta que la matriz de Gram en la base u₁, u₂ sea (1 2; 2 5)"
      centro={[0.9, -0.3]}
      alto={5.2}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => (
        <g>
          <rect x={318} y={222} width={150} height={78} rx={8} fill={solved ? CAL.okTint : CAL.card} stroke={solved ? CAL.ok : CAL.cardBorder} />
          <Tx x={330} y={266} size={17}>G₁ =</Tx>
          <MatrizSvg x={370} y={230} filas={g} cw={36} ch={31} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Vector e={e} b={R2.u1} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={1} y={0} dx={2} dy={-10} color={CAL.f} size={15}>u₁</Rotulo>
          <Vector e={e} b={u2} color={solved ? CAL.ok : CAL.g} width={2.8} />
          <ArrastreRejilla e={e} z={u2} label={`Vector u₂: (${u2[0]}; ${u2[1]})`} min={R2.min} max={R2.max} color={solved ? CAL.ok : CAL.g} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F02Gram() {
  const [state, setState] = useNotebookState("alg6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.u2) : null;
  return (
    <Leccion
      id="alg6-02"
      title="Matriz de Gram"
      level={LEVEL}
      dudas={F02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Los productos de la base",
          eyebrow: "todo el producto en una matriz",
          textos: [
            <>
              <p>
                La <strong>matriz de Gram</strong> G de un producto escalar en una base B lleva en la fila i y columna j el producto de los vectores i y j de la base.
              </p>
              <Formula tex={String.raw`g_{ij} = e_i \cdot e_j`} />
            </>,
            <>
              <p>Es simétrica. Desde el cuadrado escalar se lee así: los coeficientes de los cuadrados van a la diagonal y los de los productos cruzados se reparten entre dos.</p>
              <Note tone="blue">Si 5x₁x₃ aparece en el cuadrado escalar, en las posiciones (1, 3) y (3, 1) va 5/2.</Note>
            </>,
          ],
          figura: (beat) => <GramFigure beat={beat} />,
        },
        {
          titulo: "Multiplicar con la matriz",
          eyebrow: "fila por matriz por columna",
          textos: [
            <>
              <p>Con las coordenadas de x e y en la base B, en columnas X e Y:</p>
              <Formula tex={String.raw`x \cdot y = X^t G\, Y`} />
            </>,
            <>
              <p>El resultado es un número. Conviene calcular primero la fila XᵗG, porque sirve para multiplicar x por cualquier otro vector.</p>
              <Note tone="blue">Con el producto usual y la base canónica, G es la identidad.</Note>
            </>,
          ],
          figura: (beat) => <CuentaFigure beat={beat} />,
        },
        {
          titulo: "Cambio de base",
          eyebrow: "el mismo producto, otra matriz",
          textos: [
            <p key="a">Sea C la matriz que lleva en columnas los vectores de la base nueva, escritos en la base de partida. Entonces X = CX₁ e Y = CY₁.</p>,
            <>
              <p>Al sustituir, la matriz de Gram en la base nueva es:</p>
              <Formula tex={String.raw`G_1 = C^t\, G\, C`} />
              <Note tone="blue">Las dos matrices se llaman congruentes. Aquí va la traspuesta de C; con un endomorfismo va la inversa.</Note>
            </>,
          ],
          figura: (beat) => <CambioFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Gram en otra base",
        lead: (
          <>
            Halla la matriz de Gram de <M tex="x \cdot y = x_1y_1 - x_2y_1 - x_1y_2 + 4x_2y_2" /> en la base canónica y en la base <M tex="u_1 = (1, 2),\ u_2 = (-1, 1)" />.
          </>
        ),
        caption: "Primero se lee G y después se aplica el cambio de base.",
        steps: [
          { tex: String.raw`G = \begin{pmatrix} 1 & -1 \\ -1 & 4 \end{pmatrix}`, reason: "En la posición (i, j) va el coeficiente de xᵢyⱼ." },
          { tex: String.raw`C = \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}`, reason: "Los vectores nuevos van en columnas." },
          { tex: String.raw`C^t G = \begin{pmatrix} 1 & 2 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & -1 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} -1 & 7 \\ -2 & 5 \end{pmatrix}`, reason: "Multiplicamos primero por la traspuesta de C." },
          { tex: String.raw`G_1 = C^t G\, C = \begin{pmatrix} 13 & 8 \\ 8 & 7 \end{pmatrix}`, reason: "Multiplicamos por C. Tiene que salir simétrica: si no, hay un error de cuentas." },
        ],
      }}
      reto={{
        titulo: "Reto: una base con esta matriz",
        lead: (
          <>
            En ℝ² con <M tex="G = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" /> y u₁ = (1, 0), mueve u₂ hasta que la matriz de Gram en esa base sea <M tex="G_1 = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}" />.
          </>
        ),
        caption: "La matriz del dibujo se actualiza al mover u₂. El 1 de la esquina no cambia, porque u₁ está fijo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure u2={state.u2} solved={result?.ok === true} onChange={(u2) => setState({ u2, checked: false })} />,
      }}
    />
  );
}
