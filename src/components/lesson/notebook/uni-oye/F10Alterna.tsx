"use client";

import { Fragment } from "react";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Curvas, Malla, RetoValor } from "./transitorio";
import { AC, checkReto } from "./extra";
import { LEVEL } from "./tema6";
import { F10_DOUBTS } from "./tema6-dudas";

/** Ondas y Electromagnetismo; Corriente alterna. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: AC.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, AC.min, AC.max, AC.paso) ? s.v! : AC.inicial, checked: s.checked === true };
};

export default function F10Alterna() {
  const [state, setState] = useNotebookState("oye6-10", INITIAL, validate);
  const result = state.checked ? checkReto(AC, state.v) : null;
  const pon = (v: number) => setState({ v: Math.min(AC.max, Math.max(AC.min, v)), checked: false });
  return (
    <Leccion id="oye6-10" title="Corriente alterna" level={LEVEL} dudas={F10_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una fuente que oscila", eyebrow: "RLC en serie",
          textos: [
            <Fragment key="a"><p>La fuente da una tensión senoidal:</p><Formula tex={String.raw`v(t) = V_0 \cos \omega t`} /></Fragment>,
            <Fragment key="b"><p>La corriente oscila igual, desfasada:</p><Formula tex={String.raw`i(t) = I_0 \cos (\omega t - \varphi)`} /></Fragment>,
            <p key="c">La bobina retrasa la corriente y el condensador la adelanta.</p>,
          ],
          figura: (beat) => <Curvas label="Tensión discontinua y corriente desfasada" vista={{ xMin: -0.4, xMax: 13, yMin: -1.4, yMax: 1.4 }} yLabel="v; i" f={(t) => 0.6 * Math.cos(t - [0, 0.9, 0.9][beat]!)} g={(t) => Math.cos(t)} />,
        },
        {
          titulo: "Reactancias e impedancia", eyebrow: "módulo y desfase",
          textos: [
            <Fragment key="a"><p>Cada elemento opone lo suyo:</p><Formula tex={String.raw`X_L = \omega L \qquad X_C = \dfrac{1}{\omega C}`} /></Fragment>,
            <Fragment key="b"><p>Juntos:</p><Formula tex={String.raw`Z = \sqrt{R^2 + (X_L - X_C)^2} \qquad I_0 = \dfrac{V_0}{Z}`} /></Fragment>,
            <Fragment key="c"><p>Y el desfase:</p><Formula tex={String.raw`\tan \varphi = \dfrac{X_L - X_C}{R}`} /></Fragment>,
          ],
          figura: (beat) => <Malla label="Fuente alterna con resistencia, bobina y condensador" fuente="∼" elementos={["R", "L", "C"]} nota={[undefined, "Z = √(R² + X²)", "X = X_L − X_C"][beat]} />,
        },
        {
          titulo: "Resonancia y potencia", eyebrow: "máxima corriente",
          textos: [
            <Fragment key="a"><p>Cuando las reactancias se anulan:</p><Formula tex={String.raw`\omega_0 = \dfrac{1}{\sqrt{L C}}`} /></Fragment>,
            <p key="b">Entonces Z = R, la corriente es máxima y va en fase con la tensión.</p>,
            <Fragment key="c"><p>Solo la resistencia gasta potencia media:</p><Formula tex={String.raw`P = \dfrac{1}{2} V_0 I_0 \cos \varphi`} /></Fragment>,
          ],
          figura: (beat) => <Curvas label="Amplitud de la corriente según la frecuencia" vista={{ xMin: -10, xMax: 230, yMin: -0.1, yMax: 1.25 }} xLabel="ω" yLabel="I₀" f={(w) => (w < 1 ? 0 : 20 / Math.hypot(20, 0.5 * w - 5000 / w))} g={beat >= 1 ? () => 1 : undefined} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un circuito de alterna", lead: "Te dan V₀, ω, R, L y C.", caption: "Los valores eficaces son las amplitudes divididas entre √2.",
        steps: [
          { tex: String.raw`X_L = \omega L \qquad X_C = \dfrac{1}{\omega C}`, reason: "Las dos reactancias." },
          { tex: String.raw`Z = \sqrt{R^2 + (X_L - X_C)^2}`, reason: "La impedancia." },
          { tex: String.raw`I_0 = \dfrac{V_0}{Z} \qquad \tan \varphi = \dfrac{X_L - X_C}{R}`, reason: "Amplitud y desfase." },
          { tex: String.raw`P = \dfrac{1}{2} V_0 I_0 \cos \varphi`, reason: "La potencia media." },
        ],
      }}
      reto={{
        titulo: "Reto: busca la resonancia",
        lead: "R = 20 Ω, L = 0,5 H y C = 200 µF. Cambia la frecuencia hasta que la corriente sea máxima.",
        caption: "Cambia el valor con los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <RetoValor label="Reto: busca la resonancia" ok={result?.ok === true} vista={{ xMin: -10, xMax: 230, yMin: -0.1, yMax: 1.25 }} xLabel="ω" yLabel="I₀" f={(w) => (w < 1 ? 0 : 20 / Math.hypot(20, 0.5 * w - 5000 / w))} marca={{ x: state.v, y: 20 / Math.hypot(20, 0.5 * state.v - 5000 / state.v) }} texto={`ω = ${state.v} rad/s`}
            menos="Bajar la frecuencia" mas="Subir la frecuencia" onMenos={() => pon(state.v - AC.paso)} onMas={() => pon(state.v + AC.paso)} />
        ),
      }}
    />
  );
}
