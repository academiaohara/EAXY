"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Frentes, Oyente, Vehiculo } from "./onda";
import { LEVEL, R7, checkR7 } from "./tema7";
import { G07_DOUBTS } from "./tema7-dudas";

function FrentesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Frentes de onda de un foco quieto y de un foco en movimiento">
      <Frentes x={240} y={165} rel={beat ? 0.5 : 0} />
      <circle cx={240} cy={165} r={8} fill={CAL.bad} />
      {beat >= 1 && (
        <>
          <FlechaPx x1={250} y1={165} x2={310} y2={165} color={CAL.p} width={4} />
          <Oyente x={420} y={165} />
          <Oyente x={40} y={165} />
          <T x={420} y={225} size={18} bold color={CAL.ok}>agudo</T>
          <T x={40} y={225} size={18} bold color={CAL.bad}>grave</T>
        </>
      )}
    </Lienzo>
  );
}

function FormulaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Foco y receptor acercándose">
      <Vehiculo x={90} y={170} texto="foco" color={CAL.bad} />
      <Vehiculo x={390} y={170} texto="oyente" />
      <FlechaPx x1={128} y1={170} x2={188} y2={170} color={CAL.bad} width={4} />
      <T x={158} y={152} size={19} bold color={CAL.bad}>v_F</T>
      <FlechaPx x1={352} y1={170} x2={292} y2={170} color={CAL.f} width={4} />
      <T x={322} y={152} size={19} bold color={CAL.f}>v_R</T>
      <T x={240} y={70} size={20} bold color={CAL.ok}>se acercan: f′ &gt; f</T>
      {beat >= 1 && (
        <>
          <T x={240} y={250} size={18} bold color={CAL.f}>el oyente: arriba, +v_R</T>
          <T x={240} y={280} size={18} bold color={CAL.bad}>el foco: abajo, −v_F</T>
        </>
      )}
    </Lienzo>
  );
}

function SignosFigure({ beat }: { beat: number }) {
  const caso = (y: number, a: number, b: number, texto: string, color: string) => (
    <g>
      <Vehiculo x={90} y={y} texto="F" color={CAL.bad} />
      <Vehiculo x={240} y={y} texto="R" />
      <FlechaPx x1={90 + 36 * a} y1={y} x2={90 + 78 * a} y2={y} color={CAL.bad} width={3} />
      <FlechaPx x1={240 + 36 * b} y1={y} x2={240 + 78 * b} y2={y} color={CAL.f} width={3} />
      <T x={390} y={y + 6} size={19} bold color={color}>{texto}</T>
    </g>
  );
  return (
    <Lienzo label="Dos casos: separarse baja la frecuencia e ir a la par no la cambia">
      {caso(90, -1, 1, "f′ < f", CAL.bad)}
      {beat >= 1 && caso(220, 1, 1, "f′ = f", CAL.muted)}
      {beat >= 1 && <T x={240} y={285} size={17} color={CAL.muted}>misma velocidad y mismo sentido</T>}
    </Lienzo>
  );
}

type State = { vs: number; checked: boolean };
const INITIAL: State = { vs: R7.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { vs: enRango(s.vs, R7.min, R7.max, R7.paso) ? s.vs : R7.inicial, checked: s.checked === true };
};

export default function G07Doppler() {
  const [state, setState] = useNotebookState("oye7-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.vs) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const tip = q(200 + (state.vs / R7.paso) * 20);
  return (
    <Leccion
      id="oye7-07"
      title="Efecto Doppler"
      level={LEVEL}
      dudas={G07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Frentes apretados", eyebrow: "foco en movimiento",
          textos: [
            <p key="a">Un foco quieto emite frentes de onda concéntricos, igual de separados hacia todos los lados.</p>,
            <p key="b">Si el foco avanza, delante se aprietan (más frecuencia) y detrás se separan (menos).</p>,
          ],
          figura: (beat) => <FrentesFigure beat={beat} />,
        },
        {
          titulo: "Una sola fórmula", eyebrow: "criterio de signos",
          textos: [
            <Fragment key="a">
              <p>Con los dos acercándose, la frecuencia recibida sube:</p>
              <Formula tex={String.raw`f' = f\,\dfrac{v + v_R}{v - v_F}`} />
            </Fragment>,
            <p key="b">Si uno se aleja, se cambia solo su signo: el del oyente arriba, el del foco abajo.</p>,
          ],
          figura: (beat) => <FormulaFigure beat={beat} />,
        },
        {
          titulo: "Comprueba el resultado", eyebrow: "antes de despejar",
          textos: [
            <p key="a">Si se separan, f′ tiene que salir menor que f.</p>,
            <Fragment key="b">
              <p>Si van juntos, no hay efecto.</p>
              <Note tone="red">Pasa siempre los km/h a m/s antes de sustituir.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SignosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Doppler",
        lead: "Se conocen dos frecuencias y una velocidad, o dos velocidades y una frecuencia.",
        caption: "v es la velocidad del sonido respecto al aire.",
        steps: [
          { tex: String.raw`f' = f\,\dfrac{v \pm v_R}{v \mp v_F}`, reason: "Signo de arriba si ese móvil se acerca al otro." },
          { tex: String.raw`v_F = \pm\,v\,\left(1 - \dfrac{f}{f'}\right)`, reason: "Foco móvil y oyente quieto: + si se acerca; − si se aleja." },
          { tex: String.raw`v_R = \pm\,v\,\left(\dfrac{f'}{f} - 1\right)`, reason: "Oyente móvil con el foco quieto." },
        ],
      }}
      reto={{
        titulo: "Reto: un 25 % más agudo",
        lead: <>El oyente está quieto y oye <strong>1,25 f</strong>. El sonido va a <strong>340 m/s</strong>. Pon la velocidad del foco.</>,
        caption: "Arrastra la punta de la flecha.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: velocidad del foco para oír una frecuencia mayor" interactive>
            <Frentes x={200} y={150} rel={state.vs / R7.v} />
            <circle cx={200} cy={150} r={9} fill={CAL.bad} />
            <Oyente x={420} y={150} />
            <line x1={80} y1={290} x2={320} y2={290} stroke={CAL.axis} strokeWidth={1.6} />
            {state.vs !== 0 && <FlechaPx x1={200} y1={290} x2={tip} y2={290} color={color} width={5} />}
            <T x={200} y={314} size={15} color={CAL.muted}>0</T>
            <T x={420} y={286} size={19} bold color={color}>{`${String(state.vs).replace("-", "−")} m/s`}</T>
            <DraggablePoint
              x={tip} y={290} step={20} color={color}
              label={`Velocidad del foco: ${state.vs} metros por segundo`}
              onMove={(mx) => setState({ vs: Math.min(R7.max, Math.max(R7.min, Math.round((mx - 200) / 20) * R7.paso)), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
