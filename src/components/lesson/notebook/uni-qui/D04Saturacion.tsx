"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { BarrasP, Recipiente, VAPOR, estadoVapor } from "./recipiente";
import { RetoEmbolo } from "./tema4-piezas";
import { EMBOLO as E, LEVEL, R4, checkR4 } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";

/** Química; Tema 4; 4. Grado de saturación. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, E.min, E.max) ? s.V : R4.inicial, checked: s.checked === true };
};

/** Vapor solo en un recipiente; el volumen y la cantidad cambian con el paso. */
function Vaso({ label, V, vapor, texto }: { label: string; V: number; vapor: number; texto: string }) {
  const s = estadoVapor({ V, vapor, pv: 24 });
  return (
    <Lienzo label={label}>
      <Recipiente x={40} y={60} w={150} h={216} nivel={V / 12} vapor={Math.round(vapor / 18)} liquido={s.liquido} vastago={6} />
      <BarrasP x={290} y={70} h={190} max={32} ancho={60} tope={{ i: 0, p: 24, label: "presión de vapor" }} barras={[{ label: "vapor", p: s.pVap, color: VAPOR }]} />
      <T x={320} y={307} size={19} bold>{texto}</T>
    </Lienzo>
  );
}

export default function D04Saturacion() {
  const [state, setState] = useNotebookState("qca4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.V) : null;
  return (
    <Leccion id="qca4-04" title="Grado de saturación" level={LEVEL} dudas={D04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El vapor tiene un tope", eyebrow: "saturación",
          textos: [
            <p key="a">Con poco vapor, se comporta como un gas más y no llega al tope.</p>,
            <Fragment key="b"><p>Si hay más del que cabe, su presión se queda en la de vapor y el resto es líquido. Está saturado.</p></Fragment>,
          ],
          figura: (beat) => <Vaso label="Vapor por debajo del tope y vapor saturado con líquido" V={8} vapor={beat ? 288 : 96} texto={beat ? "saturado" : "no saturado"} />,
        },
        {
          titulo: "Cuánto falta para saturarse", eyebrow: "grado",
          textos: [
            <Fragment key="a"><p>El grado de saturación compara la presión que ejerce el vapor con su tope.</p><Formula tex={String.raw`\varphi = \dfrac{P_{vapor}}{P_v} \cdot 100`} /></Fragment>,
            <p key="b">Saturado es el 100 %. Aquí se duplica el volumen sin líquido: la presión y el grado caen a la mitad.</p>,
          ],
          figura: (beat) => <Vaso label="Al duplicar el volumen la presión del vapor cae a la mitad" V={beat ? 12 : 6} vapor={144} texto={beat ? "grado: 50 %" : "grado: 100 %"} />,
        },
        {
          titulo: "La prueba: ¿cabe todo como gas?", eyebrow: "decidir",
          textos: [
            <Fragment key="a"><p>Supón que todo está en forma de gas y calcula su presión.</p><Formula tex={String.raw`P_{sup} = \dfrac{nRT}{V}`} /></Fragment>,
            <Fragment key="b"><p>Si supera la presión de vapor, es imposible: hay líquido y la presión del vapor es la de vapor. Si no la supera, esa es su presión.</p><Note tone="red">Al expandir un gas sobre agua líquida, parte se evapora. Sigue saturado mientras quede líquido.</Note></Fragment>,
          ],
          figura: (beat) => <Vaso label="El mismo vapor cabe en un volumen grande y no cabe en uno pequeño" V={beat ? 4 : 12} vapor={192} texto={beat ? "no cabe: hay líquido" : "cabe todo: es vapor"} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: saturación", lead: "Conoces los moles de vapor, o su presión antes de cambiar el volumen.", caption: "Primero mira si queda líquido en el recipiente.",
        steps: [
          { tex: String.raw`P_{sup} = \dfrac{nRT}{V}`, reason: "Presión si todo fuera gas." },
          { tex: String.raw`P_{sup} > P_v \Rightarrow P_{vapor} = P_v`, reason: "Saturado: parte es líquido." },
          { tex: String.raw`P_{sup} \le P_v \Rightarrow P_{vapor} = P_{sup}`, reason: "Todo es vapor." },
          { tex: String.raw`\varphi = \dfrac{P_{vapor}}{P_v} \cdot 100`, reason: "Grado de saturación en %." },
        ],
      }}
      reto={{
        titulo: "Reto: justo saturado",
        lead: "Solo hay vapor: 12 mmHg en 12 L. Su presión de vapor es 24 mmHg. Baja el émbolo hasta que justo se sature, sin líquido.",
        caption: "Arrastra el émbolo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoEmbolo label="Reto: volumen en el que el vapor se satura" V={state.V} vapor={R4.k} pv={R4.pv} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
