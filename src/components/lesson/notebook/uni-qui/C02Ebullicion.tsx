"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { C02_DOUBTS } from "./tema3-dudas";
import { Fichas, Hidruros, validarFichas } from "./tema3-piezas";
import { LEVEL, R2, checkFichas } from "./tema3";

/** Química; Tema 3; 2. Ordenar puntos de ebullición. */

const HALOGENOS = [
  { s: "F₂", e: 18, estado: "gas", r: 14 },
  { s: "Cl₂", e: 34, estado: "gas", r: 21 },
  { s: "Br₂", e: 70, estado: "líquido", r: 29 },
  { s: "I₂", e: 106, estado: "sólido", r: 37 },
] as const;

function HalogenosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los halógenos: cuantos más electrones, más fuertes las fuerzas de London">
      {HALOGENOS.map((h, k) => {
        const x = 68 + k * 114;
        return (
          <g key={h.s}>
            <circle cx={x - h.r * 0.7} cy={130} r={h.r} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
            <circle cx={x + h.r * 0.7} cy={130} r={h.r} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
            <T x={x} y={204} size={19} bold>{h.s}</T>
            <T x={x} y={230} size={16} color={CAL.muted}>{h.e} e⁻</T>
            {beat >= 1 && <T x={x} y={262} size={18} bold color={CAL.f}>{h.estado}</T>}
          </g>
        );
      })}
      <T x={240} y={56} size={18} bold>todos apolares: solo London</T>
      {beat >= 1 && <T x={240} y={296} size={17} color={CAL.muted}>estado a 25 °C y 1 atm</T>}
    </Lienzo>
  );
}

const ESCALA = [
  { y: 258, t: "London", q: "moléculas apolares" },
  { y: 196, t: "dipolo-dipolo + London", q: "moléculas polares" },
  { y: 134, t: "puente de H", q: "H unido a F, O o N" },
  { y: 56, t: "enlaces iónicos, metálicos o en red", q: "no hay moléculas sueltas" },
] as const;

function EscalaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Escalera de intensidad: London, dipolo, puente de hidrógeno y enlaces">
      <path d="M40 290 V30" stroke={CAL.bad} strokeWidth={4} />
      <path d="M32 38 L40 20 L48 38 Z" fill={CAL.bad} />
      {ESCALA.map((p, k) => (beat >= 1 || k < 3) && (
        <g key={p.t}>
          <rect x={70} y={p.y - 24} width={396} height={52} rx={8} fill={k === 3 ? CAL.badTint : CAL.card} stroke={k === 3 ? CAL.bad : CAL.cardBorder} />
          <T x={268} y={p.y - 2} size={18} bold>{p.t}</T>
          <T x={268} y={p.y + 19} size={15} color={CAL.muted}>{p.q}</T>
        </g>
      ))}
    </Lienzo>
  );
}

export default function C02Ebullicion() {
  const [state, setState] = useNotebookState("qca3-02", { v: R2.filas.map(() => 0), checked: false }, validarFichas(R2));
  const result = state.checked ? checkFichas(R2, state.v) : null;
  return (
    <Leccion
      id="qca3-02"
      title="Ordenar puntos de ebullición"
      level={LEVEL}
      dudas={C02_DOUBTS}
      onReset={() => setState({ v: R2.filas.map(() => 0), checked: false })}
      teoria={[
        {
          titulo: "Más fuerza, más temperatura",
          eyebrow: "moléculas apolares",
          textos: [
            <p key="a">Hierve más tarde la sustancia cuyas partículas se atraen más. Entre apolares, la que tiene <strong>más electrones</strong>.</p>,
            <Fragment key="b">
              <p>Por eso, a temperatura ambiente, los primeros halógenos son gases y los últimos no.</p>
              <Note tone="red">El I₂ no es más polar que el Br₂: los dos son apolares.</Note>
            </Fragment>,
          ],
          figura: (beat) => <HalogenosFigure beat={beat} />,
        },
        {
          titulo: "La excepción del agua",
          eyebrow: "puentes de hidrógeno",
          textos: [
            <p key="a">En los hidruros del grupo 16, de H₂S a H₂Te el punto de ebullición sube con la masa. El agua debería ser el más bajo y es el más alto.</p>,
            <Fragment key="b">
              <p>En el grupo 14 no hay excepción: CH₄ no forma puentes de H.</p>
              <Note tone="blue">Lo mismo pasa con HF y NH₃ en sus grupos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Hidruros beat={beat} />,
        },
        {
          titulo: "La escalera",
          eyebrow: "de menos a más",
          textos: [
            <p key="a">Con tamaños parecidos, este es el orden de intensidad entre moléculas.</p>,
            <Fragment key="b">
              <p>Si una sustancia es iónica, metálica o de red covalente, gana a todas las moleculares.</p>
              <Note tone="red">Entre moléculas de tamaño muy distinto, London puede ganar: I₂ hierve por encima del agua.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EscalaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: ordenar y justificar",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se dan varias sustancias. Se pide ordenarlas por punto de ebullición y explicar el orden.",
        caption: "La frase clave nombra la fuerza y dice por qué es mayor.",
        steps: [
          { tex: String.raw`\text{iónico, metálico o red} > \text{molecular}`, reason: "Primero se separan las que no tienen moléculas sueltas." },
          { tex: String.raw`\text{puente de H} \Rightarrow \text{sube mucho}`, reason: "Entre moléculas parecidas, gana la que los forma." },
          { tex: String.raw`\text{más electrones} \Rightarrow \text{más London}`, reason: "Manda cuando no hay puentes de H." },
          { tex: String.raw`\text{tamaño parecido: polar} > \text{apolar}`, reason: "El dipolo-dipolo desempata." },
        ],
      }}
      reto={{
        titulo: "Reto: del que antes hierve al último",
        lead: "Numera las cuatro sustancias: 1.º la de punto de ebullición más bajo.",
        caption: "Pulsa cada ficha para cambiar el puesto.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <Fichas label="Reto: ordenar puntos de ebullición" reto={R2} valor={state.v} ok={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
