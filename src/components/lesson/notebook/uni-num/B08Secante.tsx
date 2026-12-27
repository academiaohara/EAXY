"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { IterarIntervalo, IterarSecante } from "./iterar";
import { secante } from "./metodos";
import { LEVEL, cubo } from "./tema2";
import { B08_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 8. Secante y regula falsi. */

const VISTA = { xMin: 0.85, xMax: 2.2, yMin: -5, yMax: 5 };
const [, X1, X2, X3, X4] = secante(cubo, 1, 2, 3).map((r) => r.x) as [number, number, number, number, number];

function DiferenciaFigure({ beat }: { beat: number }) {
  const otro = beat === 0 ? X1 : X2;
  const corte = beat === 0 ? X3 - (cubo(X3) * (X1 - X3)) / (cubo(X1) - cubo(X3)) : X4;
  const extremos: [number, number][] = beat === 0 ? [[X3, cubo(X3)], [X1, cubo(X1)]] : [[X2, cubo(X2)], [corte, 0]];
  return (
    <Grafica label={beat === 0 ? "Regula falsi une los dos puntos que encierran la raíz" : "La secante une los dos últimos puntos, aunque no encierren la raíz"} vista={{ xMin: 1.52, xMax: 2.06, yMin: -1.7, yMax: 3.4 }} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={cubo} width={3} />
          <Segmento e={e} a={extremos[0]!} b={extremos[1]!} color={CAL.g} width={3} />
          <Punto e={e} x={otro} y={cubo(otro)} color={CAL.f} r={6} />
          <Punto e={e} x={X3} y={cubo(X3)} color={CAL.f} r={6} />
          <Punto e={e} x={corte} y={0} r={6.5} />
          <Rotulo e={e} x={otro} y={cubo(otro)} dx={beat ? 14 : -14} dy={beat ? 14 : 0} size={18} bold color={CAL.f} anchor={beat ? "start" : "end"}>{beat ? "x_2" : "b, fijo"}</Rotulo>
          <Rotulo e={e} x={X3} y={cubo(X3)} dx={8} dy={22} size={18} bold color={CAL.f} anchor="start">x_3</Rotulo>
          <Rotulo e={e} x={corte} y={0} dy={-14} dx={-4} size={18} bold color={CAL.p} anchor="end">x_4</Rotulo>
          <Rotulo e={e} x={1.66} y={2.6} size={21} bold color={CAL.g}>{beat ? "secante" : "regula falsi"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function B08Secante() {
  return (
    <Leccion
      id="num2-08" title="Secante y regula falsi" level={LEVEL} dudas={B08_DOUBTS} onReset={() => undefined}
      teoria={[
        {
          titulo: "La secante", eyebrow: "Newton sin derivada",
          textos: [
            <p key="a">Hacen falta <strong>dos semillas</strong>, x₀ y x₁. No es necesario que encierren la raíz.</p>,
            <Fragment key="b">
              <p>En lugar de la tangente, se usa la recta que pasa por los dos puntos. Su corte con el eje es x₂.</p>
              <Formula tex={String.raw`x_{n+1} = x_n - f(x_n) \cdot \dfrac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}`} />
            </Fragment>,
            <p key="c">Se olvida el punto más antiguo y se repite con los <strong>dos últimos</strong>.</p>,
          ],
          figura: (beat) => <IterarSecante label="Secante para x³ − 5 desde 1 y 2" vista={VISTA} f={cubo} x0={1} x1={2} pasos={2} hasta={beat} />,
        },
        {
          titulo: "Regula falsi", eyebrow: "bisección con cuerda",
          textos: [
            <p key="a">Se parte de un intervalo [a, b] en el que f cambia de signo, como en bisección.</p>,
            <Fragment key="b">
              <p>El punto nuevo no es el medio, sino el corte de la <strong>cuerda</strong> con el eje:</p>
              <Formula tex={String.raw`x_n = a - f(a) \cdot \dfrac{b - a}{f(b) - f(a)}`} />
            </Fragment>,
            <p key="c">Se conserva el trozo donde f cambia de signo. La raíz queda siempre encerrada.</p>,
          ],
          figura: (beat) => <IterarIntervalo metodo="regula" label="Regula falsi para x³ − 5 en [1, 2]" vista={VISTA} f={cubo} a={1} b={2} pasos={2} hasta={beat} xMarcas={[]} />,
        },
        {
          titulo: "En qué se diferencian", eyebrow: "qué puntos se guardan",
          textos: [
            <p key="a"><strong>Regula falsi</strong> guarda los dos puntos que encierran la raíz. Es segura, pero aquí b no se mueve nunca y avanza despacio.</p>,
            <Fragment key="b">
              <p>La <strong>secante</strong> guarda los dos últimos. Suele ser más rápida: su orden es 1,618 en una raíz simple.</p>
              <Note tone="red">La secante no encierra la raíz: puede alejarse, como Newton.</Note>
            </Fragment>,
          ],
          figura: (beat) => <DiferenciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una iteración",
        lead: "Se conocen f y dos puntos. En regula falsi, f tiene signos opuestos en ellos.",
        caption: "Arriba y abajo se resta en el mismo orden: si no, cambia el signo del resultado.",
        steps: [
          { tex: String.raw`f(x_{n-1}); \quad f(x_n)`, reason: "Calcula f en los dos puntos, con bastantes decimales." },
          { tex: String.raw`x_{n+1} = x_n - f(x_n) \cdot \dfrac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}`, reason: "La fórmula es la misma en los dos métodos: el corte de la recta con el eje." },
          { tex: String.raw`\text{secante: } x_n \text{ y } x_{n+1}`, reason: "Para seguir con la secante se usan siempre los dos últimos." },
          { tex: String.raw`\text{regula falsi: } f(a) \cdot f(b) < 0`, reason: "Para seguir con regula falsi se conserva el intervalo con cambio de signo." },
        ],
      }}
    />
  );
}
