"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R5, checkR5 } from "./tema8";
import { H05_DOUBTS } from "./tema8-dudas";
import { ACIDO, BASE, ReglaPH, VasoQ } from "./tema8-piezas";

/** Química; Tema 8; 5. Neutralización y punto de equivalencia. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, 0, R5.max, R5.paso) ? s.v! : R5.inicial, checked: s.checked === true };
};

function Fila({ y, n, t, color, fill }: { y: number; n: number; t: string; color: string; fill: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <circle cx={130 + i * 42} cy={y} r={18} fill={fill} stroke={color} strokeWidth={2} />
          <T x={130 + i * 42} y={y + 5} size={14} bold color={color}>{t}</T>
        </g>
      ))}
    </g>
  );
}

function MolesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada H⁺ se gasta con un OH⁻">
      <T x={60} y={96} size={18} bold>ácido</T>
      <Fila y={90} n={6} t="H⁺" color={ACIDO} fill={CAL.badTint} />
      {beat >= 1 && (<>
        <T x={60} y={176} size={18} bold>base</T>
        <Fila y={170} n={6} t="OH⁻" color={BASE} fill={CAL.fTint} />
        <T x={240} y={244} size={21} bold>H⁺ + OH⁻ → H₂O</T>
        <T x={240} y={286} size={19}>equivalencia: no sobra ninguno</T>
      </>)}
    </Lienzo>
  );
}

function SalFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="pH en la equivalencia según ácido y base">
      <T x={240} y={44} size={21} bold>pH en la equivalencia</T>
      <ReglaPH y={140} marcas={[{ pH: 7, t: "fuerte + fuerte" }, ...(beat >= 1 ? [{ pH: 10.5, t: "ác. débil", color: BASE, abajo: true }, { pH: 3.5, t: "base débil", color: ACIDO, abajo: true }] : [])]} />
      {beat >= 1 && <T x={240} y={262} size={18}>manda la sal que queda en el vaso</T>}
    </Lienzo>
  );
}

function VolumenFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los volúmenes se suman">
      <VasoQ x={40} y={80} nivel={0.5} color="#fecaca" t="ácido" sub="V_a" />
      <T x={185} y={150} size={28} bold>+</T>
      <VasoQ x={220} y={80} nivel={0.3} color="#bfdbfe" t="base" sub="V_b" />
      {beat >= 1 && (<>
        <T x={355} y={150} size={28} bold>=</T>
        <VasoQ x={385} y={80} w={76} nivel={0.8} color="#e9d5ff" t="sal" sub="V_a + V_b" />
      </>)}
    </Lienzo>
  );
}

export default function H05Neutralizacion() {
  const [state, setState] = useNotebookState("qca8-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.v) : null;
  const h = R5.ca * R5.va;
  const oh = (R5.cb * state.v * 10) / 10;
  const cambia = (d: number) => setState((s) => ({ v: Math.min(R5.max, Math.max(0, s.v + d)), checked: false }));
  return (
    <Leccion id="qca8-05" title="Neutralización y equivalencia" level={LEVEL} dudas={H05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Mismos moles de H⁺ y de OH⁻", eyebrow: "neutralizar",
          textos: [
            <p key="a">El ácido aporta H⁺: tantos moles como diga M · V.</p>,
            <Fragment key="b"><p>La base se los lleva uno a uno. Aunque el ácido sea débil, acaba reaccionando entero.</p><Formula tex={String.raw`a\, M_a V_a = b\, M_b V_b`} /></Fragment>,
          ],
          figura: (beat) => <MolesFigure beat={beat} />,
        },
        {
          titulo: "Neutralizado no es neutro", eyebrow: "pH final",
          textos: [
            <p key="a">Con ácido y base fuertes, el pH en la equivalencia es 7.</p>,
            <Fragment key="b"><p>Con un débil, la sal se hidroliza: hay que calcular su pH.</p><Note tone="red">Es el fallo más repetido: poner 7 sin mirar la sal.</Note></Fragment>,
          ],
          figura: (beat) => <SalFigure beat={beat} />,
        },
        {
          titulo: "La sal queda diluida", eyebrow: "volumen total",
          textos: [
            <p key="a">Los moles de sal son los del ácido neutralizado.</p>,
            <Fragment key="b"><p>Su concentración se calcula con el volumen total.</p><Formula tex={String.raw`c_{sal} = \dfrac{n}{V_a + V_b}`} /></Fragment>,
          ],
          figura: (beat) => <VolumenFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la equivalencia", lead: "Piden cuánta base hace falta y el pH final.", caption: "Base sólida: el volumen no cambia.",
        steps: [
          { tex: String.raw`n_a = M_a V_a`, reason: "Moles de ácido." },
          { tex: String.raw`n_b = \dfrac{a}{b}\, n_a \qquad V_b = \dfrac{n_b}{M_b} \qquad m = n_b M`, reason: "Volumen o masa de base." },
          { tex: String.raw`c = \dfrac{n_{sal}}{V_{total}}`, reason: "Concentración de la sal formada." },
          { tex: String.raw`[\text{OH}^-] \approx \sqrt{\dfrac{K_w}{K_a}\, c}`, reason: "Hidrólisis, si el ácido era débil." },
        ],
      }}
      reto={{
        titulo: "Reto: llega a la equivalencia",
        lead: "25 mL de HCl 0,20 M. Añade NaOH 0,10 M hasta neutralizarlo justo.",
        caption: "Suma o quita de 5 en 5 mL.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: neutralizar con hidróxido de sodio" interactive>
            <VasoQ x={60} y={70} w={130} h={170} nivel={0.3 + state.v / 180} color={result?.ok ? CAL.okTint : "#e0f2fe"} />
            <T x={125} y={272} size={18} bold>{`NaOH añadido: ${state.v} mL`}</T>
            <T x={340} y={70} size={20} bold color={ACIDO}>{`H⁺ inicial: ${h} mmol`}</T>
            <T x={340} y={110} size={20} bold color={BASE}>{`OH⁻ añadido: ${String(oh).replace(".", ",")} mmol`}</T>
            <BotonSvg x={256} y={160} w={76} h={46} label="Quitar 5 mL" text="−5 mL" onPress={() => cambia(-R5.paso)} />
            <BotonSvg x={348} y={160} w={76} h={46} label="Añadir 5 mL" text="+5 mL" onPress={() => cambia(R5.paso)} />
          </Lienzo>
        ),
      }}
    />
  );
}
