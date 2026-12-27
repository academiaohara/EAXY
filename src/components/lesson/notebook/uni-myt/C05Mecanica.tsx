"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Cuerda, Fuerza, Linea, Muelle, PuntoPx, Superficie } from "./escenas";
import { Barras, Bola, CotaPx, EN, Terreno } from "./energia";
import { C05_DOUBTS } from "./tema3-dudas";
import { LEVEL, R5, checkR5 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 5. Conservación de la energía mecánica. */

type State = { ec: number; ep: number; checked: boolean };
const INITIAL: State = { ...R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown): v is number => enRango(v, R5.min, R5.max, R5.step);
  return { ec: ok(s.ec) ? s.ec : R5.initial.ec, ep: ok(s.ep) ? s.ep : R5.initial.ep, checked: s.checked === true };
};

function BajadaFigure({ beat }: { beat: number }) {
  const puntos = [
    { p: [62, 68], ec: 0, ep: 100, n: "A" },
    { p: [150, 142], ec: 50, ep: 50, n: "B" },
    { p: [262, 198], ec: 88, ep: 12, n: "C" },
  ] as const;
  const s = puntos[beat]!;
  return (
    <Lienzo label="Una bola baja por una pista lisa: la energía potencial pasa a cinética y la suma no cambia">
      <Terreno d="M20,80 L70,80 C120,80 130,214 300,214" cierre="L300,250 L20,250" />
      {puntos.slice(0, beat).map((x) => <Bola key={x.n} p={x.p} dashed color={CAL.muted} />)}
      <Bola p={s.p} />
      <T x={s.p[0] + 22} y={s.p[1] - 12} size={19} bold>{s.n}</T>
      <Barras x={352} y={238} px={1.6} barras={[{ label: "E_c", v: s.ec, color: EN.c }, { label: "E_p", v: s.ep, color: EN.g }]} titulo={`en ${s.n}`} />
      <Linea a={[336, 78]} b={[446, 78]} />
      <T x={392} y={64} size={18} bold color={CAL.muted}>E_m</T>
    </Lienzo>
  );
}

function PenduloFigure({ beat }: { beat: number }) {
  const O = [230, 34] as const;
  const L = 196;
  const a = [O[0] - L * Math.sin(0.96), O[1] + L * Math.cos(0.96)] as const;
  const b = [O[0], O[1] + L] as const;
  return (
    <Lienzo label="Péndulo que se suelta en A y pasa por el punto más bajo B">
      <Superficie x1={180} y1={34} x2={280} y2={34} lado={-1} />
      <path d={`M${q(a[0])},${q(a[1])} A${L},${L} 0 0 0 ${q(O[0] + L * Math.sin(0.96))},${q(a[1])}`} fill="none" stroke={CAL.muted} strokeWidth={1.5} strokeDasharray="6 5" />
      <Cuerda d={`M${O[0]},${O[1]} L${q(a[0])},${q(a[1])}`} />
      <Bola p={a} dashed={beat > 0} />
      <T x={a[0] - 24} y={a[1] + 6} size={19} bold>A</T>
      {beat >= 1 && (
        <>
          <Cuerda d={`M${O[0]},${O[1]} V${b[1]}`} />
          <Bola p={b} />
          <Fuerza p={[b[0] + 14, b[1]]} v={[76, 0]} color={CAL.p} label="v_B" off={[-10, 24]} />
          <T x={b[0]} y={b[1] + 36} size={19} bold>B</T>
          <Linea a={[a[0] + 14, a[1]]} b={[420, a[1]]} />
          <Linea a={[320, b[1]]} b={[420, b[1]]} />
          <CotaPx a={[400, a[1]]} b={[400, b[1]]} label="h" off={[24, 0]} anchor="start" />
        </>
      )}
      <PuntoPx p={O} />
    </Lienzo>
  );
}

