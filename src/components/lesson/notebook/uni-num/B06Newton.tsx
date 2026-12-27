"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Recta, Rotulo, Segmento } from "../uni-calc/grafica";
import { IterarNewton, TrazoNewton } from "./iterar";
import { LEVEL, R6, checkR6 } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 6. Newton. */

type State = { x0: number; checked: boolean };
const INITIAL: State = { x0: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x0: enRango(s.x0, R6.min, R6.max, R6.paso) ? s.x0 : R6.inicial, checked: s.checked === true };
};

const par = (x: number) => x * x - 2;
function FormulaFigure({ beat }: { beat: number }) {
  const x0 = 3;
  const x1 = x0 - par(x0) / (2 * x0);
  return (
    <Grafica label="El triángulo de la tangente: la altura es f(x₀) y la base, x₀ − x₁" vista={{ xMin: 0.9, xMax: 3.6, yMin: -2.2, yMax: 9 }} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={par} width={3} />
          <Segmento e={e} a={[x0, par(x0)]} b={[x1, 0]} color={CAL.g} width={3} />
          <Punto e={e} x={x0} y={par(x0)} color={CAL.f} r={6} />
          <Punto e={e} x={x0} y={0} />
          <Punto e={e} x={x1} y={0} />
          <Rotulo e={e} x={x0} y={0} dy={24} size={19} bold color={CAL.p}>x_0</Rotulo>
          <Rotulo e={e} x={x1} y={0} dy={24} size={19} bold color={CAL.p}>x_1</Rotulo>
          <Segmento e={e} a={[x0, 0]} b={[x0, par(x0)]} color={CAL.bad} width={2.4} />
          <Rotulo e={e} x={x0} y={3.4} dx={10} size={19} bold color={CAL.bad} anchor="start">f(x_0)</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[x1, 0]} b={[x0, 0]} color={CAL.ok} width={4} />
              <Rotulo e={e} x={(x0 + x1) / 2} y={0} dx={14} dy={-10} size={18} bold color={CAL.ok}>x_0 − x_1</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const ciclo = (x: number) => x ** 3 - 2 * x + 2;
function FallaFigure({ beat }: { beat: number }) {
  const m = Math.sqrt(2 / 3);
  return (
    <Grafica label={beat ? "Newton da vueltas entre 0 y 1 y no llega a la raíz" : "Con tangente horizontal no hay corte con el eje"} vista={{ xMin: -2.2, xMax: 1.8, yMin: -2, yMax: 4.4 }} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Punto e={e} x={-1.7693} y={0} color={CAL.ok} r={6} />
          <Rotulo e={e} x={-1.7693} y={0} dx={10} dy={24} size={18} bold color={CAL.ok}>c</Rotulo>
          {beat === 0 ? (
            <>
              <Curva e={e} f={ciclo} width={3} />
              <Recta e={e} x0={m} y0={ciclo(m)} m={0} color={CAL.g} width={2.8} />
              <Punto e={e} x={m} y={ciclo(m)} color={CAL.f} r={6} />
              <Rotulo e={e} x={m} y={ciclo(m)} dy={22} size={18} bold color={CAL.g}>{"f′(x_0) = 0"}</Rotulo>
            </>
          ) : (
            <TrazoNewton e={e} f={ciclo} xs={[0, 1, 0]} hasta={2} />
          )}
        </>
      )}
    </Grafica>
  );
}

