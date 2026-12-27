"use client";

import { Fragment } from "react";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Curvas, Malla, RetoValor } from "./transitorio";
import { RC, checkReto } from "./extra";
import { LEVEL } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";

/** Ondas y Electromagnetismo; Carga y descarga de un condensador. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: RC.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, RC.min, RC.max, RC.paso) ? s.v! : RC.inicial, checked: s.checked === true };
};

export default function C06Transitorio() {
  const [state, setState] = useNotebookState("oye3-06", INITIAL, validate);
  const result = state.checked ? checkReto(RC, state.v) : null;
  const pon = (v: number) => setState({ v: Math.min(RC.max, Math.max(RC.min, v)), checked: false });
  return (
    <Leccion id="oye3-06" title="Carga y descarga de un condensador" level={LEVEL} dudas={C06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El interruptor se cierra", eyebrow: "circuito RC",
          textos: [
            <p key="a">Una pila, una resistencia y un condensador descargado, en serie.</p>,
            <p key="b">En el primer instante el condensador no tiene tensión: se comporta como un cable y la corriente es ε/R.</p>,
            <p key="c">Cuando ya está cargado no deja pasar corriente: es un corte, y su tensión es ε.</p>,
          ],
          figura: (beat) => <Malla label="Pila, resistencia y condensador en serie" fuente="ε" elementos={["R", "C"]} nota={[undefined, "t = 0: I = ε/R", "t → ∞: I = 0; V = ε"][beat]} />,
        },
        {
          titulo: "La carga crece", eyebrow: "exponencial",
          textos: [
            <Fragment key="a"><p>La ley de mallas da una ecuación diferencial:</p><Formula tex={String.raw`\varepsilon = R \dfrac{dq}{dt} + \dfrac{q}{C}`} /></Fragment>,
            <Fragment key="b"><p>Su solución con q(0) = 0 es:</p><Formula tex={String.raw`q(t) = C \varepsilon \left( 1 - e^{-t/RC} \right)`} /></Fragment>,
            <Fragment key="c"><p>La corriente es su derivada y va cayendo:</p><Formula tex={String.raw`I(t) = \dfrac{\varepsilon}{R} e^{-t/RC}`} /></Fragment>,
          ],
          figura: (beat) => <Curvas label="La carga sube y la corriente cae" vista={{ xMin: -0.4, xMax: 8, yMin: -0.15, yMax: 1.25 }} yLabel={beat >= 2 ? "q; I" : "q"} f={(t) => (t < 0 ? 0 : 1 - Math.exp(-t / 2))} g={beat >= 2 ? (t) => (t < 0 ? 0 : Math.exp(-t / 2)) : undefined} />,
        },
        {
          titulo: "La constante de tiempo", eyebrow: "y la descarga",
          textos: [
            <Fragment key="a"><p>Marca la rapidez:</p><Formula tex={String.raw`\tau = R C`} /></Fragment>,
            <p key="b">En un tiempo τ se completa el 63 % de la carga; en 5τ, prácticamente toda.</p>,
            <Fragment key="c"><p>Sin pila, el condensador se descarga:</p><Formula tex={String.raw`q(t) = q_0 e^{-t/RC}`} /></Fragment>,
          ],
          figura: (beat) => <Curvas label="Carga y descarga con la misma constante de tiempo" vista={{ xMin: -0.4, xMax: 8, yMin: -0.15, yMax: 1.25 }} yLabel="q" f={(t) => (t < 0 ? 0 : beat >= 2 ? Math.exp(-t / 2) : 1 - Math.exp(-t / 2))} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un transitorio RC", lead: "Te dan R, C, la pila y la carga inicial.", caption: "Con varias resistencias, R es la equivalente que ve el condensador.",
        steps: [
          { tex: String.raw`\tau = R C`, reason: "Primero la constante de tiempo." },
          { tex: String.raw`q_0 = q(0) \qquad q_f = C V_f`, reason: "Carga al principio y al final." },
          { tex: String.raw`q(t) = q_f + (q_0 - q_f) e^{-t/\tau}`, reason: "Una sola fórmula para carga y descarga." },
          { tex: String.raw`I = \dfrac{dq}{dt}`, reason: "La corriente sale derivando." },
        ],
      }}
      reto={{
        titulo: "Reto: ajusta la constante de tiempo",
        lead: "Con C = 100 µF, elige R para que a los 2 s el condensador tenga el 63 % de su carga final (la curva debe pasar por el círculo).",
        caption: "Cambia el valor con los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <RetoValor label="Reto: ajusta la constante de tiempo" ok={result?.ok === true} vista={{ xMin: -0.5, xMax: 8, yMin: -0.1, yMax: 1.2 }} yLabel="q/Cε" f={(t) => (t < 0 ? 0 : 1 - Math.exp(-t / (state.v / 10)))} marca={{ x: 2, y: 1 - Math.exp(-1) }} texto={`R = ${state.v} kΩ`}
            menos="Bajar R" mas="Subir R" onMenos={() => pon(state.v - RC.paso)} onMas={() => pon(state.v + RC.paso)} />
        ),
      }}
    />
  );
}
