"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Altavoz, Cota, Oyente } from "./onda";
import { LEVEL, R6, checkR6 } from "./tema7";
import { G06_DOUBTS } from "./tema7-dudas";

function EsferaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un foco reparte su potencia sobre esferas cada vez más grandes">
      <circle cx={130} cy={160} r={8} fill={CAL.ink} />
      <circle cx={130} cy={160} r={60} fill="none" stroke={CAL.f} strokeWidth={2.5} />
      <FlechaPx x1={130} y1={160} x2={172} y2={118} color={CAL.f} width={2} />
      <T x={130} y={190} size={17} bold>foco P</T>
      <T x={142} y={92} size={18} bold color={CAL.f}>r</T>
      {beat >= 1 && (
        <>
          <circle cx={130} cy={160} r={140} fill="none" stroke={CAL.g} strokeWidth={2.5} />
          <T x={290} y={90} size={18} bold color={CAL.g} anchor="start">el doble de radio,</T>
          <T x={290} y={116} size={18} bold color={CAL.g} anchor="start">cuatro veces el área</T>
        </>
      )}
    </Lienzo>
  );
}

function EscalaFigure({ beat }: { beat: number }) {
  const filas = [["10⁻¹²", "0 dB"], ["10⁻¹¹", "10 dB"], ["10⁻¹⁰", "20 dB"], ["10⁻⁶", "60 dB"], ["1", "120 dB"]];
  return (
    <Lienzo label="Escala de intensidades y su nivel en decibelios">
      <T x={130} y={40} size={18} bold color={CAL.f}>I (W/m²)</T>
      {beat >= 1 && <T x={350} y={40} size={18} bold color={CAL.p}>β</T>}
      {filas.map(([i, b], k) => (
        <g key={i}>
          <T x={130} y={85 + 48 * k} size={20} bold>{i}</T>
          {beat >= 1 && (
            <>
              <FlechaPx x1={200} y1={79 + 48 * k} x2={285} y2={79 + 48 * k} color={CAL.muted} width={1.8} />
              <T x={350} y={85 + 48 * k} size={20} bold color={CAL.p}>{b}</T>
            </>
          )}
        </g>
      ))}
    </Lienzo>
  );
}

function VariosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos focos iguales: se suman las intensidades">
      <Altavoz x={80} y={beat ? 100 : 160} s={1.5} />
      {beat >= 1 && <Altavoz x={80} y={220} s={1.5} />}
      <Oyente x={370} y={160} />
      <FlechaPx x1={118} y1={beat ? 108 : 160} x2={345} y2={beat ? 145 : 160} color={CAL.f} width={3} />
      {beat >= 1 && <FlechaPx x1={118} y1={212} x2={345} y2={175} color={CAL.f} width={3} />}
      <T x={240} y={beat ? 100 : 140} size={20} bold color={CAL.f}>I</T>
      {beat >= 1 && <T x={240} y={232} size={20} bold color={CAL.f}>I</T>}
      <T x={370} y={240} size={20} bold color={CAL.p}>{beat ? "2I ; β + 3 dB" : "I ; β"}</T>
    </Lienzo>
  );
}

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: enRango(s.r, R6.min, R6.max, R6.paso) ? s.r : R6.inicial, checked: s.checked === true };
};
const px = (r: number) => q(50 + 6.6 * r);

export default function G06Sonido() {
  const [state, setState] = useNotebookState("oye7-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.r) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye7-06"
      title="Intensidad y decibelios"
      level={LEVEL}
      dudas={G06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La potencia se reparte", eyebrow: "foco puntual",
          textos: [
            <p key="a">Un foco puntual emite la misma potencia en todas direcciones.</p>,
            <Fragment key="b">
              <p>La intensidad es la potencia por metro cuadrado de esfera:</p>
              <Formula tex={String.raw`I = \dfrac{P}{4\pi r^2}`} />
            </Fragment>,
          ],
          figura: (beat) => <EsferaFigure beat={beat} />,
        },
        {
          titulo: "Decibelios", eyebrow: "nivel de intensidad",
          textos: [
            <p key="a">El oído cubre intensidades que van de 10⁻¹² a 1 W/m².</p>,
            <Fragment key="b">
              <p>Por eso se usa una escala logarítmica:</p>
              <Formula tex={String.raw`\beta = 10\,\log\dfrac{I}{I_0} ; \quad I_0 = 10^{-12}\,\text{W/m}^2`} />
              <p>Multiplicar I por 10 suma 10 dB.</p>
            </Fragment>,
          ],
          figura: (beat) => <EscalaFigure beat={beat} />,
        },
        {
          titulo: "Varios focos", eyebrow: "qué se suma",
          textos: [
            <p key="a">Un altavoz produce una intensidad I en el oyente.</p>,
            <Fragment key="b">
              <p>Con dos iguales llega 2I, y el nivel sube 10 log 2 ≈ 3 dB.</p>
              <Note tone="red">Se suman intensidades, nunca decibelios.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VariosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: nivel, potencia y distancia",
        lead: "Todo pasa por la intensidad: de β a I, de I a potencia o distancia.",
        caption: "Para N focos, multiplica la potencia por N antes del logaritmo.",
        steps: [
          { tex: String.raw`I = I_0\,10^{\beta/10}`, reason: "Del nivel a la intensidad." },
          { tex: String.raw`P = I\,4\pi r^2`, reason: "La potencia del foco no cambia con la distancia." },
          { tex: String.raw`I = \dfrac{N\,P}{4\pi r^2} \quad\text{y}\quad \beta = 10\,\log\dfrac{I}{I_0}`, reason: "Varios focos iguales en el mismo sitio." },
          { tex: String.raw`\beta_1 - \beta_2 = 20\,\log\dfrac{r_2}{r_1}`, reason: "Atajo entre dos distancias al mismo foco." },
        ],
      }}
      reto={{
        titulo: "Reto: 20 dB menos",
        lead: <>A <strong>5 m</strong> de un altavoz el nivel es <strong>80 dB</strong>. Lleva al oyente a donde se oigan <strong>60 dB</strong>.</>,
        caption: "Arrastra el punto bajo el oyente, de 5 en 5 metros.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: distancia a la que el nivel baja a 60 decibelios" interactive>
            <Altavoz x={40} y={170} s={1.3} />
            <line x1={50} y1={230} x2={462} y2={230} stroke={CAL.axis} strokeWidth={2} />
            {[0, 10, 20, 30, 40, 50, 60].map((r) => (
              <g key={r}>
                <line x1={px(r)} y1={224} x2={px(r)} y2={236} stroke={CAL.axis} strokeWidth={1.6} />
                <T x={px(r)} y={260} size={15} color={CAL.muted}>{r}</T>
              </g>
            ))}
            <T x={462} y={286} size={16} color={CAL.muted} anchor="end">distancia (m)</T>
            <path d={`M ${px(R6.r1)} 90 V 102 M ${px(R6.r1)} 138 V 230`} fill="none" stroke={CAL.f} strokeWidth={1.6} strokeDasharray="6 5" />
            <T x={px(R6.r1) + 6} y={86} size={18} bold color={CAL.f} anchor="start">80 dB</T>
            <Oyente x={px(state.r)} y={180} color={color} />
            <Cota x0={px(0)} x1={px(state.r)} y={130} color={color}>{`r = ${state.r} m`}</Cota>
            <DraggablePoint
              x={px(state.r)} y={230} step={33} color={color}
              label={`Oyente a ${state.r} metros`}
              onMove={(mx) => setState({ r: Math.min(R6.max, Math.max(R6.min, Math.round((mx - 50) / 33) * 5)), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
