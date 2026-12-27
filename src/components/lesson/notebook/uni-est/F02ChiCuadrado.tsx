"use client";

import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { TablaContingencia } from "./contingencia";
import { LEVEL } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";

const BASE = { filas: ["Tienda A", "Tienda B"], columnas: ["Devuelto", "Se queda"], x: 70, labelW: 110, cw: 100 } as const;

function DiferenciaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Observadas, esperadas y diferencia en cada casilla">
      <TablaContingencia {...BASE} y={40} rh={32} titulo="Observadas" valores={[[18, 102], [22, 58]]} />
      <TablaContingencia {...BASE} y={172} rh={32} titulo="Esperadas" valores={[[24, 96], [16, 64]]} />
      {beat >= 1 && <T x={240} y={292} size={18} bold color={CAL.bad}>observada − esperada: −6; 6; 6; −6</T>}
    </Hoja>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Aportación de cada casilla a chi cuadrado">
      <TablaContingencia {...BASE} y={56} rh={40} titulo="Cada casilla: (O − E)² / E"
        valores={[["36/24", "36/96"], ["36/16", "36/64"]]} />
      {beat >= 1 && (
        <>
          <TablaContingencia {...BASE} y={196} rh={32} filas={["Tienda A", "Tienda B"]} columnas={["Devuelto", "Se queda"]} valores={[[1.5, 0.375], [2.25, 0.5625]]} />
          <T x={240} y={312} size={19} bold color={CAL.p}>suma: χ² = 4,6875</T>
        </>
      )}
    </Hoja>
  );
}

function CFigure({ beat }: { beat: number }) {
  const X = (v: number) => 40 + 400 * v;
  return (
    <Hoja label="El coeficiente de contingencia en una escala de 0 a 1">
      <T x={240} y={50} size={19} bold>Coeficiente de contingencia C</T>
      <rect x={40} y={130} width={400} height={28} fill={CAL.card} stroke={CAL.cardBorder} />
      <rect x={40} y={130} width={X(0.151) - 40} height={28} fill={CAL.pTint} stroke={CAL.p} />
      <T x={X(0.151)} y={115} size={18} bold color={CAL.p}>C ≈ 0,15</T>
      <T x={40} y={180} size={16}>0</T>
      <T x={440} y={180} size={16}>1</T>
      <T x={40} y={204} size={16} anchor="start">sin relación</T>
      {beat >= 1 && (
        <>
          <path d={`M ${X(0.707)} 122 V 166`} stroke={CAL.bad} strokeWidth={3} />
          <T x={X(0.707)} y={115} size={16} bold color={CAL.bad}>máximo 2×2: 0,71</T>
          <T x={240} y={260} size={18}>0,15 sobre 0,71: relación débil</T>
        </>
      )}
    </Hoja>
  );
}

export default function F02ChiCuadrado() {
  return (
    <Leccion id="est6-02" title="Chi cuadrado y coeficiente de contingencia" level={LEVEL} dudas={F02_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Cuánto se apartan", eyebrow: "observado y esperado",
          figura: (beat) => <DiferenciaFigure beat={beat} />,
          textos: [
            <p key="a">Si no hubiera relación, las observadas se parecerían a las esperadas. Se comparan casilla a casilla.</p>,
            <p key="b">Cuanto mayores sean las diferencias, más pinta de relación. Sumarlas sin más no sirve: se anulan entre sí.</p>,
          ],
        },
        {
          titulo: "El estadístico χ²", eyebrow: "una sola cifra",
          figura: (beat) => <SumaFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Cada diferencia se eleva al cuadrado y se divide entre su esperada.</p>
              <Formula tex={String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}`} />
            </div>,
            <p key="b">La suma de las casillas es χ². Vale 0 si todo coincide y crece cuanto más se apartan.</p>,
          ],
        },
        {
          titulo: "La intensidad: C", eyebrow: "cuánta relación hay",
          figura: (beat) => <CFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>χ² crece con el tamaño de la muestra, así que no mide la fuerza. Para eso está C, entre 0 y 1.</p>
              <Formula tex={String.raw`C = \sqrt{\dfrac{\chi^2}{\chi^2 + n}}`} />
            </div>,
            <div key="b">
              <p>Cerca de 0, poca relación; cerca de su máximo, mucha. El máximo nunca llega a 1.</p>
              <Note>C describe la muestra. Para hablar de la población hace falta el contraste.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Se parte de la tabla observada.", caption: "En el examen, escribe qué dice el valor de C, no solo el número.",
        steps: [
          { tex: String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}`, reason: "Con las esperadas, sumamos una aportación por casilla." },
          { tex: String.raw`C = \sqrt{\dfrac{\chi^2}{\chi^2 + n}}`, reason: "Lo pasamos a la escala de C." },
          { tex: String.raw`C_{max} = \sqrt{\dfrac{k - 1}{k}}`, reason: "Comparamos con el máximo; k es el menor entre filas y columnas." },
        ],
      }}
    />
  );
}
