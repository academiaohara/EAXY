"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Cuerpo, Vaso } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Linea, PuntoPx } from "./escenas";
import { E05_DOUBTS } from "./tema5-dudas";
import { LEVEL, R5, checkR5 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 5. Mezclas y temperatura de equilibrio. */

type State = { m: number; checked: boolean };
const INITIAL: State = { m: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { m: enRango(s.m, R5.min, R5.max, R5.step) ? s.m : R5.initial, checked: s.checked === true };
};

function BalanceFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="En un recipiente aislado, el calor que cede el cuerpo caliente lo gana el frío">
      <Vaso x={90} y={70} w={300} h={190} nivel={0.8} doble />
      <Cuerpo x={130} y={150} w={92} h={80} fill={beat ? CA.tibia : CA.caliente} color={beat ? CAL.g : CA.cal}>1</Cuerpo>
      <T x={330} y={236} size={20} bold color={CA.frio}>2</T>
      <FlechaPx x1={224} y1={190} x2={296} y2={190} color={CA.cal} width={5} />
      <T x={262} y={176} size={19} bold color={CA.cal}>Q</T>
      <T x={240} y={306} size={18} bold color={CAL.muted}>{beat ? "Q₁ + Q₂ = 0" : "paredes adiabáticas"}</T>
    </Lienzo>
  );
}

function MediaFigure({ beat }: { beat: number }) {
  const X = (t: number) => 60 + t * 4.5;
  return (
    <Lienzo label="La temperatura final divide el intervalo en partes inversas a las capacidades caloríficas">
      <line x1={X(0)} y1={170} x2={X(80)} y2={170} stroke={CAL.axis} strokeWidth={2} />
      <circle cx={X(0)} cy={170} r={30} fill={CA.agua} stroke={CA.frio} strokeWidth={2} />
      <circle cx={X(80)} cy={170} r={18} fill={CA.caliente} stroke={CA.cal} strokeWidth={2} />
      <T x={X(0)} y={126} size={19} bold color={CA.frio}>T₁</T>
      <T x={X(80)} y={138} size={19} bold color={CA.cal}>T₂</T>
      <T x={X(0) + 6} y={226} size={18} bold color={CA.frio}>m₁c₁</T>
      <T x={X(80) - 6} y={226} size={18} bold color={CA.cal}>m₂c₂</T>
      {beat >= 1 && (
        <>
          <path d={`M${X(26)},174 l-13,24 h26 Z`} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={1.8} />
          <PuntoPx p={[X(26), 170]} r={6} color={CAL.g} />
          <T x={X(26)} y={146} size={20} bold color={CAL.g}>T</T>
          <CotaPx a={[X(0), 254]} b={[X(26), 254]} label="T − T₁" />
          <CotaPx a={[X(26), 254]} b={[X(80), 254]} label="T₂ − T" />
        </>
      )}
    </Lienzo>
  );
}

function VariosFigure({ beat }: { beat: number }) {
  const C = [
    { x: 44, t: "T₁", fill: CA.agua, color: CA.frio, y: 200 },
    { x: 184, t: "T₂", fill: CA.tibia, color: CAL.g, y: 150 },
    { x: 324, t: "T₃", fill: CA.caliente, color: CA.cal, y: 70 },
  ];
  const T0 = 130;
  return (
    <Lienzo label="Tres cuerpos a distinta temperatura llegan a la misma">
      {C.map((c, k) => (
        <g key={c.t}>
          <rect x={c.x} y={beat ? T0 : c.y} width={100} height={270 - (beat ? T0 : c.y)} rx={4} fill={beat ? CA.tibia : c.fill} stroke={c.color} strokeWidth={2} />
          {beat >= 1 && <rect x={c.x} y={c.y} width={100} height={270 - c.y} rx={4} fill="none" stroke={c.color} strokeWidth={1.4} strokeDasharray="5 4" />}
          <T x={c.x + 50} y={(beat ? T0 : c.y) - 10 + (beat && c.y < T0 ? 130 : 0)} size={20} bold color={c.color}>{beat ? ["gana", "gana", "cede"][k] : c.t}</T>
        </g>
      ))}
      <line x1={30} y1={270} x2={440} y2={270} stroke={CAL.axis} strokeWidth={2} />
      {beat >= 1 && <Linea a={[24, T0]} b={[440, T0]} color={CAL.g} width={2} />}
      {beat >= 1 && <T x={452} y={T0 + 6} size={20} bold color={CAL.g}>T</T>}
      <T x={240} y={302} size={17} bold color={CAL.muted}>altura: temperatura</T>
    </Lienzo>
  );
}

const BASE = 262;
const KG = 46;

