"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, Linea, Rampa, Superficie, dirRampa, enRampa } from "./escenas";
import { Barras, CotaPx, EN, Terreno } from "./energia";
import { C06_DOUBTS } from "./tema3-dudas";
import { LEVEL, R6, checkR6 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 6. Energía con rozamiento. */

type State = { d: number; checked: boolean };
const INITIAL: State = { d: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d: enRango(s.d, R6.min, R6.max, R6.step) ? s.d : R6.initial, checked: s.checked === true };
};

function BalanceFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Energía mecánica en A y en B: la diferencia es el trabajo del rozamiento">
      <Barras x={76} y={240} px={1.7} ancho={60} barras={[{ label: "E_mA", v: 100, color: EN.c }]} titulo="al salir" />
      <Barras x={280} y={240} px={1.7} ancho={60} barras={[{ label: "E_mB", v: 65, color: EN.c }]} titulo="al llegar" />
      <Linea a={[140, 70]} b={[430, 70]} />
      {beat >= 1 && (
        <>
          <rect x={280} y={70} width={60} height={59.5} fill={EN.d} fillOpacity={0.16} stroke={EN.d} strokeWidth={1.6} strokeDasharray="5 4" />
          <T x={352} y={106} size={19} bold color={EN.d} anchor="start">F_r · d</T>
        </>
      )}
    </Lienzo>
  );
}

function PlanoFigure({ beat }: { beat: number }) {
  const O = [44, 264] as const;
  const f = enRampa(O, 27);
  const c = f(210, 22);
  return (
    <Lienzo label="Bloque que baja por un plano inclinado rugoso: altura y distancia recorrida">
      <Rampa o={O} L={410} ang={27} label="α" />
      <Bloque p={f(350)} w={56} h={44} ang={27} />
      <T x={f(350, 62)[0]} y={f(350, 62)[1]} size={19} bold>A</T>
      <CotaPx a={[430, 104]} b={[430, 264]} label="h" off={[22, 0]} anchor="start" />
      <T x={f(120, 30)[0]} y={f(120, 30)[1]} size={19} bold color={CAL.muted}>d</T>
      <T x={48} y={294} size={19} bold>B</T>
      {beat >= 1 && (
        <>
          <Bloque p={f(210)} w={56} h={44} ang={27} dashed color={CAL.muted} />
          <Fuerza p={c} v={dirRampa(27, 1, 74, 0)} color={FZ.R} label="F_r" off={[-4, -14]} />
          <Fuerza p={c} v={dirRampa(27, 1, 0, 78)} color={FZ.N} label="N" off={[-16, 2]} />
        </>
      )}
    </Lienzo>
  );
}

function MotorFigure({ beat }: { beat: number }) {
  const O = [60, 250] as const;
  const f = enRampa(O, 24);
  const c = f(200, 22);
  return (
    <Lienzo label="Un cable tira de un bloque cuesta arriba mientras el rozamiento lo frena">
      <Rampa o={O} L={390} ang={24} label="α" />
      <Bloque p={f(200)} w={64} h={44} ang={24} />
      <Fuerza p={c} v={dirRampa(24, 1, 116, 0)} color={FZ.T} label="F" off={[10, -10]} />
      <T x={110} y={60} size={18} bold color={FZ.T}>da energía</T>
      {beat >= 1 && (
        <>
          <Fuerza p={f(168, 6)} v={dirRampa(24, 1, -70, 0)} color={FZ.R} label="F_r" off={[-2, -14]} />
          <T x={110} y={86} size={18} bold color={FZ.R}>quita energía</T>
        </>
      )}
    </Lienzo>
  );
}

const PM = 29;
const X0 = 146;
const YS = 250;

