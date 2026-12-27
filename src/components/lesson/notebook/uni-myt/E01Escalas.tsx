"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Cuerpo, Hielo, Termometro, Vaso } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { E01_DOUBTS } from "./tema5-dudas";
import { LEVEL, R1, checkR1 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 1. Equilibrio térmico y escalas. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R1.min, R1.max, R1.step) ? s.x : R1.initial, checked: s.checked === true };
};

function EquilibrioFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos cuerpos en contacto: el calor pasa del caliente al frío hasta que igualan su temperatura">
      <Cuerpo x={80} y={120} w={160} h={110} fill={beat ? CA.tibia : CA.caliente} color={beat ? CAL.g : CA.cal}>A</Cuerpo>
      <Cuerpo x={240} y={120} w={160} h={110} fill={beat ? CA.tibia : CA.agua} color={beat ? CAL.g : CA.frio}>B</Cuerpo>
      {beat === 0 && <FlechaPx x1={190} y1={204} x2={292} y2={204} color={CA.cal} width={5} />}
      {beat === 0 && <T x={312} y={211} size={20} bold color={CA.cal}>Q</T>}
      <T x={160} y={100} size={20} bold color={beat ? CAL.g : CA.cal}>{beat ? "T" : "T_A"}</T>
      <T x={320} y={100} size={20} bold color={beat ? CAL.g : CA.frio}>{beat ? "T" : "T_B"}</T>
      <T x={240} y={274} size={19} bold color={CAL.muted}>{beat ? "equilibrio: no pasa calor" : "T_A > T_B"}</T>
    </Lienzo>
  );
}

function PuntosFijosFigure({ beat }: { beat: number }) {
  const y = (x: number) => 254 - x;
  return (
    <Lienzo label="Un termómetro en hielo fundente y en agua hirviendo da los dos puntos fijos de la escala">
      <Vaso x={56} y={196} w={92} h={92} nivel={0.8} />
      <Hielo p={[78, 226]} s={24} />
      <Hielo p={[128, 232]} s={22} />
      <Termometro x={102} y={40} h={214} nivel={50 / 214} />
      <T x={102} y={312} size={17} bold color={CAL.muted}>hielo y agua</T>
      <Vaso x={318} y={196} w={92} h={92} nivel={0.8} color={CA.caliente} />
      <Termometro x={364} y={40} h={214} nivel={180 / 214} />
      <T x={364} y={312} size={17} bold color={CAL.muted}>agua hirviendo</T>
      <Linea a={[112, y(50)]} b={[214, y(50)]} />
      <Linea a={[354, y(180)]} b={[266, y(180)]} />
      <T x={196} y={y(50) - 8} size={18} bold>x₀; 0 °C</T>
      <T x={270} y={y(180) - 10} size={18} bold>x₁₀₀; 100 °C</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={240} y1={y(50)} x2={240} y2={y(180)} color={CAL.p} />
          <T x={254} y={y(108)} size={18} bold color={CAL.p} anchor="start">100 partes</T>
        </>
      )}
    </Lienzo>
  );
}

function TresEscalasFigure({ beat }: { beat: number }) {
  const E = [
    { x: 90, u: "°C", a: "0", b: "100", d: "100" },
    { x: 236, u: "°F", a: "32", b: "212", d: "180" },
    { x: 382, u: "K", a: "273", b: "373", d: "100" },
  ];
  return (
    <Lienzo label="Los puntos fijos del agua en las escalas Celsius, Fahrenheit y kelvin">
      <Linea a={[40, 76]} b={[450, 76]} />
      <Linea a={[40, 216]} b={[450, 216]} />
      {E.map((s) => (
        <g key={s.u}>
          <Termometro x={s.x} y={50} h={214} nivel={beat ? 188 / 214 : 48 / 214} />
          <T x={s.x} y={34} size={20} bold>{s.u}</T>
          <T x={s.x + 16} y={70} size={19} bold color={CA.cal} anchor="start">{s.b}</T>
          <T x={s.x + 16} y={210} size={19} bold color={CA.frio} anchor="start">{s.a}</T>
          {beat >= 1 && <FlechaPx x1={s.x + 24} y1={186} x2={s.x + 24} y2={80} color={CAL.p} />}
          {beat >= 1 && <T x={s.x + 34} y={142} size={18} bold color={CAL.p} anchor="start">{s.d}</T>}
        </g>
      ))}
    </Lienzo>
  );
}

const CERO = 286;
const CM = 10;

