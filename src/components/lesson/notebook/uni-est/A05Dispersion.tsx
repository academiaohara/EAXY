"use client";

import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { LEVEL } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";
import { EjeX, Ficha, Puntos, escalaX } from "./tema1-piezas";

/** Estadística; Tema 1; 5. Dispersión y coeficiente de variación. */

function MismaMediaFigure({ beat }: { beat: number }) {
  const X = escalaX(0, 10, 80, 440);
  return (
    <Hoja label="Dos muestras con la misma media y distinta dispersión">
      {[{ n: "A", y: 110, datos: [4, 5, 5, 6], color: CAL.f }, { n: "B", y: 240, datos: [1, 3, 7, 9], color: CAL.p }].map((m) => (
        <g key={m.n}>
          <T x={34} y={m.y - 8} size={24} bold color={m.color}>{m.n}</T>
          <Puntos y={m.y} X={X} datos={m.datos} color={m.color} />
          <EjeX y={m.y} X={X} min={0} max={10} />
          {beat >= 1 && (
            <g>
              <path d={`M ${X(m.datos[0]!)} ${m.y - 52} v -8 H ${X(m.datos[3]!)} v 8`} fill="none" stroke={m.color} strokeWidth={2.2} />
              <T x={X(5)} y={m.y - 68} size={17} bold color={m.color}>{`rango = ${m.datos[3]! - m.datos[0]!}`}</T>
            </g>
          )}
        </g>
      ))}
    </Hoja>
  );
}

function DesviacionFigure({ beat }: { beat: number }) {
  const X = escalaX(0, 10, 40, 440);
  return (
    <Hoja label="Distancias de los datos 2, 4 y 9 a su media, 5">
      <path d={`M ${X(5)} 40 V 180`} stroke={CAL.p} strokeWidth={2.5} strokeDasharray="6 5" />
      <T x={X(5)} y={30} size={18} bold color={CAL.p}>media = 5</T>
      {[{ d: 2, y: 80, r: "−3" }, { d: 4, y: 120, r: "−1" }, { d: 9, y: 160, r: "+4" }].map((p) => (
        <g key={p.d}>
          <path d={`M ${X(p.d)} ${p.y} H ${X(5)}`} stroke={CAL.f} strokeWidth={3} />
          <circle cx={X(p.d)} cy={p.y} r={9} fill={CAL.f} stroke="#fff" strokeWidth={1.5} />
          <T x={(X(p.d) + X(5)) / 2} y={p.y - 9} size={17} bold color={CAL.f}>{p.r}</T>
        </g>
      ))}
      <EjeX y={190} X={X} min={0} max={10} />
      {beat >= 1 && <T x={240} y={250} size={20} bold>cuadrados: 9 + 1 + 16 = 26</T>}
      {beat >= 2 && <T x={240} y={290} size={20} bold color={CAL.ok}>S² = 26 / 2 = 13; S ≈ 3,61</T>}
    </Hoja>
  );
}

function CvFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Coeficiente de variación de pesos y estaturas, que tienen unidades distintas">
      <T x={130} y={48} size={20} bold color={CAL.f}>peso</T>
      <T x={350} y={48} size={20} bold color={CAL.p}>estatura</T>
      <Ficha cx={130} cy={100} w={180} n="media 70 kg" sub="S = 7 kg" />
      <Ficha cx={350} cy={100} w={180} n="media 170 cm" sub="S = 8,5 cm" color={CAL.p} tint={CAL.pTint} />
      {beat >= 1 && (
        <g>
          <T x={130} y={180} size={20} bold color={CAL.f}>CV = 7 / 70 = 10 %</T>
          <T x={350} y={180} size={20} bold color={CAL.p}>CV = 8,5 / 170 = 5 %</T>
          <rect x={40} y={214} width={180} height={26} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
          <rect x={260} y={214} width={90} height={26} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.8} />
          <T x={240} y={286} size={18}>el peso está más disperso</T>
        </g>
      )}
    </Hoja>
  );
}

export default function A05Dispersion() {
  return (
    <Leccion
      id="est1-05"
      title="Dispersión y coeficiente de variación"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Cuánto se separan", eyebrow: "rango y rango intercuartílico",
          figura: (beat) => <MismaMediaFigure beat={beat} />,
          textos: [
            <p key="a">A y B tienen la misma media, 5, pero B está mucho más repartida. Eso es la <strong>dispersión</strong>.</p>,
            <p key="b">El <strong>rango</strong> es el máximo menos el mínimo. El <strong>RIC</strong>, q3 − q1, hace lo mismo con la mitad central y no le afectan los atípicos.</p>,
          ],
        },
        {
          titulo: "Varianza y desviación", eyebrow: "distancias a la media",
          figura: (beat) => <DesviacionFigure beat={beat} />,
          textos: [
            <p key="a">Se mira a qué distancia está cada dato de la media. Si se suman tal cual, se anulan.</p>,
            <p key="b">Por eso se elevan al cuadrado.</p>,
            <div key="c">
              <p>La <strong>varianza</strong> S² es la suma entre n − 1. La <strong>desviación típica</strong> S es su raíz, en las unidades de los datos.</p>
              <Note tone="red">No confundas S² con S. Para comparar y para el CV se usa S.</Note>
            </div>,
          ],
        },
        {
          titulo: "El coeficiente de variación", eyebrow: "comparar sin unidades",
          figura: (beat) => <CvFigure beat={beat} />,
          textos: [
            <p key="a">¿Se dispersa más el peso o la estatura? Las desviaciones no se pueden comparar: son kilos y centímetros.</p>,
            <div key="b">
              <p>El <strong>CV</strong> es la desviación entre la media: no tiene unidades. Cuanto menor, menos dispersión y más representativa es la media.</p>
              <Note>Si todo se multiplica por k positivo, media y S se multiplican por k, la varianza por k² y el CV no cambia.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Para comparar dos muestras, se dan al menos dos medidas.",
        caption: "La respuesta termina con una frase: cuál se dispersa menos y por qué.",
        steps: [
          { tex: String.raw`\bar x = \dfrac{\sum x_i}{n}`, reason: "Primero la media." },
          { tex: String.raw`S^2 = \dfrac{\sum (x_i - \bar x)^2}{n - 1}`, reason: "Varianza de la muestra, la que usa R." },
          { tex: String.raw`S = \sqrt{S^2}`, reason: "Desviación típica." },
          { tex: String.raw`CV = \dfrac{S}{\left| \bar x \right|} \cdot 100\%`, reason: "Con medias o unidades distintas, se compara este." },
        ],
      }}
    />
  );
}
