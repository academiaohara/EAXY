"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bloque, Cuerda, FZ, Fuerza, Linea, PuntoPx, Rampa, Superficie, dirRampa, enRampa } from "./escenas";
import { B06_DOUBTS } from "./tema2-dudas";
import { LEVEL, R6, checkR6 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 6. Dinámica del movimiento circular. */

type State = { N: number; checked: boolean };
const INITIAL: State = { N: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { N: enRango(s.N, R6.min, R6.max, R6.step) ? s.N : R6.initial, checked: s.checked === true };
};

const Bola = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#ffffff" />
  </g>
);

function CentroFigure({ beat }: { beat: number }) {
  const [cx, cy, R] = [220, 168, 112];
  const p = [cx + R * Math.cos(0.6), cy - R * Math.sin(0.6)] as const;
  const n = [-Math.cos(0.6), Math.sin(0.6)] as const;
  const t = [-Math.sin(0.6), -Math.cos(0.6)] as const;
  return (
    <Lienzo label="Una bola atada a una cuerda gira en una mesa: la tensión apunta al centro y la velocidad es tangente">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="6 5" />
      <Cuerda d={`M${cx},${cy} L${p[0].toFixed(2)},${p[1].toFixed(2)}`} />
      <PuntoPx p={[cx, cy]} r={5} />
      <Fuerza p={p} v={[t[0] * 84, t[1] * 84]} color={CAL.p} label="v" off={[-14, 0]} />
      <Fuerza p={p} v={[n[0] * 74, n[1] * 74]} color={FZ.T} label="T" off={[6, 24]} />
      {beat >= 1 && <T x={400} y={150} size={18} bold color={CAL.muted}>visto desde</T>}
      {beat >= 1 && <T x={400} y={172} size={18} bold color={CAL.muted}>arriba</T>}
      <Bola x={p[0]} y={p[1]} />
    </Lienzo>
  );
}

function VerticalFigure({ beat }: { beat: number }) {
  const [cx, cy, R] = [200, 160, 116];
  return (
    <Lienzo label="Bola por dentro de un aro vertical: fuerzas en el punto más bajo y en el más alto">
      <circle cx={cx} cy={cy} r={R + 13} fill="none" stroke={CAL.axis} strokeWidth={3} />
      {beat === 0 && (
        <>
          <Bola x={cx} y={cy + R} />
          <Fuerza p={[cx, cy + R]} v={[0, -104]} color={FZ.N} label="N" off={[18, 10]} />
          <Fuerza p={[cx, cy + R]} v={[0, 40]} color={FZ.P} label="P" off={[18, -4]} />
          <T x={400} y={160} size={19} bold color={CAL.muted}>abajo: N − P</T>
        </>
      )}
      {beat === 1 && (
        <>
          <Bola x={cx} y={cy - R} />
          <Fuerza p={[cx - 6, cy - R]} v={[0, 40]} color={FZ.P} label="P" off={[-16, 4]} />
          <Fuerza p={[cx + 6, cy - R]} v={[0, 76]} color={FZ.N} label="N" off={[18, 0]} />
          <T x={400} y={160} size={19} bold color={CAL.muted}>arriba: N + P</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <Bola x={cx} y={cy - R} />
          <Fuerza p={[cx, cy - R]} v={[0, 40]} color={FZ.P} label="P" off={[18, 4]} />
          <Fuerza p={[cx, cy - R]} v={[-84, 0]} color={CAL.p} label="v" off={[-14, 6]} />
          <T x={400} y={160} size={19} bold color={CAL.bad}>N = 0</T>
        </>
      )}
      <PuntoPx p={[cx, cy]} />
    </Lienzo>
  );
}