function MuelleFigure({ beat }: { beat: number }) {
  const y = [70, 156, 206][beat]!;
  const energias = [[0, 100, 0], [63, 37, 0], [0, 0, 100]][beat]!;
  return (
    <Lienzo label="Una bola cae sobre un muelle: potencial gravitatoria, cinética y elástica">
      <Superficie x1={40} y1={270} x2={200} y2={270} />
      <Muelle a={[120, 270]} b={[120, beat === 2 ? 220 : 170]} vueltas={7} amp={16} />
      <line x1={96} y1={beat === 2 ? 220 : 170} x2={144} y2={beat === 2 ? 220 : 170} stroke={CAL.axis} strokeWidth={4} />
      <Linea a={[150, 220]} b={[230, 220]} />
      <T x={236} y={226} size={17} color={CAL.muted} anchor="start">h = 0</T>
      <Bola p={[120, y]} r={14} />
      <Barras x={312} y={238} px={1.6} ancho={32} hueco={16} barras={[{ label: "E_c", v: energias[0]!, color: EN.c }, { label: "E_pg", v: energias[1]!, color: EN.g }, { label: "E_pe", v: energias[2]!, color: EN.e }]} />
      <Linea a={[300, 78]} b={[452, 78]} />
    </Lienzo>
  );
}

const PJ = 1.9;
const YB = 262;
const alto = (h: number) => 246 - h * 34;

function RetoFigure({ ec, ep, solved, onChange }: { ec: number; ep: number; solved: boolean; onChange: (v: { ec: number; ep: number }) => void }) {
  const asa = (x: number, v: number, label: string, cambia: (v: number) => void, color: string) => (
    <>
      <DraggablePoint
        x={x}
        y={YB - v * PJ}
        label={`${label}: ${v} J`}
        color={solved ? CAL.ok : color}
        step={PJ * R5.step}
        onMove={(_, my) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round((YB - my) / PJ / R5.step) * R5.step));
          if (next !== v) cambia(next || 0);
        }}
      />
      <T x={x} y={YB + 42} size={16} bold color={solved ? CAL.ok : color}>{`${v} J`}</T>
    </>
  );
  return (
    <Lienzo label="Reto: barras de energía cinética y potencial en el punto B" interactive>
      <Terreno d={`M12,${alto(5)} L50,${alto(5)} C80,${alto(5)} 90,${alto(0)} 128,${alto(0)} C160,${alto(0)} 160,${alto(2)} 196,${alto(2)} L228,${alto(2)}`} cierre="L228,274 L12,274" />
      <Bola p={[34, alto(5) - 11]} r={11} />
      <Bola p={[206, alto(2) - 11]} r={11} dashed />
      <T x={64} y={alto(5) - 8} size={18} bold>A</T>
      <T x={206} y={alto(2) - 32} size={18} bold>B</T>
      <T x={34} y={alto(5) + 28} size={17} bold color={CAL.muted}>5 m</T>
      <T x={204} y={alto(2) + 28} size={17} bold color={CAL.muted}>2 m</T>
      <Barras x={266} y={YB} px={PJ} ancho={38} barras={[{ label: "E_p", v: 100, color: EN.g }]} />
      <T x={285} y={YB + 42} size={16} bold color={EN.g}>100 J</T>
      <T x={285} y={36} size={18} bold color={CAL.muted}>en A</T>
      <Barras x={350} y={YB} px={PJ} ancho={38} hueco={26} barras={[{ label: "E_c", v: ec, color: EN.c }, { label: "E_p", v: ep, color: EN.g }]} />
      <T x={401} y={36} size={18} bold color={CAL.muted}>en B</T>
      {asa(369, ec, "Energía cinética en B", (v) => onChange({ ec: v, ep }), EN.c)}
      {asa(433, ep, "Energía potencial en B", (v) => onChange({ ec, ep: v }), EN.g)}
    </Lienzo>
  );
}

