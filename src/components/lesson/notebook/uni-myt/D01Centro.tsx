"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Linea } from "./escenas";
import { Apoyo, BarraSolida, CentroMasas, RELLENO } from "./solido";
import { D01_DOUBTS } from "./tema4-dudas";
import { LEVEL, R1, checkR1 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 1. Centro de masas. */

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: R1.initial[0], y: R1.initial[1], checked: false };
const entero = (v: unknown, k: 0 | 1): v is number => Number.isInteger(v) && (v as number) >= R1.min[k] && (v as number) <= R1.max[k];
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: entero(s.x, 0) ? s.x : INITIAL.x, y: entero(s.y, 1) ? s.y : INITIAL.y, checked: s.checked === true };
};

const Masa = ({ x, y, r, label, color = CAL.f }: { x: number; y: number; r: number; label: string; color?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={RELLENO} stroke={color} strokeWidth={1.8} />
    <T x={x} y={y + 6} size={17} bold>{label}</T>
  </g>
);

function DosMasasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos masas unidas por una barra ligera y su centro de masas, más cerca de la mayor">
      <BarraSolida a={[90, 140]} b={[390, 140]} g={6} color={CAL.axis} />
      <Masa x={90} y={140} r={42} label="3m" />
      <Masa x={390} y={140} r={24} label="m" />
      {beat >= 1 && (
        <>
          <Apoyo p={[165, 144]} h={40} />
          <CentroMasas p={[165, 140]} />
          <T x={165} y={118} size={19} bold>C</T>
          <CotaPx a={[90, 220]} b={[165, 220]} label="d/4" />
          <CotaPx a={[165, 220]} b={[390, 220]} label="3d/4" />
        </>
      )}
    </Lienzo>
  );
}

function ContinuoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Barra dividida en trozos pequeños de masa dm; el centro de masas suma la posición de cada trozo">
      <defs>
        <linearGradient id="myt4-densidad" x1="0" x2="1">
          <stop offset="0" stopColor="#eff6ff" />
          <stop offset="1" stopColor="#1d4ed8" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect x={60} y={120} width={360} height={36} rx={3} fill={beat >= 1 ? "url(#myt4-densidad)" : RELLENO} stroke={CAL.f} strokeWidth={1.8} />
      <rect x={300} y={120} width={16} height={36} fill={CAL.g} fillOpacity={0.55} stroke={CAL.g} strokeWidth={1.6} />
      <T x={308} y={106} size={19} bold color={CAL.g}>dm</T>
      <Linea a={[60, 156]} b={[60, 220]} />
      <Linea a={[308, 156]} b={[308, 200]} />
      <CotaPx a={[60, 192]} b={[308, 192]} label="x" />
      <Linea a={[240, 74]} b={[240, 170]} />
      <T x={240} y={66} size={17} bold color={CAL.muted}>centro geométrico</T>
      <CentroMasas p={[beat >= 1 ? 276 : 240, 138]} />
      {beat >= 1 && <T x={240} y={262} size={18} bold color={CAL.f}>más densa a la derecha: C se desplaza hacia allí</T>}
    </Lienzo>
  );
}

function PartesFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Placa en L dividida en dos rectángulos, cada uno con su centro">
        <path d="M130,60 H210 V200 H350 V270 H130 Z" fill={RELLENO} stroke={CAL.f} strokeWidth={2} strokeLinejoin="round" />
        <Linea a={[130, 200]} b={[210, 200]} />
        <CentroMasas p={[170, 130]} color={CAL.muted} />
        <CentroMasas p={[240, 235]} color={CAL.muted} />
        <Linea a={[170, 130]} b={[240, 235]} color={CAL.g} />
        <CentroMasas p={[211, 191]} color={CAL.g} />
        <T x={192} y={112} size={18} bold color={CAL.muted}>1</T>
        <T x={266} y={242} size={18} bold color={CAL.muted}>2</T>
        <T x={238} y={186} size={19} bold color={CAL.g}>C</T>
      </Lienzo>
    );
  return (
    <Lienzo label="Disco con un agujero: el hueco se cuenta como una masa negativa">
      <path d="M110,160 a120,120 0 1 0 240,0 a120,120 0 1 0 -240,0 M230,160 a50,50 0 1 1 100,0 a50,50 0 1 1 -100,0" fill={RELLENO} fillRule="evenodd" stroke={CAL.f} strokeWidth={2} />
      <T x={280} y={146} size={20} bold color={CAL.bad}>−m₂</T>
      <Linea a={[70, 160]} b={[400, 160]} />
      <CentroMasas p={[230, 160]} color={CAL.muted} />
      <CentroMasas p={[204, 160]} color={CAL.g} />
      <T x={200} y={142} size={19} bold color={CAL.g}>C</T>
    </Lienzo>
  );
}

const PX = 52;
const [OX, OY] = [66, 276];
const X = (x: number) => OX + x * PX;
const Y = (y: number) => OY - y * PX;