export default function B06Newton() {
  const [state, setState] = useNotebookState("num2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.x0) : null;
  const { x0 } = state;
  const m = R6.df(x0);
  return (
    <Leccion
      id="num2-06" title="Newton" level={LEVEL} dudas={B06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Seguir la tangente", eyebrow: "el método",
          textos: [
            <p key="a">Se busca la raíz de f. Se empieza en una semilla x₀ y se sube a la curva.</p>,
            <p key="b">Cerca del punto, la curva se parece a su <strong>recta tangente</strong>. Se sigue la tangente hasta el eje: ese corte es x₁.</p>,
            <p key="c">Desde x₁ se traza otra tangente, que da x₂.</p>,
            <p key="d">Con pocas iteraciones se llega muy cerca: aquí la raíz es √2 ≈ 1,4142.</p>,
          ],
          figura: (beat) => <IterarNewton label="Newton para x² − 2 desde 3" vista={{ xMin: 0.9, xMax: 3.3, yMin: -2, yMax: 8 }} f={par} df={(x) => 2 * x} x0={3} pasos={3} hasta={beat} />,
        },
        {
          titulo: "De la tangente a la fórmula", eyebrow: "deducción",
          textos: [
            <p key="a">La tangente pasa por (x₀, f(x₀)) y su pendiente es f′(x₀).</p>,
            <Fragment key="b">
              <p>Pendiente es altura entre base:</p>
              <Formula tex={String.raw`f'(x_0) = \dfrac{f(x_0)}{x_0 - x_1}`} />
              <p>Se despeja x₁:</p>
              <Formula tex={String.raw`x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}`} />
            </Fragment>,
          ],
          figura: (beat) => <FormulaFigure beat={beat} />,
        },
        {
          titulo: "Cuándo falla", eyebrow: "la semilla importa",
          textos: [
            <p key="a">Si f′(x₀) = 0, la tangente es horizontal y no corta al eje: no existe x₁.</p>,
            <Fragment key="b">
              <p>También puede dar vueltas: desde 0 se va a 1, y desde 1 se vuelve a 0.</p>
              <Note tone="green">Si la raíz es simple y la semilla está bastante cerca, Newton converge, y muy deprisa.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FallaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Newton",
        lead: "Se conocen f, la semilla x₀ y el número de iteraciones o el criterio de parada.",
        caption: "Ojo con el signo de f(xₙ) y de f′(xₙ): el fallo más común es sumar en vez de restar.",
        steps: [
          { tex: String.raw`f(x) = 0; \quad f'(x)`, reason: "Pasa todo a un lado y deriva." },
          { tex: String.raw`x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}`, reason: "Escribe primero la fórmula con tu f y tu f′." },
          { tex: String.raw`n; \quad x_n; \quad f(x_n); \quad f'(x_n)`, reason: "Rellena una tabla con esas columnas, una fila por iteración." },
          { tex: String.raw`\left| \dfrac{x_{n+1} - x_n}{x_n} \right| < \varepsilon`, reason: "Error relativo de parada. Se da la última iterada calculada." },
        ],
      }}
      reto={{
        titulo: "Reto: haz que Newton falle",
        lead: "Mueve la semilla hasta una posición desde la que Newton no pueda dar ni un paso.",
        caption: "Arrastra el punto sobre la curva. La recta ocre es la tangente.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: semilla de Newton sobre la curva" interactive vista={{ xMin: -3.2, xMax: 3.2, yMin: -3, yMax: 7 }} xMarcas={[]} yMarcas={[]}
            overlay={(e) => (
              <g>
                <Lectura x={56} y={24} w={152} tone={result?.ok ? "ok" : "p"} lines={[`x_0 = ${n(x0)}`, Math.abs(m) < 1e-9 ? "tangente horizontal" : `x_1 = ${n(x0 - R6.f(x0) / m)}`]} />
                <ArrastreX e={e} x={x0} f={R6.f} min={R6.min} max={R6.max} paso={R6.paso} color={result?.ok ? CAL.ok : CAL.p} label={`Semilla: ${n(x0)}`} onChange={(v) => setState({ x0: v, checked: false })} />
              </g>
            )}>
            {(e) => (
              <>
                <Curva e={e} f={R6.f} width={3} />
                <Recta e={e} x0={x0} y0={R6.f(x0)} m={m} color={CAL.g} width={2.6} />
                {Math.abs(m) > 1e-9 && <Punto e={e} x={x0 - R6.f(x0) / m} y={0} color={CAL.g} r={6} />}
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
