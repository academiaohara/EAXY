"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Segmento } from "../uni-calc/grafica";
import { pulsable } from "../uni-inf/dibujo";
import { progresiva, regresiva } from "./metodos-5";
import { LEVEL, R1, checkR1, curva, marcasX } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 1. Derivar con datos. */

type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const sel = Array.isArray(s.sel) && s.sel.length <= 2 && s.sel.every((i) => Number.isInteger(i) && i >= 0 && i < 5) ? s.sel : [];
  return { sel, checked: s.checked === true };
};

const VISTA = { xMin: 0, xMax: 4, yMin: 0, yMax: 3 };
const C = 2;
const H = 0.8;
const MARCAS = [{ v: C - H, label: "c − h" }, { v: C, label: "c" }, { v: C + H, label: "c + h" }];
const m = (curva(C + 0.0001) - curva(C - 0.0001)) / 0.0002;

function Lados({ beat }: { beat: number }) {
  return (
    <Grafica label="Secantes hacia delante y hacia atrás desde el punto c" vista={VISTA} xLabel="x" yLabel="f" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={curva} width={3} />
          {beat >= 1 && <Recta e={e} x0={C} y0={curva(C)} m={progresiva(curva, C, H)} color={CAL.g} />}
          {beat >= 1 && <Punto e={e} x={C + H} y={curva(C + H)} color={CAL.g} />}
          {beat >= 1 && <Rotulo e={e} x={0.15} y={0.65} anchor="start" size={18} bold color={CAL.g}>progresiva: con c + h</Rotulo>}
          {beat >= 2 && <Recta e={e} x0={C} y0={curva(C)} m={regresiva(curva, C, H)} color={CAL.p} />}
          {beat >= 2 && <Punto e={e} x={C - H} y={curva(C - H)} color={CAL.p} />}
          {beat >= 2 && <Rotulo e={e} x={0.15} y={0.3} anchor="start" size={18} bold color={CAL.p}>regresiva: con c − h</Rotulo>}
          <Punto e={e} x={C} y={curva(C)} color={CAL.ink} r={6} />
        </>
      )}
    </Grafica>
  );
}

function Centrada({ beat }: { beat: number }) {
  return (
    <Grafica label="La secante centrada es casi paralela a la tangente" vista={VISTA} xLabel="x" yLabel="f" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={curva} width={3} />
          <Recta e={e} x0={C} y0={curva(C)} m={m} color={CAL.ink} />
          <Punto e={e} x={C} y={curva(C)} color={CAL.ink} r={6} />
          {beat >= 1 && <Segmento e={e} a={[C - H, curva(C - H)]} b={[C + H, curva(C + H)]} color={CAL.ok} width={3} />}
          {beat >= 1 && <Punto e={e} x={C - H} y={curva(C - H)} color={CAL.ok} />}
          {beat >= 1 && <Punto e={e} x={C + H} y={curva(C + H)} color={CAL.ok} />}
          <Rotulo e={e} x={0.15} y={0.65} anchor="start" size={18} bold color={CAL.ink}>tangente: la derivada</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={0.15} y={0.3} anchor="start" size={18} bold color={CAL.ok}>centrada: casi paralela</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function Segunda({ beat }: { beat: number }) {
  const izq = [[C - H, curva(C - H)], [C, curva(C)]] as [number, number][];
  return (
    <Grafica label="Pendiente a la izquierda y a la derecha de c" vista={VISTA} xLabel="x" yLabel="f" xMarcas={MARCAS} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={curva} width={2} />
          <Segmento e={e} a={izq[0]!} b={izq[1]!} color={CAL.p} width={3} />
          <Rotulo e={e} x={0.15} y={0.65} anchor="start" size={18} bold color={CAL.p}>pendiente antes de c</Rotulo>
          {beat >= 1 && <Segmento e={e} a={[C, curva(C)]} b={[C + H, curva(C + H)]} color={CAL.g} width={3} />}
          {beat >= 1 && <Rotulo e={e} x={0.15} y={0.3} anchor="start" size={18} bold color={CAL.g}>pendiente después de c</Rotulo>}
          {[C - H, C, C + H].map((x) => <Punto key={x} e={e} x={x} y={curva(x)} color={CAL.ink} />)}
        </>
      )}
    </Grafica>
  );
}

