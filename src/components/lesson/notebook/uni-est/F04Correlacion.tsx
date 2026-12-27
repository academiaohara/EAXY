"use client";

import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Grafica, Horizontal, Rotulo, Vertical } from "../uni-calc/grafica";
import { T } from "../uni-inf/dibujo";
import { Nube } from "./nube";
import { LEVEL, MATRIZ_VUELTA, NUBE, type Punto2 } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";
import { MatrizR } from "./tema6-piezas";

const VISTA = { xMin: 0, xMax: 7, yMin: 0, yMax: 8 };
const BAJA: readonly Punto2[] = NUBE.map(([x, y]) => [x, 9 - y]);
const ARCO_U: readonly Punto2[] = [1, 2, 3, 4, 5, 6].map((x) => [x, (x - 3.5) ** 2 + 1]);
const CASOS = [
  { p: NUBE, t: "r ≈ 0,94: al subir X, sube Y" },
  { p: BAJA, t: "r ≈ −0,94: al subir X, baja Y" },
  { p: ARCO_U, t: "r = 0, y sí hay relación (curva)" },
] as const;

function SignoFigure({ beat }: { beat: number }) {
  const c = CASOS[Math.min(beat, 2)]!;
  return (
    <Grafica label={`Nube de puntos; ${c.t}`} vista={VISTA} xLabel="X" yLabel="Y">
      {(e) => (
        <>
          <Nube e={e} puntos={c.p} r={6} />
          <Rotulo e={e} x={3.5} y={7.5} size={18} bold>{c.t}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function CovarianzaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La nube dividida por las medias en cuatro cuadrantes" vista={VISTA} xLabel="X" yLabel="Y">
      {(e) => (
        <>
          <Vertical e={e} x={3.5} color={CAL.muted} />
          <Horizontal e={e} y={4.5} color={CAL.muted} />
          <Nube e={e} puntos={NUBE} r={6} color={(i) => (beat >= 1 ? ((NUBE[i]![0] - 3.5) * (NUBE[i]![1] - 4.5) > 0 ? CAL.ok : CAL.bad) : CAL.f)} />
          <Rotulo e={e} x={5.6} y={1} size={17} color={CAL.muted}>medias: 3,5 y 4,5</Rotulo>
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={5.3} y={7.6} size={19} bold color={CAL.ok}>suman (+)</Rotulo>
              <Rotulo e={e} x={1.5} y={1} size={19} bold color={CAL.ok}>suman (+)</Rotulo>
              <Rotulo e={e} x={1.5} y={7.6} size={19} bold color={CAL.bad}>restan (−)</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function MatrizFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Matriz de correlaciones con la fila de la variable que se quiere explicar">
      <MatrizR nombres={["A", "B", "C", "Y"]} m={MATRIZ_VUELTA} y={70} fila={3} marca={beat >= 1 ? [3, 1] : undefined} />
      <T x={240} y={266} size={18} bold>queremos explicar Y: miramos su fila</T>
      {beat >= 1 && <T x={240} y={294} size={18} bold color={CAL.ok}>gana B, con 0,986</T>}
    </Hoja>
  );
}

export default function F04Correlacion() {
  return (
    <Leccion id="est6-04" title="Covarianza y correlación" level={LEVEL} dudas={F04_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Qué dice r", eyebrow: "signo y fuerza",
          figura: (beat) => <SignoFigure beat={beat} />,
          textos: [
            <p key="a">El coeficiente de correlación <strong>r</strong> mide la relación <strong>lineal</strong> entre dos variables numéricas. Está entre −1 y 1; positivo si crecen a la vez.</p>,
            <p key="b">Negativo si una baja cuando la otra sube. En ±1 los puntos están justo sobre una recta.</p>,
            <p key="c">r cerca de 0 solo dice que no hay relación <strong>lineal</strong>. Esta curva es una relación clarísima con r = 0.</p>,
          ],
        },
        {
          titulo: "La covarianza", eyebrow: "de dónde sale el signo",
          figura: (beat) => <CovarianzaFigure beat={beat} />,
          textos: [
            <p key="a">Las medias de X y de Y parten la nube en cuatro zonas.</p>,
            <div key="b">
              <p>Cada punto aporta el producto de sus distancias a las medias. La media de esos productos es la <strong>covarianza</strong>; dividida entre las dos desviaciones, da r.</p>
              <Formula tex={String.raw`r = \dfrac{S_{XY}}{S_X \, S_Y}`} />
            </div>,
          ],
        },
        {
          titulo: "La matriz de correlaciones", eyebrow: "elegir variable",
          figura: (beat) => <MatrizFigure beat={beat} />,
          textos: [
            <p key="a">Con varias variables, la <strong>matriz</strong> da r de cada pareja. Es simétrica y tiene unos en la diagonal.</p>,
            <div key="b">
              <p>La que mejor explica Y es la de mayor <strong>valor absoluto</strong> en su fila.</p>
              <Note tone="red">Un −0,8 gana a un 0,6. Se compara sin el signo.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Con los datos, o leyendo la matriz.", caption: "Al interpretar, di el signo, la fuerza y que es lineal.",
        steps: [
          { tex: String.raw`S_{XY} = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{n - 1}`, reason: "Calculamos la covarianza." },
          { tex: String.raw`r = \dfrac{S_{XY}}{S_X \, S_Y}`, reason: "Dividimos entre las desviaciones: queda sin unidades." },
          { tex: String.raw`-1 \le r \le 1`, reason: "Miramos el signo y el valor absoluto." },
          { tex: String.raw`R^2 = r^2`, reason: "Con una sola predictora, el cuadrado es la parte explicada." },
        ],
      }}
    />
  );
}
