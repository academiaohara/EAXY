"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica, Punto, Rotulo, Vertical } from "../uni-calc/grafica";
import { GraficaAjuste, Nube } from "./ajuste";
import { trozos, type Punto2 } from "./metodos-4";
import { LEVEL, R4, checkR4, num } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 4. Interpolación lineal a trozos. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, R4.min, R4.max, R4.paso) ? s.v! : R4.inicial, checked: s.checked === true };
};

const PUNTOS: Punto2[] = R4.xs.map((x, k) => [x, R4.ys[k]!]);
const s = (x: number) => trozos(R4.xs, R4.ys, x);
const VISTA = { xMin: -0.3, xMax: 3.4, yMin: -0.4, yMax: 4.8 };

function Poligonal({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="Cuatro datos unidos por segmentos" vista={VISTA} puntos={PUNTOS} curvas={beat >= 1 ? [{ f: s, from: 0, to: 3 }] : []}>
      {(e) => (
        <>
          {beat >= 2 && (
            <>
              <Vertical e={e} x={2.5} color={CAL.p} />
              <Punto e={e} x={2.5} y={3} color={CAL.p} r={7} />
              <Rotulo e={e} x={2.45} y={3.4} size={20} bold anchor="end" color={CAL.p}>s(2,5) = 3</Rotulo>
            </>
          )}
        </>
      )}
    </GraficaAjuste>
  );
}

function Cuerda({ beat }: { beat: number }) {
  const f = (x: number) => Math.cos(x);
  const xs = beat >= 1 ? [-1.2, 0, 1.2] : [-1.2, 1.2];
  const ys = xs.map(f);
  return (
    <GraficaAjuste label={beat >= 1 ? "Con la mitad de h el hueco baja a la cuarta parte" : "Un solo tramo frente a la curva"} vista={{ xMin: -1.6, xMax: 1.6, yMin: -0.2, yMax: 1.3 }}
      puntos={xs.map((x, k) => [x, ys[k]!] as const)} curvas={[{ f, color: CAL.ink }, { f: (x) => trozos(xs, ys, x), from: -1.2, to: 1.2 }]}>
      {(e) => <Rotulo e={e} x={-0.9} y={1.15} size={20} bold anchor="middle">{beat >= 1 ? "dos tramos" : "un tramo"}</Rotulo>}
    </GraficaAjuste>
  );
}

export default function D04Trozos() {
  const [state, setState] = useNotebookState("num4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.v) : null;
  return (
    <Leccion
      id="num4-04"
      title="Lineal a trozos"
      level={LEVEL}
      dudas={D04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una recta en cada tramo",
          eyebrow: "poligonal",
          figura: (beat) => <Poligonal beat={beat} />,
          textos: [
            <p key="a">En vez de un polinomio de grado alto, se usa una recta entre cada dos nodos.</p>,
            <p key="b">El resultado es una línea quebrada y continua que pasa por todos los datos.</p>,
            <Fragment key="c">
              <p>Para evaluar, primero se busca el tramo. 2,5 está entre 2 y 3.</p>
              <Formula tex={String.raw`s(2{,}5) = 2 + \dfrac{4-2}{3-2}(2{,}5-2) = 3`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Cuánto se equivoca",
          eyebrow: "la cota de un tramo",
          figura: (beat) => <Cuerda beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>En cada tramo hay dos nodos, así que manda la segunda derivada.</p>
              <Formula tex={String.raw`|f - s| \le \dfrac{M_2 h^2}{8}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Al partir los tramos por la mitad, h² se divide entre 4: la cota también.</p>
              <Note>Si piden la cota, no hace falta calcular s: basta con h y M₂.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: a trozos",
        lead: "Datos: nodos ordenados y el punto donde se evalúa.",
        caption: "Con nodos desordenados, ordénalos antes de buscar el tramo.",
        steps: [
          { tex: String.raw`x_i \le x \le x_{i+1}`, reason: "Buscamos el tramo que contiene al punto." },
          { tex: String.raw`s(x) = y_i + \dfrac{y_{i+1}-y_i}{x_{i+1}-x_i}(x-x_i)`, reason: "Usamos la recta de ese tramo." },
          { tex: String.raw`h = \max_i (x_{i+1}-x_i)`, reason: "Para la cota, tomamos el tramo más largo." },
          { tex: String.raw`\max |f - s| \le \dfrac{h^2}{8} \max |f''|`, reason: "Acotamos la segunda derivada en todo el intervalo." },
        ],
      }}
      reto={{
        titulo: "Reto: el valor en 1,25",
        lead: "Datos: (0, 1), (1, 3), (2, 2) y (3, 4). Coloca s(1,25) del interpolante lineal a trozos.",
        caption: "Arrastra el punto morado por la línea vertical.",
        result,
        onCheck: () => setState((v) => ({ ...v, checked: true })),
        figura: (
          <Grafica label="Reto: colocar el valor del interpolante en 1,25" interactive vista={VISTA} xLabel="x" yLabel="y"
            overlay={(e) => (
              <ArrastreY e={e} x={R4.x} y={state.v} min={R4.min} max={R4.max} paso={R4.paso} label={`Valor en 1,25: ${num(state.v)}`} onChange={(v) => setState({ v, checked: false })} />
            )}>
            {(e) => (
              <>
                <Vertical e={e} x={R4.x} color={CAL.p} />
                {result?.ok && <Curva e={e} f={s} from={0} to={3} width={3} color={CAL.ok} />}
                <Nube e={e} puntos={PUNTOS} />
                <Rotulo e={e} x={2.35} y={0.6} size={20} bold color={CAL.p}>{`s(1,25) = ${num(state.v)}`}</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
