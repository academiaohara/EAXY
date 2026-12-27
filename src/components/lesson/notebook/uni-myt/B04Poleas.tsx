"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Bloque, Cuerda, FZ, Fuerza, Linea, Polea, Superficie } from "./escenas";
import { B04_DOUBTS } from "./tema2-dudas";
import { LEVEL, R4, checkR4 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 4. Cuerdas y poleas, fijas y móviles. */

type State = { sube: number; checked: boolean };
const INITIAL: State = { sube: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sube: enRango(s.sube, R4.min, R4.max, R4.step) ? s.sube : R4.initial, checked: s.checked === true };
};

function AtwoodFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos masas unidas por una cuerda que pasa por una polea fija">
      <Superficie x1={150} y1={20} x2={330} y2={20} lado={-1} />
      <Linea a={[240, 20]} b={[240, 62]} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d="M204,170 V62 A36,36 0 0 1 276,62 V200" />
      <Polea x={240} y={62} r={35} />
      <Bloque p={[204, 210]} w={50} h={40} label="m₁" />
      <Bloque p={[276, 254]} w={62} h={54} label="m₂" />
      {beat === 0 && (
        <>
          <Fuerza p={[140, 206]} v={[0, -60]} color={FZ.a} label="a" off={[-14, 8]} />
          <Fuerza p={[344, 190]} v={[0, 60]} color={FZ.a} label="a" off={[14, 0]} />
        </>
      )}
      {beat >= 1 && (
        <>
          <Fuerza p={[204, 170]} v={[0, -56]} color={FZ.T} label="T" off={[-16, 8]} />
          <Fuerza p={[276, 200]} v={[0, -56]} color={FZ.T} label="T" off={[16, 8]} />
          <Fuerza p={[204, 210]} v={[0, 56]} color={FZ.P} label="m₁g" off={[-26, 4]} />
          <Fuerza p={[276, 254]} v={[0, 50]} color={FZ.P} label="m₂g" off={[28, 6]} />
        </>
      )}
    </Lienzo>
  );
}

/** Techo, tramo fijo en x = 130, polea móvil en (164; ym), polea fija en (232; 66) y B en x = 266. */
function Movil({ ym, yb }: { ym: number; yb: number }) {
  return (
    <>
      <Superficie x1={100} y1={18} x2={310} y2={18} lado={-1} />
      <Linea a={[232, 18]} b={[232, 66]} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d={`M130,18 V${ym} A34,34 0 0 0 198,${ym} V66 A34,34 0 0 1 266,66 V${yb}`} />
      <Polea x={232} y={66} r={33} />
      <Polea x={164} y={ym} r={33} />
      <Linea a={[164, ym]} b={[164, ym + 50]} color="#7c5c3b" dashed={false} width={2} />
    </>
  );
}

function MovilFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Polea móvil: la sujetan dos tramos de la misma cuerda">
      <Movil ym={170} yb={200} />
      <Bloque p={[164, 262]} w={64} h={44} label="A" />
      <Bloque p={[266, 240]} w={44} h={40} label="B" />
      {beat === 0 && (
        <>
          <Fuerza p={[130, 160]} v={[0, -62]} color={FZ.T} label="T" off={[-16, 8]} />
          <Fuerza p={[198, 160]} v={[0, -62]} color={FZ.T} label="T" off={[-16, 26]} />
          <Fuerza p={[164, 262]} v={[0, 48]} color={FZ.P} label="P" off={[18, 0]} />
        </>
      )}
      {beat >= 1 && (
        <>
          <Fuerza p={[100, 262]} v={[0, -44]} color={FZ.a} label="a" off={[-14, 10]} />
          <Fuerza p={[312, 176]} v={[0, 88]} color={FZ.a} label="2a" off={[20, 0]} />
        </>
      )}
      <T x={400} y={60} size={18} bold color={CAL.muted}>polea fija</T>
      <T x={56} y={176} size={18} bold color={CAL.muted}>móvil</T>
    </Lienzo>
  );
}

function EnlazadosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un bloque sobre una mesa unido por una cuerda a otro que cuelga">
      <rect x={40} y={170} width={280} height={130} fill="#e2e8f0" />
      <Superficie x1={40} y1={170} x2={320} y2={170} />
      <Cuerda d="M176,148 H338 A22,22 0 0 1 360,170 V212" />
      <Linea a={[320, 178]} b={[338, 170]} color={CAL.ink} dashed={false} width={3} />
      <Polea x={338} y={170} r={21} />
      <Bloque p={[138, 170]} w={76} h={46} label="m₁" />
      <Bloque p={[360, 258]} w={56} h={46} label="m₂" />
      {beat === 0 ? (
        <>
          <Fuerza p={[176, 148]} v={[64, 0]} color={FZ.T} label="T" off={[0, -12]} />
          <Fuerza p={[360, 212]} v={[0, -34]} color={FZ.T} label="T" off={[18, 14]} />
          <Fuerza p={[360, 258]} v={[0, 50]} color={FZ.P} label="m₂g" off={[30, 0]} />
          <Fuerza p={[100, 164]} v={[-52, 0]} color={FZ.R} label="F_r" off={[4, -14]} />
        </>
      ) : (
        <>
          <Fuerza p={[110, 100]} v={[80, 0]} color={FZ.a} label="a" off={[16, 6]} />
          <Fuerza p={[420, 200]} v={[0, 64]} color={FZ.a} label="a" off={[16, 0]} />
        </>
      )}
    </Lienzo>
  );
}

const U = 22;
const YM = 200;

