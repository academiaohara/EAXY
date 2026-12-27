"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, checkR3, type Sentido } from "./tema5";
import { Niveles } from "./tema5-piezas";
import { E03_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 3. Entalpías de formación y ley de Hess. */

type State = { a: Sentido; b: Sentido; checked: boolean };
const INITIAL: State = { a: -1, b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: s.a === 1 ? 1 : -1, b: s.b === -1 ? -1 : 1, checked: s.checked === true };
};

function FormacionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Reacción de formación desde los elementos">
      <Niveles
        niveles={[
          { x: 90, y: 80, w: 300, texto: "C(s) + O₂(g); elementos" },
          ...(beat >= 1 ? [{ x: 90, y: 240, w: 300, texto: "CO₂(g); 1 mol", color: CAL.ok }] : []),
        ]}
        flechas={beat >= 1 ? [{ x: 240, y1: 84, y2: 212, texto: "ΔH_f", color: CAL.bad }] : []}
      />
      <T x={240} y={296} size={17} color={CAL.muted}>los elementos en su forma estable valen cero</T>
    </Lienzo>
  );
}

function BalanceFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Entalpía de reacción a partir de las de formación">
      <Niveles
        niveles={[
          { x: 140, y: 280, w: 250, texto: "elementos", color: CAL.muted },
          { x: 60, y: 90, w: 160, texto: "reactivos", color: CAL.f },
          { x: 300, y: 180, w: 160, texto: "productos", color: CAL.ok },
        ]}
        flechas={[
          { x: 160, y1: 276, y2: 96, texto: "Σ reac.", color: CAL.f, lado: "end" },
          { x: 350, y1: 276, y2: 186, texto: "Σ prod.", color: CAL.ok },
          ...(beat >= 1 ? [{ x: 260, y1: 90, y2: 180, texto: "ΔH", color: CAL.bad }] : []),
        ]}
      />
    </Lienzo>
  );
}

function HessFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Ley de Hess: dos caminos entre los mismos estados">
      <Niveles
        niveles={[
          { x: 60, y: 60, w: 160, texto: "A" },
          { x: 300, y: 150, w: 140, texto: "B", color: CAL.muted },
          { x: 60, y: 260, w: 380, texto: "C", color: CAL.ok },
        ]}
        flechas={[
          { x: 100, y1: 64, y2: 256, texto: "ΔH", color: CAL.bad },
          ...(beat >= 1 ? [{ x: 200, y1: 64, y2: 146, texto: "ΔH₁", color: CAL.p }, { x: 370, y1: 154, y2: 230, texto: "ΔH₂", color: CAL.p }] : []),
        ]}
      />
      {beat >= 1 && <T x={240} y={302} size={20} bold>ΔH = ΔH₁ + ΔH₂</T>}
    </Lienzo>
  );
}

export default function E03Hess() {
  const [state, setState] = useNotebookState("qca5-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.a, state.b) : null;
  const r1 = state.a === 1 ? "C + O₂ → CO₂" : "CO₂ → C + O₂";
  const r2 = state.b === 1 ? "CO + ½ O₂ → CO₂" : "CO₂ → CO + ½ O₂";
  const h1 = state.a === 1 ? "−393,5 kJ" : "+393,5 kJ";
  const h2 = state.b === 1 ? "−283,0 kJ" : "+283,0 kJ";
  return (
    <Leccion id="qca5-03" title="Entalpías de formación y Hess" level={LEVEL} dudas={E03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Formación", eyebrow: "desde los elementos",
          textos: [
            <p key="a">La variación de entalpía, ΔH, es el calor a presión constante. Se parte de los elementos en su forma estable.</p>,
            <Fragment key="b"><p>La entalpía de formación es la de la reacción que da 1 mol de compuesto desde sus elementos.</p><Note tone="red">No se parte de iones ni de otros compuestos, y se forma un solo mol.</Note></Fragment>,
          ],
          figura: (beat) => <FormacionFigure beat={beat} />,
        },
        {
          titulo: "ΔH de una reacción", eyebrow: "tablas",
          textos: [
            <p key="a">Con las formaciones de la tabla se conoce la altura de cada lado.</p>,
            <Fragment key="b"><p>La entalpía de reacción es la diferencia.</p><Formula tex={String.raw`\begin{aligned} \Delta H &= \sum \nu \Delta H_f (\text{prod}) \\ &- \sum \nu \Delta H_f (\text{reac}) \end{aligned}`} /><p>Negativa: exotérmica. Positiva: endotérmica.</p></Fragment>,
          ],
          figura: (beat) => <BalanceFigure beat={beat} />,
        },
        {
          titulo: "Ley de Hess", eyebrow: "sumar reacciones",
          textos: [
            <p key="a">La entalpía solo depende del principio y del final, no del camino.</p>,
            <p key="b">Por eso las reacciones se suman. Si inviertes una, cambia el signo de ΔH; si la multiplicas, ΔH también.</p>,
          ],
          figura: (beat) => <HessFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ΔH y formaciones", lead: "Ajusta primero la reacción.", caption: "Para despejar una formación, escribe la suma completa y deja la incógnita.",
        steps: [
          { tex: String.raw`\Delta H = \sum \nu \Delta H_f (\text{prod}) - \sum \nu \Delta H_f (\text{reac})`, reason: "Cada sustancia con su coeficiente." },
          { tex: String.raw`\Delta H_f (\text{elemento}) = 0`, reason: "En su forma estable." },
          { tex: String.raw`\Delta H (\text{inversa}) = -\Delta H`, reason: "Al dar la vuelta a una reacción." },
          { tex: String.raw`q = n \Delta H`, reason: "Calor de la cantidad que de verdad reacciona." },
        ],
      }}
      reto={{
        titulo: "Reto: construye la reacción",
        lead: "Quieres C + ½ O₂ → CO a partir de las combustiones del C y del CO.",
        caption: "Da la vuelta a las reacciones hasta que la suma sea la que buscas.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: ley de Hess" interactive>
            {[[40, r1, h1], [130, r2, h2]].map(([y, r, h]) => (
              <g key={String(y)}>
                <rect x={16} y={Number(y)} width={340} height={68} rx={10} fill={CAL.card} stroke={CAL.cardBorder} strokeWidth={2} />
                <T x={186} y={Number(y) + 30} size={20} bold>{r}</T>
                <T x={186} y={Number(y) + 56} size={18} color={CAL.bad}>ΔH = {h}</T>
              </g>
            ))}
            <BotonSvg x={368} y={56} w={100} h={36} label={`Invertir la primera: ${r1}`} text="invertir" onPress={() => setState((s) => ({ ...s, a: s.a === 1 ? -1 : 1, checked: false }))} />
            <BotonSvg x={368} y={146} w={100} h={36} label={`Invertir la segunda: ${r2}`} text="invertir" onPress={() => setState((s) => ({ ...s, b: s.b === 1 ? -1 : 1, checked: false }))} />
            <T x={240} y={244} size={17} color={CAL.muted}>Al sumar, el CO₂ que está en lados contrarios se tacha.</T>
            <T x={240} y={286} size={21} bold>Objetivo: C + ½ O₂ → CO</T>
          </Lienzo>
        ),
      }}
    />
  );
}
