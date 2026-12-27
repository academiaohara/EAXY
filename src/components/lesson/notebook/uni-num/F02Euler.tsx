"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { num } from "./metodos";
import { PasosFigura, Pendiente, TrazoPasos } from "./pasos";
import { LEVEL, R2, checkR2, crece } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";

/** Métodos Numéricos; Tema 6; 2. Método de Euler. */

type State = { ys: number[]; checked: boolean };
const INITIAL: State = { ys: [R2.y0, R2.y0, R2.y0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.ys) && s.ys.length === 3 && s.ys.every((v) => enRango(v, R2.min, R2.max, R2.paso)) ? { ys: s.ys, checked: s.checked === true } : INITIAL;
};

const VISTA = { xMin: -0.2, xMax: 2.2, yMin: -0.6, yMax: 8 };
const MARCAS = [{ v: 1, label: "1" }, { v: 2, label: "2" }];

function UnPasoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Un paso de Euler: se avanza h por la recta de pendiente f" vista={{ xMin: -0.1, xMax: 2, yMin: -0.4, yMax: 3.4 }} xLabel="t" yLabel="y"
      xMarcas={[{ v: 0.4, label: "tₙ" }, { v: 1.4, label: "tₙ₊₁" }]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => Math.exp(t - 0.4)} width={2.6} />
          {beat === 1 && <Pendiente e={e} t={0.4} y={1} m={1} largo={110} />}
          {beat >= 2 && (
            <>
              <Segmento e={e} a={[0.4, 1]} b={[1.4, 1]} color={CAL.muted} width={2} dashed />
              <Segmento e={e} a={[1.4, 1]} b={[1.4, 2]} color={CAL.g} width={3} />
              <Segmento e={e} a={[0.4, 1]} b={[1.4, 2]} color={CAL.p} width={3.4} />
              <Rotulo e={e} x={0.9} y={1} dy={22} size={18} bold>h</Rotulo>
              <Rotulo e={e} x={1.4} y={1.5} dx={12} dy={10} size={18} bold color={CAL.g} anchor="start">h · f(tₙ, yₙ)</Rotulo>
              <Punto e={e} x={1.4} y={2} color={CAL.p} r={6.5} />
              <Rotulo e={e} x={1.4} y={2} dx={12} dy={-2} size={18} bold color={CAL.p} anchor="start">yₙ₊₁</Rotulo>
            </>
          )}
          <Punto e={e} x={0.4} y={1} color={CAL.ink} r={6.5} />
          <Rotulo e={e} x={0.4} y={1} dx={-10} dy={-12} size={18} bold anchor="end">yₙ</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ ys, ok, onChange }: { ys: number[]; ok: boolean; onChange: (ys: number[]) => void }) {
  const pts = [R2.y0, ...ys].map((y, k) => [k * R2.h, y] as const);
  return (
    <Grafica label="Reto: coloca los tres puntos de Euler" interactive vista={{ xMin: -0.12, xMax: 1.75, yMin: -0.35, yMax: 3.3 }} xLabel="t" yLabel="y"
      xMarcas={[0.5, 1, 1.5].map((v) => ({ v, label: num(v) }))} yMarcas={[0.5, 1, 1.5, 2, 2.5, 3].map((v) => ({ v, label: num(v) }))}
      overlay={(e) => (
        <g>
          {ys.map((y, k) => (
            <ArrastreY key={k} e={e} x={(k + 1) * R2.h} y={y} min={R2.min} max={R2.max} paso={R2.paso} label={`Altura del punto ${k + 1}: ${num(y, 3)}`}
              onChange={(v) => onChange(ys.map((old, i) => (i === k ? v : old)))} />
          ))}
        </g>
      )}>
      {(e) => (
        <>
          <TrazoPasos e={e} pts={pts} color={ok ? CAL.ok : CAL.p} />
          <Rotulo e={e} x={1} y={3} size={20} bold>{"y′ = t − y;  y(0) = 2"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function F02Euler() {
  const [state, setState] = useNotebookState("num6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.ys) : null;
  return (
    <Leccion
      id="num6-02" title="Método de Euler" level={LEVEL} dudas={F02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un paso", eyebrow: "seguir la tangente",
          textos: [
            <p key="a">Estás en (tₙ, yₙ) y quieres saber cuánto vale la solución h más adelante.</p>,
            <p key="b">La ecuación da la pendiente en ese punto: f(tₙ, yₙ).</p>,
            <Fragment key="c">
              <p>Se avanza en línea recta con esa pendiente:</p>
              <Formula tex={String.raw`y_{n+1} = y_n + h\, f(t_n, y_n)`} />
            </Fragment>,
          ],
          figura: (beat) => <UnPasoFigure beat={beat} />,
        },
        {
          titulo: "La tabla", eyebrow: "varios pasos",
          textos: [
            <p key="a">Ejemplo: y′ = y con y(0) = 1 en [0, 2], dos pasos: h = 1. Primera fila, el dato inicial.</p>,
            <p key="b">Pendiente 1: se avanza de y = 1 a y = 2.</p>,
            <p key="c">Desde el punto nuevo se vuelve a calcular f, que ahora vale 2, y se avanza otra vez.</p>,
          ],
          figura: (beat) => <PasosFigura label="Dos pasos de Euler y su tabla" vista={VISTA} f={crece} t0={0} y0={1} h={1} pasos={2} hasta={beat} xMarcas={MARCAS} />,
        },
        {
          titulo: "El error se acumula", eyebrow: "aproximada y exacta",
          textos: [
            <p key="a">La curva azul es la solución exacta. La poligonal de Euler va por debajo.</p>,
            <Fragment key="b">
              <p>En t = 2 la exacta vale 7,389 y Euler da 4.</p>
              <Formula tex={String.raw`E = |y(t_N) - y_N|`} />
              <Note tone="red">Error absoluto: exacto menos aproximado, sin signo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PasosFigura label="La poligonal de Euler se separa de la solución" vista={VISTA} f={crece} exacta={Math.exp} t0={0} y0={1} h={1} pasos={2} hasta={2} xMarcas={MARCAS} pie={beat >= 1 ? "en t = 2: exacta 7,389" : undefined} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Euler",
        lead: "Se conocen f, el dato inicial, el intervalo [t₀, T] y el número de pasos N.",
        caption: "N + 1 nodos son N pasos.",
        steps: [
          { tex: String.raw`h = \dfrac{T - t_0}{N}`, reason: "Tamaño del paso y nodos tₙ = t₀ + n·h." },
          { tex: String.raw`k = f(t_n, y_n)`, reason: "Pendiente en el punto actual, con el t y la y de la misma fila." },
          { tex: String.raw`y_{n+1} = y_n + h\, k`, reason: "Nuevo valor. Se apunta en la fila siguiente." },
          { tex: String.raw`E = |y(T) - y_N|`, reason: "Solo si se conoce la solución exacta." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja tres pasos de Euler",
        lead: "y′ = t − y, y(0) = 2, con h = 0,5. Coloca los puntos de t = 0,5; 1 y 1,5.",
        caption: "Arrastra cada punto, de izquierda a derecha.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure ys={state.ys} ok={result?.ok === true} onChange={(ys) => setState({ ys, checked: false })} />,
      }}
    />
  );
}
