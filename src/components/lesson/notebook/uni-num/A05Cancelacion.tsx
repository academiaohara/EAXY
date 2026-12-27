"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";
import { Caja, Cifras, Eje, Marca, escala } from "./tema1-piezas";

/** Métodos Numéricos; Tema 1; 5. Cancelación. */

function Resta({ beat }: { beat: number }) {
  return (
    <Lienzo label="Al restar dos números casi iguales redondeados a 4 cifras solo queda una cifra, y mala">
      <T x={24} y={32} size={18} anchor="start">exactos</T>
      <T x={240} y={66} size={21} bold>0,1234567 − 0,1234000 = 0,0000567</T>
      {beat >= 1 && (
        <>
          <T x={24} y={128} size={18} anchor="start">4 cifras</T>
          <Cifras x={130} y={102} texto="0,1235" />
          <Cifras x={130} y={152} texto="0,1234" />
          <T x={116} y={178} size={24} bold>−</T>
          <T x={352} y={140} size={17} color={CAL.muted}>las primeras</T>
          <T x={352} y={164} size={17} color={CAL.muted}>se anulan</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 112 202 H 312" stroke={CAL.ink} strokeWidth={2} />
          <Cifras x={130} y={214} texto="0,0001" resaltar={5} tono={CAL.muted} />
          <T x={240} y={296} size={20} bold color={CAL.bad}>0,0001 en vez de 0,0000567: error del 76 %</T>
        </>
      )}
    </Lienzo>
  );
}

function Raices({ beat }: { beat: number }) {
  const x = escala(-110, 14);
  return (
    <Lienzo label="Ecuación x al cuadrado más 100x más 1: una raíz muy grande y otra pegada a cero">
      <T x={240} y={36} size={20} bold>x² + 100x + 1 = 0</T>
      <Eje y={130} x={x} marcas={[{ v: -100, label: "−100" }, { v: -50, label: "−50" }, { v: 0, label: "0" }]} />
      <Marca x={x(-99.99)} y={130} color={CAL.f} />
      <Marca x={x(-0.01)} y={130} color={CAL.p} />
      <T x={x(-99.99)} y={104} size={18} bold color={CAL.f}>x_1</T>
      <T x={x(0)} y={104} size={18} bold color={CAL.p}>x_2</T>
      {beat >= 1 && <Caja x={40} y={190} w={400} texto="x_1 = (−100 − √9996) / 2 ≈ −99,99" size={19} />}
      {beat >= 2 && <Caja x={40} y={250} w={400} texto="x_2 = 1 / x_1 ≈ −0,010001" color={CAL.p} size={19} />}
    </Lienzo>
  );
}

const raiz = (t: number) => Math.sqrt(t);

function Tangente({ beat }: { beat: number }) {
  return (
    <Grafica label="Dos puntos muy juntos de la raíz cuadrada: su diferencia casi coincide con la de la tangente" vista={{ xMin: 0, xMax: 8, yMin: 0, yMax: 3.4 }} xLabel="t" yLabel="√t">
      {(e) => (
        <>
          <Curva e={e} f={raiz} width={3} />
          <Punto e={e} x={4} y={2} r={6} />
          <Punto e={e} x={5} y={Math.sqrt(5)} r={6} color={CAL.ok} />
          <Rotulo e={e} x={4} y={2} dy={30} size={18} bold>x</Rotulo>
          <Rotulo e={e} x={5} y={Math.sqrt(5)} dy={30} size={18} bold color={CAL.ok}>x + 1</Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={4} y0={2} m={0.25} color={CAL.g} dashed />
              <Rotulo e={e} x={6.2} y={3.05} size={18} bold color={CAL.g}>tangente</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

export default function A05Cancelacion() {
  return (
    <Leccion
      id="num1-05"
      title="Cancelación"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Restar números casi iguales",
          eyebrow: "cifras que desaparecen",
          figura: (beat) => <Resta beat={beat} />,
          textos: [
            <p key="a">Hay <strong>cancelación</strong> cuando se restan dos números casi iguales (o se suman dos casi opuestos).</p>,
            <p key="b">Cada uno lleva un pequeño error de redondeo en su última cifra. Las primeras cifras coinciden y se anulan.</p>,
            <p key="c">Lo que queda son las cifras dudosas: el error relativo se dispara. La cura es <strong>reescribir la cuenta</strong> para no restar.</p>,
          ],
        },
        {
          titulo: "Segundo grado sin cancelar",
          eyebrow: "primero la raíz segura",
          figura: (beat) => <Raices beat={beat} />,
          textos: [
            <p key="a">Si b² es mucho mayor que 4ac, la raíz de b² − 4ac vale casi |b|: en una de las dos raíces se restan números casi iguales.</p>,
            <Fragment key="b">
              <p>Calcula primero la raíz en la que <strong>los dos términos se suman</strong>.</p>
              <Formula tex={String.raw`x_1 = \dfrac{-b - \sqrt{b^2 - 4ac}}{2a} \quad (b > 0)`} />
            </Fragment>,
            <Fragment key="c">
              <p>La otra sale del producto de las raíces, sin ninguna resta.</p>
              <Formula tex={String.raw`x_1\,x_2 = \dfrac{c}{a} \;\Rightarrow\; x_2 = \dfrac{c}{a\,x_1}`} />
              <Note>Si b es negativo, la raíz segura es la del signo más.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Conjugado y Taylor",
          eyebrow: "otras dos curas",
          figura: (beat) => <Tangente beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Con raíces cuadradas, multiplica y divide por el <strong>conjugado</strong>: la resta se convierte en suma.</p>
              <Formula tex={String.raw`\sqrt{x+1} - \sqrt{x} = \dfrac{1}{\sqrt{x+1} + \sqrt{x}}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Con cualquier función, usa <strong>Taylor</strong>: la diferencia es la pendiente por el paso, más un resto que puedes acotar.</p>
              <Formula tex={String.raw`f(x+h) - f(x) =`} />
              <Formula tex={String.raw`f'(x)\,h + \dfrac{f''(c)}{2}h^2`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: evitar la cancelación",
        lead: "Piden un resultado donde la fórmula directa resta dos cantidades casi iguales: localiza esa resta.",
        caption: "Escribe siempre por qué falla la fórmula directa: en el examen, una respuesta sin justificar no puntúa.",
        steps: [
          { tex: String.raw`x_2 = \dfrac{c}{a\,x_1}`, reason: "Segundo grado: raíz sin resta y la otra con el producto." },
          { tex: String.raw`A - B = \dfrac{A^2 - B^2}{A + B}`, reason: "Raíces cuadradas: conjugado." },
          { tex: String.raw`f(x+h) - f(x) \approx f'(x)\,h`, reason: "Otra función: Taylor." },
          { tex: String.raw`|R| \le \dfrac{\max|f''|}{2}h^2`, reason: "Error de truncamiento: lo que se ha cortado de la serie." },
        ],
      }}
    />
  );
}
