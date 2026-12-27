"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Punto, Segmento } from "../uni-calc/grafica";
import { GraficaTabla } from "./iterar";
import { num } from "./metodos";
import { gaussSeidel, jacobi } from "./metodos-3";
import { LEVEL } from "./tema3";
import { C07_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 7. Jacobi y Gauss-Seidel. */

const A = [[4, 1], [1, 3]];
const b = [6, 7];

function Camino({ nombre, filas, hasta }: { nombre: string; filas: number[][]; hasta: number }) {
  return (
    <GraficaTabla label={`Iteraciones de ${nombre} acercándose al cruce de las dos rectas`} vista={{ xMin: -0.2, xMax: 2.2, yMin: -0.3, yMax: 3.1 }}
      cols={[{ head: "k", w: 24 }, { head: "x", w: 70 }, { head: "y", w: 70 }]} filas={filas.map((f, k) => [String(k), num(f[0]!, 3), num(f[1]!, 3)])} hasta={hasta + 1} pie={nombre}
      xMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]} yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => 6 - 4 * x} width={2.4} />
          <Curva e={e} f={(x) => (7 - x) / 3} width={2.4} color={CAL.g} />
          {filas.slice(0, hasta + 1).map((f, k) => (
            <g key={k}>
              {k > 0 && <Segmento e={e} a={[filas[k - 1]![0]!, filas[k - 1]![1]!]} b={[f[0]!, f[1]!]} color={CAL.p} width={1.8} />}
              <Punto e={e} x={f[0]!} y={f[1]!} color={CAL.p} r={k === hasta ? 6 : 4} />
            </g>
          ))}
        </>
      )}
    </GraficaTabla>
  );
}

export default function C07Iterativos() {
  return (
    <Leccion
      id="num3-07" title="Jacobi y Gauss-Seidel" level={LEVEL} dudas={C07_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Despejar e iterar", eyebrow: "Jacobi",
          textos: [
            <Fragment key="a">
              <p>De la ecuación i se despeja la incógnita i. Para 4x + y = 6; x + 3y = 7:</p>
              <Formula tex={String.raw`x = \dfrac{6 - y}{4}; \quad y = \dfrac{7 - x}{3}`} />
            </Fragment>,
            <p key="b">Se parte de (0, 0) y se sustituye. <strong>Jacobi</strong> usa en toda la iteración los valores de la anterior.</p>,
            <p key="c">Con esos valores se repite.</p>,
          ],
          figura: (beat) => <Camino nombre="Jacobi" filas={jacobi(A, b, [0, 0], 2)} hasta={beat} />,
        },
        {
          titulo: "La forma matricial", eyebrow: "B y c",
          textos: [
            <Fragment key="a">
              <p>Los despejes se escriben juntos como:</p>
              <Formula tex={String.raw`x^{(k+1)} = B x^{(k)} + c`} />
            </Fragment>,
            <Fragment key="b">
              <p>En B de Jacobi la diagonal es de ceros y cada fila lleva los coeficientes de su despeje. c son los términos independientes divididos.</p>
              <Note tone="green">Desde el vector nulo, la primera iteración es c.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="La matriz B y el vector c de Jacobi" titulo="Jacobi"
              piezas={[{ nombre: "A", filas: A, cw: 44 }, { nombre: "B", filas: beat ? [[0, "−1/4"], ["−1/3", 0]] : [["?", "?"], ["?", "?"]], cw: 62 }, { nombre: "c", filas: beat ? [["3/2"], ["7/3"]] : [["?"], ["?"]], cw: 48 }]}
              lineas={beat ? ["cada fila de A dividida por su diagonal y cambiada de signo"] : []} />
          ),
        },
        {
          titulo: "Usar lo recién calculado", eyebrow: "Gauss-Seidel",
          textos: [
            <p key="a"><strong>Gauss-Seidel</strong> usa los mismos despejes, pero cada valor nuevo se emplea en cuanto se tiene.</p>,
            <p key="b">Primero x = (6 − 0)/4 = 1,5; después y = (7 − 1,5)/3 ≈ 1,833, ya con la x nueva.</p>,
            <p key="c">En este sistema llega antes a (1, 2).</p>,
          ],
          figura: (beat) => <Camino nombre="Gauss-Seidel" filas={gaussSeidel(A, b, [0, 0], 2)} hasta={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una iteración",
        lead: "Se conocen A, b y el vector de partida.",
        caption: "En Jacobi, no mezcles: hasta terminar la fila de abajo se usan los valores viejos.",
        steps: [
          { tex: String.raw`x_i = \dfrac{b_i - \text{resto de la fila}}{a_{ii}}`, reason: "Despeja cada incógnita de su ecuación." },
          { tex: String.raw`x^{(k+1)} = f(x^{(k)})`, reason: "Jacobi: a la derecha, todo de la iteración anterior." },
          { tex: String.raw`x_i^{(k+1)}: \; x_{j<i}^{(k+1)}, \; x_{j>i}^{(k)}`, reason: "Gauss-Seidel: los de antes ya son nuevos." },
        ],
      }}
    />
  );
}
