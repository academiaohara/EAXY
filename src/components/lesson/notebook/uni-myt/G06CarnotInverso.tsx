"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Punto, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Foco } from "./maquina";
import { Encerrada, EstadoPV, Proceso } from "./gas";
import { G06_DOUBTS } from "./tema7-dudas";
import { LEVEL, R6, checkR6 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 6. Carnot inverso y trabajo mínimo. */

type State = { W: number; checked: boolean };
const INITIAL: State = { W: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { W: enRango(s.W, R6.min, R6.max, R6.step) ? s.W : R6.initial, checked: s.checked === true };
};

function InversoFigure({ beat }: { beat: number }) {
  const [A, B, C, D] = [[1.2, 6.2], [2.6, 2.8615], [5.5943, 0.798], [2.5819, 1.729]] as const;
  const lados = [{ a: A, b: D, tipo: "S" }, { a: D, b: C, tipo: "T" }, { a: C, b: B, tipo: "S" }, { a: B, b: A, tipo: "T" }] as const;
  return (
    <Grafica label="Ciclo de Carnot recorrido al revés" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Encerrada e={e} lados={[...lados]} color={CAL.f} />
          {lados.map((l, k) => <Proceso key={k} e={e} a={l.a} b={l.b} tipo={l.tipo} color={k === 1 ? CAL.f : undefined} />)}
          {([["A", A, [-14, -2]], ["B", B, [14, -8]], ["C", C, [14, 10]], ["D", D, [-10, 20]]] as const).map(([t, p, off]) => <EstadoPV key={t} e={e} p={p} label={t} off={off} />)}
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={1.8} y={4.13} dx={52} dy={-10} size={18} bold color={CAL.bad}>cede |Q_C|</Rotulo>
              <Rotulo e={e} x={3.9} y={1.14} dy={25} size={18} bold color={CAL.f}>toma Q_F</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function SaltoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Eficiencia máxima de un frigorífico según la diferencia de temperaturas, con el interior a 270 K" vista={{ xMin: -4, xMax: 68, yMin: -2, yMax: 30 }} xLabel="T_C − T_F (K)" yLabel="ε" xMarcas={[10, 30, 60].map((v) => ({ v, label: String(v) }))} yMarcas={[9, 27].map((v) => ({ v, label: String(v) }))}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => 270 / t} from={9.6} to={65} color={CAL.p} width={3.2} />
          <Punto e={e} x={10} y={27} color={CAL.ok} />
          {beat >= 1 && <Punto e={e} x={30} y={9} color={CAL.g} />}
          <Rotulo e={e} x={34} y={20} size={18} bold color={CAL.muted} anchor="start">interior a 270 K</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function ConsumoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Trabajo que gastan un frigorífico real y uno reversible para extraer el mismo calor">
      <BarraCalor x={50} y={84} px={0.3} h={46} partes={[{ v: 900, label: "Q_F: 900 J", color: CAL.f }, { v: 300, label: "300 J", color: CAL.g }]} titulo="real; ε = 3" />
      {beat >= 1 && <BarraCalor x={50} y={180} px={0.3} h={46} partes={[{ v: 900, label: "Q_F: 900 J", color: CAL.f }, { v: 200, label: "200 J", color: CAL.ok }]} titulo="reversible; ε = 4,5" />}
      {beat >= 1 && <T x={240} y={270} size={19} bold color={CAL.p}>con menos de 200 J no es posible</T>}
    </Lienzo>
  );
}

const X0 = 60;
const PX = 0.29;

function RetoFigure({ W, solved, onChange }: { W: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x1 = X0 + R6.Q * PX;
  const x = x1 + W * PX;
  return (
    <Lienzo label="Reto: trabajo mínimo para extraer un calor de una cámara fría" interactive>
      <Foco x={130} y={34} w={180} tipo="f" label="cámara; −3 °C" />
      <Foco x={340} y={34} w={180} tipo="c" label="exterior; 27 °C" />
      <T x={X0} y={136} size={18} bold color={CAL.muted} anchor="start">entra en la máquina</T>
      <rect x={X0} y={150} width={R6.Q * PX} height={48} rx={3} fill={CAL.f} fillOpacity={0.2} stroke={CAL.f} strokeWidth={1.8} />
      <T x={X0 + (R6.Q * PX) / 2} y={180} size={18} bold color={CAL.f}>Q_F: 900 J</T>
      <rect x={x1} y={150} width={q(W * PX)} height={48} rx={3} fill={CAL.g} fillOpacity={0.24} stroke={CAL.g} strokeWidth={1.8} />
      <T x={x1} y={226} size={18} bold color={CAL.g} anchor="start">trabajo</T>
      <Lectura x={180} y={256} w={120} lines={[`W = ${W} J`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={q(x)}
        y={174}
        label={`Trabajo: ${W} julios`}
        color={color}
        step={R6.step * PX}
        onMove={(mx) => {
          const next = Math.min(R6.max, Math.max(R6.min, Math.round((mx - x1) / PX / R6.step) * R6.step));
          if (next !== W) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function G06CarnotInverso() {
  const [state, setState] = useNotebookState("myt7-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.W) : null;
  return (
    <Leccion
      id="myt7-06"
      title="Carnot inverso y trabajo mínimo"
      level={LEVEL}
      dudas={G06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Carnot al revés",
          eyebrow: "la mejor máquina inversa",
          textos: [
            <Fragment key={0}>
              <p>El ciclo de Carnot es reversible: se puede recorrer en sentido contrario. Entonces recibe trabajo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Toma calor en la isoterma fría y lo cede en la caliente. Entre esos dos focos, ninguna máquina gasta menos.</p>
            </Fragment>,
          ],
          figura: (beat) => <InversoFigure beat={beat} />,
        },
        {
          titulo: "La eficiencia máxima",
          eyebrow: "importa la diferencia de temperaturas",
          textos: [
            <Fragment key={0}>
              <p>Se cambian los calores por las temperaturas de los focos:</p>
              <Formula tex={String.raw`\varepsilon_{\text{máx}} = \frac{T_F}{T_C - T_F}`} />
              <Formula tex={String.raw`COP_{\text{máx}} = \frac{T_C}{T_C - T_F}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Cuanto más separadas están las temperaturas, más trabajo cuesta mover el mismo calor.</p>
            </Fragment>,
          ],
          figura: (beat) => <SaltoFigure beat={beat} />,
        },
        {
          titulo: "El trabajo mínimo",
          eyebrow: "lo que gasta como poco",
          textos: [
            <Fragment key={0}>
              <p>Una máquina real tiene menos eficiencia que la reversible, así que gasta más.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El consumo mínimo sale con la eficiencia máxima:</p>
              <Formula tex={String.raw`W_{\text{mín}} = \frac{Q_F}{\varepsilon_{\text{máx}}}`} />
              <Note tone="red">«Mínimo», «ideal» o «reversible» en el enunciado quieren decir Carnot.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ConsumoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el consumo mínimo",
        lead: <>Se dan las temperaturas de los dos focos y el calor, o la potencia, que se extrae o se aporta. Se pide el trabajo mínimo.</>,
        caption: "El tiempo no cambia las fórmulas: con vatios se trabaja igual que con julios.",
        steps: [
          { tex: String.raw`T_F,\ T_C\ \text{en kelvin}`, reason: "Se identifica cuál es cada foco: el interior de la nevera es el frío." },
          { tex: String.raw`\varepsilon_{\text{máx}} = \frac{T_F}{T_C - T_F}`, reason: "Si el dato es el calor que se extrae del foco frío." },
          { tex: String.raw`COP_{\text{máx}} = \frac{T_C}{T_C - T_F}`, reason: "Si el dato es el calor que llega al foco caliente." },
          { tex: String.raw`W_{\text{mín}} = \frac{Q_F}{\varepsilon_{\text{máx}}} = \frac{|Q_C|}{COP_{\text{máx}}}`, reason: "Se divide el calor entre su eficiencia." },
          { tex: String.raw`|Q_C| = Q_F + W`, reason: "Con el balance sale el otro calor." },
        ],
      }}
      reto={{
        titulo: "Reto: el menor gasto",
        lead: <>Hay que extraer <strong>900&nbsp;J</strong> de una cámara a <strong>−3&nbsp;°C</strong> y cederlos a un exterior a <strong>27&nbsp;°C</strong>. Ajusta el <strong>menor</strong> trabajo con el que se puede hacer.</>,
        caption: "Arrastra el extremo de la barra (de 10 en 10 J).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure W={state.W} solved={result?.ok === true} onChange={(W) => setState({ W, checked: false })} />,
      }}
    />
  );
}
