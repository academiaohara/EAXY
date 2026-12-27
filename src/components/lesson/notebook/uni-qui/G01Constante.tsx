"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Vertical } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 1. Kc, Kp y sólidos. */

const reac = (t: number) => 0.3 + 0.7 * Math.exp(-t);
const prod = (t: number) => 0.62 * (1 - Math.exp(-t));

function DinamicoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Concentraciones frente al tiempo hasta llegar al equilibrio" vista={{ xMin: 0, xMax: 6, yMin: 0, yMax: 1.1 }} xLabel="t" yLabel="c" xMarcas={[]} yMarcas={[]}>
      {(e) => (<>
        <Curva e={e} f={reac} color={CAL.f} width={3.4} />
        <Curva e={e} f={prod} color={CAL.ok} width={3.4} />
        <Rotulo e={e} x={1.1} y={0.72} size={18} bold color={CAL.f}>reactivo</Rotulo>
        <Rotulo e={e} x={1.3} y={0.28} size={18} bold color={CAL.ok}>producto</Rotulo>
        {beat >= 1 && (<>
          <Vertical e={e} x={3.6} />
          <Rotulo e={e} x={4.8} y={0.92} size={18} bold>equilibrio</Rotulo>
          <Rotulo e={e} x={4.8} y={0.8} size={16}>ya no cambian</Rotulo>
        </>)}
      </>)}
    </Grafica>
  );
}

function Fraccion({ y, arriba, abajo, nombre }: { y: number; arriba: string; abajo: string; nombre: string }) {
  return (
    <g>
      <T x={90} y={y + 7} size={22} bold anchor="end">{nombre}</T>
      <T x={112} y={y + 7} size={22}>=</T>
      <T x={280} y={y - 14} size={21} bold color={CAL.ok}>{arriba}</T>
      <line x1={135} x2={425} y1={y} y2={y} stroke={CAL.ink} strokeWidth={2} />
      <T x={280} y={y + 30} size={21} bold color={CAL.f}>{abajo}</T>
    </g>
  );
}

function ExpresionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Expresión de la constante: productos entre reactivos; los sólidos no entran">
      {beat === 0 ? (<>
        <T x={240} y={60} size={23} bold>a A + b B ⇌ c C + d D</T>
        <Fraccion y={180} nombre="Kc" arriba="[C]ᶜ · [D]ᵈ" abajo="[A]ᵃ · [B]ᵇ" />
        <T x={240} y={270} size={18}>productos arriba; reactivos abajo</T>
      </>) : (<>
        <T x={240} y={56} size={20} bold>3 Fe(s) + 4 H₂O(g) ⇌ Fe₃O₄(s) + 4 H₂(g)</T>
        {[[57, 66], [257, 76]].map(([x, w]) => <line key={x} x1={x!} x2={x! + w!} y1={50} y2={50} stroke={CAL.bad} strokeWidth={3} />)}
        <T x={240} y={96} size={17} color={CAL.bad}>los sólidos no se escriben</T>
        <Fraccion y={180} nombre="Kc" arriba="[H₂]⁴" abajo="[H₂O]⁴" />
        <Fraccion y={268} nombre="Kp" arriba="P(H₂)⁴" abajo="P(H₂O)⁴" />
      </>)}
    </Lienzo>
  );
}

function Moles({ x, n, color }: { x: number; n: number; color: string }) {
  return <g>{Array.from({ length: n }, (_, k) => <circle key={k} cx={x + (k % 2) * 42} cy={100 + Math.floor(k / 2) * 42} r={16} fill={color} stroke={CAL.ink} strokeWidth={1.5} />)}</g>;
}

function DeltaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Moles de gas a cada lado de la reacción">
      <T x={240} y={46} size={22} bold>{beat ? "H₂(g) + I₂(g) ⇌ 2 HI(g)" : "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)"}</T>
      <Moles x={90} n={beat ? 2 : 4} color={CAL.fTint} />
      <T x={240} y={130} size={30}>⇌</T>
      <Moles x={350} n={2} color={CAL.okTint} />
      <T x={111} y={220} size={19} bold color={CAL.f}>{beat ? "2 mol de gas" : "4 mol de gas"}</T>
      <T x={371} y={220} size={19} bold color={CAL.ok}>2 mol de gas</T>
      <T x={240} y={266} size={22} bold>{beat ? "Δn = 2 − 2 = 0" : "Δn = 2 − 4 = −2"}</T>
      <T x={240} y={300} size={20}>{beat ? "Kp = Kc" : "Kp = Kc (RT)⁻²"}</T>
    </Lienzo>
  );
}

export default function G01Constante() {
  return (
    <Leccion id="qca7-01" title="Kc, Kp y sólidos" level={LEVEL} dudas={G01_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Un equilibrio que no se para", eyebrow: "equilibrio dinámico",
          textos: [
            <p key="a">Al principio se gasta reactivo y aparece producto. La reacción puede ir en los dos sentidos.</p>,
            <p key="b">En el equilibrio, los dos sentidos van igual de rápido: las concentraciones se quedan fijas, sin llegar a cero.</p>,
          ],
          figura: (beat) => <DinamicoFigure beat={beat} />,
        },
        {
          titulo: "La constante de equilibrio", eyebrow: "cómo se escribe",
          textos: [
            <p key="a">Con las concentraciones de equilibrio se forma siempre el mismo número: cada una va elevada a su coeficiente.</p>,
            <Fragment key="b">
              <p>Kp es igual, pero con presiones parciales en atm. Sólidos y líquidos puros no aparecen.</p>
              <Note tone="red">K solo depende de la temperatura, no de las cantidades iniciales.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ExpresionFigure beat={beat} />,
        },
        {
          titulo: "De Kc a Kp", eyebrow: "moles de gas",
          textos: [
            <Fragment key="a"><p>Δn son los moles de gas de los productos menos los de los reactivos.</p><Formula tex={String.raw`K_p = K_c (RT)^{\Delta n}`} /></Fragment>,
            <p key="b">Si hay los mismos moles de gas a los dos lados, Kp y Kc valen lo mismo.</p>,
          ],
          figura: (beat) => <DeltaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: escribir y convertir", lead: "Te dan la reacción ajustada y una de las dos constantes.", caption: "Si das la vuelta a la reacción, la constante es 1/K.",
        steps: [
          { tex: String.raw`K_c = \dfrac{[C]^c [D]^d}{[A]^a [B]^b}`, reason: "Solo gases y disueltos." },
          { tex: String.raw`\Delta n = n_{\text{gas,prod}} - n_{\text{gas,reac}}`, reason: "Con los coeficientes de la reacción." },
          { tex: String.raw`K_p = K_c (RT)^{\Delta n}`, reason: "R en atm·L/(mol·K) y T en kelvin." },
          { tex: String.raw`K_{\text{inversa}} = \dfrac{1}{K}`, reason: "Productos y reactivos se cambian de sitio." },
        ],
      }}
    />
  );
}
