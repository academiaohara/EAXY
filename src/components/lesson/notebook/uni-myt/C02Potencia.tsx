"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Horizontal, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Coche, FlechaPx, Lienzo, T } from "./dibujo";
import { Bloque, Cuerda, FZ, Fuerza, Linea, Polea, Superficie } from "./escenas";
import { C02_DOUBTS } from "./tema3-dudas";
import { LEVEL, R2, checkR2 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 2. Potencia y rendimiento. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, R2.min, R2.max, R2.step) ? s.v : R2.initial, checked: s.checked === true };
};

const pot = (t: number) => 3 + 1.4 * Math.sin(0.75 * t - 0.6);

function MediaFigure({ beat }: { beat: number }) {
  const media = 3.28;
  return (
    <Grafica label="Potencia en función del tiempo: el área es el trabajo" vista={{ xMin: -0.6, xMax: 9.4, yMin: -0.6, yMax: 5.4 }} xLabel="t" yLabel="P" xMarcas={[{ v: 1, label: "t₁" }, { v: 8, label: "t₂" }]} yMarcas={beat >= 1 ? [{ v: media, label: "Pₘ" }] : []}>
      {(e) => (
        <>
          <AreaEntre e={e} f={beat >= 1 ? () => media : pot} a={1} b={8} color={beat >= 1 ? CAL.g : CAL.f} opacity={0.24} />
          <Curva e={e} f={pot} from={0} to={9} color={CAL.f} />
          {beat >= 1 && <Horizontal e={e} y={media} color={CAL.g} />}
          <Rotulo e={e} x={4.5} y={1.4} size={20} bold color={beat >= 1 ? CAL.g : CAL.f}>{beat >= 1 ? "misma área" : "área = W"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function MotorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Coche a velocidad constante: la fuerza del motor compensa la resistencia">
      <Superficie x1={30} y1={220} x2={450} y2={220} />
      <Coche x={296} y={220} s={1.7} />
      <Fuerza p={[300, 186]} v={[92, 0]} color={FZ.T} label="F" off={[16, 6]} />
      <Fuerza p={[246, 110]} v={[84, 0]} color={CAL.p} label="v" off={[14, 6]} />
      {beat >= 1 && <Fuerza p={[186, 186]} v={[-92, 0]} color={FZ.R} label="F_r" off={[-18, 6]} />}
      {beat >= 1 && <T x={240} y={276} size={19} bold color={CAL.muted}>v constante: F = F_r</T>}
    </Lienzo>
  );
}

function RendimientoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="De la potencia absorbida, una parte es útil y otra se pierde">
      <polygon points="40,100 190,100 190,210 40,210" fill={CAL.f} fillOpacity={0.2} />
      <T x={112} y={150} size={18} bold color={CAL.f}>P absorbida</T>
      <rect x={190} y={86} width={90} height={138} rx={8} fill={CAL.card} stroke={CAL.axis} strokeWidth={2} />
      <T x={235} y={162} size={19} bold>motor</T>
      {beat >= 1 && (
        <>
          <polygon points="280,100 410,100 410,88 446,139 410,190 410,178 280,178" fill={CAL.ok} fillOpacity={0.24} />
          <T x={352} y={146} size={18} bold color={CAL.ok}>P útil</T>
          <polygon points="280,184 330,184 330,240 346,240 316,270 286,240 302,240 302,210 280,210" fill={CAL.bad} fillOpacity={0.24} />
          <T x={392} y={252} size={18} bold color={CAL.bad}>pérdidas</T>
        </>
      )}
    </Lienzo>
  );
}

const PV = 30;
const YC = 236;

function RetoFigure({ v, solved, onChange }: { v: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = YC - v * PV;
  return (
    <Lienzo label="Reto: velocidad con la que un motor sube una carga" interactive>
      <Superficie x1={60} y1={26} x2={260} y2={26} lado={-1} />
      <Linea a={[160, 26]} b={[160, 60]} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d="M182,60 V232 M138,60 V252" />
      <Polea x={160} y={60} />
      <Bloque p={[182, 276]} w={92} h={44} label="200 kg" />
      <rect x={52} y={246} width={78} height={44} rx={6} fill={CAL.card} stroke={CAL.axis} strokeWidth={2} />
      <T x={91} y={274} size={17} bold>motor</T>
      <Superficie x1={30} y1={290} x2={450} y2={290} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <g key={k}>
          <line x1={312} y1={YC - k * PV} x2={328} y2={YC - k * PV} stroke={CAL.muted} strokeWidth={1.4} />
          <T x={304} y={YC - k * PV + 6} size={16} color={CAL.muted} anchor="end">{k}</T>
        </g>
      ))}
      <line x1={320} y1={YC} x2={320} y2={YC - 6 * PV} stroke={CAL.muted} strokeWidth={1.4} />
      <T x={330} y={34} size={17} bold color={CAL.muted}>v (m/s)</T>
      <FlechaPx x1={320} y1={YC} x2={320} y2={y} color={color} width={4} />
      <Lectura x={362} y={128} w={92} lines={[`v = ${v} m/s`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={320}
        y={y}
        label={`Velocidad de subida: ${v} m/s`}
        color={color}
        step={PV}
        onMove={(_, my) => {
          const next = Math.min(R2.max, Math.max(R2.min, Math.round((YC - my) / PV)));
          if (next !== v) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function C02Potencia() {
  const [state, setState] = useNotebookState("myt3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.v) : null;
  return (
    <Leccion
      id="myt3-02"
      title="Potencia y rendimiento"
      level={LEVEL}
      dudas={C02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Potencia",
          eyebrow: "lo deprisa que se hace un trabajo",
          textos: [
            <>
              <p>La potencia en un instante es el trabajo por unidad de tiempo:</p>
              <Formula tex={String.raw`P = \frac{dW}{dt}`} />
              <p>Por eso el trabajo es el área de la gráfica P–t.</p>
            </>,
            <>
              <p>La <strong>potencia media</strong> es la constante que daría el mismo trabajo en el mismo tiempo:</p>
              <Formula tex={String.raw`P_m = \frac{W}{t_2 - t_1}`} />
              <Note tone="blue">1 W = 1 J/s. El kilovatio hora es energía, no potencia: 1 kWh = 3,6 · 10⁶ J.</Note>
            </>,
          ],
          figura: (beat) => <MediaFigure beat={beat} />,
        },
        {
          titulo: "Potencia y velocidad",
          eyebrow: "fuerza por velocidad",
          textos: [
            <>
              <p>Como <M tex="dW = \vec{F}\cdot d\vec{r}" />, al dividir entre dt aparece la velocidad:</p>
              <Formula tex={String.raw`P = \vec{F}\cdot\vec{v}`} />
              <p>Con la misma potencia, a más velocidad queda menos fuerza.</p>
            </>,
            <>
              <p>A <strong>velocidad constante</strong> la fuerza del motor solo compensa las que frenan. Con toda la potencia se alcanza la velocidad máxima:</p>
              <Formula tex={String.raw`v_{\max} = \frac{P}{F_r}`} />
            </>,
          ],
          figura: (beat) => <MotorFigure beat={beat} />,
        },
        {
          titulo: "Rendimiento",
          eyebrow: "lo que se aprovecha",
          textos: [
            <p key="a">Un motor <strong>absorbe</strong> una potencia, eléctrica o de un combustible, y no la entrega toda.</p>,
            <>
              <p>El rendimiento es la parte aprovechada:</p>
              <Formula tex={String.raw`\eta = \frac{P_{\text{útil}}}{P_{\text{absorbida}}}`} />
              <Note tone="red">Nunca llega a 1. Si se pide lo que consume, se divide entre η; si se pide lo que entrega, se multiplica.</Note>
            </>,
          ],
          figura: (beat) => <RendimientoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la potencia de un motor",
        lead: <>Un motor mueve un cuerpo a velocidad constante y se pide la potencia, o la velocidad que alcanza.</>,
        caption: "Si el cuerpo acelera, la fuerza del motor se obtiene antes con la segunda ley.",
        steps: [
          { tex: String.raw`\sum \vec{F} = \vec{0} \Rightarrow F`, reason: "A velocidad constante, la fuerza del motor compensa el peso, el rozamiento o la resistencia." },
          { tex: String.raw`P_{\text{útil}} = F\,v`, reason: "Con la fuerza paralela a la velocidad." },
          { tex: String.raw`P_{\text{absorbida}} = \frac{P_{\text{útil}}}{\eta}`, reason: "El rendimiento relaciona lo que entrega con lo que consume." },
          { tex: String.raw`W = P\,t`, reason: "Si la potencia es constante, da la energía en un tiempo." },
        ],
      }}
      reto={{
        titulo: "Reto: la velocidad del montacargas",
        lead: <>Un motor consume <strong>8 kW</strong> con un rendimiento del <strong>75 %</strong>. ¿A qué velocidad constante sube una carga de 200 kg?</>,
        caption: "Arrastra la punta de la velocidad. Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
