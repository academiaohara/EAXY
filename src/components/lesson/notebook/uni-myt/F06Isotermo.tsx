"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { EstadoPV, Piston, Proceso, Trabajo } from "./gas";
import { F06_DOUBTS } from "./tema6-dudas";
import { LEVEL, R6, checkR6, type EstadoVp } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 6. Proceso isotermo. */

type State = { q: EstadoVp; checked: boolean };
const INITIAL: State = { q: R6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.q) && s.q.length === 2 && enRango(s.q[0], R6.V.min, R6.V.max) && enRango(s.q[1], R6.p.min, R6.p.max);
  return { q: ok ? s.q! : R6.initial, checked: s.checked === true };
};

function IsotermaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Proceso isotermo: una hipérbola y el área debajo" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && <Trabajo e={e} a={[1.6, 5.8]} b={[6.4, 1.45]} tipo="T" />}
          <Proceso e={e} a={[1.6, 5.8]} b={[6.4, 1.45]} tipo="T" rotulo off={[34, -14]} />
          <EstadoPV e={e} p={[1.6, 5.8]} label="1" />
          <EstadoPV e={e} p={[6.4, 1.45]} label="2" />
          {beat >= 1 && <Rotulo e={e} x={3.2} y={1} size={20} bold color={CAL.g}>W = Q</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function FamiliaFigure({ beat }: { beat: number }) {
  const T = [5, 12, 21];
  return (
    <Grafica label="Isotermas de tres temperaturas: cuanto más lejos del origen, más caliente" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {T.map((c, k) => (
            <Curva key={c} e={e} f={(V) => c / V} from={c / 7.2} to={7.2} color={[CAL.f, CAL.g, CAL.bad][k]} />
          ))}
          {T.map((c, k) => (
            <Rotulo key={c} e={e} x={7.2} y={c / 7.2} dx={14} dy={4} size={18} bold color={[CAL.f, CAL.g, CAL.bad][k]}>{["T₁", "T₂", "T₃"][k]}</Rotulo>
          ))}
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[1.9, 1.9]} b={[5.5, 5.5]} color={CAL.p} width={2.4} dashed />
              <Rotulo e={e} x={6.2} y={5.9} size={18} bold color={CAL.p}>más temperatura</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function FocoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Gas en contacto con un foco a temperatura constante, en expansión y en compresión">
      <rect x={90} y={244} width={300} height={44} rx={6} fill="#fee2e2" stroke={CAL.bad} strokeWidth={2} />
      <T x={330} y={273} size={19} bold color={CAL.bad}>foco a T</T>
      <Piston x={130} y={40} w={130} h={200} nivel={beat ? 0.4 : 0.62} vastago={22} />
      <FlechaPx x1={195} y1={beat ? 226 : 270} x2={195} y2={beat ? 272 : 224} color={CAL.bad} width={5} />
      <T x={212} y={274} size={20} bold color={CAL.bad} anchor="start">Q</T>
      <FlechaPx x1={296} y1={beat ? 74 : 134} x2={296} y2={beat ? 134 : 74} color={CAL.g} width={5} />
      <T x={312} y={110} size={20} bold color={CAL.g} anchor="start">W</T>
      <T x={312} y={170} size={19} bold color={CAL.muted} anchor="start">{beat ? "compresión:" : "expansión:"}</T>
      <T x={312} y={196} size={19} bold color={CAL.muted} anchor="start">{beat ? "Q y W negativos" : "Q y W positivos"}</T>
    </Lienzo>
  );
}

