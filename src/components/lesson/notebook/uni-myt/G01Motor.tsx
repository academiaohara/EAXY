"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { Maquina } from "./maquina";
import { Encerrada, Proceso } from "./gas";
import { G01_DOUBTS } from "./tema7-dudas";
import { LEVEL, R1, checkR1 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 1. Motor térmico y rendimiento. */

type State = { Q: number; checked: boolean };
const INITIAL: State = { Q: R1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { Q: enRango(s.Q, R1.min, R1.max, R1.step) ? s.Q : R1.initial, checked: s.checked === true };
};

function MotorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un motor térmico toma calor de un foco caliente, da trabajo y cede el resto a un foco frío">
      <Maquina tipo="motor" cal="foco caliente, T_C" fri="foco frío, T_F" c="Q_C" f={beat ? "|Q_F|" : null} w="W" />
    </Lienzo>
  );
}

function TramosFigure({ beat }: { beat: number }) {
  const [A, B, C, D] = [[1.8, 1.7], [1.8, 5.6], [5.8, 5.6], [5.8, 1.7]] as const;
  const lados = [{ a: A, b: B, tipo: "V" }, { a: B, b: C, tipo: "p" }, { a: C, b: D, tipo: "V" }, { a: D, b: A, tipo: "p" }] as const;
  return (
    <Grafica label="Ciclo rectangular con los tramos en los que el gas absorbe calor y los tramos en los que lo cede" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && <Encerrada e={e} lados={[...lados]} />}
          {lados.map((l, k) => <Proceso key={k} e={e} a={l.a} b={l.b} tipo={l.tipo} color={k < 2 ? CAL.bad : CAL.f} width={4} />)}
          <Rotulo e={e} x={3.8} y={5.6} dy={-14} size={18} bold color={CAL.bad}>absorbe Q_C</Rotulo>
          <Rotulo e={e} x={3.8} y={1.7} dy={26} size={18} bold color={CAL.f}>cede |Q_F|</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={3.8} y={3.5} size={21} bold color={CAL.g}>W</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function DosMotoresFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos motores que absorben el mismo calor y aprovechan partes distintas">
      <BarraCalor x={50} y={66} px={3.8} h={48} partes={[{ v: 25, label: "W: 250 J", color: CAL.g }, { v: 75, label: "cedido: 750 J", color: CAL.f }]} titulo="motor 1; absorbe 1000 J" />
      <BarraCalor x={50} y={200} px={3.8} h={48} partes={[{ v: 40, label: "W: 400 J", color: CAL.g }, { v: 60, label: "cedido: 600 J", color: CAL.f }]} titulo="motor 2; absorbe 1000 J" />
      {beat >= 1 && (
        <>
          <T x={240} y={142} size={19} bold color={CAL.p}>η = 0,25</T>
          <T x={240} y={276} size={19} bold color={CAL.p}>η = 0,40</T>
        </>
      )}
    </Lienzo>
  );
}

const X0 = 60;
const PX = 0.15;

