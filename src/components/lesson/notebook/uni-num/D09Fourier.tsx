"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, type Ejes } from "../uni-calc/grafica";
import { Boton } from "./boton";
import { FOURIER, checkFourier, trig } from "./tema-extra";
import { LEVEL } from "./tema4";
import { D09_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 9. Ajuste trigonométrico: Fourier discreto. */

const VISTA = { xMin: -0.4, xMax: 6.6, yMin: -4, yMax: 6 };
const XS = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
const MARCAS = [{ v: Math.PI / 2, label: "π/2" }, { v: Math.PI, label: "π" }, { v: (3 * Math.PI) / 2, label: "3π/2" }, { v: 2 * Math.PI, label: "2π" }];

function Datos({ e }: { e: Ejes }) {
  return <>{XS.map((x, k) => <circle key={k} cx={q(e.X(x))} cy={q(e.Y(FOURIER.datos[k]!))} r={6} fill={CAL.ink} />)}</>;
}

function Figura({ beat, curvas }: { beat: number; curvas: readonly (readonly number[])[] }) {
  return (
    <Grafica label="Cuatro datos periódicos y la combinación de senos y cosenos" vista={VISTA} xMarcas={MARCAS}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => trig(curvas[Math.min(beat, curvas.length - 1)]!, x)} />
          <Datos e={e} />
        </>
      )}
    </Grafica>
  );
}

type State = { c: number[]; checked: boolean };
const INITIAL: State = { c: [0, 0, 0], checked: false };
const validate = (rawState: unknown): State => {
  const s = (rawState ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c) && s.c.length === 3 && s.c.every((v) => enRango(v, FOURIER.min, FOURIER.max));
  return ok ? { c: s.c!, checked: s.checked === true } : INITIAL;
};

export default function D09Fourier() {
  const [state, setState] = useNotebookState("num4-09", INITIAL, validate);
  const result = state.checked ? checkFourier(state.c) : null;
  const mueve = (k: number, d: number) => setState({ c: state.c.map((v, i) => (i === k ? Math.min(FOURIER.max, Math.max(FOURIER.min, v + d)) : v)), checked: false });
  return (
    <Leccion id="num4-09" title="Fourier discreto" level={LEVEL} dudas={D09_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Datos que se repiten", eyebrow: "base trigonométrica",
          textos: [
            <p key="a">Con datos periódicos, los polinomios no son la mejor base.</p>,
            <Fragment key="b"><p>Se ajusta con senos y cosenos:</p><Formula tex={String.raw`q(x) = \dfrac{a_0}{2} + \sum_{j=1}^{n} \left( a_j \cos jx + b_j \sin jx \right)`} /></Fragment>,
            <p key="c">Los nodos son m puntos igualmente repartidos en una vuelta.</p>,
          ],
          figura: (beat) => <Figura beat={beat} curvas={[[0, 0, 0], [1, 2, 0], [1, 2, 2]]} />,
        },
        {
          titulo: "Las columnas son ortogonales", eyebrow: "sin sistema",
          textos: [
            <p key="a">Es un ajuste por mínimos cuadrados: una columna por cada función.</p>,
            <p key="b">En esos nodos, las columnas son perpendiculares entre sí. La matriz normal sale diagonal.</p>,
            <Fragment key="c"><p>Cada coeficiente se calcula por separado:</p><Formula tex={String.raw`a_j = \dfrac{2}{m} \sum_{k=0}^{m-1} y_k \cos j x_k \qquad b_j = \dfrac{2}{m} \sum_{k=0}^{m-1} y_k \sin j x_k`} /></Fragment>,
          ],
          figura: (beat) => <Figura beat={beat} curvas={[[1, 0, 0], [1, 2, 0], [1, 2, 2]]} />,
        },
        {
          titulo: "Cuántos términos caben", eyebrow: "ajustar o interpolar",
          textos: [
            <p key="a">La fórmula vale para n menor que m/2: hay 2n + 1 coeficientes y m datos.</p>,
            <p key="b">El término a₀/2 es la media de los datos.</p>,
            <Note key="c" tone="red">Añadir armónicos no cambia los coeficientes que ya tenías.</Note>,
          ],
          figura: (beat) => <Figura beat={beat} curvas={[[1, 2, 2], [1, 0, 0], [1, 2, 2]]} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el ajuste trigonométrico", lead: "Te dan m datos equiespaciados en una vuelta y el grado n.", caption: "Se hace una tabla con x, y, cos jx y sin jx.",
        steps: [
          { tex: String.raw`x_k = \dfrac{2 \pi k}{m}`, reason: "Se comprueba que los nodos son estos y que n < m/2." },
          { tex: String.raw`a_0 = \dfrac{2}{m} \sum y_k`, reason: "Se divide después entre 2 en q." },
          { tex: String.raw`a_j = \dfrac{2}{m} \sum y_k \cos j x_k`, reason: "Un producto de columnas por cada j." },
          { tex: String.raw`b_j = \dfrac{2}{m} \sum y_k \sin j x_k`, reason: "Igual con el seno." },
        ],
      }}
      reto={{
        titulo: "Reto: pasa por los cuatro datos",
        lead: "Ajusta la media y las amplitudes del coseno y del seno hasta que la curva pase por los puntos.",
        caption: "Usa los botones del dibujo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: coeficientes de la curva" interactive vista={VISTA} xMarcas={MARCAS} area={{ left: 40, right: 466, top: 16, bottom: 240 }}
            overlay={() => (
              <>
                {["a₀/2", "a₁", "b₁"].map((n, k) => (
                  <g key={n}>
                    <Boton x={36 + k * 148} y={282} w={36} texto="−" label={`Bajar ${n}`} onPress={() => mueve(k, -1)} />
                    <text x={104 + k * 148} y={304} textAnchor="middle" fontSize={15} fontWeight={700} fill={CAL.ink}>{`${n} = ${String(state.c[k]).replace("-", "−")}`}</text>
                    <Boton x={136 + k * 148} y={282} w={36} texto="+" label={`Subir ${n}`} onPress={() => mueve(k, 1)} />
                  </g>
                ))}
              </>
            )}>
            {(e) => (
              <>
                <Curva e={e} f={(x) => trig(state.c, x)} color={result?.ok ? CAL.ok : CAL.p} />
                <Datos e={e} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