function RetoFigure({ sube, solved, onChange }: { sube: number; solved: boolean; onChange: (v: number) => void }) {
  const ym = YM - sube * U;
  const yb = 116 + R4.baja * U;
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: llevar la carga A a la posición en la que queda cuando B baja 4 metros" interactive>
      {Array.from({ length: 11 }, (_, k) => (
        <line key={k} x1={40} y1={72 + k * U} x2={440} y2={72 + k * U} stroke={CAL.grid} strokeWidth={1} />
      ))}
      <Bloque p={[164, YM + 84]} w={64} h={34} dashed color={CAL.muted} />
      <Bloque p={[266, 116 + 36]} w={44} h={36} dashed color={CAL.muted} />
      <Movil ym={ym} yb={yb} />
      <Bloque p={[164, ym + 84]} w={64} h={34} label="A" color={color} />
      <Bloque p={[266, yb + 36]} w={44} h={36} label="B" />
      <Fuerza p={[322, 134]} v={[0, R4.baja * U]} color={FZ.a} label="baja 4 m" off={[12, -36]} anchor="start" />
      <DraggablePoint
        x={118}
        y={ym + 67}
        label={`A sube ${sube} m`}
        color={color}
        step={U}
        hitArea={{ x: 118, y: ym + 50, width: 80, height: 34 }}
        onMove={(_, my) => {
          const next = Math.min(R4.max, Math.max(R4.min, Math.round((YM + 67 - my) / U)));
          if (next !== sube) onChange(next === 0 ? 0 : next);
        }}
      />
    </Lienzo>
  );
}

export default function B04Poleas() {
  const [state, setState] = useNotebookState("myt2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.sube) : null;
  return (
    <Leccion
      id="myt2-04"
      title="Cuerdas y poleas"
      level={LEVEL}
      dudas={B04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Polea fija",
          eyebrow: "cambia la dirección, no el valor",
          textos: [
            <p key="a">Una cuerda <strong>inextensible</strong> obliga a los dos cuerpos a recorrer lo mismo en el mismo tiempo: tienen la misma velocidad y la misma aceleración en módulo.</p>,
            <>
              <p>Si la cuerda y la polea no tienen masa y no hay rozamiento en el eje, la <strong>tensión es la misma</strong> a los dos lados:</p>
              <Formula tex={String.raw`m_2 g - T = m_2 a`} />
              <Formula tex={String.raw`T - m_1 g = m_1 a`} />
              <Note tone="red">La tensión no es el peso de lo que cuelga. Solo coincide si el sistema no acelera.</Note>
            </>,
          ],
          figura: (beat) => <AtwoodFigure beat={beat} />,
        },
        {
          titulo: "Polea móvil",
          eyebrow: "la mitad de fuerza, la mitad de recorrido",
          textos: [
            <>
              <p>La polea que cuelga está sujeta por <strong>dos tramos</strong> de la misma cuerda. Como no tiene masa, las fuerzas sobre ella se compensan:</p>
              <Formula tex={String.raw`T_A = 2T`} />
            </>,
            <>
              <p>Si B baja una distancia, esa cuerda se reparte entre los dos tramos y A solo sube la mitad. Lo mismo pasa con las aceleraciones:</p>
              <Formula tex={String.raw`a_B = 2 a_A`} />
              <Note tone="blue">Con más poleas se hace igual: cuenta los tramos que sujetan la carga.</Note>
            </>,
          ],
          figura: (beat) => <MovilFigure beat={beat} />,
        },
        {
          titulo: "Bloques enlazados",
          eyebrow: "uno por uno o todo a la vez",
          textos: [
            <>
              <p>Se escribe la segunda ley de <strong>cada bloque</strong>, con el sentido positivo en el que se mueve cada uno:</p>
              <Formula tex={String.raw`T - F_r = m_1 a`} />
              <Formula tex={String.raw`m_2 g - T = m_2 a`} />
            </>,
            <>
              <p>Al sumarlas desaparece la tensión, que es interna. Es como tratar los dos bloques como uno solo:</p>
              <Formula tex={String.raw`a = \frac{m_2 g - F_r}{m_1 + m_2}`} />
              <p>Con la aceleración, la tensión sale de cualquiera de las dos ecuaciones.</p>
            </>,
          ],
          figura: (beat) => <EnlazadosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: sistemas con poleas",
        lead: <>Se conocen las masas, los ángulos y los coeficientes, y se piden la aceleración y la tensión.</>,
        caption: "Vale para poleas ideales. Si la polea tiene masa, la tensión cambia de un lado a otro (Tema 4).",
        steps: [
          { tex: String.raw`F_{\text{a favor}} > F_{\text{en contra}}`, reason: "Se decide el sentido del movimiento y se toma como positivo en todos los cuerpos. Si a sale negativa sin rozamiento, era el contrario." },
          { tex: String.raw`a_1 = a_2 \quad \text{o} \quad a_B = 2a_A`, reason: "Relación entre aceleraciones: iguales con poleas fijas; la mitad para lo que cuelga de una móvil." },
          { tex: String.raw`\sum F_1 = m_1 a_1,\quad \sum F_2 = m_2 a_2`, reason: "Un diagrama y una ecuación por cuerpo, a lo largo de la cuerda." },
          { tex: String.raw`a \Rightarrow T`, reason: "Se suman las ecuaciones para quitar la tensión y se sustituye después en una de ellas." },
        ],
      }}
      reto={{
        titulo: "Reto: sigue la cuerda",
        lead: <>B ha bajado <strong>4 m</strong> desde la posición de trazos. Lleva la carga A a la posición en la que ha quedado.</>,
        caption: "Arrastra A en vertical. Cada raya es 1 m y la cuerda no se estira.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure sube={state.sube} solved={result?.ok === true} onChange={(sube) => setState({ sube, checked: false })} />,
      }}
    />
  );
}
