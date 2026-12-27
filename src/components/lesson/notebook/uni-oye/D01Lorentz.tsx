"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, Vec } from "./espira";
import { D01_DOUBTS } from "./tema4-dudas";
import { LEVEL, R1, RUMBOS, VEC, checkR1, fuerzaPlana, type Rumbo } from "./tema4";
import { Carga, Perp, Traza, arco } from "./tema4-piezas";

/** Ondas y Electromagnetismo · Tema 4 · 1. Fuerza de Lorentz. */

type State = { v: Rumbo; checked: boolean };
const INITIAL: State = { v: R1.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: RUMBOS.includes(s.v as Rumbo) ? s.v! : R1.inicial, checked: s.checked === true };
};

function AnguloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Velocidad y campo en el plano del papel; la fuerza sale perpendicular a los dos">
      <Vec x1={140} y1={230} x2={380} y2={230} color={EM.B} label="B" />
      <Vec x1={140} y1={230} x2={275} y2={95} color={EM.v} label="v" lx={290} ly={92} />
      <Traza d={arco(140, 230, 50, 0, 45)} color={CAL.muted} />
      <T x={208} y={210} size={19}>θ</T>
      <Carga x={140} y={230} signo={1} />
      {beat >= 1 && (
        <>
          <Perp x={90} y={140} sentido="entrante" color={EM.F} />
          <T x={90} y={106} size={19} bold color={EM.F}>F</T>
          <T x={240} y={288} size={18}>F entra en el papel: perpendicular a v y a B</T>
        </>
      )}
    </Lienzo>
  );
}

function CicloFigure({ beat }: { beat: number }) {
  const nodos = [
    { n: "i", x: 240, y: 70, c: CAL.ink },
    { n: "j", x: 330, y: 215, c: CAL.ink },
    { n: "k", x: 150, y: 215, c: CAL.ink },
  ];
  return (
    <Lienzo label="Ciclo de los vectores i, j, k para el producto vectorial">
      <Traza d={arco(240, 165, 96, 68, -10)} color={EM.F} w={3.5} />
      <Traza d={arco(240, 165, 96, -52, -128)} color={EM.F} w={3.5} />
      <Traza d={arco(240, 165, 96, -170, -248)} color={EM.F} w={3.5} />
      {[[-10, 318], [-128, 0], [-248, 0]].map(([a]) => {
        const t = (a! * Math.PI) / 180;
        const x = q(240 + 96 * Math.cos(t));
        const y = q(165 - 96 * Math.sin(t));
        return <path key={a} d="M10,0 L-7,-8 L-7,8 Z" fill={EM.F} transform={`translate(${x} ${y}) rotate(${90 - a!})`} />;
      })}
      {nodos.map((p) => (
        <g key={p.n}>
          <circle cx={p.x} cy={p.y} r={22} fill="#ffffff" stroke={p.c} strokeWidth={2} />
          <T x={p.x} y={p.y + 8} size={24} bold>{p.n}</T>
        </g>
      ))}
      <T x={240} y={295} size={18}>{beat ? "contra el giro, el resultado cambia de signo" : "siguiendo el giro: i × j = k"}</T>
    </Lienzo>
  );
}

function SignoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con B entrante, una carga positiva se desvía hacia arriba y una negativa hacia abajo">
      <Campo x={60} y={30} w={390} h={260} sentido="entrante" paso={52} />
      <Vec x1={110} y1={160} x2={215} y2={160} color={EM.v} label="v" />
      <Carga x={110} y={160} signo={beat ? -1 : 1} />
      <Vec x1={110} y1={beat ? 176 : 144} x2={110} y2={beat ? 260 : 60} label="F" lx={86} ly={beat ? 250 : 80} />
      <Traza d={beat ? arco(110, 300, 140, 90, 30) : arco(110, 20, 140, -90, -30)} dashed />
    </Lienzo>
  );
}

const PUNTA: Record<Rumbo, [number, number]> = { derecha: [325, 160], arriba: [240, 75], izquierda: [155, 160], abajo: [240, 245] };

