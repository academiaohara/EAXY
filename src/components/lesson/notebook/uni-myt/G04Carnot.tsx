"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Encerrada, EstadoPV, Piston, Proceso } from "./gas";
import { G04_DOUBTS } from "./tema7-dudas";
import { LEVEL, R4, pC4, pD4, checkR4 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 4. El ciclo de Carnot. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, R4.min, R4.max, R4.step) ? s.V : R4.initial, checked: s.checked === true };
};

function CarnotFigure({ beat }: { beat: number }) {
  const [A, B, C, D] = [[1.2, 6.2], [2.6, 2.8615], [5.5943, 0.798], [2.5819, 1.729]] as const;
  return (
    <Grafica label="Ciclo de Carnot: dos isotermas y dos adiabáticas" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 2 && <Encerrada e={e} lados={[{ a: A, b: B, tipo: "T" }, { a: B, b: C, tipo: "S" }, { a: C, b: D, tipo: "T" }, { a: D, b: A, tipo: "S" }]} />}
          <Proceso e={e} a={A} b={B} tipo="T" />
          <Rotulo e={e} x={1.8} y={4.13} dx={36} dy={-8} size={18} bold color={CAL.bad}>T_C</Rotulo>
          {beat >= 1 && <Proceso e={e} a={B} b={C} tipo="S" rotulo off={[34, -12]} />}
          {beat >= 2 && (
            <>
              <Proceso e={e} a={C} b={D} tipo="T" color={CAL.f} />
              <Proceso e={e} a={D} b={A} tipo="S" />
              <Rotulo e={e} x={3.9} y={1.14} dy={24} size={18} bold color={CAL.f}>T_F</Rotulo>
              <EstadoPV e={e} p={D} label="D" off={[-10, 20]} />
            </>
          )}
          <EstadoPV e={e} p={A} label="A" off={[-14, -2]} />
          <EstadoPV e={e} p={B} label="B" off={[14, -8]} />
          {beat >= 1 && <EstadoPV e={e} p={C} label="C" off={[14, 10]} />}
        </>
      )}
    </Grafica>
  );
}

function CilindrosFigure({ beat }: { beat: number }) {
  const F = [
    { t: "A → B", nivel: 0.42, tono: "#fee2e2", color: CAL.bad, pie: "foco T_C", sube: true },
    { t: "B → C", nivel: 0.72, tono: "#f1f5f9", color: CAL.axis, pie: "aislado", sube: true },
    { t: "C → D", nivel: 0.5, tono: "#e0f2fe", color: CAL.f, pie: "foco T_F", sube: false },
    { t: "D → A", nivel: 0.28, tono: "#f1f5f9", color: CAL.axis, pie: "aislado", sube: false },
  ];
  return (
    <Lienzo label="El cilindro en los cuatro procesos: sobre el foco caliente, aislado, sobre el foco frío y aislado">
      {F.slice(0, beat ? 4 : 2).map((f, k) => {
        const x = 26 + k * 114;
        return (
          <g key={f.t}>
            <T x={x + 38} y={44} size={18} bold color={f.color}>{f.t}</T>
            <Piston x={x} y={66} w={76} h={160} nivel={f.nivel} color={f.tono} vastago={16} />
            <rect x={x - 6} y={230} width={88} height={20} rx={3} fill={f.tono} stroke={f.color} strokeWidth={1.8} />
            <T x={x + 38} y={274} size={17} bold color={f.color}>{f.pie}</T>
            <FlechaPx x1={x + 90} y1={f.sube ? 180 : 130} x2={x + 90} y2={f.sube ? 130 : 180} color={CAL.g} width={4} />
          </g>
        );
      })}
    </Lienzo>
  );
}

function RazonFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="En un ciclo de Carnot los calores son proporcionales a las temperaturas de los focos">
      <BarraCalor x={60} y={76} px={0.6} h={46} partes={[{ v: 600, label: "T_C = 600 K", color: CAL.bad }]} titulo="temperaturas" />
      <BarraCalor x={60} y={126} px={0.6} h={46} partes={[{ v: 300, label: "T_F = 300 K", color: CAL.f }]} />
      {beat >= 1 && (
        <>
          <BarraCalor x={60} y={210} px={0.6} h={36} partes={[{ v: 600, label: "Q_C = 1000 J", color: CAL.bad }]} titulo="calores" />
          <BarraCalor x={60} y={250} px={0.6} h={36} partes={[{ v: 300, label: "|Q_F| = 500 J", color: CAL.f }]} />
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ V, solved, onChange }: { V: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const A = [R4.VA, R4.pA] as const;
  const B = [R4.VB, (R4.pA * R4.VA) / R4.VB] as const;
  const C = [R4.VC, pC4()] as const;
  const D = [V, pD4(V)] as const;
  return (
    <Grafica
      label="Reto: estado D que cierra un ciclo de Carnot"
      vista={{ xMin: -0.4, xMax: 7.2, yMin: -0.5, yMax: 7 }}
      xLabel="V (L)"
      yLabel="p"
      xMarcas={[1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))}
      yMarcas={[]}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={330} y={40} w={120} lines={[`V_D = ${n(V)} L`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(D[0]))}
            y={q(e.Y(D[1]))}
            label={`Estado D: ${n(V)} litros`}
            color={color}
            step={28}
            onMove={(mx) => {
              const v = Math.min(R4.max, Math.max(R4.min, Math.round(e.unX(mx) / R4.step) * R4.step));
              if (v !== V) onChange(v);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={(v) => (pC4() * R4.VC) / v} from={1.2} to={6.3} color={CAL.muted} width={1.6} dashed />
          {solved && <Encerrada e={e} lados={[{ a: A, b: B, tipo: "T" }, { a: B, b: C, tipo: "S" }, { a: C, b: D, tipo: "T" }, { a: D, b: A, tipo: "S" }]} color={CAL.ok} />}
          <Proceso e={e} a={A} b={B} tipo="T" />
          <Proceso e={e} a={B} b={C} tipo="S" />
          <Proceso e={e} a={C} b={D} tipo="T" color={CAL.f} />
          {solved && <Proceso e={e} a={D} b={A} tipo="S" />}
          <EstadoPV e={e} p={A} label="A" off={[14, -6]} />
          <EstadoPV e={e} p={B} label="B" off={[14, -8]} />
          <EstadoPV e={e} p={C} label="C" off={[14, -8]} />
          <Rotulo e={e} x={D[0]} y={D[1]} dx={14} dy={-14} size={18} bold color={color}>D</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function G04Carnot() {
  const [state, setState] = useNotebookState("myt7-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.V) : null;
  return (
    <Leccion
      id="myt7-04"
      title="El ciclo de Carnot"
      level={LEVEL}
      dudas={G04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un motor sin pérdidas",
          eyebrow: "cuatro procesos reversibles",
          textos: [
            <Fragment key={0}>
              <p>Carnot buscó el ciclo reversible entre dos focos. Para tomar calor sin saltos de temperatura, el gas tiene que estar a T<sub>C</sub>: una <strong>isoterma</strong>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Para bajar hasta T<sub>F</sub> sin intercambiar calor con otros cuerpos hace falta una <strong>adiabática</strong>.</p>
            </Fragment>,
            <Fragment key={2}>
              <p>Después cede calor en otra isoterma, a T<sub>F</sub>, y vuelve a A por otra adiabática.</p>
            </Fragment>,
          ],
          figura: (beat) => <CarnotFigure beat={beat} />,
        },
        {
          titulo: "El cilindro, paso a paso",
          eyebrow: "con foco o aislado",
          textos: [
            <Fragment key={0}>
              <p>Primero el gas se expande dos veces: sobre el foco caliente y, después, aislado.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Luego se comprime dos veces: sobre el foco frío y, después, aislado. Solo intercambia calor en las isotermas.</p>
            </Fragment>,
          ],
          figura: (beat) => <CilindrosFigure beat={beat} />,
        },
        {
          titulo: "Calores y temperaturas",
          eyebrow: "la relación del ciclo",
          textos: [
            <Fragment key={0}>
              <p>Las dos adiabáticas unen las mismas temperaturas. Por eso los volúmenes guardan la misma proporción:</p>
              <Formula tex={String.raw`\frac{V_B}{V_A} = \frac{V_C}{V_D}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Los logaritmos de las dos isotermas son iguales y se simplifican:</p>
              <Formula tex={String.raw`\frac{|Q_F|}{Q_C} = \frac{T_F}{T_C}`} />
            </Fragment>,
          ],
          figura: (beat) => <RazonFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un ciclo de Carnot",
        lead: <>Se dan los volúmenes y alguna temperatura de un ciclo de Carnot. Se piden los estados, los calores y el trabajo.</>,
        caption: "Los trabajos de las dos adiabáticas se anulan entre sí.",
        steps: [
          { tex: String.raw`T_{AB} = T_C;\quad T_{CD} = T_F`, reason: "Hay solo dos temperaturas: la del foco caliente y la del frío." },
          { tex: String.raw`T_C\,V_B^{\gamma-1} = T_F\,V_C^{\gamma-1}`, reason: "La adiabática une las dos isotermas." },
          { tex: String.raw`\frac{V_B}{V_A} = \frac{V_C}{V_D}`, reason: "Da el volumen que falta." },
          { tex: String.raw`Q_C = n\,R\,T_C\,\ln\frac{V_B}{V_A}`, reason: "Calor de la isoterma caliente." },
          { tex: String.raw`|Q_F| = Q_C\,\frac{T_F}{T_C}`, reason: "No hace falta repetir el logaritmo." },
          { tex: String.raw`W = Q_C - |Q_F|`, reason: "Trabajo del ciclo." },
        ],
      }}
      reto={{
        titulo: "Reto: cierra el ciclo",
        lead: <>En este ciclo de Carnot, A está en <strong>1&nbsp;L</strong>, B en <strong>2&nbsp;L</strong> y C en <strong>6&nbsp;L</strong>. Coloca D para que la última adiabática llegue justo a A.</>,
        caption: "Arrastra D por la isoterma fría (de 0,5 en 0,5 L).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure V={state.V} solved={result?.ok === true} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
