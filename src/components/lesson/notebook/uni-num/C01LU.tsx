"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { LuPasos, Matriz } from "./lu";
import { frac } from "./metodos-3";
import { A_LU, LEVEL, R1, checkR1 } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 1. Factorización LU. */

type State = { m21: number; m31: number; checked: boolean };
const INITIAL: State = { m21: 0, m31: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { m21: enRango(s.m21, R1.min, R1.max, 1) ? s.m21 : 0, m31: enRango(s.m31, R1.min, R1.max, 1) ? s.m31 : 0, checked: s.checked === true };
};

const MARCAS = [CAL.okTint, CAL.pTint, CAL.gTint];
function MenoresFigure({ beat }: { beat: number }) {
  return (
    <Mesa
      label="Los menores principales son los determinantes de las esquinas de arriba a la izquierda"
      titulo="Menores principales"
      piezas={[{ nombre: "A", filas: [[2, 1, 1], [4, -6, 0], [-2, 7, 2]], cw: 58, marca: (i, j) => (Math.max(i, j) <= beat ? MARCAS[Math.max(i, j)] : undefined) }]}
      lineas={[["Δ_1 = 2", CAL.ok], ...(beat >= 1 ? ([["Δ_2 = 2·(−6) − 1·4 = −16", CAL.p]] as [string, string][]) : []), ...(beat >= 2 ? ([["Δ_3 = det A = −16", CAL.g]] as [string, string][]) : [])]}
    />
  );
}

function RetoFigure({ state, set, ok }: { state: State; set: (p: Partial<State>) => void; ok: boolean }) {
  const [f1, f2, f3] = R1.A as unknown as [number[], number[], number[]];
  const U = [f1, f2.map((v, j) => v - state.m21 * f1[j]!), f3.map((v, j) => v - state.m31 * f1[j]!)];
  const fila = (nombre: "m21" | "m31", etiqueta: string, x: number) => (
    <g>
      <T x={x + 76} y={240} size={17} bold>{`${etiqueta} = ${frac(state[nombre])}`}</T>
      <BotonSvg x={x} y={254} w={70} h={36} text="−1" label={`Bajar ${etiqueta}`} disabled={state[nombre] <= R1.min} onPress={() => set({ [nombre]: state[nombre] - 1 })} />
      <BotonSvg x={x + 82} y={254} w={70} h={36} text="+1" label={`Subir ${etiqueta}`} disabled={state[nombre] >= R1.max} onPress={() => set({ [nombre]: state[nombre] + 1 })} />
    </g>
  );
  return (
    <Hoja label="Reto: elegir los multiplicadores que hacen ceros en la primera columna" interactive>
      <Matriz x={56} y={70} nombre="L" filas={[[1, 0, 0], [state.m21, 1, 0], [state.m31, 0, 1]]} ch={38} marca={(i, j) => (j === 0 && i > 0 ? CAL.pTint : undefined)} />
      <Matriz x={264} y={70} nombre="U" filas={U} ch={38} pivotes={[[0, 0]]}
        marca={(i, j) => (j === 0 && i > 0 ? (U[i]![0] === 0 ? CAL.okTint : ok ? CAL.okTint : CAL.badTint) : undefined)} />
      {fila("m21", "m_21", 70)}
      {fila("m31", "m_31", 260)}
    </Hoja>
  );
}

export default function C01LU() {
  const [state, setState] = useNotebookState("num3-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.m21, state.m31) : null;
  return (
    <Leccion
      id="num3-01" title="Factorización LU" level={LEVEL} dudas={C01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Gauss guarda sus cuentas", eyebrow: "el método",
          textos: [
            <p key="a">Se escribe A como <strong>L·U</strong>: L triangular inferior con unos en la diagonal y U triangular superior. Se parte de U = A y L = I.</p>,
            <p key="b">A la fila 2 se le resta m₂₁ veces la fila 1, con m₂₁ = a₂₁/a₁₁. Ese multiplicador se apunta en L, en la posición (2, 1).</p>,
            <p key="c">Igual con la fila 3: su multiplicador va a la posición (3, 1).</p>,
            <p key="d">Se repite en la columna 2, ahora con el pivote u₂₂. Ya está: U es triangular y L tiene los tres multiplicadores.</p>,
          ],
          figura: (beat) => <LuPasos label="Eliminación de Gauss guardando los multiplicadores en L" A={A_LU} hasta={beat} />,
        },
        {
          titulo: "¿Se puede sin cambiar filas?", eyebrow: "cuándo existe",
          textos: [
            <p key="a">Los <strong>menores principales</strong> Δₖ son los determinantes de las submatrices k × k de arriba a la izquierda.</p>,
            <p key="b">Los pivotes son cocientes de menores: u₂₂ = Δ₂/Δ₁. Si un menor se anula, aparece un pivote cero.</p>,
            <Fragment key="c">
              <p>Gauss sin cambiar filas llega hasta el final si y solo si:</p>
              <Formula tex={String.raw`\Delta_1, \ldots, \Delta_{n-1} \ne 0`} />
              <Note tone="green">Δₙ puede ser cero: ya no se divide entre el último pivote.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MenoresFigure beat={beat} />,
        },
        {
          titulo: "Tener LU no es ser invertible", eyebrow: "pregunta de teoría",
          textos: [
            <p key="a">Esta matriz tiene las dos filas iguales: no es invertible y, sin embargo, se factoriza.</p>,
            <Fragment key="b">
              <p>U acaba con un cero en la diagonal y el determinante es:</p>
              <Formula tex={String.raw`\det A = u_{11} \cdot u_{22} \cdot \ldots \cdot u_{nn}`} />
              <Note tone="red">A es invertible solo si ningún uᵢᵢ es cero.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="Una matriz no invertible que tiene factorización LU"
              piezas={[{ nombre: "A", filas: [[1, 2], [1, 2]] }, "=", { nombre: "L", filas: [[1, 0], [1, 1]] }, "·", { nombre: "U", filas: [[1, 2], [0, 0]], marca: (i, j) => (beat >= 1 && i === 1 && j === 1 ? CAL.badTint : undefined) }]}
              lineas={beat >= 1 ? ["det A = 1·0 = 0"] : ["Las dos filas de A son iguales."]} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: A = LU",
        lead: "Se conoce A cuadrada; se piden L y U.",
        caption: "Ojo: en L va el multiplicador tal como se resta. Si haces F₂ + 3F₁, en L va −3.",
        steps: [
          { tex: String.raw`\Delta_1, \ldots, \Delta_{n-1} \ne 0`, reason: "Comprueba que existe y escríbelo." },
          { tex: String.raw`m_{ik} = \dfrac{u_{ik}}{u_{kk}}`, reason: "Columna k: un multiplicador por cada fila de debajo." },
          { tex: String.raw`F_i - m_{ik} F_k \to F_i`, reason: "Haz el cero y apunta el multiplicador en L." },
          { tex: String.raw`L \cdot U = A`, reason: "Multiplica una fila de L por una columna de U para comprobarlo." },
        ],
      }}
      reto={{
        titulo: "Reto: haz los ceros",
        lead: "Elige m₂₁ y m₃₁ para que la primera columna de U quede con ceros bajo el pivote 2. La fila i pasa a ser Fᵢ − mᵢ₁·F₁.",
        caption: "Los botones cambian el multiplicador; U se rehace al momento.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure state={state} set={(p) => setState((s) => ({ ...s, ...p, checked: false }))} ok={result?.ok === true} />,
      }}
    />
  );
}
