"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Bloque, Cuerda, FZ, Fuerza, Linea, PuntoPx, Superficie } from "./escenas";
import { Apoyo, BarraSolida, CentroMasas, Giro } from "./solido";
import { D04_DOUBTS } from "./tema4-dudas";
import { LEVEL, R4, checkR4 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 4. Equilibrio de un sólido rígido. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R4.min, R4.max, R4.step) ? s.x : R4.initial, checked: s.checked === true };
};

function MomentoFigure({ beat }: { beat: number }) {
  const O = [90, 220] as const;
  const A = [330, 220] as const;
  // Pie de la perpendicular desde O a la recta de la fuerza, que forma 50° con la barra.
  const a = (50 * Math.PI) / 180;
  const d = 240 * Math.sin(a);
  const pie = [O[0] + d * Math.sin(a), O[1] + d * Math.cos(a)] as const;
  return (
    <Lienzo label="Momento de una fuerza respecto de un punto: fuerza por brazo">
      <BarraSolida a={[78, 220]} b={[342, 220]} />
      <PuntoPx p={O} r={5} />
      <T x={78} y={202} size={19} bold>O</T>
      <Fuerza p={A} v={[90 * Math.cos(a), -90 * Math.sin(a)]} color={FZ.T} label="F" off={[16, 0]} />
      {beat === 0 && <CotaPx a={[90, 252]} b={[330, 252]} label="r" />}
      {beat >= 1 && (
        <>
          <Linea a={A} b={[pie[0] - 24 * Math.cos(a), pie[1] + 24 * Math.sin(a)]} color={FZ.T} />
          <Linea a={O} b={pie} color={CAL.g} dashed={false} width={2.4} />
          <T x={142} y={296} size={19} bold color={CAL.g}>d</T>
          <Giro c={O} r={40} desde={20} hasta={150} color={CAL.p} />
        </>
      )}
    </Lienzo>
  );
}

function CondicionesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Viga apoyada en dos puntos con una carga: las fuerzas y los momentos suman cero">
      <BarraSolida a={[60, 170]} b={[420, 170]} g={16} />
      <Apoyo p={[70, 178]} />
      <Apoyo p={[410, 178]} />
      <T x={70} y={228} size={19} bold>A</T>
      <T x={410} y={228} size={19} bold>B</T>
      <Bloque p={[320, 162]} w={48} h={34} color={CAL.p} />
      <Fuerza p={[320, 145]} v={[0, 88]} color={CAL.p} label="Q" off={[18, 0]} />
      <Fuerza p={[240, 170]} v={[0, 84]} color={FZ.P} label="P" off={[-18, 0]} />
      <CentroMasas p={[240, 170]} />
      <Fuerza p={[70, 160]} v={[0, -62]} color={FZ.N} label="N_A" off={[-26, 10]} />
      <Fuerza p={[410, 160]} v={[0, -92]} color={FZ.N} label="N_B" off={[28, 10]} />
      {beat >= 1 && (
        <>
          <PuntoPx p={[70, 172]} r={6} color={CAL.g} />
          <CotaPx a={[70, 276]} b={[240, 276]} label="L/2" />
          <Linea a={[70, 236]} b={[70, 284]} />
          <T x={180} y={72} size={18} bold color={CAL.g}>momentos en A: N_A no cuenta</T>
        </>
      )}
    </Lienzo>
  );
}

function EnlacesFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Fuerzas de los enlaces: apoyo liso, suelo rugoso, cable y articulación">
        <Superficie x1={40} y1={120} x2={200} y2={120} />
        <BarraSolida a={[110, 116]} b={[180, 50]} g={9} />
        <Fuerza p={[110, 118]} v={[0, -74]} color={FZ.N} label="N" off={[-14, 8]} />
        <Fuerza p={[110, 118]} v={[58, 0]} color={FZ.R} label="F_r" off={[12, -8]} />
        <T x={120} y={152} size={17} bold color={CAL.muted}>suelo rugoso</T>
        <Superficie x1={300} y1={120} x2={440} y2={120} />
        <BarraSolida a={[360, 116]} b={[426, 50]} g={9} />
        <Fuerza p={[360, 118]} v={[0, -74]} color={FZ.N} label="N" off={[-14, 8]} />
        <T x={370} y={152} size={17} bold color={CAL.muted}>suelo liso</T>
        <Superficie x1={40} y1={196} x2={40} y2={286} lado={1} />
        <BarraSolida a={[46, 244]} b={[170, 244]} g={10} />
        <PuntoPx p={[48, 244]} r={6} />
        <Fuerza p={[48, 244]} v={[62, 0]} color={FZ.N} label="H" off={[10, -14]} />
        <Fuerza p={[48, 244]} v={[0, -50]} color={FZ.N} label="V" off={[18, 8]} />
        <T x={120} y={302} size={17} bold color={CAL.muted}>articulación</T>
        <Superficie x1={320} y1={184} x2={440} y2={184} lado={-1} />
        <Cuerda d="M400,184 L350,262" />
        <BarraSolida a={[290, 262]} b={[354, 262]} g={10} />
        <Fuerza p={[350, 262]} v={[32, -50]} color={FZ.T} label="T" off={[18, 8]} />
        <T x={370} y={302} size={17} bold color={CAL.muted}>cable</T>
      </Lienzo>
    );
  return (
    <Lienzo label="Escalera apoyada en una pared lisa y un suelo rugoso, con todas sus fuerzas">
      <Superficie x1={60} y1={280} x2={400} y2={280} />
      <Superficie x1={360} y1={30} x2={360} y2={280} lado={-1} />
      <BarraSolida a={[190, 276]} b={[355, 70]} g={10} />
      <Fuerza p={[190, 278]} v={[0, -118]} color={FZ.N} label="N₁" off={[-18, 8]} />
      <Fuerza p={[190, 278]} v={[58, 0]} color={FZ.R} label="F_r" off={[8, -10]} />
      <Fuerza p={[272, 173]} v={[0, 84]} color={FZ.P} label="P" off={[16, 0]} />
      <Fuerza p={[356, 70]} v={[-58, 0]} color={FZ.N} label="N₂" off={[-14, -8]} />
      <CentroMasas p={[272, 173]} />
    </Lienzo>
  );
}

const PX = 50;
const [X0, YB] = [40, 176];
const X = (x: number) => X0 + x * PX;

