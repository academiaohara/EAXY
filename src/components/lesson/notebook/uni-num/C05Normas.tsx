"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { LEVEL, checkR5 } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";
import { Mesa, NormasReto } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 5. Normas y número de condición. */

type State = { col: number; fila: number; checked: boolean };
const INITIAL: State = { col: -1, fila: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { col: enRango(s.col, -1, 2, 1) ? s.col : -1, fila: enRango(s.fila, -1, 2, 1) ? s.fila : -1, checked: s.checked === true };
};

const A = [[2, -3], [-1, 4]];

export default function C05Normas() {
  const [state, setState] = useNotebookState("num3-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.col, state.fila) : null;
  return (
    <Leccion
      id="num3-05" title="Normas y número de condición" level={LEVEL} dudas={C05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Medir un vector", eyebrow: "normas de vectores",
          textos: [
            <p key="a">Una norma mide el tamaño. La <strong>norma 1</strong> suma los valores absolutos.</p>,
            <p key="b">La <strong>norma infinito</strong> se queda con el mayor valor absoluto.</p>,
          ],
          figura: (beat) => (
            <Mesa label="Norma 1 y norma infinito de un vector" titulo={beat ? "Norma infinito: el mayor" : "Norma 1: la suma"}
              piezas={[{ nombre: "x", filas: [[2], [-5], [1]], cw: 56, marca: (i) => (beat === 0 ? CAL.pTint : i === 1 ? CAL.okTint : undefined) }]}
              lineas={[beat ? "máx de 2, 5 y 1 = 5" : "2 + 5 + 1 = 8"]} />
          ),
        },
        {
          titulo: "Medir una matriz", eyebrow: "columnas o filas",
          textos: [
            <p key="a">Norma 1 de una matriz: se suma cada <strong>columna</strong> en valor absoluto y se toma la mayor.</p>,
            <Fragment key="b">
              <p>Norma infinito: lo mismo, pero con las <strong>filas</strong>.</p>
              <Note tone="green">Truco: el 1 es un palo de pie (columnas) y el ∞ está tumbado (filas).</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="La norma 1 mira columnas y la norma infinito mira filas" titulo={beat ? "Norma infinito: filas" : "Norma 1: columnas"}
              piezas={[{ nombre: "A", filas: A, cw: 62, marca: (_, j) => ((beat || j === 1) ? (beat ? CAL.gTint : CAL.pTint) : undefined) }]}
              lineas={beat ? ["filas: 5 y 5; norma infinito = 5"] : ["columnas: 3 y 7; norma 1 = 7"]} />
          ),
        },
        {
          titulo: "El número de condición", eyebrow: "cuánto se amplifica",
          textos: [
            <Fragment key="a">
              <p>Es el producto de la norma de A por la de su inversa, las dos con la misma norma:</p>
              <Formula tex={String.raw`\text{cond}(A) = \|A\| \cdot \|A^{-1}\|`} />
            </Fragment>,
            <Fragment key="b">
              <p>Siempre es al menos 1. Cerca de 1, el sistema está <strong>bien condicionado</strong>; muy grande, pequeños errores en los datos pueden cambiar mucho la solución.</p>
              <Note tone="red">No existe para una matriz singular. La norma 2 usa los valores propios de AᵀA y a mano casi no se pide.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="A y su inversa con la suma de sus filas" titulo="cond en norma infinito"
              piezas={[{ nombre: "A", filas: A, cw: 52 }, { nombre: "A⁻¹", filas: [["4/5", "3/5"], ["1/5", "2/5"]], cw: 56 }]}
              lineas={beat ? ["mayor fila de A = 5", "mayor fila de la inversa = 7/5", ["cond = 5 · 7/5 = 7", CAL.p]] : []} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cond(A)",
        lead: "Se conocen A y su inversa; se pide el condicionamiento en una norma.",
        caption: "Ojo: si A⁻¹ viene con un factor delante, por ejemplo 1/7, hay que multiplicarlo también.",
        steps: [
          { tex: String.raw`\|A\|_{1} = \max_j \sum_i |a_{ij}|`, reason: "Norma 1: la mayor suma por columnas." },
          { tex: String.raw`\|A\|_{\infty} = \max_i \sum_j |a_{ij}|`, reason: "Norma infinito: la mayor suma por filas." },
          { tex: String.raw`\|A^{-1}\|`, reason: "La misma norma, aplicada a la inversa." },
          { tex: String.raw`\text{cond}(A) = \|A\| \cdot \|A^{-1}\| \ge 1`, reason: "Si sale menor que 1, hay un error de cuentas." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿quién manda?",
        lead: "Pulsa la columna que da la norma 1 de A y la fila que da su norma infinito.",
        caption: "Suma en valor absoluto.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <NormasReto col={state.col} fila={state.fila} ok={result?.ok === true} onCol={(col) => setState((s) => ({ ...s, col, checked: false }))} onFila={(fila) => setState((s) => ({ ...s, fila, checked: false }))} />,
      }}
    />
  );
}