export default function C05Mecanica() {
  const [state, setState] = useNotebookState("myt3-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.ec, state.ep) : null;
  return (
    <Leccion
      id="myt3-05"
      title="Conservación de la energía mecánica"
      level={LEVEL}
      dudas={C05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Energía mecánica",
          eyebrow: "cinética más potencial",
          textos: [
            <>
              <p>La energía mecánica es la suma de la cinética y la potencial:</p>
              <Formula tex={String.raw`E_m = E_c + E_p`} />
              <p>Arriba y en reposo, toda es potencial.</p>
            </>,
            <>
              <p>Si solo trabajan fuerzas <strong>conservativas</strong>, la suma no cambia: lo que baja una, lo sube la otra.</p>
              <Formula tex={String.raw`E_{cA} + E_{pA} = E_{cB} + E_{pB}`} />
            </>,
            <Note key="c" tone="blue">Una normal o una tensión pueden actuar sin estropear la conservación, siempre que no trabajen.</Note>,
          ],
          figura: (beat) => <BajadaFigure beat={beat} />,
        },
        {
          titulo: "Dos puntos y una igualdad",
          eyebrow: "la forma del camino no cuenta",
          textos: [
            <p key="a">Un péndulo se suelta en reposo desde A. La tensión es siempre perpendicular a la velocidad: no trabaja y la energía mecánica se conserva.</p>,
            <>
              <p>Con el cero de alturas en B:</p>
              <Formula tex={String.raw`mgh = \tfrac12 mv_B^2`} />
              <Formula tex={String.raw`v_B = \sqrt{2gh}`} />
              <Note tone="red">h es la diferencia de alturas, no la longitud de la cuerda ni el arco recorrido.</Note>
            </>,
          ],
          figura: (beat) => <PenduloFigure beat={beat} />,
        },
        {
          titulo: "Con un muelle",
          eyebrow: "dos energías potenciales",
          textos: [
            <>
              <p>Si hay un muelle, se añade su energía potencial:</p>
              <Formula tex={String.raw`E_m = \tfrac12 mv^2 + mgh + \tfrac12 kx^2`} />
            </>,
            <p key="b">Mientras la bola cae, la potencial gravitatoria pasa a cinética.</p>,
            <>
              <p>En la <strong>compresión máxima</strong> se para un instante: v = 0.</p>
              <Note tone="red">Ahí la velocidad es nula, pero la aceleración no: el muelle empuja más que el peso y la bola vuelve a subir.</Note>
            </>,
          ],
          figura: (beat) => <MuelleFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la energía se conserva",
        lead: <>Se conoce el estado en un punto y se pide la velocidad, la altura o la deformación de un muelle en otro.</>,
        caption: "Si trabaja el rozamiento o un motor, esta igualdad no vale: hay que añadir su trabajo.",
        steps: [
          { tex: String.raw`W_{\text{no cons.}} = 0`, reason: "Se comprueba que solo trabajan el peso y los muelles." },
          { tex: String.raw`A,\ B,\ h = 0`, reason: "Se eligen los dos puntos y el cero de alturas, casi siempre en el más bajo." },
          { tex: String.raw`E_{cA} + E_{pA} = E_{cB} + E_{pB}`, reason: "Se escribe cada término y se tachan los que son nulos." },
          { tex: String.raw`v,\ h\ \text{o}\ x`, reason: "Se despeja. Si no hay muelles, la masa se va." },
        ],
      }}
      reto={{
        titulo: "Reto: las barras de energía",
        lead: <>Una bola de <strong>2 kg</strong> se suelta en A, a 5 m de altura, en una pista lisa. Ajusta las barras de energía cuando pasa por <strong>B</strong>, a 2 m.</>,
        caption: "Arrastra la parte de arriba de las dos barras (de 10 en 10 J). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure ec={state.ec} ep={state.ep} solved={result?.ok === true} onChange={(v) => setState({ ...v, checked: false })} />,
      }}
    />
  );
}
