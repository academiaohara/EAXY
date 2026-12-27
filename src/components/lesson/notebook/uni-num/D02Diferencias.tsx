"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { LEVEL } from "./tema4";
import { D02_DOUBTS } from "./tema4-dudas";
import { Triangulo } from "./tema4-piezas";

/** Métodos Numéricos; Tema 4; 2. Diferencias divididas. */

const xs3 = [0, 1, 2];
const ys3 = [1, 3, 2];

export default function D02Diferencias() {
  return (
    <Leccion
      id="num4-02"
      title="Diferencias divididas"
      level={LEVEL}
      dudas={D02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "El triángulo",
          eyebrow: "restar y dividir",
          figura: (beat) => <Triangulo xs={xs3} ys={ys3} orden={beat} label="Triángulo de diferencias divididas de tres datos" />,
          textos: [
            <p key="a">Se empieza con dos columnas: los nodos y sus valores.</p>,
            <Fragment key="b">
              <p>Orden 1: resta de dos valores vecinos entre la resta de sus nodos.</p>
              <Formula tex={String.raw`\dfrac{3-1}{1-0} = 2`} />
            </Fragment>,
            <Fragment key="c">
              <p>Orden 2: lo mismo con la columna anterior, pero dividiendo entre los nodos de los extremos.</p>
              <Formula tex={String.raw`\dfrac{-1-2}{2-0} = -1{,}5`} />
            </Fragment>,
          ],
        },
        {
          titulo: "La forma de Newton",
          eyebrow: "la diagonal de arriba",
          figura: () => <Triangulo xs={xs3} ys={ys3} orden={2} diagonal label="La diagonal superior da los coeficientes de Newton" />,
          textos: [
            <p key="a">Los números de la <strong>diagonal de arriba</strong> son los coeficientes del polinomio.</p>,
            <Fragment key="b">
              <p>Cada término añade un factor con el nodo siguiente.</p>
              <Formula tex={String.raw`p_2 = 1 + 2x - 1{,}5\,x(x-1)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Añadir un nodo",
          eyebrow: "sin empezar de nuevo",
          figura: (beat) => beat >= 1
            ? <Triangulo xs={[...xs3, 3]} ys={[...ys3, 4]} orden={3} nuevo label="Al añadir un nodo aparece una diagonal nueva abajo" />
            : <Triangulo xs={xs3} ys={ys3} orden={2} diagonal label="Triángulo antes de añadir el nodo" />,
          textos: [
            <p key="a">Ahora llega un dato más: (3, 4). Lo ya calculado no cambia.</p>,
            <Fragment key="b">
              <p>Solo se calcula la diagonal de abajo y se suma un término.</p>
              <Formula tex={String.raw`p_3 = p_2 + 1\,x(x-1)(x-2)`} />
              <Note>Esta es la ventaja frente a Lagrange, donde habría que rehacer toda la base.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Newton",
        lead: "Datos: los nodos y sus valores. Se pide el polinomio en forma de Newton.",
        caption: "En el orden k se divide entre la resta de los nodos separados k puestos.",
        steps: [
          { tex: String.raw`f[x_i] = y_i`, reason: "La primera columna son los datos." },
          { tex: String.raw`f[x_i, \ldots, x_{i+k}] = \dfrac{f[x_{i+1}, \ldots, x_{i+k}] - f[x_i, \ldots, x_{i+k-1}]}{x_{i+k} - x_i}`, reason: "Cada columna sale de la anterior." },
          { tex: String.raw`p_n = f[x_0] + f[x_0,x_1](x-x_0) + \cdots + f[x_0,\ldots,x_n](x-x_0)\cdots(x-x_{n-1})`, reason: "Usamos la diagonal de arriba." },
          { tex: String.raw`p_n(x_k) = y_k`, reason: "Comprobamos en un nodo, mejor en el último." },
        ],
      }}
    />
  );
}
