"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bola, CotaPx } from "./energia";
import { Linea, PuntoPx } from "./escenas";
import { BarraSolida, CentroMasas, Disco, Giro, RELLENO } from "./solido";
import { D06_DOUBTS } from "./tema4-dudas";
import { LEVEL, R6, checkR6 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 6. Momento de inercia y teorema de Steiner. */

type State = { d: number; checked: boolean };
const INITIAL: State = { d: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d: enRango(s.d, R6.min, R6.max, R6.step) ? s.d : R6.initial, checked: s.checked === true };
};

function InerciaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos cuerpos con la misma masa: la que tiene la masa más lejos del eje cuesta más de girar">
      {[
        { y: 100, r: 60, t: "I menor" },
        { y: 238, r: 128, t: "I mayor" },
      ].slice(0, beat >= 1 ? 2 : 1).map(({ y, r, t }) => (
        <g key={y}>
          <line x1={190 - r} y1={y} x2={190 + r} y2={y} stroke={CAL.axis} strokeWidth={4} />
          <Bola p={[190 - r, y]} r={18} />
          <Bola p={[190 + r, y]} r={18} />
          <PuntoPx p={[190, y]} r={6} color={CAL.bad} />
          <Giro c={[190, y]} r={34} desde={25} hasta={155} color={CAL.p} />
          <CotaPx a={[190, y + 32]} b={[190 + r, y + 32]} label="r" />
          {beat >= 1 && <T x={410} y={y + 6} size={19} bold color={CAL.p}>{t}</T>}
        </g>
      ))}
    </Lienzo>
  );
}

function TablaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Momentos de inercia del aro, el disco, la esfera y la barra respecto de su centro">
      <circle cx={90} cy={86} r={50} fill="none" stroke={CAL.f} strokeWidth={9} />
      <PuntoPx p={[90, 86]} r={5} color={CAL.bad} />
      <T x={90} y={166} size={17} bold color={CAL.muted}>aro</T>
      <Disco c={[240, 86]} r={54} />
      <PuntoPx p={[240, 86]} r={5} color={CAL.bad} />
      <T x={240} y={166} size={17} bold color={CAL.muted}>disco o cilindro</T>
      <circle cx={390} cy={86} r={54} fill={RELLENO} stroke={CAL.f} strokeWidth={2} />
      <ellipse cx={390} cy={86} rx={54} ry={15} fill="none" stroke={CAL.f} strokeWidth={1.2} strokeDasharray="4 4" />
      <PuntoPx p={[390, 86]} r={5} color={CAL.bad} />
      <T x={390} y={166} size={17} bold color={CAL.muted}>esfera</T>
      {beat >= 1 && (
        <>
          <BarraSolida a={[50, 240]} b={[190, 240]} />
          <PuntoPx p={[120, 240]} r={5} color={CAL.bad} />
          <T x={120} y={282} size={17} bold color={CAL.muted}>barra, por el centro</T>
          <BarraSolida a={[290, 240]} b={[430, 240]} />
          <PuntoPx p={[296, 240]} r={5} color={CAL.bad} />
          <T x={360} y={282} size={17} bold color={CAL.muted}>barra, por un extremo</T>
        </>
      )}
    </Lienzo>
  );
}

function SteinerFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Teorema de Steiner: dos ejes paralelos, uno por el centro de masas y otro a una distancia d">
      <path d="M96,150 Q110,60 220,70 Q360,60 390,140 Q400,226 270,232 Q110,246 96,150 Z" fill={RELLENO} stroke={CAL.f} strokeWidth={2} />
      <CentroMasas p={[236, 152]} />
      <T x={236} y={132} size={19} bold>C</T>
      <T x={252} y={186} size={19} bold color={CAL.f}>I_C</T>
      {beat >= 1 && (
        <>
          <PuntoPx p={[352, 152]} r={6} color={CAL.bad} />
          <T x={352} y={132} size={19} bold color={CAL.bad}>O</T>
          <T x={371} y={182} size={19} bold color={CAL.bad}>I_O</T>
          <Linea a={[236, 160]} b={[236, 268]} />
          <Linea a={[352, 160]} b={[352, 268]} />
          <CotaPx a={[236, 260]} b={[352, 260]} label="d" />
        </>
      )}
    </Lienzo>
  );
}

const PX = 1.9;
const [X0, YB] = [240, 160];

