"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { EstadoPV, Proceso, Trabajo } from "./gas";
import { F05_DOUBTS } from "./tema6-dudas";
import { LEVEL, R5, checkR5, type EstadoVp } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 5. Procesos isócoro e isobárico. */

type State = { q: EstadoVp; checked: boolean };
const INITIAL: State = { q: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.q) && s.q.length === 2 && enRango(s.q[0], R5.V.min, R5.V.max) && enRango(s.q[1], R5.p.min, R5.p.max, R5.p.step);
  return { q: ok ? s.q! : R5.initial, checked: s.checked === true };
};

function IsocoroFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Proceso isócoro: una línea vertical, sin área debajo" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(V) => 6.4 / V} from={0.8} to={7.8} color={CAL.muted} width={1.6} dashed />
          <Curva e={e} f={(V) => 17.6 / V} from={2.4} to={7.8} color={CAL.muted} width={1.6} dashed />
          <Rotulo e={e} x={7.3} y={0.3} size={17} bold color={CAL.muted}>T₁</Rotulo>
          <Rotulo e={e} x={7.3} y={2.9} size={17} bold color={CAL.muted}>T₂</Rotulo>
          <Proceso e={e} a={[3.2, 2]} b={[3.2, 5.5]} tipo="V" rotulo={beat ? "W = 0" : true} off={[-42, 6]} />
          <EstadoPV e={e} p={[3.2, 2]} label="1" off={[-12, 24]} />
          <EstadoPV e={e} p={[3.2, 5.5]} label="2" off={[14, -8]} />
        </>
      )}
    </Grafica>
  );
}

function IsobaricoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Proceso isobárico: una línea horizontal y un rectángulo debajo" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && <Trabajo e={e} a={[1.8, 4]} b={[6, 4]} tipo="p" />}
          <Curva e={e} f={(V) => 7.2 / V} from={1} to={7.8} color={CAL.muted} width={1.6} dashed />
          <Curva e={e} f={(V) => 24 / V} from={3.3} to={7.8} color={CAL.muted} width={1.6} dashed />
          <Rotulo e={e} x={7.3} y={1.3} size={17} bold color={CAL.muted}>T₁</Rotulo>
          <Rotulo e={e} x={7.3} y={3.7} size={17} bold color={CAL.muted}>T₂</Rotulo>
          <Proceso e={e} a={[1.8, 4]} b={[6, 4]} tipo="p" rotulo off={[0, -14]} />
          {beat >= 1 && <Rotulo e={e} x={3.5} y={0.7} size={18} bold color={CAL.g}>W = p ΔV</Rotulo>}
          <EstadoPV e={e} p={[1.8, 4]} label="1" />
          <EstadoPV e={e} p={[6, 4]} label="2" />
        </>
      )}
    </Grafica>
  );
}

