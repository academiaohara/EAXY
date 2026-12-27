"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 6. Pesos y grado de precisión. */

const liso = () => ({ fill: CAL.card, color: CAL.ink });

function Imponer({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una ecuación por cada potencia en una fórmula de tres nodos">
      <T x={240} y={36} size={19} bold>Nodos −1, 0, 1; pesos A, B, C</T>
      <Tabla x={50} y={60} cols={[{ w: 70, head: "f" }, { w: 160, head: "fórmula" }, { w: 150, head: "integral en [−1, 1]" }]} rh={48} size={19} headSize={15}
        filas={[["1", "A + B + C", "2"], ["x", beat >= 1 ? "−A + C" : "", beat >= 1 ? "0" : ""], ["x²", beat >= 1 ? "A + C" : "", beat >= 1 ? "2/3" : ""]]}
        tono={liso} />
      {beat >= 2 && <T x={240} y={292} size={20} bold color={CAL.ok}>A = C = 1/3;  B = 4/3</T>}
    </Lienzo>
  );
}

function Grado({ beat }: { beat: number }) {
  return (
    <Lienzo label="Se prueban las potencias siguientes hasta que la fórmula falla">
      <T x={240} y={36} size={19} bold>Probar las siguientes</T>
      <Tabla x={50} y={60} cols={[{ w: 70, head: "f" }, { w: 110, head: "fórmula" }, { w: 110, head: "integral" }, { w: 90, head: "¿igual?" }]} rh={48} size={19} headSize={16}
        filas={[["x³", "0", "0", "sí"], ["x⁴", beat >= 1 ? "2/3" : "", beat >= 1 ? "2/5" : "", beat >= 1 ? "no" : ""]]}
        tono={(i, j) => (i === 1 && j === 3 && beat >= 1 ? { fill: CAL.badTint, color: CAL.ink } : liso())} />
      {beat >= 1 && <T x={240} y={270} size={20} bold color={CAL.ok}>grado de precisión 3</T>}
    </Lienzo>
  );
}

function Simetria({ beat }: { beat: number }) {
  const x = (t: number) => 240 + t * 180;
  const pts = [-1, -1 / 3, 1 / 3, 1];
  return (
    <Lienzo label="Cuatro nodos equiespaciados y sus pesos simétricos">
      <T x={240} y={40} size={19} bold>Newton-Cotes de 4 nodos</T>
      <line x1={40} y1={160} x2={440} y2={160} stroke={CAL.axis} strokeWidth={2} />
      {pts.map((t, i) => (
        <g key={i}>
          <circle cx={x(t)} cy={160} r={7} fill={i === 0 || i === 3 ? CAL.f : CAL.g} />
          <T x={x(t)} y={196} size={18}>{["−1", "−1/3", "1/3", "1"][i]!}</T>
          {beat >= 1 && <T x={x(t)} y={128} size={20} bold color={i === 0 || i === 3 ? CAL.f : CAL.g}>{i === 0 || i === 3 ? "A" : "B"}</T>}
        </g>
      ))}
      {beat >= 1 && <T x={240} y={260} size={19} bold color={CAL.ink}>a nodos simétricos, pesos iguales</T>}
    </Lienzo>
  );
}

export default function E06Pesos() {
  return (
    <Leccion
      id="num5-06"
      title="Pesos y grado de precisión"
      level={LEVEL}
      dudas={E06_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Imponer que sea exacta",
          eyebrow: "hallar los pesos",
          figura: (beat) => <Imponer beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Una fórmula de cuadratura suma valores de f con pesos. Te dan los nodos y faltan los pesos.</p>
              <Formula tex={String.raw`\int_{-1}^{1} f \approx A f(-1) + B f(0) + C f(1)`} />
            </Fragment>,
            <p key="b">Pides que acierte con 1, x y x²: una ecuación por incógnita.</p>,
            <p key="c">Resuelves el sistema. Sale la regla de Simpson.</p>,
          ],
        },
        {
          titulo: "Grado de precisión",
          eyebrow: "hasta dónde acierta",
          figura: (beat) => <Grado beat={beat} />,
          textos: [
            <p key="a">Es el mayor grado hasta el que acierta siempre. Prueba la potencia siguiente, aunque no la hayas impuesto.</p>,
            <Fragment key="b">
              <p>Cuando falla por primera vez, el grado es el anterior.</p>
              <Note tone="red">No des el grado sin probar la potencia que falla.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "La simetría ahorra cuentas",
          eyebrow: "Newton-Cotes",
          figura: (beat) => <Simetria beat={beat} />,
          textos: [
            <p key="a">Newton-Cotes cerrada: nodos equiespaciados, incluidos los extremos.</p>,
            <Fragment key="b">
              <p>Con nodos simétricos los pesos se repiten y las potencias impares salen solas.</p>
              <Note>Bastan las ecuaciones de 1 y x².</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: pesos y grado",
        lead: "Te dan el intervalo, los nodos y, si lo hay, un peso w(x) dentro de la integral.",
        caption: "El w(x) va en la integral, no en la fórmula.",
        steps: [
          { tex: String.raw`Q(f) = \sum A_i f(x_i)`, reason: "Se escribe la fórmula con los pesos desconocidos." },
          { tex: String.raw`Q(x^k) = \int_a^b x^k\, w(x)\, dx`, reason: "Se impone para k = 0, 1, 2…, tantas como incógnitas." },
          { tex: String.raw`Q(x^k) \ne \int_a^b x^k\, w(x)\, dx`, reason: "Se sigue probando hasta que falle; el grado es k − 1." },
        ],
      }}
    />
  );
}
