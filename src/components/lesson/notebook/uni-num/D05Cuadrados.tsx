"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja, MatrizSvg } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica } from "../uni-calc/grafica";
import { FlechaPx, T } from "../uni-myt/dibujo";
import { GraficaAjuste, Nube, Residuos } from "./ajuste";
import { LEVEL, R5, checkR5, num, rectaR5, sumaR5 } from "./tema4";
import { D05_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 5. Mínimos cuadrados. */

type State = { izq: number; der: number; checked: boolean };
const INITIAL: State = { izq: R5.inicial[0], der: R5.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.izq, R5.min, R5.max, R5.paso) && enRango(s.der, R5.min, R5.max, R5.paso);
  return ok ? { izq: s.izq!, der: s.der!, checked: s.checked === true } : INITIAL;
};

const PUNTOS = [[0, 1], [1, 3], [2, 2], [3, 4]] as const;
const recta = (x: number) => 1.3 + 0.8 * x;
const VISTA = { xMin: -0.3, xMax: 3.4, yMin: -0.6, yMax: 4.8 };

function ConResiduos({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="Cuatro datos, una recta y sus residuos" vista={VISTA} puntos={PUNTOS} curvas={beat >= 1 ? [{ f: recta }] : []} residuos={beat >= 2 ? recta : undefined}>
      {() => <>{beat >= 2 && <T x={330} y={256} size={19} bold color={CAL.bad}>residuos</T>}</>}
    </GraficaAjuste>
  );
}

function Matriz({ beat }: { beat: number }) {
  return (
    <Hoja label="La matriz X tiene una fila por dato y una columna por coeficiente">
      <T x={135} y={50} size={20} bold color={CAL.f}>X</T>
      <MatrizSvg x={80} y={74} filas={[["1", "0"], ["1", "1"], ["1", "2"], ["1", "3"]]} cw={55} ch={42} />
      <T x={250} y={50} size={20} bold color={CAL.p}>a</T>
      <MatrizSvg x={225} y={116} filas={[["a_0"], ["a_1"]]} cw={50} ch={42} />
      <T x={385} y={50} size={20} bold>y</T>
      <MatrizSvg x={360} y={74} filas={[["1"], ["3"], ["2"], ["4"]]} cw={50} ch={42} />
      <T x={317} y={166} size={28} bold>≈</T>
      {beat >= 1 && <T x={240} y={296} size={18} bold color={CAL.bad}>4 ecuaciones y 2 incógnitas</T>}
    </Hoja>
  );
}

function Proyeccion({ beat }: { beat: number }) {
  return (
    <Hoja label="El vector y se proyecta sobre el plano de las columnas de X">
      <path d="M 40 270 L 340 270 L 440 180 L 140 180 Z" fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <T x={300} y={296} size={17} bold color={CAL.f}>todos los X a posibles</T>
      <FlechaPx x1={110} y1={240} x2={300} y2={60} color={CAL.ink} width={3.5} />
      <T x={318} y={56} size={21} bold>y</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={110} y1={240} x2={300} y2={222} color={CAL.p} width={3.5} />
          <T x={330} y={230} size={20} bold color={CAL.p}>X a</T>
          <path d="M 300 66 L 300 220" stroke={CAL.bad} strokeWidth={3} strokeDasharray="7 6" />
          <path d="M 300 206 L 286 207 L 286 223" fill="none" stroke={CAL.bad} strokeWidth={2} />
          <T x={312} y={140} size={18} bold color={CAL.bad} anchor="start">residuo</T>
        </>
      )}
    </Hoja>
  );
}

export default function D05Cuadrados() {
  const [state, setState] = useNotebookState("num4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.izq, state.der) : null;
  const libre = rectaR5(state.izq, state.der);
  return (
    <Leccion
      id="num4-05"
      title="Mínimos cuadrados"
      level={LEVEL}
      dudas={D05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ajustar no es interpolar",
          eyebrow: "residuos",
          figura: (beat) => <ConResiduos beat={beat} />,
          textos: [
            <p key="a">Con datos medidos no conviene pasar por todos los puntos: se busca una curva sencilla que quede cerca.</p>,
            <p key="b">Por ejemplo, una recta. Casi nunca acierta en todos.</p>,
            <Fragment key="c">
              <p>El <strong>residuo</strong> es la distancia vertical. Se minimiza la suma de sus cuadrados.</p>
              <Formula tex={String.raw`E = \sum (y_i - a_0 - a_1 x_i)^2`} />
            </Fragment>,
          ],
        },
        {
          titulo: "La matriz del ajuste",
          eyebrow: "una columna por coeficiente",
          figura: (beat) => <Matriz beat={beat} />,
          textos: [
            <p key="a">Se escribe la ecuación de cada dato: a₀ + a₁x = y. La matriz X recoge lo que multiplica a cada incógnita.</p>,
            <p key="b">Hay más ecuaciones que incógnitas: no existe solución exacta.</p>,
          ],
        },
        {
          titulo: "Las ecuaciones normales",
          eyebrow: "ajustar es proyectar",
          figura: (beat) => <Proyeccion beat={beat} />,
          textos: [
            <p key="a">Los vectores X a llenan un plano, y los datos y quedan fuera.</p>,
            <Fragment key="b">
              <p>El punto más cercano deja un residuo perpendicular al plano. De ahí salen las ecuaciones normales.</p>
              <Formula tex={String.raw`X^T X\,a = X^T y`} />
              <Note>Para una parábola, X tiene tres columnas: 1, x y x².</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: recta o parábola",
        lead: "Datos: m puntos y el grado del polinomio.",
        caption: "XᵀX es simétrica: si no te sale, hay un error.",
        steps: [
          { tex: String.raw`X^T X = \begin{pmatrix} m & \sum x_i \\ \sum x_i & \sum x_i^2 \end{pmatrix}`, reason: "Para la recta: X tiene columnas 1 y x. Sumamos sus productos." },
          { tex: String.raw`X^T y = \begin{pmatrix} \sum y_i \\ \sum x_i y_i \end{pmatrix}`, reason: "Cada columna por los datos." },
          { tex: String.raw`X^T X\,a = X^T y`, reason: "Resolvemos. La parábola añade la columna x al cuadrado." },
        ],
      }}
      reto={{
        titulo: "Reto: baja la suma",
        lead: "Mueve los dos extremos de la recta hasta que la suma de los cuadrados de los residuos sea la menor posible.",
        caption: "Arrastra los puntos morados.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: recta de ajuste con dos extremos que se arrastran" interactive vista={{ ...VISTA, yMin: -0.8, yMax: 5.2 }} xLabel="x" yLabel="y"
            overlay={(e) => (
              <>
                <ArrastreY e={e} x={0} y={state.izq} min={R5.min} max={R5.max} paso={R5.paso} label={`Extremo izquierdo: ${num(state.izq)}`} onChange={(izq) => setState((s) => ({ ...s, izq, checked: false }))} />
                <ArrastreY e={e} x={3} y={state.der} min={R5.min} max={R5.max} paso={R5.paso} label={`Extremo derecho: ${num(state.der)}`} onChange={(der) => setState((s) => ({ ...s, der, checked: false }))} />
              </>
            )}>
            {(e) => (
              <>
                <Curva e={e} f={libre} width={3} color={result?.ok ? CAL.ok : CAL.f} />
                <Residuos e={e} puntos={R5.puntos} f={libre} />
                <Nube e={e} puntos={R5.puntos} />
                <Lectura x={240} y={14} w={190} lines={[`suma = ${num(sumaR5(state.izq, state.der))}`]} tone={result?.ok ? "ok" : "neutral"} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
