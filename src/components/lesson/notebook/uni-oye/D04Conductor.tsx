"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, Conductor, EM, Punta, Vec } from "./espira";
import { D04_DOUBTS } from "./tema4-dudas";
import { LEVEL, R4, checkR4, fuerzaTramo } from "./tema4";

/** Ondas y Electromagnetismo · Tema 4 · 4. Fuerza sobre un conductor. */

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { ...R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.x, R4.minX, R4.maxX) && enRango(s.y, R4.minY, R4.maxY) ? { x: s.x!, y: s.y!, checked: s.checked === true } : INITIAL;
};

function RectoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tramo recto con corriente en un campo entrante: la fuerza es perpendicular al cable y al campo">
      <Campo x={60} y={40} w={370} h={240} sentido="entrante" paso={52} />
      <Conductor d="M110,200 H370" w={9} />
      <Punta x={205} y={200} ang={0} s={1.3} />
      <T x={205} y={232} size={20} bold color={EM.I}>I</T>
      <T x={340} y={232} size={20} bold>L</T>
      {beat >= 1 && <Vec x1={240} y1={192} x2={240} y2={80} label="F" lx={264} ly={96} />}
      <T x={245} y={28} size={18} bold color={EM.B}>B entrante</T>
    </Lienzo>
  );
}

function DobladoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un cable doblado sufre la misma fuerza que el segmento recto que une sus extremos">
      <Campo x={60} y={30} w={370} h={260} sentido="entrante" paso={52} />
      <Conductor d="M100,220 L130,110 L200,250 L260,120 C330,60 360,200 390,220" />
      <Punta x={115} y={165} ang={-75} />
      <T x={92} y={248} size={20} bold>A</T>
      <T x={405} y={248} size={20} bold>C</T>
      {beat >= 1 && (
        <>
          <Vec x1={100} y1={220} x2={384} y2={220} color={CAL.ink} label="L" lx={300} ly={244} width={3.2} />
          <Vec x1={245} y1={220} x2={245} y2={55} label="F" lx={268} ly={66} />
        </>
      )}
    </Lienzo>
  );
}

function CerradaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="En una espira cerrada dentro de un campo uniforme, las fuerzas de los lados se anulan">
      <Campo x={60} y={30} w={370} h={260} sentido="entrante" paso={52} />
      <Conductor d="M150,95 H330 V225 H150 Z" />
      <Punta x={240} y={225} ang={0} />
      <Punta x={240} y={95} ang={180} />
      <Vec x1={240} y1={232} x2={240} y2={160} label="F₁" lx={266} ly={185} />
      <Vec x1={240} y1={88} x2={240} y2={160} label="F₃" lx={214} ly={140} />
      {beat >= 1 && (
        <>
          <Vec x1={338} y1={160} x2={270} y2={160} label="F₂" lx={368} ly={166} />
          <Vec x1={142} y1={160} x2={210} y2={160} label="F₄" lx={116} ly={166} />
        </>
      )}
    </Lienzo>
  );
}

const AX = 120;
const AY = 220;
const U = 42;