function RetoFigure({ m, solved, onChange }: { m: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = BASE - m * KG;
  return (
    <Lienzo label="Reto: masa de agua a 80 grados que hay que mezclar" interactive>
      <Vaso x={40} y={56} w={120} h={BASE - 56} nivel={(R5.m1 * KG) / (BASE - 56)} />
      <T x={100} y={196} size={19} bold color={CA.frio}>3 kg</T>
      <T x={100} y={292} size={19} bold color={CA.frio}>20 °C</T>
      <T x={196} y={180} size={26} bold color={CAL.muted}>+</T>
      <Vaso x={232} y={56} w={120} h={BASE - 56} nivel={(m * KG) / (BASE - 56)} color={CA.caliente} />
      <T x={292} y={292} size={19} bold color={CA.cal}>80 °C</T>
      <Lectura x={372} y={y - 15} w={92} lines={[`m = ${n(m)} kg`]} tone={solved ? "ok" : "neutral"} />
      <T x={418} y={292} size={18} bold color={CAL.g}>→ 40 °C</T>
      <DraggablePoint
        x={292}
        y={y}
        label={`Masa de agua caliente: ${n(m)} kg`}
        color={color}
        step={KG / 2}
        onMove={(_, my) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round(((BASE - my) / KG) * 2) / 2));
          if (next !== m) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E05Mezclas() {
  const [state, setState] = useNotebookState("myt5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.m) : null;
  return (
    <Leccion
      id="myt5-05"
      title="Mezclas y temperatura de equilibrio"
      level={LEVEL}
      dudas={E05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El balance de calor",
          eyebrow: "lo que cede uno lo gana otro",
          textos: [
            <Fragment key={0}>
              <p>Dos cuerpos se ponen en contacto dentro de un recipiente de paredes <strong>adiabáticas</strong>, que no dejan pasar calor. La energía solo puede pasar de uno a otro.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Los calores intercambiados suman cero:</p>
              <Formula tex={String.raw`\sum Q_i = 0`} />
              <Formula tex={String.raw`m_1 c_1 (T - T_1) + m_2 c_2 (T - T_2) = 0`} />
              <Note tone="blue">Con T final menos T inicial en todos, los signos salen solos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <BalanceFigure beat={beat} />,
        },
        {
          titulo: "La temperatura final",
          eyebrow: "una media ponderada",
          textos: [
            <Fragment key={0}>
              <p>Al despejar T sale la media de las temperaturas, en la que cada una cuenta según su capacidad calorífica:</p>
              <Formula tex={String.raw`T = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Es la misma cuenta que un centro de masas: T queda más cerca del cuerpo con mayor m c.</p>
              <Note tone="red">No es (T₁ + T₂)/2, salvo que los dos productos m c sean iguales.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MediaFigure beat={beat} />,
        },
        {
          titulo: "Más de dos cuerpos",
          eyebrow: "la misma ecuación",
          textos: [
            <Fragment key={0}>
              <p>Con tres o más cuerpos se añade un término por cada uno:</p>
              <Formula tex={String.raw`\sum m_i\,c_i\,(T - T_i) = 0`} />
            </Fragment>,
            <Fragment key={1}>
              <p>La temperatura final está entre la menor y la mayor. Los que empiezan por debajo ganan calor y los que empiezan por encima lo ceden:</p>
              <Formula tex={String.raw`T = \frac{\sum m_i c_i T_i}{\sum m_i c_i}`} />
            </Fragment>,
          ],
          figura: (beat) => <VariosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una mezcla sin cambio de fase",
        lead: <>Se mezclan cuerpos a distinta temperatura en un recipiente aislado y se pide la final, o una masa o un calor específico.</>,
        caption: "Si el resultado obliga al agua a congelarse o a hervir, hay que contar el calor latente.",
        steps: [
          { tex: String.raw`m_i,\ c_i,\ T_i`, reason: "Se anotan los datos de cada cuerpo con las mismas unidades." },
          { tex: String.raw`\sum m_i\,c_i\,(T - T_i) = 0`, reason: "Un término por cada cuerpo, siempre T final menos la suya." },
          { tex: String.raw`T = \frac{\sum m_i c_i T_i}{\sum m_i c_i}`, reason: "Se despeja la temperatura o el dato que falte." },
          { tex: String.raw`T_{\text{mín}} < T < T_{\text{máx}}`, reason: "Se comprueba que queda entre las iniciales." },
        ],
      }}
      reto={{
        titulo: "Reto: agua a 40 °C",
        lead: <>Tienes <strong>3 kg</strong> de agua a <strong>20 °C</strong>. ¿Cuánta agua a <strong>80 °C</strong> hay que añadir para que la mezcla quede a <strong>40 °C</strong>?</>,
        caption: "Arrastra el nivel del agua caliente (de 0,5 en 0,5 kg).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure m={state.m} solved={result?.ok === true} onChange={(m) => setState({ m, checked: false })} />,
      }}
    />
  );
}
