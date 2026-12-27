"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { LEVEL } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 3. Resolver con LU. */

const L = [[1, 0, 0], [2, 1, 0], [-1, -1, 1]];
const U = [[2, 1, 1], [0, -8, -2], [0, 0, 1]];
const fila = (k: number) => (i: number) => (i === k ? CAL.pTint : undefined);

export default function C03Resolver() {
  return (
    <Leccion
      id="num3-03" title="Resolver con LU" level={LEVEL} dudas={C03_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Un sistema, dos triángulos", eyebrow: "la idea",
          textos: [
            <p key="a">Con PA = LU, el sistema Ax = b se multiplica por P: LUx = Pb.</p>,
            <Fragment key="b">
              <p>Se llama y al producto Ux, y quedan dos sistemas triangulares:</p>
              <Formula tex={String.raw`Ly = Pb; \quad Ux = y`} />
              <Note tone="green">Factorizar es lo caro. Con L y U guardadas, cada b nuevo se resuelve enseguida.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="El sistema se parte en dos sistemas triangulares" titulo={beat ? "Primero y, después x" : "LUx = Pb"}
              piezas={[{ nombre: "L", filas: L, cw: 40 }, { nombre: "U", filas: U, cw: 40 }, { nombre: "x", filas: [["x_1"], ["x_2"], ["x_3"]], cw: 44 }, "=", { nombre: "Pb", filas: [[5], [-2], [9]], cw: 40 }]}
              lineas={beat ? [["Ly = Pb; Ux = y", CAL.p]] : []} />
          ),
        },
        {
          titulo: "Bajar: Ly = Pb", eyebrow: "sustitución hacia delante",
          textos: [
            <p key="a">La primera fila de L solo tiene y₁: sale directamente.</p>,
            <p key="b">La fila 2 tiene y₁, ya conocido, e y₂.</p>,
            <p key="c">La fila 3 da y₃. Como la diagonal de L son unos, nunca hay que dividir.</p>,
          ],
          figura: (beat) => (
            <Mesa label="Sustitución hacia delante, de arriba abajo" titulo="Ly = Pb"
              piezas={[{ nombre: "L", filas: L, marca: fila(beat) }, { nombre: "y", filas: [[5], [beat >= 1 ? -12 : "y_2"], [beat >= 2 ? 2 : "y_3"]], marca: fila(beat) }, "=", { nombre: "Pb", filas: [[5], [-2], [9]], marca: fila(beat) }]}
              lineas={[["y_1 = 5", "y_2 = −2 − 2·5 = −12", "y_3 = 9 + 5 + (−12) = 2"][beat]!]} />
          ),
        },
        {
          titulo: "Subir: Ux = y", eyebrow: "sustitución hacia atrás",
          textos: [
            <p key="a">Ahora se empieza por abajo: la última fila de U solo tiene x₃.</p>,
            <p key="b">La fila 2 da x₂. Aquí sí se divide por el elemento de la diagonal.</p>,
            <p key="c">La fila 1 da x₁.</p>,
          ],
          figura: (beat) => (
            <Mesa label="Sustitución hacia atrás, de abajo arriba" titulo="Ux = y"
              piezas={[{ nombre: "U", filas: U, marca: fila(2 - beat) }, { nombre: "x", filas: [[beat >= 2 ? 1 : "x_1"], [beat >= 1 ? 1 : "x_2"], [2]], marca: fila(2 - beat) }, "=", { nombre: "y", filas: [[5], [-12], [2]], marca: fila(2 - beat) }]}
              lineas={[["x_3 = 2", "x_2 = (−12 + 2·2) / (−8) = 1", "x_1 = (5 − 1 − 2) / 2 = 1"][beat]!]} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: resolver con LU",
        lead: "Se conocen P, L, U y b; se pide x.",
        caption: "No te olvides de P: si hubo cambios de filas, el primer sistema lleva Pb, no b.",
        steps: [
          { tex: String.raw`Pb`, reason: "Reordena b igual que las filas de A." },
          { tex: String.raw`Ly = Pb`, reason: "Resuelve de arriba abajo." },
          { tex: String.raw`Ux = y`, reason: "Resuelve de abajo arriba." },
          { tex: String.raw`Ax = b`, reason: "Sustituye x en una ecuación original para comprobar." },
        ],
      }}
    />
  );
}
