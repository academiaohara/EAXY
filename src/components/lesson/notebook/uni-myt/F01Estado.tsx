"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Termometro } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Linea } from "./escenas";
import { Datos, Piston } from "./gas";
import { F01_DOUBTS } from "./tema6-dudas";
import { LEVEL, R1, checkR1 } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 1. Sistemas y ecuación de estado. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, R1.min, R1.max, R1.step) ? s.V : R1.initial, checked: s.checked === true };
};

function SistemaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un gas encerrado en un cilindro con pistón: el sistema, su frontera y el ambiente">
      <Piston x={150} y={80} w={150} h={180} nivel={0.62} hueco />
      <rect x={142} y={134} width={166} height={134} rx={8} fill="none" stroke={CAL.p} strokeWidth={2} strokeDasharray="7 5" />
      <T x={225} y={212} size={20} bold color={CAL.f}>sistema</T>
      <T x={142} y={296} size={18} bold color={CAL.p} anchor="start">frontera</T>
      <T x={60} y={60} size={18} bold color={CAL.muted}>ambiente</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={60} y1={220} x2={132} y2={220} color={CAL.bad} width={4} />
          <T x={92} y={206} size={19} bold color={CAL.bad}>calor</T>
          <FlechaPx x1={330} y1={126} x2={330} y2={70} color={CAL.g} width={4} />
          <T x={344} y={104} size={19} bold color={CAL.g} anchor="start">trabajo</T>
          <T x={330} y={222} size={19} bold color={CAL.muted} anchor="start">materia: no pasa</T>
        </>
      )}
    </Lienzo>
  );
}

function VariablesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un gas queda descrito por su presión, su volumen, su temperatura y sus moles">
      <Piston x={70} y={70} w={140} h={200} nivel={0.6} hueco />
      <Termometro x={250} y={100} h={140} nivel={0.6} r={11} />
      <T x={140} y={214} size={20} bold color={CAL.f}>n moles</T>
      <CotaPx a={[52, 150]} b={[52, 270]} label="V" />
      <T x={140} y={174} size={20} bold color={CAL.g}>p</T>
      <T x={274} y={164} size={20} bold color={CAL.bad} anchor="start">T</T>
      {beat >= 1 && <Datos x={330} y={120} lineas={["p en Pa", "V en m³", "T en K", "n en mol"]} color={CAL.muted} />}
    </Lienzo>
  );
}

function DosEstadosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El mismo gas en dos estados distintos">
      <Piston x={50} y={60} w={120} h={170} nivel={0.8} vastago={20} />
      <T x={110} y={262} size={19} bold color={CAL.f}>p₁, V₁, T₁</T>
      <FlechaPx x1={200} y1={170} x2={270} y2={170} color={CAL.p} width={4} />
      <Piston x={300} y={60} w={120} h={170} nivel={0.45} color="#fee2e2" vastago={44} />
      <T x={360} y={262} size={19} bold color={CAL.bad}>p₂, V₂, T₂</T>
      {beat >= 1 && <T x={235} y={300} size={19} bold color={CAL.p}>el mismo n: pV/T no cambia</T>}
    </Lienzo>
  );
}

