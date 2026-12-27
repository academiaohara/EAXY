"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Poligono, Vector } from "./plano";
import { FlechaPaso, Hoja, Linea, MatrizSvg, MesaFilas } from "./matriz";
import { Leccion, PlanoUnidad, Tx } from "./hojas";
import { E03_DOUBTS } from "./tema5-dudas";
import { R3, checkR3, type Matriz } from "./tema5";

/** Álgebra Lineal · Tema 5 · 3. Subespacios propios: base, multiplicidad algebraica y geométrica, independencia. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R3], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 3 && m.every((f) => Array.isArray(f) && f.length === 3 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.historia) && s.historia.length >= 1 && s.historia.length <= 40 && s.historia.every(esMatriz);
  return { historia: ok ? (s.historia as Matriz[]) : [R3], checked: s.checked === true };
};

/** A = (0 1 1; 1 0 1; 1 1 0) con λ = −1: A + I tiene las tres filas iguales. */
function NucleoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Para λ = −1 se escalona A + I: queda una sola ecuación, x + y + z = 0, y el subespacio propio tiene dimensión 2">
      <Tx x={30} y={34} size={14} color={CAL.muted}>λ = −1; A − λI = A + I</Tx>
      <MatrizSvg x={24} y={50} filas={[[1, 1, 1], [1, 1, 1], [1, 1, 1]]} cw={40} ch={34} />
      <FlechaPaso x={178} y={101} w={54} label="Gauss" />
      <MatrizSvg x={246} y={50} filas={[[1, 1, 1], [0, 0, 0], [0, 0, 0]]} cw={40} ch={34} marca={(i) => (i > 0 ? CAL.badTint : undefined)} />
      <Tx x={398} y={106} size={15}>rg = 1</Tx>
      {beat >= 1 && (
        <>
          <Tx x={30} y={196} size={16} color={CAL.ok}>S(−1): x + y + z = 0</Tx>
          <Tx x={30} y={228} size={16} color={CAL.ok}>dim S(−1) = 3 − 1 = 2</Tx>
          <Tx x={30} y={260} size={16} color={CAL.f}>base: (1; 0; −1), (0; 1; −1)</Tx>
        </>
      )}
    </Hoja>
  );
}

/** Tabla de multiplicidades: p(λ) = (2 − λ)(−1 − λ)². */
function MultiplicidadFigure({ beat }: { beat: number }) {
  const cuadros = (x: number, y: number, k: number, color: string, fill: string) =>
    Array.from({ length: k }, (_, i) => <rect key={i} x={x + i * 34} y={y} width={28} height={28} rx={6} fill={fill} stroke={color} strokeWidth={1.6} />);
  return (
    <Hoja label="Multiplicidad algebraica: veces que se repite la raíz. Multiplicidad geométrica: dimensión del subespacio propio">
      <Tx x={240} y={36} anchor="middle" size={17}>p(λ) = (2 − λ)(−1 − λ)²</Tx>
      <Tx x={191} y={84} anchor="middle" size={14} color={CAL.f}>veces que sale</Tx>
      <Tx x={40} y={125} size={16}>λ = 2</Tx>
      <Tx x={40} y={181} size={16}>λ = −1</Tx>
      {cuadros(160, 104, 1, CAL.f, CAL.fTint)}
      {cuadros(160, 160, 2, CAL.f, CAL.fTint)}
      {beat >= 1 && (
        <>
          <Tx x={351} y={84} anchor="middle" size={14} color={CAL.ok}>dim S(λ)</Tx>
          {cuadros(320, 104, 1, CAL.ok, CAL.okTint)}
          {cuadros(320, 160, 2, CAL.ok, CAL.okTint)}
          <Tx x={240} y={248} anchor="middle" size={17}>1 ≤ dim S(λ) ≤ m</Tx>
          <Tx x={240} y={276} anchor="middle" size={13} color={CAL.muted}>m es la multiplicidad de λ en p(λ)</Tx>
        </>
      )}
    </Hoja>
  );
}

function LibresFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Vectores propios de valores distintos: están en rectas distintas y forman una base del plano" centro={[-0.3, 0.8]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} dashed width={1.5} />
          <Linea e={e} a={1} b={2} c={0} color={CAL.g} dashed width={1.5} />
          {beat >= 1 && <Poligono e={e} pts={[[0, 0], [1, 1], [-1, 2], [-2, 1]]} color={CAL.ok} fill={CAL.okTint} />}
          <Vector e={e} b={[1, 1]} color={CAL.f} width={2.8} />
          <Vector e={e} b={[-2, 1]} color={CAL.g} width={2.8} />
          <Rotulo e={e} x={1} y={1} dx={12} dy={14} color={CAL.f} anchor="start">v₁; λ = 2</Rotulo>
          <Rotulo e={e} x={-2} y={1} dx={-8} dy={26} color={CAL.g} anchor="end">v₂; λ = −1</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={-0.9} y={1.15} color={CAL.ok}>base del plano</Rotulo>}
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E03Subespacios() {
  const [state, setState] = useNotebookState("alg5-03", INITIAL, validate);
  const ultima = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR3(ultima) : null;
  return (
    <Leccion
      id="alg5-03"
      title="Subespacios propios y multiplicidad"
      dudas={E03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Hallar un subespacio propio",
          eyebrow: "un sistema por cada valor propio",
          textos: [
            <>
              <p>Con cada valor propio λ se resuelve el sistema homogéneo de matriz A − λI. Sus soluciones son S(λ).</p>
              <Formula tex={String.raw`(A - \lambda I)X = 0`} />
            </>,
            <>
              <p>El rango da la dimensión, y los parámetros, una base:</p>
              <Formula tex={String.raw`\dim S(\lambda) = n - \operatorname{rg}(A - \lambda I)`} />
              <Note tone="blue">Al escalonar tiene que salir al menos una fila nula. Si no sale, el valor propio está mal.</Note>
            </>,
          ],
          figura: (beat) => <NucleoFigure beat={beat} />,
        },
        {
          titulo: "Dos multiplicidades",
          eyebrow: "la del polinomio y la del subespacio",
          textos: [
            <p key="a">
              La <strong>multiplicidad algebraica</strong> de λ es el número de veces que es raíz del polinomio característico.
            </p>,
            <>
              <p>
                La <strong>multiplicidad geométrica</strong> es la dimensión de S(λ). Nunca es mayor que la algebraica ni menor que 1.
              </p>
              <Note tone="blue">Si λ es raíz simple, su subespacio propio es siempre una recta: no hace falta calcular el rango.</Note>
            </>,
          ],
          figura: (beat) => <MultiplicidadFigure beat={beat} />,
        },
        {
          titulo: "Valores distintos, vectores libres",
          eyebrow: "por qué se pueden juntar las bases",
          textos: [
            <p key="a">Los vectores propios asociados a valores propios distintos son siempre linealmente independientes.</p>,
            <>
              <p>Por eso, al juntar las bases de todos los subespacios propios, sale un sistema libre. La suma de esos subespacios es directa.</p>
              <Note tone="blue">Si entre todas suman n vectores, forman una base de V.</Note>
            </>,
          ],
          figura: (beat) => <LibresFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: bases de S(0) y S(3)",
        lead: (
          <>
            <M tex="A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}" /> tiene valores propios 0 (simple) y 3 (doble). Halla una base de cada subespacio propio.
          </>
        ),
        caption: "Un sistema homogéneo por cada valor propio.",
        steps: [
          { tex: String.raw`A - 0I \sim \begin{pmatrix} -1 & 2 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix} \Rightarrow x = y = z`, reason: "Escalonamos A y resolvemos: queda un parámetro." },
          { tex: String.raw`S(0) = \langle (1, 1, 1) \rangle`, reason: "Damos una base de la recta: dimensión 1." },
          { tex: String.raw`A - 3I = \begin{pmatrix} -1 & -1 & -1 \\ -1 & -1 & -1 \\ -1 & -1 & -1 \end{pmatrix} \Rightarrow x + y + z = 0`, reason: "Las tres filas son iguales: una sola ecuación y dos parámetros." },
          { tex: String.raw`S(3) = \langle (1, 0, -1), (0, 1, -1) \rangle`, reason: "Damos un vector por parámetro: dimensión 2, igual que la multiplicidad." },
        ],
      }}
      reto={{
        titulo: "Reto: la dimensión de S(2)",
        lead: (
          <>
            2 es valor propio de <M tex="A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}" />. Escalona A − 2I para ver la dimensión de S(2).
          </>
        ),
        caption: "Empieza por intercambiar F₁ y F₂: así el primer pivote es 1. Acaba cuando quede una fila de ceros abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <MesaFilas
            label="Reto: escalonar A − 2I con operaciones de fila"
            historia={state.historia}
            cw={52}
            solved={result?.ok === true}
            onChange={(historia) => setState({ historia, checked: false })}
          />
        ),
      }}
    />
  );
}
