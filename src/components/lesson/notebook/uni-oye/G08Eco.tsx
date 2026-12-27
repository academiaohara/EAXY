"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Pulsador } from "../uni-inf/hardware";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Oyente, Pared } from "./onda";
import { LEVEL, R8, checkR8 } from "./tema7";
import { G08_DOUBTS } from "./tema7-dudas";

function Escena({ paso, texto, corre = 1 }: { paso: 0 | 1 | 2; texto: string; corre?: 1 | -1 }) {
  return (
    <Lienzo label="Persona que corre hacia una pared mientras silba">
      <Pared x={410} y0={60} y1={240} />
      <Oyente x={100} y={160} />
      <FlechaPx x1={100} y1={208} x2={100 + 60 * corre} y2={208} color={CAL.p} width={4} />
      <T x={100 + 30 * corre} y={234} size={19} bold color={CAL.p}>u</T>
      {paso !== 2 && <FlechaPx x1={130} y1={130} x2={395} y2={130} color={CAL.f} width={3} />}
      {paso === 1 && <T x={260} y={118} size={19} bold color={CAL.f}>ida</T>}
      {paso === 2 && <FlechaPx x1={395} y1={160} x2={135} y2={160} color={CAL.g} width={3} />}
      {paso === 2 && <T x={260} y={148} size={19} bold color={CAL.g}>vuelta</T>}
      <T x={240} y={285} size={19} bold color={CAL.ink}>{texto}</T>
    </Lienzo>
  );
}

type State = { num: number; den: number; checked: boolean };
const INITIAL: State = { num: R8.inicial[0], den: R8.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const signo = (v: unknown) => v === 1 || v === -1;
  const ok = signo(s.num) && signo(s.den);
  return { num: ok ? s.num! : INITIAL.num, den: ok ? s.den! : INITIAL.den, checked: s.checked === true };
};
const sig = (v: number) => (v > 0 ? "+" : "−");

export default function G08Eco() {
  const [state, setState] = useNotebookState("oye7-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.num, state.den) : null;
  return (
    <Leccion
      id="oye7-08"
      title="Doppler con eco"
      level={LEVEL}
      dudas={G08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos viajes", eyebrow: "ida y vuelta",
          textos: [
            <p key="a">Alguien corre hacia una pared mientras silba. Oirá el eco.</p>,
            <p key="b">El eco es un problema en dos partes: de la persona a la pared y de la pared a la persona.</p>,
          ],
          figura: (beat) => <Escena paso={beat ? 1 : 0} texto={beat ? "parte 1: la pared escucha" : "silbido de frecuencia f"} />,
        },
        {
          titulo: "La pared recibe", eyebrow: "primer Doppler",
          textos: [
            <Fragment key="a">
              <p>Foco que se acerca, receptor quieto:</p>
              <Formula tex={String.raw`f_P = f\,\dfrac{v}{v - u}`} />
            </Fragment>,
          ],
          figura: () => <Escena paso={1} texto="la pared es el receptor" />,
        },
        {
          titulo: "La pared devuelve", eyebrow: "segundo Doppler",
          textos: [
            <p key="a">Ahora la pared es un foco quieto de frecuencia f<sub>P</sub>.</p>,
            <Fragment key="b">
              <p>Y la persona, un receptor que se acerca:</p>
              <Formula tex={String.raw`f' = f_P\,\dfrac{v + u}{v} = f\,\dfrac{v + u}{v - u}`} />
              <Note tone="red">El eco se oye más agudo si te acercas y más grave si te alejas.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Escena paso={2} texto={beat ? "la persona escucha el eco" : "la pared es el foco"} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un eco",
        lead: "Se conocen la frecuencia emitida y la velocidad del que se mueve.",
        caption: "Si se mueve la pared y no tú, el razonamiento es el mismo en dos pasos.",
        steps: [
          { tex: String.raw`f_P = f\,\dfrac{v}{v \mp u}`, reason: "Lo que recibe la pared: − si el foco se acerca." },
          { tex: String.raw`f' = f_P\,\dfrac{v \pm u}{v}`, reason: "Lo que oyes: + si te acercas." },
          { tex: String.raw`f' = f\,\dfrac{v \pm u}{v \mp u}`, reason: "Las dos juntas, con los signos de arriba al acercarse." },
        ],
      }}
      reto={{
        titulo: "Reto: ahora se aleja",
        lead: <>La persona corre <strong>alejándose</strong> de la pared a velocidad u. Pon los signos de la frecuencia del eco.</>,
        caption: "Pulsa cada signo para cambiarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: signos del eco cuando la persona se aleja de la pared" interactive>
            <Pared x={440} y0={20} y1={130} />
            <Oyente x={150} y={70} />
            <FlechaPx x1={125} y1={70} x2={55} y2={70} color={CAL.p} width={4} />
            <T x={90} y={52} size={19} bold color={CAL.p}>u</T>
            <T x={80} y={226} size={24} bold>f′ = f</T>
            <Pulsador x={185} y={168} w={80} h={44} size={24} texto={`v ${sig(state.num)} u`} label={`Signo del numerador: ${sig(state.num)}`} onPress={() => setState((s) => ({ ...s, num: -s.num, checked: false }))} ok={result?.ok} />
            <line x1={140} y1={220} x2={310} y2={220} stroke={CAL.ink} strokeWidth={2.5} />
            <Pulsador x={185} y={232} w={80} h={44} size={24} texto={`v ${sig(state.den)} u`} label={`Signo del denominador: ${sig(state.den)}`} onPress={() => setState((s) => ({ ...s, den: -s.den, checked: false }))} ok={result?.ok} />
          </Lienzo>
        ),
      }}
    />
  );
}
