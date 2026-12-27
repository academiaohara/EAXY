"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, M } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Cuerpo, Termometro, Vaso } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Linea, PuntoPx } from "./escenas";
import { E06_DOUBTS } from "./tema5-dudas";
import { LEVEL, R6, checkR6 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 6. Calorímetro y equivalente en agua. */

type State = { T: number; checked: boolean };
const INITIAL: State = { T: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { T: enRango(s.T, R6.min, R6.max, R6.step) ? s.T : R6.initial, checked: s.checked === true };
};

function AparatoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Calorímetro de mezclas: vaso interior, aislante, tapa y termómetro">
      <Vaso x={130} y={80} w={170} h={180} nivel={0.72} color={beat ? CA.tibia : CA.agua} doble />
      <rect x={112} y={64} width={206} height={14} rx={4} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
      <Termometro x={264} y={26} h={170} nivel={beat ? 0.62 : 0.34} r={9} />
      <Cuerpo x={156} y={206} w={58} h={44} fill={beat ? CA.tibia : CA.caliente} color={CA.cal} />
      <Linea a={[310, 180]} b={[348, 180]} />
      <T x={354} y={186} size={17} bold color={CAL.muted} anchor="start">aislante</T>
      <Linea a={[300, 232]} b={[348, 232]} color={CAL.g} />
      <T x={354} y={238} size={17} bold color={CAL.g} anchor="start">vaso</T>
      <T x={92} y={236} size={17} bold color={CA.cal} anchor="end">cuerpo</T>
      <Linea a={[98, 230]} b={[156, 230]} color={CA.cal} />
      {beat >= 1 && <T x={215} y={304} size={18} bold color={CAL.g}>el vaso también se calienta</T>}
    </Lienzo>
  );
}

function EquivalenteFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El vaso del calorímetro equivale a una masa A de agua">
      <Vaso x={50} y={90} w={130} h={160} nivel={0.6} />
      <rect x={42} y={90} width={8} height={168} fill={CAL.g} fillOpacity={0.5} />
      <rect x={180} y={90} width={8} height={168} fill={CAL.g} fillOpacity={0.5} />
      <rect x={42} y={250} width={146} height={8} fill={CAL.g} fillOpacity={0.5} />
      <T x={115} y={214} size={19} bold color={CA.frio}>m_a</T>
      <T x={115} y={72} size={18} bold color={CAL.g}>m₀, c₀</T>
      <T x={115} y={290} size={18} bold color={CAL.muted}>agua y vaso</T>
      {beat >= 1 && (
        <>
          <T x={238} y={186} size={30} bold color={CAL.muted}>=</T>
          <Vaso x={296} y={90} w={130} h={160} nivel={0.6} />
          <rect x={297} y={122} width={128} height={32} fill={CAL.g} fillOpacity={0.28} />
          <T x={361} y={145} size={19} bold color={CAL.g}>A</T>
          <T x={361} y={214} size={19} bold color={CA.frio}>m_a</T>
          <T x={361} y={290} size={18} bold color={CAL.muted}>solo agua</T>
        </>
      )}
    </Lienzo>
  );
}

function MedirFigure({ beat }: { beat: number }) {
  const Y = (t: number) => 270 - t * 2.2;
  return (
    <Lienzo label="El metal baja de T a la temperatura de equilibrio y el agua sube hasta ella">
      <line x1={70} y1={286} x2={70} y2={30} stroke={CAL.axis} strokeWidth={2} />
      <T x={56} y={36} size={18} bold color={CAL.muted}>T</T>
      <PuntoPx p={[130, Y(96)]} r={6} color={CA.cal} />
      <T x={130} y={Y(96) - 12} size={18} bold color={CA.cal}>metal, T</T>
      <PuntoPx p={[130, Y(10)]} r={6} color={CA.frio} />
      <T x={130} y={Y(10) + 26} size={18} bold color={CA.frio}>agua, T₀</T>
      {beat >= 1 && (
        <>
          <line x1={70} y1={Y(32)} x2={440} y2={Y(32)} stroke={CAL.g} strokeWidth={2} strokeDasharray="6 5" />
          <T x={410} y={Y(32) - 10} size={19} bold color={CAL.g}>T_e</T>
          <FlechaPx x1={210} y1={Y(96)} x2={210} y2={Y(33)} color={CA.cal} width={4} />
          <T x={224} y={Y(64) + 6} size={18} bold color={CA.cal} anchor="start">cede m c (T − T_e)</T>
          <FlechaPx x1={210} y1={Y(10)} x2={210} y2={Y(31)} color={CA.frio} width={4} />
          <T x={224} y={Y(18) + 6} size={18} bold color={CA.frio} anchor="start">gana (m_a + A) c_a (T_e − T₀)</T>
        </>
      )}
    </Lienzo>
  );
}

const Y0 = 276;
const PX = 2.4;

