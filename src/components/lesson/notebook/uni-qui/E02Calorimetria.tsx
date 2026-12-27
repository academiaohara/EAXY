"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { BarraCalor, Cuerpo, Termometro, Vaso } from "../uni-myt/calor";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R2, calores, checkR2 } from "./tema5";
import { Bomba } from "./tema5-piezas";
import { E02_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 2. Calorimetría. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: enRango(s.t, R2.min, R2.max, R2.paso) ? s.t : R2.inicial, checked: s.checked === true };
};

function CalorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Calor que hace falta para calentar un cuerpo">
      <Vaso x={60} y={90} w={130} h={160} />
      <Termometro x={125} y={50} h={170} nivel={beat >= 1 ? 0.75 : 0.3} />
      <FlechaPx x1={125} y1={308} x2={125} y2={258} color={CAL.bad} width={6} />
      <T x={150} y={296} size={20} bold color={CAL.bad} anchor="start">q</T>
      <T x={340} y={110} size={20} bold>m; masa</T>
      <T x={340} y={150} size={20} bold>c; calor específico</T>
      {beat >= 1 && <T x={340} y={200} size={22} bold color={CAL.bad}>ΔT = T_f − T_i</T>}
    </Lienzo>
  );
}

function MezclaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Metal caliente sumergido en agua en un recipiente aislado">
      <Vaso x={160} y={80} w={160} h={190} doble />
      <Cuerpo x={200} y={200} w={80} h={56} fill="#fecaca" color={CAL.bad}>metal</Cuerpo>
      <T x={240} y={140} size={19} bold color={CAL.f}>agua</T>
      {beat >= 1 && (<>
        <FlechaPx x1={240} y1={196} x2={240} y2={158} color={CAL.bad} width={6} />
        <T x={76} y={180} size={18} bold color={CAL.bad}>cede el metal</T>
        <T x={404} y={180} size={18} bold color={CAL.f}>gana el agua</T>
        <T x={240} y={306} size={19} bold>aislado: no se escapa calor</T>
      </>)}
    </Lienzo>
  );
}

function BombaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Bomba calorimétrica">
      <Bomba x={60} y={50} />
      <T x={370} y={90} size={19} bold>volumen constante</T>
      {beat >= 1 && (<>
        <T x={370} y={150} size={20} bold color={CAL.bad}>el agua se calienta</T>
        <T x={370} y={190} size={20} bold>q_cal = C ΔT</T>
      </>)}
      {beat >= 2 && <T x={370} y={240} size={20} bold color={CAL.p}>q_reac = −q_cal</T>}
    </Lienzo>
  );
}

const Y = (t: number) => 280 - ((t - R2.min) / (R2.max - R2.min)) * 240;

export default function E02Calorimetria() {
  const [state, setState] = useNotebookState("qca5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.t) : null;
  const c = calores(state.t);
  const mover = (t: number) => setState({ t: Math.min(R2.max, Math.max(R2.min, t)), checked: false });
  return (
    <Leccion id="qca5-02" title="Calorimetría" level={LEVEL} dudas={E02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Calor y temperatura", eyebrow: "calor específico",
          textos: [
            <p key="a">El calor específico c es el calor que sube 1 °C a 1 g de sustancia.</p>,
            <Fragment key="b"><p>Cuanto menor es c, más sube la temperatura con el mismo calor.</p><Formula tex={String.raw`q = m c \Delta T`} /></Fragment>,
          ],
          figura: (beat) => <CalorFigure beat={beat} />,
        },
        {
          titulo: "Metal en agua", eyebrow: "intercambio",
          textos: [
            <p key="a">Un cuerpo caliente entra en agua dentro de un recipiente aislado.</p>,
            <Fragment key="b"><p>Lo que cede uno lo gana el otro, hasta igualar temperaturas.</p><Formula tex={String.raw`q_{ganado} = -q_{cedido}`} /></Fragment>,
          ],
          figura: (beat) => <MezclaFigure beat={beat} />,
        },
        {
          titulo: "La bomba calorimétrica", eyebrow: "combustión",
          textos: [
            <p key="a">La muestra arde en un recipiente cerrado y rígido, sumergido en agua.</p>,
            <p key="b">El conjunto tiene una capacidad calorífica C, en kJ/K. El salto vale igual en K que en °C.</p>,
            <Fragment key="c"><p>La reacción cede lo que el calorímetro gana: su calor es negativo.</p><Note tone="purple">A volumen constante se mide ΔU. Muchos problemas lo llaman calor de combustión y lo tratan como ΔH.</Note></Fragment>,
          ],
          figura: (beat) => <BombaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: calores", lead: "Mira si hay dos cuerpos o una bomba.", caption: "Con C del aparato no se multiplica por ninguna masa.",
        steps: [
          { tex: String.raw`m_a c_a (T_f - T_a) = -m_b c_b (T_f - T_b)`, reason: "Dos cuerpos: se iguala y se despeja la incógnita." },
          { tex: String.raw`q_{cal} = C \Delta T`, reason: "Bomba: calor que recibe el conjunto." },
          { tex: String.raw`n = \dfrac{m}{M}`, reason: "Moles de muestra quemada." },
          { tex: String.raw`Q_{molar} = -\dfrac{q_{cal}}{n}`, reason: "Calor por mol, negativo si se desprende." },
        ],
      }}
      reto={{
        titulo: "Reto: temperatura final",
        lead: "Mezclas 100 g de agua a 80 °C con 300 g de agua a 20 °C, sin pérdidas.",
        caption: "Arrastra el punto hasta igualar el calor cedido y el ganado.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: temperatura final de la mezcla" interactive>
            <line x1={56} x2={56} y1={40} y2={280} stroke={CAL.axis} strokeWidth={3} />
            {[20, 30, 40, 50, 60, 70, 80].map((t) => (
              <g key={t}><line x1={50} x2={62} y1={q(Y(t))} y2={q(Y(t))} stroke={CAL.axis} strokeWidth={1.6} /><T x={42} y={Y(t) + 6} size={16} anchor="end">{t}</T></g>
            ))}
            <T x={56} y={24} size={17} bold>T_f (°C)</T>
            <BarraCalor x={130} y={100} px={4} titulo={`cede la caliente; ${String(Math.round(c.cede * 10) / 10).replace(".", ",")} kJ`} partes={[{ v: c.cede, color: CAL.bad }]} />
            <BarraCalor x={130} y={200} px={4} titulo={`gana la fría; ${String(Math.round(c.gana * 10) / 10).replace(".", ",")} kJ`} partes={[{ v: c.gana, color: CAL.f }]} />
            <DraggablePoint x={56} y={Y(state.t)} step={20} color={result?.ok ? CAL.ok : CAL.p} label={`Temperatura final: ${state.t} grados`}
              onMove={(_, y) => {
                const t = R2.min + ((280 - y) / 240) * (R2.max - R2.min);
                const k = Math.round((t - R2.min) / R2.paso);
                mover(R2.min + k * R2.paso);
              }} />
          </Lienzo>
        ),
      }}
    />
  );
}
