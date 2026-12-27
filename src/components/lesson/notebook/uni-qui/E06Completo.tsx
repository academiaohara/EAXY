"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 6. El problema completo. */

function Caja({ x, y, t, s, color }: { x: number; y: number; t: string; s: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={180} height={64} rx={10} fill="#ffffff" stroke={color} strokeWidth={2.4} />
      <T x={x + 90} y={y + 28} size={20} bold color={color}>{t}</T>
      <T x={x + 90} y={y + 52} size={15}>{s}</T>
    </g>
  );
}

function CadenaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Orden de cálculo de un problema de termoquímica">
      <Caja x={30} y={20} t="ΔH°" s="con ΔH_f; kJ" color={CAL.bad} />
      <Caja x={270} y={20} t="ΔS°" s="con S°; J/K" color={CAL.p} />
      {beat >= 1 && (<>
        <FlechaPx x1={120} y1={88} x2={200} y2={126} color={CAL.axis} />
        <FlechaPx x1={360} y1={88} x2={280} y2={126} color={CAL.axis} />
        <Caja x={150} y={130} t="ΔG°" s="ΔH° − TΔS°" color={CAL.ok} />
      </>)}
      {beat >= 2 && (<>
        <FlechaPx x1={190} y1={198} x2={130} y2={236} color={CAL.axis} />
        <FlechaPx x1={290} y1={198} x2={350} y2={236} color={CAL.axis} />
        <Caja x={30} y={240} t="T de cambio" s="ΔH° / ΔS°" color={CAL.g} />
        <Caja x={270} y={240} t="K" s="ΔG° = −RT ln K" color={CAL.f} />
      </>)}
    </Lienzo>
  );
}

function UnidadesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Paso de julios a kilojulios antes de restar">
      <Caja x={30} y={60} t="ΔH°; kJ" s="de las ΔH_f" color={CAL.bad} />
      <Caja x={270} y={60} t="ΔS°; J/K" s="de las S°" color={CAL.p} />
      {beat >= 1 && (<>
        <FlechaPx x1={360} y1={128} x2={360} y2={188} color={CAL.axis} />
        <T x={348} y={164} size={18} bold anchor="end">dividir entre 1000</T>
        <Caja x={270} y={194} t="ΔS°; kJ/K" s="ya se puede restar" color={CAL.ok} />
      </>)}
    </Lienzo>
  );
}

function KFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Relación entre Kp y Kc">
      <T x={240} y={54} size={21} bold>2 sólido(s) ⇌ sólido(s) + CO₂(g) + H₂O(g)</T>
      <Caja x={30} y={100} t="K_p" s="solo entran los gases" color={CAL.f} />
      <Caja x={270} y={100} t="Δn = 2" s="moles de gas que aparecen" color={CAL.g} />
      {beat >= 1 && (<>
        <Caja x={150} y={210} t="K_c" s="K_p / (RT)²" color={CAL.ok} />
        <T x={240} y={302} size={17} color={CAL.muted}>aquí R = 0,082 atm·L/(mol·K)</T>
      </>)}
    </Lienzo>
  );
}

export default function E06Completo() {
  return (
    <Leccion id="qca5-06" title="El problema completo" level={LEVEL} dudas={E06_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "El orden", eyebrow: "plan",
          textos: [
            <p key="a">El problema largo da una tabla con ΔHf y S°. Se empieza por ΔH° y ΔS°.</p>,
            <p key="b">Con las dos se forma ΔG° a la temperatura pedida.</p>,
            <p key="c">Y de ahí salen la temperatura a la que cambia o la constante de equilibrio.</p>,
          ],
          figura: (beat) => <CadenaFigure beat={beat} />,
        },
        {
          titulo: "Las unidades", eyebrow: "J y kJ",
          textos: [
            <p key="a">ΔH° sale en kJ y ΔS° en J/K.</p>,
            <Fragment key="b"><p>Antes de restar, iguálalas.</p><Note tone="red">Es el fallo más caro: da un ΔG° enorme y sin sentido.</Note></Fragment>,
          ],
          figura: (beat) => <UnidadesFigure beat={beat} />,
        },
        {
          titulo: "Hasta la constante", eyebrow: "equilibrio",
          textos: [
            <Fragment key="a"><p>Despejando de ΔG°, con R = 8,314 y ΔG° en J.</p><Formula tex={String.raw`K_p = e^{-\Delta G^\circ / RT}`} /></Fragment>,
            <Fragment key="b"><p>Si piden Kc, cuenta los moles de gas.</p><Formula tex={String.raw`K_c = \dfrac{K_p}{(RT)^{\Delta n}}`} /></Fragment>,
          ],
          figura: (beat) => <KFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: de la tabla a K", lead: "Reacción ajustada y tabla de ΔHf y S°.", caption: "Escribe la unidad en cada resultado.",
        steps: [
          { tex: String.raw`\Delta H^\circ, \ \Delta S^\circ`, reason: "Productos menos reactivos, con ΔHf y con S°." },
          { tex: String.raw`\Delta G^\circ = \Delta H^\circ - T \Delta S^\circ`, reason: "Con las unidades igualadas." },
          { tex: String.raw`T = \dfrac{\Delta H^\circ}{\Delta S^\circ}`, reason: "Cambio de espontaneidad." },
          { tex: String.raw`K_p = e^{-\Delta G^\circ / RT}`, reason: "Constante a esa temperatura." },
        ],
      }}
    />
  );
}
