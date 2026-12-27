"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { E05_DOUBTS } from "./tema5-dudas";
import { AR5, R5, checkR5 } from "./tema5";
import { aplicar } from "./tema4";

/** Álgebra Lineal · Tema 5 · 5. Diagonalizar: matriz de paso, orden de las columnas, potencias y reconstruir A. */

type State = { p1: Cx; p2: Cx; checked: boolean };
const INITIAL: State = { p1: R5.p1, p2: R5.p2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRejilla(s.p1, R5.min, R5.max) && enRejilla(s.p2, R5.min, R5.max);
  return { p1: ok ? s.p1! : R5.p1, p2: ok ? s.p2! : R5.p2, checked: s.checked === true };
};

const colJ = (j: number) => (j === 0 ? CAL.fTint : CAL.gTint);

/** A = (1 2; 2 1): P = (1 1; 1 −1) y D = (3 0; 0 −1). Cada columna de P va con su valor en D. */
function PasoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las columnas de P son los vectores propios y D lleva los valores propios en el mismo orden">
      <Tx x={30} y={38} size={16} color={CAL.f}>v₁ = (1; 1); λ₁ = 3</Tx>
      <Tx x={250} y={38} size={16} color={CAL.g}>v₂ = (1; −1); λ₂ = −1</Tx>
      <Tx x={36} y={112} size={18}>P =</Tx>
      <MatrizSvg x={76} y={70} filas={[[1, 1], [1, -1]]} cw={46} ch={38} marca={(_, j) => colJ(j)} />
      {beat >= 1 && (
        <>
          <Tx x={252} y={112} size={18}>D =</Tx>
          <MatrizSvg x={294} y={70} filas={[[3, 0], [0, -1]]} cw={46} ch={38} marca={(i, j) => (i === j ? colJ(j) : undefined)} />
          <Tx x={240} y={206} size={20} anchor="middle" color={CAL.ok} bold>{"P⁻¹AP = D"}</Tx>
          <Tx x={240} y={244} size={14} anchor="middle" color={CAL.muted}>columna k de P con el valor k de D</Tx>
        </>
      )}
    </Hoja>
  );
}

const ETAPAS = [
  ["1", "p(λ) = det(A − λI) = 0", "valores propios y multiplicidad"],
  ["2", "S(λ) = Ker(A − λI)", "una base de cada uno"],
  ["3", "¿dim S(λ) = m en todos?", "si falla uno, no se puede"],
  ["4", "P con las bases; D con los λ", "en el mismo orden"],
] as const;

function EtapasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los cuatro pasos para diagonalizar: valores propios, subespacios propios, criterio y matrices P y D">
      {ETAPAS.slice(0, beat >= 1 ? 4 : 2).map(([k, a, b], i) => (
        <g key={k}>
          <rect x={30} y={22 + i * 70} width={420} height={56} rx={10} fill={i === 3 ? CAL.okTint : CAL.card} stroke={i === 3 ? CAL.ok : CAL.cardBorder} strokeWidth={1.4} />
          <circle cx={62} cy={50 + i * 70} r={14} fill={i === 3 ? CAL.ok : CAL.f} />
          <Tx x={62} y={55 + i * 70} size={15} anchor="middle" color="#fffef7" bold>{k}</Tx>
          <Tx x={92} y={46 + i * 70} size={16}>{a}</Tx>
          <Tx x={92} y={67 + i * 70} size={13} color={CAL.muted}>{b}</Tx>
        </g>
      ))}
    </Hoja>
  );
}

function PotenciaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="En la potencia de A se cancelan los productos de P⁻¹ por P y solo hay que elevar la diagonal">
      <Tx x={240} y={46} size={18} anchor="middle">A = P D P⁻¹</Tx>
      <Tx x={240} y={92} size={18} anchor="middle">A² = P D (P⁻¹ P) D P⁻¹</Tx>
      <Tx x={240} y={128} size={18} anchor="middle" color={CAL.f}>A² = P D² P⁻¹</Tx>
      {beat >= 1 && (
        <>
          <Tx x={240} y={180} size={20} anchor="middle" color={CAL.ok} bold>Aⁿ = P Dⁿ P⁻¹</Tx>
          <Tx x={92} y={248} size={18}>Dⁿ =</Tx>
          <MatrizSvg x={136} y={204} filas={[["3ⁿ", 0], [0, "(−1)ⁿ"]]} cw={74} ch={40} marca={(i, j) => (i === j ? CAL.okTint : undefined)} />
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ p1, p2, solved, onChange }: { p1: Cx; p2: Cx; solved: boolean; onChange: (p1: Cx, p2: Cx) => void }) {
  const t1 = aplicar(AR5, p1);
  const t2 = aplicar(AR5, p2);
  return (
    <PlanoUnidad
      label="Reto: colocar las columnas p₁ y p₂ de P para que P⁻¹AP sea la diagonal de 3 y −1"
      centro={[0.2, 0.4]}
      alto={7.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <g>
          <rect x={336} y={228} width={132} height={72} rx={8} fill={solved ? CAL.okTint : CAL.card} stroke={solved ? CAL.ok : CAL.cardBorder} />
          <Tx x={346} y={270} size={16}>P =</Tx>
          <MatrizSvg x={376} y={234} filas={[[p1[0], p2[0]], [p1[1], p2[1]]]} cw={32} ch={30} marca={(_, j) => colJ(j)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Linea e={e} a={p1[1]} b={-p1[0]} c={0} color={CAL.f} dashed width={1} />
          <Linea e={e} a={p2[1]} b={-p2[0]} c={0} color={CAL.g} dashed width={1} />
          {(t1[0] !== 0 || t1[1] !== 0) && <Vector e={e} b={t1} color={CAL.f} dashed width={1.8} />}
          {(t2[0] !== 0 || t2[1] !== 0) && <Vector e={e} b={t2} color={CAL.g} dashed width={1.8} />}
          <Rotulo e={e} x={t1[0]} y={t1[1]} dx={12} dy={16} color={CAL.f} anchor="start">Ap₁</Rotulo>
          <Rotulo e={e} x={t2[0]} y={t2[1]} dx={14} dy={-4} color={CAL.g} anchor="start">Ap₂</Rotulo>
          {(p1[0] !== 0 || p1[1] !== 0) && <Vector e={e} b={p1} color={CAL.f} width={2.8} />}
          {(p2[0] !== 0 || p2[1] !== 0) && <Vector e={e} b={p2} color={CAL.g} width={2.8} />}
          <ArrastreRejilla e={e} z={p1} label={`Columna p₁: (${p1[0]}; ${p1[1]})`} min={R5.min} max={R5.max} color={solved ? CAL.ok : CAL.f} onChange={(z) => onChange(z, p2)} />
          <ArrastreRejilla e={e} z={p2} label={`Columna p₂: (${p2[0]}; ${p2[1]})`} min={R5.min} max={R5.max} color={solved ? CAL.ok : CAL.g} onChange={(z) => onChange(p1, z)} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E05Diagonalizar() {
  const [state, setState] = useNotebookState("alg5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.p1, state.p2) : null;
  return (
    <Leccion
      id="alg5-05"
      title="Diagonalizar una matriz"
      dudas={E05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las matrices P y D",
          eyebrow: "el cambio a la base de vectores propios",
          textos: [
            <p key="a">
              P es la matriz de cambio de la base de vectores propios a la de partida: lleva los vectores propios en <strong>columnas</strong>.
            </p>,
            <>
              <p>D lleva los valores propios en la diagonal, en el mismo orden que las columnas de P:</p>
              <Formula tex={String.raw`P^{-1} A\, P = D`} />
              <Note tone="blue">Si se cambian de orden las columnas de P, cambian igual los valores de D. Hay muchas P válidas.</Note>
            </>,
          ],
          figura: (beat) => <PasoFigure beat={beat} />,
        },
        {
          titulo: "El proceso completo",
          eyebrow: "cuatro pasos",
          textos: [
            <p key="a">Se hallan los valores propios y, con cada uno, una base de su subespacio propio.</p>,
            <>
              <p>Si las dimensiones cumplen el criterio, las bases juntas dan P y los valores propios, D.</p>
              <Note tone="blue">Para comprobar sin invertir P, basta ver que AP = PD, columna a columna.</Note>
            </>,
          ],
          figura: (beat) => <EtapasFigure beat={beat} />,
        },
        {
          titulo: "Potencias y volver a A",
          eyebrow: "para qué sirve diagonalizar",
          textos: [
            <>
              <p>Despejando, A se recupera desde sus valores y vectores propios. Al multiplicarla por sí misma, los productos P⁻¹P se cancelan.</p>
              <Formula tex={String.raw`A = P\,D\,P^{-1}`} />
            </>,
            <>
              <p>Elevar una diagonal es elevar cada número de la diagonal:</p>
              <Formula tex={String.raw`A^n = P\,D^n P^{-1}`} />
              <Note tone="blue">Los vectores propios de Aⁿ son los de A, y sus valores propios, los de A elevados a n.</Note>
            </>,
          ],
          figura: (beat) => <PotenciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: A desde sus vectores propios",
        lead: (
          <>
            Halla la matriz A con valores propios 1 (doble) y 2 (simple), si <M tex="(1,1,1)" /> y <M tex="(1,2,1)" /> son vectores propios de valor propio 1 y <M tex="(0,1,2)" />, de valor propio 2.
          </>
        ),
        caption: "Es el proceso al revés: se montan P y D y se calcula PDP⁻¹.",
        steps: [
          { tex: String.raw`P = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix},\quad D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}`, reason: "Ponemos los vectores en columnas y sus valores propios en el mismo orden." },
          { tex: String.raw`P^{-1} = \frac{1}{2}\begin{pmatrix} 3 & -2 & 1 \\ -1 & 2 & -1 \\ -1 & 0 & 1 \end{pmatrix}`, reason: "Invertimos P por Gauss-Jordan." },
          { tex: String.raw`PD = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 2 \\ 1 & 1 & 4 \end{pmatrix}`, reason: "Multiplicar por D a la derecha multiplica cada columna por su valor propio." },
          { tex: String.raw`A = PDP^{-1} = \frac{1}{2}\begin{pmatrix} 2 & 0 & 0 \\ -1 & 2 & 1 \\ -2 & 0 & 4 \end{pmatrix}`, reason: "Multiplicamos. Comprobación: la traza es (2 + 2 + 4)/2 = 4, que es 1 + 1 + 2." },
        ],
      }}
      reto={{
        titulo: "Reto: construir P",
        lead: (
          <>
            Coloca las columnas de P para que <M tex="P^{-1}AP = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}" />, con <M tex="A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}" />.
          </>
        ),
        caption: "Las flechas discontinuas son Ap₁ y Ap₂. El orden de las columnas importa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure p1={state.p1} p2={state.p2} solved={result?.ok === true} onChange={(p1, p2) => setState({ p1, p2, checked: false })} />,
      }}
    />
  );
}
