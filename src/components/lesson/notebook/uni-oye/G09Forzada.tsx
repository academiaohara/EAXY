"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Curvas, RetoValor } from "./transitorio";
import { FORZADA, amplitud, checkReto } from "./extra";
import { LEVEL } from "./tema7";
import { G09_DOUBTS } from "./tema7-dudas";

/** Ondas y Electromagnetismo; Oscilación forzada y resonancia. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: FORZADA.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, FORZADA.min, FORZADA.max, FORZADA.paso) ? s.v! : FORZADA.inicial, checked: s.checked === true };
};

export default function G09Forzada() {
  const [state, setState] = useNotebookState("oye7-09", INITIAL, validate);
  const result = state.checked ? checkReto(FORZADA, state.v) : null;
  const pon = (v: number) => setState({ v: Math.min(FORZADA.max, Math.max(FORZADA.min, v)), checked: false });
  return (
    <Leccion id="oye7-09" title="Oscilación forzada y resonancia" level={LEVEL} dudas={G09_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Empujar desde fuera", eyebrow: "la fuerza externa",
          textos: [
            <Fragment key="a"><p>A un oscilador amortiguado se le aplica una fuerza periódica:</p><Formula tex={String.raw`m \ddot{x} + b \dot{x} + k x = F_0 \cos \omega t`} /></Fragment>,
            <p key="b">Al principio se mezcla con su movimiento propio, que se apaga.</p>,
            <Fragment key="c"><p>Después oscila con la frecuencia de la fuerza:</p><Formula tex={String.raw`x(t) = A \cos (\omega t - \delta)`} /></Fragment>,
          ],
          figura: (beat) => <Curvas label="Fuerza discontinua y respuesta desfasada" vista={{ xMin: -0.4, xMax: 13, yMin: -1.4, yMax: 1.4 }} yLabel="x; F" f={(t) => 0.7 * Math.cos(t - [0, 0.6, 1.57][beat]!)} g={(t) => Math.cos(t)} />,
        },
        {
          titulo: "La amplitud depende de ω", eyebrow: "respuesta",
          textos: [
            <Fragment key="a"><p>Con la frecuencia propia y el amortiguamiento:</p><Formula tex={String.raw`\omega_0 = \sqrt{\dfrac{k}{m}} \qquad \gamma = \dfrac{b}{2m}`} /></Fragment>,
            <Fragment key="b"><p>La amplitud es:</p><Formula tex={String.raw`A = \dfrac{F_0 / m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2 \gamma \omega)^2}}`} /></Fragment>,
            <Fragment key="c"><p>Y el desfase:</p><Formula tex={String.raw`\tan \delta = \dfrac{2 \gamma \omega}{\omega_0^2 - \omega^2}`} /></Fragment>,
          ],
          figura: () => <Curvas label="Amplitud según la frecuencia de la fuerza" vista={{ xMin: -1, xMax: 20, yMin: -0.03, yMax: 0.26 }} xLabel="ω" yLabel="A" f={(w) => (w < 0 ? 0.04 : amplitud(w))} />,
        },
        {
          titulo: "Resonancia", eyebrow: "el máximo",
          textos: [
            <Fragment key="a"><p>La amplitud es máxima en:</p><Formula tex={String.raw`\omega_r = \sqrt{\omega_0^2 - 2 \gamma^2}`} /></Fragment>,
            <p key="b">Con poco amortiguamiento, ω_r casi coincide con ω₀ y el pico es alto y estrecho.</p>,
            <Note key="c" tone="red">En ω = ω₀ el desfase vale 90°: la fuerza empuja a favor de la velocidad.</Note>,
          ],
          figura: (beat) => <Curvas label="Con más amortiguamiento el pico baja" vista={{ xMin: -1, xMax: 20, yMin: -0.03, yMax: 0.26 }} xLabel="ω" yLabel="A" f={(w) => (w < 0 ? 0.04 : amplitud(w))} g={beat >= 1 ? (w) => (w < 0 ? 0.04 : amplitud(w, 4, 10, 3)) : undefined} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una oscilación forzada", lead: "Te dan m, b, k, F₀ y ω.", caption: "La solución estacionaria no depende de las condiciones iniciales.",
        steps: [
          { tex: String.raw`\omega_0 = \sqrt{\dfrac{k}{m}} \qquad \gamma = \dfrac{b}{2m}`, reason: "Las dos constantes del oscilador." },
          { tex: String.raw`A = \dfrac{F_0 / m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2 \gamma \omega)^2}}`, reason: "La amplitud a esa frecuencia." },
          { tex: String.raw`\tan \delta = \dfrac{2 \gamma \omega}{\omega_0^2 - \omega^2}`, reason: "El desfase, entre 0 y 180°." },
          { tex: String.raw`\omega_r = \sqrt{\omega_0^2 - 2 \gamma^2}`, reason: "La frecuencia de resonancia en amplitud." },
        ],
      }}
      reto={{
        titulo: "Reto: encuentra la resonancia",
        lead: "Con ω₀ = 10 rad/s y γ = 1 s⁻¹, busca la frecuencia entera que da la mayor amplitud.",
        caption: "Cambia el valor con los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <RetoValor label="Reto: encuentra la resonancia" ok={result?.ok === true} vista={{ xMin: -1, xMax: 20, yMin: -0.03, yMax: 0.26 }} xLabel="ω" yLabel="A" f={(w) => (w < 0 ? 0.04 : amplitud(w))} marca={{ x: state.v, y: amplitud(state.v) }} texto={`ω = ${state.v} rad/s`}
            menos="Bajar la frecuencia" mas="Subir la frecuencia" onMenos={() => pon(state.v - FORZADA.paso)} onMas={() => pon(state.v + FORZADA.paso)} />
        ),
      }}
    />
  );
}
