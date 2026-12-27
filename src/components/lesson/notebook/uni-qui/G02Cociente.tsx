"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EscalaQK } from "./equilibrio";
import { LEVEL, R2, checkR2 } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 2. Cociente de reacción y sentido. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: enRango(s.n, R2.min, R2.max) ? s.n : R2.inicial, checked: s.checked === true };
};

function CompararFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Q y K en una misma escala">
      <T x={240} y={56} size={19}>misma fórmula que K, con los valores de ahora</T>
      <EscalaQK y={160} Q={1} K={100} min={0.1} max={1000} flecha={beat >= 1} />
    </Lienzo>
  );
}

function CasosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los dos casos en los que la mezcla no está en equilibrio">
      <EscalaQK y={76} Q={beat ? 300 : 2} K={20} min={0.1} max={1000} qText={beat ? "Q > K" : "Q < K"} />
      {beat >= 1 && <T x={240} y={240} size={19}>sobra producto: se gasta hasta que Q = K</T>}
      {beat === 0 && <T x={240} y={240} size={19}>falta producto: se forma hasta que Q = K</T>}
    </Lienzo>
  );
}

function IntervaloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="K conocida solo como un intervalo">
      <T x={240} y={56} size={20} bold>K está entre 10 y 20</T>
      <EscalaQK y={160} Q={2} K={10} kMax={20} min={0.5} max={200} kText="aquí está K" qText="Q = 2" flecha={beat >= 1} />
    </Lienzo>
  );
}

export default function G02Cociente() {
  const [state, setState] = useNotebookState("qca7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.n) : null;
  const poner = (d: number) => setState((s) => ({ n: Math.max(R2.min, Math.min(R2.max, s.n + d)), checked: false }));
  const Q = state.n * state.n;
  return (
    <Leccion id="qca7-02" title="Cociente Q y sentido" level={LEVEL} dudas={G02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Q: la foto de ahora", eyebrow: "cociente de reacción",
          textos: [
            <Fragment key="a"><p>Q se escribe como K, pero con las concentraciones que hay en ese momento.</p><Formula tex={String.raw`Q = \dfrac{[C]^c [D]^d}{[A]^a [B]^b}`} /></Fragment>,
            <p key="b">La mezcla evoluciona siempre haciendo que Q se acerque a K.</p>,
          ],
          figura: (beat) => <CompararFigure beat={beat} />,
        },
        {
          titulo: "Hacia dónde va", eyebrow: "comparar",
          textos: [
            <p key="a">Si Q es menor que K, avanza hacia los productos.</p>,
            <Fragment key="b"><p>Si Q es mayor que K, retrocede hacia los reactivos.</p><Note tone="green">Si Q = K, ya está en equilibrio.</Note></Fragment>,
          ],
          figura: (beat) => <CasosFigure beat={beat} />,
        },
        {
          titulo: "Aunque no sepas K exacta", eyebrow: "K en un intervalo",
          textos: [
            <p key="a">A veces solo dicen entre qué valores está K.</p>,
            <p key="b">Si Q queda por debajo de todo el intervalo, también queda por debajo de K: avanza hacia los productos.</p>,
          ],
          figura: (beat) => <IntervaloFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: el sentido", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Te dan las cantidades iniciales de todas las especies.", caption: "Compara Q con la constante del mismo tipo: Qc con Kc, Qp con Kp.",
        steps: [
          { tex: String.raw`[X] = \dfrac{n_X}{V}`, reason: "Cada gas, a concentración." },
          { tex: String.raw`Q_c = \dfrac{[C]^c [D]^d}{[A]^a [B]^b}`, reason: "Con los valores iniciales." },
          { tex: String.raw`Q < K \Rightarrow \text{hacia productos}`, reason: "Falta producto." },
          { tex: String.raw`Q > K \Rightarrow \text{hacia reactivos}`, reason: "Sobra producto." },
        ],
      }}
      reto={{
        titulo: "Reto: deja la mezcla en equilibrio",
        lead: "H₂ + I₂ ⇌ 2 HI en 1 L, con Kc = 4. Hay 1 mol de H₂ y 1 mol de I₂. Ajusta los moles de HI.",
        caption: "Cada botón pone o quita un mol de HI.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: moles de HI para que Q sea igual a Kc" interactive>
            <T x={240} y={50} size={21} bold>{`[H₂] = 1; [I₂] = 1; [HI] = ${state.n}`}</T>
            <BotonSvg x={140} y={70} w={90} label="Quitar un mol de HI" text="− HI" onPress={() => poner(-1)} />
            <BotonSvg x={250} y={70} w={90} label="Añadir un mol de HI" text="+ HI" onPress={() => poner(1)} />
            <EscalaQK y={180} Q={Q} K={R2.Kc} min={0.1} max={100} qText={`Q = ${Q}`} kText="Kc = 4" />
          </Lienzo>
        ),
      }}
    />
  );
}
