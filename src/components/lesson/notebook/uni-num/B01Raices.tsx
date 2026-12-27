"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { BandaX, Curva, Grafica, Punto, Rotulo, Segmento, Vertical } from "../uni-calc/grafica";
import { LEVEL, cubo, valle } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 1. Cuántas raíces hay. */

const C = Math.cbrt(5);
const VISTA = { xMin: 0.6, xMax: 2.4, yMin: -6, yMax: 6 };
const AB = [{ v: 1, label: "a" }, { v: 2, label: "b" }];
const salto = (x: number) => 1.5 / (x - 1.5);

function BolzanoFigure({ beat }: { beat: number }) {
  const f = beat < 2 ? cubo : salto;
  return (
    <Grafica label={beat < 2 ? "Una función continua que pasa de negativa a positiva corta al eje" : "Con un salto puede cambiar de signo sin cortar al eje"} vista={VISTA} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={f} width={3} />
          {beat === 0 && (
            <>
              <Punto e={e} x={C} y={0} r={6} />
              <Rotulo e={e} x={C} y={0} dx={12} dy={26} size={19} bold color={CAL.p} anchor="start">f(c) = 0</Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[1, 0]} b={[1, f(1)]} color={CAL.bad} dashed />
              <Segmento e={e} a={[2, 0]} b={[2, f(2)]} color={CAL.ok} dashed />
              <Punto e={e} x={1} y={f(1)} color={CAL.bad} r={6} />
              <Punto e={e} x={2} y={f(2)} color={CAL.ok} r={6} />
              <Rotulo e={e} x={1} y={f(1)} dx={-10} dy={beat === 1 ? -12 : 24} size={18} bold color={CAL.bad} anchor="end">{"f(a) < 0"}</Rotulo>
              <Rotulo e={e} x={2} y={f(2)} dx={10} dy={beat === 1 ? 20 : -10} size={18} bold color={CAL.ok} anchor="start">{"f(b) > 0"}</Rotulo>
              <Rotulo e={e} x={1} y={0} dy={-10} size={19} bold>a</Rotulo>
              <Rotulo e={e} x={2} y={0} dy={22} size={19} bold>b</Rotulo>
            </>
          )}
          {beat === 1 && <Punto e={e} x={C} y={0} r={6} />}
          {beat === 2 && (
            <>
              <Vertical e={e} x={1.5} />
              <Rotulo e={e} x={1.5} y={5} dx={-12} size={18} bold color={CAL.bad} anchor="end">sin raíz</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const VALLE = { xMin: -0.4, xMax: 2.3, yMin: -1.1, yMax: 2.4 };
const M = Math.log(3);
function DerivadaFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Grafica label="Una función que siempre sube corta al eje una vez como mucho" vista={VISTA} xMarcas={AB} yMarcas={[]}>
        {(e) => (
          <>
            <Curva e={e} f={cubo} width={3} />
            <Punto e={e} x={C} y={0} r={6} />
            <Rotulo e={e} x={1.05} y={2.6} size={20} bold color={CAL.f}>{"f′ > 0: siempre sube"}</Rotulo>
          </>
        )}
      </Grafica>
    );
  return (
    <Grafica label="Si la derivada se anula una vez, la función baja y luego sube: dos raíces como mucho" vista={VALLE} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={valle} to={M} width={3} />
          <Curva e={e} f={valle} from={M} color={CAL.ok} width={3} />
          <Segmento e={e} a={[M - 0.35, valle(M)]} b={[M + 0.35, valle(M)]} color={CAL.g} width={2.6} />
          <Punto e={e} x={M} y={valle(M)} color={CAL.g} r={6} />
          <Rotulo e={e} x={M} y={valle(M)} dy={30} size={18} bold color={CAL.g}>{"f′ = 0"}</Rotulo>
          <Rotulo e={e} x={0.5} y={1.6} size={18} bold color={CAL.f}>baja: una como mucho</Rotulo>
          <Rotulo e={e} x={1.78} y={0.9} size={18} bold color={CAL.ok} anchor="end">sube: una como mucho</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function SepararFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Signos de la función en 0, 1 y 2: hay un cambio en cada intervalo" vista={VALLE} xMarcas={[{ v: 2, label: "2" }]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <BandaX e={e} x0={0} x1={1} color={CAL.g} />
              <BandaX e={e} x0={1} x1={2} color={CAL.ok} />
              <Rotulo e={e} x={0.5} y={2} size={18} bold color={CAL.g}>una raíz</Rotulo>
              <Rotulo e={e} x={1.5} y={2} size={18} bold color={CAL.ok}>una raíz</Rotulo>
            </>
          )}
          <Curva e={e} f={valle} width={3} />
          <Rotulo e={e} x={1} y={0} dy={-8} size={16} color={CAL.muted}>1</Rotulo>
          {[0, 1, 2].map((x) => {
            const pos = valle(x) > 0;
            return (
              <g key={x}>
                <Punto e={e} x={x} y={valle(x)} color={pos ? CAL.ok : CAL.bad} r={7} />
                <Rotulo e={e} x={x} y={valle(x)} dx={pos ? 16 : -14} dy={pos ? 4 : 22} size={24} bold color={pos ? CAL.ok : CAL.bad}>{pos ? "+" : "−"}</Rotulo>
              </g>
            );
          })}
        </>
      )}
    </Grafica>
  );
}