function RetoFigure({ d, solved, onChange }: { d: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x = X0 + d * PX;
  const texto = String(d).replace("-", "−");
  return (
    <Lienzo label="Reto: lugar del eje de una barra para que su momento de inercia valga 7" interactive>
      <BarraSolida a={[X0 - 100 * PX, YB]} b={[X0 + 100 * PX, YB]} g={26} />
      <CentroMasas p={[X0, YB]} />
      <T x={X0} y={YB - 26} size={19} bold>C</T>
      {[-100, -50, 0, 50, 100].map((k) => (
        <g key={k}>
          <line x1={X0 + k * PX} y1={226} x2={X0 + k * PX} y2={236} stroke={CAL.muted} strokeWidth={1.4} />
          <T x={X0 + k * PX} y={258} size={16} color={CAL.muted}>{String(k).replace("-", "−")}</T>
        </g>
      ))}
      <line x1={X0 - 100 * PX} y1={231} x2={X0 + 100 * PX} y2={231} stroke={CAL.muted} strokeWidth={1.4} />
      <T x={X0} y={284} size={17} bold color={CAL.muted}>cm</T>
      <Giro c={[x, YB]} r={36} desde={200} hasta={340} color={color} />
      <Lectura x={330} y={26} w={130} lines={[`eje: ${texto} cm`]} tone={solved ? "ok" : "neutral"} />
      <T x={110} y={50} size={18} bold color={CAL.f}>12 kg; 2 m</T>
      <DraggablePoint
        x={x}
        y={YB}
        label={`Eje de giro a ${texto} cm del centro`}
        color={color}
        step={PX * R6.step}
        onMove={(mx) => {
          const next = Math.min(R6.max, Math.max(R6.min, Math.round((mx - X0) / PX / R6.step) * R6.step)) + 0;
          if (next !== d) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D06Inercia() {
  const [state, setState] = useNotebookState("myt4-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.d) : null;
  return (
    <Leccion
      id="myt4-06"
      title="Momento de inercia"
      level={LEVEL}
      dudas={D06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La masa, al girar",
          eyebrow: "importa cuánta y dónde está",
          textos: [
            <>
              <p>El <strong>momento de inercia</strong> mide lo que cuesta cambiar el giro de un cuerpo alrededor de un eje:</p>
              <Formula tex={String.raw`I = \sum m_i r_i^2`} />
              <p>r es la distancia de cada masa al eje.</p>
            </>,
            <>
              <p>Con la misma masa, vale más cuanto más lejos del eje está. Si el cuerpo es continuo:</p>
              <Formula tex={String.raw`I = \int r^2\,dm`} />
              <Note tone="red">Un cuerpo no tiene un solo momento de inercia: cambia con el eje.</Note>
            </>,
          ],
          figura: (beat) => <InerciaFigure beat={beat} />,
        },
        {
          titulo: "Los cuerpos habituales",
          eyebrow: "homogéneos, de masa m",
          textos: [
            <>
              <p>Aro, con toda la masa a distancia R: <M tex="I = mR^2" />.</p>
              <p>Disco o cilindro macizo, por su eje: <M tex="I = \tfrac12 mR^2" />.</p>
              <p>Esfera maciza, por un diámetro: <M tex="I = \tfrac25 mR^2" />.</p>
            </>,
            <>
              <p>Barra delgada de longitud L, perpendicular al eje:</p>
              <p>Por el centro, <M tex="I = \tfrac{1}{12} mL^2" />. Por un extremo, <M tex="I = \tfrac13 mL^2" />.</p>
              <Note tone="blue">Los momentos de inercia de varias piezas se suman si son respecto del mismo eje.</Note>
            </>,
          ],
          figura: (beat) => <TablaFigure beat={beat} />,
        },
        {
          titulo: "Teorema de Steiner",
          eyebrow: "cambiar de eje",
          textos: [
            <p key="a">De todos los ejes paralelos entre sí, el que pasa por el <strong>centro de masas</strong> da el momento de inercia más pequeño.</p>,
            <>
              <p>En otro eje paralelo, a una distancia d, se añade la masa por d al cuadrado:</p>
              <Formula tex={String.raw`I_O = I_C + m\,d^2`} />
              <Note tone="red">Siempre se parte del eje que pasa por C. No vale entre dos ejes cualesquiera.</Note>
            </>,
          ],
          figura: (beat) => <SteinerFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un momento de inercia",
        lead: <>Se da un cuerpo compuesto y un eje, y se pide su momento de inercia.</>,
        caption: "Si hay un hueco, se resta su momento de inercia respecto del mismo eje.",
        steps: [
          { tex: String.raw`m_1,\ m_2`, reason: "Se divide en piezas conocidas y se halla la masa de cada una." },
          { tex: String.raw`I_{C1},\ I_{C2}`, reason: "Se escribe el momento de inercia de cada pieza respecto de su propio centro." },
          { tex: String.raw`I_i = I_{Ci} + m_i\,d_i^2`, reason: "Steiner lo lleva al eje pedido. d es la distancia entre los dos ejes." },
          { tex: String.raw`I = \sum I_i`, reason: "Se suman, ya todos respecto del mismo eje." },
        ],
      }}
      reto={{
        titulo: "Reto: elegir el eje",
        lead: <>La barra tiene <strong>12 kg</strong> y <strong>2 m</strong>. Coloca el eje de giro donde su momento de inercia valga <strong>7 kg m²</strong>.</>,
        caption: "Arrastra el eje por la barra (de 25 en 25 cm).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure d={state.d} solved={result?.ok === true} onChange={(d) => setState({ d, checked: false })} />,
      }}
    />
  );
}
