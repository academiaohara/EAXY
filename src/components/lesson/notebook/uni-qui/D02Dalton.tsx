"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { BarrasP, GAS, Recipiente, VAPOR } from "./recipiente";
import { LEVEL, R2, checkR2 } from "./tema4";
import { D02_DOUBTS } from "./tema4-dudas";

/** Química; Tema 4; 2. Mezclas: ley de Dalton. */

type State = { nB: number; checked: boolean };
const INITIAL: State = { nB: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { nB: enRango(s.nB, R2.min, R2.max) ? s.nB : R2.inicial, checked: s.checked === true };
};

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos gases en el mismo recipiente y sus presiones parciales">
      <Recipiente x={30} y={60} w={150} h={210} nivel={0.8} gas={6} vapor={beat >= 1 ? 9 : 0} embolo={false} />
      <BarrasP x={230} y={60} h={210} max={5.5} barras={[
        { label: "A", p: 2, color: GAS, valor: "P_A" },
        { label: "B", p: beat >= 1 ? 3 : 0, color: VAPOR, valor: beat >= 1 ? "P_B" : undefined },
        { label: "total", p: beat >= 1 ? 5 : 2, color: CAL.f, valor: "P_T" },
      ]} />
    </Lienzo>
  );
}

function FraccionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Barra repartida según los moles de cada gas">
      <T x={240} y={50} size={20} bold>2 mol de A y 6 mol de B</T>
      {Array.from({ length: 8 }, (_, k) => (
        <rect key={k} x={40 + k * 50} y={80} width={50} height={60} fill={k < 2 ? GAS : VAPOR} stroke="#fff" strokeWidth={2} />
      ))}
      <T x={90} y={170} size={20} bold color={GAS}>x_A = 2/8</T>
      <T x={290} y={170} size={20} bold color={VAPOR}>x_B = 6/8</T>
      {beat >= 1 && (
        <>
          <T x={240} y={230} size={20}>Es también la parte de la presión</T>
          <T x={240} y={262} size={20}>y la parte del volumen de cada gas.</T>
        </>
      )}
    </Lienzo>
  );
}

function LlaveFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos recipientes unidos por una llave">
      <rect x={46} y={110} width={130} height={110} rx={10} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.4} />
      <rect x={264} y={80} width={170} height={140} rx={10} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.4} />
      <rect x={176} y={158} width={88} height={14} fill={beat ? "#f1f5f9" : "#94a3b8"} stroke={CAL.axis} strokeWidth={1.6} />
      {[[70, 135], [130, 150], [95, 190], [150, 200]].map(([x, y], k) => <circle key={k} cx={beat && k % 2 ? x! + 210 : x} cy={y} r={6} fill={GAS} />)}
      {[[290, 110], [350, 130], [400, 180], [310, 190], [380, 100], [345, 195]].map(([x, y], k) => <circle key={k} cx={beat && k % 3 === 0 ? x! - 210 : x} cy={y} r={6} fill="#fff" stroke={VAPOR} strokeWidth={3} />)}
      <T x={220} y={145} size={17} bold>{beat ? "abierta" : "cerrada"}</T>
      <T x={111} y={250} size={20} bold>V_1</T>
      <T x={349} y={250} size={20} bold>V_2</T>
      {beat >= 1 && <T x={240} y={295} size={20} bold color={CAL.f}>cada gas ocupa V_1 + V_2</T>}
    </Lienzo>
  );
}

export default function D02Dalton() {
  const [state, setState] = useNotebookState("qca4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.nB) : null;
  const poner = (d: number) => setState((s) => ({ nB: Math.max(R2.min, Math.min(R2.max, s.nB + d)), checked: false }));
  return (
    <Leccion id="qca4-02" title="Mezclas: ley de Dalton" level={LEVEL} dudas={D02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cada gas empuja por su cuenta", eyebrow: "presión parcial",
          textos: [
            <p key="a">La presión parcial de A es la que tendría si estuviera solo en ese recipiente, a la misma temperatura.</p>,
            <Fragment key="b"><p>Al meter B, A no se entera. Las presiones se suman.</p><Formula tex={String.raw`P_T = P_A + P_B`} /></Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "La fracción molar reparte", eyebrow: "composición",
          textos: [
            <Fragment key="a"><p>La fracción molar es la parte de los moles que es de un gas. Todas suman 1.</p><Formula tex={String.raw`x_A = \dfrac{n_A}{n_T}`} /></Fragment>,
            <Fragment key="b"><Formula tex={String.raw`P_A = x_A P_T`} /><p>El porcentaje en volumen es 100 veces la fracción molar.</p><Note tone="red">El porcentaje en masa es otra cosa: se hace con gramos.</Note></Fragment>,
          ],
          figura: (beat) => <FraccionFigure beat={beat} />,
        },
        {
          titulo: "Abrir la llave", eyebrow: "unir recipientes",
          textos: [
            <p key="a">Dos gases separados, cada uno con su presión y su volumen.</p>,
            <Fragment key="b"><p>Al abrir, cada gas se reparte por todo el volumen. A temperatura constante:</p><Formula tex={String.raw`P_A' = \dfrac{P_A V_1}{V_1 + V_2}`} /></Fragment>,
          ],
          figura: (beat) => <LlaveFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una mezcla", lead: "Te dan las masas, el volumen y la temperatura.", caption: "Comprueba que las fracciones molares suman 1.",
        steps: [
          { tex: String.raw`n_i = \dfrac{m_i}{M_i}`, reason: "Cada masa se pasa a moles." },
          { tex: String.raw`P_i = \dfrac{n_i RT}{V}`, reason: "Cada gas ocupa todo el volumen." },
          { tex: String.raw`P_T = \sum P_i`, reason: "La total es la suma." },
          { tex: String.raw`x_i = \dfrac{n_i}{n_T} = \dfrac{P_i}{P_T}`, reason: "Composición en fracción molar." },
        ],
      }}
      reto={{
        titulo: "Reto: deja a A en un cuarto",
        lead: "Hay 2 mol de A. Añade B hasta que la fracción molar de A sea 0,25.",
        caption: "Usa los botones: cada círculo es un mol.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: moles de B para que la fracción molar de A sea 0,25" interactive>
            <Recipiente x={50} y={50} w={170} h={220} nivel={0.9} gas={R2.nA} vapor={state.nB} embolo={false} />
            <T x={260} y={90} size={20} bold color={GAS} anchor="start">A: 2 mol</T>
            <T x={260} y={130} size={20} bold color={VAPOR} anchor="start">{`B: ${state.nB} mol`}</T>
            <BotonSvg x={260} y={160} w={90} label="Quitar un mol de B" text="− B" onPress={() => poner(-1)} />
            <BotonSvg x={365} y={160} w={90} label="Añadir un mol de B" text="+ B" onPress={() => poner(1)} />
          </Lienzo>
        ),
      }}
    />
  );
}
