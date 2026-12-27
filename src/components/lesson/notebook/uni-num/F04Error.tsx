"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { num } from "./metodos";
import { resolver } from "./metodos-6";
import { TrazoPasos } from "./pasos";
import { LEVEL, crece } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";

/** Métodos Numéricos; Tema 6; 4. Error y número de pasos. */

const HS = [1, 0.5, 0.25];

function MitadFigure({ beat }: { beat: number }) {
  const h = HS[beat]!;
  const filas = resolver(crece, 0, 1, h, 1 / h);
  const fin = filas[filas.length - 1]!.y;
  return (
    <Grafica label="Con el paso a la mitad, el hueco al final se reduce casi a la mitad" vista={{ xMin: -0.1, xMax: 1.6, yMin: -0.3, yMax: 3.3 }} xLabel="t" yLabel="y" xMarcas={[{ v: 1, label: "T" }]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} from={0} to={1.12} width={2.6} />
          <TrazoPasos e={e} pts={filas.map((r) => [r.t, r.y] as const)} />
          <Segmento e={e} a={[1, fin]} b={[1, Math.E]} color={CAL.bad} width={4} />
          <Rotulo e={e} x={1} y={(fin + Math.E) / 2} dx={14} dy={6} size={19} bold color={CAL.bad} anchor="start">{`error ${num(Math.E - fin, 2)}`}</Rotulo>
          <Rotulo e={e} x={0.35} y={2.9} size={20} bold color={CAL.p}>{`h = ${num(h)}`}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function OrdenFigure({ beat }: { beat: number }) {
  const fila = (y: number, nombre: string, divisor: number, texto: string) => (
    <g>
      <T x={30} y={y - 14} size={19} bold anchor="start">{nombre}</T>
      <rect x={30} y={y} width={300} height={22} rx={4} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={2} />
      <T x={344} y={y + 17} size={17} anchor="start">error con h</T>
      {beat >= 1 && (
        <>
          <rect x={30} y={y + 34} width={q(Math.max(3, 300 / divisor))} height={22} rx={Math.min(4, 150 / divisor)} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={2} />
          <T x={q(30 + Math.max(3, 300 / divisor) + 14)} y={y + 51} size={17} bold color={CAL.ok} anchor="start">{texto}</T>
        </>
      )}
    </g>
  );
  return (
    <Lienzo label="Al dividir el paso entre diez, Euler divide el error entre diez y Heun entre cien">
      {fila(60, "Euler; orden 1", 10, "con h/10: entre 10")}
      {fila(196, "Heun; orden 2", 100, "con h/10: entre 100")}
    </Lienzo>
  );
}

function EstimarFigure({ beat }: { beat: number }) {
  const marca = (x: number, color: string, arriba: string, abajo: string) => (
    <g>
      <line x1={x} y1={146} x2={x} y2={174} stroke={color} strokeWidth={4} />
      <T x={x} y={132} size={18} bold color={color}>{arriba}</T>
      <T x={x} y={198} size={17} color={color}>{abajo}</T>
    </g>
  );
  return (
    <Lienzo label="La distancia entre Euler y Heun estima el error de Euler">
      <line x1={30} y1={160} x2={450} y2={160} stroke={CAL.ink} strokeWidth={2} />
      {marca(110, CAL.p, "y de Euler", "orden 1")}
      {marca(330, CAL.ok, "y de Heun", "orden 2")}
      {beat >= 1 && (
        <>
          <path d="M110 92 V82 H330 V92" fill="none" stroke={CAL.bad} strokeWidth={2.6} />
          <T x={220} y={66} size={19} bold color={CAL.bad}>error estimado de Euler</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <line x1={396} y1={150} x2={396} y2={170} stroke={CAL.muted} strokeWidth={3} strokeDasharray="4 3" />
          <T x={360} y={236} size={17} color={CAL.muted}>exacta (no se conoce)</T>
          <line x1={396} y1={176} x2={396} y2={218} stroke={CAL.muted} strokeWidth={1.5} />
        </>
      )}
      <Puntos />
    </Lienzo>
  );
}
function Puntos() {
  return (
    <g>
      {[110, 330].map((x, i) => <circle key={x} cx={x} cy={160} r={6} fill={i ? CAL.ok : CAL.p} />)}
    </g>
  );
}

export default function F04Error() {
  return (
    <Leccion
      id="num6-04" title="Error y número de pasos" level={LEVEL} dudas={F04_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Menos paso, menos error", eyebrow: "Euler es de orden 1",
          textos: [
            <p key="a">y′ = y en [0, 1]. Con un solo paso, el hueco en T es grande.</p>,
            <p key="b">Con h a la mitad, el hueco baja.</p>,
            <p key="c">Y vuelve a bajar. Cuanto menor es h, más se parece a dividir el error entre 2.</p>,
          ],
          figura: (beat) => <MitadFigure beat={beat} />,
        },
        {
          titulo: "El orden del método", eyebrow: "cuánto baja el error",
          textos: [
            <Fragment key="a">
              <p>El error al final se comporta como una potencia de h:</p>
              <Formula tex={String.raw`E(h) \approx C\, h^p`} />
            </Fragment>,
            <Fragment key="b">
              <p>En Euler p = 1; en Heun y en el punto medio, p = 2.</p>
              <Formula tex={String.raw`E(H) \approx E(h) \left( \dfrac{H}{h} \right)^p`} />
              <Note tone="green">Sirve en los dos sentidos: con un paso mayor, el error crece.</Note>
            </Fragment>,
          ],
          figura: (beat) => <OrdenFigure beat={beat} />,
        },
        {
          titulo: "Estimar sin la exacta", eyebrow: "con un método mejor",
          textos: [
            <p key="a">Calculas el mismo valor, con el mismo h, por Euler y por Heun.</p>,
            <p key="b">Su diferencia es el error estimado de Euler.</p>,
            <Fragment key="c">
              <p>La exacta queda muy cerca de Heun, así que la estimación es buena.</p>
              <Note tone="red">No sirve para estimar el error de Heun: haría falta algo mejor que Heun.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EstimarFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: pasos para una tolerancia",
        lead: "Se conoce un error E con paso h y se quiere error menor que ε.",
        caption: "El número de pasos se redondea hacia arriba.",
        steps: [
          { tex: String.raw`E \approx |y_{Heun} - y_{Euler}|`, reason: "Estimación del error de Euler, si no se conoce la exacta." },
          { tex: String.raw`C = \dfrac{E}{h^p}`, reason: "Constante del método en este problema; p es su orden." },
          { tex: String.raw`C\, H^p < \varepsilon \Rightarrow H < \left( \dfrac{\varepsilon}{C} \right)^{1/p}`, reason: "Paso máximo que cumple la tolerancia." },
          { tex: String.raw`N > \dfrac{T - t_0}{H}`, reason: "Primer entero que lo supera." },
        ],
      }}
    />
  );
}
