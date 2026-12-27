"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema9";
import { I04_DOUBTS } from "./tema9-dudas";

/** Química; Tema 9; 4. Potencial, ΔG° y K. */

const INITIAL = { visto: false };
const validate = () => INITIAL;

const Y = (e: number) => 120 - e * 140;
const PARES = [
  { par: "Cu²⁺/Cu", e: 0.34, v: "+0,34 V" },
  { par: "H⁺/H_2", e: 0, v: "0 V" },
  { par: "Zn²⁺/Zn", e: -0.76, v: "−0,76 V" },
];

function EscaleraFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Escalera de potenciales de reducción: de −0,76 V del cinc a +0,34 V del cobre">
      <FlechaPx x1={70} y1={286} x2={70} y2={24} color={CAL.axis} />
      <T x={70} y={306} size={15} color={CAL.muted}>E° de reducción</T>
      {PARES.map((p) => (
        <g key={p.par}>
          <path d={`M 62 ${Y(p.e)} H 260`} stroke={CAL.ink} strokeWidth={2} />
          <T x={90} y={Y(p.e) - 7} size={18} bold anchor="start">{p.par}</T>
          <T x={258} y={Y(p.e) - 7} size={17} anchor="end">{p.v}</T>
        </g>
      ))}
      {beat >= 1 && (
        <g>
          <FlechaPx x1={290} y1={Y(-0.76)} x2={290} y2={Y(0.34)} color={CAL.p} width={3.4} />
          <T x={306} y={140} size={19} bold anchor="start" color={CAL.p}>E° = 1,10 V</T>
          <T x={306} y={Y(0.34) + 5} size={17} anchor="start" color={CAL.f}>cátodo</T>
          <T x={306} y={Y(-0.76) + 5} size={17} anchor="start" color={CAL.bad}>ánodo</T>
        </g>
      )}
    </Lienzo>
  );
}

function MultiplicaFigure({ beat }: { beat: number }) {
  const fila = (y: number, eq: string, v: string) => (
    <g>
      <rect x={30} y={y} width={420} height={48} rx={8} fill={CAL.card} stroke={CAL.cardBorder} />
      <T x={46} y={y + 31} size={19} bold anchor="start">{eq}</T>
      <T x={436} y={y + 31} size={19} bold anchor="end" color={CAL.p}>{v}</T>
    </g>
  );
  return (
    <Lienzo label="Al duplicar una semirreacción el potencial no cambia">
      <T x={240} y={50} size={17} color={CAL.muted}>una vez</T>
      {fila(62, "Ag⁺ + e⁻ → Ag", "+0,80 V")}
      {beat >= 1 && (
        <g>
          <T x={240} y={162} size={17} color={CAL.muted}>dos veces</T>
          {fila(174, "2 Ag⁺ + 2 e⁻ → 2 Ag", "+0,80 V")}
          <T x={240} y={266} size={19} bold color={CAL.bad}>E° no se multiplica</T>
        </g>
      )}
    </Lienzo>
  );
}

const SIGNOS = [
  ["E°", "> 0", "< 0"],
  ["ΔG°", "< 0", "> 0"],
  ["K", "> 1", "< 1"],
  ["reacción", "espontánea", "no espontánea"],
];

function SignosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Signos de E°, ΔG° y K en una reacción espontánea y en una que no lo es">
      {SIGNOS.map((f, i) => (
        <g key={f[0]}>
          <rect x={30} y={40 + i * 60} width={420} height={50} rx={8} fill={CAL.card} stroke={CAL.cardBorder} />
          <T x={96} y={72 + i * 60} size={19} bold>{f[0]!}</T>
          <T x={236} y={72 + i * 60} size={18} color={CAL.ok} bold>{f[1]!}</T>
          {beat >= 1 && <T x={372} y={72 + i * 60} size={18} color={CAL.bad} bold>{f[2]!}</T>}
        </g>
      ))}
    </Lienzo>
  );
}

export default function I04Potencial() {
  const [, setState] = useNotebookState("qca9-04", INITIAL, validate);
  return (
    <Leccion
      id="qca9-04"
      title="Potencial, ΔG° y K"
      level={LEVEL}
      dudas={I04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El potencial de la pila",
          eyebrow: "la escalera",
          textos: [
            <p key="a">Cada par tiene un potencial de reducción. Cuanto más alto, más ganas de reducirse.</p>,
            <Fragment key="b">
              <p>El de la pila es la distancia entre los dos peldaños.</p>
              <Formula tex={String.raw`E^\circ = E^\circ_{\text{cátodo}} - E^\circ_{\text{ánodo}}`} />
            </Fragment>,
          ],
          figura: (beat) => <EscaleraFigure beat={beat} />,
        },
        {
          titulo: "No se multiplica",
          eyebrow: "aviso de examen",
          textos: [
            <p key="a">Este es el potencial de la plata.</p>,
            <Fragment key="b">
              <p>Al ajustar electrones se multiplica la reacción, pero no E°.</p>
              <Note tone="red">Los coeficientes entran en n, no en E°.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MultiplicaFigure beat={beat} />,
        },
        {
          titulo: "ΔG° y K",
          eyebrow: "espontaneidad",
          textos: [
            <Fragment key="a">
              <p>Con E° positivo la reacción va sola: ΔG° sale negativa y K mayor que 1.</p>
              <Formula tex={String.raw`\Delta G^\circ = -nFE^\circ`} />
              <Formula tex={String.raw`\ln K = \dfrac{nFE^\circ}{RT}`} />
            </Fragment>,
            <p key="b">Con E° negativo es al revés: espontánea es la reacción inversa.</p>,
          ],
          figura: (beat) => <SignosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: E°, ΔG° y K",
        lead: "Se conocen los potenciales de reducción; se pide si es espontánea y hasta dónde llega.",
        caption: "F son los culombios de un mol de electrones: 96485 C/mol (a veces se da 96500).",
        steps: [
          { tex: String.raw`E^\circ = E^\circ_{\text{reduce}} - E^\circ_{\text{oxida}}`, reason: "Los dos, como potenciales de reducción." },
          { tex: String.raw`n = \text{electrones cancelados}`, reason: "Se lee en las semirreacciones ya igualadas." },
          { tex: String.raw`\Delta G^\circ = -nFE^\circ`, reason: "Sale en julios." },
          { tex: String.raw`K = e^{\,nFE^\circ/(RT)}`, reason: "Con R = 8,314 J/(mol·K) y T en kelvin." },
        ],
      }}
    />
  );
}