function RetoFigure({ v, solved, ver, onChange }: { v: Rumbo; solved: boolean; ver: boolean; onChange: (v: Rumbo) => void }) {
  const [px, py] = PUNTA[v];
  const [fx, fy] = fuerzaPlana(R1.q, VEC[v], R1.bz);
  return (
    <Lienzo label="Reto: orienta la velocidad del electrón" interactive>
      <Campo x={60} y={30} w={390} h={260} sentido="entrante" paso={52} />
      <Vec x1={240} y1={160} x2={px} y2={py} color={solved ? CAL.ok : EM.v} />
      {ver && <Vec x1={240} y1={160} x2={240 + fx * 62} y2={160 - fy * 62} label="F" lx={240 + fx * 84} ly={166 - fy * 84} />}
      <Carga x={240} y={160} signo={-1} />
      <T x={240} y={20} size={18} bold color={EM.B}>B entrante</T>
      <DraggablePoint
        x={px}
        y={py}
        label={`Velocidad del electrón: hacia ${v}`}
        color={solved ? CAL.ok : EM.v}
        step={170}
        onMove={(mx, my) => {
          const dx = mx - 240;
          const dy = my - 160;
          const n: Rumbo = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? "derecha" : "izquierda") : dy < 0 ? "arriba" : "abajo";
          if (n !== v) onChange(n);
        }}
      />
    </Lienzo>
  );
}

export default function D01Lorentz() {
  const [state, setState] = useNotebookState("oye4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.v) : null;
  return (
    <Leccion
      id="oye4-01"
      title="Fuerza de Lorentz"
      level={LEVEL}
      dudas={D01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Solo si se mueve",
          eyebrow: "fuerza magnética",
          textos: [
            <p key={0}>Un campo magnético empuja a una carga que <strong>se mueve</strong> cruzando las líneas del campo.</p>,
            <Fragment key={1}>
              <Formula tex={String.raw`\vec{F} = q\,\vec{v}\times\vec{B}`} />
              <Formula tex={String.raw`F = |q|\,v\,B\,\sin\theta`} />
              <Note>En reposo, o con v paralela a B, la fuerza es nula.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AnguloFigure beat={beat} />,
        },
        {
          titulo: "Hacia dónde apunta",
          eyebrow: "producto vectorial",
          textos: [
            <Fragment key={0}>
              <p>Con componentes, basta el ciclo i, j, k:</p>
              <Formula tex={String.raw`\vec i\times\vec j=\vec k;\;\; \vec j\times\vec k=\vec i;\;\; \vec k\times\vec i=\vec j`} />
            </Fragment>,
            <Fragment key={1}>
              <p>En el orden contrario sale con signo menos, y un vector por sí mismo da cero.</p>
              <Note>x a la derecha, y arriba, z saliendo del papel.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CicloFigure beat={beat} />,
        },
        {
          titulo: "El signo de la carga",
          eyebrow: "positiva y negativa",
          textos: [
            <p key={0}>Carga <strong>positiva</strong>: la fuerza va como v × B. Aquí, hacia arriba.</p>,
            <Fragment key={1}>
              <p>Carga <strong>negativa</strong>: exactamente al revés.</p>
              <Note tone="red">Es el fallo más repetido con electrones.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SignoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la fuerza",
        lead: "Se conocen la carga, su velocidad y el campo. Se piden sentido y módulo.",
        caption: "La fuerza es perpendicular a v: cambia la dirección, no la rapidez.",
        steps: [
          { tex: String.raw`\vec{v}\times\vec{B}`, reason: "Primero el sentido, con la mano derecha o el ciclo i, j, k." },
          { tex: String.raw`\vec{F} = q\,\vec{v}\times\vec{B}`, reason: "Si q es negativa, se invierte." },
          { tex: String.raw`F = |q|\,v\,B\,\sin\theta`, reason: "El módulo, con el ángulo entre v y B." },
        ],
      }}
      reto={{
        titulo: "Reto: que la fuerza suba",
        lead: <>Un <strong>electrón</strong> en un campo entrante. Orienta su velocidad para que la fuerza apunte <strong>hacia arriba</strong>.</>,
        caption: "Arrastra la punta de la velocidad. La fuerza aparece al comprobar.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} ver={state.checked} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