export default function E01Derivar() {
  const [state, setState] = useNotebookState("num5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.sel) : null;
  const toggle = (i: number) =>
    setState((s) => ({ sel: s.sel.includes(i) ? s.sel.filter((j) => j !== i) : [...s.sel, i].slice(-2), checked: false }));
  const xs = [...R1.puntos];
  return (
    <Leccion
      id="num5-01"
      title="Derivar con datos"
      level={LEVEL}
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La derivada es una pendiente",
          eyebrow: "progresiva y regresiva",
          figura: (beat) => <Lados beat={beat} />,
          textos: [
            <p key="a">Solo conoces f en unos puntos. Para estimar f′(c) usas la pendiente entre dos de ellos.</p>,
            <Fragment key="b">
              <p>Progresiva, hacia delante:</p>
              <Formula tex={String.raw`f'(c) \approx \dfrac{f(c+h) - f(c)}{h}`} />
            </Fragment>,
            <Fragment key="c">
              <p>Regresiva, hacia atrás:</p>
              <Formula tex={String.raw`f'(c) \approx \dfrac{f(c) - f(c-h)}{h}`} />
              <Note>Las dos tienen error del orden de h.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Centrada: la buena",
          eyebrow: "un punto a cada lado",
          figura: (beat) => <Centrada beat={beat} />,
          textos: [
            <p key="a">La derivada exacta es la pendiente de la tangente en c.</p>,
            <Fragment key="b">
              <p>La secante con un punto a cada lado se le parece mucho más.</p>
              <Formula tex={String.raw`f'(c) \approx \dfrac{f(c+h) - f(c-h)}{2h}`} />
              <Note tone="red">Abajo va 2h: es la distancia entre los dos puntos. El error es del orden de h².</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Derivada segunda",
          eyebrow: "cuánto cambia la pendiente",
          figura: (beat) => <Segunda beat={beat} />,
          textos: [
            <p key="a">f″ mide cómo cambia la pendiente. Aquí tienes la de antes de c.</p>,
            <Fragment key="b">
              <p>Resta las dos pendientes y divide entre h:</p>
              <Formula tex={String.raw`f''(c) \approx \dfrac{N}{h^2}`} />
              <Formula tex={String.raw`N = f(c+h) - 2f(c) + f(c-h)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: derivar una tabla",
        lead: "Te dan valores de f y el punto donde derivar.",
        caption: "Si hay puntos a los dos lados, usa la centrada.",
        steps: [
          { tex: String.raw`h = x_{i+1} - x_i`, reason: "El paso es la separación entre datos." },
          { tex: String.raw`f'(x_i) \approx \dfrac{f_{i+1} - f_{i-1}}{2h}`, reason: "Punto interior: centrada." },
          { tex: String.raw`f'(x_0) \approx \dfrac{f_1 - f_0}{h}`, reason: "En el primer dato solo cabe la progresiva; en el último, la regresiva." },
          { tex: String.raw`f''(x_i) \approx \dfrac{f_{i+1} - 2f_i + f_{i-1}}{h^2}`, reason: "La segunda usa los tres." },
        ],
      }}
      reto={{
        titulo: "Reto: elige los puntos",
        lead: "Quieres f′ en x₂ con la fórmula centrada de paso h, la separación entre puntos seguidos. Pulsa los dos puntos que entran en el cociente.",
        caption: "Pulsa otra vez un punto para quitarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: elegir los puntos de la derivada centrada" interactive vista={VISTA} xLabel="x" yLabel="f" xMarcas={marcasX(xs)} yMarcas={[]}
            overlay={(e) => (
              <>
                {xs.map((x, i) => (
                  <g key={x} {...pulsable(`Punto x_${i}: ${state.sel.includes(i) ? "marcado" : "sin marcar"}`, () => toggle(i))}>
                    <circle cx={e.X(x)} cy={Math.round(e.Y(curva(x)))} r={16} fill="transparent" />
                    <circle cx={e.X(x)} cy={Math.round(e.Y(curva(x)))} r={state.sel.includes(i) ? 11 : 8}
                      fill={state.sel.includes(i) ? (result?.ok ? CAL.ok : CAL.p) : CAL.card} stroke={CAL.ink} strokeWidth={2} />
                  </g>
                ))}
              </>
            )}>
            {(e) => (
              <>
                <Curva e={e} f={curva} width={3} />
                {state.sel.length === 2 && (
                  <Segmento e={e} a={[xs[state.sel[0]!]!, curva(xs[state.sel[0]!]!)]} b={[xs[state.sel[1]!]!, curva(xs[state.sel[1]!]!)]} color={result?.ok ? CAL.ok : CAL.p} width={3} />
                )}
                <Rotulo e={e} x={2} y={curva(2)} dy={-26} size={18} bold anchor="middle" color={CAL.ink}>aquí</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
