"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Horizontal, Punto, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor, Termometro } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { G05_DOUBTS } from "./tema7-dudas";
import { LEVEL, R5, checkR5 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 5. Teorema de Carnot. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: enRango(s.t, R5.min, R5.max, R5.step) ? s.t : R5.initial, checked: s.checked === true };
};

function LimiteFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Entre los mismos focos, ningún motor supera el rendimiento del motor reversible">
      <T x={240} y={44} size={18} bold color={CAL.muted}>focos a 600 K y 300 K; absorben 1000 J</T>
      <BarraCalor x={60} y={84} px={0.36} h={36} partes={[{ v: 500, label: "W: 500 J", color: CAL.ok }, { v: 500, label: "", color: CAL.muted }]} titulo="reversible" />
      <BarraCalor x={60} y={158} px={0.36} h={36} partes={[{ v: 350, label: "W: 350 J", color: CAL.g }, { v: 650, label: "", color: CAL.muted }]} titulo="real" />
      {beat >= 1 && (
        <>
          <BarraCalor x={60} y={232} px={0.36} h={36} partes={[{ v: 600, label: "W: 600 J", color: CAL.bad }, { v: 400, label: "", color: CAL.muted }]} titulo="imposible" />
          <Linea a={[240, 72]} b={[240, 284]} color={CAL.p} />
          <T x={240} y={304} size={17} bold color={CAL.p}>límite de Carnot</T>
        </>
      )}
    </Lienzo>
  );
}

function CurvaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Rendimiento máximo según la temperatura del foco caliente, con el foco frío a 300 K" vista={{ xMin: -70, xMax: 1500, yMin: -0.08, yMax: 1.12 }} xLabel="T_C (K)" yLabel="η" xMarcas={[300, 600, 1200].map((v) => ({ v, label: String(v) }))} yMarcas={[{ v: 0.5, label: "0,5" }, { v: 0.75, label: "0,75" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={1} color={CAL.muted} />
          <Curva e={e} f={(t) => 1 - 300 / t} from={300} to={1450} color={CAL.p} width={3.2} />
          <Punto e={e} x={600} y={0.5} color={CAL.g} />
          {beat >= 1 && <Punto e={e} x={1200} y={0.75} color={CAL.bad} />}
          <Rotulo e={e} x={760} y={0.3} size={18} bold color={CAL.muted} anchor="start">foco frío a 300 K</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function KelvinCelsiusFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Las temperaturas del rendimiento de Carnot van en kelvin">
      <Termometro x={90} y={70} h={150} nivel={0.85} r={13} />
      <T x={116} y={110} size={19} bold color={CAL.bad} anchor="start">227 °C</T>
      <T x={116} y={136} size={19} bold color={CAL.bad} anchor="start">500 K</T>
      <Termometro x={90 + 170} y={70} h={150} nivel={0.4} r={13} color={CAL.f} />
      <T x={286} y={110} size={19} bold color={CAL.f} anchor="start">27 °C</T>
      <T x={286} y={136} size={19} bold color={CAL.f} anchor="start">300 K</T>
      <T x={240} y={270} size={20} bold color={CAL.ok}>1 − 300/500 = 0,40</T>
      {beat >= 1 && <T x={240} y={300} size={18} bold color={CAL.bad}>1 − 27/227 = 0,88: mal, son grados</T>}
    </Lienzo>
  );
}

const BASE = 276;
const PX = 0.24;
const Y = (t: number) => BASE - (t - 0) * PX;

