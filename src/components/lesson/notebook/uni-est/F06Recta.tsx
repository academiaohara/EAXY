"use client";

import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, n } from "../uni-calc/dibujo";
import { ArrastreY, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Nube } from "./nube";
import { LEVEL, R6, checkR6, rectaR6, sumaCuadrados } from "./tema6";
import { F06_DOUBTS } from "./tema6-dudas";

type State = { y1: number; y5: number; checked: boolean };
const INITIAL: State = { y1: R6.inicial[0], y5: R6.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => enRango(v, R6.min, R6.max, R6.paso);
  return ok(s.y1) && ok(s.y5) ? { y1: s.y1 as number, y5: s.y5 as number, checked: s.checked === true } : INITIAL;
};

const VISTA = { xMin: 0, xMax: 7, yMin: 0, yMax: 8.5 };
const RECTA = { b0: 1, b1: 1, desde: 0.4, hasta: 5.8 };

function ResiduosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Recta de regresión con los residuos y sus cuadrados" vista={VISTA} xLabel="X" yLabel="Y">
      {(e) => (
        <>
          <Nube e={e} puntos={R6.puntos} recta={RECTA} residuos={beat >= 1} cuadrados={beat >= 2} r={6} />
          {beat === 1 && <Rotulo e={e} x={4.6} y={1.5} size={18} bold color={CAL.bad}>residuo = y − recta</Rotulo>}
          {beat >= 2 && <Rotulo e={e} x={4.6} y={1.5} size={18} bold color={CAL.bad}>suma de cuadrados: 4</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function PrediccionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Predicción con la recta para x igual a 4,5" vista={VISTA} xLabel="X" yLabel="Y">
      {(e) => (
        <>
          <Nube e={e} puntos={R6.puntos} recta={{ ...RECTA, hasta: 6.6 }} r={6} />
          <Segmento e={e} a={[4.5, 0]} b={[4.5, 5.5]} color={CAL.p} dashed />
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, 5.5]} b={[4.5, 5.5]} color={CAL.p} dashed />
              <Punto e={e} x={4.5} y={5.5} r={7} color={CAL.p} />
              <Rotulo e={e} x={2.2} y={6} size={19} bold color={CAL.p}>y = 1 + 4,5 = 5,5</Rotulo>
            </>
          )}
          <Rotulo e={e} x={5.3} y={0.8} size={19} bold color={CAL.p}>x = 4,5</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function R2Figure({ beat }: { beat: number }) {
  return (
    <Grafica label="Distancias a la media frente a distancias a la recta" vista={VISTA} xLabel="X" yLabel="Y">
      {(e) => (
        <>
          <Nube e={e} puntos={R6.puntos} recta={beat >= 1 ? RECTA : { b0: 4, b1: 0, desde: 0.4, hasta: 5.8, color: CAL.muted }} residuos r={6} />
          <Rotulo e={e} x={3.6} y={7.9} size={18} bold>{beat >= 1 ? "con la recta: suma 4" : "solo con la media: suma 14"}</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={4.6} y={1.3} size={18} bold color={CAL.ok}>R² = 1 − 4/14 ≈ 0,71</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

export default function F06Recta() {
  const [state, setState] = useNotebookState("est6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.y1, state.y5) : null;
  const recta = rectaR6(state.y1, state.y5);
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion id="est6-06" title="La recta de regresión" level={LEVEL} dudas={F06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La mejor recta", eyebrow: "mínimos cuadrados",
          figura: (beat) => <ResiduosFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>regresión</strong> ajusta una recta para explicar o predecir Y (respuesta) a partir de X (predictora).</p>,
            <p key="b">El <strong>residuo</strong> de cada punto es lo que se equivoca la recta en vertical.</p>,
            <div key="c">
              <p>La recta elegida es la que hace mínima la suma de los residuos al cuadrado.</p>
              <Formula tex={String.raw`\beta_1 = \dfrac{S_{XY}}{S_X^2}; \quad \beta_0 = \bar y - \beta_1 \bar x`} />
            </div>,
          ],
        },
        {
          titulo: "Predecir", eyebrow: "sustituir en la recta",
          figura: (beat) => <PrediccionFigure beat={beat} />,
          textos: [
            <p key="a">Con la recta y = 1 + x, para predecir se sustituye el valor de X.</p>,
            <div key="b">
              <p>β₁ es cuánto cambia Y, de media, al subir X una unidad. β₀ es el valor para x = 0.</p>
              <Note>El intervalo de predicción (un individuo) es más ancho que el de confianza (la media) y lo contiene.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuánto explica: R²", eyebrow: "bondad del ajuste",
          figura: (beat) => <R2Figure beat={beat} />,
          textos: [
            <p key="a">Sin usar X, la mejor apuesta para Y es su media, 4. Los errores son grandes.</p>,
            <div key="b">
              <p><strong>R²</strong> es la parte de la variabilidad de Y que explica el modelo: aquí, el 71 %. Con una predictora, R² = r².</p>
              <Note>R² ajustado penaliza las variables de más: sirve para comparar modelos.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "La respuesta es Y; la predictora, X. No las cambies.", caption: "Con β₀ y β₁ dados, solo hay que sustituir.",
        steps: [
          { tex: String.raw`\beta_1 = \dfrac{S_{XY}}{S_X^2}; \ \beta_0 = \bar y - \beta_1 \bar x`, reason: "Calculamos la pendiente y, con las medias, la ordenada." },
          { tex: String.raw`\hat y = \beta_0 + \beta_1 x`, reason: "Sustituimos para predecir." },
          { tex: String.raw`R^2 = r^2; \quad R_a^2 = 1 - (1 - R^2)\dfrac{n - 1}{n - 2}`, reason: "Valoramos cuánto explica." },
        ],
      }}
      reto={{
        titulo: "Reto: ajusta la recta",
        lead: "Mueve los dos extremos de la recta hasta que la suma de los cuadrados sea la menor posible.",
        caption: "Arrastra los puntos morados arriba y abajo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: recta de mínimos cuadrados" interactive vista={VISTA} xLabel="X" yLabel="Y"
            overlay={(e) => (
              <>
                <ArrastreY e={e} x={1} y={state.y1} min={R6.min} max={R6.max} paso={R6.paso} label={`Extremo izquierdo: ${n(state.y1)}`} onChange={(y1) => setState((s) => ({ ...s, y1, checked: false }))} />
                <ArrastreY e={e} x={5} y={state.y5} min={R6.min} max={R6.max} paso={R6.paso} label={`Extremo derecho: ${n(state.y5)}`} onChange={(y5) => setState((s) => ({ ...s, y5, checked: false }))} />
              </>
            )}>
            {(e) => (
              <>
                <Nube e={e} puntos={R6.puntos} recta={{ ...recta, desde: 1, hasta: 5, color }} residuos r={6} />
                <Rotulo e={e} x={3.5} y={8} size={19} bold color={color}>{`suma de cuadrados: ${n(sumaCuadrados(R6.puntos, recta.b0, recta.b1))}`}</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