function RetoFigure({ x, solved, onChange }: { x: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: colocar un bloque de 25 kg para que el tablón quede en equilibrio sobre su apoyo" interactive>
      <BarraSolida a={[X(0), YB]} b={[X(8), YB]} g={14} />
      <Apoyo p={[X(R4.apoyo), YB + 7]} h={44} />
      <Superficie x1={40} y1={YB + 51} x2={440} y2={YB + 51} />
      <CentroMasas p={[X(4), YB]} />
      <T x={X(4) + 4} y={YB + 32} size={17} bold>10 kg</T>
      <Bloque p={[X(R4.x1), YB - 7]} w={64} h={52} label="30 kg" />
      <Bloque p={[X(x), YB - 7]} w={62} h={46} color={color} />
      <T x={X(x)} y={YB - 66} size={17} bold color={color}>25 kg</T>
      {Array.from({ length: 9 }, (_, k) => (
        <g key={k}>
          <line x1={X(k)} y1={262} x2={X(k)} y2={270} stroke={CAL.muted} strokeWidth={1.4} />
          <T x={X(k)} y={290} size={16} color={CAL.muted}>{k === 8 ? "8 m" : k}</T>
        </g>
      ))}
      <line x1={X(0)} y1={266} x2={X(8)} y2={266} stroke={CAL.muted} strokeWidth={1.4} />
      <Lectura x={362} y={20} w={96} lines={[`x = ${x} m`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={X(x)}
        y={YB - 30}
        label={`Bloque de 25 kg en x = ${x} m`}
        color={color}
        step={PX}
        onMove={(mx) => {
          const next = Math.min(R4.max, Math.max(R4.min, Math.round((mx - X0) / PX)));
          if (next !== x) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D04Equilibrio() {
  const [state, setState] = useNotebookState("myt4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.x) : null;
  return (
    <Leccion
      id="myt4-04"
      title="Equilibrio de un sólido"
      level={LEVEL}
      dudas={D04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Momento de una fuerza",
          eyebrow: "lo que hace girar",
          textos: [
            <>
              <p>Una fuerza hace girar tanto más cuanto más lejos del punto se aplica. Lo mide su <strong>momento</strong>:</p>
              <Formula tex={String.raw`\vec{M}_O = \vec{r} \times \vec{F}`} />
            </>,
            <>
              <p>En el plano basta con el módulo y el sentido de giro. El <strong>brazo</strong> d es la distancia de O a la recta de la fuerza:</p>
              <Formula tex={String.raw`M_O = F\,d`} />
              <Note tone="blue">Si la recta de la fuerza pasa por O, su momento es nulo.</Note>
            </>,
          ],
          figura: (beat) => <MomentoFigure beat={beat} />,
        },
        {
          titulo: "Dos condiciones",
          eyebrow: "ni se traslada ni gira",
          textos: [
            <>
              <p>Un sólido está en equilibrio si se anulan la suma de fuerzas y la de momentos:</p>
              <Formula tex={String.raw`\sum \vec{F} = \vec{0}`} />
              <Formula tex={String.raw`\sum \vec{M}_O = \vec{0}`} />
            </>,
            <>
              <p>El punto O se elige libremente. Conviene uno por el que pasen fuerzas <strong>desconocidas</strong>: su momento desaparece.</p>
              <Note tone="red">El peso actúa en el centro de masas. En una viga homogénea, a la mitad.</Note>
            </>,
          ],
          figura: (beat) => <CondicionesFigure beat={beat} />,
        },
        {
          titulo: "Qué fuerza hace cada enlace",
          eyebrow: "el diagrama de sólido libre",
          textos: [
            <>
              <p>Se quita cada enlace y se pone su fuerza:</p>
              <p>Un apoyo <strong>liso</strong> solo empuja en perpendicular; uno <strong>rugoso</strong> añade el rozamiento; un <strong>cable</strong> tira en su dirección; una <strong>articulación</strong> da dos componentes.</p>
            </>,
            <>
              <p>En la escalera, la pared es lisa y el suelo impide que el pie resbale: el rozamiento apunta hacia la pared.</p>
              <Formula tex={String.raw`F_r = N_2,\quad N_1 = P`} />
            </>,
          ],
          figura: (beat) => <EnlacesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un sólido en equilibrio",
        lead: <>Se da una barra, una viga o una escalera en reposo y se piden las fuerzas de sus apoyos o una distancia.</>,
        caption: "En el plano hay tres ecuaciones: permiten hallar tres incógnitas.",
        steps: [
          { tex: String.raw`\vec{P},\ \vec{N},\ \vec{T},\ \vec{F}_r`, reason: "Se dibuja el sólido suelto, con el peso en su centro y la fuerza de cada enlace." },
          { tex: String.raw`\sum M_O = 0`, reason: "Se toman momentos en el punto que elimina más incógnitas." },
          { tex: String.raw`\sum F_x = 0`, reason: "Se suman las fuerzas horizontales." },
          { tex: String.raw`\sum F_y = 0`, reason: "Se suman las verticales y se despeja lo que falta. Un signo negativo indica el sentido contrario." },
        ],
      }}
      reto={{
        titulo: "Reto: equilibrar el tablón",
        lead: <>El tablón es homogéneo, mide 8 m y tiene <strong>10 kg</strong>. Coloca el bloque de <strong>25 kg</strong> para que quede horizontal sin volcar hacia ningún lado.</>,
        caption: "Arrastra el bloque por el tablón (de 1 en 1 m).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure x={state.x} solved={result?.ok === true} onChange={(x) => setState({ x, checked: false })} />,
      }}
    />
  );
}
