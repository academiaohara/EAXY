"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, Trayectoria, enRejilla } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Cuerda, FZ, Fuerza, Linea, PuntoPx, Superficie } from "./escenas";
import { B08_DOUBTS } from "./tema2-dudas";
import { LEVEL, R8, checkR8 } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 8. Momento angular y fuerzas centrales. */

type State = { punta: Cx; checked: boolean };
const INITIAL: State = { punta: R8.punta, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { punta: enRejilla(s.punta, R8.min, R8.max) ? s.punta : R8.punta, checked: s.checked === true };
};

const Saliente = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <g>
    <circle cx={x} cy={y} r={12} fill="none" stroke={CAL.ok} strokeWidth={2.4} />
    <circle cx={x} cy={y} r={3.6} fill={CAL.ok} />
    <T x={x - 18} y={y + 6} size={19} bold color={CAL.ok} anchor="end">{label}</T>
  </g>
);

function MomentoFigure({ beat }: { beat: number }) {
  const o = [110, 250] as const;
  const p = [330, 170] as const;
  // Velocidad hacia arriba y a la derecha; el brazo es la distancia de O a su recta.
  const u = [0.5, -Math.sqrt(3) / 2] as const;
  const s = (o[0] - p[0]) * u[0] + (o[1] - p[1]) * u[1];
  const pie = [p[0] + s * u[0], p[1] + s * u[1]] as const;
  return (
    <Lienzo label="Momento angular de una partícula respecto a O: vector de posición, velocidad y brazo">
      <Fuerza p={o} v={[p[0] - o[0] - 6, p[1] - o[1] + 2]} color={CAL.axis} label="r" off={[-108, 24]} />
      <Fuerza p={p} v={[u[0] * 110, u[1] * 110]} color={CAL.p} label="mv" off={[26, 6]} />
      {beat >= 1 && (
        <>
          <Linea a={p} b={[pie[0] - u[0] * 14, pie[1] - u[1] * 14]} />
          <Linea a={o} b={pie} color={CAL.g} dashed={false} width={3} />
          <T x={(o[0] + pie[0]) / 2} y={(o[1] + pie[1]) / 2 + 26} size={18} bold color={CAL.g}>brazo</T>
        </>
      )}
      <PuntoPx p={p} r={8} color={CAL.f} />
      <PuntoPx p={o} r={5} />
      <T x={o[0] - 6} y={o[1] + 26} size={18} bold>O</T>
      <Saliente x={70} y={200} label="L" />
    </Lienzo>
  );
}

function FuerzaFigure({ beat }: { beat: number }) {
  const o = [200, 34] as const;
  const p = [330, 200] as const;
  return (
    <Lienzo label="Momento del peso de un péndulo respecto al punto de suspensión: peso por brazo">
      <Superficie x1={150} y1={34} x2={250} y2={34} lado={-1} />
      <Linea a={o} b={[200, 270]} />
      <Cuerda d="M200,34 L330,200" />
      <Fuerza p={p} v={[0, 92]} color={FZ.P} label="mg" off={[26, 0]} />
      <Fuerza p={p} v={[-52, -66]} color={FZ.T} label="T" off={[-16, 8]} />
      {beat >= 1 && (
        <>
          <Linea a={p} b={[330, 34]} />
          <Linea a={o} b={[330, 34]} color={CAL.g} dashed={false} width={3} />
          <T x={288} y={62} size={18} bold color={CAL.g}>brazo</T>
        </>
      )}
      <PuntoPx p={p} r={11} color={CAL.f} />
      <PuntoPx p={o} r={5} />
      <T x={184} y={58} size={18} bold>O</T>
    </Lienzo>
  );
}

const A = 3;
const B = Math.sqrt(8);
const elipse = (t: number): Cx => [-1 + A * Math.cos(t), B * Math.sin(t)];

