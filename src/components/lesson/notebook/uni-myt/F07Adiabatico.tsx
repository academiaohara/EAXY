"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Termometro } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { EstadoPV, Piston, Proceso, Trabajo } from "./gas";
import { F07_DOUBTS } from "./tema6-dudas";
import { LEVEL, R7, checkR7 } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 7. Proceso adiabático. */

type State = { d: number; checked: boolean };
const INITIAL: State = { d: R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d: enRango(s.d, R7.min, R7.max, R7.step) ? s.d : R7.initial, checked: s.checked === true };
};

function AisladoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un gas aislado que se expande se enfría">
      <Piston x={110} y={50} w={130} h={210} nivel={beat ? 0.72 : 0.42} color={beat ? "#dbeafe" : "#fee2e2"} aislado vastago={beat ? 8 : 24} />
      <Termometro x={310} y={90} h={140} nivel={beat ? 0.34 : 0.74} r={11} color={beat ? CAL.f : CAL.bad} />
      <T x={334} y={170} size={20} bold color={beat ? CAL.f : CAL.bad} anchor="start">{beat ? "se enfría" : "T₁"}</T>
      <T x={175} y={302} size={19} bold color={CAL.p}>aislado: Q = 0</T>
      {beat >= 1 && <FlechaPx x1={66} y1={164} x2={66} y2={104} color={CAL.g} width={5} />}
      {beat >= 1 && <T x={44} y={142} size={20} bold color={CAL.g}>W</T>}
    </Lienzo>
  );
}

const G = 1.4;
function ComparaFigure({ beat }: { beat: number }) {
  const A = [1.6, 6] as const;
  const V = 5.6;
  const pT = (A[0] * A[1]) / V;
  const pS = A[1] * (A[0] / V) ** G;
  return (
    <Grafica label="Desde el mismo estado, la adiabática baja más que la isoterma" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Proceso e={e} a={A} b={[V, pT]} tipo="T" rotulo off={[34, -14]} />
          {beat >= 1 && <Proceso e={e} a={A} b={[V, pS]} tipo="S" rotulo off={[-34, 22]} />}
          <EstadoPV e={e} p={A} label="A" />
          <Segmento e={e} a={[V, 0]} b={[V, pT]} color={CAL.muted} width={1.6} dashed />
          <EstadoPV e={e} p={[V, pT]} label="B" off={[16, -4]} color={CAL.bad} />
          {beat >= 1 && <EstadoPV e={e} p={[V, pS]} label="C" off={[16, 4]} color={CAL.p} />}
        </>
      )}
    </Grafica>
  );
}

