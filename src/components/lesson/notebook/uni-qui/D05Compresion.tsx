"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { BarrasP, GAS, Recipiente, VAPOR, estadoVapor } from "./recipiente";
import { RetoEmbolo } from "./tema4-piezas";
import { EMBOLO as E, LEVEL, R5, checkR5 } from "./tema4";
import { D05_DOUBTS } from "./tema4-dudas";

/** Química; Tema 4; 5. Comprimir una mezcla con vapor. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, E.min, E.max) ? s.V : R5.inicial, checked: s.checked === true };
};

function Mezcla({ label, V, texto }: { label: string; V: number; texto: string }) {
  const s = estadoVapor({ V, gas: 480, vapor: 192, pv: 32 });
  return (
    <Lienzo label={label}>
      <Recipiente x={30} y={60} w={150} h={216} nivel={V / 12} gas={10} vapor={8} liquido={s.liquido} vastago={6} />
      <BarrasP x={260} y={70} h={190} max={170} ancho={56} hueco={40} tope={{ i: 1, p: 32, label: "tope" }} barras={[
        { label: "aire", p: s.pGas, color: GAS },
        { label: "vapor", p: s.pVap, color: VAPOR },
      ]} />
      <T x={336} y={307} size={19} bold>{texto}</T>
    </Lienzo>
  );
}

export default function D05Compresion() {
  const [state, setState] = useNotebookState("qca4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.V) : null;
  return (
    <Leccion id="qca4-05" title="Comprimir una mezcla con vapor" level={LEVEL} dudas={D05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Uno sube y el otro se para", eyebrow: "compresión",
          textos: [
            <p key="a">Aire con vapor sin saturar, en un volumen grande.</p>,
            <p key="b">Al reducir a la mitad, las dos presiones se duplican. El vapor llega justo a su tope.</p>,
            <Fragment key="c"><p>Si sigues, el aire sube; el vapor se queda en el tope y el que sobra condensa.</p><Formula tex={String.raw`P_T = P_{aire} + P_v`} /></Fragment>,
          ],
          figura: (beat) => <Mezcla label="Al comprimir sube la presión del aire y el vapor se detiene en el tope" V={[12, 6, 3][beat] ?? 3} texto={["sin saturar", "justo saturado", "hay líquido"][beat] ?? "hay líquido"} />,
        },
        {
          titulo: "El gas seco no cambia de moles", eyebrow: "puente",
          textos: [
            <p key="a">El gas que no condensa es el mismo antes y después.</p>,
            <Fragment key="b"><p>Por eso es el que enlaza los dos estados: con él sale el volumen que no conoces.</p><Formula tex={String.raw`\dfrac{P_{1}V_1}{T_1} = \dfrac{P_{2}V_2}{T_2}`} /><Note tone="red">P<sub>1</sub> y P<sub>2</sub> son las del gas seco, no las totales.</Note></Fragment>,
          ],
          figura: (beat) => <Mezcla label="El aire es el mismo en los dos estados" V={beat ? 3 : 12} texto={beat ? "estado 2" : "estado 1"} />,
        },
        {
          titulo: "Cuánto líquido aparece", eyebrow: "balance",
          textos: [
            <p key="a">Calcula los moles de vapor que había al principio.</p>,
            <Fragment key="b"><p>Resta los que caben al final en el volumen nuevo. La diferencia es líquido.</p><Formula tex={String.raw`n_{liq} = n_1 - \dfrac{P_v V_2}{RT_2}`} /></Fragment>,
          ],
          figura: (beat) => <Mezcla label="El vapor que no cabe pasa a líquido" V={beat ? 3 : 12} texto={beat ? "la mitad condensa" : "todo es vapor"} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: condensación", lead: "Mezcla inicial conocida; se comprime y queda saturada.", caption: "Demuestra que condensa comparando antes de restar.",
        steps: [
          { tex: String.raw`P_{gas} = P_T - P_{vapor}`, reason: "El gas seco, en cada estado; en el final, saturado, el vapor está en su tope." },
          { tex: String.raw`V_1 = \dfrac{P_{gas,2}V_2 T_1}{P_{gas,1}T_2}`, reason: "El gas seco enlaza los estados." },
          { tex: String.raw`n_1 = \dfrac{P_{vapor,1}V_1}{RT_1} > \dfrac{P_{v,2}V_2}{RT_2} = n_2`, reason: "Hay más vapor del que cabe: condensa." },
          { tex: String.raw`m_{liq} = (n_1 - n_2)M`, reason: "Masa de líquido formada." },
        ],
      }}
      reto={{
        titulo: "Reto: condensa la mitad",
        lead: "El vapor ejerce 16 mmHg en 12 L y su presión de vapor es 32 mmHg. Comprime hasta que la mitad del vapor sea líquido.",
        caption: "Arrastra el émbolo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoEmbolo label="Reto: volumen en el que condensa la mitad del vapor" V={state.V} gas={R5.kGas} vapor={R5.kVap} pv={R5.pv} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
