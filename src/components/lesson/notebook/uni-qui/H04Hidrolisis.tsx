"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { CARACTER, LEVEL, R4, SALES, checkR4 } from "./tema8";
import { H04_DOUBTS } from "./tema8-dudas";
import { ACIDO, BASE } from "./tema8-piezas";

/** Química; Tema 8; 4. Hidrólisis de sales. */

type State = { r: number[]; checked: boolean };
const INITIAL: State = { r: [...R4.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.r) && s.r.length === 4 && s.r.every((v) => enRango(v, 0, CARACTER.length - 1));
  return { r: ok ? (s.r as number[]) : [...R4.inicial], checked: s.checked === true };
};

function Caja({ x, y, w = 130, t, color = CAL.ink, fill = "#fff", size = 19 }: { x: number; y: number; w?: number; t: string; color?: string; fill?: string; size?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={10} fill={fill} stroke={color} strokeWidth={2} />
      <T x={x} y={y + 7} size={size} bold color={color}>{t}</T>
    </g>
  );
}

function SeparaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La sal se separa en sus iones">
      <Caja x={240} y={56} t="CH₃COOK" />
      {beat >= 1 && (<>
        <FlechaPx x1={205} y1={88} x2={140} y2={134} color={CAL.ink} width={3} />
        <FlechaPx x1={275} y1={88} x2={340} y2={134} color={CAL.ink} width={3} />
        <Caja x={120} y={164} t="K⁺" color={BASE} fill={CAL.fTint} />
        <Caja x={360} y={164} t="CH₃COO⁻" color={ACIDO} fill={CAL.badTint} />
        <T x={120} y={222} size={18}>viene de KOH</T>
        <T x={120} y={246} size={18} bold>base fuerte</T>
        <T x={360} y={222} size={18}>viene de CH₃COOH</T>
        <T x={360} y={246} size={18} bold>ácido débil</T>
      </>)}
    </Lienzo>
  );
}

const CASOS = [
  ["fuerte", "fuerte", "neutra; pH = 7"],
  ["débil", "fuerte", "básica; pH > 7"],
  ["fuerte", "débil", "ácida; pH < 7"],
  ["débil", "débil", "según Ka y Kb"],
] as const;

function CasosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los cuatro casos de sal">
      <T x={80} y={40} size={18} bold>ácido</T>
      <T x={200} y={40} size={18} bold>base</T>
      <T x={360} y={40} size={18} bold>disolución</T>
      {CASOS.slice(0, beat >= 1 ? 4 : 1).map(([a, b, r], i) => (
        <g key={`${a}-${b}`}>
          <Caja x={80} y={82 + i * 58} w={104} t={a} />
          <Caja x={200} y={82 + i * 58} w={104} t={b} />
          <Caja x={360} y={82 + i * 58} w={180} t={r} color={i === 1 ? BASE : i === 2 ? ACIDO : CAL.ink} />
        </g>
      ))}
    </Lienzo>
  );
}

function HidrolisisFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Hidrólisis del ion acetato">
      <T x={240} y={70} size={21} bold>CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</T>
      <T x={240} y={116} size={19} color={BASE}>aparece OH⁻: disolución básica</T>
      {beat >= 1 && (<>
        <T x={240} y={190} size={22} bold>Kb = Kw / Ka</T>
        <T x={240} y={240} size={21}>{"Kb = x² / (c − x), con x = [OH⁻]"}</T>
      </>)}
    </Lienzo>
  );
}

export default function H04Hidrolisis() {
  const [state, setState] = useNotebookState("qca8-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.r) : null;
  return (
    <Leccion id="qca8-04" title="Hidrólisis de sales" level={LEVEL} dudas={H04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De dónde viene cada ion", eyebrow: "la sal",
          textos: [
            <p key="a">Una sal disuelta se separa en un catión y un anión.</p>,
            <p key="b">Cada ion recuerda de qué base o de qué ácido procede.</p>,
          ],
          figura: (beat) => <SeparaFigure beat={beat} />,
        },
        {
          titulo: "Quién toca el pH", eyebrow: "cuatro casos",
          textos: [
            <p key="a">El ion de un ácido o base fuerte no reacciona con el agua: no cambia el pH.</p>,
            <Fragment key="b"><p>El conjugado de un débil sí reacciona. Eso es la hidrólisis.</p><Note>Manda el fuerte: ácido débil con base fuerte da sal básica.</Note></Fragment>,
          ],
          figura: (beat) => <CasosFigure beat={beat} />,
        },
        {
          titulo: "El pH de la sal", eyebrow: "cuenta",
          textos: [
            <p key="a">Se escribe la hidrólisis del ion que reacciona.</p>,
            <Fragment key="b"><p>Es un ácido o una base débil más: tabla con x.</p><Formula tex={String.raw`x \approx \sqrt{K_b\, c}`} /><Note tone="red">Si el que reacciona es un catión como NH₄⁺, Ka = Kw / Kb y x = [H⁺].</Note></Fragment>,
          ],
          figura: (beat) => <HidrolisisFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una sal", lead: "Te dan la sal y su concentración, o el pH que se quiere.", caption: "Nunca uses la Ka del ácido directamente para su anión.",
        steps: [
          { tex: String.raw`\text{BA} \rightarrow \text{B}^+ + \text{A}^-`, reason: "Se disocia y se ve qué ion viene de un débil." },
          { tex: String.raw`\text{A}^- + \text{H}_2\text{O} \rightleftharpoons \text{HA} + \text{OH}^-`, reason: "Hidrólisis de ese ion." },
          { tex: String.raw`K_b = \dfrac{K_w}{K_a} = \dfrac{x^2}{c - x}`, reason: "x es [OH⁻]." },
          { tex: String.raw`\text{pH} = 14 - \text{pOH}`, reason: "Si piden c para un pH, se saca x del pH y se despeja." },
        ],
      }}
      reto={{
        titulo: "Reto: clasifica las sales",
        lead: "Di si cada disolución queda ácida, neutra o básica.",
        caption: "Pulsa cada ficha morada.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: carácter de cuatro sales" interactive>
            {state.r.map((v, i) => (
              <g key={SALES[i]}>
                <Caja x={130} y={50 + i * 72} w={160} t={SALES[i]!} />
                <FlechaPx x1={220} y1={50 + i * 72} x2={262} y2={50 + i * 72} color={CAL.muted} width={3} />
                <g {...pulsable(`Carácter de ${SALES[i]}: ${CARACTER[v]}`, () => setState((s) => ({ r: s.r.map((x, k) => (k === i ? (x + 1) % CARACTER.length : x)), checked: false })))}>
                  <Caja x={350} y={50 + i * 72} w={150} t={CARACTER[v]!} color={result?.ok ? CAL.ok : CAL.p} fill={result?.ok ? CAL.okTint : CAL.pTint} />
                </g>
              </g>
            ))}
          </Lienzo>
        ),
      }}
    />
  );
}