function RetoFigure({ T: temp, solved, onChange }: { T: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const Y = (t: number) => Y0 - t * PX;
  return (
    <Lienzo label="Reto: temperatura de equilibrio en un calorímetro" interactive>
      <Vaso x={44} y={104} w={150} h={150} nivel={0.72} doble />
      <T x={120} y={176} size={18} bold color={CA.frio}>150 g; 20 °C</T>
      <Cuerpo x={76} y={196} w={88} h={48} fill={CA.caliente} color={CA.cal}>250 g</Cuerpo>
      <T x={120} y={48} size={17} bold color={CA.cal}>metal a 100 °C</T>
      <T x={120} y={72} size={17} bold color={CA.cal}>c = 0,2 cal/(g °C)</T>
      <T x={120} y={302} size={17} bold color={CAL.g}>A = 50 g</T>
      <Termometro x={300} y={Y(104)} h={104 * PX} nivel={temp / 104} color={solved ? CAL.ok : CA.cal} />
      {[0, 20, 40, 60, 80, 100].map((t) => (
        <g key={t}>
          <line x1={316} y1={Y(t)} x2={328} y2={Y(t)} stroke={CAL.muted} strokeWidth={1.4} />
          <T x={334} y={Y(t) + 6} size={16} color={CAL.muted} anchor="start">{t === 100 ? "100 °C" : t}</T>
        </g>
      ))}
      <Lectura x={382} y={120} w={84} lines={[`T = ${temp} °C`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={300}
        y={q(Y(temp))}
        label={`Temperatura de equilibrio: ${temp} °C`}
        color={color}
        step={R6.step * PX}
        onMove={(_, my) => {
          const next = Math.min(R6.max, Math.max(R6.min, Math.round((Y0 - my) / PX / R6.step) * R6.step));
          if (next !== temp) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E06Calorimetro() {
  const [state, setState] = useNotebookState("myt5-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.T) : null;
  return (
    <Leccion
      id="myt5-06"
      title="Calorímetro y equivalente en agua"
      level={LEVEL}
      dudas={E06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El calorímetro de mezclas",
          eyebrow: "un recipiente aislado",
          textos: [
            <Fragment key={0}>
              <p>Es un vaso rodeado de aislante, con tapa y termómetro. Dentro hay agua a temperatura conocida y se introduce el cuerpo que se quiere estudiar.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El vaso está a la misma temperatura que el agua, así que <strong>también gana o cede calor</strong>. En el balance lleva su propio término:</p>
              <Formula tex={String.raw`(m_a c_a + m_0 c_0)(T_e - T_0)`} />
              <Formula tex={String.raw`+\, m\,c\,(T_e - T) = 0`} />
              <p>m₀ y c₀ son la masa y el calor específico del vaso.</p>
            </Fragment>,
          ],
          figura: (beat) => <AparatoFigure beat={beat} />,
        },
        {
          titulo: "Equivalente en agua",
          eyebrow: "como si hubiera más agua",
          textos: [
            <Fragment key={0}>
              <p>Vaso, termómetro y agitador se resumen en un solo número. El <strong>equivalente en agua</strong>, A, es la masa de agua que necesitaría el mismo calor que ellos.</p>
            </Fragment>,
            <Fragment key={1}>
              <Formula tex={String.raw`A\,c_a = m_0\,c_0 \Rightarrow A = \frac{m_0\,c_0}{c_a}`} />
              <p>En la ecuación basta con sumar A al agua que hay en el vaso:</p>
              <Formula tex={String.raw`(m_a + A)\,c_a\,(T_e - T_0) + \dots = 0`} />
            </Fragment>,
          ],
          figura: (beat) => <EquivalenteFigure beat={beat} />,
        },
        {
          titulo: "Medir un calor específico",
          eyebrow: "para lo que sirve",
          textos: [
            <Fragment key={0}>
              <p>Se calienta un cuerpo de masa m hasta T y se mete en el agua, que está a T₀. Se espera al equilibrio y se lee la temperatura final, <M tex="T_e" />.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Lo que cede el cuerpo lo ganan el agua y el calorímetro. Se despeja c:</p>
              <Formula tex={String.raw`c = \frac{(m_a + A)\,c_a\,(T_e - T_0)}{m\,(T - T_e)}`} />
            </Fragment>,
          ],
          figura: (beat) => <MedirFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un problema de calorímetro",
        lead: <>Se introduce un cuerpo en un calorímetro con agua y se pide su calor específico, la temperatura final o el equivalente en agua.</>,
        caption: "Con los calores específicos en cal/(g °C), el del agua vale 1 y la cuenta es más corta.",
        steps: [
          { tex: String.raw`A = \frac{m_0\,c_0}{c_a}`, reason: "Si se da el vaso, se pasa a equivalente en agua. A veces ya viene dado." },
          { tex: String.raw`(m_a + A)\,c_a\,(T_e - T_0)`, reason: "Calor que ganan juntos el agua y el calorímetro, que empiezan a la misma temperatura." },
          { tex: String.raw`m\,c\,(T_e - T)`, reason: "Calor del cuerpo que se introduce: es negativo si estaba más caliente." },
          { tex: String.raw`\sum Q_i = 0`, reason: "Se suman y se despeja la incógnita." },
        ],
      }}
      reto={{
        titulo: "Reto: la lectura del termómetro",
        lead: <>El calorímetro equivale a <strong>50 g de agua</strong> y contiene <strong>150 g</strong> a 20 °C. Se echan <strong>250 g</strong> de metal a 100 °C. Coloca la temperatura de equilibrio.</>,
        caption: "Arrastra el extremo de la columna (de 2 en 2 °C).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure T={state.T} solved={result?.ok === true} onChange={(T) => setState({ T, checked: false })} />,
      }}
    />
  );
}
