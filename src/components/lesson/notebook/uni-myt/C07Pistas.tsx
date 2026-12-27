"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { FZ, Fuerza, Linea, PuntoPx, Superficie } from "./escenas";
import { Bola, CotaPx } from "./energia";
import { C07_DOUBTS } from "./tema3-dudas";
import { LEVEL, R7, checkR7 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 7. Pistas circulares y pérdida de contacto. */

type State = { h: number; checked: boolean };
const INITIAL: State = { h: R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h: enRango(s.h, R7.min, R7.max, R7.step) ? s.h : R7.initial, checked: s.checked === true };
};

function SubidaFigure({ beat }: { beat: number }) {
  const [cx, cy, R] = [210, 70, 190];
  const a = 0.96;
  const dir = [Math.sin(a), Math.cos(a)] as const;
  const p = [cx + (R - 13) * dir[0], cy + (R - 13) * dir[1]] as const;
  return (
    <Lienzo label="Una bola sube por una pista circular: ángulo medido desde la vertical, normal y peso">
      <Superficie x1={20} y1={cy + R} x2={cx} y2={cy + R} />
      <path d={`M${cx},${cy + R} A${R},${R} 0 0 0 ${cx + R},${cy}`} fill="none" stroke={CAL.axis} strokeWidth={3} />
      <Bola p={[80, cy + R - 13]} dashed color={CAL.muted} />
      <Fuerza p={[96, cy + R - 13]} v={[70, 0]} color={CAL.p} label="v₀" off={[8, -12]} />
      <Linea a={[cx, cy]} b={[cx, cy + R]} />
      <Linea a={[cx, cy]} b={p} />
      <PuntoPx p={[cx, cy]} />
      <T x={cx + 24} y={cy + 66} size={19} bold>φ</T>
      <T x={cx - 16} y={cy + 100} size={19} bold color={CAL.muted}>R</T>
      {beat >= 1 && (
        <>
          <Fuerza p={p} v={[-dir[0] * 96, -dir[1] * 96]} color={FZ.N} label="N" off={[6, -12]} />
          <Fuerza p={p} v={[0, 66]} color={FZ.P} label="P" off={[18, 0]} />
        </>
      )}
      <Bola p={p} />
    </Lienzo>
  );
}

function RizoFigure({ beat }: { beat: number }) {
  const [cx, cy, R] = [330, 178, 82];
  return (
    <Lienzo label="Rizo vertical: condición en el punto más alto y altura desde la que se suelta">
      <path d={`M40,40 L176,236 Q196,${cy + R} 226,${cy + R} L${cx},${cy + R}`} fill="none" stroke={CAL.axis} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={CAL.axis} strokeWidth={3} />
      <PuntoPx p={[cx, cy]} />
      <Bola p={[cx, cy - R + 13]} />
      <Fuerza p={[cx, cy - R + 13]} v={[0, 54]} color={FZ.P} label="P" off={[18, 0]} />
      <Fuerza p={[cx, cy - R + 13]} v={[-74, 0]} color={CAL.p} label="v" off={[-12, -8]} />
      <T x={cx} y={cy - R - 14} size={18} bold color={CAL.bad}>N = 0</T>
      {beat >= 1 && (
        <>
          <Bola p={[62, 50]} />
          <CotaPx a={[30, 56]} b={[30, cy + R]} label="h" off={[34, 40]} />
          <CotaPx a={[440, cy - R]} b={[440, cy + R]} label="2R" off={[18, 0]} anchor="start" />
        </>
      )}
    </Lienzo>
  );
}

function FueraFigure({ beat }: { beat: number }) {
  const [cx, cy, R] = [180, 270, 180];
  const a = [0.42, 0.42, 0.841][beat]!;
  const u = [Math.sin(a), -Math.cos(a)] as const;
  const p = [cx + (R + 12) * u[0], cy + (R + 12) * u[1]] as const;
  return (
    <Lienzo label="Una bola resbala por fuera de una semiesfera hasta que se despega">
      <path d={`M${cx - 120},${q(cy - Math.sqrt(R * R - 14400))} A${R},${R} 0 0 1 ${cx + R},${cy} L${cx - 120},${cy} Z`} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2.2} />
      <Linea a={[cx, cy]} b={[cx, cy - R]} />
      <Linea a={[cx, cy]} b={[cx + R * u[0], cy + R * u[1]]} />
      <T x={cx + (beat === 2 ? 26 : 16)} y={cy - 70} size={19} bold>θ</T>
      {beat < 2 && <Fuerza p={p} v={[u[0] * 56, u[1] * 56]} color={FZ.N} label="N" off={[14, 0]} />}
      <Fuerza p={p} v={[0, 74]} color={FZ.P} label="P" off={[18, 2]} />
      {beat === 2 && (
        <>
          <Fuerza p={p} v={[-u[1] * 84, u[0] * 84]} color={CAL.p} label="v" off={[14, 6]} />
          <T x={390} y={90} size={19} bold color={CAL.bad}>N = 0</T>
        </>
      )}
      <Bola p={p} />
    </Lienzo>
  );
}

const PM = 30;
const YS = 280;
const xRampa = (h: number) => 236 - h * 20;

