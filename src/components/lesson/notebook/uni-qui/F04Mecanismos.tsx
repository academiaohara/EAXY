"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Pulsador } from "../uni-inf/hardware";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EXPONENTES, LEVEL, R4, checkR4 } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";
import { Etapas } from "./tema6-piezas";

/** Química; Tema 6; 4. Mecanismos. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R4.inicial[0], b: R4.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.a, 0, 3) && enRango(s.b, 0, 3);
  return { a: ok ? (s.a as number) : 0, b: ok ? (s.b as number) : 0, checked: s.checked === true };
};

function MolecularidadFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Molecularidad de una etapa elemental">
      <Etapas y={50} h={52} filas={[
        { eq: "A → productos", tag: "v = k[A]", color: CAL.f },
        { eq: "A + B → productos", tag: "v = k[A][B]", color: CAL.ok },
        { eq: "2 A → productos", tag: "v = k[A]²", color: CAL.p },
      ].slice(0, beat + 1)} />
      <T x={240} y={272} size={19}>{["unimolecular: una partícula", "bimolecular: chocan dos", "bimolecular: chocan dos iguales"][beat] ?? ""}</T>
    </Lienzo>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Las etapas suman la reacción global">
      <Etapas y={40} filas={[{ eq: "NO₂ + NO₂ → NO₃ + NO" }, { eq: "NO₃ + CO → NO₂ + CO₂" }]} />
      {beat >= 1 && <T x={240} y={190} size={19} color={CAL.bad}>NO₃ y un NO₂ salen a los dos lados: se tachan</T>}
      {beat >= 2 && <Etapas y={220} filas={[{ eq: "NO₂ + CO → NO + CO₂", tag: "global", color: CAL.ok }]} />}
    </Lienzo>
  );
}

function LentaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La etapa lenta fija la ecuación de velocidad">
      <Etapas y={50} h={52} filas={[
        { eq: "NO₂ + NO₂ → NO₃ + NO", tag: beat ? "lenta" : "", color: beat ? CAL.bad : undefined },
        { eq: "NO₃ + CO → NO₂ + CO₂", tag: beat ? "rápida" : "" },
      ]} />
      {beat >= 1 && <T x={240} y={226} size={24} bold>v = k[NO₂]²</T>}
      {beat >= 1 && <T x={240} y={266} size={18}>el CO entra después de la etapa lenta: orden 0</T>}
    </Lienzo>
  );
}

export default function F04Mecanismos() {
  const [state, setState] = useNotebookState("qca6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.a, state.b) : null;
  return (
    <Leccion id="qca6-04" title="Mecanismos de reacción" level={LEVEL} dudas={F04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Etapas elementales", eyebrow: "molecularidad",
          textos: [
            <p key="a">Un mecanismo es la lista de pasos, o etapas elementales, por los que ocurre la reacción.</p>,
            <p key="b">La molecularidad es el número de partículas que reaccionan en una etapa.</p>,
            <Fragment key="c">
              <p>Solo en una etapa elemental los exponentes son los coeficientes.</p>
              <Note tone="red">En una reacción global no vale: hay que medir.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MolecularidadFigure beat={beat} />,
        },
        {
          titulo: "Sumar las etapas", eyebrow: "intermedios",
          textos: [
            <p key="a">Las etapas tienen que sumar la reacción global.</p>,
            <p key="b">Un intermedio se forma en una etapa y se gasta en otra: no aparece en la global.</p>,
            <p key="c">Lo que queda es la reacción que se observa.</p>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "La etapa lenta manda", eyebrow: "velocidad",
          textos: [
            <p key="a">Las etapas no van igual de rápidas.</p>,
            <Fragment key="b">
              <p>La más lenta marca la velocidad de todo: su ecuación es la de la reacción.</p>
              <Formula tex={String.raw`v = v_{lenta}`} />
            </Fragment>,
          ],
          figura: (beat) => <LentaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: un mecanismo", eyebrow: "Cómo se decide; criterio y proceso", lead: "Te dan las etapas y cuál es la lenta.", caption: "Que cumpla las dos condiciones no lo demuestra: solo lo hace posible.",
        steps: [
          { tex: String.raw`\sum \text{etapas} = \text{global}`, reason: "Se suman y se tachan los intermedios." },
          { tex: String.raw`m_{etapa} = \text{partículas que reaccionan}`, reason: "Molecularidad de cada paso." },
          { tex: String.raw`v = k_{lenta}\,[X]^x\,[Y]^y`, reason: "Con los reactivos de la etapa lenta y sus coeficientes." },
          { tex: String.raw`v_{mecanismo} = v_{medida}`, reason: "El mecanismo sirve si predice lo que se mide." },
        ],
      }}
      reto={{
        titulo: "Reto: escribe la ecuación",
        lead: "La primera etapa es la lenta. Pon los órdenes de NO₂ y de CO.",
        caption: "Pulsa cada exponente.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: órdenes a partir del mecanismo" interactive>
            <Etapas y={30} filas={[{ eq: "NO₂ + NO₂ → NO₃ + NO", tag: "lenta", color: CAL.bad }, { eq: "NO₃ + CO → NO₂ + CO₂", tag: "rápida" }]} />
            <T x={130} y={238} size={30} bold>v = k [NO₂]</T>
            <Pulsador x={215} y={185} w={52} h={38} size={22} texto={EXPONENTES[state.a]!} label="Orden de NO₂" ok={result?.ok} onPress={() => setState((s) => ({ ...s, a: (s.a + 1) % 4, checked: false }))} />
            <T x={326} y={238} size={30} bold>[CO]</T>
            <Pulsador x={368} y={185} w={52} h={38} size={22} texto={EXPONENTES[state.b]!} label="Orden de CO" ok={result?.ok} onPress={() => setState((s) => ({ ...s, b: (s.b + 1) % 4, checked: false }))} />
            <T x={240} y={292} size={17}>las fichas moradas son los exponentes</T>
          </Lienzo>
        ),
      }}
    />
  );
}
