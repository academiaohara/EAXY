"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { LEVEL } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";
import { Intervalo } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 6. Residuo y perturbaciones. */

function RectasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Dos rectas casi paralelas: un punto lejano a la solución casi cumple las dos ecuaciones" vista={{ xMin: -0.3, xMax: 2.6, yMin: -0.6, yMax: 2.4 }} xLabel="x" yLabel="y"
      xMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]} yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => 2 - x} width={3} />
          <Curva e={e} f={(x) => (2.05 - x) / 1.05} width={2} color={CAL.g} />
          <Punto e={e} x={1} y={1} color={CAL.ok} r={6} />
          <Rotulo e={e} x={1} y={1} dx={12} dy={-6} size={18} bold color={CAL.ok} anchor="start">solución (1, 1)</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[1, 1]} b={[2, 0]} color={CAL.bad} width={2.4} dashed />
              <Punto e={e} x={2} y={0} color={CAL.bad} r={6} />
              <Rotulo e={e} x={1.85} y={-0.52} anchor="end" size={18} bold color={CAL.bad}>aproximación (2, 0)</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

export default function C06Residuo() {
  return (
    <Leccion
      id="num3-06" title="Residuo y perturbaciones" level={LEVEL} dudas={C06_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Un residuo pequeño puede engañar", eyebrow: "el residuo",
          textos: [
            <Fragment key="a">
              <p>Sistema de dos ecuaciones casi iguales: x + y = 2; x + 1,05·y = 2,05.</p>
              <p>Su solución es (1, 1).</p>
            </Fragment>,
            <Fragment key="b">
              <p>Para una aproximación x̂, el <strong>residuo</strong> es lo que le falta para cumplir el sistema:</p>
              <Formula tex={String.raw`r = b - A\hat{x}`} />
              <p>Con x̂ = (2, 0) sale r = (0; 0,05): diminuto, aunque el error es del 100 %.</p>
            </Fragment>,
          ],
          figura: (beat) => <RectasFigure beat={beat} />,
        },
        {
          titulo: "Encerrar el error", eyebrow: "el intervalo",
          textos: [
            <p key="a">El error verdadero no se conoce, pero el residuo y cond(A) lo encierran entre dos números.</p>,
            <Fragment key="b">
              <p>Con el residuo relativo ρ = ‖r‖/‖b‖, el error relativo e cumple:</p>
              <Formula tex={String.raw`\dfrac{\rho}{\text{cond}(A)} \le e \le \text{cond}(A) \cdot \rho`} />
              <Formula tex={String.raw`e = \dfrac{\|x - \hat{x}\|}{\|x\|}`} />
              <Note tone="green">Si cond(A) = 1, ρ es exactamente el error.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Intervalo label="El error relativo queda entre dos cotas" beat={beat} bajo="res / cond" alto="cond · res" centro="error relativo de x̂" lineas={["res = tamaño del residuo / tamaño de b"]} />,
        },
        {
          titulo: "Si cambia el dato b", eyebrow: "perturbaciones",
          textos: [
            <p key="a">Se resuelve A(x + Δx) = b + Δb: el término independiente trae un error Δb.</p>,
            <Fragment key="b">
              <p>El error relativo de la solución puede ser hasta cond(A) veces el del dato:</p>
              <Formula tex={String.raw`\dfrac{\|\Delta x\|}{\|x\|} \le \text{cond}(A) \dfrac{\|\Delta b\|}{\|b\|}`} />
            </Fragment>,
            <Fragment key="c">
              <p>Para garantizar un error menor que una tolerancia, se despeja Δb:</p>
              <Formula tex={String.raw`\|\Delta b\| < \dfrac{\text{tol} \cdot \|b\|}{\text{cond}(A)}`} />
              <Note tone="red">Redondea este tope hacia abajo.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Intervalo label="El error del dato se amplifica como mucho cond veces" beat={beat ? 1 : 0} bajo="0" alto="cond · error de b" centro="error relativo de x" lineas={["error de b = tamaño de Δb / tamaño de b"]} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el intervalo del error",
        lead: "Se conocen A, su inversa, b y la aproximación x̂.",
        caption: "Usa la misma norma en todo: en A, en la inversa, en r y en b.",
        steps: [
          { tex: String.raw`r = b - A\hat{x}`, reason: "Calcula el residuo, fila a fila." },
          { tex: String.raw`\text{cond}(A) = \|A\| \cdot \|A^{-1}\|`, reason: "El número de condición." },
          { tex: String.raw`\rho_r = \dfrac{\|r\|}{\|b\|}`, reason: "El residuo relativo: se divide entre b, no entre x̂." },
          { tex: String.raw`\dfrac{\rho_r}{\text{cond}(A)} \le e_{rel} \le \text{cond}(A) \cdot \rho_r`, reason: "Escribe el intervalo completo." },
        ],
      }}
    />
  );
}
