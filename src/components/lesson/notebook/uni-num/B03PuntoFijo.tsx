"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Vertical } from "../uni-calc/grafica";
import { IterarPuntoFijo } from "./iterar";
import { LEVEL } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 3. Punto fijo: iterar. */

const C = 0.7390851332;
function DespejarFigure({ beat }: { beat: number }) {
  return (
    <Grafica label={beat ? "La raíz es la abscisa en que y = g(x) corta a la recta y = x" : "La raíz de f es su corte con el eje"} vista={{ xMin: -0.2, xMax: 1.7, yMin: -1.1, yMax: 1.5 }} xMarcas={[]} yMarcas={[]}>
      {(e) =>
        beat === 0 ? (
          <>
            <Curva e={e} f={(x) => x - Math.cos(x)} width={3} />
            <Punto e={e} x={C} y={0} r={6} />
            <Rotulo e={e} x={C} y={0} dx={8} dy={24} size={19} bold color={CAL.p} anchor="start">c</Rotulo>
            <Rotulo e={e} x={0.62} y={0.3} size={19} bold color={CAL.f} anchor="end">y = x − cos x</Rotulo>
          </>
        ) : (
          <>
            <Vertical e={e} x={C} color={CAL.p} />
            <Recta e={e} x0={0} y0={0} m={1} />
            <Curva e={e} f={Math.cos} width={3} />
            <Punto e={e} x={C} y={C} r={6} />
            <Rotulo e={e} x={C} y={0} dx={8} dy={24} size={19} bold color={CAL.p} anchor="start">c</Rotulo>
            <Rotulo e={e} x={1.3} y={1.3} dx={-10} size={19} bold color={CAL.ok} anchor="end">y = x</Rotulo>
            <Rotulo e={e} x={1.24} y={0.45} size={19} bold color={CAL.f} anchor="start">y = cos x</Rotulo>
          </>
        )
      }
    </Grafica>
  );
}

export default function B03PuntoFijo() {
  return (
    <Leccion
      id="num2-03" title="Punto fijo: iterar" level={LEVEL} dudas={B03_DOUBTS} onReset={() => undefined}
      teoria={[
        {
          titulo: "De f(x) = 0 a x = g(x)", eyebrow: "despejar",
          textos: [
            <p key="a">Se busca la raíz c de x − cos x = 0.</p>,
            <Fragment key="b">
              <p>Se despeja una x. La ecuación pasa a ser x = cos x, de la forma <strong>x = g(x)</strong>.</p>
              <Formula tex={String.raw`f(c) = 0 \Leftrightarrow g(c) = c`} />
              <p>c es un <strong>punto fijo</strong> de g: el corte de su curva con la recta y = x.</p>
            </Fragment>,
          ],
          figura: (beat) => <DespejarFigure beat={beat} />,
        },
        {
          titulo: "La telaraña", eyebrow: "iterar",
          textos: [
            <p key="a">Se elige una semilla x₀. Aquí, 0,2.</p>,
            <Fragment key="b">
              <p>Se sube a la curva: la altura es g(x₀). Se va a la recta y = x y ese valor pasa a ser x₁.</p>
              <Formula tex={String.raw`x_{n+1} = g(x_n)`} />
            </Fragment>,
            <p key="c">Se repite: a la curva y a la recta. Cada vuelta es una fila de la tabla.</p>,
            <p key="d">La telaraña se cierra sobre el corte: las xₙ se acercan a c ≈ 0,7391.</p>,
          ],
          figura: (beat) => <IterarPuntoFijo label="Telaraña de x = cos x desde 0,2" vista={{ xMin: 0, xMax: 1.2, yMin: 0, yMax: 1.2 }} g={Math.cos} x0={0.2} pasos={6} hasta={[0, 1, 2, 6][beat]!} xMarcas={[]} />,
        },
        {
          titulo: "Cuándo parar", eyebrow: "criterio de parada",
          textos: [
            <p key="a">El <strong>salto</strong> es la distancia entre dos iteradas seguidas. Aquí g sube y la telaraña es una escalera.</p>,
            <Fragment key="b">
              <p>Se para en la primera n cuyo salto baja de la tolerancia. Con 0,05, en n = 4.</p>
              <Formula tex={String.raw`|x_n - x_{n-1}| < \varepsilon`} />
              <Note tone="red">Un salto pequeño no es lo mismo que un error pequeño: mide cuánto cambia la iterada, no lo que falta hasta c.</Note>
            </Fragment>,
          ],
          figura: (beat) => <IterarPuntoFijo label="Escalera de x = raíz de x + 1: los saltos son cada vez menores" vista={{ xMin: 0, xMax: 2, yMin: 0, yMax: 2 }} g={(x) => Math.sqrt(x + 1)} x0={0} pasos={4} hasta={beat ? 4 : 2} xMarcas={[]} pie={beat ? "salto < 0,05: se para" : undefined} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: iterar",
        lead: "Se conocen f, la semilla x₀ y la tolerancia ε.",
        caption: "Con senos y cosenos, la calculadora en radianes.",
        steps: [
          { tex: String.raw`f(x) = 0 \Leftrightarrow x = g(x)`, reason: "Despeja una x y comprueba que las dos ecuaciones tienen las mismas soluciones." },
          { tex: String.raw`x_{n+1} = g(x_n)`, reason: "Aplica g al último resultado, con todos sus decimales." },
          { tex: String.raw`|x_{n+1} - x_n|`, reason: "Anota el salto en la tabla, al lado de cada iterada." },
          { tex: String.raw`|x_{n+1} - x_n| < \varepsilon \Rightarrow c \approx x_{n+1}`, reason: "Se para y se da la última iterada, no la penúltima." },
        ],
      }}
    />
  );
}
