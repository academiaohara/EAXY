"use client";

import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { SalidaR } from "./salida-r";
import { LEVEL } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";
import { Ficha } from "./tema1-piezas";

/** Estadística; Tema 1; 4. Cuartiles y percentiles. */

function PercentilFigure({ beat }: { beat: number }) {
  const corte = 30 + 420 * 0.4;
  return (
    <Hoja label="Los datos ordenados, del menor al mayor, partidos en el percentil 40">
      <T x={240} y={48} size={18} bold>100 estaturas, de menor a mayor</T>
      <rect x={30} y={130} width={420} height={50} fill={CAL.card} stroke={CAL.axis} strokeWidth={1.6} />
      {beat >= 1 && (
        <g>
          <rect x={30} y={130} width={corte - 30} height={50} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.6} />
          <path d={`M ${corte} 108 V 196`} stroke={CAL.p} strokeWidth={3} />
          <T x={corte} y={98} size={20} bold color={CAL.p}>170 cm</T>
          <T x={(30 + corte) / 2} y={161} size={19} bold color={CAL.p}>40 %</T>
          <T x={(450 + corte) / 2} y={161} size={19} bold>60 %</T>
          <T x={(30 + corte) / 2} y={220} size={16}>miden 170 o menos</T>
          <T x={(450 + corte) / 2} y={220} size={16}>miden más</T>
        </g>
      )}
    </Hoja>
  );
}

function CuartilesFigure({ beat }: { beat: number }) {
  const xs = [30, 135, 240, 345, 450];
  return (
    <Hoja label="Los tres cuartiles parten los datos en cuatro trozos con la cuarta parte cada uno">
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={xs[k]} y={120} width={105} height={50} fill={beat >= 1 && (k === 1 || k === 2) ? CAL.fTint : CAL.card} stroke={CAL.axis} strokeWidth={1.6} />
          <T x={xs[k]! + 52} y={151} size={18} bold>25 %</T>
        </g>
      ))}
      {["mínimo", "q1", "mediana", "q3", "máximo"].map((r, k) => (
        <g key={r}>
          <path d={`M ${xs[k]} 108 V 182`} stroke={CAL.f} strokeWidth={2.5} />
          <T x={xs[k]!} y={96} size={17} bold color={CAL.f} anchor={k === 0 ? "start" : k === 4 ? "end" : "middle"}>{r}</T>
        </g>
      ))}
      {beat >= 1 && (
        <g>
          <path d="M 135 196 v 12 H 345 v -12" fill="none" stroke={CAL.p} strokeWidth={2.5} />
          <T x={240} y={236} size={19} bold color={CAL.p}>RIC = q3 − q1</T>
          <T x={240} y={262} size={16}>el 50 % central de los datos</T>
        </g>
      )}
    </Hoja>
  );
}

const LINEAS = ["mean   sd  0%  25%  50% 75% 100%  n", "  52 11.4  30 44.5   51  60   78 40"];
function SalidaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Salida de R con la media, la desviación, los cuartiles y el número de datos">
      <SalidaR x={20} y={40} w={440} orden="numSummary(tiempo)" lineas={LINEAS} marca={[1]} />
      <Ficha cx={90} cy={190} w={140} n="0% = 30" sub="mínimo" />
      <Ficha cx={240} cy={190} w={140} n="100% = 78" sub="máximo" />
      <Ficha cx={390} cy={190} w={140} n="n = 40" sub="datos" />
      {beat >= 1 && (
        <g>
          <Ficha cx={90} cy={262} w={140} n="25% = 44,5" sub="q1" color={CAL.p} tint={CAL.pTint} />
          <Ficha cx={240} cy={262} w={140} n="50% = 51" sub="mediana" color={CAL.p} tint={CAL.pTint} />
          <Ficha cx={390} cy={262} w={140} n="75% = 60" sub="q3" color={CAL.p} tint={CAL.pTint} />
        </g>
      )}
    </Hoja>
  );
}

export default function A04Cuartiles() {
  return (
    <Leccion
      id="est1-04"
      title="Cuartiles y percentiles"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Qué es un percentil", eyebrow: "una posición en la fila",
          figura: (beat) => <PercentilFigure beat={beat} />,
          textos: [
            <p key="a">Las medidas de <strong>posición no central</strong> sitúan un dato dentro de la muestra ordenada.</p>,
            <div key="b">
              <p>Que 170 cm sea el <strong>percentil 40</strong> significa que el 40 % mide 170 cm o menos y el 60 % mide más.</p>
              <Note tone="red">En el examen se responde así, con las unidades y los individuos del enunciado.</Note>
            </div>,
          ],
        },
        {
          titulo: "Los cuartiles", eyebrow: "cuatro cuartas partes",
          figura: (beat) => <CuartilesFigure beat={beat} />,
          textos: [
            <p key="a">Los <strong>cuartiles</strong> q1, q2 y q3 son los percentiles 25, 50 y 75. El q2 es la mediana.</p>,
            <p key="b">El <strong>rango intercuartílico</strong>, RIC = q3 − q1, es lo que ocupa la mitad central.</p>,
          ],
        },
        {
          titulo: "Leer la salida de R", eyebrow: "dónde está cada cosa",
          figura: (beat) => <SalidaFigure beat={beat} />,
          textos: [
            <p key="a">En el examen no se calculan: se leen. <strong>mean</strong> es la media, <strong>sd</strong> la desviación, <strong>0%</strong> y <strong>100%</strong> el mínimo y el máximo.</p>,
            <p key="b">Las columnas <strong>25%</strong>, <strong>50%</strong> y <strong>75%</strong> son q1, la mediana y q3.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Con la salida delante.",
        caption: "No inventes cuartiles a mano si te los dan: pueden no coincidir.",
        steps: [
          { tex: String.raw`q_1 = 25\% ; \quad Me = 50\% ; \quad q_3 = 75\%`, reason: "Se copia cada columna." },
          { tex: String.raw`RIC = q_3 - q_1`, reason: "Lo que ocupa la mitad central. El rango es 100% menos 0%." },
          { tex: String.raw`P_k : \; k\% \text{ de los datos queda en ese valor o por debajo}`, reason: "Y el resto, por encima." },
        ],
      }}
    />
  );
}