function RetoFigure({ t, solved, onChange }: { t: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: temperatura del foco caliente para un rendimiento máximo dado" interactive>
      <Linea a={[70, BASE]} b={[70, Y(960)]} dashed={false} color={CAL.axis} />
      {[0, 300, 600, 900].map((v) => (
        <g key={v}>
          <Linea a={[64, Y(v)]} b={[76, Y(v)]} dashed={false} color={CAL.axis} />
          <T x={56} y={Y(v) + 6} size={16} color={CAL.muted} anchor="end">{v}</T>
        </g>
      ))}
      <T x={70} y={34} size={17} bold color={CAL.muted}>T (K)</T>
      <rect x={110} y={q(Y(t))} width={90} height={q(BASE - Y(t))} rx={3} fill={CAL.bad} fillOpacity={0.18} stroke={CAL.bad} strokeWidth={1.8} />
      <T x={155} y={298} size={17} bold color={CAL.bad}>caliente</T>
      <rect x={230} y={Y(R5.TF)} width={90} height={BASE - Y(R5.TF)} rx={3} fill={CAL.f} fillOpacity={0.18} stroke={CAL.f} strokeWidth={1.8} />
      <T x={275} y={246} size={18} bold color={CAL.f}>300 K</T>
      <T x={275} y={298} size={17} bold color={CAL.f}>frío</T>
      <Linea a={[76, Y(R5.TF)]} b={[230, Y(R5.TF)]} color={CAL.muted} />
      <Lectura x={344} y={150} w={118} lines={[`T_C = ${t} K`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={155}
        y={q(Y(t))}
        label={`Temperatura del foco caliente: ${t} kelvin`}
        color={color}
        step={R5.step * PX}
        onMove={(_, my) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round((BASE - my) / PX / R5.step) * R5.step));
          if (next !== t) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function G05Teorema() {
  const [state, setState] = useNotebookState("myt7-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.t) : null;
  return (
    <Leccion
      id="myt7-05"
      title="Teorema de Carnot"
      level={LEVEL}
      dudas={G05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El mejor motor posible",
          eyebrow: "ninguno lo supera",
          textos: [
            <Fragment key={0}>
              <p><strong>Teorema de Carnot</strong>: entre dos focos dados, ningún motor tiene más rendimiento que uno reversible.</p>
              <p>Todos los reversibles rinden lo mismo, con cualquier gas.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si un cálculo da más que el de Carnot, hay un error o la máquina es imposible.</p>
            </Fragment>,
          ],
          figura: (beat) => <LimiteFigure beat={beat} />,
        },
        {
          titulo: "El rendimiento máximo",
          eyebrow: "solo cuentan las temperaturas",
          textos: [
            <Fragment key={0}>
              <p>En el ciclo de Carnot los calores van con las temperaturas, así que:</p>
              <Formula tex={String.raw`\eta_{\text{máx}} = 1 - \frac{T_F}{T_C}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Sube al calentar más el foco caliente o al enfriar más el frío, pero nunca llega a 1.</p>
              <Note tone="blue">Los mismos grados se notan más si se bajan en el foco frío.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CurvaFigure beat={beat} />,
        },
        {
          titulo: "Siempre en kelvin",
          eyebrow: "el fallo más común",
          textos: [
            <Fragment key={0}>
              <p>La fórmula es un cociente de temperaturas <strong>absolutas</strong>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>En grados Celsius sale un número que no significa nada. En las diferencias de temperatura da igual la escala; en los cocientes, no.</p>
            </Fragment>,
          ],
          figura: (beat) => <KelvinCelsiusFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: comparar con Carnot",
        lead: <>Se dan las temperaturas de los focos, o las extremas de un ciclo. Se pide el rendimiento máximo y compararlo con el real.</>,
        caption: "Si solo se conoce un calor, el máximo rendimiento da también el trabajo máximo.",
        steps: [
          { tex: String.raw`T = t + 273`, reason: "Las dos temperaturas, en kelvin." },
          { tex: String.raw`\eta_{\text{máx}} = 1 - \frac{T_F}{T_C}`, reason: "En un ciclo se usan la mayor y la menor temperatura del gas." },
          { tex: String.raw`W_{\text{máx}} = \eta_{\text{máx}}\,Q_C`, reason: "El trabajo máximo con ese calor." },
          { tex: String.raw`\eta = \frac{W}{Q_C}`, reason: "El rendimiento real, con los calores del ciclo." },
          { tex: String.raw`\eta \le \eta_{\text{máx}}`, reason: "Se comparan los dos." },
        ],
      }}
      reto={{
        titulo: "Reto: a qué temperatura",
        lead: <>El foco frío está a <strong>300&nbsp;K</strong>. Ajusta el foco caliente para que el rendimiento máximo sea <strong>0,40</strong>.</>,
        caption: "Arrastra el borde de la columna (de 10 en 10 K).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure t={state.t} solved={result?.ok === true} onChange={(t) => setState({ t, checked: false })} />,
      }}
    />
  );
}
