"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, enRejilla } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bloque, Cuerda, FZ, Fuerza, PuntoPx, Superficie } from "./escenas";
import { B01_DOUBTS } from "./tema2-dudas";
import { LEVEL, R1, checkR1 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 1. Leyes de Newton y diagrama de cuerpo libre. */

type State = { punta: Cx; checked: boolean };
const INITIAL: State = { punta: R1.punta, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { punta: enRejilla(s.punta, R1.min, R1.max) ? s.punta : R1.punta, checked: s.checked === true };
};

function LeyesFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Primera ley: sin fuerza neta, la velocidad no cambia">
        <Superficie x1={30} y1={210} x2={450} y2={210} />
        {[90, 220, 350].map((x) => (
          <g key={x}>
            <Bloque p={[x, 210]} w={64} h={46} />
            <Fuerza p={[x - 20, 146]} v={[52, 0]} color={CAL.p} label="v" off={[0, -12]} />
          </g>
        ))}
        <T x={240} y={280} size={19} bold color={CAL.muted}>suma de fuerzas = 0</T>
      </Lienzo>
    );
  if (beat === 1)
    return (
      <Lienzo label="Segunda ley: la fuerza neta y la aceleración llevan la misma dirección">
        <Superficie x1={30} y1={210} x2={450} y2={210} />
        <Bloque p={[170, 210]} w={96} h={70} label="m" />
        <Fuerza p={[218, 175]} v={[120, 0]} color={FZ.T} label="F" off={[16, 6]} />
        <Fuerza p={[140, 116]} v={[76, 0]} color={FZ.a} label="a" off={[16, 6]} />
        <T x={240} y={280} size={19} bold color={CAL.muted}>F = ma</T>
      </Lienzo>
    );
  return (
    <Lienzo label="Tercera ley: cada cuerpo ejerce sobre el otro una fuerza igual y contraria">
      <Superficie x1={30} y1={210} x2={450} y2={210} />
      <Bloque p={[188, 210]} w={96} h={70} label="1" />
      <Bloque p={[292, 210]} w={96} h={70} label="2" color={CAL.p} />
      <Fuerza p={[236, 128]} v={[-100, 0]} color={FZ.T} label="F_21" off={[-6, -14]} />
      <Fuerza p={[244, 128]} v={[100, 0]} color={CAL.p} label="F_12" off={[6, -14]} />
      <T x={240} y={280} size={19} bold color={CAL.muted}>una actúa sobre 1 y la otra, sobre 2</T>
    </Lienzo>
  );
}

function CuerpoLibreFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Una caja de la que tira una cuerda inclinada sobre un suelo rugoso">
        <Superficie x1={30} y1={230} x2={450} y2={230} />
        <Bloque p={[190, 230]} w={110} h={76} label="m" />
        <Cuerda d="M245,192 L400,112" width={3} />
        <PuntoPx p={[245, 192]} />
        <T x={408} y={106} size={18} bold color={FZ.T}>tira</T>
      </Lienzo>
    );
  const p = [230, 170] as const;
  return (
    <Lienzo label="Diagrama de cuerpo libre de la caja: peso, normal, tensión y rozamiento">
      <Bloque p={[230, 208]} w={110} h={76} dashed />
      <Fuerza p={p} v={[0, 116]} color={FZ.P} label="P" off={[18, -4]} />
      <Fuerza p={p} v={[0, -88]} color={FZ.N} label="N" off={[-18, 8]} />
      <Fuerza p={p} v={[132, -68]} color={FZ.T} label="T" off={[16, 4]} />
      {beat >= 2 && <Fuerza p={p} v={[-116, 0]} color={FZ.R} label="F_r" off={[-20, 6]} />}
      <PuntoPx p={p} r={5} />
    </Lienzo>
  );
}

function AscensorFigure({ beat }: { beat: number }) {
  const n = [70, 104, 44][beat]!;
  const texto = ["en reposo; N = P", "acelera hacia arriba; N > P", "acelera hacia abajo; N < P"][beat]!;
  return (
    <Lienzo label="Fuerzas sobre una caja dentro de un ascensor según su aceleración">
      <rect x={150} y={34} width={180} height={200} rx={6} fill={CAL.card} stroke={CAL.axis} strokeWidth={2.4} />
      <Cuerda d="M240,6 V34" width={3} />
      <Bloque p={[240, 233]} w={70} h={50} />
      <Fuerza p={[228, 208]} v={[0, 70]} color={FZ.P} label="P" off={[-18, 0]} />
      <Fuerza p={[252, 208]} v={[0, -n]} color={FZ.N} label="N" off={[20, 12]} />
      {beat > 0 && <Fuerza p={[376, beat === 1 ? 160 : 100]} v={[0, beat === 1 ? -64 : 64]} color={FZ.a} label="a" off={[18, 6]} />}
      <T x={240} y={308} size={19} bold color={CAL.muted}>{texto}</T>
    </Lienzo>
  );
}

