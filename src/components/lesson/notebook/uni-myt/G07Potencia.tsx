"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Maquina } from "./maquina";
import { Encerrada, Piston, Proceso } from "./gas";
import { G07_DOUBTS } from "./tema7-dudas";
import { LEVEL, R7, trabajo7, checkR7 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 7. Potencia y ciclos por minuto. */

type State = { p: number; checked: boolean };
const INITIAL: State = { p: R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: enRango(s.p, R7.min, R7.max, R7.step) ? s.p : R7.initial, checked: s.checked === true };
};

function RepetirFigure({ beat }: { beat: number }) {
  const [A, B, C] = [[1.8, 1.7], [1.8, 5.6], [5.9288, 1.7]] as const;
  const lados = [{ a: A, b: B, tipo: "V" }, { a: B, b: C, tipo: "T" }, { a: C, b: A, tipo: "p" }] as const;
  return (
    <Grafica label="El trabajo de un ciclo, repetido varias veces por segundo, es la potencia" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Encerrada e={e} lados={[...lados]} />
          {lados.map((l) => <Proceso key={l.tipo} e={e} a={l.a} b={l.b} tipo={l.tipo} color={CAL.g} />)}
          <Rotulo e={e} x={2.75} y={2.4} size={19} bold color={CAL.g}>200 J</Rotulo>
          <Rotulo e={e} x={5.3} y={5.6} size={19} bold color={CAL.p}>30 ciclos cada segundo</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={5.3} y={4.8} size={21} bold color={CAL.p}>6000 W</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function TiemposFigure({ beat }: { beat: number }) {
  const F = [
    { t: "admisión", nivel: 0.62, tono: "#e0f2fe", baja: true },
    { t: "compresión", nivel: 0.3, tono: "#e0f2fe", baja: false },
    { t: "expansión", nivel: 0.62, tono: "#fee2e2", baja: true },
    { t: "escape", nivel: 0.3, tono: "#e2e8f0", baja: false },
  ];
  return (
    <Lienzo label="Los cuatro tiempos de un motor: dos vueltas del eje por cada ciclo">
      {F.map((f, k) => {
        const x = 26 + k * 114;
        return (
          <g key={f.t}>
            <Piston x={x} y={40} w={76} h={150} nivel={f.nivel} color={f.tono} vastago={16} />
            <FlechaPx x1={x + 92} y1={f.baja ? 150 : 100} x2={x + 92} y2={f.baja ? 100 : 150} color={CAL.g} width={4} />
            <T x={x + 38} y={218} size={17} bold color={CAL.muted}>{f.t}</T>
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <CotaPx a={[26, 240]} b={[216, 240]} label="" />
          <CotaPx a={[254, 240]} b={[444, 240]} label="" />
          <T x={121} y={268} size={18} bold color={CAL.p}>1.ª vuelta</T>
          <T x={349} y={268} size={18} bold color={CAL.p}>2.ª vuelta</T>
        </>
      )}
    </Lienzo>
  );
}

function FlujosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Balance de potencias de un motor">
      <Maquina tipo="motor" cal="foco caliente" fri="foco frío" c="20 kW" f={beat ? "15 kW" : null} w="5 kW" />
    </Lienzo>
  );
}

function RetoFigure({ p, solved, onChange }: { p: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const [A, B, C, D] = [[R7.V1, R7.p1], [R7.V1, p], [R7.V2, p], [R7.V2, R7.p1]] as const;
  const lados = [{ a: A, b: B, tipo: "V" }, { a: B, b: C, tipo: "p" }, { a: C, b: D, tipo: "V" }, { a: D, b: A, tipo: "p" }] as const;
  return (
    <Grafica
      label="Reto: presión máxima de un ciclo para que el motor dé una potencia"
      vista={{ xMin: -0.4, xMax: 5.4, yMin: -0.5, yMax: 5.8 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[1, 2, 3, 4].map((v) => ({ v, label: String(v) }))}
      yMarcas={[1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={330} y={60} w={120} lines={solved ? [`W = ${trabajo7(p)} J`, "P = 6 kW"] : [`${n(p)} bar`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(2))}
            y={q(e.Y(p))}
            label={`Presión máxima: ${n(p)} bar`}
            color={color}
            step={24}
            onMove={(_, my) => {
              const v = Math.min(R7.max, Math.max(R7.min, Math.round(e.unY(my) / R7.step) * R7.step));
              if (v !== p) onChange(v);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Encerrada e={e} lados={[...lados]} color={color} />
          {lados.map((l, k) => <Proceso key={k} e={e} a={l.a} b={l.b} tipo={l.tipo} color={color} flecha={k !== 1} />)}
        </>
      )}
    </Grafica>
  );
}

export default function G07Potencia() {
  const [state, setState] = useNotebookState("myt7-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.p) : null;
  return (
    <Leccion
      id="myt7-07"
      title="Potencia y ciclos por minuto"
      level={LEVEL}
      dudas={G07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Muchos ciclos por segundo",
          eyebrow: "del trabajo a la potencia",
          textos: [
            <Fragment key={0}>
              <p>El área del diagrama es el trabajo de <strong>un</strong> ciclo. Un motor lo repite muchas veces.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>La potencia es el trabajo de un ciclo por los ciclos que hace cada segundo:</p>
              <Formula tex={String.raw`P = W\cdot f`} />
            </Fragment>,
          ],
          figura: (beat) => <RepetirFigure beat={beat} />,
        },
        {
          titulo: "Vueltas y ciclos",
          eyebrow: "no siempre coinciden",
          textos: [
            <Fragment key={0}>
              <p>Los motores se dan en vueltas por minuto. Entre 60, son vueltas por segundo.</p>
              <p>En un motor de cuatro tiempos, el ciclo necesita cuatro carreras del pistón.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Son dos vueltas del eje: hay medio ciclo por vuelta.</p>
              <Note tone="red">Con varios cilindros, se multiplica por el número de cilindros.</Note>
            </Fragment>,
          ],
          figura: (beat) => <TiemposFigure beat={beat} />,
        },
        {
          titulo: "Balance de potencias",
          eyebrow: "todo dividido entre el tiempo",
          textos: [
            <Fragment key={0}>
              <p>Los calores también se pueden dar por segundo. Un motor de 5 kW con rendimiento 0,25 consume 20 kW de calor.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Los 15 kW restantes se ceden. Con ellos se calcula cuánta agua se calienta o cuánto hielo se funde en un tiempo:</p>
              <Formula tex={String.raw`t = \frac{Q}{\dot{Q}_F}`} />
              <Note tone="blue">El punto encima de la Q quiere decir «por segundo».</Note>
            </Fragment>,
          ],
          figura: (beat) => <FlujosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la potencia de un motor",
        lead: <>Se conocen el trabajo o los calores de un ciclo y la velocidad del motor. Se pide la potencia, o al revés.</>,
        caption: "Si el dato son moles por minuto, se multiplica el trabajo de un mol por los moles de cada segundo.",
        steps: [
          { tex: String.raw`f = \frac{\text{ciclos}}{\text{segundo}}`, reason: "Se pasa la velocidad a ciclos por segundo." },
          { tex: String.raw`P = W\cdot f`, reason: "Potencia mecánica." },
          { tex: String.raw`\dot{Q}_C = \frac{P}{\eta}`, reason: "Potencia calorífica que consume." },
          { tex: String.raw`\dot{Q}_F = \dot{Q}_C - P`, reason: "Potencia que cede al foco frío." },
          { tex: String.raw`f = \frac{\dot{Q}_F}{|Q_F|}`, reason: "Los ciclos por segundo salen de dividir cualquier potencia entre su energía por ciclo." },
        ],
      }}
      reto={{
        titulo: "Reto: un motor de 6 kW",
        lead: <>El motor gira a <strong>1200 vueltas por minuto</strong> y hace un ciclo por vuelta. Ajusta la presión máxima del ciclo para que dé <strong>6&nbsp;kW</strong>.</>,
        caption: "Arrastra el lado de arriba (de 0,5 en 0,5 bar). 1 bar·L = 100 J.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure p={state.p} solved={result?.ok === true} onChange={(p) => setState({ p, checked: false })} />,
      }}
    />
  );
}
