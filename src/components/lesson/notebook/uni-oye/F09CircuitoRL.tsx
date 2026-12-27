"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Curvas, Malla, RetoValor } from "./transitorio";
import { RL, checkReto } from "./extra";
import { LEVEL } from "./tema6";
import { F09_DOUBTS } from "./tema6-dudas";

/** Ondas y Electromagnetismo; Circuito RL. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: RL.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, RL.min, RL.max, RL.paso) ? s.v! : RL.inicial, checked: s.checked === true };
};

export default function F09CircuitoRL() {
  const [state, setState] = useNotebookState("oye6-09", INITIAL, validate);
  const result = state.checked ? checkReto(RL, state.v) : null;
  const pon = (v: number) => setState({ v: Math.min(RL.max, Math.max(RL.min, v)), checked: false });
  return (
    <Leccion id="oye6-09" title="Circuito RL" level={LEVEL} dudas={F09_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La bobina se opone", eyebrow: "circuito RL",
          textos: [
            <p key="a">Una pila, una resistencia y una bobina en serie.</p>,
            <p key="b">Al cerrar, la corriente no puede saltar: en t = 0 la bobina es un corte.</p>,
            <p key="c">Cuando la corriente ya no cambia, la bobina es un cable y I = ε/R.</p>,
          ],
          figura: (beat) => <Malla label="Pila, resistencia y bobina en serie" fuente="ε" elementos={["R", "L"]} nota={[undefined, "t = 0: I = 0", "t → ∞: I = ε/R"][beat]} />,
        },
        {
          titulo: "La corriente crece", eyebrow: "exponencial",
          textos: [
            <Fragment key="a"><p>La ley de mallas, con la fem autoinducida:</p><Formula tex={String.raw`\varepsilon = R I + L \dfrac{dI}{dt}`} /></Fragment>,
            <Fragment key="b"><p>Partiendo de cero:</p><Formula tex={String.raw`I(t) = \dfrac{\varepsilon}{R} \left( 1 - e^{-t R / L} \right)`} /></Fragment>,
            <Fragment key="c"><p>La constante de tiempo es:</p><Formula tex={String.raw`\tau = \dfrac{L}{R}`} /></Fragment>,
          ],
          figura: (beat) => <Curvas label="La corriente sube hasta su valor final" vista={{ xMin: -0.1, xMax: 2, yMin: -0.15, yMax: 1.25 }} yLabel="I" f={(t) => (t < 0 ? 0 : 1 - Math.exp(-t / 0.4))} g={beat >= 1 ? () => 1 : undefined} />,
        },
        {
          titulo: "Al quitar la pila", eyebrow: "energía",
          textos: [
            <Fragment key="a"><p>La bobina mantiene la corriente, que se apaga:</p><Formula tex={String.raw`I(t) = I_0 e^{-t R / L}`} /></Fragment>,
            <Fragment key="b"><p>La alimenta la energía del campo magnético:</p><Formula tex={String.raw`U = \dfrac{1}{2} L I^2`} /></Fragment>,
            <Note key="c" tone="red">Toda esa energía se disipa como calor en la resistencia.</Note>,
          ],
          figura: () => <Curvas label="La corriente se apaga" vista={{ xMin: -0.1, xMax: 2, yMin: -0.15, yMax: 1.25 }} yLabel="I" f={(t) => (t < 0 ? 1 : Math.exp(-t / 0.4))} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un transitorio RL", lead: "Te dan R, L, la pila y la corriente inicial.", caption: "La corriente de la bobina es continua: la misma justo antes y justo después.",
        steps: [
          { tex: String.raw`\tau = \dfrac{L}{R}`, reason: "La constante de tiempo." },
          { tex: String.raw`I_0 = I(0) \qquad I_f = \dfrac{\varepsilon}{R}`, reason: "Corriente al principio y al final." },
          { tex: String.raw`I(t) = I_f + (I_0 - I_f) e^{-t/\tau}`, reason: "Vale al conectar y al desconectar." },
          { tex: String.raw`V_L = L \dfrac{dI}{dt}`, reason: "La tensión de la bobina sale derivando." },
        ],
      }}
      reto={{
        titulo: "Reto: ajusta la rapidez",
        lead: "Con L = 2 H, elige R para que la corriente llegue al 63 % de su valor final en 0,25 s (la curva debe pasar por el círculo).",
        caption: "Cambia el valor con los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <RetoValor label="Reto: ajusta la rapidez" ok={result?.ok === true} vista={{ xMin: -0.1, xMax: 2, yMin: -0.1, yMax: 1.2 }} yLabel="I/I_f" f={(t) => (t < 0 ? 0 : 1 - Math.exp((-t * state.v) / 2))} marca={{ x: 0.25, y: 1 - Math.exp(-1) }} texto={`R = ${state.v} Ω`}
            menos="Bajar R" mas="Subir R" onMenos={() => pon(state.v - RL.paso)} onMas={() => pon(state.v + RL.paso)} />
        ),
      }}
    />
  );
}
