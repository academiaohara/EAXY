"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { EstadoPV, Piston, Proceso, Trabajo } from "./gas";
import { F02_DOUBTS } from "./tema6-dudas";
import { LEVEL, R2, checkR2 } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 2. El trabajo en el diagrama p-V. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, R2.min, R2.max, R2.step) ? s.V : R2.initial, checked: s.checked === true };
};

function PistonFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El gas empuja el pistón y realiza trabajo al expandirse">
      <Piston x={60} y={50} w={130} h={220} nivel={0.42} vastago={24} hueco />
      <T x={125} y={234} size={20} bold color={CAL.f}>p</T>
      {beat >= 1 && (
        <>
          <Piston x={280} y={50} w={130} h={220} nivel={0.66} vastago={24} hueco />
          <Linea a={[190, 178]} b={[424, 178]} />
          <Linea a={[280, 125]} b={[424, 125]} />
          <T x={345} y={214} size={20} bold color={CAL.f}>p</T>
          <T x={324} y={158} size={20} bold color={CAL.g}>ΔV</T>
          <FlechaPx x1={436} y1={176} x2={436} y2={128} color={CAL.g} width={4} />
          <T x={345} y={300} size={19} bold color={CAL.g}>W = p ΔV</T>
        </>
      )}
      <FlechaPx x1={215} y1={168} x2={215} y2={110} color={CAL.g} width={4} />
      <T x={226} y={134} size={19} bold color={CAL.g} anchor="start">F</T>
    </Lienzo>
  );
}

function AreaFigure({ beat }: { beat: number }) {
  const [a, b] = beat ? ([[6.6, 2], [1.4, 5.6]] as const) : ([[1.4, 5.6], [6.6, 2]] as const);
  return (
    <Grafica label="El trabajo es el área bajo la línea del proceso" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Trabajo e={e} a={a} b={b} tipo="T" color={beat ? CAL.f : CAL.g} />
          <Proceso e={e} a={a} b={b} tipo="T" color={CAL.ink} />
          <EstadoPV e={e} p={a} label="1" />
          <EstadoPV e={e} p={b} label="2" />
          <Rotulo e={e} x={3.4} y={1.3} size={20} bold color={beat ? CAL.f : CAL.g}>{beat ? "W < 0" : "W > 0"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function CaminosFigure({ beat }: { beat: number }) {
  const [A, B] = [[1.6, 5.4], [6.4, 1.8]] as const;
  const [M, N] = [[6.4, 5.4], [1.6, 1.8]] as const;
  return (
    <Grafica label="Dos caminos entre los mismos estados con trabajos distintos" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Trabajo e={e} a={A} b={M} tipo="p" color={CAL.g} />
          <Proceso e={e} a={A} b={M} tipo="p" color={CAL.g} />
          <Proceso e={e} a={M} b={B} tipo="V" color={CAL.g} />
          {beat >= 1 && (
            <>
              <Trabajo e={e} a={N} b={B} tipo="p" color={CAL.f} />
              <Proceso e={e} a={A} b={N} tipo="V" color={CAL.f} />
              <Proceso e={e} a={N} b={B} tipo="p" color={CAL.f} />
              <Rotulo e={e} x={4} y={0.7} size={18} bold color={CAL.f}>menos trabajo</Rotulo>
            </>
          )}
          <Rotulo e={e} x={4} y={3.6} size={18} bold color={CAL.g}>más trabajo</Rotulo>
          <EstadoPV e={e} p={A} label="A" />
          <EstadoPV e={e} p={B} label="B" off={[16, 4]} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ V, solved, onChange }: { V: number; solved: boolean; onChange: (v: number) => void }) {
  const [A, B] = [R2.A, R2.B];
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: camino de A a B que da 1000 julios"
      vista={{ xMin: -0.5, xMax: 6.2, yMin: -0.35, yMax: 3.9 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) }))}
      yMarcas={[1, 2, 3].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <DraggablePoint
          x={q(e.X(V))}
          y={q(e.Y(2))}
          label={`Volumen al que baja la presión: ${V} litros`}
          color={color}
          step={e.X(1) - e.X(0)}
          onMove={(mx) => {
            const next = Math.min(R2.max, Math.max(R2.min, Math.round(e.unX(mx))));
            if (next !== V) onChange(next);
          }}
        />
      )}
    >
      {(e) => (
        <>
          <Trabajo e={e} a={A} b={[V, A[1]]} tipo="p" color={color} />
          <Trabajo e={e} a={[V, B[1]]} b={B} tipo="p" color={color} />
          {V > A[0] && <Proceso e={e} a={A} b={[V, A[1]]} tipo="p" color={color} />}
          <Proceso e={e} a={[V, A[1]]} b={[V, B[1]]} tipo="V" color={color} flecha={false} />
          {V < B[0] && <Proceso e={e} a={[V, B[1]]} b={B} tipo="p" color={color} />}
          <EstadoPV e={e} p={A} label="A" />
          <EstadoPV e={e} p={B} label="B" off={[14, -8]} />
        </>
      )}
    </Grafica>
  );
}

