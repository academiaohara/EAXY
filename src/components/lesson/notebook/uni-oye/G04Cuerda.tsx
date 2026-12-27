"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Bolita, Cota, Ejes, Trazo, ex, ey, type Eje } from "./onda";
import { LEVEL, R4, checkR4 } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";

const coseno = (lam: number) => (x: number) => Math.cos((2 * Math.PI * x) / lam);

function TensionFigure({ beat }: { beat: number }) {
  const e: Eje = { x0: 60, x1: 340, cy: 160, h: 50, max: 4, A: 1 };
  return (
    <Lienzo label="Cuerda tensada por una pesa que pasa por una polea">
      <Trazo e={e} f={(x) => Math.sin(Math.PI * x)} />
      <rect x={46} y={130} width={14} height={60} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2} />
      <line x1={340} y1={160} x2={380} y2={160} stroke={CAL.f} strokeWidth={3} />
      <circle cx={380} cy={182} r={22} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2.5} />
      <line x1={402} y1={182} x2={402} y2={235} stroke={CAL.f} strokeWidth={3} />
      <rect x={378} y={235} width={48} height={46} rx={4} fill="#cbd5e1" stroke={CAL.ink} strokeWidth={2} />
      {beat >= 1 && (
        <>
          <FlechaPx x1={330} y1={90} x2={430} y2={90} color={CAL.ok} width={4} />
          <T x={380} y={78} size={19} bold color={CAL.ok}>tensión F</T>
          <T x={190} y={260} size={19} bold color={CAL.p}>μ = masa / longitud</T>
        </>
      )}
    </Lienzo>
  );
}

function FotoFigure({ beat }: { beat: number }) {
  const e: Eje = { x0: 60, x1: 430, cy: 165, h: 80, max: 4, A: 1 };
  return (
    <Lienzo label="La misma cuerda con el doble de velocidad tiene el doble de longitud de onda">
      <Ejes e={e} x="x" y="y" />
      <Trazo e={e} f={coseno(1.5)} />
      <Cota x0={ex(e, 0)} x1={ex(e, 1.5)} y={55} color={CAL.f}>λ = v / f</Cota>
      {beat >= 1 && (
        <>
          <Trazo e={e} f={coseno(3)} color={CAL.g} dashed />
          <Cota x0={ex(e, 0)} x1={ex(e, 3)} y={292} color={CAL.g}>con 2v, el doble de λ</Cota>
        </>
      )}
    </Lienzo>
  );
}

function VelocidadFigure({ beat }: { beat: number }) {
  const e: Eje = { x0: 60, x1: 430, cy: 165, h: 80, max: 2, A: 1 };
  return (
    <Lienzo label="Historia de un punto: su velocidad es máxima al pasar por el centro">
      <Ejes e={e} x="t" y="y" />
      <Trazo e={e} f={(t) => Math.sin(2 * Math.PI * t)} color={CAL.g} />
      <Bolita e={e} x={0.25} y={1} />
      <T x={ex(e, 0.25) + 12} y={ey(e, 1) - 4} size={17} bold color={CAL.p} anchor="start">velocidad nula</T>
      {beat >= 1 && (
        <>
          <Bolita e={e} x={1} y={0} color={CAL.ok} />
          <FlechaPx x1={ex(e, 1) - 12} y1={200} x2={ex(e, 1) - 12} y2={120} color={CAL.ok} width={4} />
          <T x={ex(e, 1) - 22} y={112} size={17} bold color={CAL.ok} anchor="end">máxima: Aω</T>
        </>
      )}
    </Lienzo>
  );
}

type State = { lam: number; checked: boolean };
const INITIAL: State = { lam: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { lam: enRango(s.lam, R4.min, R4.max, R4.paso) ? s.lam : R4.inicial, checked: s.checked === true };
};
const G: Eje = { x0: 60, x1: 444, cy: 180, h: 80, max: 6, A: 1 };

export default function G04Cuerda() {
  const [state, setState] = useNotebookState("oye7-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.lam) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye7-04"
      title="Ondas en una cuerda"
      level={LEVEL}
      dudas={G04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Quién fija la velocidad", eyebrow: "tensión y masa",
          textos: [
            <p key="a">Una cuerda tensada por una pesa.</p>,
            <Fragment key="b">
              <p>La velocidad depende solo de la cuerda: de su tensión y de su masa por metro.</p>
              <Formula tex={String.raw`v = \sqrt{\dfrac{F}{\mu}}`} />
            </Fragment>,
          ],
          figura: (beat) => <TensionFigure beat={beat} />,
        },
        {
          titulo: "Qué cambia al tensar", eyebrow: "foto de la cuerda",
          textos: [
            <p key="a">Quien agita el extremo fija la frecuencia; la longitud de onda sale de v y f.</p>,
            <p key="b">Si la velocidad se duplica y la frecuencia no cambia, cada onda ocupa el doble.</p>,
          ],
          figura: (beat) => <FotoFigure beat={beat} />,
        },
        {
          titulo: "La velocidad de un punto", eyebrow: "gráfica en t",
          textos: [
            <p key="a">Un punto de la cuerda hace un movimiento armónico: en los extremos se para.</p>,
            <Fragment key="b">
              <p>Al pasar por el centro va lo más deprisa posible.</p>
              <Note tone="red">«Hace N ciclos en un tiempo» da la frecuencia: f = N dividido entre el tiempo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VelocidadFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una onda en una cuerda",
        lead: "Se conocen la tensión o μ, la distancia entre crestas y cuántas veces oscila un punto.",
        caption: "Distancia entre dos crestas seguidas: λ.",
        steps: [
          { tex: String.raw`f = \dfrac{N}{t}`, reason: "Ciclos entre tiempo." },
          { tex: String.raw`v = \lambda\,f`, reason: "Velocidad de propagación." },
          { tex: String.raw`\mu = \dfrac{F}{v^2}`, reason: "Se despeja de v = √(F/μ)." },
          { tex: String.raw`v_{y,max} = A\,2\pi f`, reason: "Velocidad transversal máxima." },
        ],
      }}
      reto={{
        titulo: "Reto: cuatro veces más tensa",
        lead: <>En una cuerda, λ = <strong>2 m</strong>. La tensión se multiplica por <strong>4</strong> sin cambiar la frecuencia. Coloca la siguiente cresta.</>,
        caption: "Arrastra la segunda cresta.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: nueva longitud de onda al tensar la cuerda" interactive>
            <Ejes e={G} x="x (m)" y="y" marcas={[1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} />
            <Trazo e={G} f={coseno(2)} color={CAL.muted} width={2} dashed />
            <Trazo e={G} f={coseno(state.lam)} color={color} />
            <Bolita e={G} x={0} y={1} color={CAL.f} />
            <T x={300} y={50} size={17} color={CAL.muted}>antes: discontinua</T>
            <DraggablePoint
              x={ex(G, state.lam)} y={ey(G, 1)} step={32} color={color}
              label={`Segunda cresta en x = ${state.lam} metros`}
              onMove={(mx) => setState({ lam: Math.min(R4.max, Math.max(R4.min, Math.round((mx - G.x0) / 32) / 2)), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
