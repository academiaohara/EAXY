"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Rotulo, Segmento } from "../uni-calc/grafica";
import { AnguloRecto, ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { PlanoU, Recto3, Sup, Vector3 } from "./euclides";
import { F06_DOUBTS } from "./tema6-dudas";
import { G2, LEVEL, R6, U6, checkR6, escalar } from "./tema6";

/** Álgebra Lineal · Tema 6 · 6. Suplemento ortogonal: definición, ecuaciones con G y suma directa. */

type State = { w: Cx; checked: boolean };
const INITIAL: State = { w: R6.w, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: enRejilla(s.w, R6.min, R6.max) ? s.w : R6.w, checked: s.checked === true };
};

function EspacioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un plano U de ℝ³ y su suplemento ortogonal, la recta perpendicular">
      <PlanoU />
      <Vector3 b={[2, -0.4, 0]} color={CAL.f} />
      <Vector3 b={[0.5, 1.5, 0]} color={CAL.f} />
      <Tx x={346} y={222} size={16} color={CAL.f}>u₁</Tx>
      <Tx x={196} y={272} size={16} color={CAL.f}>u₂</Tx>
      {beat >= 1 && (
        <>
          <Recto3 c={[0, 0, 0]} u={[0.3, -0.06, 0]} v={[0, 0, 0.3]} />
          <Vector3 b={[0, 0, 2.6]} color={CAL.ok} width={3} />
          <text x={216} y={82} fontSize={18} fontWeight={700} fill={CAL.ok}>
            <Sup antes="U" sup="⊥" />
          </text>
        </>
      )}
    </Hoja>
  );
}

/** Con G = (1 1; 1 2), U = ⟨(−2; 3)⟩: (−2; 3)G = (1; 4), así que U⊥ es x + 4y = 0. */
function EcuacionFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Con el producto de matriz (1 1; 1 2), el suplemento ortogonal de la recta de (−2; 3) es x + 4y = 0, la recta de (4; −1)" centro={[0.8, 0.8]} alto={5.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={3} b={2} c={0} color={CAL.f} dashed width={1.4} />
          <Vector e={e} b={[-2, 3]} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={-1.3} y={1.95} dx={-10} dy={8} color={CAL.f} anchor="end" size={16}>u = (−2; 3)</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={4} c={0} color={CAL.ok} dashed width={1.4} />
              <Vector e={e} b={[4, -1]} color={CAL.ok} width={2.8} />
              <Rotulo e={e} x={2.4} y={-0.6} dx={0} dy={34} color={CAL.ok} size={16}>x + 4y = 0</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

