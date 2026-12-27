"use client";

import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, Tabla } from "../uni-inf/dibujo";
import { LEVEL } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";
import { Barras, Ficha } from "./tema1-piezas";

/** Estadística; Tema 1; 2. Tabla de frecuencias. */

const X = ["0", "1", "2", "3"];
const N = ["5", "8", "4", "3"];
const F = ["0,25", "0,40", "0,20", "0,15"];
const NA = ["5", "13", "17", "20"];
const FA = ["0,25", "0,65", "0,85", "1"];

function FrecuenciasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Hijos de 20 familias: barras con las frecuencias absolutas y tabla con las relativas">
      <T x={110} y={28} size={17} bold>hijos en 20 familias</T>
      <Barras x={30} base={250} paso={42} ancho={24} alto={180} datos={[5, 8, 4, 3]} rotulos={X} />
      <Tabla x={244} y={56} rh={40} size={19} headSize={18}
        cols={[{ w: 52, head: "x" }, { w: 66, head: "n" }, { w: 96, head: "f" }]}
        filas={X.map((x, k) => [x, N[k]!, beat >= 1 ? F[k]! : ""])} />
    </Hoja>
  );
}

function AcumuladasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Frecuencias acumuladas: se va sumando de arriba abajo">
      <Tabla x={18} y={56} rh={44} size={20} headSize={18}
        cols={[{ w: 48, head: "x" }, { w: 66, head: "n" }, { w: 94, head: "f" }, { w: 112, head: "N" }, { w: 124, head: "F" }]}
        filas={X.map((x, k) => [x, N[k]!, F[k]!, NA[k]!, beat >= 1 ? FA[k]! : ""])}
        tono={(_, j) => (j >= 3 ? { fill: CAL.fTint, color: CAL.f } : { fill: "#fff", color: CAL.ink })} />
      <T x={240} y={306} size={18} color={CAL.muted}>{beat >= 1 ? "la última F vale 1" : "la última N vale 20"}</T>
    </Hoja>
  );
}

const FRASES = [
  { n: "como mucho 1", usa: [0, 1], cuenta: "5 + 8 = 13" },
  { n: "al menos 1", usa: [1, 2, 3], cuenta: "20 − 5 = 15" },
  { n: "más de 1", usa: [2, 3], cuenta: "4 + 3 = 7" },
];
function FrasesFigure({ beat }: { beat: number }) {
  const f = FRASES[Math.min(beat, 2)]!;
  return (
    <Hoja label="Las frases como mucho, al menos y más de señalan grupos de valores">
      <T x={240} y={48} size={24} bold color={CAL.p}>{f.n}</T>
      {X.map((x, k) => {
        const on = f.usa.includes(k);
        return <Ficha key={x} cx={75 + k * 110} cy={140} w={94} n={`x = ${x}`} sub={`${N[k]} familias`} color={on ? CAL.p : CAL.muted} tint={on ? CAL.pTint : "#fff"} />;
      })}
      <T x={240} y={232} size={26} bold>{f.cuenta}</T>
    </Hoja>
  );
}

export default function A02Tabla() {
  return (
    <Leccion
      id="est1-02"
      title="Tabla de frecuencias"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Contar y repartir", eyebrow: "frecuencias absolutas y relativas",
          figura: (beat) => <FrecuenciasFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>frecuencia absoluta</strong> n<sub>i</sub> es cuántas veces sale cada valor. Todas suman el número de datos, n.</p>,
            <p key="b">La <strong>relativa</strong> f<sub>i</sub> = n<sub>i</sub> / n es la parte del total. Todas suman 1; por 100, es el porcentaje.</p>,
          ],
        },
        {
          titulo: "Acumular", eyebrow: "hasta este valor",
          figura: (beat) => <AcumuladasFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>acumulada</strong> N<sub>i</sub> suma las frecuencias hasta ese valor: 13 familias tienen 1 hijo o ninguno.</p>,
            <div key="b">
              <p>F<sub>i</sub> = N<sub>i</sub> / n hace lo mismo en proporción. La última siempre vale 1.</p>
              <Note>Si conoces n, de una relativa sacas la absoluta: n<sub>i</sub> = f<sub>i</sub> · n.</Note>
            </div>,
          ],
        },
        {
          titulo: "De las frases a los huecos", eyebrow: "cómo rellenar la tabla",
          figura: (beat) => <FrasesFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Como mucho</strong> 1 es 1 o menos: es una frecuencia acumulada.</p>,
            <p key="b"><strong>Al menos</strong> 1 es 1 o más: lo más rápido es restar al total lo que queda fuera.</p>,
            <div key="c">
              <p><strong>Más de</strong> 1 no incluye el 1.</p>
              <Note tone="red">Antes de sumar, decide si el valor nombrado entra o no.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se rellenan primero las absolutas; las otras salen de ella.",
        caption: "Comprueba que las absolutas suman n y que la última acumulada relativa es 1.",
        steps: [
          { tex: String.raw`n_i \quad \text{con las frases del enunciado}`, reason: "Cada frase es una ecuación entre frecuencias." },
          { tex: String.raw`f_i = \dfrac{n_i}{n}`, reason: "Con cuatro decimales." },
          { tex: String.raw`N_i = N_{i-1} + n_i`, reason: "Se acumula de arriba abajo." },
          { tex: String.raw`F_i = \dfrac{N_i}{n}`, reason: "Se divide la acumulada, sin sumar decimales ya redondeados." },
        ],
      }}
    />
  );
}