function RetoFigure({ h, solved, onChange }: { h: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const [cx, r] = [380, R7.R * PM];
  const y = YS - h * PM;
  const texto = String(h).replace(".", ",");
  return (
    <Lienzo label="Reto: altura mínima desde la que hay que soltar una bola para dar la vuelta al rizo" interactive>
      {[0, 2, 4, 6, 8].map((k) => (
        <g key={k}>
          <line x1={48} y1={YS - k * PM} x2={456} y2={YS - k * PM} stroke={CAL.grid} strokeWidth={1.2} />
          <T x={40} y={YS - k * PM + 5} size={16} color={CAL.muted} anchor="end">{k ? `${k} m` : "0"}</T>
        </g>
      ))}
      <path d={`M${xRampa(8.2)},${YS - 8.2 * PM} L${xRampa(0)},${YS} L${cx},${YS}`} fill="none" stroke={CAL.axis} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={cx} cy={YS - r} r={r} fill="none" stroke={CAL.axis} strokeWidth={3} />
      <PuntoPx p={[cx, YS - r]} />
      <T x={cx} y={YS - r + 26} size={17} bold color={CAL.muted}>R = 2 m</T>
      <Linea a={[xRampa(h), y]} b={[cx + r, y]} color={color} />
      <Lectura x={330} y={10} w={112} lines={[`h = ${texto} m`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={xRampa(h)}
        y={y}
        label={`Altura de salida: ${texto} m`}
        color={color}
        step={PM * R7.step}
        onMove={(_, my) => {
          const next = Math.min(R7.max, Math.max(R7.min, Math.round((YS - my) / PM / R7.step) * R7.step));
          if (next !== h) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function C07Pistas() {
  const [state, setState] = useNotebookState("myt3-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.h) : null;
  return (
    <Leccion
      id="myt3-07"
      title="Pistas circulares"
      level={LEVEL}
      dudas={C07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos ecuaciones a la vez",
          eyebrow: "energía para v, segunda ley para N",
          textos: [
            <>
              <p>En una pista circular la velocidad cambia con la altura. La da la energía. Al subir un ángulo φ, la altura es <M tex="R(1 - \cos\varphi)" />:</p>
              <Formula tex={String.raw`v^2 = v_0^2 - 2gR(1 - \cos\varphi)`} />
            </>,
            <>
              <p>La normal sale de la segunda ley en la dirección del centro:</p>
              <Formula tex={String.raw`N - mg\cos\varphi = m\frac{v^2}{R}`} />
              <Note tone="red">La energía no da la normal, porque no trabaja. Hacen falta las dos ecuaciones.</Note>
            </>,
          ],
          figura: (beat) => <SubidaFigure beat={beat} />,
        },
        {
          titulo: "Por dentro: el rizo",
          eyebrow: "el punto más alto es el crítico",
          textos: [
            <>
              <p>Para no caerse, la bola tiene que llegar arriba con velocidad suficiente. En el caso límite la pista ya no empuja, <M tex="N = 0" />:</p>
              <Formula tex={String.raw`mg = m\frac{v^2}{R}`} />
            </>,
            <>
              <p>La altura de salida se halla con la energía entre el punto de partida y el más alto, que está a 2R:</p>
              <Formula tex={String.raw`mgh = mg\,2R + \tfrac12 mv^2`} />
              <Note tone="blue">Con v = 0 arriba no basta: se habría despegado antes.</Note>
            </>,
          ],
          figura: (beat) => <RizoFigure beat={beat} />,
        },
        {
          titulo: "Por fuera: una cúpula",
          eyebrow: "se despega cuando la normal se anula",
          textos: [
            <p key="a">Por fuera, el peso apunta hacia el centro y la normal, hacia fuera. Cuanto más deprisa va, menos aprieta.</p>,
            <>
              <p>La segunda ley y la energía desde lo alto, en reposo:</p>
              <Formula tex={String.raw`mg\cos\theta - N = m\frac{v^2}{R}`} />
              <Formula tex={String.raw`v^2 = 2gR(1 - \cos\theta)`} />
            </>,
            <>
              <p>Se despega cuando N = 0:</p>
              <Formula tex={String.raw`\cos\theta = \tfrac23`} />
              <p>Unos 48°, sin que importen la masa ni el radio.</p>
            </>,
          ],
          figura: (beat) => <FueraFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una pista circular",
        lead: <>Se pide la normal en un punto, la velocidad mínima para no despegarse o el lugar en que se separa.</>,
        caption: "Con una cuerda es igual, con T en vez de N. Con una barra o un tubo no hay despegue: pueden empujar hacia los dos lados.",
        steps: [
          { tex: String.raw`h = R(1 - \cos\varphi)`, reason: "Se escribe la altura del punto con el ángulo medido desde la vertical." },
          { tex: String.raw`E_{mA} = E_{mP} \Rightarrow v^2`, reason: "La energía da la velocidad en ese punto. Basta con v², sin hacer la raíz." },
          { tex: String.raw`\sum F_n = m\frac{v^2}{R} \Rightarrow N`, reason: "Se suman las fuerzas hacia el centro y se sustituye v²." },
          { tex: String.raw`N = 0`, reason: "Si se pide cuándo se despega, se anula la normal y se despeja el ángulo, la altura o la velocidad." },
        ],
      }}
      reto={{
        titulo: "Reto: dar la vuelta al rizo",
        lead: <>La pista es lisa y el rizo tiene <strong>2 m de radio</strong>. Coloca la bola a la <strong>altura mínima</strong> desde la que da la vuelta sin despegarse.</>,
        caption: "Arrastra la bola por la rampa (de 0,5 en 0,5 m).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure h={state.h} solved={result?.ok === true} onChange={(h) => setState({ h, checked: false })} />,
      }}
    />
  );
}
