"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EM, EspiraRect, Vec } from "./espira";
import { F07_DOUBTS } from "./tema6-dudas";
import { LEVEL } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 7. Campo que cambia con la posición. */

function Ejes() {
  return (
    <>
      <Vec x1={110} y1={260} x2={450} y2={260} color={CAL.axis} width={1.8} label="x" />
      <Vec x1={110} y1={260} x2={110} y2={28} color={CAL.axis} width={1.8} label="y" lx={92} ly={34} />
    </>
  );
}

/** Puntos (campo saliente) más juntos y grandes cuanto mayor es y. */
function CampoY() {
  return (
    <g pointerEvents="none">
      {[0, 1, 2, 3].flatMap((j) =>
        Array.from({ length: 7 }, (_, i) => (
          <circle key={`${i}-${j}`} cx={138 + i * 40} cy={236 - j * 46} r={1.6 + j * 1.5} fill={EM.B} opacity={0.75} />
        )),
      )}
    </g>
  );
}

function FranjaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo saliente que crece con la altura: la espira se divide en franjas horizontales">
      <Ejes />
      <CampoY />
      {beat >= 1 && <rect x={110} y={140} width={240} height={24} fill={CAL.g} fillOpacity={0.55} />}
      <EspiraRect x={110} y={80} w={240} h={180} />
      <T x={230} y={286} size={20} bold>b</T>
      <T x={88} y={176} size={20} bold>a</T>
      {beat >= 1 && <T x={410} y={158} size={19} bold color={CAL.g}>dS = b dy</T>}
    </Lienzo>
  );
}

function FemFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El flujo crece con el tiempo y la corriente inducida es horaria">
      <Ejes />
      <CampoY />
      <EspiraRect x={110} y={80} w={240} h={180} corriente={beat ? "horaria" : null} />
      <T x={280} y={30} size={20} bold color={EM.B}>{beat ? "B inducido entrante" : "B saliente que crece"}</T>
      {beat >= 1 && <T x={400} y={170} size={20} bold color={EM.I}>i</T>}
    </Lienzo>
  );
}

function FuerzasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Fuerza en cada lado: la de arriba es la única que no se compensa">
      <Ejes />
      <EspiraRect x={140} y={80} w={220} h={180} corriente="horaria" />
      <Vec x1={250} y1={80} x2={250} y2={160} label="F_arriba" lx={250} ly={184} />
      <T x={250} y={288} size={18} color={CAL.muted}>abajo: B = 0, F = 0</T>
      {beat >= 1 && (
        <>
          <Vec x1={140} y1={140} x2={196} y2={140} label="F" lx={208} ly={146} />
          <Vec x1={360} y1={140} x2={304} y2={140} label="F" lx={292} ly={146} />
        </>
      )}
    </Lienzo>
  );
}

export default function F07CampoY() {
  return (
    <Leccion
      id="oye6-07"
      title="Campo que cambia con la posición"
      level={LEVEL}
      dudas={F07_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Franjas donde B no cambia",
          eyebrow: "B depende de y y de t",
          textos: [
            <Fragment key={0}>
              <p>Ejemplo típico: un campo perpendicular al plano que crece con la altura y con el tiempo.</p>
              <Formula tex={String.raw`B = k\,y\,t^2`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Las franjas se cortan de modo que B sea igual en toda la franja: aquí, horizontales.</p>
              <Formula tex={String.raw`\Phi = \int_0^a B(y,t)\,b\,dy`} />
            </Fragment>,
          ],
          figura: (beat) => <FranjaFigure beat={beat} />,
        },
        {
          titulo: "Primero integrar, después derivar",
          eyebrow: "fem y sentido",
          textos: [
            <Fragment key={0}>
              <p>Se integra en y con t fijo:</p>
              <Formula tex={String.raw`\Phi = \frac{k\,a^2 b\,t^2}{2}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Y se deriva en t:</p>
              <Formula tex={String.raw`|\varepsilon| = k\,a^2 b\,t`} />
              <p>Flujo saliente que crece: campo inducido entrante, corriente horaria.</p>
            </Fragment>,
          ],
          figura: (beat) => <FemFigure beat={beat} />,
        },
        {
          titulo: "Fuerza en cada lado",
          eyebrow: "B distinto en cada uno",
          textos: [
            <Fragment key={0}>
              <p>En los lados horizontales B es constante a lo largo del lado:</p>
              <Formula tex={String.raw`F = i\,b\,B(y,t)`} />
            </Fragment>,
            <Fragment key={1}>
              <p>En los verticales B cambia con la altura; se integra. Los dos salen iguales y opuestos, y se anulan.</p>
              <Note tone="red">La fuerza total apunta hacia donde se reduce el flujo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FuerzasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: B(y, t)",
        lead: "Se conocen la ley del campo, los lados de la espira y su resistencia. Se piden flujo, fem, corriente y fuerzas.",
        caption: "Si B dependiera de x, las franjas serían verticales.",
        steps: [
          { tex: String.raw`\Phi(t) = \int_0^a B(y,t)\,b\,dy`, reason: "Franjas de B constante." },
          { tex: String.raw`|\varepsilon| = |\dfrac{d\Phi}{dt}|`, reason: "Se deriva en t; i = fem / R." },
          { tex: String.raw`\vec{F} = i\int d\vec{\ell}\times\vec{B}`, reason: "Lado a lado, y después se suma." },
        ],
      }}
    />
  );
}
