"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Rotulo, Grafica } from "../uni-calc/grafica";
import { GraficaAjuste, Nube } from "./ajuste";
import { base, interpolar, type Punto2 } from "./metodos-4";
import { LEVEL, R1, XS, YS, checkR1, num } from "./tema4";
import { D01_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 1. Base de Lagrange. */

type State = { v: number[]; checked: boolean };
const INITIAL: State = { v: [...R1.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === 3 && s.v.every((y) => enRango(y, R1.min, R1.max, R1.paso));
  return { v: ok ? s.v! : [...R1.inicial], checked: s.checked === true };
};

const VISTA = { xMin: -0.4, xMax: 2.5, yMin: -0.8, yMax: 3.8 };
const PUNTOS: Punto2[] = XS.map((x, k) => [x, YS[k]!]);
const p = (x: number) => interpolar(XS, YS, x);
const COLORES = [CAL.f, CAL.ok, CAL.g];

function PorLosPuntos({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="Tres puntos y la parábola que pasa por ellos" vista={VISTA} puntos={PUNTOS} curvas={beat >= 1 ? [{ f: p }] : []}>
      {(e) => <>{beat >= 1 && <Rotulo e={e} x={1.6} y={3.3} size={20} bold color={CAL.f}>p_2(x)</Rotulo>}</>}
    </GraficaAjuste>
  );
}

function Piezas({ beat }: { beat: number }) {
  const k = Math.min(beat, 2);
  const nodos: Punto2[] = XS.map((x, j) => [x, j === k ? 1 : 0]);
  return (
    <GraficaAjuste label={`El polinomio de base ℓ${k}: vale 1 en su nodo y 0 en los otros`} vista={{ ...VISTA, yMin: -0.6, yMax: 1.6 }} puntos={nodos} curvas={[{ f: (x) => base(XS, k, x), color: COLORES[k] }]}>
      {(e) => <Rotulo e={e} x={1.5} y={1.4} size={22} bold color={COLORES[k]}>{`${"ℓ₀ℓ₁ℓ₂".slice(2 * k, 2 * k + 2)}(x)`}</Rotulo>}
    </GraficaAjuste>
  );
}

function Suma({ beat }: { beat: number }) {
  return (
    <GraficaAjuste
      label="Cada pieza multiplicada por su valor y la suma de las tres"
      vista={VISTA}
      puntos={PUNTOS}
      curvas={[
        ...XS.map((_, k) => ({ f: (x: number) => YS[k]! * base(XS, k, x), color: COLORES[k], dashed: true, width: 2.2 })),
        ...(beat >= 1 ? [{ f: p, color: CAL.ink }] : []),
      ]}
    >
      {(e) => (
        <>
          <Rotulo e={e} x={-0.1} y={1.35} size={18} bold color={CAL.f}>1·ℓ₀</Rotulo>
          <Rotulo e={e} x={1} y={3.5} size={18} bold color={CAL.ok}>3·ℓ₁</Rotulo>
          <Rotulo e={e} x={2.28} y={1.5} size={18} bold color={CAL.g}>2·ℓ₂</Rotulo>
        </>
      )}
    </GraficaAjuste>
  );
}

export default function D01Lagrange() {
  const [state, setState] = useNotebookState("num4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.v) : null;
  return (
    <Leccion
      id="num4-01"
      title="Base de Lagrange"
      level={LEVEL}
      dudas={D01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un polinomio por los puntos",
          eyebrow: "interpolar",
          figura: (beat) => <PorLosPuntos beat={beat} />,
          textos: [
            <p key="a">Tenemos tres datos: (0, 1), (1, 3) y (2, 2). <strong>Interpolar</strong> es buscar una función que pase exactamente por ellos.</p>,
            <Fragment key="b">
              <p>Con n + 1 nodos distintos hay un único polinomio de grado n como mucho. Con tres, una parábola.</p>
            </Fragment>,
          ],
        },
        {
          titulo: "Las piezas de la base",
          eyebrow: "polinomios de base",
          figura: (beat) => <Piezas beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>ℓ₀ vale 1 en su nodo y 0 en los demás. El numerador lo anula en los otros; el denominador lo deja en 1.</p>
              <Formula tex={String.raw`\ell_0 = \dfrac{(x-1)(x-2)}{(0-1)(0-2)}`} />
            </Fragment>,
            <Formula key="b" tex={String.raw`\ell_1 = \dfrac{(x-0)(x-2)}{(1-0)(1-2)}`} />,
            <Formula key="c" tex={String.raw`\ell_2 = \dfrac{(x-0)(x-1)}{(2-0)(2-1)}`} />,
          ],
        },
        {
          titulo: "Se suman con pesos",
          eyebrow: "el polinomio interpolador",
          figura: (beat) => <Suma beat={beat} />,
          textos: [
            <p key="a">Cada pieza se multiplica por el dato de su nodo. Así, cada una pone su punto y no estorba en los demás.</p>,
            <Fragment key="b">
              <p>La suma es el polinomio buscado.</p>
              <Formula tex={String.raw`p_2 = 1\,\ell_0 + 3\,\ell_1 + 2\,\ell_2`} />
              <Note>No hace falta desarrollarlo si no lo piden: esta forma ya es el polinomio.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Lagrange",
        lead: "Datos: los nodos y sus valores. Se pide la base y el polinomio.",
        caption: "Comprueba siempre que p devuelve cada dato en su nodo.",
        steps: [
          { tex: String.raw`\ell_k(x) = \prod_{j \ne k} \dfrac{x - x_j}{x_k - x_j}`, reason: "Arriba, los demás nodos; abajo, lo mismo en el propio." },
          { tex: String.raw`p_n(x) = \sum_{k=0}^{n} y_k \, \ell_k(x)`, reason: "Sumamos cada pieza por su dato." },
          { tex: String.raw`p_n(x_k) = y_k`, reason: "Comprobamos en los nodos." },
        ],
      }}
      reto={{
        titulo: "Reto: construye ℓ₁",
        lead: "Coloca los tres puntos para que la parábola sea el polinomio de base del nodo x = 1.",
        caption: "Arrastra cada punto arriba o abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: tres puntos que definen una parábola"
            interactive
            vista={{ ...VISTA, yMin: -1.3, yMax: 2.4 }}
            xLabel="x"
            yLabel="y"
            overlay={(e) => (
              <>
                {XS.map((x, k) => (
                  <ArrastreY key={k} e={e} x={x} y={state.v[k]!} min={R1.min} max={R1.max} paso={R1.paso} label={`Valor en el nodo ${x}: ${num(state.v[k]!)}`} onChange={(y) => setState((s) => ({ v: s.v.map((old, j) => (j === k ? y : old)), checked: false }))} />
                ))}
              </>
            )}
          >
            {(e) => (
              <>
                <Curva e={e} f={(x) => interpolar(XS, state.v, x)} width={3} color={result?.ok ? CAL.ok : CAL.f} />
                <Nube e={e} puntos={XS.map((x, k) => [x, state.v[k]!] as const)} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
