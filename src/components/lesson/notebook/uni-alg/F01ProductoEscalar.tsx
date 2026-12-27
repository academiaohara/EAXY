"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { CurvaNivel, Tarjeta } from "./euclides";
import { F01_DOUBTS } from "./tema6-dudas";
import { LEVEL, R1, USUAL, checkR1, escalar } from "./tema6";

/** Álgebra Lineal · Tema 6 · 1. Producto escalar: las tres propiedades, ejemplos y cuadrado escalar. */

type State = { y: Cx; checked: boolean };
const INITIAL: State = { y: R1.y, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { y: enRejilla(s.y, R1.min, R1.max) ? s.y : R1.y, checked: s.checked === true };
};

function PropiedadesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las tres propiedades de un producto escalar: simétrico, lineal y definido positivo">
      <Tarjeta y={22} titulo="1. Simétrico">
        <Tx x={240} y={76} size={20} anchor="middle">x · y = y · x</Tx>
      </Tarjeta>
      <Tarjeta y={116} titulo="2. Lineal">
        <Tx x={240} y={170} size={20} anchor="middle">(ax + by) · z = a(x · z) + b(y · z)</Tx>
      </Tarjeta>
      {beat >= 1 && (
        <Tarjeta y={210} titulo="3. Definido positivo" color={CAL.ok} tint={CAL.okTint}>
          <Tx x={240} y={264} size={20} anchor="middle" color={CAL.ok}>x · x &gt; 0 si x no es el vector nulo</Tx>
        </Tarjeta>
      )}
    </Hoja>
  );
}

