"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL, Lectura, n } from "../uni-calc/dibujo";
import { Grafica, Punto, Segmento } from "../uni-calc/grafica";
import { jacobi, porVector, vecInf } from "./metodos-3";
import { A_ALFA, LEVEL, R8, checkR8 } from "./tema3";
import { C08_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 8. ¿Converge? */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R8.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R8.min, R8.max, R8.paso) ? s.a : R8.inicial, checked: s.checked === true };
};

/** Altura a la que se dibuja el error 1. */
const ALTO = 4.5;
/** log₁₀ del error de Jacobi en 12 pasos, con solución exacta (1, 1, 1). */
function errores(a: number) {
  const A = A_ALFA(a);
  return jacobi(A, porVector(A, [1, 1, 1]), [0, 0, 0], 12).map((x) => Math.max(-4, Math.log10(vecInf(x.map((v) => v - 1)) || 1e-9)));
}

function RetoFigure({ a, ok, set }: { a: number; ok: boolean; set: (a: number) => void }) {
  const todos = errores(a).map((v) => v + ALTO);
  /** La línea acaba al llegar al borde inferior: si siguiera, parecería que el error deja de bajar. */
  const fondo = todos.findIndex((v) => v <= ALTO - 4);
  const e12 = fondo < 0 ? todos : todos.slice(0, fondo + 1);
  const color = ok ? CAL.ok : CAL.p;
  return (
    <Grafica label="Reto: error de Jacobi según el parámetro" interactive vista={{ xMin: -0.8, xMax: 12.6, yMin: -1, yMax: 9.6 }} xLabel="k" yLabel="" sinCuadricula
      xMarcas={[{ v: 4, label: "4" }, { v: 8, label: "8" }, { v: 12, label: "12" }]} yMarcas={[{ v: 0.5, label: "0,0001" }, { v: 2.5, label: "0,01" }, { v: 4.5, label: "1" }, { v: 6.5, label: "100" }]}
      overlay={() => (
        <g>
          <Lectura x={90} y={20} w={150} tone={ok ? "ok" : "p"} lines={[`α = ${n(a)}`]} />
          <BotonSvg x={270} y={20} w={90} h={36} text="α − 0,25" label="Bajar alfa" disabled={a <= R8.min} onPress={() => set(a - R8.paso)} />
          <BotonSvg x={370} y={20} w={90} h={36} text="α + 0,25" label="Subir alfa" disabled={a >= R8.max} onPress={() => set(a + R8.paso)} />
        </g>
      )}>
      {(e) => (
        <>
          <Segmento e={e} a={[0, ALTO]} b={[12, ALTO]} color={CAL.muted} dashed />
          {e12.map((y, k) => (
            <g key={k}>
              {k > 0 && <Segmento e={e} a={[k - 1, e12[k - 1]!]} b={[k, y]} color={color} width={2.4} />}
              <Punto e={e} x={k} y={y} color={color} r={4} />
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

export default function C08Convergencia() {
  const [state, setState] = useNotebookState("num3-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.a) : null;
  return (
    <Leccion
      id="num3-08" title="¿Converge?" level={LEVEL} dudas={C08_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Primero, la diagonal", eyebrow: "criterio rápido",
          textos: [
            <p key="a">A es <strong>diagonal estrictamente dominante</strong> por filas si, en cada fila, el valor absoluto de la diagonal supera la suma de los demás.</p>,
            <Fragment key="b">
              <p>Si lo es, Jacobi y Gauss-Seidel convergen para cualquier b y cualquier vector de partida.</p>
              <Note tone="red">Es suficiente, no necesario: si falla, todavía no se sabe nada.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="En cada fila la diagonal gana a la suma del resto"
              piezas={[{ nombre: "A", filas: [[5, 1, -2], [1, 4, 1], [0, -2, 3]], cw: 56, marca: (i, j) => (i === j ? CAL.okTint : undefined) }]}
              lineas={beat ? ["5 > 1 + 2; 4 > 1 + 1; 3 > 0 + 2"] : []} />
          ),
        },
        {
          titulo: "La matriz de iteración", eyebrow: "norma y radio espectral",
          textos: [
            <Fragment key="a">
              <p>Si alguna norma de B es menor que 1, converge. También es solo suficiente.</p>
              <Formula tex={String.raw`\|B\| < 1`} />
            </Fragment>,
            <Fragment key="b">
              <p>El criterio definitivo es el <strong>radio espectral</strong>, el mayor valor absoluto de los valores propios de B:</p>
              <Formula tex={String.raw`\rho(B) = \max |\lambda_i| < 1`} />
              <Note tone="green">Converge si y solo si ρ(B) es menor que 1. Los valores propios salen de det(B − λI) = 0 (Álgebra).</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="Una matriz de iteración con norma mayor que 1 y radio espectral 0"
              piezas={[{ nombre: "B", filas: [[0, 2], [0, 0]], cw: 60 }]}
              lineas={beat ? ["valores propios: 0 y 0; radio = 0", "converge aunque la norma sea 2"] : ["norma infinito = 2: no decide"]} />
          ),
        },
        {
          titulo: "Dos atajos", eyebrow: "simétrica y tridiagonal",
          textos: [
            <p key="a">Si A es simétrica y definida positiva, <strong>Gauss-Seidel</strong> converge. De Jacobi no dice nada.</p>,
            <Fragment key="b">
              <p>Si además A es tridiagonal (solo la diagonal y sus dos vecinas), los radios están ligados:</p>
              <Formula tex={String.raw`\rho(B_{GS}) = \rho(B_J)^2`} />
              <Note tone="green">Entonces los dos convergen o los dos divergen.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="Matriz simétrica y tridiagonal"
              piezas={[{ nombre: "A", filas: [[2, -1, 0], [-1, 2, -1], [0, -1, 2]], cw: 52, marca: (i, j) => (beat ? (Math.abs(i - j) <= 1 ? CAL.gTint : undefined) : i === j ? CAL.okTint : undefined) }]}
              lineas={beat ? ["tridiagonal: fuera de la franja, ceros"] : ["menores: 2, 3 y 4; todos positivos"]} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: convergencia",
        eyebrow: "Cómo se decide; orden de criterios",
        lead: "De lo más barato a lo más caro.",
        caption: "Nombra el criterio que usas.",
        steps: [
          { tex: String.raw`|a_{ii}| > \text{resto de la fila}`, reason: "Diagonal dominante: convergen los dos." },
          { tex: String.raw`A = A^{T}, \; \Delta_k > 0`, reason: "Converge Gauss-Seidel; si es tridiagonal, también Jacobi." },
          { tex: String.raw`\|B\| < 1`, reason: "Norma de la matriz de iteración." },
          { tex: String.raw`\rho(B) < 1`, reason: "Radio espectral: decide siempre." },
        ],
      }}
      reto={{
        titulo: "Reto: el último α",
        lead: <>A tiene filas (2, α, 0), (α, 2, α) y (0, α, 2). Busca el mayor α, de 0,25 en 0,25, con el que Jacobi todavía converge.</>,
        caption: "La línea es el error de cada iteración k: si baja, converge; si sube, diverge.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} ok={result?.ok === true} set={(a) => setState({ a, checked: false })} />,
      }}
    />
  );
}
