"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Grafica, Punto, Recta, Rotulo, Segmento } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { TablaIter, TrazoTelarana } from "./iterar";
import { LEVEL } from "./tema2";
import { B07_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 7. Convergencia local y orden. */

const CUADRO = { left: 100, right: 400, top: 16, bottom: 296 };
function LocalFigure({ beat }: { beat: number }) {
  const g = beat === 0 ? (x: number) => 1 + 0.45 * (x - 1) + 0.12 * (x - 1) ** 2 : (x: number) => 1 + 1.6 * (x - 1) + 0.12 * (x - 1) ** 2;
  const m = beat === 0 ? 0.45 : 1.6;
  return (
    <Grafica label={beat === 0 ? "Pendiente en c menor que 1: las iteradas se acercan" : "Pendiente en c mayor que 1: las iteradas se alejan"} vista={{ xMin: 0, xMax: 2, yMin: 0, yMax: 2 }} area={CUADRO} xMarcas={[{ v: 1, label: "c" }]} yMarcas={[]}>
      {(e) => (
        <>
          <TrazoTelarana e={e} g={g} x0={beat ? 1.12 : 1.7} hasta={beat ? 5 : 6} />
          <Segmento e={e} a={[0.55, 1 - 0.45 * m]} b={[1.45, 1 + 0.45 * m]} color={CAL.g} width={2.4} dashed />
          <Punto e={e} x={1} y={1} color={beat ? CAL.bad : CAL.ok} r={6.5} />
          <Rotulo e={e} x={0.62} y={1.78} size={20} bold color={beat ? CAL.bad : CAL.ok}>{beat ? "|g′(c)| > 1" : "|g′(c)| < 1"}</Rotulo>
          <Rotulo e={e} x={0.62} y={1.6} size={18} bold color={beat ? CAL.bad : CAL.ok}>{beat ? "se aleja" : "se acerca"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

const ERR = [["0", "0,1", "0,1"], ["1", "0,05", "0,01"], ["2", "0,025", "0,0001"], ["3", "0,0125", "0,00000001"]];
function OrdenFigure({ beat }: { beat: number }) {
  const cols = [{ head: "n", w: 50 }, { head: "orden 1", w: 150 }, { head: "orden 2", w: 190 }].slice(0, beat + 2);
  return (
    <Lienzo label="Errores de un método de orden 1 y de otro de orden 2">
      <T x={45} y={40} size={19} bold anchor="start">Error de cada iterada</T>
      <TablaIter x={45} y={58} rh={42} size={20} resaltar={false} cols={cols} filas={ERR} />
      <T x={170} y={294} size={18} bold color={CAL.f}>la mitad</T>
      {beat >= 1 && <T x={340} y={294} size={18} bold color={CAL.ok}>el cuadrado</T>}
    </Lienzo>
  );
}

const R = Math.SQRT2;
function NewtonFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La g de Newton es plana en el punto fijo" vista={{ xMin: 0.6, xMax: 3, yMin: 0.6, yMax: 3 }} area={CUADRO} xMarcas={[{ v: R, label: "c" }]} yMarcas={[]}>
      {(e) => (
        <>
          <TrazoTelarana e={e} g={(x) => x / 2 + 1 / x} x0={2.6} hasta={beat ? 3 : 0} />
          <Recta e={e} x0={R} y0={R} m={0} color={CAL.g} width={2} dashed />
          <Punto e={e} x={R} y={R} color={CAL.ok} r={6.5} />
          <Rotulo e={e} x={2.05} y={R} dy={26} size={19} bold color={CAL.g}>{"g′(c) = 0"}</Rotulo>
          <Rotulo e={e} x={0.95} y={2.4} size={18} bold color={CAL.f}>y = g(x)</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function B07Orden() {
  return (
    <Leccion
      id="num2-07" title="Convergencia local y orden" level={LEVEL} dudas={B07_DOUBTS} onReset={() => undefined}
      teoria={[
        {
          titulo: "Cerca de c manda g′(c)", eyebrow: "convergencia local",
          textos: [
            <Fragment key="a">
              <p>c es un punto fijo de g, y g′ es continua cerca de c.</p>
              <Formula tex={String.raw`|g'(c)| < 1`} />
              <p>Entonces la iteración converge a c <strong>si se empieza bastante cerca</strong>. Es la convergencia local.</p>
            </Fragment>,
            <p key="b">Si |g′(c)| {">"} 1, cada paso aleja de c, por muy cerca que se empiece.</p>,
          ],
          figura: (beat) => <LocalFigure beat={beat} />,
        },
        {
          titulo: "Qué es el orden", eyebrow: "rapidez",
          textos: [
            <p key="a">Con <strong>orden 1</strong>, el error se multiplica en cada paso por un número parecido. Aquí, por 0,5.</p>,
            <Fragment key="b">
              <p>Con <strong>orden 2</strong>, el error nuevo es como el <strong>cuadrado</strong> del anterior: los decimales correctos casi se doblan.</p>
              <Formula tex={String.raw`|x_{n+1} - c| \approx K \cdot |x_n - c|^p`} />
              <p>El exponente p es el orden.</p>
            </Fragment>,
          ],
          figura: (beat) => <OrdenFigure beat={beat} />,
        },
        {
          titulo: "Por qué Newton es de orden 2", eyebrow: "g plana en c",
          textos: [
            <Fragment key="a">
              <p>Newton es un punto fijo con g(x) = x − f(x)/f′(x). Al derivar:</p>
              <Formula tex={String.raw`g'(x) = \dfrac{f(x) \cdot f''(x)}{\left( f'(x) \right)^2}`} />
              <p>En la raíz, f(c) = 0, así que g′(c) = 0.</p>
            </Fragment>,
            <Fragment key="b">
              <p>g es casi plana junto a c, y cada iterada cae pegada a él.</p>
              <Note tone="red">Hace falta f′(c) ≠ 0. Si la raíz es doble, no se puede dividir y Newton baja a orden 1.</Note>
            </Fragment>,
          ],
          figura: (beat) => <NewtonFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: convergencia local y orden",
        lead: "Se conocen g y su punto fijo c. En Newton, f y su raíz c.",
        caption: "El orden es el de la primera derivada de g que no se anula en c.",
        steps: [
          { tex: String.raw`|g'(c)| < 1`, reason: "Comprueba que g(c) = c. Con esta condición hay convergencia local." },
          { tex: String.raw`g'(c) = 0 \text{ y } g''(c) \ne 0 \Rightarrow p = 2`, reason: "Si g′(c) ≠ 0, el orden p es 1. Si se anula, se sigue derivando hasta encontrar una derivada distinta de cero." },
          { tex: String.raw`f'(c) \ne 0 \Rightarrow \text{Newton: } p \ge 2`, reason: "En Newton basta con ver que la raíz es simple. Es 2 si además f″(c) no es cero." },
          { tex: String.raw`|x_{n+1} - c| \le \dfrac{M_2}{2 m_1} \cdot |x_n - c|^2`, reason: "Cota del error de Newton: M₂ es el máximo de |f″| y m₁, el mínimo de |f′|, en un intervalo con c y xₙ." },
        ],
      }}
    />
  );
}