/** p(x) = x y q(x) = 1 − x en [0; 1]: su producto escalar es el área bajo p·q, 1/6. */
function PolinomiosFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="El producto escalar de los polinomios p = x y q = 1 − x en el intervalo de 0 a 1 es el área bajo su producto, 1/6"
      vista={{ xMin: -0.15, xMax: 1.35, yMin: -0.12, yMax: 1.12 }}
      xMarcas={[{ v: 1, label: "1" }]}
      yMarcas={[{ v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => x} from={0} to={1} color={CAL.f} />
          <Curva e={e} f={(x) => 1 - x} from={0} to={1} color={CAL.g} />
          <Rotulo e={e} x={0.85} y={0.85} dx={-12} dy={-8} color={CAL.f} anchor="end" size={16}>p = x</Rotulo>
          <Rotulo e={e} x={0.15} y={0.85} dx={12} dy={-6} color={CAL.g} anchor="start" size={16}>q = 1 − x</Rotulo>
          {beat >= 1 && (
            <>
              <AreaEntre e={e} f={(x) => x * (1 - x)} a={0} b={1} color={CAL.ok} opacity={0.28} />
              <Curva e={e} f={(x) => x * (1 - x)} from={0} to={1} color={CAL.ok} />
              <Rotulo e={e} x={1} y={0.2} dx={8} dy={0} color={CAL.ok} anchor="start" size={16}>área = 1/6</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Vectores con x · x = 1: con el usual, la circunferencia; con 2x₁y₁ + x₁y₂ + x₂y₁ + x₂y₂, una elipse. */
function CuadradoFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Los vectores con x · x = 1 forman una circunferencia con el producto usual y una elipse con otro producto" centro={[0, 0]} alto={3.6} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <CurvaNivel e={e} g={USUAL} color={CAL.f} dashed={beat >= 1} width={beat >= 1 ? 1.6 : 2.4} />
          <Rotulo e={e} x={0.72} y={0.72} dx={12} dy={-6} color={CAL.f} anchor="start" size={15}>usual</Rotulo>
          {beat >= 1 && (
            <>
              <CurvaNivel e={e} g={[[2, 1], [1, 1]]} color={CAL.g} />
              <Vector e={e} b={[-1, 1]} color={CAL.g} width={2.8} />
              <Rotulo e={e} x={-1} y={1} dx={-12} dy={0} color={CAL.g} anchor="end" size={15}>(−1; 1)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ y, solved, onChange }: { y: Cx; solved: boolean; onChange: (y: Cx) => void }) {
  return (
    <PlanoUnidad
      label="Reto: mover y hasta que el producto escalar usual con x = (2; 1) valga 5"
      centro={[0.6, 0.5]}
      alto={5.8}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => <Lectura x={322} y={240} w={142} lines={[`y = (${n(y[0])}; ${n(y[1])})`, `x · y = ${n(escalar(R1.x, y))}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          {solved && <Linea e={e} a={2} b={1} c={5} color={CAL.ok} dashed width={1.6} />}
          <Vector e={e} b={R1.x} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={2} y={1} dx={10} dy={16} color={CAL.f} anchor="start" size={15}>x</Rotulo>
          <Vector e={e} b={y} color={solved ? CAL.ok : CAL.p} width={2.8} />
          <ArrastreRejilla e={e} z={y} label={`Vector y: (${y[0]}; ${y[1]})`} min={R1.min} max={R1.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F01ProductoEscalar() {
  const [state, setState] = useNotebookState("alg6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.y) : null;
  return (
    <Leccion
      id="alg6-01"
      title="Producto escalar"
      level={LEVEL}
      dudas={F01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué es un producto escalar",
          eyebrow: "un número por cada par de vectores",
          textos: [
            <p key="a">
              Un <strong>producto escalar</strong> en un espacio vectorial real V asigna a cada par de vectores x, y un número real x · y. Tiene que ser simétrico y lineal.
            </p>,
            <>
              <p>
                Además, tiene que ser <strong>definido positivo</strong>: el producto de un vector por sí mismo es positivo, y solo vale 0 con el vector nulo.
              </p>
              <Note tone="blue">Un espacio vectorial real de dimensión finita con un producto escalar se llama espacio euclídeo.</Note>
            </>,
          ],
          figura: (beat) => <PropiedadesFigure beat={beat} />,
        },
        {
          titulo: "Hay muchos productos escalares",
          eyebrow: "vectores, polinomios y matrices",
          textos: [
            <>
              <p>
                En ℝⁿ, el <strong>usual</strong> multiplica componente a componente y suma:
              </p>
              <Formula tex={String.raw`x \cdot y = x_1y_1 + x_2y_2 + \dots + x_ny_n`} />
              <p>En los polinomios, la suma pasa a ser una integral.</p>
            </>,
            <>
              <Formula tex={String.raw`p \cdot q = \int_0^1 p(x)\,q(x)\,dx`} />
              <p>En las matrices cuadradas se usa la traza de un producto:</p>
              <Formula tex={String.raw`A \cdot B = \operatorname{tr}(A^t B)`} />
            </>,
          ],
          figura: (beat) => <PolinomiosFigure beat={beat} />,
        },
        {
          titulo: "El cuadrado escalar",
          eyebrow: "un vector por sí mismo",
          textos: [
            <>
              <p>
                El <strong>cuadrado escalar</strong> de x es x · x. Con el producto usual, los vectores de cuadrado 1 forman una circunferencia.
              </p>
              <Formula tex={String.raw`x^2 = x \cdot x`} />
            </>,
            <>
              <p>Con otro producto escalar, los mismos vectores miden otra cosa. Este da una elipse:</p>
              <Formula tex={String.raw`x \cdot y = 2x_1y_1 + x_1y_2 + x_2y_1 + x_2y_2`} />
              <Note tone="blue">El cuadrado escalar determina todo el producto: x · y = ((x + y)² − x² − y²)/2.</Note>
            </>,
          ],
          figura: (beat) => <CuadradoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿es un producto escalar?",
        lead: (
          <>
            Comprueba que <M tex="x \cdot y = x_1y_1 - x_2y_1 - x_1y_2 + 4x_2y_2" /> es un producto escalar en ℝ².
          </>
        ),
        caption: "Se comprueban las tres propiedades. La última se ve completando cuadrados.",
        steps: [
          { tex: String.raw`y \cdot x = y_1x_1 - y_2x_1 - y_1x_2 + 4y_2x_2 = x \cdot y`, reason: "Simétrico: al cambiar x por y salen los mismos cuatro sumandos." },
          { tex: String.raw`(ax + bz) \cdot y = a(x \cdot y) + b(z \cdot y)`, reason: "Lineal: cada sumando lleva una sola componente de x, sin cuadrados ni constantes sueltas." },
          { tex: String.raw`x \cdot x = x_1^2 - 2x_1x_2 + 4x_2^2 = (x_1 - x_2)^2 + 3x_2^2`, reason: "Escribimos el cuadrado escalar como suma de cuadrados: nunca es negativo." },
          { tex: String.raw`x \cdot x = 0 \Rightarrow x_2 = 0,\ x_1 = x_2 \Rightarrow x = (0, 0)`, reason: "Solo se anula con el vector nulo: es definido positivo y, por tanto, un producto escalar." },
        ],
      }}
      reto={{
        titulo: "Reto: un producto que valga 5",
        lead: "Con el producto usual de ℝ² y x = (2, 1), mueve y hasta que x · y = 5.",
        caption: "Hay más de una solución. Fíjate en qué pasa con el signo cuando y se aleja de x.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure y={state.y} solved={result?.ok === true} onChange={(y) => setState({ y, checked: false })} />,
      }}
    />
  );
}