export default function B01Raices() {
  return (
    <Leccion
      id="num2-01" title="Cuántas raíces hay" level={LEVEL} dudas={B01_DOUBTS} onReset={() => undefined}
      teoria={[
        {
          titulo: "Al menos una: Bolzano", eyebrow: "existencia",
          textos: [
            <p key="a">Resolver f(x) = 0 es buscar dónde corta la curva al eje. Ese punto c es una <strong>raíz</strong> o cero de f.</p>,
            <Fragment key="b">
              <p>Si f es <strong>continua</strong> en [a, b] y cambia de signo, hay al menos una raíz entre a y b.</p>
              <Formula tex={String.raw`f(a) \cdot f(b) < 0`} />
            </Fragment>,
            <Note key="c" tone="red">Sin continuidad no vale: f puede saltar de un signo al otro sin pasar por cero. En el examen, escribe por qué f es continua.</Note>,
          ],
          figura: (beat) => <BolzanoFigure beat={beat} />,
        },
        {
          titulo: "Como mucho una: la derivada", eyebrow: "unicidad",
          textos: [
            <p key="a">Si f′ no se anula en (a, b), f siempre sube o siempre baja. No puede volver al eje: hay <strong>como mucho una</strong> raíz.</p>,
            <Fragment key="b">
              <p>Si f′ se anula en un solo punto, f cambia de sentido como mucho una vez: hay como mucho <strong>dos</strong> raíces, una a cada lado.</p>
              <Note tone="blue">En general, f tiene como mucho una raíz más que ceros tiene f′. Es una consecuencia del teorema de Rolle (Cálculo; Tema 1).</Note>
            </Fragment>,
          ],
          figura: (beat) => <DerivadaFigure beat={beat} />,
        },
        {
          titulo: "Separar las raíces", eyebrow: "un intervalo para cada una",
          textos: [
            <p key="a">Se calcula el <strong>signo</strong> de f en unos cuantos puntos: enteros cercanos y ceros de f′.</p>,
            <p key="b">Cada cambio de signo encierra una raíz. Aquí hay dos cambios y f′ solo se anula una vez: son <strong>exactamente dos</strong> raíces.</p>,
          ],
          figura: (beat) => <SepararFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: número de raíces",
        lead: "Te dan una ecuación y un intervalo. Hay que demostrar cuántas soluciones tiene.",
        caption: "No basta con escribir los signos: di que f es continua y estudia f′.",
        steps: [
          { tex: String.raw`f(x) = 0`, reason: "Pasa todo a un lado y di por qué f es continua y derivable en el intervalo." },
          { tex: String.raw`f(a) \cdot f(b) < 0 \Rightarrow \text{al menos una}`, reason: "Bolzano: existe c entre a y b con f(c) = 0." },
          { tex: String.raw`f'(x) \ne 0 \Rightarrow \text{como mucho una}`, reason: "Estudia el signo de f′ en (a, b). Si se anula k veces, hay como mucho k + 1 raíces." },
          { tex: String.raw`\text{al menos una y como mucho una} \Rightarrow \text{una}`, reason: "Junta las dos conclusiones y escribe la frase final." },
        ],
      }}
    />
  );
}
