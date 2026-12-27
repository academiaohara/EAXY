"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo } from "../uni-myt/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { FIERRO, LEVEL, METALES, checkR6 } from "./tema9";
import { I06_DOUBTS } from "./tema9-dudas";
import { Cuba, Tuberia } from "./tema9-piezas";

/** Química; Tema 9; 6. Electrólisis y corrosión. */

type State = { metal: number; checked: boolean };
const INITIAL: State = { metal: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { metal: enRango(s.metal, 0, METALES.length - 1) ? s.metal : 0, checked: s.checked === true };
};

export default function I06Electrolisis() {
  const [state, setState] = useNotebookState("qca9-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.metal) : null;
  const m = METALES[state.metal]!;
  return (
    <Leccion
      id="qca9-06"
      title="Electrólisis y corrosión"
      level={LEVEL}
      dudas={I06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Forzar la reacción",
          eyebrow: "con una fuente",
          textos: [
            <p key="a">Una fuente obliga a ocurrir una reacción que no es espontánea.</p>,
            <p key="b">En el <strong>ánodo</strong> se oxida (ahora es el polo +) y en el <strong>cátodo</strong> se reduce (polo −).</p>,
            <p key="c">Los aniones van al ánodo y los cationes al cátodo: sale Cl₂ a un lado y se deposita Cu al otro.</p>,
          ],
          figura: (beat) => (
            <Lienzo label="Electrólisis de cloruro de cobre: cloro en el ánodo y cobre en el cátodo">
              <Cuba disolucion="CuCl_2 en agua" anodo="sale Cl_2" catodo="se deposita Cu" beat={beat} />
            </Lienzo>
          ),
        },
        {
          titulo: "En agua compite el agua",
          eyebrow: "el caso del NaCl",
          textos: [
            <p key="a">En una disolución de NaCl hay Na<sup>+</sup>, Cl<sup>−</sup> y también agua.</p>,
            <p key="b">Reducir el agua es mucho más fácil que reducir Na<sup>+</sup> (−2,71 V).</p>,
            <Fragment key="c">
              <p>Sale H₂ en el cátodo (y queda NaOH), y Cl₂ en el ánodo.</p>
              <Note tone="red">El sodio nunca sale en el ánodo; y en agua, tampoco en el cátodo.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Lienzo label="Electrólisis de cloruro de sodio en agua: cloro en el ánodo e hidrógeno en el cátodo">
              <Cuba disolucion="NaCl en agua" anodo="sale Cl_2" catodo="sale H_2 (no Na)" beat={beat} />
            </Lienzo>
          ),
        },
        {
          titulo: "Corrosión y protección",
          eyebrow: "metal de sacrificio",
          textos: [
            <p key="a">El hierro húmedo se oxida (E° = −0,44 V). Se le une un metal con E° menor.</p>,
            <Fragment key="b">
              <p>Ese metal se oxida en su lugar y el hierro queda de cátodo: es el metal de sacrificio.</p>
              <Note>El oro no se corroe al aire: su E° es muy alto (+1,50 V).</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Lienzo label="Tubería de hierro protegida con un bloque de cinc">
              <Tuberia metal="Zn" color="#a1a1aa" protege beat={beat} />
            </Lienzo>
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: qué sale y qué protege",
        lead: "Se conocen las especies presentes y sus potenciales.",
        caption: "En agua, compara siempre con la reducción y la oxidación del agua.",
        steps: [
          { tex: String.raw`\text{cátodo: la reducción de mayor } E^\circ`, reason: "Entre los cationes y el agua." },
          { tex: String.raw`\text{ánodo: la oxidación más fácil}`, reason: "En la práctica, con cloruros sale Cl₂." },
          { tex: String.raw`V_{\text{fuente}} \gt |E_{\text{celda}}|`, reason: "Tensión mínima que hay que aplicar." },
          { tex: String.raw`E^\circ_{\text{sacrificio}} \lt E^\circ_{\text{Fe}}`, reason: "Condición para que proteja al hierro." },
        ],
      }}
      reto={{
        titulo: "Reto: protege la tubería",
        lead: `El hierro tiene E° = ${String(FIERRO).replace(".", ",").replace("-", "−")} V. Elige un bloque que se oxide en su lugar.`,
        caption: `Pulsa el bloque para cambiar de metal. Puesto ahora: ${m.sym}; E° = ${m.e > 0 ? "+" : "−"}${Math.abs(m.e).toFixed(2).replace(".", ",")} V.`,
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: elegir el metal que protege la tubería" interactive>
            <Tuberia metal={m.sym} color={m.color} protege={m.e < FIERRO} beat={result ? 1 : 0} />
            <g {...pulsable(`Cambiar metal; ahora ${m.sym}`, () => setState({ metal: (state.metal + 1) % METALES.length, checked: false }))}>
              <rect x={348} y={136} width={84} height={120} rx={10} fill="transparent" stroke="#7c3aed" strokeWidth={2} strokeDasharray="6 4" />
            </g>
          </Lienzo>
        ),
      }}
    />
  );
}
