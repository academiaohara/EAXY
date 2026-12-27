"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, Vec } from "./espira";
import { D03_DOUBTS } from "./tema4-dudas";
import { LEVEL, R3, checkR3 } from "./tema4";
import { Carga, Traza } from "./tema4-piezas";

/** Ondas y Electromagnetismo · Tema 4 · 3. Campos E y B juntos. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: enRango(s.k, R3.min, R3.max) ? s.k! : R3.inicial, checked: s.checked === true };
};

/** Placas horizontales: la de arriba, positiva. */
function Placas({ x0, x1, y0, y1 }: { x0: number; x1: number; y0: number; y1: number }) {
  return (
    <g>
      {[y0, y1].map((y, k) => (
        <g key={y}>
          <rect x={x0} y={y - 7} width={x1 - x0} height={14} rx={3} fill="#c8d1de" stroke={CAL.ink} strokeWidth={1.6} />
          {Array.from({ length: 5 }, (_, i) => (
            <T key={i} x={x0 + 30 + (i * (x1 - x0 - 60)) / 4} y={k ? y + 27 : y - 14} size={19} bold color={k ? EM.B : EM.I}>{k ? "−" : "+"}</T>
          ))}
        </g>
      ))}
    </g>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Entre dos placas y con un campo magnético, la carga sufre dos fuerzas">
      <Placas x0={60} x1={420} y0={60} y1={260} />
      <Vec x1={90} y1={80} x2={90} y2={140} color={EM.E} label="E" lx={108} ly={118} />
      {beat >= 1 && <Campo x={120} y={80} w={300} h={160} sentido="entrante" paso={50} />}
      <Vec x1={240} y1={160} x2={320} y2={160} color={EM.v} label="v" />
      <Vec x1={240} y1={160} x2={240} y2={225} label="qE" lx={266} ly={222} />
      {beat >= 1 && <Vec x1={240} y1={160} x2={240} y2={95} label="qvB" lx={275} ly={104} />}
      <Carga x={240} y={160} />
    </Lienzo>
  );
}

function SelectorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Selector de velocidades: solo pasa recta la partícula con v igual a E entre B">
      <Placas x0={100} x1={390} y0={70} y1={250} />
      <Campo x={120} y={90} w={260} h={140} sentido="entrante" paso={52} />
      <Carga x={60} y={160} />
      <Traza d="M75,160 H450" color={CAL.ok} w={3.2} />
      <T x={448} y={146} size={17} bold color={CAL.ok}>v = E/B</T>
      {beat >= 1 && (
        <>
          <Traza d="M75,160 C200,160 280,130 350,84" color={EM.v} dashed />
          <T x={404} y={108} size={17} bold color={EM.v}>más rápida</T>
          <Traza d="M75,160 C200,160 270,190 340,236" color={CAL.muted} dashed />
          <T x={404} y={228} size={17} bold color={CAL.muted}>más lenta</T>
        </>
      )}
    </Lienzo>
  );
}

function BarraFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Barra que se mueve: las cargas se separan hasta que el campo eléctrico compensa la fuerza magnética">
      <Campo x={70} y={30} w={360} h={260} sentido="entrante" paso={52} />
      <rect x={214} y={45} width={34} height={230} rx={8} fill="#c8d1de" stroke={CAL.ink} strokeWidth={1.8} />
      <Vec x1={255} y1={160} x2={345} y2={160} color={EM.v} label="v" />
      <Carga x={231} y={70} />
      <Carga x={231} y={250} signo={-1} />
      {beat >= 1 && <Vec x1={190} y1={95} x2={190} y2={225} color={EM.E} label="E" lx={168} ly={166} />}
    </Lienzo>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const y = 150 - 26 * k;
  // Fuerza neta hacia arriba proporcional a qvB − qE.
  const neta = k - R3.objetivo;
  return (
    <Lienzo label="Reto: ajusta el campo magnético del selector" interactive>
      <Placas x0={60} x1={350} y0={55} y1={245} />
      {k !== 0 && <Campo x={90} y={75} w={240} h={150} sentido={k > 0 ? "entrante" : "saliente"} paso={60} />}
      <Carga x={40} y={150} />
      <Traza d={`M55,150 C170,150 270,${150 - neta * 9} 360,${150 - neta * 22}`} color={solved ? CAL.ok : EM.v} w={3.4} />
      <line x1={420} y1={46} x2={420} y2={254} stroke={CAL.ink} strokeWidth={2} />
      <T x={420} y={34} size={16} bold color={EM.B}>entrante</T>
      <T x={420} y={278} size={16} bold color={EM.B}>saliente</T>
      <line x1={408} y1={150} x2={432} y2={150} stroke={CAL.ink} strokeWidth={2} />
      <Lectura x={70} y={280} w={300} lines={[k === 0 ? "B = 0" : `B = 0,${Math.abs(k)} T ${k > 0 ? "entrante" : "saliente"}`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={420}
        y={y}
        label={`Campo magnético: ${k} décimas de tesla`}
        color={solved ? CAL.ok : EM.B}
        step={26}
        onMove={(_, my) => {
          const n = Math.min(R3.max, Math.max(R3.min, Math.round((150 - my) / 26))) + 0;
          if (n !== k) onChange(n);
        }}
      />
    </Lienzo>
  );
}

export default function D03Selector() {
  const [state, setState] = useNotebookState("oye4-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.k) : null;
  return (
    <Leccion
      id="oye4-03"
      title="Campos E y B juntos"
      level={LEVEL}
      dudas={D03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos fuerzas a la vez",
          eyebrow: "eléctrica y magnética",
          textos: [
            <p key={0}>El campo eléctrico empuja a la carga aunque esté quieta: en la dirección de E.</p>,
            <Fragment key={1}>
              <p>El magnético añade la suya. La total es la suma vectorial:</p>
              <Formula tex={String.raw`\vec{F} = q\,(\vec{E} + \vec{v}\times\vec{B}) = m\,\vec{a}`} />
            </Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "Sin desviarse",
          eyebrow: "selector de velocidades",
          textos: [
            <Fragment key={0}>
              <p>Sigue recta si las dos fuerzas se anulan:</p>
              <Formula tex={String.raw`q\,E = q\,v\,B \;\Rightarrow\; v = \dfrac{E}{B}`} />
            </Fragment>,
            <p key={1}>Si va más rápida gana la magnética; si va más lenta, la eléctrica.</p>,
          ],
          figura: (beat) => <SelectorFigure beat={beat} />,
        },
        {
          titulo: "Una barra que avanza",
          eyebrow: "las cargas se separan",
          textos: [
            <p key={0}>En una barra que se mueve, v × B arrastra las positivas a un extremo y los electrones al otro.</p>,
            <Fragment key={1}>
              <p>Se acumulan hasta que su campo eléctrico compensa:</p>
              <Formula tex={String.raw`\vec{E} = -\,\vec{v}\times\vec{B}`} />
              <Note>Entre placas, en cambio, E = ΔV / d.</Note>
            </Fragment>,
          ],
          figura: (beat) => <BarraFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: que no se desvíe",
        lead: "Se conocen la velocidad y E (o la tensión entre placas). Se pide B.",
        caption: "Da siempre módulo, dirección y sentido.",
        steps: [
          { tex: String.raw`E = \dfrac{\Delta V}{d}`, reason: "De la placa de más potencial a la de menos." },
          { tex: String.raw`q\,\vec{E} + q\,\vec{v}\times\vec{B} = 0`, reason: "La fuerza total debe ser nula." },
          { tex: String.raw`\vec{v}\times\vec{B} = -\vec{E}`, reason: "De aquí sale el sentido de B." },
          { tex: String.raw`B = \dfrac{E}{v}`, reason: "Con B perpendicular a v." },
        ],
      }}
      reto={{
        titulo: "Reto: que pase recto",
        lead: <>Protón con v = 3·10⁵ m/s y E = 6·10⁴ V/m hacia abajo. Ajusta <strong>B</strong> para que no se desvíe.</>,
        caption: "Arrastra el punto de la escala: hacia arriba, B entrante.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure k={state.k} solved={result?.ok === true} onChange={(k) => setState({ k, checked: false })} />,
      }}
    />
  );
}
