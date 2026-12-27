"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { Encerrada, EstadoPV, Proceso } from "./gas";
import { F08_DOUBTS } from "./tema6-dudas";
import { LEVEL, R8, neto, tempC, checkR8, type EstadoVp } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 8. Ciclos y tabla de estados. */

type State = { q: EstadoVp; checked: boolean };
const INITIAL: State = { q: R8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.q) && s.q.length === 2 && enRango(s.q[0], R8.V.min, R8.V.max) && enRango(s.q[1], R8.p.min, R8.p.max, R8.p.step);
  return { q: ok ? s.q! : R8.initial, checked: s.checked === true };
};

function SentidoFigure({ beat }: { beat: number }) {
  const [A, B, C] = [[1.8, 1.7], [1.8, 5.6], [5.9288, 1.7]] as const;
  const lados = [{ a: A, b: B, tipo: "V" }, { a: B, b: C, tipo: "T" }, { a: C, b: A, tipo: "p" }] as const;
  return (
    <Grafica label="Un ciclo recorrido en sentido horario y en sentido antihorario" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Encerrada e={e} lados={[...lados]} color={beat ? CAL.f : CAL.g} />
          {lados.map((l) => (
            <Proceso key={l.tipo} e={e} a={beat ? l.b : l.a} b={beat ? l.a : l.b} tipo={l.tipo} />
          ))}
          <Rotulo e={e} x={2.65} y={2.25} size={18} bold color={beat ? CAL.f : CAL.g}>{beat ? "W < 0" : "W > 0"}</Rotulo>
          <Rotulo e={e} x={5.4} y={5} size={19} bold color={CAL.muted}>{beat ? "antihorario" : "horario"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function TablaEstadosFigure({ beat }: { beat: number }) {
  const F = [
    { t: "A", v: ["1", "6", "300"], y: 118 },
    { t: "B", v: ["3", "2", "300"], y: 172 },
    { t: "C", v: ["3", "6", "900"], y: 226 },
  ];
  const dado = (t: string, k: number) => t === "A" || (t === "B" && k === 0) || (t === "C" && k === 1);
  return (
    <Lienzo label="Tabla con la presión, el volumen y la temperatura de los tres estados de un ciclo">
      {["p (bar)", "V (L)", "T (K)"].map((h, k) => <T key={h} x={170 + k * 110} y={64} size={19} bold color={CAL.muted}>{h}</T>)}
      <Linea a={[50, 82]} b={[440, 82]} dashed={false} color={CAL.axis} />
      {F.map((f) => (
        <g key={f.t}>
          <T x={82} y={f.y} size={22} bold>{f.t}</T>
          {f.v.map((v, k) => (
            <T key={k} x={170 + k * 110} y={f.y} size={21} bold color={dado(f.t, k) ? CAL.f : CAL.ok}>{dado(f.t, k) || beat ? v : "?"}</T>
          ))}
          <Linea a={[50, f.y + 20]} b={[440, f.y + 20]} dashed={false} color={CAL.grid} />
        </g>
      ))}
      <T x={245} y={284} size={18} bold color={CAL.muted}>A → B isotermo; B → C isobárico; C → A isócoro</T>
    </Lienzo>
  );
}

function RendimientoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Del calor absorbido en un ciclo, una parte es trabajo y el resto se cede">
      <BarraCalor x={50} y={90} px={38} h={52} partes={[{ v: 10, label: "calor absorbido: 1000 J", color: CAL.bad }]} titulo="suma de los Q positivos" />
      <BarraCalor x={50} y={190} px={38} h={52} partes={[{ v: 3, label: "W: 300 J", color: CAL.g }, { v: 7, label: "calor cedido: 700 J", color: CAL.f }]} titulo="en qué se convierte" />
      {beat >= 1 && <T x={240} y={288} size={21} bold color={CAL.p}>η = 300/1000 = 0,30</T>}
    </Lienzo>
  );
}

function RetoFigure({ q: c, solved, onChange }: { q: EstadoVp; solved: boolean; onChange: (v: EstadoVp) => void }) {
  const [V, p] = c;
  const A = R8.A;
  const color = solved ? CAL.ok : CAL.p;
  const lados = [
    { a: A, b: [A[0], p], tipo: "V" },
    { a: [A[0], p], b: c, tipo: "p" },
    { a: c, b: [V, A[1]], tipo: "V" },
    { a: [V, A[1]], b: A, tipo: "p" },
  ] as { a: EstadoVp; b: EstadoVp; tipo: "V" | "p" }[];
  return (
    <Grafica
      label="Reto: ciclo rectangular con un trabajo y una temperatura máxima dados"
      vista={{ xMin: -0.6, xMax: 9, yMin: -0.4, yMax: 4.6 }}
      xLabel="V (L)"
      yLabel="p (bar)"
      xMarcas={[2, 4, 6, 8].map((v) => ({ v, label: String(v) }))}
      yMarcas={[1, 2, 3, 4].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={340} y={266 - 236} w={120} lines={solved ? [`W = ${neto(c)} J`, `T_C = ${tempC(c)} K`] : [`C: ${V} L; ${n(p)} bar`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(V))}
            y={q(e.Y(p))}
            label={`Estado C: ${V} litros y ${n(p)} bar`}
            color={color}
            step={36}
            onMove={(mx, my) => {
              const v = Math.min(R8.V.max, Math.max(R8.V.min, Math.round(e.unX(mx))));
              const w = Math.min(R8.p.max, Math.max(R8.p.min, Math.round(e.unY(my) / R8.p.step) * R8.p.step));
              if (v !== V || w !== p) onChange([v, w]);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Encerrada e={e} lados={lados} color={color} />
          {lados.map((l, k) => <Proceso key={k} e={e} a={l.a} b={l.b} tipo={l.tipo} color={color} />)}
          <EstadoPV e={e} p={A} label="A" off={[-14, 16]} color={CAL.f} />
          <Rotulo e={e} x={A[0]} y={A[1]} dy={30} dx={14} size={17} bold color={CAL.f} anchor="start">300 K</Rotulo>
          <Rotulo e={e} x={V} y={p} dx={14} dy={-12} size={18} bold color={color}>C</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function F08Ciclos() {
  const [state, setState] = useNotebookState("myt6-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.q) : null;
  return (
    <Leccion
      id="myt6-08"
      title="Ciclos y tabla de estados"
      level={LEVEL}
      dudas={F08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Volver al principio",
          eyebrow: "un ciclo",
          textos: [
            <Fragment key={0}>
              <p>En un <strong>ciclo</strong> el gas vuelve a su estado inicial. Su energía interna no cambia en total:</p>
              <Formula tex={String.raw`\Delta U = 0 \Rightarrow Q = W`} />
              <p>El trabajo es el <strong>área encerrada</strong>. En sentido horario es positivo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>En sentido antihorario es negativo: hay que darle trabajo al gas.</p>
            </Fragment>,
          ],
          figura: (beat) => <SentidoFigure beat={beat} />,
        },
        {
          titulo: "La tabla de estados",
          eyebrow: "lo primero que se hace",
          textos: [
            <Fragment key={0}>
              <p>Se escribe una fila por estado y se ponen los datos. Cada proceso da una igualdad con el estado siguiente.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Aquí, en la isoterma p·V no cambia y en la isobara, V/T tampoco. La última fila se comprueba con el proceso que cierra el ciclo.</p>
            </Fragment>,
          ],
          figura: (beat) => <TablaEstadosFigure beat={beat} />,
        },
        {
          titulo: "El rendimiento",
          eyebrow: "qué parte se aprovecha",
          textos: [
            <Fragment key={0}>
              <p>Del calor que absorbe el gas en un ciclo, una parte se convierte en trabajo y el resto se cede.</p>
            </Fragment>,
            <Fragment key={1}>
              <Formula tex={String.raw`\eta = \frac{W}{Q_{\text{abs}}}`} />
              <Note tone="red">En Q absorbido solo se suman los calores positivos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <RendimientoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un ciclo completo",
        lead: <>Se describen los procesos de un ciclo y algunos datos. Se piden los estados, los calores y trabajos de cada proceso y el rendimiento.</>,
        caption: "Es el esquema del segundo problema de casi todos los exámenes.",
        steps: [
          { tex: String.raw`p,\ V,\ T\ \text{en cada estado}`, reason: "Se dibuja el ciclo y se prepara la tabla con los datos." },
          { tex: String.raw`p\,V = n\,R\,T`, reason: "Completa el estado del que se conocen dos variables, o da los moles." },
          { tex: String.raw`\frac{V}{T},\ \frac{p}{T},\ p\,V,\ p\,V^{\gamma}`, reason: "Con lo que no cambia en cada proceso se pasa al estado siguiente." },
          { tex: String.raw`\Delta U = n\,c_V\,\Delta T`, reason: "En todos los procesos, con las temperaturas de la tabla." },
          { tex: String.raw`W \to Q = \Delta U + W`, reason: "Se calcula el trabajo de cada proceso y después el calor." },
          { tex: String.raw`\sum \Delta U = 0;\quad \sum Q = \sum W`, reason: "Se comprueba el ciclo." },
          { tex: String.raw`\eta = \frac{W}{Q_{\text{abs}}}`, reason: "Trabajo total entre calores positivos." },
        ],
      }}
      reto={{
        titulo: "Reto: un ciclo a medida",
        lead: <>El ciclo es un rectángulo con <strong>A a 300 K</strong>. Coloca C para que el gas realice <strong>200 J</strong> en cada vuelta y su temperatura máxima, en C, sea <strong>1200 K</strong>.</>,
        caption: "Arrastra C (de litro en litro y de 0,5 en 0,5 bar). 1 bar·L = 100 J.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure q={state.q} solved={result?.ok === true} onChange={(q) => setState({ q, checked: false })} />,
      }}
    />
  );
}
