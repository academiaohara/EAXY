"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bola, CotaPx } from "./energia";
import { Bloque, Cuerda, FZ, Fuerza, Linea, PuntoPx, Superficie } from "./escenas";
import { Disco, Giro } from "./solido";
import { D07_DOUBTS } from "./tema4-dudas";
import { LEVEL, R7, checkR7 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 7. Rotación alrededor de un eje fijo. */

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: enRango(s.r, R7.min, R7.max, R7.step) ? s.r : R7.initial, checked: s.checked === true };
};

function EjeFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Disco con eje fijo y una fuerza tangente en el borde; al lado, la comparación con la segunda ley">
      <Disco c={[150, 160]} r={96} marca={35} />
      <Fuerza p={[150, 64]} v={[96, 0]} color={FZ.T} label="F" off={[14, -6]} />
      <Linea a={[150, 160]} b={[150, 64]} color={CAL.g} />
      <T x={136} y={120} size={19} bold color={CAL.g}>R</T>
      <Giro c={[150, 160]} r={56} desde={-40} hasta={-150} color={CAL.p} />
      <T x={166} y={242} size={19} bold color={CAL.p}>α</T>
      {beat >= 1 &&
        [["F", "M"], ["m", "I"], ["a", "α"]].map(([a, b], k) => (
          <g key={a}>
            <T x={330} y={110 + k * 54} size={22} bold color={CAL.f}>{a}</T>
            <FlechaPx x1={352} y1={103 + k * 54} x2={396} y2={103 + k * 54} color={CAL.muted} />
            <T x={420} y={110 + k * 54} size={22} bold color={CAL.p}>{b}</T>
          </g>
        ))}
    </Lienzo>
  );
}

function PoleaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Polea con masa y dos bloques: las tensiones a cada lado son distintas">
      <Superficie x1={150} y1={24} x2={290} y2={24} lado={-1} />
      <Linea a={[220, 24]} b={[220, 96]} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d="M162,214 V96 M278,184 V96" />
      <Disco c={[220, 96]} r={58} />
      <Bloque p={[162, 252]} w={46} h={38} label="m₁" />
      <Bloque p={[278, 236]} w={62} h={52} label="m₂" color={CAL.p} />
      <Fuerza p={[162, 112]} v={[0, 58]} color={FZ.T} label="T₁" off={[-20, -8]} />
      <Fuerza p={[278, 112]} v={[0, 66]} color={FZ.T} label="T₂" off={[22, -14]} />
      <Giro c={[220, 96]} r={34} desde={150} hasta={20} color={CAL.p} />
      {beat >= 1 && (
        <>
          <Fuerza p={[346, 196]} v={[0, 56]} color={CAL.g} label="a" off={[16, 0]} />
          <Fuerza p={[104, 246]} v={[0, -56]} color={CAL.g} label="a" off={[-14, 6]} />
          <T x={400} y={100} size={20} bold color={CAL.g}>a = αR</T>
        </>
      )}
    </Lienzo>
  );
}

function AngularFigure({ beat }: { beat: number }) {
  const par = (cx: number, r: number, w: number, t: string) => (
    <g>
      <line x1={cx - r} y1={150} x2={cx + r} y2={150} stroke={CAL.axis} strokeWidth={4} />
      <Bola p={[cx - r, 150]} r={15} />
      <Bola p={[cx + r, 150]} r={15} />
      <PuntoPx p={[cx, 150]} r={6} color={CAL.bad} />
      <Giro c={[cx, 150]} r={24} desde={20} hasta={20 + w} color={CAL.p} />
      <T x={cx} y={230} size={18} bold color={CAL.muted}>{t}</T>
    </g>
  );
  return (
    <Lienzo label="Dos masas que giran: al acercarlas al eje, el momento de inercia baja y la velocidad sube">
      {par(130, 92, 90, "I grande; ω pequeña")}
      {beat >= 1 && par(370, 48, 250, "I pequeña; ω grande")}
    </Lienzo>
  );
}

const PX = 1.3;
const C = [170, 166] as const;