function RetoFigure({ x, y, solved, onChange }: { x: number; y: number; solved: boolean; onChange: (x: number, y: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: colocar una masa de 2 kg para que el centro de masas quede en el punto marcado" interactive>
      {Array.from({ length: 7 }, (_, k) => <line key={`v${k}`} x1={X(k)} y1={Y(4)} x2={X(k)} y2={Y(0)} stroke={CAL.grid} strokeWidth={1.2} />)}
      {Array.from({ length: 5 }, (_, k) => <line key={`h${k}`} x1={X(0)} y1={Y(k)} x2={X(6)} y2={Y(k)} stroke={CAL.grid} strokeWidth={1.2} />)}
      <line x1={X(0)} y1={Y(4.3)} x2={X(0)} y2={Y(0)} stroke={CAL.axis} strokeWidth={1.8} />
      <line x1={X(0)} y1={Y(0)} x2={X(6.4)} y2={Y(0)} stroke={CAL.axis} strokeWidth={1.8} />
      {[2, 4, 6].map((k) => <T key={k} x={X(k)} y={OY + 38} size={16} color={CAL.muted}>{k}</T>)}
      {[1, 2, 3, 4].map((k) => <T key={k} x={OX - 14} y={Y(k) + 5} size={16} color={CAL.muted}>{k}</T>)}
      <Masa x={X(0)} y={Y(0)} r={24} label="3 kg" />
      <Masa x={X(4)} y={Y(0)} r={22} label="1 kg" />
      <CentroMasas p={[X(2), Y(1)]} color={CAL.g} />
      <T x={X(2) + 22} y={Y(1) - 8} size={19} bold color={CAL.g}>C</T>
      <T x={X(x) + 36} y={Y(y) - 12} size={17} bold color={color}>2 kg</T>
      <Lectura x={394} y={8} w={82} lines={[`(${x}; ${y})`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={X(x)}
        y={Y(y)}
        label={`Masa de 2 kg en (${x}; ${y})`}
        color={color}
        step={PX}
        onMove={(mx, my) => {
          const nx = Math.min(R1.max[0], Math.max(R1.min[0], Math.round((mx - OX) / PX)));
          const ny = Math.min(R1.max[1], Math.max(R1.min[1], Math.round((OY - my) / PX)));
          if (nx !== x || ny !== y) onChange(nx, ny);
        }}
      />
    </Lienzo>
  );
}

export default function D01Centro() {
  const [state, setState] = useNotebookState("myt4-01", INITIAL, validate);
  const result = state.checked ? checkR1([state.x, state.y]) : null;
  return (
    <Leccion
      id="myt4-01"
      title="Centro de masas"
      level={LEVEL}
      dudas={D01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La posición media de la masa",
          eyebrow: "cada punto pesa según su masa",
          textos: [
            <>
              <p>El <strong>centro de masas</strong> es la media de las posiciones, contando más las de mayor masa:</p>
              <Formula tex={String.raw`\vec{r}_C = \frac{\sum m_i\,\vec{r}_i}{\sum m_i}`} />
            </>,
            <>
              <p>Con dos masas está en la recta que las une, más cerca de la mayor. Las distancias van al revés que las masas.</p>
              <Note tone="blue">Es el punto por el que se podría sostener el conjunto sin que girase.</Note>
            </>,
          ],
          figura: (beat) => <DosMasasFigure beat={beat} />,
        },
        {
          titulo: "Cuerpos continuos",
          eyebrow: "la suma se convierte en integral",
          textos: [
            <>
              <p>El cuerpo se parte en trozos de masa dm:</p>
              <Formula tex={String.raw`x_C = \frac{\int x\,dm}{\int dm}`} />
              <p>Si es <strong>homogéneo</strong> y tiene un centro de simetría, C está en él.</p>
            </>,
            <>
              <p>dm se escribe con la densidad: <M tex="\lambda\,dx" /> en una línea, <M tex="\sigma\,dS" /> en una superficie y <M tex="\rho\,dV" /> en un volumen.</p>
              <p>Si la densidad cambia, C se va hacia la parte más densa.</p>
            </>,
          ],
          figura: (beat) => <ContinuoFigure beat={beat} />,
        },
        {
          titulo: "Por partes",
          eyebrow: "sin integrar",
          textos: [
            <>
              <p>Un cuerpo compuesto se divide en piezas conocidas. Cada pieza cuenta como un punto con toda su masa en su centro:</p>
              <Formula tex={String.raw`x_C = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}`} />
            </>,
            <>
              <p>Un <strong>hueco</strong> es una pieza con masa negativa: se resta arriba y abajo.</p>
              <Note tone="red">C puede quedar fuera del material, como en un anillo.</Note>
            </>,
          ],
          figura: (beat) => <PartesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el centro de masas",
        lead: <>Se da un conjunto de masas o una figura homogénea y se pide su centro de masas.</>,
        caption: "En una placa homogénea las masas se pueden cambiar por las áreas: la densidad se simplifica.",
        steps: [
          { tex: String.raw`O,\ x,\ y`, reason: "Se eligen los ejes. Si hay un eje de simetría, se aprovecha: C está sobre él." },
          { tex: String.raw`m_i,\ (x_i,\ y_i)`, reason: "Se divide en piezas y se anota la masa o el área y el centro de cada una." },
          { tex: String.raw`x_C = \frac{\sum m_i x_i}{\sum m_i}`, reason: "Se calcula la coordenada x. Los huecos restan." },
          { tex: String.raw`y_C = \frac{\sum m_i y_i}{\sum m_i}`, reason: "Se repite con la y. Si la densidad varía, las sumas son integrales." },
        ],
      }}
      reto={{
        titulo: "Reto: mover el centro de masas",
        lead: <>Hay <strong>3 kg</strong> en el origen y <strong>1 kg</strong> en (4; 0). Coloca la masa de <strong>2 kg</strong> para que el centro de masas del conjunto sea C.</>,
        caption: "Arrastra la masa morada por la cuadrícula. Las distancias están en metros.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure x={state.x} y={state.y} solved={result?.ok === true} onChange={(x, y) => setState({ x, y, checked: false })} />,
      }}
    />
  );
}
