"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { Pendiente } from "./pasos";
import { LEVEL } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";

/** Métodos Numéricos; Tema 6; 1. Problema de valor inicial. */

const VISTA = { xMin: -0.15, xMax: 2.1, yMin: -0.3, yMax: 5 };
const MARCAS = [{ v: 1, label: "1" }, { v: 2, label: "2" }];
const sol = (K: number) => (t: number) => K * Math.exp(t / 1.2);
const KS = [0.4, 1, 1.8];

function FamiliaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Varias curvas cumplen la ecuación; el dato inicial escoge una" vista={VISTA} xLabel="t" yLabel="y" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          {KS.map((K) => <Curva key={K} e={e} f={sol(K)} width={beat >= 1 && K === 1 ? 3.6 : 2.2} color={beat >= 1 && K !== 1 ? "#cbd5e1" : CAL.f} />)}
          {beat >= 1 && (
            <>
              <Punto e={e} x={0} y={1} color={CAL.p} r={7} />
              <Rotulo e={e} x={0} y={1} dx={16} dy={22} size={18} bold color={CAL.p} anchor="start">y(t₀) = y₀</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function ComprobarFigure({ beat }: { beat: number }) {
  const ts = beat >= 2 ? [0.3, 1, 1.7] : beat === 1 ? [1] : [];
  return (
    <Grafica label="En cada punto de la solución, la pendiente de la curva es el valor de f" vista={VISTA} xLabel="t" yLabel="y" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={sol(1)} width={3} />
          {ts.map((t) => (
            <g key={t}>
              <Pendiente e={e} t={t} y={sol(1)(t)} m={sol(1)(t) / 1.2} largo={90} />
              <Punto e={e} x={t} y={sol(1)(t)} color={CAL.g} r={6} />
            </g>
          ))}
          {beat >= 1 && <Rotulo e={e} x={1} y={sol(1)(1)} dx={-16} dy={-26} size={18} bold color={CAL.g} anchor="end">{"y′ = f(t, y)"}</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

const CAMPO = [0, 0.4, 0.8, 1.2, 1.6, 2].flatMap((t) => [0.4, 1.2, 2, 2.8, 3.6, 4.4].map((y) => [t, y] as const));
function CampoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Campo de pendientes: la solución sigue las rayas" vista={VISTA} xLabel="t" yLabel="y" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          {CAMPO.map(([t, y]) => <Pendiente key={`${t}-${y}`} e={e} t={t} y={y} m={y / 1.2} color={CAL.muted} largo={24} width={2} />)}
          {beat >= 1 && <Curva e={e} f={sol(1)} width={3.4} color={CAL.p} />}
          {beat >= 1 && <Punto e={e} x={0} y={1} color={CAL.p} r={7} />}
        </>
      )}
    </Grafica>
  );
}

export default function F01PVI() {
  return (
    <Leccion
      id="num6-01" title="Problema de valor inicial" level={LEVEL} dudas={F01_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Ecuación y dato inicial", eyebrow: "qué se busca",
          textos: [
            <Fragment key="a">
              <p>Una ecuación diferencial relaciona la función con su derivada:</p>
              <Formula tex={String.raw`y'(t) = f(t, y)`} />
              <p>La cumple toda una familia de curvas.</p>
            </Fragment>,
            <p key="b">El <strong>dato inicial</strong> y(t₀) = y₀ dice por dónde pasa la curva: queda una sola.</p>,
          ],
          figura: (beat) => <FamiliaFigure beat={beat} />,
        },
        {
          titulo: "Comprobar una solución", eyebrow: "sustituir",
          textos: [
            <p key="a">Te dan una función y te piden comprobar que es solución. No hay que resolver nada.</p>,
            <p key="b">Su derivada, la pendiente de la curva, tiene que valer lo mismo que f(t, y).</p>,
            <Fragment key="c">
              <p>Y en todos los puntos, no en uno solo.</p>
              <Note tone="red">Escribe las dos cosas: cumple la ecuación y cumple el dato inicial.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ComprobarFigure beat={beat} />,
        },
        {
          titulo: "La pendiente se conoce sin resolver", eyebrow: "de aquí salen los métodos",
          textos: [
            <p key="a">En cualquier punto (t, y) se puede calcular f: es la pendiente que tendría una solución al pasar por él.</p>,
            <p key="b">Los métodos numéricos parten del dato inicial y avanzan siguiendo esas pendientes.</p>,
          ],
          figura: (beat) => <CampoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: comprobar y ajustar la constante",
        lead: "Se conocen la ecuación, la función propuesta y el dato inicial.",
        caption: "Si la función lleva una constante, déjala como letra hasta el último paso.",
        steps: [
          { tex: String.raw`y'(t)`, reason: "Deriva la función propuesta, con la regla de la cadena si hace falta." },
          { tex: String.raw`f(t, y(t))`, reason: "Sustituye la función en el lado derecho de la ecuación." },
          { tex: String.raw`y'(t) = f(t, y(t))`, reason: "Si coinciden para todo t, es solución." },
          { tex: String.raw`y(t_0) = y_0`, reason: "Con el dato inicial se despeja la constante." },
        ],
      }}
    />
  );
}
