"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { AreaEntre, ArrastreY, Grafica, Horizontal, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Coche, Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, Superficie } from "./escenas";
import { CotaPx } from "./energia";
import { C04_DOUBTS } from "./tema3-dudas";
import { LEVEL, R4, checkR4 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 4. Teorema de la energía cinética. */

type State = { F: number; checked: boolean };
const INITIAL: State = { F: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { F: enRango(s.F, R4.min, R4.max, R4.step) ? s.F : R4.initial, checked: s.checked === true };
};

function TeoremaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un bloque pasa por A con velocidad v_A y llega a B con más velocidad tras empujarlo una fuerza">
      <Superficie x1={30} y1={210} x2={450} y2={210} />
      <Bloque p={[90, 210]} w={60} h={46} label="m" />
      <Bloque p={[340, 210]} w={60} h={46} label="m" />
      <Fuerza p={[90, 134]} v={[40, 0]} color={CAL.p} label="v_A" off={[20, 6]} />
      <Fuerza p={[340, 134]} v={[82, 0]} color={CAL.p} label="v_B" off={[20, 6]} />
      <Fuerza p={[120, 187]} v={[76, 0]} color={FZ.T} label="F" off={[14, 6]} />
      <T x={90} y={246} size={19} bold>A</T>
      <T x={340} y={246} size={19} bold>B</T>
      {beat >= 1 && <T x={240} y={288} size={20} bold color={CAL.f}>W_total = E_cB − E_cA</T>}
    </Lienzo>
  );
}

function TotalFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Fuerzas sobre una caja que se arrastra: trabajan la que empuja y el rozamiento">
      <Superficie x1={30} y1={220} x2={450} y2={220} />
      <Bloque p={[240, 220]} w={100} h={70} />
      <Fuerza p={[290, 185]} v={[108, 0]} color={FZ.T} label="F" off={[16, 6]} />
      <Fuerza p={[190, 212]} v={[-66, 0]} color={FZ.R} label="F_r" off={[-18, 4]} />
      <Fuerza p={[232, 150]} v={[0, -86]} color={beat ? CAL.muted : FZ.N} label="N" off={[-18, 8]} />
      <Fuerza p={[248, 185]} v={[0, 86]} color={beat ? CAL.muted : FZ.P} label="P" off={[18, 4]} />
      {beat >= 1 && <T x={366} y={74} size={18} bold color={CAL.muted}>N y P no trabajan</T>}
    </Lienzo>
  );
}

function FrenadaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Distancia de frenado de un coche: con el doble de velocidad es cuatro veces mayor">
      <Superficie x1={20} y1={130} x2={460} y2={130} />
      <Coche x={96} y={130} />
      <Fuerza p={[104, 104]} v={[40, 0]} color={CAL.p} label="v" off={[14, 6]} />
      <CotaPx a={[96, 152]} b={[176, 152]} label="d" />
      {beat >= 1 && (
        <>
          <Superficie x1={20} y1={260} x2={460} y2={260} />
          <Coche x={96} y={260} />
          <Fuerza p={[104, 234]} v={[80, 0]} color={CAL.p} label="2v" off={[18, 6]} />
          <CotaPx a={[96, 282]} b={[416, 282]} label="4d" />
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ F, solved, onChange }: { F: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica label="Reto: fuerza del segundo tramo para que el bloque se pare en x = 6 m" vista={{ xMin: -0.4, xMax: 7, yMin: -8.6, yMax: 9 }} xLabel="x (m)" yLabel="F (N)" xMarcas={[2, 4, 6].map((v) => ({ v, label: String(v) }))} yMarcas={[-8, -6, -4, -2, 2, 4, 6, 8].map((v) => ({ v, label: String(v).replace("-", "−") }))} interactive>
      {(e) => (
        <>
          <AreaEntre e={e} f={() => R4.F1} a={0} b={R4.x1} color={CAL.f} opacity={0.24} />
          <Segmento e={e} a={[0, R4.F1]} b={[R4.x1, R4.F1]} color={CAL.f} width={3} />
          <Rotulo e={e} x={1} y={2.6} size={18} bold color={CAL.f}>6 N</Rotulo>
          {F !== 0 && <AreaEntre e={e} f={() => F} a={R4.x1} b={R4.x2} color={color} opacity={0.2} />}
          <Segmento e={e} a={[R4.x1, F]} b={[R4.x2, F]} color={color} width={3} />
          <Horizontal e={e} y={0} color={CAL.axis} dashed={false} />
          <Rotulo e={e} x={5.2} y={F} dy={F >= 0 ? -10 : 22} size={18} bold color={color}>{`${String(F).replace("-", "−")} N`}</Rotulo>
          <ArrastreY e={e} x={4} y={F} min={R4.min} max={R4.max} paso={R4.step} color={color} label={`Fuerza del segundo tramo: ${String(F).replace("-", "−")} N`} onChange={(v) => onChange(v || 0)} />
        </>
      )}
    </Grafica>
  );
}