function RetoFigure({ c, solved, onChange }: { c: { x: number; y: number }; solved: boolean; onChange: (c: { x: number; y: number }) => void }) {
  const cx = AX + U * c.x;
  const cy = AY - U * c.y;
  const [fx, fy] = fuerzaTramo(c.x, c.y);
  const mx = (AX + cx) / 2;
  const my = (AY + cy) / 2;
  return (
    <Lienzo label="Reto: coloca el extremo C del cable" interactive>
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`v${i}`} x1={AX + U * i} y1={30} x2={AX + U * i} y2={280} stroke={CAL.grid} />
      ))}
      {Array.from({ length: 6 }, (_, j) => (
        <line key={`h${j}`} x1={AX - 40} y1={AY + U - U * j} x2={434} y2={AY + U - U * j} stroke={CAL.grid} />
      ))}
      <Conductor d={`M${AX},${AY} q-40,-90 30,-80 T${cx},${cy}`} w={5} />
      {(c.x !== 0 || c.y !== 0) && <Vec x1={AX} y1={AY} x2={cx} y2={cy} color={CAL.muted} width={2.4} />}
      {(c.x !== 0 || c.y !== 0) && <Vec x1={mx} y1={my} x2={mx + fx * 24} y2={my - fy * 24} color={solved ? CAL.ok : EM.F} label="F" />}
      <circle cx={AX} cy={AY} r={6} fill={CAL.ink} />
      <T x={AX - 18} y={AY + 20} size={19} bold>A</T>
      <T x={240} y={18} size={16} bold>I = 2 A de A a C; B = 0,5 T entrante</T>
      <Lectura x={130} y={284} w={300} lines={[`F_x = ${String(fx).replace("-", "−")} N; F_y = ${String(fy).replace("-", "−")} N`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={cx}
        y={cy}
        label={`Extremo C: ${c.x} metros en x, ${c.y} en y`}
        color={solved ? CAL.ok : EM.v}
        step={U}
        onMove={(px, py) => {
          const x = Math.min(R4.maxX, Math.max(R4.minX, Math.round((px - AX) / U)));
          const y = Math.min(R4.maxY, Math.max(R4.minY, Math.round((AY - py) / U))) + 0;
          if (x !== c.x || y !== c.y) onChange({ x, y });
        }}
      />
    </Lienzo>
  );
}

export default function D04Conductor() {
  const [state, setState] = useNotebookState("oye4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  return (
    <Leccion
      id="oye4-04"
      title="Fuerza sobre un conductor"
      level={LEVEL}
      dudas={D04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un tramo recto",
          eyebrow: "I L × B",
          textos: [
            <p key={0}>Una corriente son cargas en movimiento: el campo empuja el cable.</p>,
            <Fragment key={1}>
              <p>L va en el sentido de la corriente.</p>
              <Formula tex={String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`} />
              <Formula tex={String.raw`F = I\,L\,B\,\sin\theta`} />
            </Fragment>,
          ],
          figura: (beat) => <RectoFigure beat={beat} />,
        },
        {
          titulo: "Un cable doblado",
          eyebrow: "une los extremos",
          textos: [
            <p key={0}>Cable de cualquier forma, de A a C, en un campo <strong>uniforme</strong>.</p>,
            <Fragment key={1}>
              <p>La fuerza total es la de un tramo recto de A a C:</p>
              <Formula tex={String.raw`\vec{F} = I\,\overrightarrow{AC}\times\vec{B}`} />
            </Fragment>,
          ],
          figura: (beat) => <DobladoFigure beat={beat} />,
        },
        {
          titulo: "Espira cerrada",
          eyebrow: "campo uniforme",
          textos: [
            <p key={0}>Los lados enfrentados llevan la corriente al revés: sus fuerzas se anulan.</p>,
            <Fragment key={1}>
              <p>Si A y C coinciden, el vector es cero:</p>
              <Formula tex={String.raw`\vec{F}_{\text{total}} = 0`} />
              <Note tone="red">Solo si B es uniforme. Junto a un hilo recto no lo es.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CerradaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un cable",
        lead: "Se conocen el recorrido de la corriente y el campo. Se pide la fuerza, por tramos o total.",
        caption: "En tres dimensiones, escribe L y B con i, j, k.",
        steps: [
          { tex: String.raw`\vec{L} = \vec{r}_{\text{fin}} - \vec{r}_{\text{ini}}`, reason: "Primer y último punto según la corriente." },
          { tex: String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`, reason: "Producto vectorial con el ciclo i, j, k." },
          { tex: String.raw`\vec{F}_{\text{arco}} = -\sum \vec{F}_{\text{rectos}}`, reason: "En un circuito cerrado y B uniforme, un tramo curvo sale de los demás." },
        ],
      }}
      reto={{
        titulo: "Reto: la fuerza pedida",
        lead: <>Coloca el extremo C para que la fuerza total tenga <strong>F_x = −2 N</strong> y <strong>F_y = 3 N</strong>.</>,
        caption: "Arrastra C. Cada cuadro mide 1 m.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure c={state} solved={result?.ok === true} onChange={(c) => setState({ ...c, checked: false })} />,
      }}
    />
  );
}
