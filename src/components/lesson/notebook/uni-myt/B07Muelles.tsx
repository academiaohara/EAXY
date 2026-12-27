"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Horizontal, Punto, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, Linea, Muelle, Superficie } from "./escenas";
import { B07_DOUBTS } from "./tema2-dudas";
import { LEVEL, R7, checkR7 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 7. Fuerzas elásticas y oscilaciones. */

type State = { eq: number; bajo: number; checked: boolean };
const INITIAL: State = { ...R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown): v is number => enRango(v, R7.min, R7.max, R7.step);
  return { eq: ok(s.eq) ? s.eq : R7.initial.eq, bajo: ok(s.bajo) ? s.bajo : R7.initial.bajo, checked: s.checked === true };
};

function HookeFigure({ beat }: { beat: number }) {
  const x = [240, 320, 170][beat]!;
  return (
    <Lienzo label="La fuerza del muelle va siempre hacia la posición en la que no está deformado">
      <Superficie x1={40} y1={210} x2={450} y2={210} />
      <Superficie x1={40} y1={110} x2={40} y2={210} />
      <Linea a={[240, 90]} b={[240, 240]} />
      <T x={240} y={262} size={18} bold color={CAL.muted}>longitud natural</T>
      <Muelle a={[40, 182]} b={[x, 182]} />
      <Bloque p={[x + 32, 210]} w={64} h={56} />
      {beat > 0 && (
        <>
          <Fuerza p={[x + 32, 140]} v={[beat === 1 ? -84 : 84, 0]} color={FZ.T} label="F" off={[beat === 1 ? -14 : 14, 6]} />
          <Fuerza p={[240, 78]} v={[x - 240, 0]} color={CAL.muted} label="x" off={[beat === 1 ? 14 : -14, 6]} width={2} />
        </>
      )}
    </Lienzo>
  );
}

function VerticalFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un muelle sin carga y el mismo muelle con una masa colgada en equilibrio">
      <Superficie x1={80} y1={26} x2={400} y2={26} lado={-1} />
      <Muelle a={[150, 26]} b={[150, 130]} />
      <Linea a={[120, 130]} b={[390, 130]} />
      {beat >= 1 && (
        <>
          <Muelle a={[290, 26]} b={[290, 196]} />
          <Bloque p={[290, 240]} w={62} h={44} label="m" />
          <Fuerza p={[310, 194]} v={[0, -54]} color={FZ.T} label="k·x_e" off={[36, 18]} />
          <Fuerza p={[290, 240]} v={[0, 54]} color={FZ.P} label="mg" off={[26, 0]} />
          <Linea a={[190, 196]} b={[290, 196]} />
          <Fuerza p={[212, 130]} v={[0, 66]} color={CAL.muted} label="x_e" off={[-20, -28]} width={2} />
        </>
      )}
    </Lienzo>
  );
}

function OscilacionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Posición de una masa unida a un muelle: oscila entre −A y A con un período T" vista={{ xMin: -0.6, xMax: 10.4, yMin: -1.6, yMax: 1.7 }} xLabel="t" yLabel="x" xMarcas={beat >= 1 ? [{ v: 2 * Math.PI, label: "T" }] : []} yMarcas={[{ v: 1, label: "A" }, { v: -1, label: "−A" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={1} color={CAL.muted} />
          <Horizontal e={e} y={-1} color={CAL.muted} />
          <Curva e={e} f={Math.cos} color={CAL.p} from={0} width={3} />
          <Punto e={e} x={0} y={1} color={CAL.ink} r={5} />
          {beat >= 1 && (
            <>
              <Punto e={e} x={2 * Math.PI} y={1} color={CAL.ok} r={6} />
              <Rotulo e={e} x={2 * Math.PI} y={1.3} size={18} bold color={CAL.ok}>vuelve a empezar</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const CM = 4.6;
const YN = 96;

function RetoFigure({ eq, bajo, solved, onChange }: { eq: number; bajo: number; solved: boolean; onChange: (v: { eq: number; bajo: number }) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = (cm: number) => YN + cm * CM;
  const asa = (x: number, v: number, label: string, cambia: (v: number) => void) => (
    <DraggablePoint
      x={x}
      y={y(v)}
      label={`${label}: ${v} cm`}
      color={color}
      step={CM * R7.step}
      onMove={(_, my) => {
        const next = Math.min(R7.max, Math.max(R7.min, Math.round((my - YN) / CM / R7.step) * R7.step));
        if (next !== v) cambia(next);
      }}
    />
  );
  return (
    <Lienzo label="Reto: marcar la posición de equilibrio y el punto más bajo de una masa colgada de un muelle" interactive>
      <Superficie x1={60} y1={18} x2={440} y2={18} lado={-1} />
      {[0, 10, 20, 30, 40].map((cm) => (
        <g key={cm}>
          <line x1={62} y1={y(cm)} x2={440} y2={y(cm)} stroke={CAL.grid} strokeWidth={1.2} />
          <T x={54} y={y(cm) + 5} size={15} color={CAL.muted} anchor="end">{cm === 0 ? "0" : `${cm} cm`}</T>
        </g>
      ))}
      <Muelle a={[130, 18]} b={[130, YN]} />
      <T x={130} y={y(0) + 24} size={17} bold color={CAL.muted}>natural</T>
      <Muelle a={[250, 18]} b={[250, y(eq)]} color={color} />
      <Muelle a={[370, 18]} b={[370, y(bajo)]} color={color} />
      <T x={250} y={y(eq) + 30} size={17} bold color={color}>equilibrio</T>
      <T x={370} y={y(bajo) + 30} size={17} bold color={color}>más bajo</T>
      {asa(250, eq, "Equilibrio", (v) => onChange({ eq: v, bajo }))}
      {asa(370, bajo, "Punto más bajo", (v) => onChange({ eq, bajo: v }))}
    </Lienzo>
  );
}

export default function B07Muelles() {
  const [state, setState] = useNotebookState("myt2-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.eq, state.bajo) : null;
  return (
    <Leccion
      id="myt2-07"
      title="Muelles y oscilaciones"
      level={LEVEL}
      dudas={B07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ley de Hooke",
          eyebrow: "una fuerza que crece con la deformación",
          textos: [
            <p key="a">Un muelle ideal tiene una <strong>longitud natural</strong>, en la que no hace fuerza. La deformación x se mide desde ahí.</p>,
            <>
              <p>Al estirarlo, tira hacia dentro. La fuerza es proporcional a la deformación y de sentido contrario:</p>
              <Formula tex={String.raw`F = -kx`} />
            </>,
            <>
              <p>Al comprimirlo, empuja hacia fuera. La constante k se mide en N/m: cuanto mayor es, más rígido es el muelle.</p>
              <Note tone="red">x es la deformación, no la longitud del muelle: hay que restar la longitud natural.</Note>
            </>,
          ],
          figura: (beat) => <HookeFigure beat={beat} />,
        },
        {
          titulo: "Muelle vertical",
          eyebrow: "el peso mueve la posición de equilibrio",
          textos: [
            <p key="a">Colgado del techo y sin carga, el muelle tiene su longitud natural.</p>,
            <>
              <p>Con una masa colgada se alarga hasta que su fuerza compensa el peso:</p>
              <Formula tex={String.raw`k\,x_e = mg \Rightarrow x_e = \frac{mg}{k}`} />
              <Note tone="blue">Si se mide la posición desde ese equilibrio, el peso desaparece de la ecuación: la fuerza neta vuelve a ser proporcional al desplazamiento.</Note>
            </>,
          ],
          figura: (beat) => <VerticalFigure beat={beat} />,
        },
        {
          titulo: "La masa oscila",
          eyebrow: "movimiento armónico simple",
          textos: [
            <>
              <p>Con la segunda ley, la aceleración es proporcional a la posición y de signo contrario:</p>
              <Formula tex={String.raw`ma = -kx`} />
              <p>Es la ecuación de un movimiento armónico: <M tex="x = A\cos(\omega t + \varphi)" />.</p>
            </>,
            <>
              <p>La pulsación solo depende del muelle y de la masa, no de cuánto se haya estirado:</p>
              <Formula tex={String.raw`\omega = \sqrt{\frac{k}{m}}`} />
              <Formula tex={String.raw`T = 2\pi\sqrt{\frac{m}{k}}`} />
              <Note tone="blue">Un péndulo de longitud L con ángulos pequeños cumple una ecuación igual, con <M tex="\omega = \sqrt{g/L}" />.</Note>
            </>,
          ],
          figura: (beat) => <OscilacionFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una masa y un muelle",
        lead: <>Se conocen k, m y cómo empieza el movimiento, y se piden el período y las funciones x(t) y v(t).</>,
        caption: "Sirve para cualquier sistema en el que la fuerza neta sea proporcional al desplazamiento.",
        steps: [
          { tex: String.raw`\sum F = 0 \Rightarrow x_e`, reason: "Se halla la posición de equilibrio y se pone en ella el origen." },
          { tex: String.raw`a = -\omega^2 x \Rightarrow \omega = \sqrt{\frac{k}{m}}`, reason: "Se escribe la segunda ley fuera del equilibrio y se identifica ω²." },
          { tex: String.raw`x = A\cos(\omega t + \varphi),\quad v = -A\omega\,\mathrm{sen}(\omega t + \varphi)`, reason: "Solución general y su derivada." },
          { tex: String.raw`x_0,\ v_0 \Rightarrow A,\ \varphi`, reason: "Las condiciones iniciales dan la amplitud y la fase. Si se suelta en reposo, la amplitud es la distancia al equilibrio." },
        ],
      }}
      reto={{
        titulo: "Reto: dónde se para y hasta dónde baja",
        lead: <>De un muelle de <M tex="k = 200" /> N/m se cuelga una masa de 3 kg y se suelta desde la longitud natural. Marca la posición de <strong>equilibrio</strong> y el <strong>punto más bajo</strong> al que llega.</>,
        caption: "Arrastra el extremo de los dos muelles (de 5 en 5 cm). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure eq={state.eq} bajo={state.bajo} solved={result?.ok === true} onChange={(v) => setState({ ...v, checked: false })} />,
      }}
    />
  );
}