function LeyesFigure({ beat }: { beat: number }) {
  const A = [1.7, 6] as const;
  const B = [6.2, 6 * (1.7 / 6.2) ** G] as const;
  return (
    <Grafica label="Estados inicial y final de una expansión adiabática" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && <Trabajo e={e} a={A} b={B} tipo="S" />}
          <Proceso e={e} a={A} b={B} tipo="S" rotulo off={[34, -14]} />
          <EstadoPV e={e} p={A} label="1" off={[-14, -6]} />
          <EstadoPV e={e} p={B} label="2" />
          <Rotulo e={e} x={A[0]} y={A[1]} dx={12} dy={-4} size={17} bold color={CAL.muted} anchor="start">p₁, V₁, T₁</Rotulo>
          <Rotulo e={e} x={B[0]} y={B[1]} dx={0} dy={-38} size={17} bold color={CAL.muted}>p₂, V₂, T₂</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={3.1} y={0.8} size={18} bold color={CAL.g}>W = −ΔU</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ d, solved, onChange }: { d: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const p = d / 10;
  return (
    <Grafica
      label="Reto: presión final de una expansión adiabática hasta el doble de volumen"
      vista={{ xMin: -0.22, xMax: 3, yMin: -0.35, yMax: 4.8 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[1, 2].map((v) => ({ v, label: String(v) }))}
      yMarcas={[1, 2, 3, 4].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={350} y={40} w={110} lines={[`p = ${n(p)} bar`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(R7.V))}
            y={q(e.Y(p))}
            label={`Presión final: ${n(p)} bar`}
            color={color}
            step={e.Y(0) - e.Y(0.1)}
            onMove={(_, my) => {
              const next = Math.min(R7.max, Math.max(R7.min, Math.round(e.unY(my) * 10)));
              if (next !== d) onChange(next);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[R7.V, 0]} b={[R7.V, 4.6]} color={CAL.muted} width={1.6} dashed />
          <Proceso e={e} a={R7.A} b={[R7.V, 2]} tipo="T" width={2} dashed flecha={false} />
          <Rotulo e={e} x={R7.V} y={2} dx={16} dy={-6} size={17} bold color={CAL.bad} anchor="start">isoterma</Rotulo>
          <Proceso e={e} a={R7.A} b={[R7.V, p]} tipo="S" color={color} />
          <EstadoPV e={e} p={R7.A} label="A" color={CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function F07Adiabatico() {
  const [state, setState] = useNotebookState("myt6-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.d) : null;
  return (
    <Leccion
      id="myt6-07"
      title="Proceso adiabático"
      level={LEVEL}
      dudas={F07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sin intercambio de calor",
          eyebrow: "aislado o muy rápido",
          textos: [
            <Fragment key={0}>
              <p>Un proceso es <strong>adiabático</strong> si no pasa calor: el gas está aislado o todo ocurre muy deprisa.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al expandirse trabaja sin recibir nada, y se enfría:</p>
              <Formula tex={String.raw`Q = 0`} />
              <Formula tex={String.raw`W = -\Delta U = -n\,c_V\,\Delta T`} />
              <Note tone="blue">Al comprimirlo ocurre lo contrario: se calienta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AisladoFigure beat={beat} />,
        },
        {
          titulo: "Más inclinada que la isoterma",
          eyebrow: "comparar desde A",
          textos: [
            <Fragment key={0}>
              <p>En una isoterma, la presión baja solo porque el gas ocupa más.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>En la adiabática baja además porque se enfría. Por eso cae más deprisa:</p>
              <Formula tex={String.raw`p\,V^{\gamma} = \text{cte}`} />
            </Fragment>,
          ],
          figura: (beat) => <ComparaFigure beat={beat} />,
        },
        {
          titulo: "Las tres leyes",
          eyebrow: "según los datos",
          textos: [
            <Fragment key={0}>
              <p>Con pV = nRT, la misma ley se escribe de tres formas:</p>
              <Formula tex={String.raw`p_1 V_1^{\gamma} = p_2 V_2^{\gamma}`} />
              <Formula tex={String.raw`T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}`} />
              <Formula tex={String.raw`\frac{T_2}{T_1} = \left(\frac{p_2}{p_1}\right)^{(\gamma - 1)/\gamma}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>El trabajo es el área, pero no hace falta integrar: sale de las temperaturas, W = −ΔU.</p>
            </Fragment>,
          ],
          figura: (beat) => <LeyesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un proceso adiabático",
        lead: <>Se conoce el estado inicial y un dato del final. Se piden los otros dos y el trabajo.</>,
        caption: "γ = 5/3 en monoatómicos y 7/5 en diatómicos.",
        steps: [
          { tex: String.raw`\gamma = \frac{c_p}{c_V}`, reason: "Se identifica el gas." },
          { tex: String.raw`p_2 = p_1\left(\frac{V_1}{V_2}\right)^{\gamma}`, reason: "Si se conocen los volúmenes." },
          { tex: String.raw`T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1}`, reason: "La temperatura, también con los volúmenes." },
          { tex: String.raw`T_2 = T_1\left(\frac{p_2}{p_1}\right)^{(\gamma - 1)/\gamma}`, reason: "Si se conocen las presiones." },
          { tex: String.raw`\Delta U = n\,c_V\,(T_2 - T_1)`, reason: "La energía interna, como siempre." },
          { tex: String.raw`Q = 0 \Rightarrow W = -\Delta U`, reason: "El trabajo sale sin integrar." },
        ],
      }}
      reto={{
        titulo: "Reto: por debajo de la isoterma",
        lead: <>Un gas <strong>diatómico</strong> se expande <strong>sin recibir calor</strong> de 1 L y <strong>4 bar</strong> hasta <strong>2 L</strong>. Coloca la presión final, redondeada a décimas.</>,
        caption: "Arrastra el estado final (de 0,1 en 0,1 bar).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure d={state.d} solved={result?.ok === true} onChange={(d) => setState({ d, checked: false })} />,
      }}
    />
  );
}
