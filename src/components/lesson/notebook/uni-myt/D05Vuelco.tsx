"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Bloque, FZ, Fuerza, Linea, PuntoPx, Rampa, Superficie, enRampa } from "./escenas";
import { CentroMasas, RELLENO } from "./solido";
import { D05_DOUBTS } from "./tema4-dudas";
import { LEVEL, R5, checkR5 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 5. Vuelco o deslizamiento. */

type State = { h: number; checked: boolean };
const INITIAL: State = { h: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h: enRango(s.h, R5.min, R5.max, R5.step) ? s.h : R5.initial, checked: s.checked === true };
};

function NormalFigure({ beat }: { beat: number }) {
  const [cx, y, w, h] = [230, 250, 130, 180];
  const n = beat >= 1 ? cx + 38 : cx;
  return (
    <Lienzo label="Bloque sobre un suelo rugoso: al empujarlo, la normal se desplaza hacia delante">
      <Superficie x1={60} y1={y} x2={420} y2={y} />
      <Bloque p={[cx, y]} w={w} h={h} />
      <Linea a={[cx, y - h / 2]} b={[cx, y + 34]} />
      <Fuerza p={[cx, y - h / 2]} v={[0, 42]} color={FZ.P} label="P" off={[-16, -2]} />
      <CentroMasas p={[cx, y - h / 2]} />
      <Fuerza p={[n, y]} v={[0, -42]} color={FZ.N} label="N" off={[16, 8]} />
      {beat >= 1 && (
        <>
          <Fuerza p={[cx - w / 2 - 82, 104]} v={[80, 0]} color={FZ.T} label="F" off={[-46, -12]} />
          <Fuerza p={[n, y]} v={[-72, 0]} color={FZ.R} />
          <T x={196} y={238} size={18} bold color={FZ.R}>F_r</T>
          <CotaPx a={[cx, y + 26]} b={[n, y + 26]} label="x" />
        </>
      )}
    </Lienzo>
  );
}

function LimiteFigure({ beat }: { beat: number }) {
  const [cx, y, w, h] = [240, 250, 110, 190];
  const e = cx + w / 2;
  return (
    <Lienzo label="Vuelco inminente: la normal llega a la arista delantera">
      <Superficie x1={60} y1={y} x2={430} y2={y} />
      <Bloque p={[cx, y]} w={w} h={h} />
      <Fuerza p={[cx, y - h / 2]} v={[0, 70]} color={FZ.P} label="mg" off={[-22, 0]} />
      <CentroMasas p={[cx, y - h / 2]} />
      <Fuerza p={[e, y]} v={[0, -80]} color={FZ.N} label="N" off={[18, 8]} />
      <Fuerza p={[cx - w / 2 - 82, 92]} v={[80, 0]} color={FZ.T} label="F" off={[-46, -12]} />
      <PuntoPx p={[e, y]} r={6} color={CAL.bad} />
      <T x={e + 18} y={y - 10} size={19} bold color={CAL.bad}>A</T>
      {beat >= 1 && (
        <>
          <Linea a={[70, 92]} b={[100, 92]} />
          <CotaPx a={[84, 92]} b={[84, y]} label="h" />
          <CotaPx a={[cx, y + 26]} b={[e, y + 26]} label="b/2" />
        </>
      )}
    </Lienzo>
  );
}

function PlanoFigure({ beat }: { beat: number }) {
  const O = [40, 276] as const;
  const ang = beat >= 1 ? 32 : 18;
  const L = 390;
  const f = enRampa(O, ang);
  const [w, h, s] = [64, 104, 220];
  const c = f(s, h / 2);
  const suelo = c[0];
  return (
    <Lienzo label="Bloque en un plano inclinado: vuelca si la vertical del centro de masas sale de la base">
      <Rampa o={O} L={L} ang={ang} label="α" />
      <Bloque p={f(s)} w={w} h={h} ang={ang} />
      <Linea a={c} b={[suelo, 296]} color={beat >= 1 ? CAL.bad : CAL.ok} width={2} />
      <Fuerza p={c} v={[0, 66]} color={FZ.P} />
      <CentroMasas p={c} />
      <PuntoPx p={f(s - w / 2)} r={5.5} color={beat >= 1 ? CAL.bad : CAL.ink} />
      <T x={30} y={36} size={19} bold color={beat >= 1 ? CAL.bad : CAL.ok} anchor="start">{beat >= 1 ? "vuelco inminente" : "apoyado"}</T>
      {beat >= 1 && <T x={f(s + w / 2 + 16, h / 2)[0]} y={f(s + w / 2 + 16, h / 2)[1] + 6} size={18} bold color={CAL.muted}>a</T>}
      {beat >= 1 && <T x={f(s, h + 14)[0]} y={f(s, h + 14)[1] + 4} size={18} bold color={CAL.muted}>b</T>}
    </Lienzo>
  );
}

const PX = 78;
const [CX, YS] = [290, 280];

