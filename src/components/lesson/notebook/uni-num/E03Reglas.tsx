"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { GraficaAreas } from "./areas";
import type { ReglaArea } from "./metodos-5";
import { LEVEL, curva } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 3. Punto medio, trapecio y Simpson. */

const VISTA = { xMin: 0, xMax: 4, yMin: 0, yMax: 3 };
const A = 0.4;
const B = 3.6;

function Regla({ beat, modo, n, nombre }: { beat: number; modo: ReglaArea; n: number; nombre: string }) {
  return (
    <GraficaAreas label={`Área que calcula la regla: ${nombre}`} f={curva} vista={VISTA} a={A} b={B} n={n} modo={beat >= 1 ? modo : undefined}
      xMarcas={modo === "trapecio" ? undefined : [{ v: A, label: "a" }, { v: (A + B) / 2, label: "m" }, { v: B, label: "b" }]}>
      {(e) => <Rotulo e={e} x={2} y={2.8} size={20} bold anchor="middle" color={beat >= 1 ? CAL.g : CAL.f}>{beat >= 1 ? nombre : "área exacta: bajo f"}</Rotulo>}
    </GraficaAreas>
  );
}

export default function E03Reglas() {
  return (
    <Leccion
      id="num5-03"
      title="Punto medio, trapecio y Simpson"
      level={LEVEL}
      dudas={E03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Punto medio",
          eyebrow: "un rectángulo",
          figura: (beat) => <Regla beat={beat} modo="medio" n={2} nombre="punto medio: rectángulo" />,
          textos: [
            <p key="a">Quieres el área bajo f entre a y b sin saber integrarla. Cambias f por algo fácil.</p>,
            <Fragment key="b">
              <p>Un rectángulo con la altura del centro:</p>
              <Formula tex={String.raw`M = (b - a)\, f\left(\dfrac{a+b}{2}\right)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Trapecio",
          eyebrow: "una recta",
          figura: (beat) => <Regla beat={beat} modo="trapecio" n={1} nombre="trapecio" />,
          textos: [
            <p key="a">Ahora usas los dos extremos.</p>,
            <Fragment key="b">
              <p>Unes f(a) y f(b) con una recta:</p>
              <Formula tex={String.raw`T = \dfrac{b-a}{2}\,\bigl[f(a) + f(b)\bigr]`} />
              <Note>El trapecio y el punto medio son exactos con rectas.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Simpson",
          eyebrow: "una parábola",
          figura: (beat) => <Regla beat={beat} modo="simpson" n={2} nombre="Simpson: parábola" />,
          textos: [
            <p key="a">Con los extremos y el centro tienes tres puntos.</p>,
            <Fragment key="b">
              <p>Integras la parábola que pasa por ellos:</p>
              <Formula tex={String.raw`S = \dfrac{h}{3}\bigl[f(a) + 4f(m) + f(b)\bigr]`} />
              <Note tone="red">Aquí h = (b − a)/2, la mitad del intervalo. Es exacta hasta grado 3.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una regla simple",
        lead: "Te dan f, el intervalo y el nombre de la regla.",
        caption: "«Simple» significa aplicarla una sola vez a todo el intervalo.",
        steps: [
          { tex: String.raw`a, \quad m = \dfrac{a+b}{2}, \quad b`, reason: "Se escriben los nodos que usa la regla." },
          { tex: String.raw`f(a), \quad f(m), \quad f(b)`, reason: "Se evalúa f, guardando 4 o más decimales. Ángulos en radianes." },
          { tex: String.raw`S = \dfrac{b-a}{6}\bigl[f(a) + 4f(m) + f(b)\bigr]`, reason: "Se sustituye en la regla pedida; en Simpson, h/3 es (b − a)/6." },
        ],
      }}
    />
  );
}