function RetoFigure({ punta, solved, onChange }: { punta: Cx; solved: boolean; onChange: (z: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad label="Reto: dibujar la tercera fuerza para que el cuerpo tenga la aceleración pedida" centro={[0, 0]} alto={7} ejes={["x", "y"]} interactive>
      {(e) => (
        <>
          <Vector e={e} b={R1.f1} color={FZ.T} width={3} />
          <Rotulo e={e} x={3} y={1} dx={8} dy={-6} anchor="start" size={18} bold color={FZ.T}>F₁</Rotulo>
          <Vector e={e} b={R1.f2} color={FZ.T} width={3} />
          <Rotulo e={e} x={1} y={-3} dx={12} dy={4} anchor="start" size={18} bold color={FZ.T}>F₂</Rotulo>
          <Vector e={e} b={punta} color={color} width={3.2} />
          <Rotulo e={e} x={punta[0]} y={punta[1]} dx={punta[0] < 0 ? -16 : 16} dy={-10} size={18} bold color={color}>F₃</Rotulo>
          <Punto e={e} x={0} y={0} color={CAL.ink} r={6} />
          <ArrastreRejilla e={e} z={punta} label={`Punta de la fuerza: (${punta[0]}; ${punta[1]})`} min={R1.min} max={R1.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function B01Newton() {
  const [state, setState] = useNotebookState("myt2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.punta) : null;
  return (
    <Leccion
      id="myt2-01"
      title="Leyes de Newton y diagrama de cuerpo libre"
      level={LEVEL}
      dudas={B01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las tres leyes de Newton",
          eyebrow: "qué relación hay entre fuerza y movimiento",
          textos: [
            <>
              <p><strong>Primera ley.</strong> Si la suma de las fuerzas es nula, la partícula sigue en reposo o con velocidad constante, vista desde un sistema de referencia inercial.</p>
            </>,
            <>
              <p><strong>Segunda ley.</strong> La fuerza neta es lo que cambia la cantidad de movimiento, <M tex="\vec p = m\vec v" />. Con masa constante:</p>
              <Formula tex={String.raw`\sum \vec F = \frac{d\vec p}{dt} = m\,\vec a`} />
            </>,
            <>
              <p><strong>Tercera ley.</strong> Si un cuerpo ejerce una fuerza sobre otro, recibe de él otra igual y de sentido contrario.</p>
              <Note tone="red">Acción y reacción actúan sobre cuerpos distintos, así que nunca se anulan entre sí.</Note>
            </>,
          ],
          figura: (beat) => <LeyesFigure beat={beat} />,
        },
        {
          titulo: "Diagrama de cuerpo libre",
          eyebrow: "el cuerpo solo, con todo lo que tira o empuja",
          textos: [
            <p key="a">Se elige <strong>un cuerpo</strong> y se separa de todo lo que lo toca: el suelo, la cuerda, otros bloques.</p>,
            <p key="b">Cada contacto se sustituye por la fuerza que ejerce sobre él. El suelo empuja en perpendicular, con la <strong>normal</strong>; la cuerda solo tira, con la <strong>tensión</strong>. Se añade el peso, <M tex="P = mg" />.</p>,
            <>
              <p>Si la superficie es rugosa, hay además una fuerza paralela a ella: el <strong>rozamiento</strong>.</p>
              <Note tone="blue">Cada fuerza del diagrama tiene que venir de otro cuerpo. «ma» no es una fuerza: no se dibuja.</Note>
            </>,
          ],
          figura: (beat) => <CuerpoLibreFigure beat={beat} />,
        },
        {
          titulo: "La normal no siempre es el peso",
          eyebrow: "se despeja, no se supone",
          textos: [
            <>
              <p>La normal vale lo que haga falta para que el cuerpo no atraviese la superficie. En un ascensor parado, compensa el peso:</p>
              <Formula tex={String.raw`N = mg`} />
            </>,
            <>
              <p>Si el ascensor acelera hacia arriba, la normal tiene que ser mayor:</p>
              <Formula tex={String.raw`N - mg = ma \Rightarrow N = m(g + a)`} />
            </>,
            <>
              <p>Si acelera hacia abajo, es menor: <M tex="N = m(g - a)" />. En caída libre se anula.</p>
              <Note tone="blue">Lo que marca una báscula es la normal, no el peso.</Note>
            </>,
          ],
          figura: (beat) => <AscensorFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un problema de fuerzas",
        lead: <>Se conocen las masas y algunas fuerzas, y se pide la aceleración o una fuerza de contacto.</>,
        caption: "Es el mismo proceso para todo el tema; cambian las fuerzas.",
        steps: [
          { tex: String.raw`P = mg,\ N,\ T,\ F_r`, reason: "Se dibuja el cuerpo solo con todas las fuerzas que actúan sobre él." },
          { tex: String.raw`\vec F = (F\cos\alpha;\ F\,\mathrm{sen}\,\alpha)`, reason: "Se elige un eje en la dirección de la aceleración y otro perpendicular, y se descomponen las fuerzas." },
          { tex: String.raw`\sum F_x = m a_x,\quad \sum F_y = m a_y`, reason: "Se aplica la segunda ley en cada eje. Si en uno no hay movimiento, la suma es cero." },
          { tex: String.raw`a_x = \frac{\sum F_x}{m}`, reason: "Del eje perpendicular, en el que la suma es cero, sale la normal; del otro, la aceleración." },
        ],
      }}
      reto={{
        titulo: "Reto: la fuerza que falta",
        lead: <>Sobre un cuerpo de 2 kg actúan <M tex="\vec F_1" />, <M tex="\vec F_2" /> y una tercera fuerza. Dibújala para que la aceleración sea <M tex="\vec a = (1;\ 0)" /> m/s².</>,
        caption: "Arrastra la punta de F₃. Cada cuadro vale 1 N.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure punta={state.punta} solved={result?.ok === true} onChange={(punta) => setState({ punta, checked: false })} />,
      }}
    />
  );
}
