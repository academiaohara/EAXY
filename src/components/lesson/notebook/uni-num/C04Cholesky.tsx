"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { BandaX, Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { LEVEL } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 4. Cholesky. */

const A = [[4, 2, -2], [2, 10, 2], [-2, 2, 6]];
const L = [[2, 0, 0], [1, 3, 0], [-1, 1, 2]];
const d2 = (k: number) => 36 - k * k;

function ColumnasFigure({ beat }: { beat: number }) {
  const col = beat - 1;
  const lineas = [
    "A es simétrica: basta con calcular L.",
    "l_11 = √4 = 2; l_21 = 2/2 = 1; l_31 = −2/2 = −1",
    "l_22 = √(10 − 1²) = 3; l_32 = (2 − (−1)·1)/3 = 1",
    "l_33 = √(6 − (−1)² − 1²) = 2",
  ];
  return (
    <Mesa label="L se calcula columna a columna" titulo="A = L·Lᵀ"
      piezas={[{ nombre: "A", filas: A, marca: (i, j) => (j === col && i >= col ? CAL.gTint : undefined) }, { nombre: "L", filas: L.map((f, i) => f.map((v, j) => (j > i ? 0 : j <= col ? v : "?"))), marca: (i, j) => (j === col && i >= col ? CAL.pTint : undefined) }]}
      lineas={[lineas[beat]!]} />
  );
}

export default function C04Cholesky() {
  return (
    <Leccion
      id="num3-04" title="Cholesky" level={LEVEL} dudas={C04_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Un solo triángulo", eyebrow: "A = L·Lᵀ",
          textos: [
            <p key="a">Si A es <strong>simétrica y definida positiva</strong>, se escribe como L·Lᵀ, con L triangular inferior y diagonal positiva.</p>,
            <p key="b">U es simplemente L traspuesta: se calcula la mitad que en LU y no hace falta cambiar filas.</p>,
          ],
          figura: (beat) => (
            <Mesa label="A es el producto de L por su traspuesta" titulo="A = L·Lᵀ"
              piezas={[{ nombre: "A", filas: A, cw: 38 }, "=", { nombre: "L", filas: L, cw: 34, marca: (i, j) => (beat && i >= j ? CAL.pTint : undefined) }, "·", { nombre: "Lᵀ", filas: [[2, 1, -1], [0, 3, 1], [0, 0, 2]], cw: 34, marca: (i, j) => (beat && j >= i ? CAL.pTint : undefined) }]} />
          ),
        },
        {
          titulo: "¿Cuándo existe?", eyebrow: "criterio de los menores",
          textos: [
            <Fragment key="a">
              <p>Se comprueban dos cosas, en este orden: que A = Aᵀ y que <strong>todos</strong> los menores principales son positivos.</p>
              <Formula tex={String.raw`\Delta_1 > 0; \quad \Delta_2 > 0; \quad \ldots; \quad \Delta_n > 0`} />
            </Fragment>,
            <Fragment key="b">
              <p>Con un parámetro k, cada menor da una condición. Para esta matriz, Δ₁ = 4 y Δ₂ = 36 − k².</p>
              <Note tone="green">Δ₂ es positivo solo entre −6 y 6. La respuesta es la intersección de todas las condiciones.</Note>
            </Fragment>,
          ],
          figura: (beat) => beat === 0 ? (
            <Mesa label="Matriz con parámetro: las filas son (4, k) y (k, 9)" titulo="¿Para qué valores de k?"
              piezas={[{ nombre: "A", filas: [[4, "k"], ["k", 9]], cw: 56 }]} lineas={["Es simétrica para cualquier k."]} />
          ) : (
            <Grafica label="El menor de orden 2 es positivo entre menos 6 y 6" vista={{ xMin: -9, xMax: 9, yMin: -30, yMax: 46 }} xLabel="k" yLabel="Δ" xMarcas={[{ v: -6, label: "−6" }, { v: 6, label: "6" }]} yMarcas={[]} sinCuadricula>
              {(e) => (
                <>
                  <BandaX e={e} x0={-6} x1={6} />
                  <Curva e={e} f={d2} width={3} />
                  <Punto e={e} x={-6} y={0} hueco />
                  <Punto e={e} x={6} y={0} hueco />
                  <Rotulo e={e} x={0} y={36} dy={-10} size={18} bold color={CAL.f}>Δ₂ = 36 − k²</Rotulo>
                  <Rotulo e={e} x={0} y={12} size={17}>aquí hay Cholesky</Rotulo>
                </>
              )}
            </Grafica>
          ),
        },
        {
          titulo: "L por columnas", eyebrow: "el cálculo",
          textos: [
            <p key="a">Se compara A con L·Lᵀ y se despeja una columna de L cada vez.</p>,
            <p key="b">Columna 1: la raíz de a₁₁ y, debajo, cada elemento dividido entre ella.</p>,
            <p key="c">Columna 2: en la diagonal se resta el cuadrado de lo que ya hay en la fila antes de la raíz.</p>,
            <p key="d">Columna 3: solo queda la diagonal.</p>,
          ],
          figura: (beat) => <ColumnasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Cholesky",
        lead: "Se conoce A; se pide L con A = L·Lᵀ.",
        caption: "Si debajo de una raíz sale un número negativo o cero, A no es definida positiva.",
        steps: [
          { tex: String.raw`A = A^{T}; \quad \Delta_k > 0`, reason: "Justifica que existe antes de calcular." },
          { tex: String.raw`l_{jj} = \sqrt{a_{jj} - \sum_{k<j} l_{jk}^2}`, reason: "Primero la diagonal de la columna j." },
          { tex: String.raw`l_{ij} = \dfrac{a_{ij} - \sum_{k<j} l_{ik} l_{jk}}{l_{jj}}`, reason: "Después los elementos de debajo." },
        ],
      }}
    />
  );
}