function RetoFigure({ q: [V, p], solved, onChange }: { q: EstadoVp; solved: boolean; onChange: (v: EstadoVp) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: estado final de una expansión isoterma"
      vista={{ xMin: -0.6, xMax: 9, yMin: -0.6, yMax: 7.8 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[2, 4, 6, 8].map((v) => ({ v, label: String(v) }))}
      yMarcas={[2, 4, 6].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={340} y={40} w={120} lines={[`B: ${V} L; ${p} bar`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(V))}
            y={q(e.Y(p))}
            label={`Estado B: ${V} litros y ${p} bar`}
            color={color}
            step={38}
            onMove={(mx, my) => {
              const v = Math.min(R6.V.max, Math.max(R6.V.min, Math.round(e.unX(mx))));
              const w = Math.min(R6.p.max, Math.max(R6.p.min, Math.round(e.unY(my))));
              if (v !== V || w !== p) onChange([v, w]);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[V, 0]} b={[V, p]} color={CAL.muted} width={1.6} dashed />
          <Segmento e={e} a={[0, p]} b={[V, p]} color={CAL.muted} width={1.6} dashed />
          {solved && <Proceso e={e} a={R6.A} b={[V, p]} tipo="T" color={color} />}
          <EstadoPV e={e} p={R6.A} label="A" color={CAL.f} />
          <Rotulo e={e} x={V} y={p} dx={14} dy={-12} size={18} bold color={color}>B</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function F06Isotermo() {
  const [state, setState] = useNotebookState("myt6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.q) : null;
  return (
    <Leccion
      id="myt6-06"
      title="Proceso isotermo"
      level={LEVEL}
      dudas={F06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "A temperatura constante",
          eyebrow: "una hipérbola",
          textos: [
            <Fragment key={0}>
              <p>Si T no cambia, el producto p·V tampoco:</p>
              <Formula tex={String.raw`p_1\,V_1 = p_2\,V_2`} />
              <p>La línea del diagrama se llama <strong>isoterma</strong>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>La energía interna no varía, así que todo el calor sale como trabajo:</p>
              <Formula tex={String.raw`\Delta U = 0`} />
              <Formula tex={String.raw`Q = W = n\,R\,T\,\ln\frac{V_2}{V_1}`} />
            </Fragment>,
          ],
          figura: (beat) => <IsotermaFigure beat={beat} />,
        },
        {
          titulo: "Una isoterma por temperatura",
          eyebrow: "cómo leer el diagrama",
          textos: [
            <Fragment key={0}>
              <p>Cada temperatura tiene su curva. No se cortan nunca.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Cuanto más lejos del origen, mayor es p·V y <strong>más caliente</strong> está el gas. Así se ve de un vistazo dónde está la temperatura máxima de un proceso.</p>
            </Fragment>,
          ],
          figura: (beat) => <FamiliaFigure beat={beat} />,
        },
        {
          titulo: "El foco",
          eyebrow: "quién da el calor",
          textos: [
            <Fragment key={0}>
              <p>Para que T no cambie, el gas tiene que estar en contacto con un <strong>foco</strong>. Al expandirse, toma de él el calor que convierte en trabajo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al comprimirlo, se lo devuelve.</p>
              <Note tone="red">Temperatura constante no significa que no haya calor.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FocoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un proceso isotermo",
        lead: <>Se conoce un estado y el volumen o la presión final, a temperatura constante. Se piden el estado final, el trabajo y el calor.</>,
        caption: "El logaritmo es neperiano. Si se comprime, sale negativo.",
        steps: [
          { tex: String.raw`p_2 = \frac{p_1\,V_1}{V_2}`, reason: "El estado final, con p·V constante." },
          { tex: String.raw`n\,R\,T = p_1\,V_1`, reason: "Si no se conocen los moles, este producto los sustituye." },
          { tex: String.raw`W = n\,R\,T\,\ln\frac{V_2}{V_1}`, reason: "El área bajo la isoterma." },
          { tex: String.raw`\ln\frac{V_2}{V_1} = \ln\frac{p_1}{p_2}`, reason: "Si se dan presiones, el cociente va al revés." },
          { tex: String.raw`\Delta U = 0 \Rightarrow Q = W`, reason: "El calor es igual al trabajo, con su mismo signo." },
        ],
      }}
      reto={{
        titulo: "Reto: el triple de volumen",
        lead: <>El gas está en A: <strong>2 L</strong> y <strong>6 bar</strong>. Se expande a temperatura constante hasta el <strong>triple</strong> de su volumen. Coloca el estado final, B.</>,
        caption: "Arrastra B por el diagrama (de litro en litro y de bar en bar).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure q={state.q} solved={result?.ok === true} onChange={(q) => setState({ q, checked: false })} />,
      }}
    />
  );
}