function RetoFigure({ V, solved, onChange }: { V: number; solved: boolean; onChange: (v: number) => void }) {
  const base = 270;
  const L = 23;
  const top = base - V * L;
  return (
    <Lienzo label="Reto: volumen del gas con más presión y más temperatura" interactive>
      <Piston x={40} y={64} w={120} h={base - 64} nivel={(6 * L) / (base - 64)} vastago={22} hueco />
      <T x={100} y={210} size={19} bold color={CAL.f}>6 L</T>
      <T x={100} y={298} size={18} bold color={CAL.f}>1 bar; 300 K</T>
      <Piston x={250} y={64} w={120} h={base - 64} nivel={(V * L) / (base - 64)} color="#fee2e2" vastago={22} />
      <T x={310} y={298} size={18} bold color={CAL.bad}>2 bar; 400 K</T>
      {[2, 4, 6, 8].map((v) => (
        <g key={v}>
          <Linea a={[370, base - v * L]} b={[380, base - v * L]} dashed={false} color={CAL.axis} />
          <T x={386} y={base - v * L + 6} size={15} color={CAL.muted} anchor="start">{v}</T>
        </g>
      ))}
      <Lectura x={404} y={190} w={70} lines={[`${V} L`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={310}
        y={top - 7}
        label={`Volumen del gas: ${V} litros`}
        color={solved ? CAL.ok : CAL.p}
        step={L}
        onMove={(_, my) => {
          const next = Math.min(R1.max, Math.max(R1.min, Math.round((base - my - 7) / L)));
          if (next !== V) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function F01Estado() {
  const [state, setState] = useNotebookState("myt6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.V) : null;
  return (
    <Leccion
      id="myt6-01"
      title="Sistemas y ecuación de estado"
      level={LEVEL}
      dudas={F01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El sistema y el ambiente",
          eyebrow: "qué se estudia",
          textos: [
            <Fragment key={0}>
              <p>El <strong>sistema</strong> es la parte que se estudia: aquí, el gas de un cilindro. La <strong>frontera</strong> lo separa del ambiente.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Por la frontera pueden pasar calor, trabajo o materia. Si no pasa materia, el sistema es <strong>cerrado</strong> y sus moles no cambian.</p>
              <Note tone="blue">Pared adiabática: no deja pasar calor. Pared rígida: no se mueve, así que no hay trabajo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SistemaFigure beat={beat} />,
        },
        {
          titulo: "La ecuación de los gases ideales",
          eyebrow: "p, V, T y n",
          textos: [
            <Fragment key={0}>
              <p>Un gas en equilibrio se describe con su presión, su volumen y su temperatura. Las tres están relacionadas:</p>
              <Formula tex={String.raw`p\,V = n\,R\,T`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Con dos de ellas se halla la tercera.</p>
              <Formula tex={String.raw`R = 8{,}314\ \frac{\mathrm{J}}{\mathrm{mol\cdot K}}`} />
              <Note tone="red">T va siempre en kelvin. Con R en julios, p en pascales y V en metros cúbicos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VariablesFigure beat={beat} />,
        },
        {
          titulo: "Entre dos estados",
          eyebrow: "sin conocer los moles",
          textos: [
            <Fragment key={0}>
              <p>Si el gas es el mismo, n y R no cambian al pasar de un estado a otro.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Por eso el cociente pV/T vale lo mismo en los dos:</p>
              <Formula tex={String.raw`\frac{p_1\,V_1}{T_1} = \frac{p_2\,V_2}{T_2}`} />
              <p>Aquí p y V pueden ir en cualquier unidad, si es la misma en los dos lados.</p>
            </Fragment>,
          ],
          figura: (beat) => <DosEstadosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el estado que falta",
        lead: <>Se conoce el estado inicial de un gas y dos datos del final. Se pide el tercero, o los moles.</>,
        caption: "Si preguntan por los moles, hace falta pV = nRT con unidades del SI.",
        steps: [
          { tex: String.raw`T = t + 273`, reason: "Todas las temperaturas, a kelvin." },
          { tex: String.raw`n = \frac{p_1\,V_1}{R\,T_1}`, reason: "Si piden los moles: presión en pascales y volumen en metros cúbicos." },
          { tex: String.raw`\frac{p_1\,V_1}{T_1} = \frac{p_2\,V_2}{T_2}`, reason: "Si no los piden, se relacionan los dos estados." },
          { tex: String.raw`V_2 = V_1\,\frac{p_1}{p_2}\,\frac{T_2}{T_1}`, reason: "Se despeja la incógnita. Lo que no cambie se simplifica." },
          { tex: String.raw`p_2 > p_1 \Rightarrow V_2 < V_1`, reason: "Se comprueba el sentido: más presión comprime y más temperatura dilata." },
        ],
      }}
      reto={{
        titulo: "Reto: hasta dónde baja el pistón",
        lead: <>Un gas ocupa <strong>6 L</strong> a <strong>1 bar</strong> y <strong>300 K</strong>. Se comprime y se calienta hasta <strong>2 bar</strong> y <strong>400 K</strong>. Coloca el pistón.</>,
        caption: "Arrastra el pistón de la derecha (de litro en litro).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure V={state.V} solved={result?.ok === true} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
