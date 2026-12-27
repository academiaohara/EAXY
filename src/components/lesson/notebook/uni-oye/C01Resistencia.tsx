"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Corriente, Hilo, Pila } from "./circuito";
import { LEVEL } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";

/** Trozo de hilo en perspectiva: cilindro de (x, y) a (x + w, y) con radio r. */
function Cable({ x, y, w, r = 26, color = "#e8c9a6" }: { x: number; y: number; w: number; r?: number; color?: string }) {
  return (
    <g stroke={CAL.ink} strokeWidth={2} fill={color}>
      <path d={`M ${x} ${y - r} H ${x + w} A ${r / 2.4} ${r} 0 0 1 ${x + w} ${y + r} H ${x} Z`} />
      <ellipse cx={x} cy={y} rx={r / 2.4} ry={r} />
    </g>
  );
}

function ResistenciaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un hilo de longitud L y sección S">
      <Cable x={110} y={130} w={260} r={40} />
      <FlechaPx x1={240} y1={200} x2={112} y2={200} color={CAL.muted} />
      <FlechaPx x1={240} y1={200} x2={368} y2={200} color={CAL.muted} />
      <T x={240} y={226} size={18} bold>L</T>
      <T x={72} y={94} size={18} bold>S</T>
      <Hilo puntos={[[82, 98], [106, 116]]} />
      <T x={240} y={50} size={18} bold>material de resistividad ρ</T>
      {beat >= 1 && <T x={240} y={270} size={19} bold>más largo: más R</T>}
      {beat >= 1 && <T x={240} y={300} size={19} bold>más grueso: menos R</T>}
    </Lienzo>
  );
}

function CampoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo eléctrico y corriente dentro de un hilo">
      <Cable x={90} y={150} w={300} r={46} />
      <T x={90} y={76} size={19} color={OYE.mas} bold>+</T>
      <T x={390} y={76} size={19} color={OYE.menos} bold>−</T>
      <T x={240} y={76} size={17} bold>diferencia de potencial V</T>
      {[126, 150, 174].map((y) => <FlechaPx key={y} x1={160} y1={y} x2={310} y2={y} color={OYE.E} />)}
      <T x={336} y={156} size={20} color={OYE.E} bold>E</T>
      {beat >= 1 && <FlechaPx x1={150} y1={232} x2={330} y2={232} color={OYE.I} width={4} />}
      {beat >= 1 && <T x={240} y={266} size={18} color={OYE.I} bold>J: corriente por unidad de área</T>}
    </Lienzo>
  );
}

function DosHilosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos hilos de distinto material en serie y en paralelo">
      <T x={240} y={28} size={18} bold>En serie: la misma I</T>
      <Cable x={80} y={80} w={150} r={20} />
      <Cable x={240} y={80} w={150} r={20} color="#cfd6de" />
      <Hilo puntos={[[40, 80], [72, 80]]} />
      <Hilo puntos={[[398, 80], [440, 80]]} />
      <Corriente x={54} y={80} texto="I" />
      <T x={155} y={126} size={17} bold>ρ_1</T>
      <T x={315} y={126} size={17} bold>ρ_2</T>
      {beat >= 1 && (
        <g>
          <T x={240} y={164} size={18} bold>En paralelo: la misma V</T>
          <Cable x={140} y={206} w={200} r={18} />
          <Cable x={140} y={260} w={200} r={18} color="#cfd6de" />
          <Hilo puntos={[[132, 206], [96, 206], [96, 260], [132, 260]]} />
          <Hilo puntos={[[347, 206], [384, 206], [384, 260], [347, 260]]} />
          <Hilo puntos={[[96, 233], [60, 233], [60, 302], [216, 302]]} />
          <Hilo puntos={[[264, 302], [420, 302], [420, 233], [384, 233]]} />
          <Pila x={240} y={302} />
          <T x={240} y={212} size={17} bold>ρ_1</T>
          <T x={240} y={266} size={17} bold>ρ_2</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function C01Resistencia() {
  return (
    <Leccion id="oye3-01" title="Resistencia y campo en el hilo" level={LEVEL} dudas={C01_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "La resistencia de un hilo", eyebrow: "geometría y material",
          textos: [
            <Fragment key="a">
              <p>La resistencia de un hilo depende del material (ρ), de su longitud y de su sección:</p>
              <Formula tex={String.raw`R = \dfrac{\rho\,L}{S}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Con la corriente que lo atraviesa se relaciona por la ley de Ohm:</p>
              <Formula tex={String.raw`V = I\,R`} />
              <Note tone="red">Sección de un hilo redondo: S = π(d/2)², en metros.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ResistenciaFigure beat={beat} />,
        },
        {
          titulo: "Campo y densidad de corriente", eyebrow: "dentro del hilo",
          textos: [
            <Fragment key="a">
              <p>Con corriente, dentro del conductor sí hay campo: empuja las cargas. En un hilo uniforme:</p>
              <Formula tex={String.raw`E = \dfrac{V}{L}`} />
            </Fragment>,
            <Fragment key="b">
              <p>La densidad de corriente reparte I en la sección, y va en el sentido de E:</p>
              <Formula tex={String.raw`J = \dfrac{I}{S} = \dfrac{E}{\rho}`} />
            </Fragment>,
          ],
          figura: (beat) => <CampoFigure beat={beat} />,
        },
        {
          titulo: "Dos hilos distintos", eyebrow: "serie o paralelo",
          textos: [
            <Fragment key="a">
              <p>En serie pasa la misma I. Con igual sección, J es la misma y el campo es mayor donde ρ es mayor:</p>
              <Formula tex={String.raw`E_i = \rho_i\,J`} />
            </Fragment>,
            <Fragment key="b">
              <p>En paralelo tienen la misma V. Con igual longitud, E es el mismo y pasa más corriente por el de menor ρ:</p>
              <Formula tex={String.raw`J_i = \dfrac{E}{\rho_i}`} />
            </Fragment>,
          ],
          figura: (beat) => <DosHilosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: J, E y V en cada hilo",
        lead: "Se conocen ρ, L, el diámetro y la tensión total.",
        caption: "Primero decide qué es igual en los dos hilos: I o V.",
        steps: [
          { tex: String.raw`R_i = \dfrac{\rho_i\,L}{S}`, reason: "Resistencia de cada hilo." },
          { tex: String.raw`J_i = \dfrac{V_i}{R_i\,S}`, reason: "En serie, I = V entre la suma de resistencias; en paralelo, cada hilo tiene toda la V." },
          { tex: String.raw`E_i = \rho_i\,J_i`, reason: "Campo en cada hilo; su tensión es E por L." },
        ],
      }}
    />
  );
}
