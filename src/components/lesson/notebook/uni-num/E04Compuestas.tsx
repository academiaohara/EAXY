"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GraficaAreas } from "./areas";
import { LEVEL, R4, checkR4, curva, marcasX, siguienteCoef } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 4. Reglas compuestas. */

type State = { c: number[]; checked: boolean };
const INITIAL: State = { c: [...R4.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c) && s.c.length === R4.inicial.length && s.c.every((v) => (R4.valores as readonly number[]).includes(v));
  return { c: ok ? s.c! : [...R4.inicial], checked: s.checked === true };
};

const VISTA = { xMin: 0, xMax: 4, yMin: 0, yMax: 3 };
const A = 0.4;
const B = 3.6;
const xs = (n: number) => Array.from({ length: n + 1 }, (_, i) => A + (i * (B - A)) / n);

function Trapecios({ beat }: { beat: number }) {
  const n = [1, 2, 4][Math.min(beat, 2)]!;
  return (
    <GraficaAreas label={`Trapecio compuesto con n igual a ${n}`} f={curva} vista={VISTA} a={A} b={B} n={n} modo="trapecio" xMarcas={marcasX(xs(n))}>
      {(e) => <Rotulo e={e} x={2} y={2.8} size={20} bold anchor="middle" color={CAL.g}>n = {n}</Rotulo>}
    </GraficaAreas>
  );
}

function Parabolas({ beat }: { beat: number }) {
  return (
    <GraficaAreas label="Simpson compuesto: una parábola por cada dos subintervalos" f={curva} vista={VISTA} a={A} b={B} n={4} modo="simpson" xMarcas={marcasX(xs(4))}>
      {(e) => (
        <>
          <Rotulo e={e} x={2} y={2.8} size={20} bold anchor="middle" color={CAL.g}>n = 4; dos parábolas</Rotulo>
          {beat >= 1 && xs(4).map((x, i) => <Rotulo key={x} e={e} x={x} y={0.3} dx={11} size={22} bold anchor="middle" color={CAL.ink}>{[1, 4, 2, 4, 1][i]!}</Rotulo>)}
        </>
      )}
    </GraficaAreas>
  );
}

function Suma({ beat }: { beat: number }) {
  const x = (i: number) => 60 + i * 90;
  const fila = (y: number, i0: number, color: string) => (
    <g>
      {[1, 4, 1].map((v, k) => <T key={k} x={x(i0 + k)} y={y} size={22} bold color={color}>{String(v)}</T>)}
    </g>
  );
  return (
    <Lienzo label="Al sumar dos reglas de Simpson, el nodo compartido suma sus coeficientes">
      {[0, 1, 2, 3, 4].map((i) => <T key={i} x={x(i)} y={50} size={20} bold>{`x_${i}`}</T>)}
      <line x1={30} y1={66} x2={450} y2={66} stroke={CAL.axis} strokeWidth={2} />
      {fila(110, 0, CAL.g)}
      {beat >= 1 && fila(160, 2, CAL.p)}
      {beat >= 2 && (
        <g>
          <line x1={30} y1={188} x2={450} y2={188} stroke={CAL.ink} strokeWidth={2} />
          {[1, 4, 2, 4, 1].map((v, i) => <T key={i} x={x(i)} y={230} size={24} bold color={i === 2 ? CAL.ok : CAL.ink}>{String(v)}</T>)}
          <T x={240} y={290} size={18} bold color={CAL.ok}>en x_2: 1 + 1 = 2</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function E04Compuestas() {
  const [state, setState] = useNotebookState("num5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.c) : null;
  return (
    <Leccion
      id="num5-04"
      title="Reglas compuestas"
      level={LEVEL}
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Trapecio compuesto",
          eyebrow: "trocear",
          figura: (beat) => <Trapecios beat={beat} />,
          textos: [
            <p key="a">Un solo trapecio deja mucho hueco.</p>,
            <p key="b">Partes el intervalo en n trozos iguales y pones un trapecio en cada uno.</p>,
            <Fragment key="c">
              <p>Cuantos más trozos, mejor. Los nodos interiores cuentan dos veces:</p>
              <Formula tex={String.raw`T_n = \dfrac{h}{2}\bigl[f_0 + 2f_1 + \ldots + 2f_{n-1} + f_n\bigr]`} />
              <Note>h = (b − a)/n. Hay n trozos y n + 1 nodos.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Simpson compuesto",
          eyebrow: "de dos en dos",
          figura: (beat) => <Parabolas beat={beat} />,
          textos: [
            <p key="a">Cada parábola gasta dos trozos, así que n tiene que ser par: n = 2m.</p>,
            <Fragment key="b">
              <p>Los coeficientes quedan 1, 4, 2, 4, …, 4, 1.</p>
              <Formula tex={String.raw`S_n = \dfrac{h}{3} \sum_{i=0}^{n} c_i f_i`} />
              <Note tone="red">No confundas m, número de parábolas, con n, número de trozos.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "De dónde salen",
          eyebrow: "deducir la compuesta",
          figura: (beat) => <Suma beat={beat} />,
          textos: [
            <p key="a">Si piden deducirla, aplica la simple en [x₀, x₂].</p>,
            <p key="b">Después en [x₂, x₄], y así hasta el final.</p>,
            <p key="c">Suma todo y saca factor común h/3. Los nodos compartidos suman sus coeficientes.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una regla compuesta",
        lead: "Te dan f, el intervalo y n, o el número de nodos.",
        caption: "Con n + 1 nodos hay n subintervalos.",
        steps: [
          { tex: String.raw`h = \dfrac{b-a}{n}, \quad x_i = a + ih`, reason: "Paso, nodos y una tabla con cada f(xᵢ)." },
          { tex: String.raw`T_n = h\left[\dfrac{f_0 + f_n}{2} + \sum f_i\right]`, reason: "Trapecio: extremos a medias e interiores enteros." },
          { tex: String.raw`S_n = \dfrac{h}{3}\left[f_0 + f_n + 4\sum f_{2k-1} + 2\sum f_{2k}\right]`, reason: "Simpson: 4 a los impares y 2 a los pares interiores." },
        ],
      }}
      reto={{
        titulo: "Reto: los coeficientes de Simpson",
        lead: "n = 6. Pulsa cada ficha hasta dejar el coeficiente que le toca en Simpson compuesto.",
        caption: "Cada pulsación cambia 1, 2, 4.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: coeficientes de Simpson compuesto" interactive>
            <T x={240} y={40} size={20} bold>Simpson compuesto; 6 subintervalos</T>
            <line x1={40} y1={130} x2={440} y2={130} stroke={CAL.axis} strokeWidth={2} />
            {state.c.map((v, i) => (
              <g key={i}>
                <circle cx={45 + i * 65} cy={130} r={6} fill={CAL.ink} />
                <T x={45 + i * 65} y={105} size={19}>{`x_${i}`}</T>
                <BotonSvg x={17 + i * 65} y={165} w={56} h={56} label={`Coeficiente de x_${i}: ${v}`} text={String(v)} active={v !== 1}
                  onPress={() => setState((s) => ({ c: s.c.map((w, j) => (j === i ? siguienteCoef(w) : w)), checked: false }))} />
              </g>
            ))}
            <T x={240} y={270} size={19} bold color={result?.ok ? CAL.ok : CAL.muted}>h/3 × (suma de coeficiente × f)</T>
          </Lienzo>
        ),
      }}
    />
  );
}