function RetoFigure({ Q, solved, onChange }: { Q: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x = X0 + Q * PX;
  return (
    <Lienzo label="Reto: calor que absorbe un motor del que se conocen el calor cedido y el rendimiento" interactive>
      <T x={X0} y={62} size={18} bold color={CAL.bad} anchor="start">calor absorbido, Q_C</T>
      <rect x={X0} y={76} width={q(Q * PX)} height={44} rx={3} fill={CAL.bad} fillOpacity={0.2} stroke={CAL.bad} strokeWidth={1.8} />
      <T x={X0} y={164} size={18} bold color={CAL.muted} anchor="start">se reparte en</T>
      <rect x={X0} y={178} width={R1.F * PX} height={44} rx={3} fill={CAL.f} fillOpacity={0.2} stroke={CAL.f} strokeWidth={1.8} />
      <T x={X0 + (R1.F * PX) / 2} y={206} size={18} bold color={CAL.f}>600 J</T>
      <rect x={X0 + R1.F * PX} y={178} width={q((Q - R1.F) * PX)} height={44} rx={3} fill={CAL.g} fillOpacity={0.24} stroke={CAL.g} strokeWidth={1.8} />
      {Q >= 900 && <T x={X0 + ((R1.F + Q) * PX) / 2} y={206} size={18} bold color={CAL.g}>W</T>}
      <T x={X0} y={250} size={17} bold color={CAL.f} anchor="start">cedido</T>
      <Linea a={[x, 120]} b={[x, 178]} color={CAL.muted} />
      <Lectura x={180} y={268} w={130} lines={[`Q_C = ${Q} J`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={q(x)}
        y={98}
        label={`Calor absorbido: ${Q} julios`}
        color={color}
        step={R1.step * PX}
        onMove={(mx) => {
          const next = Math.min(R1.max, Math.max(R1.min, Math.round((mx - X0) / PX / R1.step) * R1.step));
          if (next !== Q) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function G01Motor() {
  const [state, setState] = useNotebookState("myt7-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.Q) : null;
  return (
    <Leccion
      id="myt7-01"
      title="Motor térmico y rendimiento"
      level={LEVEL}
      dudas={G01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Calor que se convierte en trabajo",
          eyebrow: "una máquina y dos focos",
          textos: [
            <Fragment key={0}>
              <p>Un <strong>motor térmico</strong> repite un ciclo. En cada vuelta toma calor de un <strong>foco caliente</strong> y realiza trabajo.</p>
              <Note tone="blue">Foco: un cuerpo tan grande que cede o recibe calor sin cambiar de temperatura.</Note>
            </Fragment>,
            <Fragment key={1}>
              <p>El resto del calor lo cede a un <strong>foco frío</strong>: el aire, un río o el agua de refrigeración.</p>
            </Fragment>,
          ],
          figura: (beat) => <MotorFigure beat={beat} />,
        },
        {
          titulo: "Los calores del ciclo",
          eyebrow: "lo que entra y lo que sale",
          textos: [
            <Fragment key={0}>
              <p>Q<sub>C</sub> es la suma de los calores positivos del ciclo. |Q<sub>F</sub>| es la suma de los que el gas cede, sin el signo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al volver al principio, ΔU = 0. Lo que entra es lo que sale:</p>
              <Formula tex={String.raw`W = Q_C - |Q_F|`} />
            </Fragment>,
          ],
          figura: (beat) => <TramosFigure beat={beat} />,
        },
        {
          titulo: "El rendimiento",
          eyebrow: "qué parte se aprovecha",
          textos: [
            <Fragment key={0}>
              <p>Es la parte del calor absorbido que se convierte en trabajo:</p>
              <Formula tex={String.raw`\eta = \frac{W}{Q_C} = 1 - \frac{|Q_F|}{Q_C}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Con el mismo gasto de calor, el segundo motor da más trabajo. El rendimiento siempre es menor que 1.</p>
            </Fragment>,
          ],
          figura: (beat) => <DosMotoresFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un motor",
        lead: <>Se conocen dos cantidades entre el calor absorbido, el cedido, el trabajo y el rendimiento. Se piden las demás.</>,
        caption: "Lo que no se convierte en trabajo se cede: la parte cedida es 1 − η.",
        steps: [
          { tex: String.raw`W = Q_C - |Q_F|`, reason: "Balance de energía de un ciclo." },
          { tex: String.raw`\eta = \frac{W}{Q_C}`, reason: "Con el trabajo y el calor absorbido." },
          { tex: String.raw`|Q_F| = (1 - \eta)\,Q_C`, reason: "Si el dato es el calor cedido, se usa esta." },
          { tex: String.raw`Q_C = \frac{W}{\eta} = \frac{|Q_F|}{1 - \eta}`, reason: "Se despeja el calor absorbido según el dato." },
          { tex: String.raw`0 < \eta < 1`, reason: "Se comprueba el resultado." },
        ],
      }}
      reto={{
        titulo: "Reto: cuánto calor necesita",
        lead: <>En cada ciclo, un motor <strong>cede 600&nbsp;J</strong> al foco frío. Ajusta el calor que absorbe para que su rendimiento sea <strong>0,25</strong>.</>,
        caption: "Arrastra el extremo de la barra de arriba (de 100 en 100 J).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure Q={state.Q} solved={result?.ok === true} onChange={(Q) => setState({ Q, checked: false })} />,
      }}
    />
  );
}