function ConicoFigure({ beat }: { beat: number }) {
  if (beat === 0) {
    const o = [240, 24] as const;
    const b = [340, 184] as const;
    return (
      <Lienzo label="Péndulo cónico: la tensión y el peso suman una fuerza horizontal hacia el centro">
        <Superficie x1={190} y1={24} x2={290} y2={24} lado={-1} />
        <ellipse cx={240} cy={184} rx={100} ry={24} fill="none" stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="6 5" />
        <Linea a={o} b={[240, 184]} />
        <Cuerda d="M240,24 L340,184" />
        <T x={254} y={92} size={18} bold>θ</T>
        <Fuerza p={b} v={[-55, -88]} color={FZ.T} label="T" off={[32, 6]} />
        <Fuerza p={b} v={[0, 88]} color={FZ.P} label="P" off={[18, 0]} />
        <Fuerza p={b} v={[-55, 0]} color={FZ.a} label="ma_n" off={[6, 46]} />
        <Bola x={b[0]} y={b[1]} />
      </Lienzo>
    );
  }
  const O = [60, 270] as const;
  const at = enRampa(O, 24);
  const c = at(230, 25);
  return (
    <Lienzo label="Curva con peralte: la normal tiene una componente horizontal hacia el centro de la curva">
      <Rampa o={O} L={380} ang={24} label="β" />
      <Bloque p={at(230)} w={84} h={50} ang={24} />
      <Fuerza p={c} v={dirRampa(24, 1, 0, 118)} color={FZ.N} label="N" off={[18, 6]} />
      <Fuerza p={c} v={[0, 108]} color={FZ.P} label="P" off={[18, -2]} />
      <Fuerza p={c} v={[-48, 0]} color={FZ.a} label="ma_n" off={[-30, 6]} />
      <PuntoPx p={c} r={5} />
      <T x={24} y={40} size={18} bold color={CAL.muted} anchor="start">← centro de la curva</T>
    </Lienzo>
  );
}

const PXN = 5;
const Y0 = 72;

