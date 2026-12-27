"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Carga, PuntoCampo, mapa } from "./campo";
import { OYE } from "./capas";
import { LEVEL, R2, checkR2 } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R2.min, R2.max) ? s.x! : INITIAL.x, checked: s.checked === true };
};

function CurvaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Potencial de una carga frente a la distancia: positivo o negativo" vista={{ xMin: -0.5, xMax: 8, yMin: -3.4, yMax: 3.4 }} xLabel="r" yLabel="V" xMarcas={[]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <Curva e={e} f={(r) => 2.4 / r} from={0.75} to={8} color={OYE.mas} width={3.5} />
          <Rotulo e={e} x={1.6} y={2.2} size={18} bold color={OYE.mas}>carga +</Rotulo>
          {beat >= 1 && <Curva e={e} f={(r) => -2.4 / r} from={0.75} to={8} color={OYE.menos} width={3.5} />}
          {beat >= 1 && <Rotulo e={e} x={1.6} y={-2.4} size={18} bold color={OYE.menos}>carga −</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function TrabajoFigure({ beat }: { beat: number }) {
  const m = mapa(90, 170, 60);
  return (
    <Lienzo label="Trabajo del campo al llevar una carga de A a B por dos caminos">
      <Carga x={m.X(0)} y={m.Y(0)} signo={1} texto="Q" dy={32} r={15} />
      <path d="M 210 170 C 250 90 330 90 390 170" fill="none" stroke={CAL.p} strokeWidth={3} />
      {beat >= 1 && <path d="M 210 170 C 240 260 360 250 390 170" fill="none" stroke={CAL.p} strokeWidth={3} strokeDasharray="8 6" />}
      <PuntoCampo x={210} y={170} nombre="A" dx={-6} dy={28} />
      <PuntoCampo x={390} y={170} nombre="B" dx={14} dy={28} />
      <T x={300} y={84} size={20} bold color={CAL.p}>q</T>
      {beat >= 1 && <T x={300} y={282} size={18} color={CAL.muted}>mismo trabajo por los dos</T>}
    </Lienzo>
  );
}

function CeroFigure({ beat }: { beat: number }) {
  const m = mapa(240, 160, 90);
  return (
    <Lienzo label="Entre dos cargas opuestas, en el punto medio V es cero pero E no">
      <line x1={50} y1={160} x2={430} y2={160} stroke={CAL.axis} strokeWidth={1.4} />
      <Carga x={m.X(-2)} y={m.Y(0)} signo={1} texto="+q" dy={-30} r={14} />
      <Carga x={m.X(2)} y={m.Y(0)} signo={-1} texto="−q" dy={-30} r={14} />
      <PuntoCampo x={240} y={160} dx={0} dy={30} />
      <T x={240} y={232} size={22} bold color={CAL.f}>V = 0</T>
      {beat >= 1 && (
        <>
          <path d="M 240 160 H 330" stroke={OYE.E} strokeWidth={5.5} />
          <path d="M 342 160 l -16 -8 v 16 z" fill={OYE.E} />
          <T x={290} y={142} size={20} bold color={OYE.E}>E ≠ 0</T>
        </>
      )}
    </Lienzo>
  );
}

export default function A02Potencial() {
  const [state, setState] = useNotebookState("oye1-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.x) : null;
  return (
    <Leccion
      id="oye1-02"
      title="Potencial y trabajo"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El potencial es un número",
          eyebrow: "se suma sin vectores",
          textos: [
            <Fragment key={0}>
              <p>Cada carga aporta a un punto un potencial, con V = 0 muy lejos.</p>
              <Formula tex={String.raw`V = k\,\dfrac{q}{r}`} />
              <p>Ahora el <strong>signo</strong> de q sí entra en la fórmula.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Con varias cargas, se suman los números:</p>
              <Formula tex={String.raw`V = k \sum \dfrac{q_i}{r_i}`} />
            </Fragment>,
          ],
          figura: (beat) => <CurvaFigure beat={beat} />,
        },
        {
          titulo: "El trabajo del campo",
          eyebrow: "de A a B",
          textos: [
            <Fragment key={0}>
              <p>Al llevar una carga q de A a B, el campo hace este trabajo:</p>
              <Formula tex={String.raw`W_{AB} = q\,(V_A - V_B)`} />
            </Fragment>,
            <Fragment key={1}>
              <p>No depende del camino, solo de dónde se empieza y dónde se acaba.</p>
              <Note tone="red">El agente exterior que mueve la carga sin acelerarla hace el trabajo opuesto.</Note>
            </Fragment>,
          ],
          figura: (beat) => <TrabajoFigure beat={beat} />,
        },
        {
          titulo: "V = 0 no es E = 0",
          eyebrow: "no confundirlos",
          textos: [
            <p key={0}>En el punto medio entre +q y −q los dos potenciales se cancelan.</p>,
            <p key={1}>Pero los dos campos apuntan hacia la carga negativa y se suman.</p>,
          ],
          figura: (beat) => <CeroFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: potencial y trabajo",
        lead: <>Se conocen las cargas y sus posiciones. Se piden el potencial en uno o dos puntos y el trabajo al mover otra carga.</>,
        caption: "Mira siempre quién hace el trabajo: el campo o un agente exterior.",
        steps: [
          { tex: String.raw`r_i = \sqrt{\Delta x^2 + \Delta y^2}`, reason: "La distancia de cada carga al punto." },
          { tex: String.raw`V_A = k \sum \dfrac{q_i}{r_i}`, reason: "Con el signo de cada carga. Igual para B." },
          { tex: String.raw`W_{AB} = q\,(V_A - V_B)`, reason: "Trabajo del campo; q con su signo." },
          { tex: String.raw`W_{ext} = -W_{AB}`, reason: "Trabajo exterior, si no cambia la velocidad." },
        ],
      }}
      reto={{
        titulo: "Reto: el punto de potencial cero",
        lead: <>Hay una carga <strong>+3q</strong> en x = −4 y otra <strong>−q</strong> en x = 4. Lleva P al punto entre ellas donde V = 0.</>,
        caption: "Arrastra P por el eje.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: punto de potencial nulo entre dos cargas"
            interactive
            vista={{ xMin: -5, xMax: 5, yMin: -3, yMax: 3 }}
            xLabel="x"
            sinCuadricula
            xMarcas={[-4, -2, 2, 4].map((v) => ({ v, label: String(v).replace("-", "−") }))}
            yMarcas={[]}
            overlay={(e) => (
              <ArrastreX e={e} x={state.x} f={() => 0} min={R2.min} max={R2.max} paso={1} color={result?.ok ? CAL.ok : CAL.p} label={`Punto P en x ${state.x}`} onChange={(x) => setState({ x, checked: false })} />
            )}
          >
            {(e) => (
              <>
                <Segmento e={e} a={[-4, 0]} b={[4, 0]} color={CAL.ink} width={2} />
                <Punto e={e} x={-4} y={0} color={OYE.mas} r={13} />
                <Punto e={e} x={4} y={0} color={OYE.menos} r={13} />
                <Rotulo e={e} x={-4} y={0.7} size={19} bold color={OYE.mas}>+3q</Rotulo>
                <Rotulo e={e} x={4} y={0.7} size={19} bold color={OYE.menos}>−q</Rotulo>
                <Rotulo e={e} x={state.x} y={0.7} size={19} bold>P</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