function RetoFigure({ r, solved, onChange }: { r: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = C[1] - r * PX;
  return (
    <Lienzo label="Reto: distancia al eje a la que hay que aplicar una fuerza para que el disco gire con la aceleración pedida" interactive>
      <Disco c={C} r={100 * PX} />
      <T x={C[0]} y={C[1] + 60} size={18} bold color={CAL.f}>I = 3 kg m²</T>
      <Giro c={C} r={26} desde={-140} hasta={-40} color={CAL.bad} />
      <T x={C[0] - 74} y={C[1] + 24} size={17} bold color={CAL.bad}>2 N m</T>
      <Linea a={C} b={[C[0], y]} color={color} />
      <FlechaPx x1={C[0]} y1={y} x2={C[0] + 96} y2={y} color={color} width={4} />
      <T x={C[0] + 60} y={y - 12} size={18} bold color={color}>20 N</T>
      <Linea a={[330, C[1]]} b={[430, C[1]]} />
      <CotaPx a={[400, y]} b={[400, C[1]]} label="r" off={[24, 0]} anchor="start" />
      <Lectura x={350} y={250} w={116} lines={[`r = ${r} cm`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={C[0]}
        y={y}
        label={`Fuerza aplicada a ${r} cm del eje`}
        color={color}
        step={PX * R7.step}
        onMove={(_, my) => {
          const next = Math.min(R7.max, Math.max(R7.min, Math.round((C[1] - my) / PX / R7.step) * R7.step));
          if (next !== r) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D07Rotacion() {
  const [state, setState] = useNotebookState("myt4-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.r) : null;
  return (
    <Leccion
      id="myt4-07"
      title="Rotación con eje fijo y poleas con masa"
      level={LEVEL}
      dudas={D07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La segunda ley de la rotación",
          eyebrow: "momentos en lugar de fuerzas",
          textos: [
            <>
              <p>En un cuerpo que gira alrededor de un eje fijo, los momentos producen <strong>aceleración angular</strong>:</p>
              <Formula tex={String.raw`\sum M = I\,\alpha`} />
              <p>M e I se toman respecto del eje.</p>
            </>,
            <p key="b">Es la segunda ley cambiando fuerza por momento, masa por momento de inercia y aceleración por aceleración angular. Si α es constante, valen las ecuaciones del movimiento circular uniformemente acelerado.</p>,
          ],
          figura: (beat) => <EjeFigure beat={beat} />,
        },
        {
          titulo: "Poleas con masa",
          eyebrow: "las dos tensiones son distintas",
          textos: [
            <>
              <p>Para que la polea gire cada vez más deprisa hace falta un momento neto, así que la tensión <strong>no es la misma</strong> a los dos lados:</p>
              <Formula tex={String.raw`(T_2 - T_1)\,R = I\,\alpha`} />
            </>,
            <>
              <p>Se escribe la segunda ley de cada bloque y la de la polea. Si la cuerda no desliza, <M tex="a = \alpha R" />:</p>
              <Formula tex={String.raw`a = \frac{(m_2 - m_1)\,g}{m_1 + m_2 + I/R^2}`} />
              <Note tone="blue">La polea cuenta como una masa I/R² añadida al conjunto.</Note>
            </>,
          ],
          figura: (beat) => <PoleaFigure beat={beat} />,
        },
        {
          titulo: "Momento angular",
          eyebrow: "se conserva si no hay momento exterior",
          textos: [
            <>
              <p>El momento angular respecto del eje es:</p>
              <Formula tex={String.raw`L = I\,\omega`} />
              <p>Solo lo cambia el momento de las fuerzas exteriores.</p>
            </>,
            <>
              <p>Si ese momento es nulo, L se conserva. Al acercar la masa al eje, I baja y ω sube:</p>
              <Formula tex={String.raw`I_1\,\omega_1 = I_2\,\omega_2`} />
              <Note tone="red">La energía cinética no se conserva: aumenta con el trabajo de acercar las masas.</Note>
            </>,
          ],
          figura: (beat) => <AngularFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: bloques y una polea con masa",
        lead: <>Uno o varios bloques cuelgan de una polea o un tambor con masa y se pide la aceleración o una tensión.</>,
        caption: "El sentido positivo se elige siguiendo la cuerda: el mismo para los bloques y para el giro.",
        steps: [
          { tex: String.raw`\sum F = m\,a`, reason: "Se escribe la segunda ley de cada bloque, con una tensión distinta en cada tramo de cuerda." },
          { tex: String.raw`\sum M = I\,\alpha`, reason: "Se escribe la de la polea. El brazo de cada tensión es el radio." },
          { tex: String.raw`a = \alpha R`, reason: "La cuerda no desliza y une los dos movimientos." },
          { tex: String.raw`a \Rightarrow T_1,\ T_2`, reason: "Se dividen los momentos entre R, se suman las ecuaciones y se despeja a. Con ella salen las tensiones." },
        ],
      }}
      reto={{
        titulo: "Reto: dónde tirar del disco",
        lead: <>El eje frena con un momento de <strong>2 N m</strong>. Aplica la fuerza de 20 N a la distancia del eje que da al disco <strong>α = 2 rad/s²</strong>.</>,
        caption: "Arrastra la fuerza por el radio (de 10 en 10 cm).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure r={state.r} solved={result?.ok === true} onChange={(r) => setState({ r, checked: false })} />,
      }}
    />
  );
}
