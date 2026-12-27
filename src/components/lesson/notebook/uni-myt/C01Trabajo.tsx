"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, Linea, Superficie } from "./escenas";
import { C01_DOUBTS } from "./tema3-dudas";
import { LEVEL, R1, checkR1 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 1. Trabajo de una fuerza. */

type State = { f: [number, number]; checked: boolean };
const INITIAL: State = { f: [...R1.initial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.f) && s.f.length === 2 && [0, 1].every((k) => enRango(s.f![k], R1.min[k]!, R1.max[k]!, 1));
  return { f: ok ? [s.f![0], s.f![1]] : [...R1.initial], checked: s.checked === true };
};

function ConstanteFigure({ beat }: { beat: number }) {
  const p = [130, 190] as const;
  return (
    <Lienzo label="Una caja se desplaza hacia la derecha mientras se tira de ella con una fuerza inclinada">
      <Superficie x1={30} y1={220} x2={450} y2={220} />
      <Bloque p={[95, 220]} w={70} h={60} />
      <Bloque p={[345, 220]} w={70} h={60} dashed color={CAL.muted} />
      <FlechaPx x1={95} y1={256} x2={345} y2={256} color={CAL.muted} />
      <T x={220} y={282} size={18} bold color={CAL.muted}>d</T>
      <Fuerza p={p} v={[104, -78]} color={FZ.T} label="F" off={[14, -2]} />
      <T x={184} y={180} size={18} bold>θ</T>
      {beat >= 1 && (
        <>
          <Linea a={[234, 112]} b={[234, 190]} />
          <Fuerza p={p} v={[104, 0]} color={FZ.a} label="F cos θ" off={[40, 6]} />
        </>
      )}
    </Lienzo>
  );
}

function SignoFigure({ beat }: { beat: number }) {
  const casos = [
    { v: [66, -34], texto: "a favor: W > 0", color: CAL.ok },
    { v: [-72, 0], texto: "en contra: W < 0", color: CAL.bad },
    { v: [0, -62], texto: "perpendicular: W = 0", color: CAL.muted },
  ] as const;
  return (
    <Lienzo label="Signo del trabajo según el ángulo entre la fuerza y el desplazamiento">
      {casos.slice(0, beat + 1).map((c, k) => {
        const y = 92 + k * 98;
        return (
          <g key={c.texto}>
            <Superficie x1={40} y1={y} x2={270} y2={y} />
            <Bloque p={[140, y]} w={48} h={34} />
            <FlechaPx x1={196} y1={y - 10} x2={250} y2={y - 10} color={CAL.muted} width={2} />
            <Fuerza p={[140, y - 17]} v={c.v} color={FZ.T} label="F" off={k === 2 ? [16, 14] : [k ? -12 : 12, 4]} />
            <T x={290} y={y - 8} size={18} bold color={c.color} anchor="start">{c.texto}</T>
          </g>
        );
      })}
    </Lienzo>
  );
}

const fuerza = (x: number) => 2 + 0.9 * x - 0.09 * x * x;

function AreaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Fuerza en función de la posición: el área bajo la curva es el trabajo" vista={{ xMin: -0.6, xMax: 9.4, yMin: -0.6, yMax: 5.4 }} xLabel="x" yLabel="F" xMarcas={[{ v: 1, label: "A" }, { v: 8, label: "B" }]} yMarcas={[]}>
      {(e) => (
        <>
          {beat === 0 && Array.from({ length: 7 }, (_, k) => <AreaEntre key={k} e={e} f={() => fuerza(k + 1.5)} a={k + 1.04} b={k + 1.96} />)}
          {beat >= 1 && <AreaEntre e={e} f={fuerza} a={1} b={8} opacity={0.24} />}
          <Curva e={e} f={fuerza} from={0} to={9} color={CAL.f} />
          <Segmento e={e} a={[1, 0]} b={[1, fuerza(1)]} color={CAL.muted} dashed />
          <Segmento e={e} a={[8, 0]} b={[8, fuerza(8)]} color={CAL.muted} dashed />
          {beat >= 1 && <Rotulo e={e} x={4.5} y={1.8} size={20} bold color={CAL.f}>área = W</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

const U = 30;
const O = [240, 180] as const;

function RetoFigure({ f, solved, onChange }: { f: [number, number]; solved: boolean; onChange: (f: [number, number]) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const [x, y] = [O[0] + f[0] * U, O[1] - f[1] * U];
  const rejilla = Array.from({ length: 13 }, (_, k) => k - 6);
  const lim = (v: number, k: 0 | 1) => Math.min(R1.max[k], Math.max(R1.min[k], Math.round(v)));
  const s = (v: number) => String(v).replace("-", "−");
  return (
    <Lienzo label="Reto: dibujar una fuerza de 5 N cuyo trabajo sea −12 J" interactive>
      {rejilla.map((k) => <line key={`v${k}`} x1={O[0] + k * U} y1={30} x2={O[0] + k * U} y2={240} stroke={CAL.grid} strokeWidth={1.1} />)}
      {[-2, -1, 0, 1, 2, 3, 4, 5].map((k) => <line key={`h${k}`} x1={60} y1={O[1] - k * U} x2={420} y2={O[1] - k * U} stroke={k ? CAL.grid : CAL.muted} strokeWidth={1.1} />)}
      <Bloque p={[O[0], O[1] + 20]} w={52} h={40} />
      <FlechaPx x1={180} y1={272} x2={300} y2={272} color={CAL.muted} width={3} />
      <T x={240} y={300} size={18} bold color={CAL.muted}>d = 4 m</T>
      <FlechaPx x1={O[0]} y1={O[1]} x2={x} y2={y} color={color} width={3.4} />
      <Lectura x={352} y={256} w={112} lines={[`F = (${s(f[0])}; ${s(f[1])}) N`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={x}
        y={y}
        label={`Punta de la fuerza: (${s(f[0])}; ${s(f[1])}) N`}
        color={color}
        step={U}
        onMove={(mx, my) => {
          const next: [number, number] = [lim((mx - O[0]) / U, 0) || 0, lim((O[1] - my) / U, 1) || 0];
          if (next[0] !== f[0] || next[1] !== f[1]) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function C01Trabajo() {
  const [state, setState] = useNotebookState("myt3-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.f) : null;
  return (
    <Leccion
      id="myt3-01"
      title="Trabajo de una fuerza"
      level={LEVEL}
      dudas={C01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Trabajo de una fuerza constante",
          eyebrow: "solo cuenta la parte a lo largo del camino",
          textos: [
            <>
              <p>Una fuerza hace <strong>trabajo</strong> cuando el punto en el que se aplica se desplaza. Con fuerza constante y camino recto:</p>
              <Formula tex={String.raw`W = \vec{F}\cdot\vec{d} = F\,d\cos\theta`} />
              <p>θ es el ángulo entre la fuerza y el desplazamiento.</p>
            </>,
            <>
              <p>F cos θ es la componente en la dirección del movimiento. La otra no trabaja.</p>
              <Note tone="blue">Se mide en julios: 1 J = 1 N · 1 m. Es un escalar: tiene signo, pero no dirección.</Note>
            </>,
          ],
          figura: (beat) => <ConstanteFigure beat={beat} />,
        },
        {
          titulo: "El signo del trabajo",
          eyebrow: "dar energía o quitarla",
          textos: [
            <p key="a">Si la fuerza <strong>ayuda</strong> al movimiento, el trabajo es positivo: el cuerpo gana energía.</p>,
            <p key="b">Si se <strong>opone</strong>, es negativo. Es lo que hace el rozamiento con un bloque que desliza: <M tex="W = -F_r\,d" />.</p>,
            <>
              <p>Si es <strong>perpendicular</strong> al movimiento, no trabaja: la normal de una superficie quieta, el peso en un suelo horizontal o la tensión de un péndulo.</p>
              <Note tone="red">Una fuerza puede ser muy grande y no hacer trabajo.</Note>
            </>,
          ],
          figura: (beat) => <SignoFigure beat={beat} />,
        },
        {
          titulo: "Fuerza variable",
          eyebrow: "sumar trozos pequeños",
          textos: [
            <>
              <p>Si la fuerza cambia, el camino se parte en trozos tan pequeños que en cada uno es casi constante:</p>
              <Formula tex={String.raw`dW = \vec{F}\cdot d\vec{r}`} />
            </>,
            <>
              <p>Al sumarlos queda una integral. En una gráfica de F frente a x, es el <strong>área</strong>:</p>
              <Formula tex={String.raw`W = \int_A^B \vec{F}\cdot d\vec{r}`} />
              <Note tone="blue">El área por debajo del eje cuenta como negativa.</Note>
            </>,
          ],
          figura: (beat) => <AreaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el trabajo de una fuerza",
        lead: <>Se conocen una fuerza y el recorrido, y se pide el trabajo que hace en él.</>,
        caption: "Si actúan varias fuerzas, se calcula el trabajo de cada una y se suman con su signo.",
        steps: [
          { tex: String.raw`\vec{F},\ d\vec{r}`, reason: "Se dibuja la fuerza y el sentido del desplazamiento." },
          { tex: String.raw`W = F\,d\cos\theta`, reason: "Si la fuerza es constante y el camino recto, basta con un producto." },
          { tex: String.raw`W = \int_{x_A}^{x_B} F_x\,dx`, reason: "Si la fuerza depende de la posición, se integra o se halla el área de la gráfica." },
          { tex: String.raw`W = \int_A^B (F_x\,dx + F_y\,dy)`, reason: "Si el camino es una curva, se usa su ecuación para dejar una sola variable." },
        ],
      }}
      reto={{
        titulo: "Reto: un trabajo de −12 J",
        lead: <>La caja se desplaza <strong>4 m hacia la derecha</strong>. Dibuja una fuerza de <strong>5 N</strong> que haga un trabajo de <strong>−12 J</strong> y que apunte hacia arriba.</>,
        caption: "Arrastra la punta de la fuerza. Cada cuadro es 1 N.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure f={state.f} solved={result?.ok === true} onChange={(f) => setState({ f, checked: false })} />,
      }}
    />
  );
}
