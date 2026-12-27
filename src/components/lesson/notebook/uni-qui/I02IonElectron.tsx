"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R2, checkR2 } from "./tema9";
import { I02_DOUBTS } from "./tema9-dudas";

/** Química; Tema 9; 2. Ajuste por ion-electrón. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, 1, R2.max) ? s.a : 1, b: enRango(s.b, 1, R2.max) ? s.b : 1, checked: s.checked === true };
};

function Renglones({ label, filas, beat }: { label: string; filas: { rot: string; eq: string }[]; beat: number }) {
  return (
    <Lienzo label={label}>
      {filas.slice(0, beat + 1).map((f, k) => (
        <g key={f.rot}>
          <T x={240} y={32 + k * 76} size={16} color={CAL.muted}>{f.rot}</T>
          <rect x={20} y={42 + k * 76} width={440} height={36} rx={8} fill={k === beat ? CAL.pTint : CAL.card} stroke={CAL.cardBorder} />
          <T x={240} y={67 + k * 76} size={f.eq.length > 55 ? 15 : f.eq.length > 45 ? 17 : 19} bold>{f.eq}</T>
        </g>
      ))}
    </Lienzo>
  );
}

const SEPARAR = [
  { rot: "iónica sin ajustar", eq: "MnO₄⁻ + I⁻ → Mn²⁺ + I_2" },
  { rot: "reducción: Mn baja de +7 a +2", eq: "MnO₄⁻ → Mn²⁺" },
  { rot: "oxidación: I sube de −1 a 0", eq: "I⁻ → I_2" },
];
const AJUSTAR = [
  { rot: "1. los átomos que no son O ni H", eq: "MnO₄⁻ → Mn²⁺" },
  { rot: "2. el oxígeno, con agua", eq: "MnO₄⁻ → Mn²⁺ + 4 H₂O" },
  { rot: "3. el hidrógeno, con H⁺", eq: "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O" },
  { rot: "4. la carga, con electrones", eq: "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O" },
];
const SUMAR = [
  { rot: "reducción, multiplicada por 2", eq: "2 MnO₄⁻ + 16 H⁺ + 10 e⁻ → 2 Mn²⁺ + 8 H₂O" },
  { rot: "oxidación, multiplicada por 5", eq: "10 I⁻ → 5 I_2 + 10 e⁻" },
  { rot: "iónica ajustada", eq: "2 MnO₄⁻ + 16 H⁺ + 10 I⁻ → 2 Mn²⁺ + 5 I_2 + 8 H₂O" },
  { rot: "molecular: vuelven K⁺ y Cl⁻", eq: "2 KMnO_4 + 10 KI + 16 HCl → 2 MnCl_2 + 5 I_2 + 8 H₂O + 12 KCl" },
];

function Electrones({ y, n, color }: { y: number; n: number; color: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={36 + (k % 15) * 28} cy={y + Math.floor(k / 15) * 22} r={8} fill={color} />
      ))}
    </g>
  );
}

export default function I02IonElectron() {
  const [state, setState] = useNotebookState("qca9-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.a, state.b) : null;
  const pon = (campo: "a" | "b", v: number) => setState({ ...state, [campo]: v, checked: false });
  const fila = (campo: "a" | "b", y: number, eq: string, nombre: string, n: number, color: string) => (
    <g>
      <BotonSvg x={20} y={y} w={32} h={30} text="−" label={`Quitar una vez la ${nombre}`} disabled={state[campo] <= 1} onPress={() => pon(campo, state[campo] - 1)} />
      <T x={72} y={y + 23} size={22} bold color={CAL.p}>{state[campo]}</T>
      <BotonSvg x={92} y={y} w={32} h={30} text="+" label={`Poner una vez más la ${nombre}`} disabled={state[campo] >= R2.max} onPress={() => pon(campo, state[campo] + 1)} />
      <T x={138} y={y + 22} size={18} anchor="start">{eq}</T>
      <Electrones y={y + 52} n={n * state[campo]} color={color} />
      <T x={464} y={y + 22} size={18} bold anchor="end" color={color}>{n * state[campo]} e⁻</T>
    </g>
  );
  return (
    <Leccion
      id="qca9-02"
      title="Ajuste por ion-electrón"
      level={LEVEL}
      dudas={I02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos semirreacciones",
          eyebrow: "separar",
          textos: [
            <p key="a">Se escriben los iones que de verdad cambian. Los espectadores se apartan.</p>,
            <p key="b">Una semirreacción para el que se reduce.</p>,
            <p key="c">Y otra para el que se oxida.</p>,
          ],
          figura: (beat) => <Renglones label="La reacción se parte en reducción y oxidación" filas={SEPARAR} beat={beat} />,
        },
        {
          titulo: "Ajustar en medio ácido",
          eyebrow: "cuatro pasos, en orden",
          textos: [
            <p key="a">Primero el manganeso: ya hay uno a cada lado.</p>,
            <p key="b">Faltan 4 oxígenos a la derecha: 4 moléculas de agua.</p>,
            <p key="c">Sobran 8 hidrógenos a la derecha: 8 H<sup>+</sup> a la izquierda.</p>,
            <Fragment key="d">
              <p>La carga es +7 a la izquierda y +2 a la derecha: 5 electrones.</p>
              <Note tone="red">En la reducción los electrones van a la izquierda; en la oxidación, a la derecha.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Renglones label="Ajuste de la reducción del permanganato en cuatro pasos" filas={AJUSTAR} beat={beat} />,
        },
        {
          titulo: "Sumar y volver a molecular",
          eyebrow: "cerrar el ajuste",
          textos: [
            <p key="a">Se multiplica para que haya los mismos electrones: 10.</p>,
            <p key="b">La otra semirreacción:</p>,
            <p key="c">Al sumar, los electrones desaparecen.</p>,
            <p key="d">Se completan las fórmulas y se cuentan los espectadores.</p>,
          ],
          figura: (beat) => <Renglones label="Suma de las semirreacciones y ecuación molecular" filas={SUMAR} beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ion-electrón",
        lead: "Se conocen reactivos y productos; se pide la ecuación ajustada.",
        caption: "Comprueba al final que la carga total es igual a los dos lados.",
        steps: [
          { tex: String.raw`\text{Ox} + n\,e^- \to \text{Red}`, reason: "Se separan las dos semirreacciones en forma iónica." },
          { tex: String.raw`\text{átomos} \to \text{O con H}_2\text{O} \to \text{H con H}^+`, reason: "Primero los átomos distintos de O y H." },
          { tex: String.raw`\text{carga izquierda} = \text{carga derecha}`, reason: "Se iguala añadiendo electrones." },
          { tex: String.raw`a \cdot n_1 = b \cdot n_2`, reason: "Se multiplica cada una y se suman." },
          { tex: String.raw`\text{iónica} \to \text{molecular}`, reason: "Se añaden los iones espectadores a los dos lados." },
        ],
      }}
      reto={{
        titulo: "Reto: iguala los electrones",
        lead: <>El permanganato oxida al Sn<sup>2+</sup> a Sn<sup>4+</sup>. Di cuántas veces hay que tomar cada semirreacción, con los números más pequeños.</>,
        caption: "Cada punto es un electrón.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: igualar los electrones de las dos semirreacciones" interactive>
            {fila("a", 26, "MnO₄⁻ + 5 e⁻ → Mn²⁺ (ganados)", "reducción", R2.ganados, CAL.f)}
            {fila("b", 176, "Sn²⁺ → Sn⁴⁺ + 2 e⁻ (cedidos)", "oxidación", R2.cedidos, CAL.bad)}
          </Lienzo>
        ),
      }}
    />
  );
}