function RetoFigure({ d, solved, onChange }: { d: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x = X0 + d * PM;
  return (
    <Lienzo label="Reto: dónde se para un bloque que baja una rampa lisa y desliza por un suelo rugoso" interactive>
      <Terreno d={`M14,${YS - 3 * PM - 20} L40,${YS - 3 * PM - 20} C80,${YS - 3 * PM - 20} 90,${YS} ${X0},${YS}`} cierre={`L${X0},${YS + 14} L14,${YS + 14}`} />
      <Bloque p={[28, YS - 3 * PM - 20]} w={26} h={22} />
      <CotaPx a={[62, YS - 3 * PM - 20]} b={[62, YS]} label="3 m" off={[4, 24]} />
      <Superficie x1={X0} y1={YS} x2={462} y2={YS} />
      <T x={300} y={150} size={18} bold color={CAL.bad}>μ = 0,5</T>
      {[0, 2, 4, 6, 8, 10].map((k) => <T key={k} x={X0 + k * PM} y={YS + 34} size={16} color={CAL.muted}>{k === 10 ? "10 m" : k}</T>)}
      <Bloque p={[x, YS]} w={30} h={26} color={color} />
      <DraggablePoint
        x={x}
        y={YS - 13}
        label={`Se para a ${d} m`}
        color={color}
        step={PM}
        onMove={(mx) => {
          const next = Math.min(R6.max, Math.max(R6.min, Math.round((mx - X0) / PM)));
          if (next !== d) onChange(next || 0);
        }}
      />
      <T x={x} y={YS - 40} size={18} bold color={color}>{`${d} m`}</T>
    </Lienzo>
  );
}

export default function C06Rozamiento() {
  const [state, setState] = useNotebookState("myt3-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.d) : null;
  return (
    <Leccion
      id="myt3-06"
      title="Energía con rozamiento"
      level={LEVEL}
      dudas={C06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La energía que se pierde",
          eyebrow: "teorema de la energía mecánica",
          textos: [
            <>
              <p>El trabajo de las fuerzas <strong>no conservativas</strong> es lo que cambia la energía mecánica:</p>
              <Formula tex={String.raw`E_{mB} - E_{mA} = W_{\text{nc}}`} />
            </>,
            <>
              <p>El rozamiento de un cuerpo que desliza sobre una superficie fija quita energía. La parte perdida acaba como calor:</p>
              <Formula tex={String.raw`W_r = -F_r\,d`} />
              <Note tone="blue">d es la longitud recorrida, aunque el cuerpo vaya y vuelva.</Note>
            </>,
          ],
          figura: (beat) => <BalanceFigure beat={beat} />,
        },
        {
          titulo: "En un plano inclinado",
          eyebrow: "la normal decide cuánto se pierde",
          textos: [
            <p key="a">El bloque sale de A en reposo. La altura da la energía inicial, <M tex="mgh" />, y la distancia recorrida es <M tex="d = h/\mathrm{sen}\,\alpha" />.</p>,
            <>
              <p>En el plano, <M tex="N = mg\cos\alpha" />, y queda:</p>
              <Formula tex={String.raw`\tfrac12 mv_B^2 - mgh = -\mu mg\cos\alpha\,d`} />
              <Note tone="red">El trabajo del peso ya está dentro de mgh: no se vuelve a sumar.</Note>
            </>,
          ],
          figura: (beat) => <PlanoFigure beat={beat} />,
        },
        {
          titulo: "Fuerzas que dan energía",
          eyebrow: "motores, cables y personas",
          textos: [
            <>
              <p>Un motor o una persona que empuja a favor hace un trabajo positivo: la energía mecánica <strong>aumenta</strong>.</p>
              <Formula tex={String.raw`W_F = F\,d`} />
            </>,
            <>
              <p>Si además hay rozamiento, se suman los dos con su signo:</p>
              <Formula tex={String.raw`E_{mB} - E_{mA} = F d - F_r d`} />
              <Note tone="blue">Si se compensan, la energía mecánica no cambia aunque haya rozamiento.</Note>
            </>,
          ],
          figura: (beat) => <MotorFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: con rozamiento",
        lead: <>Un cuerpo desliza con rozamiento y se pide la velocidad al llegar, la distancia hasta pararse o el coeficiente.</>,
        caption: "En una ida y vuelta, el rozamiento frena en los dos sentidos: cuenta la distancia total.",
        steps: [
          { tex: String.raw`\sum F_n = 0 \Rightarrow N`, reason: "Se halla la normal con las fuerzas perpendiculares a la superficie." },
          { tex: String.raw`W_r = -\mu_d N\,d`, reason: "Trabajo del rozamiento en la distancia recorrida." },
          { tex: String.raw`E_{mB} - E_{mA} = W_r`, reason: "Final menos inicial. Si hay motor, se añade su trabajo." },
          { tex: String.raw`v_B,\ d\ \text{o}\ \mu_d`, reason: "Se despeja. En la energía mecánica de A y de B entran los muelles y las alturas." },
        ],
      }}
      reto={{
        titulo: "Reto: dónde se para",
        lead: <>Un bloque se suelta a <strong>3 m</strong> de altura en una rampa lisa y sigue por un suelo con <M tex="\mu_d = 0{,}5" />. Colócalo donde se para.</>,
        caption: "Arrastra el bloque por el suelo (de 1 en 1 m). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure d={state.d} solved={result?.ok === true} onChange={(d) => setState({ d, checked: false })} />,
      }}
    />
  );
}