function CentralFigure({ beat }: { beat: number }) {
  const p = elipse(1.9);
  return (
    <PlanoUnidad label="Fuerza central: apunta siempre a O; cerca de O la partícula va más deprisa" centro={[-0.6, 0.3]} alto={8.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={elipse} desde={0} hasta={2 * Math.PI} color={CAL.muted} flecha={0.9} />
          <Punto e={e} x={0} y={0} color={CAL.ink} r={6} />
          <Rotulo e={e} x={0} y={0} dx={14} dy={22} size={18} bold>O</Rotulo>
          {beat === 0 ? (
            <>
              <Vector e={e} a={p} b={[p[0] * 0.45, p[1] * 0.45]} color={FZ.T} width={3} />
              <Rotulo e={e} x={p[0] * 0.6} y={p[1] * 0.6} dx={-14} dy={4} anchor="end" size={18} bold color={FZ.T}>F</Rotulo>
              <Punto e={e} x={p[0]} y={p[1]} color={CAL.p} r={7} />
            </>
          ) : (
            <>
              <Vector e={e} a={[2, 0]} b={[2, 3]} color={CAL.p} width={3} />
              <Rotulo e={e} x={2} y={3} dx={12} dy={10} anchor="start" size={18} bold color={CAL.p}>v₁</Rotulo>
              <Vector e={e} a={[-4, 0]} b={[-4, -1.5]} color={CAL.p} width={3} />
              <Rotulo e={e} x={-4} y={-1.5} dx={-12} dy={6} anchor="end" size={18} bold color={CAL.p}>v₂</Rotulo>
              <Punto e={e} x={2} y={0} color={CAL.p} r={7} />
              <Punto e={e} x={-4} y={0} color={CAL.p} r={7} />
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ punta, solved, onChange }: { punta: Cx; solved: boolean; onChange: (z: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad label="Reto: dibujar la velocidad en el punto más alejado de O" centro={[-1.4, 0]} alto={9.4} ejes={["x", "y"]} interactive>
      {(e) => (
        <>
          <Trayectoria e={e} f={elipse} desde={0} hasta={2 * Math.PI} color={CAL.muted} />
          <Punto e={e} x={0} y={0} color={CAL.ink} r={6} />
          <Rotulo e={e} x={0} y={0} dx={14} dy={22} size={18} bold>O</Rotulo>
          <Vector e={e} a={R8.cerca} b={[2, 4]} color={CAL.f} width={3} />
          <Rotulo e={e} x={2} y={4} dx={12} dy={10} anchor="start" size={18} bold color={CAL.f}>4 m/s</Rotulo>
          <Punto e={e} x={2} y={0} color={CAL.f} r={7} />
          <Vector e={e} a={R8.lejos} b={punta} color={color} width={3.2} />
          <Punto e={e} x={-4} y={0} color={color} r={7} />
          <ArrastreRejilla e={e} z={punta} label={`Punta de la velocidad: (${punta[0]}; ${punta[1]})`} min={R8.min} max={R8.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function B08Angular() {
  const [state, setState] = useNotebookState("myt2-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.punta) : null;
  return (
    <Leccion
      id="myt2-08"
      title="Momento angular y fuerzas centrales"
      level={LEVEL}
      dudas={B08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Momento angular",
          eyebrow: "cuánto gira una partícula alrededor de un punto",
          textos: [
            <>
              <p>El momento angular, o cinético, de una partícula respecto a un punto O es el producto vectorial de su posición por su cantidad de movimiento:</p>
              <Formula tex={String.raw`\vec L_O = \vec r \times m\vec v`} />
              <p>Es perpendicular al plano de los dos vectores. Aquí sale hacia ti.</p>
            </>,
            <>
              <p>Su módulo es <M tex="mv" /> por el <strong>brazo</strong>, la distancia de O a la recta de la velocidad:</p>
              <Formula tex={String.raw`L_O = m\,v\,r\,\mathrm{sen}\,\theta`} />
              <Note tone="red">Depende del punto O elegido. Una partícula que va en línea recta también tiene momento angular respecto a un punto de fuera de la recta.</Note>
            </>,
          ],
          figura: (beat) => <MomentoFigure beat={beat} />,
        },
        {
          titulo: "Momento de una fuerza",
          eyebrow: "lo que cambia el momento angular",
          textos: [
            <>
              <p>El momento de una fuerza respecto a O se define igual:</p>
              <Formula tex={String.raw`\vec M_O = \vec r \times \vec F`} />
              <p>Si la recta de la fuerza pasa por O, su momento es nulo. Le pasa a la tensión en el péndulo.</p>
            </>,
            <>
              <p>El peso sí tiene brazo. Es la causa de que el momento angular cambie:</p>
              <Formula tex={String.raw`\vec M_O = \frac{d\vec L_O}{dt}`} />
              <Note tone="blue">Es la segunda ley escrita para giros: la fuerza cambia la cantidad de movimiento y el momento, el momento angular.</Note>
            </>,
          ],
          figura: (beat) => <FuerzaFigure beat={beat} />,
        },
        {
          titulo: "Fuerzas centrales",
          eyebrow: "el momento angular se conserva",
          textos: [
            <>
              <p>Una fuerza es <strong>central</strong> si apunta siempre a un punto fijo O, como la gravedad del Sol o la cuerda que tira de una bola que gira. Es paralela a <M tex="\vec r" />, así que su momento es nulo:</p>
              <Formula tex={String.raw`\vec M_O = \vec 0 \Rightarrow \vec L_O\ \text{constante}`} />
            </>,
            <>
              <p>En los puntos en los que la velocidad es perpendicular a la posición, queda:</p>
              <Formula tex={String.raw`r_1 v_1 = r_2 v_2`} />
              <Note tone="blue">Al acercarse a O, la partícula va más deprisa; al alejarse, más despacio.</Note>
            </>,
          ],
          figura: (beat) => <CentralFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: conservación del momento angular",
        lead: <>Cambia la distancia al centro, porque se recoge la cuerda o porque la órbita no es circular, y se pide la nueva velocidad.</>,
        caption: "Si se conocen los vectores en función del tiempo, se deriva para tener la fuerza y se hacen los productos vectoriales.",
        steps: [
          { tex: String.raw`\vec M_O = \vec r \times \vec F`, reason: "Se comprueba que todas las fuerzas, o su suma, pasan por O." },
          { tex: String.raw`\vec M_O = \vec 0 \Rightarrow L_1 = L_2`, reason: "Si es así, el momento angular respecto a O no cambia." },
          { tex: String.raw`m r_1 v_1 = m r_2 v_2 \Rightarrow v_2 = v_1\frac{r_1}{r_2}`, reason: "Con la velocidad perpendicular al radio en los dos momentos." },
          { tex: String.raw`F_2 = m\frac{v_2^2}{r_2}`, reason: "En una circunferencia, con la nueva velocidad se halla la nueva fuerza hacia el centro." },
        ],
      }}
      reto={{
        titulo: "Reto: más lejos, más despacio",
        lead: <>La partícula recorre la elipse atraída siempre hacia O. A <strong>2 m</strong> de O va a 4 m/s hacia arriba. Dibuja su velocidad cuando está al otro lado, a <strong>4 m</strong>.</>,
        caption: "Arrastra la punta del vector. Cada cuadro vale 1 m o 1 m/s.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure punta={state.punta} solved={result?.ok === true} onChange={(punta) => setState({ punta, checked: false })} />,
      }}
    />
  );
}
