"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EscalaQK } from "./equilibrio";
import { LEVEL } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 4. Le Châtelier. */

function AnadirFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Añadir o quitar una especie cambia Q, no K">
      <T x={240} y={50} size={21} bold>{beat ? "quitas producto: Q baja" : "añades producto: Q sube"}</T>
      <EscalaQK y={150} Q={beat ? 4 : 250} K={30} min={0.5} max={1000} />
    </Lienzo>
  );
}

const PUNTOS = [[30, 30], [90, 62], [140, 26], [52, 100], [120, 112], [160, 76]] as const;

function Caja({ x, alto, rotulo }: { x: number; alto: number; rotulo: string }) {
  const top = 230 - alto;
  return (
    <g>
      <rect x={x} y={top} width={180} height={alto} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.6} />
      <rect x={x - 4} y={top - 14} width={188} height={14} rx={3} fill="#94a3b8" />
      {PUNTOS.map(([px, py], k) => <circle key={k} cx={x + px} cy={top + 6 + (py * (alto - 14)) / 130} r={8} fill={k % 2 ? CAL.ok : CAL.f} />)}
      <T x={x + 90} y={258} size={19} bold>{rotulo}</T>
    </g>
  );
}

function VolumenFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Reducir el volumen sube las presiones">
      <T x={240} y={32} size={20} bold>2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)</T>
      <Caja x={30} alto={160} rotulo="volumen V" />
      <Caja x={270} alto={84} rotulo="volumen V/2" />
      {beat >= 1 && <T x={240} y={296} size={19} bold color={CAL.ok}>va hacia 2 mol de gas, donde hay menos: SO₃</T>}
    </Lienzo>
  );
}

function TemperaturaFigure({ beat }: { beat: number }) {
  const alturas = beat ? [70, 160] : [160, 70];
  return (
    <Lienzo label="Cómo cambia K al calentar">
      <T x={240} y={36} size={21} bold>{beat ? "endotérmica; ΔH > 0" : "exotérmica; ΔH < 0"}</T>
      <line x1={90} x2={390} y1={240} y2={240} stroke={CAL.axis} strokeWidth={2.4} />
      {alturas.map((h, k) => (
        <g key={k}>
          <rect x={140 + k * 130} y={240 - h} width={70} height={h} fill={k ? CAL.bad : CAL.f} />
          <T x={175 + k * 130} y={230 - h} size={18} bold>K</T>
          <T x={175 + k * 130} y={266} size={18}>{k ? "T alta" : "T baja"}</T>
        </g>
      ))}
      <T x={240} y={302} size={19}>{beat ? "al calentar, K sube: hacia productos" : "al calentar, K baja: hacia reactivos"}</T>
    </Lienzo>
  );
}

export default function G04LeChatelier() {
  return (
    <Leccion id="qca7-04" title="Le Châtelier" level={LEVEL} dudas={G04_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Añadir o quitar", eyebrow: "cambia Q",
          textos: [
            <p key="a">Si perturbas un equilibrio, responde en el sentido que contrarresta el cambio. Al añadir producto, lo gasta.</p>,
            <Fragment key="b"><p>Al quitar producto, forma más.</p><Note tone="red">Añadir o quitar un sólido no desplaza nada, mientras quede algo de él.</Note></Fragment>,
          ],
          figura: (beat) => <AnadirFigure beat={beat} />,
        },
        {
          titulo: "Volumen y presión", eyebrow: "moles de gas",
          textos: [
            <p key="a">Al reducir el volumen a temperatura constante, todas las presiones suben.</p>,
            <Fragment key="b"><p>El equilibrio va hacia el lado con menos moles de gas. Al aumentar el volumen, hacia el lado con más.</p><Note>Si Δn = 0, el volumen no lo desplaza.</Note></Fragment>,
          ],
          figura: (beat) => <VolumenFigure beat={beat} />,
        },
        {
          titulo: "Temperatura y catalizador", eyebrow: "cambia K",
          textos: [
            <p key="a">La temperatura es lo único que cambia K. En una exotérmica, calentar la reduce.</p>,
            <Fragment key="b"><p>En una endotérmica, calentar la aumenta.</p><Note tone="red">Un catalizador acelera los dos sentidos: ni desplaza ni cambia K.</Note></Fragment>,
          ],
          figura: (beat) => <TemperaturaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: un desplazamiento", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Te dan la reacción, su ΔH y una lista de cambios.", caption: "Justifica cada cambio por separado, partiendo del equilibrio.",
        steps: [
          { tex: String.raw`\text{gas o disuelto} \Rightarrow Q \ne K`, reason: "Va hacia donde se gasta lo añadido." },
          { tex: String.raw`V \downarrow \Rightarrow \text{menos moles de gas}`, reason: "Cuenta Δn sin sólidos." },
          { tex: String.raw`\Delta H < 0, \; T \uparrow \Rightarrow K \downarrow`, reason: "Con ΔH positivo, al revés." },
          { tex: String.raw`\text{catalizador, sólido} \Rightarrow Q = K`, reason: "No hay desplazamiento." },
        ],
      }}
    />
  );
}
