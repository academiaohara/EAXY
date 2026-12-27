"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema9";
import { I01_DOUBTS } from "./tema9-dudas";

/** Química; Tema 9; 1. Número de oxidación. */

const INITIAL = { visto: false };
const validate = () => INITIAL;

const REGLAS = [
  ["Elemento solo (Zn, Cl_2)", "0"],
  ["Ion de un átomo (Cu²⁺)", "su carga"],
  ["O en compuestos", "−2"],
  ["H en compuestos", "+1"],
  ["Suma en una molécula", "0"],
  ["Suma en un ion", "su carga"],
] as const;

function ReglasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Reglas del número de oxidación y cálculo del manganeso en el permanganato">
      {REGLAS.map(([caso, v], k) => (
        <g key={caso}>
          <rect x={40} y={10 + k * 34} width={400} height={30} rx={6} fill={CAL.card} stroke={CAL.cardBorder} />
          <T x={56} y={31 + k * 34} size={17} anchor="start">{caso}</T>
          <T x={424} y={31 + k * 34} size={18} bold anchor="end" color={CAL.f}>{v}</T>
        </g>
      ))}
      {beat >= 1 && (
        <g>
          <T x={240} y={244} size={20} bold>En MnO₄⁻</T>
          <T x={240} y={275} size={20}>x + 4 · (−2) = −1</T>
          <T x={240} y={307} size={21} bold color={CAL.p}>Mn: x = +7</T>
        </g>
      )}
    </Lienzo>
  );
}

const ESPECIES = [
  { x: 56, f: "Zn", n: "0" },
  { x: 156, f: "Cu²⁺", n: "+2" },
  { x: 318, f: "Zn²⁺", n: "+2" },
  { x: 424, f: "Cu", n: "0" },
];

function CambioFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El cinc cede dos electrones al ion cobre">
      {ESPECIES.map((s) => (
        <g key={s.f}>
          <T x={s.x} y={160} size={24} bold>{s.f}</T>
          <T x={s.x} y={126} size={19} color={CAL.muted}>{s.n}</T>
        </g>
      ))}
      <T x={106} y={160} size={22}>+</T>
      <T x={373} y={160} size={22}>+</T>
      <FlechaPx x1={200} y1={153} x2={274} y2={153} color={CAL.ink} />
      {beat >= 1 && (
        <g>
          <path d="M 56 108 C 56 50 156 50 156 100" fill="none" stroke={CAL.p} strokeWidth={2.4} />
          <path d="M 150 92 L 156 104 L 162 92 Z" fill={CAL.p} />
          <T x={106} y={50} size={19} bold color={CAL.p}>2 e⁻</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <T x={56} y={216} size={18} bold color={CAL.bad}>se oxida</T>
          <T x={56} y={240} size={16} color={CAL.muted}>reductor</T>
          <T x={156} y={216} size={18} bold color={CAL.f}>se reduce</T>
          <T x={156} y={240} size={16} color={CAL.muted}>oxidante</T>
        </g>
      )}
    </Lienzo>
  );
}

const CASOS = [
  { eq: "HCl + NaOH → NaCl + H₂O", cambios: "Na: +1 → +1; Cl: −1 → −1", veredicto: "no es redox", color: CAL.muted },
  { eq: "S + H_2 → H₂S", cambios: "S: 0 → −2; H: 0 → +1", veredicto: "sí es redox", color: CAL.ok },
];

function EsRedoxFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos reacciones: en la primera ningún número de oxidación cambia y en la segunda sí">
      {CASOS.map((c, k) =>
        beat >= k ? (
          <g key={c.eq}>
            <rect x={40} y={24 + k * 146} width={400} height={126} rx={10} fill={CAL.card} stroke={CAL.cardBorder} />
            <T x={240} y={60 + k * 146} size={21} bold>{c.eq}</T>
            <T x={240} y={96 + k * 146} size={18}>{c.cambios}</T>
            <T x={240} y={132 + k * 146} size={19} bold color={c.color}>{c.veredicto}</T>
          </g>
        ) : null,
      )}
    </Lienzo>
  );
}

export default function I01Oxidacion() {
  const [, setState] = useNotebookState("qca9-01", INITIAL, validate);
  return (
    <Leccion
      id="qca9-01"
      title="Número de oxidación"
      level={LEVEL}
      dudas={I01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las reglas",
          eyebrow: "contar electrones",
          textos: [
            <p key="a">El número de oxidación dice cuántos electrones ha «perdido» (+) o «ganado» (−) un átomo.</p>,
            <p key="b">Con las reglas se sabe casi todo; el que falta se despeja para que la suma dé la carga.</p>,
          ],
          figura: (beat) => <ReglasFigure beat={beat} />,
        },
        {
          titulo: "Oxidarse y reducirse",
          eyebrow: "quién da y quién toma",
          textos: [
            <p key="a">En esta reacción cambian dos números: el del Zn y el del Cu.</p>,
            <p key="b">El cinc <strong>cede</strong> dos electrones y el ion cobre los <strong>toma</strong>.</p>,
            <Fragment key="c">
              <p>Oxidarse es perder electrones (el número sube). Reducirse es ganarlos (el número baja).</p>
              <Note tone="red">El oxidante es el que se reduce; el reductor, el que se oxida.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CambioFigure beat={beat} />,
        },
        {
          titulo: "¿Es redox?",
          eyebrow: "mirar si cambia algo",
          textos: [
            <p key="a">Si ningún número cambia, no hay traspaso de electrones.</p>,
            <p key="b">Si uno sube, otro tiene que bajar: es redox.</p>,
          ],
          figura: (beat) => <EsRedoxFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: oxidante y reductor",
        lead: "Se conoce la reacción; se pide si es redox y quién hace cada papel.",
        caption: "No confundas el que se oxida con el oxidante: son contrarios.",
        steps: [
          { tex: String.raw`\sum n_{ox} = \text{carga de la especie}`, reason: "Se calcula el número de cada átomo, a los dos lados." },
          { tex: String.raw`n_{ox}\ \text{sube} \Rightarrow \text{se oxida (reductor)}`, reason: "Ha cedido electrones." },
          { tex: String.raw`n_{ox}\ \text{baja} \Rightarrow \text{se reduce (oxidante)}`, reason: "Ha ganado electrones." },
          { tex: String.raw`e^-_{cedidos} = e^-_{ganados}`, reason: "Sirve para comprobar." },
        ],
      }}
    />
  );
}