function RetoFigure({ x, solved, onChange }: { x: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = CERO - x * CM;
  return (
    <Lienzo label="Reto: altura de la columna de un termómetro sin graduar" interactive>
      <Termometro x={150} y={CERO - 270} h={270} nivel={x / 27} color={solved ? CAL.ok : CA.cal} r={14} />
      <line x1={226} y1={CERO} x2={226} y2={CERO - 260} stroke={CAL.muted} strokeWidth={1.4} />
      {Array.from({ length: 14 }, (_, k) => k * 2).map((c) => (
        <g key={c}>
          <line x1={226} y1={CERO - c * CM} x2={c % 4 ? 234 : 240} y2={CERO - c * CM} stroke={CAL.muted} strokeWidth={1.4} />
          {c % 4 === 0 && <T x={248} y={CERO - c * CM + 6} size={16} color={CAL.muted} anchor="start">{c === 0 ? "0 cm" : c}</T>}
        </g>
      ))}
      <Linea a={[60, CERO - R1.x0 * CM]} b={[142, CERO - R1.x0 * CM]} color={CA.frio} width={2} />
      <T x={76} y={CERO - R1.x0 * CM - 8} size={18} bold color={CA.frio}>0 °C</T>
      <Linea a={[60, CERO - R1.x100 * CM]} b={[142, CERO - R1.x100 * CM]} color={CA.cal} width={2} />
      <T x={76} y={CERO - R1.x100 * CM - 8} size={18} bold color={CA.cal}>100 °C</T>
      <Linea a={[160, y]} b={[224, y]} color={color} />
      <Lectura x={340} y={130} w={110} lines={[`columna: ${x} cm`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={184}
        y={y}
        label={`Altura de la columna: ${x} cm`}
        color={color}
        step={CM}
        onMove={(_, my) => {
          const next = Math.min(R1.max, Math.max(R1.min, Math.round((CERO - my) / CM)));
          if (next !== x) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E01Escalas() {
  const [state, setState] = useNotebookState("myt5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.x) : null;
  return (
    <Leccion
      id="myt5-01"
      title="Equilibrio térmico y escalas"
      level={LEVEL}
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Equilibrio térmico",
          eyebrow: "el principio cero",
          textos: [
            <Fragment key={0}>
              <p>Si dos cuerpos a distinta temperatura se tocan, pasa energía del más caliente al más frío. Esa energía en tránsito es el <strong>calor</strong>, Q.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Cuando las temperaturas se igualan deja de pasar calor: están en <strong>equilibrio térmico</strong>.</p>
              <Note tone="blue">Principio cero: dos cuerpos en equilibrio con un tercero lo están entre sí. El tercero puede ser un termómetro.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EquilibrioFigure beat={beat} />,
        },
        {
          titulo: "Construir una escala",
          eyebrow: "dos puntos fijos",
          textos: [
            <Fragment key={0}>
              <p>Un termómetro mide una magnitud x que cambia con la temperatura, como la longitud de una columna de líquido. Se marca en dos situaciones conocidas: hielo fundiéndose y agua hirviendo, a 1 atm.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Entre las dos marcas se reparte la escala por igual. En grados Celsius:</p>
              <Formula tex={String.raw`t = 100\,\frac{x - x_0}{x_{100} - x_0}`} />
            </Fragment>,
          ],
          figura: (beat) => <PuntosFijosFigure beat={beat} />,
        },
        {
          titulo: "Celsius, Fahrenheit y kelvin",
          eyebrow: "tres escalas",
          textos: [
            <Fragment key={0}>
              <p>La escala <strong>kelvin</strong> es la del Sistema Internacional. Su cero es la temperatura más baja posible:</p>
              <Formula tex={String.raw`T(\mathrm{K}) = t(°\mathrm{C}) + 273`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Entre los dos puntos fijos hay 100 grados Celsius y 180 Fahrenheit:</p>
              <Formula tex={String.raw`\frac{t_C}{5} = \frac{t_F - 32}{9}`} />
              <Note tone="red">Un incremento vale lo mismo en °C y en K, pero en °F es 9/5 mayor.</Note>
            </Fragment>,
          ],
          figura: (beat) => <TresEscalasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: pasar de una escala a otra",
        lead: <>Se da una lectura en una escala, o en un termómetro sin graduar, y se pide en otra.</>,
        caption: "Sirve para cualquier escala que varíe en línea recta con la temperatura.",
        steps: [
          { tex: String.raw`(x_0;\ t_0),\ (x_1;\ t_1)`, reason: "Se escriben los dos puntos fijos en cada escala." },
          { tex: String.raw`\frac{x - x_0}{x_1 - x_0} = \frac{t - t_0}{t_1 - t_0}`, reason: "La fracción recorrida entre los dos puntos es la misma en las dos escalas." },
          { tex: String.raw`t = t_0 + \frac{t_1 - t_0}{x_1 - x_0}\,(x - x_0)`, reason: "Se despeja la lectura que se pide." },
          { tex: String.raw`T = t + 273`, reason: "Si hace falta la temperatura absoluta, se pasa a kelvin." },
        ],
      }}
      reto={{
        titulo: "Reto: graduar un termómetro",
        lead: <>La columna mide <strong>4 cm</strong> en hielo fundente y <strong>24 cm</strong> en agua hirviendo. Ponla a la altura que tendrá a <strong>35 °C</strong>.</>,
        caption: "Arrastra el extremo de la columna (de 1 en 1 cm).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure x={state.x} solved={result?.ok === true} onChange={(x) => setState({ x, checked: false })} />,
      }}
    />
  );
}
