"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Barras, CotaPx, EN } from "./energia";
import { Bloque, Cuerda, FZ, Fuerza, Linea, PuntoPx, Superficie } from "./escenas";
import { CentroMasas, Disco, Giro } from "./solido";
import { D08_DOUBTS } from "./tema4-dudas";
import { LEVEL, R8, checkR8 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 8. Energía de rotación y rodadura. */

type State = { h: number; checked: boolean };
const INITIAL: State = { h: R8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h: enRango(s.h, R8.min, R8.max, R8.step) ? s.h : R8.initial, checked: s.checked === true };
};

function GiroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Disco que gira: cada punto tiene una velocidad proporcional a su distancia al eje">
      <Disco c={[170, 164]} r={110} />
      <Giro c={[170, 164]} r={132} desde={150} hasta={215} color={CAL.p} />
      <T x={24} y={158} size={19} bold color={CAL.p}>ω</T>
      {[40, 75, 110].map((r) => (
        <g key={r}>
          <Fuerza p={[170 + r, 164]} v={[0, -r * 0.8]} color={CAL.p} />
          <PuntoPx p={[170 + r, 164]} r={4.5} />
        </g>
      ))}
      <Linea a={[170, 164]} b={[280, 164]} />
      <T x={330} y={92} size={19} bold color={CAL.p}>v = ωr</T>
      {beat >= 1 && (
        <>
          <Fuerza p={[170, 274]} v={[96, 0]} color={FZ.T} label="F" off={[14, 4]} />
          <T x={390} y={210} size={20} bold color={FZ.T}>W = M φ</T>
        </>
      )}
    </Lienzo>
  );
}

function BloqueFigure({ beat }: { beat: number }) {
  const caida = beat >= 1 ? 84 : 0;
  return (
    <Lienzo label="Bloque que cae y hace girar un tambor: la energía potencial se reparte entre los dos">
      <Superficie x1={60} y1={24} x2={170} y2={24} lado={-1} />
      <Linea a={[115, 24]} b={[115, 86]} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d={`M163,86 V${150 + caida}`} />
      <Disco c={[115, 86]} r={48} marca={beat >= 1 ? -120 : 30} />
      {beat >= 1 && <Bloque p={[163, 188]} w={46} h={38} dashed color={CAL.muted} />}
      <Bloque p={[163, 188 + caida]} w={46} h={38} label="m" />
      <Superficie x1={60} y1={272} x2={240} y2={272} />
      {beat >= 1 && <CotaPx a={[218, 188]} b={[218, 272]} label="h" off={[24, 0]} anchor="start" />}
      <Barras
        x={300}
        y={250}
        px={150}
        ancho={38}
        hueco={16}
        barras={beat >= 1 ? [{ label: "E_p", v: 0, color: EN.g }, { label: "tras.", v: 0.58, color: EN.c }, { label: "rot.", v: 0.42, color: CAL.p }] : [{ label: "E_p", v: 1, color: EN.g }, { label: "tras.", v: 0, color: EN.c }, { label: "rot.", v: 0, color: CAL.p }]}
      />
    </Lienzo>
  );
}

function RuedaFigure({ beat }: { beat: number }) {
  const [c, r] = [[200, 160], 90] as const;
  return (
    <Lienzo label="Rueda que rueda sin deslizar: el punto de contacto está quieto y el más alto va al doble">
      <Superficie x1={40} y1={250} x2={450} y2={250} />
      <Disco c={c} r={r} />
      <CentroMasas p={[200, 160]} />
      <Fuerza p={[200, 160]} v={[80, 0]} color={CAL.p} label="v_C" off={[-14, -14]} />
      <PuntoPx p={[200, 250]} r={6} color={CAL.bad} />
      <T x={200} y={284} size={18} bold color={CAL.bad}>v = 0</T>
      <Fuerza p={[200, 70]} v={[160, 0]} color={CAL.p} label="2v_C" off={[26, 6]} />
      <Linea a={[200, 70]} b={[200, 250]} />
      {beat >= 1 && (
        <>
          <Giro c={[200, 160]} r={56} desde={-120} hasta={-240} color={CAL.g} />
          <T x={128} y={166} size={19} bold color={CAL.g}>ω</T>
          <T x={400} y={166} size={20} bold color={CAL.g}>v_C = ωR</T>
        </>
      )}
    </Lienzo>
  );
}

const PX = 0.95;
const YS = 280;
const XB = 330;
const RC = 20;

