"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { PilaSvg, type Flujo } from "./pila";
import { LEVEL, checkR3 } from "./tema9";
import { I03_DOUBTS } from "./tema9-dudas";

/** Química; Tema 9; 3. La pila. */

type State = { flujo: Flujo; aniones: Flujo; checked: boolean };
const INITIAL: State = { flujo: 0, aniones: 0, checked: false };
const sentido = (v: unknown): v is Flujo => v === 0 || v === 1 || v === -1;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return sentido(s.flujo) && sentido(s.aniones) ? { flujo: s.flujo, aniones: s.aniones, checked: s.checked === true } : INITIAL;
};
const siguiente = (v: Flujo): Flujo => (v === 1 ? -1 : 1);

const ZN = { metal: "Zn", color: "#a1a1aa", especies: "Zn²⁺ 1 M" };
const CU = { metal: "Cu", color: "#d97706", especies: "Cu²⁺ 1 M" };
const CU_A = { metal: "Cu", color: "#d97706", especies: "Cu²⁺" };
const PT = { metal: "Pt", inerte: true, color: "#e2e8f0", especies: "Fe³⁺ y Fe²⁺" };

const NOTACION = [
  { x: 74, t: "Zn", pie: "electrodo" },
  { x: 160, t: "Zn²⁺", pie: "disolución" },
  { x: 320, t: "Cu²⁺", pie: "disolución" },
  { x: 406, t: "Cu", pie: "electrodo" },
];

function NotacionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Notación de la pila: ánodo a la izquierda, puente salino y cátodo a la derecha">
      {NOTACION.map((s) => (
        <g key={s.t}>
          <T x={s.x} y={160} size={28} bold>{s.t}</T>
          <T x={s.x} y={198} size={15} color={CAL.muted}>{s.pie}</T>
        </g>
      ))}
      {[115, 365].map((x) => (
        <path key={x} d={`M ${x} 132 V 172`} stroke={CAL.ink} strokeWidth={3} />
      ))}
      <path d="M 235 120 V 184 M 245 120 V 184" stroke={CAL.g} strokeWidth={3} />
      <T x={240} y={222} size={16} color={CAL.g}>puente</T>
      {beat >= 1 && (
        <g>
          <path d="M 56 100 V 86 H 194 V 100" fill="none" stroke={CAL.bad} strokeWidth={2.4} />
          <T x={125} y={70} size={19} bold color={CAL.bad}>ánodo</T>
          <path d="M 286 100 V 86 H 424 V 100" fill="none" stroke={CAL.f} strokeWidth={2.4} />
          <T x={355} y={70} size={19} bold color={CAL.f}>cátodo</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function I03Pila() {
  const [state, setState] = useNotebookState("qca9-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.flujo, state.aniones) : null;
  return (
    <Leccion
      id="qca9-03"
      title="La pila"
      level={LEVEL}
      dudas={I03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Separar para sacar corriente",
          eyebrow: "dos vasos",
          textos: [
            <p key="a">Cada semirreacción en un vaso. Los une un hilo (con voltímetro) y un puente salino.</p>,
            <p key="b">El cinc se oxida en el <strong>ánodo</strong> y manda electrones por el hilo al <strong>cátodo</strong>, donde se reduce el Cu<sup>2+</sup>.</p>,
            <p key="c">Por el puente, los aniones van hacia el ánodo y los cationes hacia el cátodo.</p>,
          ],
          figura: (beat) => (
            <Lienzo label="Pila de cinc y cobre: electrones por el hilo e iones por el puente">
              <PilaSvg izq={ZN} der={CU} flujo={beat >= 1 ? 1 : 0} iones={beat >= 2} />
            </Lienzo>
          ),
        },
        {
          titulo: "Electrodo inerte",
          eyebrow: "cuando no hay metal",
          textos: [
            <p key="a">En el par Fe<sup>3+</sup>/Fe<sup>2+</sup> todo está disuelto: no hay de dónde enganchar el hilo.</p>,
            <p key="b">Se mete una lámina de platino. Conduce los electrones y no reacciona. Aquí el Cu es el ánodo.</p>,
          ],
          figura: (beat) => (
            <Lienzo label="Pila con electrodo inerte de platino en el cátodo">
              <PilaSvg izq={CU_A} der={PT} flujo={beat >= 1 ? 1 : 0} />
            </Lienzo>
          ),
        },
        {
          titulo: "La notación",
          eyebrow: "la pila en un renglón",
          textos: [
            <p key="a">Se escribe de un electrodo a otro: <code>|</code> separa fases y <code>‖</code> es el puente.</p>,
            <Fragment key="b">
              <p>El ánodo va siempre a la izquierda. Con electrodo inerte, el Pt se escribe en el extremo.</p>
              <Formula tex={String.raw`\text{Cu} \mid \text{Cu}^{2+} \parallel \text{Fe}^{3+}, \text{Fe}^{2+} \mid \text{Pt}`} />
              <Note tone="red">El examen pide el dibujo o la notación: pon el Pt si no hay metal.</Note>
            </Fragment>,
          ],
          figura: (beat) => <NotacionFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: montar la pila",
        lead: "Se conocen dos potenciales de reducción; se pide ánodo, cátodo, reacción y notación.",
        caption: "En el ánodo la semirreacción se escribe al revés de como viene en la tabla.",
        steps: [
          { tex: String.raw`E^\circ_{\text{cátodo}} \gt E^\circ_{\text{ánodo}}`, reason: "El de mayor potencial se reduce." },
          { tex: String.raw`\text{ánodo: Red} \to \text{Ox} + n\,e^-`, reason: "Oxidación: es el polo negativo." },
          { tex: String.raw`\text{cátodo: Ox} + n\,e^- \to \text{Red}`, reason: "Reducción: es el polo positivo." },
          { tex: String.raw`\text{global} = \text{ánodo} + \text{cátodo}`, reason: "Igualando antes los electrones." },
          { tex: String.raw`\text{ánodo} \parallel \text{cátodo}`, reason: "Notación, con Pt donde no haya metal." },
        ],
      }}
      reto={{
        titulo: "Reto: pon en marcha la pila",
        lead: "Plata (E° = +0,80 V) a la izquierda y magnesio (E° = −2,37 V) a la derecha.",
        caption: "Pulsa el hilo para dar sentido a los electrones y el puente para mover los aniones.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: sentido de los electrones y de los aniones" interactive>
            <PilaSvg
              izq={{ metal: "Ag", color: "#cbd5e1", especies: "Ag⁺ 1 M" }}
              der={{ metal: "Mg", color: "#94a3b8", especies: "Mg²⁺ 1 M" }}
              flujo={state.flujo}
              aniones={state.aniones}
              iones
              roles={false}
              onFlujo={() => setState({ ...state, flujo: siguiente(state.flujo), checked: false })}
              onAniones={() => setState({ ...state, aniones: siguiente(state.aniones), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
