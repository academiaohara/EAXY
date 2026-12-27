"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R1, ROLES, checkR1 } from "./tema8";
import { H01_DOUBTS } from "./tema8-dudas";

/** Química; Tema 8; 1. Pares conjugados y anfóteros. */

type State = { r: number[]; checked: boolean };
const INITIAL: State = { r: [...R1.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.r) && s.r.length === 4 && s.r.every((v) => enRango(v, 0, ROLES.length - 1));
  return { r: ok ? (s.r as number[]) : [...R1.inicial], checked: s.checked === true };
};

const XS = [60, 180, 310, 420] as const;

function Ficha({ x, y, t, color = CAL.f, fill = CAL.fTint }: { x: number; y: number; t: string; color?: string; fill?: string }) {
  return (
    <g>
      <rect x={x - 46} y={y - 25} width={92} height={50} rx={12} fill={fill} stroke={color} strokeWidth={2} />
      <T x={x} y={y + 7} size={20} bold color={color}>{t}</T>
    </g>
  );
}

function Reaccion({ y, especies }: { y: number; especies: readonly string[] }) {
  return (
    <g>
      {especies.map((t, i) => <Ficha key={t} x={XS[i]!} y={y} t={t} />)}
      <T x={120} y={y + 7} size={22} bold>+</T>
      <T x={245} y={y + 8} size={26} bold>⇌</T>
      <T x={365} y={y + 7} size={22} bold>+</T>
    </g>
  );
}

function SaltoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El protón pasa del ácido a la base">
      <Reaccion y={150} especies={["HCN", "H₂O", "CN⁻", "H₃O⁺"]} />
      <T x={60} y={208} size={18} bold color={CAL.bad}>ácido</T>
      {beat >= 1 && (<>
        <path d="M 62 120 C 80 60, 160 60, 180 118" fill="none" stroke={CAL.bad} strokeWidth={3} />
        <path d="M 180 122 l -12 -10 l 11 -6 z" fill={CAL.bad} />
        <T x={120} y={60} size={18} bold color={CAL.bad}>cede H⁺</T>
        <T x={180} y={208} size={18} bold color={CAL.f}>base</T>
      </>)}
    </Lienzo>
  );
}

function ParesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los dos pares conjugados">
      <Reaccion y={160} especies={["HCN", "H₂O", "CN⁻", "H₃O⁺"]} />
      <path d="M 60 132 V 70 H 310 V 132" fill="none" stroke={CAL.bad} strokeWidth={3} />
      <T x={185} y={56} size={18} bold color={CAL.bad}>par 1: HCN / CN⁻</T>
      {beat >= 1 && (<>
        <path d="M 180 188 V 250 H 420 V 188" fill="none" stroke={CAL.ok} strokeWidth={3} />
        <T x={300} y={278} size={18} bold color={CAL.ok}>par 2: H₃O⁺ / H₂O</T>
      </>)}
    </Lienzo>
  );
}

function AnfoteroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El ion hidrogenocarbonato puede captar o ceder un protón">
      <Ficha x={240} y={160} t="HCO₃⁻" color={CAL.p} fill={CAL.pTint} />
      <FlechaPx x1={190} y1={160} x2={118} y2={160} color={CAL.f} width={4} />
      <Ficha x={66} y={160} t="H₂CO₃" />
      <T x={130} y={120} size={18} bold color={CAL.f}>capta H⁺</T>
      <T x={130} y={208} size={17}>actúa de base</T>
      {beat >= 1 && (<>
        <FlechaPx x1={290} y1={160} x2={362} y2={160} color={CAL.bad} width={4} />
        <Ficha x={414} y={160} t="CO₃²⁻" color={CAL.bad} fill={CAL.badTint} />
        <T x={350} y={120} size={18} bold color={CAL.bad}>cede H⁺</T>
        <T x={350} y={208} size={17}>actúa de ácido</T>
      </>)}
    </Lienzo>
  );
}

export default function H01Pares() {
  const [state, setState] = useNotebookState("qca8-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.r) : null;
  return (
    <Leccion id="qca8-01" title="Pares conjugados y anfóteros" level={LEVEL} dudas={H01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ácido da, base recibe", eyebrow: "Brønsted",
          textos: [
            <p key="a">Un ácido es la especie que cede un H⁺. Aquí es el HCN.</p>,
            <p key="b">Una base es la que lo capta. El H⁺ no queda suelto: aquí lo recoge el agua.</p>,
          ],
          figura: (beat) => <SaltoFigure beat={beat} />,
        },
        {
          titulo: "Pares conjugados", eyebrow: "un H de diferencia",
          textos: [
            <p key="a">Lo que queda del ácido al perder el H⁺ es su base conjugada.</p>,
            <Fragment key="b"><p>Lo que forma la base al ganarlo es su ácido conjugado.</p><Note>Cuanto más fuerte es un ácido, más débil es su base conjugada.</Note></Fragment>,
          ],
          figura: (beat) => <ParesFigure beat={beat} />,
        },
        {
          titulo: "Anfóteros", eyebrow: "las dos cosas",
          textos: [
            <p key="a">Algunas especies pueden captar un H⁺ y portarse como base…</p>,
            <Fragment key="b"><p>…o cederlo y portarse como ácido. Se llaman anfóteras.</p><Note tone="red">El agua, HCO₃⁻, HS⁻ y H₂PO₄⁻ son los ejemplos de examen.</Note></Fragment>,
          ],
          figura: (beat) => <AnfoteroFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: quién es qué", eyebrow: "Cómo se decide; criterio y proceso", lead: "Te dan una reacción y preguntan ácidos, bases y pares.", caption: "Un par conjugado nunca junta dos especies del mismo lado.",
        steps: [
          { tex: String.raw`\text{HA} \rightarrow \text{A}^- + \text{H}^+`, reason: "La que pierde un H es el ácido; lo que queda, su base conjugada." },
          { tex: String.raw`\text{B} + \text{H}^+ \rightarrow \text{BH}^+`, reason: "La que gana un H es la base; lo que forma, su ácido conjugado." },
          { tex: String.raw`\text{HA} + \text{B} \rightleftharpoons \text{A}^- + \text{BH}^+`, reason: "Se escriben los dos pares." },
        ],
      }}
      reto={{
        titulo: "Reto: pon las etiquetas",
        lead: "El ion hidrogenocarbonato en agua. Di qué es cada especie.",
        caption: "Pulsa cada ficha para cambiar su etiqueta.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: etiquetar ácidos y bases" interactive>
            <Reaccion y={110} especies={R1.especies} />
            {state.r.map((v, i) => (
              <g key={R1.especies[i]} {...pulsable(`Etiqueta de ${R1.especies[i]}: ${ROLES[v]}`, () => setState((s) => ({ r: s.r.map((x, k) => (k === i ? (x + 1) % ROLES.length : x)), checked: false })))}>
                <rect x={XS[i]! - 55} y={180} width={110} height={44} rx={10} fill={result?.ok ? CAL.okTint : CAL.pTint} stroke={result?.ok ? CAL.ok : CAL.p} strokeWidth={2} />
                <T x={XS[i]!} y={208} size={15} bold color={result?.ok ? CAL.ok : CAL.p}>{ROLES[v]!}</T>
              </g>
            ))}
          </Lienzo>
        ),
      }}
    />
  );
}
