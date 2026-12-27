"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema7";
import { G06_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 6. Descomposición de un sólido. */

function Frasco({ x, solido, gas }: { x: number; solido: number; gas: number }) {
  return (
    <g>
      <rect x={x} y={70} width={160} height={180} rx={14} fill="#f8fafc" stroke={CAL.axis} strokeWidth={2.6} />
      {solido > 0 && <path d={`M ${x + 22} 248 Q ${x + 80} ${248 - solido * 2} ${x + 138} 248 Z`} fill="#cbd5e1" stroke={CAL.ink} strokeWidth={1.6} />}
      {Array.from({ length: gas }, (_, k) => (
        <circle key={k} cx={x + 30 + (k % 4) * 34} cy={96 + Math.floor(k / 4) * 34} r={8} fill={k % 2 ? CAL.ok : CAL.f} />
      ))}
    </g>
  );
}

function GasesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un sólido que se descompone en dos gases en un recipiente cerrado">
      <T x={240} y={38} size={21} bold>NH₄HS(s) ⇌ NH₃(g) + H₂S(g)</T>
      <Frasco x={40} solido={40} gas={beat ? 8 : 0} />
      <T x={120} y={280} size={18}>{beat ? "en equilibrio" : "antes de empezar"}</T>
      {beat >= 1 && (<>
        <T x={340} y={110} size={19} bold color={CAL.f}>P(NH₃) = p</T>
        <T x={340} y={144} size={19} bold color={CAL.ok}>P(H₂S) = p</T>
        <T x={340} y={190} size={20} bold>P total = 2p</T>
        <T x={340} y={226} size={20} bold>Kp = p²</T>
      </>)}
    </Lienzo>
  );
}

function MasaFigure({ beat }: { beat: number }) {
  const pasos = ["P de un gas", "moles de gas", "moles de sólido gastados", "masa que queda"];
  return (
    <Lienzo label="Camino de la presión a la masa de sólido">
      {pasos.slice(0, beat ? 4 : 2).map((p, k) => (
        <g key={p}>
          <rect x={110} y={20 + k * 76} width={260} height={46} rx={10} fill={k === 3 ? CAL.okTint : CAL.fTint} stroke={k === 3 ? CAL.ok : CAL.f} strokeWidth={2} />
          <T x={240} y={50 + k * 76} size={19} bold>{p}</T>
          {k > 0 && <path d={`M 240 ${18 + k * 76} l -9 -13 h 18 Z`} fill={CAL.ink} />}
        </g>
      ))}
    </Lienzo>
  );
}

function PocoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con poco sólido no se alcanza el equilibrio">
      <T x={240} y={38} size={20} bold>{beat ? "poco sólido" : "sólido de sobra"}</T>
      <Frasco x={160} solido={beat ? 0 : 34} gas={beat ? 4 : 8} />
      <T x={240} y={284} size={19} bold color={beat ? CAL.bad : CAL.ok}>{beat ? "se agota antes: P menor que la de equilibrio" : "queda sólido: hay equilibrio"}</T>
    </Lienzo>
  );
}

export default function G06Solido() {
  return (
    <Leccion id="qca7-06" title="Descomposición de un sólido" level={LEVEL} dudas={G06_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Solo cuentan los gases", eyebrow: "equilibrio heterogéneo",
          textos: [
            <p key="a">Se mete un sólido en un recipiente cerrado y vacío.</p>,
            <p key="b">Se forman los dos gases a la vez y en la misma cantidad. Sus presiones son iguales y Kp sale directa.</p>,
          ],
          figura: (beat) => <GasesFigure beat={beat} />,
        },
        {
          titulo: "De la presión a la masa", eyebrow: "estequiometría",
          textos: [
            <Fragment key="a"><p>La presión de un gas dice cuántos moles se han formado.</p><Formula tex={String.raw`n = \dfrac{PV}{RT}`} /></Fragment>,
            <p key="b">Con la reacción se pasa a moles de sólido gastado. Si aparece otro sólido, su masa se suma al resto.</p>,
          ],
          figura: (beat) => <MasaFigure beat={beat} />,
        },
        {
          titulo: "Tiene que quedar sólido", eyebrow: "condición",
          textos: [
            <p key="a">Mientras quede algo de sólido, las presiones de equilibrio no dependen de cuánto haya.</p>,
            <Fragment key="b"><p>Si se pone menos del que hace falta, desaparece entero y no hay equilibrio.</p><Note tone="red">Compara siempre lo gastado con lo que había.</Note></Fragment>,
          ],
          figura: (beat) => <PocoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un sólido que se descompone", lead: "Dos gases a partes iguales; te dan Kp o la presión total.", caption: "Con gases en proporción 2 a 1, las presiones son 2p y p.",
        steps: [
          { tex: String.raw`p = \dfrac{P_T}{2} = \sqrt{K_p}`, reason: "Presión de cada gas." },
          { tex: String.raw`K_c = \dfrac{K_p}{(RT)^2}`, reason: "Hay 2 moles de gas más en los productos." },
          { tex: String.raw`n_{\text{gas}} = \dfrac{pV}{RT}`, reason: "Moles formados de cada gas." },
          { tex: String.raw`m_{\text{queda}} = m_0 - n_{\text{gastado}} M`, reason: "Más la del sólido producto, si lo hay." },
        ],
      }}
    />
  );
}