function SeguidosFigure({ beat }: { beat: number }) {
  const [A, B, C] = [[1.8, 4.6], [5.4, 4.6], [5.4, 1.5333]] as const;
  return (
    <Grafica label="Un proceso isobárico seguido de uno isócoro que vuelve a la temperatura inicial" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && <Curva e={e} f={(V) => 8.28 / V} from={1.2} to={7.8} color={CAL.muted} width={1.8} dashed />}
          <Proceso e={e} a={A} b={B} tipo="p" rotulo off={[0, -14]} />
          <Proceso e={e} a={B} b={C} tipo="V" rotulo off={[38, 6]} />
          <EstadoPV e={e} p={A} label="A" off={[14, -12]} />
          <EstadoPV e={e} p={B} label="B" />
          <EstadoPV e={e} p={C} label="C" off={[14, -8]} />
          {beat >= 1 && <Rotulo e={e} x={3} y={1.7} size={18} bold color={CAL.muted}>T_A = T_C</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ q: [V, p], solved, onChange }: { q: EstadoVp; solved: boolean; onChange: (v: EstadoVp) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const pA = R5.A[1];
  return (
    <Grafica
      label="Reto: calentar a presión constante y enfriar a volumen constante"
      vista={{ xMin: -0.6, xMax: 8, yMin: -0.35, yMax: 4 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[2, 4, 6].map((v) => ({ v, label: String(v) }))}
      yMarcas={[1, 2, 3].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={340} y={24} w={120} lines={[`B: ${V} L; 3 bar`, `C: ${V} L; ${n(p)} bar`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(V))}
            y={q(e.Y(pA))}
            label={`Estado B: ${V} litros`}
            color={color}
            step={e.X(1) - e.X(0)}
            onMove={(mx) => {
              const next = Math.min(R5.V.max, Math.max(R5.V.min, Math.round(e.unX(mx))));
              if (next !== V) onChange([next, p]);
            }}
          />
          <DraggablePoint
            x={q(e.X(V))}
            y={q(e.Y(p))}
            label={`Estado C: ${n(p)} bar`}
            color={color}
            step={e.Y(0) - e.Y(R5.p.step)}
            onMove={(_, my) => {
              const next = Math.min(R5.p.max, Math.max(R5.p.min, Math.round(e.unY(my) / R5.p.step) * R5.p.step));
              if (next !== p) onChange([V, next]);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          {V !== R5.A[0] && <Proceso e={e} a={R5.A} b={[V, pA]} tipo="p" color={color} />}
          {p !== pA && <Proceso e={e} a={[V, pA]} b={[V, p]} tipo="V" color={color} />}
          <EstadoPV e={e} p={R5.A} label="A" color={CAL.f} />
          <Rotulo e={e} x={R5.A[0]} y={pA} dy={24} size={17} bold color={CAL.f}>300 K</Rotulo>
          <Rotulo e={e} x={V} y={pA} dy={-14} size={18} bold color={color}>B</Rotulo>
          <Rotulo e={e} x={V} y={p} dx={18} dy={6} size={18} bold color={color}>C</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function F05Isobaro() {
  const [state, setState] = useNotebookState("myt6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.q) : null;
  return (
    <Leccion
      id="myt6-05"
      title="Procesos isócoro e isobárico"
      level={LEVEL}
      dudas={F05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Isócoro",
          eyebrow: "a volumen constante",
          textos: [
            <Fragment key={0}>
              <p>El pistón no se mueve. Al calentar, la presión sube igual que la temperatura:</p>
              <Formula tex={String.raw`\frac{p_1}{T_1} = \frac{p_2}{T_2}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>No hay área debajo: todo el calor queda dentro del gas.</p>
              <Formula tex={String.raw`W = 0`} />
              <Formula tex={String.raw`Q = \Delta U = n\,c_V\,\Delta T`} />
            </Fragment>,
          ],
          figura: (beat) => <IsocoroFigure beat={beat} />,
        },
        {
          titulo: "Isobárico",
          eyebrow: "a presión constante",
          textos: [
            <Fragment key={0}>
              <p>La presión no cambia. Al calentar, el volumen crece igual que la temperatura:</p>
              <Formula tex={String.raw`\frac{V_1}{T_1} = \frac{V_2}{T_2}`} />
            </Fragment>,
            <Fragment key={1}>
              <Formula tex={String.raw`W = p\,\Delta V = n\,R\,\Delta T`} />
              <Formula tex={String.raw`Q = n\,c_p\,\Delta T`} />
              <Formula tex={String.raw`\Delta U = n\,c_V\,\Delta T`} />
            </Fragment>,
          ],
          figura: (beat) => <IsobaricoFigure beat={beat} />,
        },
        {
          titulo: "Uno detrás de otro",
          eyebrow: "por tramos",
          textos: [
            <Fragment key={0}>
              <p>El estado final de un proceso es el inicial del siguiente. Se calcula tramo a tramo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si C está a la misma temperatura que A, la energía interna no ha cambiado en total, pero sí ha habido trabajo y calor:</p>
              <Formula tex={String.raw`\Delta U = 0 \Rightarrow Q = W`} />
            </Fragment>,
          ],
          figura: (beat) => <SeguidosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: isócoro e isobárico",
        lead: <>Se da un estado y el dato final de un proceso a volumen o a presión constante. Se piden el estado final, Q, W y ΔU.</>,
        caption: "Mismas fórmulas para enfriar: ΔT es negativo y los signos cambian solos.",
        steps: [
          { tex: String.raw`\frac{p_1}{T_1} = \frac{p_2}{T_2} \quad\text{o}\quad \frac{V_1}{T_1} = \frac{V_2}{T_2}`, reason: "Se halla el estado final, con T en kelvin." },
          { tex: String.raw`\Delta U = n\,c_V\,(T_2 - T_1)`, reason: "En los dos procesos." },
          { tex: String.raw`W = 0 \quad\text{o}\quad W = p\,(V_2 - V_1)`, reason: "Cero en el isócoro; un rectángulo en el isobárico." },
          { tex: String.raw`Q = \Delta U + W`, reason: "Tiene que coincidir con la fórmula directa del calor." },
          { tex: String.raw`n\,R\,\Delta T = \Delta(p\,V)`, reason: "Si no se conocen los moles, se usa el producto p·V." },
        ],
      }}
      reto={{
        titulo: "Reto: calentar y volver a enfriar",
        lead: <>El gas está en A a <strong>300 K</strong>. Se calienta a presión constante hasta <strong>600 K</strong> (B) y se enfría a volumen constante hasta <strong>300 K</strong> (C). Coloca B y C.</>,
        caption: "Arrastra B (de litro en litro) y C (de 0,5 en 0,5 bar).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure q={state.q} solved={result?.ok === true} onChange={(q) => setState({ q, checked: false })} />,
      }}
    />
  );
}
