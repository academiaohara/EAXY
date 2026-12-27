"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { GAS, Recipiente } from "./recipiente";
import { EMBOLO as E, LEVEL, R1, checkR1 } from "./tema4";
import { D01_DOUBTS } from "./tema4-dudas";

/** Química; Tema 4; 1. Gas ideal y densidad. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R1.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, E.min, E.max) ? s.V : R1.inicial, checked: s.checked === true };
};

function EcuacionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Gas en un recipiente con émbolo y las cuatro magnitudes de la ecuación">
      <Recipiente x={50} y={60} w={160} h={220} nivel={0.7} gas={14} />
      <T x={260} y={70} size={20} bold color={GAS} anchor="start">n: moles de gas</T>
      <T x={260} y={115} size={20} bold anchor="start">V: volumen, en L</T>
      <T x={260} y={160} size={20} bold anchor="start">P: presión, en atm</T>
      <T x={260} y={205} size={20} bold color={CAL.bad} anchor="start">T: en kelvin</T>
      {beat >= 1 && <T x={260} y={260} size={22} bold color={CAL.f} anchor="start">K = °C + 273</T>}
      {beat >= 1 && <T x={260} y={292} size={19} bold color={CAL.f} anchor="start">760 mmHg = 1 atm</T>}
    </Lienzo>
  );
}

function EstadosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El mismo gas en dos estados: más comprimido y más caliente">
      <Recipiente x={50} y={60} w={130} h={180} nivel={0.8} gas={12} />
      <T x={115} y={272} size={19} bold>estado 1</T>
      <T x={115} y={298} size={18}>P_1, V_1, T_1</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={200} y1={170} x2={274} y2={170} color={CAL.ink} width={4} />
          <Recipiente x={300} y={60} w={130} h={180} nivel={0.4} gas={12} />
          <T x={365} y={272} size={19} bold>estado 2</T>
          <T x={365} y={298} size={18}>P_2, V_2, T_2</T>
          <T x={237} y={148} size={18} bold color={GAS}>mismo n</T>
        </>
      )}
    </Lienzo>
  );
}

function RealFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Moléculas muy separadas, comportamiento ideal, frente a moléculas apretadas, comportamiento real">
      <Recipiente x={60} y={60} w={140} h={190} nivel={0.95} gas={6} embolo={false} />
      <T x={130} y={280} size={20} bold color={CAL.ok}>casi ideal</T>
      <T x={130} y={306} size={17}>P baja y T alta</T>
      {beat >= 1 && (
        <>
          <Recipiente x={280} y={60} w={140} h={190} nivel={0.4} gas={24} embolo={false} />
          <T x={350} y={280} size={20} bold color={CAL.bad}>se desvía</T>
          <T x={350} y={306} size={17}>P alta o T baja</T>
        </>
      )}
    </Lienzo>
  );
}

export default function D01GasIdeal() {
  const [state, setState] = useNotebookState("qca4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.V) : null;
  const paso = E.h / E.max;
  const top = E.y + E.h - state.V * paso;
  return (
    <Leccion id="qca4-01" title="Gas ideal y densidad" level={LEVEL} dudas={D01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una ecuación para los gases", eyebrow: "gas ideal",
          textos: [
            <Fragment key="a"><p>Las cuatro magnitudes de un gas están ligadas. Si conoces tres, sale la cuarta.</p><Formula tex={String.raw`PV = nRT`} /></Fragment>,
            <Fragment key="b"><p>Con R = 0,082 atm·L/(mol·K), las unidades son obligatorias: atm, litros y kelvin.</p><Note tone="red">Antes de sustituir, pasa los mmHg a atm y los °C a K.</Note></Fragment>,
          ],
          figura: (beat) => <EcuacionFigure beat={beat} />,
        },
        {
          titulo: "El mismo gas en dos estados", eyebrow: "comparar",
          textos: [
            <p key="a">Si no entra ni sale gas, n no cambia.</p>,
            <Fragment key="b"><p>Entonces este cociente vale lo mismo antes y después. Lo que sea constante se tacha.</p><Formula tex={String.raw`\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`} /></Fragment>,
          ],
          figura: (beat) => <EstadosFigure beat={beat} />,
        },
        {
          titulo: "Densidad y masa molar", eyebrow: "y gas real",
          textos: [
            <Fragment key="a"><p>Con n = m/M y d = m/V, la ecuación da la densidad. Sirve para hallar M.</p><Formula tex={String.raw`d = \dfrac{PM}{RT}`} /></Fragment>,
            <p key="b">El modelo supone moléculas sin tamaño y sin atracciones. Falla si están apretadas o se mueven despacio: a presión alta o temperatura baja.</p>,
          ],
          figura: (beat) => <RealFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: gas ideal", lead: "Elige la forma según lo que te den y lo que te pidan.", caption: "Temperatura siempre en kelvin.",
        steps: [
          { tex: String.raw`PV = nRT`, reason: "Un solo estado: despeja la incógnita." },
          { tex: String.raw`\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`, reason: "Dos estados del mismo gas." },
          { tex: String.raw`M = \dfrac{mRT}{PV}`, reason: "Masa molar a partir de la masa de una muestra." },
          { tex: String.raw`d = \dfrac{PM}{RT}`, reason: "Densidad en g/L, con M en g/mol." },
        ],
      }}
      reto={{
        titulo: "Reto: calentar sin cambiar la presión",
        lead: "El gas ocupa 6 L a 300 K. Se calienta hasta 450 K a presión constante. Deja el émbolo en el volumen final.",
        caption: "Arrastra el émbolo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: volumen final del gas calentado" interactive>
            <Recipiente {...E} nivel={state.V / E.max} gas={10} vastago={6} />
            <DraggablePoint x={E.x + E.w / 2} y={top - 6} step={paso} label={`Volumen del gas: ${state.V} litros`} hitArea={{ x: E.x, y: top - 24, width: E.w, height: 30 }}
              color={result?.ok ? CAL.ok : CAL.p}
              onMove={(_, y) => setState({ V: Math.max(E.min, Math.min(E.max, Math.round((E.y + E.h - y - 6) / paso))), checked: false })} />
            <T x={E.x + E.w / 2} y={305} size={20} bold>{`V = ${state.V} L`}</T>
            <T x={250} y={110} size={20} bold anchor="start">antes: 6 L; 300 K</T>
            <T x={250} y={150} size={20} bold color={CAL.bad} anchor="start">después: 450 K</T>
            <T x={250} y={190} size={20} bold anchor="start">P: la misma</T>
          </Lienzo>
        ),
      }}
    />
  );
}