/** v = (1; 3) = (2; 1) + (−1; 2), con U = ⟨(2; 1)⟩ y el producto usual. */
function RepartoFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Todo vector se reparte de una sola forma en una parte de U y otra de su suplemento ortogonal: (1; 3) = (2; 1) + (−1; 2)" centro={[0.6, 1.4]} alto={4.6} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-2} c={0} color={CAL.f} width={1.6} />
          <Linea e={e} a={2} b={1} c={0} color={CAL.g} width={1.6} />
          <Rotulo e={e} x={3} y={1.5} dx={0} dy={26} color={CAL.f} size={17} bold>U</Rotulo>
          <Rotulo e={e} x={-1.5} y={3} dx={-32} dy={12} color={CAL.g} size={17} bold>
            <Sup antes="U" sup="⊥" />
          </Rotulo>
          <Vector e={e} b={[1, 3]} color={CAL.p} width={2.8} />
          <Rotulo e={e} x={1} y={3} dx={12} dy={2} color={CAL.p} anchor="start" size={16}>v</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[2, 1]} b={[1, 3]} color={CAL.muted} dashed />
              <Segmento e={e} a={[-1, 2]} b={[1, 3]} color={CAL.muted} dashed />
              <AnguloRecto e={e} u={[2, 1]} v={[-1, 2]} />
              <Vector e={e} b={[2, 1]} color={CAL.f} width={3} />
              <Vector e={e} b={[-1, 2]} color={CAL.g} width={3} />
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ w, solved, onChange }: { w: Cx; solved: boolean; onChange: (w: Cx) => void }) {
  const nulo = w[0] === 0 && w[1] === 0;
  return (
    <PlanoUnidad
      label="Reto: mover w hasta que genere el suplemento ortogonal de U con el producto de matriz (1 1; 1 2)"
      centro={[0, 0.1]}
      alto={6.8}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={14} y={256} w={142} lines={[`w = (${n(w[0])}; ${n(w[1])})`, `u · w = ${n(escalar(U6, w, G2))}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} width={1.5} />
          <Vector e={e} b={U6} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={1} y={1} dx={12} dy={12} color={CAL.f} anchor="start" size={16}>u = (1; 1)</Rotulo>
          <Rotulo e={e} x={2.6} y={2.6} dx={-16} dy={-2} color={CAL.f} size={17} bold>U</Rotulo>
          {!nulo && <Linea e={e} a={w[1]} b={-w[0]} c={0} color={solved ? CAL.ok : CAL.muted} dashed width={1.4} />}
          <Vector e={e} b={w} color={solved ? CAL.ok : CAL.p} width={2.8} />
          <ArrastreRejilla e={e} z={w} label={`Vector w: (${w[0]}; ${w[1]})`} min={R6.min} max={R6.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F06Suplemento() {
  const [state, setState] = useNotebookState("alg6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.w) : null;
  return (
    <Leccion
      id="alg6-06"
      title="Suplemento ortogonal"
      level={LEVEL}
      dudas={F06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Todo lo que es ortogonal a U",
          eyebrow: "definición",
          textos: [
            <>
              <p>
                El <strong>suplemento ortogonal</strong> de un subespacio U está formado por los vectores ortogonales a todos los de U. También es un subespacio.
              </p>
              <Formula tex={String.raw`U^{\perp} = \{w : w \cdot u = 0,\ u \in U\}`} />
            </>,
            <>
              <p>Basta con comprobarlo con los vectores de una base de U: si w es ortogonal a u₁ y a u₂, lo es a cualquier combinación suya.</p>
              <Note tone="blue">En ℝ³ con el producto usual, el suplemento de un plano es su recta perpendicular, y al revés.</Note>
            </>,
          ],
          figura: (beat) => <EspacioFigure beat={beat} />,
        },
        {
          titulo: "Sus ecuaciones",
          eyebrow: "una por cada vector de la base de U",
          textos: [
            <>
              <p>Cada vector uₖ de una base de U da una ecuación implícita. Sus coeficientes son la fila de uₖ por G:</p>
              <Formula tex={String.raw`u_k^t\, G\, X = 0`} />
            </>,
            <>
              <p>
                En el dibujo, <M tex="G = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" /> y u = (−2, 3): la fila es (1, 4). Las rectas no se ven perpendiculares porque el producto no es el usual.
              </p>
              <Note tone="blue">Con el producto usual, los coeficientes de las implícitas de U ya generan su suplemento.</Note>
            </>,
          ],
          figura: (beat) => <EcuacionFigure beat={beat} />,
        },
        {
          titulo: "U y su suplemento llenan el espacio",
          eyebrow: "suma directa",
          textos: [
            <>
              <p>Solo comparten el vector nulo y entre los dos generan todo el espacio:</p>
              <Formula tex={String.raw`V = U \oplus U^{\perp}`} />
              <Formula tex={String.raw`\dim U^{\perp} = \dim V - \dim U`} />
            </>,
            <>
              <p>Por eso cada vector se escribe de una sola forma como suma de una parte en U y otra ortogonal a U.</p>
              <Note tone="blue">Hay muchos suplementarios de U, pero solo uno es ortogonal. El suplemento del suplemento es U.</Note>
            </>,
          ],
          figura: (beat) => <RepartoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: suplemento con una matriz G",
        lead: (
          <>
            En ℝ³ con <M tex="G = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}" />, halla una base del suplemento ortogonal de <M tex="U = \langle (1, 0, 1), (0, 1, 1) \rangle" />.
          </>
        ),
        caption: "Si U viene dado por ecuaciones, antes se saca una base.",
        steps: [
          { tex: String.raw`(1, 0, 1)\,G = (1, 1, 1) \Rightarrow x + y + z = 0`, reason: "El primer vector de la base da la primera ecuación." },
          { tex: String.raw`(0, 1, 1)\,G = (1, 2, 1) \Rightarrow x + 2y + z = 0`, reason: "El segundo da la otra." },
          { tex: String.raw`y = 0,\quad z = -x`, reason: "Restamos las dos ecuaciones y despejamos." },
          { tex: String.raw`U^{\perp} = \langle (1, 0, -1) \rangle`, reason: "La dimensión cuadra: 3 − 2 = 1." },
        ],
      }}
      reto={{
        titulo: "Reto: perpendicular, pero con este producto",
        lead: (
          <>
            Con <M tex="G = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" /> y U generado por u = (1, 1), mueve w hasta que genere el suplemento ortogonal de U.
          </>
        ),
        caption: "No te fíes del dibujo: la tarjeta calcula u · w con la matriz G.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure w={state.w} solved={result?.ok === true} onChange={(w) => setState({ w, checked: false })} />,
      }}
    />
  );
}