function RetoFigure({ h, solved, onChange }: { h: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const texto = String(h / 100).replace(".", ",");
  // Rampa fija de 45°; el centro del cilindro queda a RC de ella.
  const o = [XB - h * PX, YS - h * PX] as const;
  const k = RC * Math.SQRT1_2;
  const c = [o[0] + k, o[1] - k] as const;
  return (
    <Lienzo label="Reto: altura desde la que rueda un cilindro macizo para llegar abajo a 4 metros por segundo" interactive>
      <path d={`M${XB - 250 * PX},${YS - 250 * PX} L${XB},${YS} H${XB - 250 * PX} Z`} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2} strokeLinejoin="round" />
      <Superficie x1={XB} y1={YS} x2={466} y2={YS} />
      <Disco c={[XB + 40, YS - RC]} r={RC} color={CAL.muted} dashed />
      <Fuerza p={[XB + 40, YS - RC]} v={[70, 0]} color={CAL.f} label="4 m/s" off={[-10, -14]} />
      <Disco c={c} r={RC} color={color} />
      <Linea a={o} b={[62, o[1]]} color={color} />
      <CotaPx a={[70, o[1]]} b={[70, YS]} label="h" />
      <Lectura x={346} y={16} w={118} lines={[`h = ${texto} m`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={c[0]}
        y={c[1]}
        label={`Altura de salida: ${texto} m`}
        color={color}
        step={PX * R8.step}
        onMove={(_, my) => {
          const next = Math.min(R8.max, Math.max(R8.min, Math.round((YS - k - my) / PX / R8.step) * R8.step));
          if (next !== h) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D08Energia() {
  const [state, setState] = useNotebookState("myt4-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.h) : null;
  return (
    <Leccion
      id="myt4-08"
      title="Energía de rotación y rodadura"
      level={LEVEL}
      dudas={D08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Energía cinética de rotación",
          eyebrow: "girar también guarda energía",
          textos: [
            <>
              <p>Cada punto tiene su velocidad, ωr. Al sumar todas las energías aparece el momento de inercia:</p>
              <Formula tex={String.raw`E_c = \tfrac12 I\,\omega^2`} />
            </>,
            <>
              <p>El trabajo de un momento constante es ese momento por el ángulo girado, y cambia la energía de rotación:</p>
              <Formula tex={String.raw`M\,\varphi = \tfrac12 I\,\omega_2^2 - \tfrac12 I\,\omega_1^2`} />
              <Note tone="red">El ángulo se mide en radianes: una vuelta son 2π.</Note>
            </>,
          ],
          figura: (beat) => <GiroFigure beat={beat} />,
        },
        {
          titulo: "Bloques y poleas",
          eyebrow: "la energía se reparte",
          textos: [
            <p key="a">Un bloque cuelga de un tambor con eje sin rozamiento. La cuerda no desliza y la energía mecánica del conjunto <strong>se conserva</strong>.</p>,
            <>
              <p>Lo que baja la potencial se reparte entre mover el bloque y girar el tambor:</p>
              <Formula tex={String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\,\omega^2`} />
              <p>Con <M tex="v = \omega R" /> queda una sola incógnita.</p>
            </>,
          ],
          figura: (beat) => <BloqueFigure beat={beat} />,
        },
        {
          titulo: "Rodar sin deslizar",
          eyebrow: "traslación más rotación",
          textos: [
            <>
              <p>El punto que toca el suelo está <strong>quieto</strong> en ese instante. Por eso el rozamiento, que es estático, no trabaja.</p>
            </>,
            <>
              <p>La energía cinética tiene dos partes, enlazadas por <M tex="v_C = \omega R" />:</p>
              <Formula tex={String.raw`E_c = \tfrac12 m\,v_C^2 + \tfrac12 I_C\,\omega^2`} />
              <Note tone="blue">Desde la misma altura llega antes la esfera que el cilindro, y este antes que el aro. No depende de la masa ni del radio.</Note>
            </>,
          ],
          figura: (beat) => <RuedaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: energía con cuerpos que giran",
        lead: <>Se conoce una altura y se pide la velocidad, o se mide la velocidad y se pide el momento de inercia.</>,
        caption: "Si se pide una tensión o una aceleración, suele ser más directo usar las ecuaciones de la dinámica.",
        steps: [
          { tex: String.raw`E_{mA} = E_{mB}`, reason: "Se comprueba que nada disipa energía. Si hay rozamiento que desliza, se resta su trabajo." },
          { tex: String.raw`E_c = \sum \tfrac12 mv^2 + \sum \tfrac12 I\omega^2`, reason: "Se escribe la energía cinética de todos los cuerpos: los que se trasladan y los que giran." },
          { tex: String.raw`\omega = \frac{v}{R}`, reason: "Se cambia ω por v/R. Vale si no hay deslizamiento." },
          { tex: String.raw`v,\ h\ \text{o}\ I`, reason: "Se despeja lo que se pide." },
        ],
      }}
      reto={{
        titulo: "Reto: la salida del cilindro",
        lead: <>Un <strong>cilindro macizo</strong> rueda sin deslizar por la rampa. Suéltalo a la altura con la que llega abajo a <strong>4 m/s</strong>.</>,
        caption: "Arrastra el cilindro por la rampa (de 0,2 en 0,2 m). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure h={state.h} solved={result?.ok === true} onChange={(h) => setState({ h, checked: false })} />,
      }}
    />
  );
}