function RetoFigure({ N, solved, onChange }: { N: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const yN = Y0 + N * PXN;
  return (
    <Lienzo label="Reto: dibujar la normal que hace la pista sobre la bola en el punto más alto del rizo" interactive>
      <circle cx={200} cy={184} r={125} fill="none" stroke={CAL.axis} strokeWidth={3} />
      <Linea a={[60, 309]} b={[340, 309]} color={CAL.axis} dashed={false} width={2} />
      <PuntoPx p={[200, 184]} />
      <Fuerza p={[176, Y0]} v={[-78, 0]} color={CAL.p} label="6 m/s" off={[-30, 6]} />
      <Fuerza p={[190, Y0]} v={[0, R6.m * 10 * PXN]} color={FZ.P} label="P = 10 N" off={[-14, -10]} anchor="end" />
      <Bola x={200} y={Y0} />
      <FlechaPx x1={210} y1={Y0} x2={210} y2={yN} color={color} width={3.4} />
      <Lectura x={352} y={24} w={106} lines={[N < 0 ? `${-N} N; arriba` : N === 0 ? "0 N" : `${N} N; abajo`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={210}
        y={yN}
        label={`Normal hacia abajo: ${N} N`}
        color={color}
        step={PXN * R6.step}
        onMove={(_, my) => {
          const v = Math.min(R6.max, Math.max(R6.min, Math.round((my - Y0) / PXN / R6.step) * R6.step));
          const next = v === 0 ? 0 : v;
          if (next !== N) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function B06Circular() {
  const [state, setState] = useNotebookState("myt2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.N) : null;
  return (
    <Leccion
      id="myt2-06"
      title="Dinámica del movimiento circular"
      level={LEVEL}
      dudas={B06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Fuerza hacia el centro",
          eyebrow: "la segunda ley en los ejes intrínsecos",
          textos: [
            <p key="a">Para que una partícula gire, algo tiene que tirar de ella hacia el centro: una cuerda, una pista, el rozamiento con el suelo. Si la cuerda se rompe, sigue recta por la tangente.</p>,
            <>
              <p>Se usan los ejes tangente y normal. La suma de fuerzas hacia el centro da la aceleración normal, y la tangente, la tangencial:</p>
              <Formula tex={String.raw`\sum F_n = m\frac{v^2}{R} = m\omega^2 R`} />
              <Formula tex={String.raw`\sum F_t = m\frac{dv}{dt}`} />
              <Note tone="red">La «fuerza centrípeta» no es una fuerza más: es la suma de las que ya hay en la dirección del centro.</Note>
            </>,
          ],
          figura: (beat) => <CentroFigure beat={beat} />,
        },
        {
          titulo: "Círculo vertical",
          eyebrow: "el peso ayuda arriba y estorba abajo",
          textos: [
            <>
              <p>En el <strong>punto más bajo</strong>, la normal vence el peso y además curva la trayectoria:</p>
              <Formula tex={String.raw`N - mg = m\frac{v^2}{R}`} />
            </>,
            <>
              <p>En el <strong>punto más alto</strong>, las dos fuerzas apuntan hacia el centro:</p>
              <Formula tex={String.raw`N + mg = m\frac{v^2}{R}`} />
            </>,
            <>
              <p>La pista solo empuja: el caso límite es <M tex="N = 0" />:</p>
              <Formula tex={String.raw`v_{\min} = \sqrt{gR}`} />
              <Note tone="blue">Con menos velocidad, la bola se separa antes de llegar arriba. Con una cuerda es igual, con T en vez de N.</Note>
            </>,
          ],
          figura: (beat) => <VerticalFigure beat={beat} />,
        },
        {
          titulo: "Péndulo cónico y peralte",
          eyebrow: "una fuerza inclinada que hace dos trabajos",
          textos: [
            <>
              <p>La bola describe un círculo <strong>horizontal</strong>, de radio <M tex="R = L\,\mathrm{sen}\,\theta" />. En vertical no hay aceleración:</p>
              <Formula tex={String.raw`T\cos\theta = mg`} />
              <Formula tex={String.raw`T\,\mathrm{sen}\,\theta = m\frac{v^2}{R}`} />
            </>,
            <>
              <p>En una curva con peralte y sin rozamiento, la normal hace de tensión. Al dividir:</p>
              <Formula tex={String.raw`\mathrm{tg}\,\beta = \frac{v^2}{gR}`} />
              <Note tone="red">Aquí se usa el eje horizontal, no el paralelo al plano: la aceleración apunta al centro.</Note>
            </>,
          ],
          figura: (beat) => <ConicoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: fuerzas en un giro",
        lead: <>Se conocen la velocidad y el radio, y se pide una fuerza de contacto; o al revés, la velocidad para que esa fuerza tenga un valor.</>,
        caption: "Si la velocidad cambia de un punto a otro, se relaciona con la energía (Tema 3).",
        steps: [
          { tex: String.raw`P,\ N,\ T,\ F_r`, reason: "Se dibujan las fuerzas en el punto que se pide y se localiza el centro." },
          { tex: String.raw`\sum F_n = m\frac{v^2}{R}`, reason: "Se suman las componentes hacia el centro: positivas las que van hacia él y negativas las que se alejan." },
          { tex: String.raw`\sum F_t = m a_t`, reason: "En la tangente, si se pide la aceleración tangencial. En un círculo horizontal uniforme, vale cero." },
          { tex: String.raw`N = 0\ \text{o}\ T = 0`, reason: "Si se pide la velocidad mínima o el punto en que se separa, se anula la fuerza de contacto." },
        ],
      }}
      reto={{
        titulo: "Reto: arriba del rizo",
        lead: <>Una bola de 1 kg pasa a <strong>6 m/s</strong> por lo más alto de un rizo de <M tex="R = 2" /> m. Dibuja la fuerza que hace la pista sobre ella.</>,
        caption: "Arrastra la punta de la fuerza (de 2 en 2 N). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure N={state.N} solved={result?.ok === true} onChange={(N) => setState({ N, checked: false })} />,
      }}
    />
  );
}