function RetoFigure({ h, solved, onChange }: { h: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const w = R5.b * PX;
  const y = YS - h * PX;
  const texto = String(h).replace(".", ",");
  return (
    <Lienzo label="Reto: altura máxima a la que se puede empujar una caja sin que vuelque antes de deslizar" interactive>
      <Superficie x1={60} y1={YS} x2={440} y2={YS} />
      <rect x={CX - w / 2} y={YS - R5.alto * PX} width={w} height={R5.alto * PX} rx={3} fill={RELLENO} stroke={CAL.f} strokeWidth={2} />
      <CentroMasas p={[CX, YS - (R5.alto * PX) / 2]} />
      <T x={CX} y={YS - R5.alto * PX - 10} size={17} bold color={CAL.muted}>1 m</T>
      <T x={CX + w / 2 + 10} y={YS - 100} size={17} bold color={CAL.muted} anchor="start">3 m</T>
      <T x={390} y={YS - 12} size={18} bold color={CAL.bad}>μ = 0,25</T>
      <FlechaPx x1={CX - w / 2 - 88} y1={y} x2={CX - w / 2 - 3} y2={y} color={color} width={4} />
      <Linea a={[118, y]} b={[160, y]} color={color} />
      <CotaPx a={[130, y]} b={[130, YS]} label="h" />
      <Lectura x={16} y={14} w={104} lines={[`h = ${texto} m`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={CX - w / 2 - 88}
        y={y}
        label={`Altura del empuje: ${texto} m`}
        color={color}
        step={PX * R5.step}
        onMove={(_, my) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round((YS - my) / PX / R5.step) * R5.step));
          if (next !== h) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D05Vuelco() {
  const [state, setState] = useNotebookState("myt4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.h) : null;
  return (
    <Leccion
      id="myt4-05"
      title="Vuelco o deslizamiento"
      level={LEVEL}
      dudas={D05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La normal se desplaza",
          eyebrow: "no siempre está bajo el centro",
          textos: [
            <p key="a">El suelo empuja en toda la base. La normal es la <strong>resultante</strong> de ese reparto. Con el bloque en reposo y sin empujar, queda justo debajo del centro de masas.</p>,
            <>
              <p>Al empujar, la base se aprieta más por delante y N avanza una distancia x. Se halla con los momentos respecto de C:</p>
              <Formula tex={String.raw`\sum M_C = 0 \Rightarrow x`} />
              <Note tone="blue">Vale también si el bloque desliza con aceleración, siempre que no gire. Entonces hay que tomar momentos en C.</Note>
            </>,
          ],
          figura: (beat) => <NormalFigure beat={beat} />,
        },
        {
          titulo: "Vuelco inminente",
          eyebrow: "la normal llega a la arista",
          textos: [
            <p key="a">La normal no puede salir de la base. En el límite está en la <strong>arista</strong> A, y el resto de la base ya no aprieta.</p>,
            <>
              <p>Con momentos en A, si el bloque está en equilibrio:</p>
              <Formula tex={String.raw`F_v\,h = mg\,\frac{b}{2}`} />
              <p>Para deslizar hace falta <M tex="F_d = \mu_e mg" />. Ocurre antes lo que necesite <strong>menos fuerza</strong>.</p>
            </>,
          ],
          figura: (beat) => <LimiteFigure beat={beat} />,
        },
        {
          titulo: "En un plano inclinado",
          eyebrow: "la vertical del centro de masas",
          textos: [
            <p key="a">Sin más fuerzas que el peso y las del plano, el bloque se sostiene mientras la <strong>vertical de C</strong> corte a la base.</p>,
            <>
              <p>En el límite pasa por la arista de abajo. Con lado a sobre el plano y altura b:</p>
              <Formula tex={String.raw`\operatorname{tg}\alpha_v = \frac{a}{b}`} />
              <p>El deslizamiento empieza con <M tex="\operatorname{tg}\alpha_d = \mu_e" />. Sucede primero lo del ángulo menor.</p>
            </>,
          ],
          figura: (beat) => <PlanoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿vuelca o desliza?",
        lead: <>Se empuja un bloque, o se inclina el plano en el que está, y se pide qué pasa antes.</>,
        caption: "Si ya desliza y se pide dónde actúa la normal, se toman momentos en el centro de masas.",
        steps: [
          { tex: String.raw`F_d = \mu_e N`, reason: "Se supone que desliza sin volcar y se halla la fuerza o el ángulo límite." },
          { tex: String.raw`\sum M_A = 0 \Rightarrow F_v`, reason: "Se supone que vuelca sin deslizar: la normal y el rozamiento pasan por la arista A y no dan momento." },
          { tex: String.raw`F_d,\ F_v`, reason: "Se comparan los dos valores." },
          { tex: String.raw`F_{\min}`, reason: "Ocurre primero lo que pide el valor menor." },
        ],
      }}
      reto={{
        titulo: "Reto: empujar sin volcar",
        lead: <>La caja mide 1 m de ancho y 3 m de alto, con <strong>μ = 0,25</strong>. Empújala lo <strong>más arriba posible</strong> sin que vuelque antes de deslizar.</>,
        caption: "Arrastra la fuerza en vertical (de 0,5 en 0,5 m).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure h={state.h} solved={result?.ok === true} onChange={(h) => setState({ h, checked: false })} />,
      }}
    />
  );
}