export default function C04Cinetica() {
  const [state, setState] = useNotebookState("myt3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.F) : null;
  return (
    <Leccion
      id="myt3-04"
      title="Teorema de la energía cinética"
      level={LEVEL}
      dudas={C04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De la segunda ley a la energía",
          eyebrow: "el trabajo cambia la velocidad",
          textos: [
            <>
              <p>Se sustituye <M tex="F = m\,dv/dt" /> en el trabajo de la fuerza total y se usa que <M tex="dx = v\,dt" />:</p>
              <Formula tex={String.raw`W = \int_A^B m\,v\,dv`} />
            </>,
            <>
              <p>Al integrar aparece la <strong>energía cinética</strong>:</p>
              <Formula tex={String.raw`E_c = \tfrac12 mv^2`} />
              <Formula tex={String.raw`W_{\text{total}} = E_{cB} - E_{cA}`} />
              <Note tone="blue">Vale siempre, también con rozamiento.</Note>
            </>,
          ],
          figura: (beat) => <TeoremaFigure beat={beat} />,
        },
        {
          titulo: "El trabajo total",
          eyebrow: "la suma de todas las fuerzas",
          textos: [
            <p key="a">En el teorema entra el trabajo de <strong>todas</strong> las fuerzas, cada uno con su signo.</p>,
            <>
              <p>Al arrastrar una caja por un suelo horizontal solo quedan dos:</p>
              <Formula tex={String.raw`F d - F_r d = \tfrac12 mv_B^2 - \tfrac12 mv_A^2`} />
              <Note tone="red">A velocidad constante el trabajo total es nulo, aunque cada fuerza sí trabaje.</Note>
            </>,
          ],
          figura: (beat) => <TotalFigure beat={beat} />,
        },
        {
          titulo: "Para qué sirve",
          eyebrow: "velocidad y distancia sin el tiempo",
          textos: [
            <>
              <p>Relaciona velocidad y distancia sin pasar por la aceleración ni por el tiempo. En una frenada en horizontal con las ruedas bloqueadas:</p>
              <Formula tex={String.raw`-\mu mg\,d = 0 - \tfrac12 mv^2`} />
              <Formula tex={String.raw`d = \frac{v^2}{2\mu g}`} />
            </>,
            <p key="b">La energía cinética va con el <strong>cuadrado</strong> de la velocidad: al doble de velocidad, cuatro veces más distancia.</p>,
          ],
          figura: (beat) => <FrenadaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: trabajo y velocidad",
        lead: <>Se conocen las fuerzas y el recorrido y se pide una velocidad; o al revés, una fuerza o una distancia.</>,
        caption: "Si se pide un tiempo o una aceleración, hay que ir a la segunda ley.",
        steps: [
          { tex: String.raw`A,\ B`, reason: "Se eligen los dos puntos: uno del que se sabe la velocidad y otro en el que se pide." },
          { tex: String.raw`W_1,\ W_2,\ \dots`, reason: "Se halla el trabajo de cada fuerza entre A y B, con su signo." },
          { tex: String.raw`\sum W = \tfrac12 mv_B^2 - \tfrac12 mv_A^2`, reason: "La suma es lo que cambia la energía cinética: final menos inicial." },
          { tex: String.raw`v_B = \sqrt{v_A^2 + \frac{2\sum W}{m}}`, reason: "Se despeja lo que se pide. Si lo de dentro sale negativo, el cuerpo no llega a B." },
        ],
      }}
      reto={{
        titulo: "Reto: que se pare en 6 metros",
        lead: <>Un bloque de <strong>2 kg</strong> pasa por x = 0 a <strong>2 m/s</strong>. Hasta x = 2 m la fuerza total es de 6 N. ¿Cuánto tiene que valer desde ahí para que se pare en <strong>x = 6 m</strong>?</>,
        caption: "Arrastra la fuerza del segundo tramo (de 1 en 1 N).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure F={state.F} solved={result?.ok === true} onChange={(F) => setState({ F, checked: false })} />,
      }}
    />
  );
}
