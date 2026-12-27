"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { b, Bloques, Diagrama, paralelo, serie } from "./bloques";
import { LEVEL } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 5. Componentes con distribución. */

const r = String.raw;
const TIPOS = [
  { id: "a", n: "exponencial", formula: "tasa λ" },
  { id: "b", n: "Weibull", formula: "forma k; escala λ" },
  { id: "c", n: "normal", formula: "media y σ" },
];

function CadaUnoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres componentes en serie con distribuciones de vida distintas">
      <Bloques sistema={serie(...TIPOS.map((x) => b(x.id, x.n, x.formula)))} cy={125} bw={122} bh={58} />
      {beat >= 1 && <Tx x={240} y={230} size={21} bold anchor="middle" color={CAL.ink}>R del sistema = R_a(t) · R_b(t) · R_c(t)</Tx>}
    </Hoja>
  );
}

function DosTiemposFigure({ beat }: { beat: number }) {
  const sistema = paralelo(serie(b("1", "motor", "t = 3 h"), b("2", "frenos", "t = 3 h")), b("3", "reserva", "t = 5 h"));
  return <Diagrama label="Dos ramas en paralelo evaluadas en tiempos distintos" sistema={sistema} bw={86} marcados={beat >= 1 ? ["3"] : []} />;
}

function ObraFigure({ beat }: { beat: number }) {
  return (
    <Diagrama label="Dos tareas que deben estar terminadas antes de t" sistema={serie(b("1", "tarea 1", "F_1(t)"), b("2", "tarea 2", "F_2(t)"))} bw={100} cy={120}>
      <Tx x={240} y={210} size={20} bold anchor="middle" color={CAL.ink}>listas en t: F_1(t) · F_2(t)</Tx>
      {beat >= 1 && <Tx x={240} y={250} size={20} bold anchor="middle" color={CAL.bad}>tarda más de t: 1 − F_1(t) · F_2(t)</Tx>}
    </Diagrama>
  );
}

export default function G05Distribuciones() {
  return (
    <Leccion
      id="est7-05"
      title="Componentes con distribución"
      level={LEVEL}
      dudas={G05_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Cada R en su instante",
          eyebrow: "primero, cada bloque",
          figura: (beat) => <CadaUnoFigure beat={beat} />,
          textos: [
            <p key="a">Muchas veces no dan la fiabilidad, sino cómo se reparte la vida de cada pieza. Se calcula su R en el instante que pide la pregunta.</p>,
            <p key="b">Con esos números, el diagrama se resuelve como siempre. Pueden mezclarse distribuciones distintas.</p>,
          ],
        },
        {
          titulo: "Tiempos distintos",
          eyebrow: "cuánto debe aguantar",
          figura: (beat) => <DosTiemposFigure beat={beat} />,
          textos: [
            <p key="a">t es el tiempo que la pieza tiene que aguantar. La rama principal trabaja aquí 3 horas.</p>,
            <Fragment key="b">
              <p>La alternativa puede tardar más: su R se calcula con su propio tiempo.</p>
              <Note tone="red">Fíjate también en el parámetro: «Exp(λ)» da la tasa; «exponencial de media μ» da la inversa.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Cuando el éxito es terminar",
          eyebrow: "duraciones",
          figura: (beat) => <ObraFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si T es lo que dura una tarea, el éxito es haber acabado antes de t: cada bloque vale <strong>F(t)</strong>.</p>
              <Formula tex={r`P(T \le t) = 1 - e^{-\lambda t}`} />
            </Fragment>,
            <Fragment key="b">
              <p>«Tardar más de t» es el complementario de tenerlo todo listo.</p>
              <Formula tex={r`P(\text{más de } t) = 1 - F_1(t) F_2(t)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Cada componente tiene su distribución de vida y se pide la fiabilidad del sistema en un instante.",
        caption: "Guarda decimales: redondea solo el resultado.",
        steps: [
          { tex: r`R_i = 1 - F_i(t_i)`, reason: "Se evalúa cada componente en el tiempo que le toca." },
          { tex: r`R_i = e^{-\lambda t}`, reason: "Si es exponencial." },
          { tex: r`R_i = e^{-(t/\lambda)^k}`, reason: "Si es Weibull de forma k y escala λ." },
          { tex: r`R_S = 1 - (1 - \prod R_i)(1 - R_{res})`, reason: "Se combinan según el diagrama; aquí, una serie con una alternativa en paralelo." },
        ],
      }}
    />
  );
}