export default function F02Trabajo() {
  const [state, setState] = useNotebookState("myt6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.V) : null;
  return (
    <Leccion
      id="myt6-02"
      title="El trabajo en el diagrama p-V"
      level={LEVEL}
      dudas={F02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Empujar el pistón",
          eyebrow: "el gas trabaja",
          textos: [
            <Fragment key={0}>
              <p>El gas empuja el pistón con una fuerza F = p S. Si el pistón se mueve, esa fuerza realiza <strong>trabajo de expansión</strong>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Con la presión constante:</p>
              <Formula tex={String.raw`W = p\,\Delta V`} />
              <Note tone="blue">W es el trabajo que hace el gas. Al expandirse es positivo; al comprimirse, negativo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PistonFigure beat={beat} />,
        },
        {
          titulo: "Un área en el diagrama",
          eyebrow: "presión frente a volumen",
          textos: [
            <Fragment key={0}>
              <p>Cada punto del diagrama p-V es un estado y cada línea, un proceso. Si la presión cambia, se suma trozo a trozo:</p>
              <Formula tex={String.raw`W = \int_{V_1}^{V_2} p\,dV`} />
              <p>Es el <strong>área bajo la línea</strong>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si el volumen disminuye, el área es la misma, pero el trabajo es negativo: lo recibe el gas.</p>
            </Fragment>,
          ],
          figura: (beat) => <AreaFigure beat={beat} />,
        },
        {
          titulo: "Depende del camino",
          eyebrow: "mismos extremos, otro trabajo",
          textos: [
            <Fragment key={0}>
              <p>De A a B se puede ir por muchos caminos. Por arriba, el gas se expande con mucha presión.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Por abajo se expande con poca, y el área es menor.</p>
              <Note tone="red">El trabajo no es una propiedad del estado. Para calcularlo hay que saber qué proceso se ha seguido.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CaminosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el trabajo de un proceso",
        lead: <>Se da un proceso en el diagrama p-V, o su descripción, y se pide el trabajo que realiza el gas.</>,
        caption: "1 bar·L = 100 J y 1 atm·L = 101,3 J.",
        steps: [
          { tex: String.raw`V_2 > V_1 \Rightarrow W > 0`, reason: "Primero el signo: expansión positiva, compresión negativa." },
          { tex: String.raw`V = \text{cte} \Rightarrow W = 0`, reason: "En un tramo vertical no hay área." },
          { tex: String.raw`p = \text{cte} \Rightarrow W = p\,(V_2 - V_1)`, reason: "En un tramo horizontal es un rectángulo." },
          { tex: String.raw`W = \frac{p_1 + p_2}{2}\,(V_2 - V_1)`, reason: "En una recta inclinada es un trapecio." },
          { tex: String.raw`W = \int_{V_1}^{V_2} p(V)\,dV`, reason: "En una curva hace falta p en función de V." },
          { tex: String.raw`W = W_1 + W_2 + \dots`, reason: "Con varios tramos se suman, cada uno con su signo." },
        ],
      }}
      reto={{
        titulo: "Reto: un camino de 1000 J",
        lead: <>El gas va de A a B: se expande a 3 bar, baja su presión y sigue a 1 bar. Coloca el tramo vertical para que realice <strong>1000 J</strong>.</>,
        caption: "Arrastra el tramo vertical (de litro en litro). 1 bar·L = 100 J.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure V={state.V} solved={result?.ok === true} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
