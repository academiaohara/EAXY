"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { T } from "../uni-myt/dibujo";
import { LuPasos, Matriz } from "./lu";
import { eliminacion } from "./metodos-3";
import { A_PIV, LEVEL, R2, checkR2 } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";
import { Mesa } from "./tema3-piezas";

/** Métodos Numéricos; Tema 3; 2. Pivote parcial: PA = LU. */

type State = { p1: number; p2: number; checked: boolean };
const INITIAL: State = { p1: -1, p2: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p1: enRango(s.p1, -1, 2, 1) ? s.p1 : -1, p2: enRango(s.p2, -1, 2, 1) ? s.p2 : -1, checked: s.checked === true };
};

function RetoFigure({ state, set, ok }: { state: State; set: (p: Partial<State>) => void; ok: boolean }) {
  const segunda = state.p1 === R2.p1;
  const M = segunda ? R2.tras : R2.A;
  const col = segunda ? 1 : 0;
  const elegida = segunda ? state.p2 : state.p1;
  const x = 90, y = 76, cw = 70, ch = 48;
  return (
    <Hoja label="Reto: pulsar la fila que hará de pivote" interactive>
      <T x={240} y={34} size={19} bold color={CAL.p}>{segunda ? "Columna 2: ¿qué fila es el pivote?" : "Columna 1: ¿qué fila es el pivote?"}</T>
      <Matriz x={x} y={y} filas={M.map((f) => [...f])} cw={cw} ch={ch} size={20}
        marca={(i, j) => (i === elegida ? (ok ? CAL.okTint : CAL.pTint) : j === col ? CAL.gTint : undefined)} />
      {[0, 1, 2].map((i) => (
        <g key={i} {...pulsable(`Fila ${i + 1} como pivote`, () => set(segunda ? { p2: i } : { p1: i }))}>
          <rect x={x + 3 * cw + 44} y={q(y + i * ch + 7)} width={100} height={34} rx={8} fill={elegida === i ? CAL.pTint : CAL.card} stroke={elegida === i ? CAL.p : CAL.cardBorder} strokeWidth={elegida === i ? 2.4 : 1.4} />
          <T x={x + 3 * cw + 94} y={q(y + i * ch + 30)} size={16}>{`pivote F_${i + 1}`}</T>
        </g>
      ))}
      <T x={240} y={264} size={17}>{segunda ? "Ya se subió F_3 y se hicieron ceros en la columna 1." : "La columna que se mira está teñida."}</T>
      {state.p1 >= 0 && (
        <g {...pulsable("Volver a la primera columna", () => set({ p1: -1, p2: -1 }))}>
          <rect x={160} y={278} width={160} height={30} rx={8} fill={CAL.card} stroke={CAL.cardBorder} />
          <T x={240} y={298} size={15}>volver a empezar</T>
        </g>
      )}
    </Hoja>
  );
}

export default function C02Pivote() {
  const [state, setState] = useNotebookState("num3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.p1, state.p2) : null;
  const P = eliminacion(A_PIV, true).at(-1)!.P;
  return (
    <Leccion
      id="num3-02" title="Pivote parcial: PA = LU" level={LEVEL} dudas={C02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El mayor, arriba", eyebrow: "por qué se cambian filas",
          textos: [
            <p key="a">Un pivote cero detiene a Gauss, y uno muy pequeño amplifica los errores de redondeo.</p>,
            <Fragment key="b">
              <p><strong>Pivote parcial</strong>: antes de hacer ceros en la columna k, se sube la fila con el mayor valor absoluto, mirando desde la diagonal hacia abajo.</p>
              <Note tone="green">Así todos los multiplicadores cumplen que su valor absoluto no pasa de 1.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LuPasos label="El 4 sube a la primera fila" A={A_PIV} pivote hasta={beat} />,
        },
        {
          titulo: "P, L y U a la vez", eyebrow: "el proceso entero",
          textos: [
            <p key="a">Se hacen los ceros de la columna 1 y se guardan los multiplicadores en L.</p>,
            <p key="b">Sigue la fila 3 con su multiplicador.</p>,
            <p key="c">Columna 2: el mayor es el 4. Se cambian las filas 2 y 3 en U y en P, y también los multiplicadores ya escritos en L.</p>,
            <p key="d">Último cero. Queda PA = LU.</p>,
          ],
          figura: (beat) => <LuPasos label="Factorización PA = LU completa" A={A_PIV} pivote hasta={beat + 2} />,
        },
        {
          titulo: "Qué es P", eyebrow: "matriz de permutación",
          textos: [
            <p key="a">P es la identidad con las filas en el orden en que han quedado. P·A es A con sus filas reordenadas.</p>,
            <Fragment key="b">
              <p>Cada cambio de filas cambia el signo del determinante:</p>
              <Formula tex={String.raw`\det A = (-1)^{c} \cdot u_{11} \cdot \ldots \cdot u_{nn}`} />
              <Note>c es el número de cambios de filas.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Mesa label="P reordena las filas de A" titulo="Orden final: F_2, F_3, F_1"
              piezas={[{ nombre: "P", filas: P, cw: 36 }, "·", { nombre: "A", filas: A_PIV.map((f) => [...f]), cw: 36 }, "=",
                { nombre: "PA", filas: beat >= 1 ? [[4, 2, 0], [2, 5, 2], [1, 2, 4]] : [["?", "?", "?"], ["?", "?", "?"], ["?", "?", "?"]], cw: 36 }]}
              lineas={beat >= 1 ? ["Aquí c = 2: det A = 4·4·3,25 = 52"] : []} />
          ),
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: PA = LU",
        lead: "Se conoce A; se piden P, L y U con pivote parcial.",
        caption: "El fallo más común: cambiar las filas de U y olvidar los multiplicadores que ya estaban en L.",
        steps: [
          { tex: String.raw`\max_{i \ge k} |u_{ik}|`, reason: "Busca el pivote en la columna k, de la diagonal hacia abajo." },
          { tex: String.raw`F_k \rightleftharpoons F_p`, reason: "Si no está en la diagonal, cambia las filas en U, en P y en los multiplicadores de L." },
          { tex: String.raw`F_i - m_{ik} F_k \to F_i; \quad m_{ik} = \dfrac{u_{ik}}{u_{kk}}`, reason: "Haz ceros y guarda cada multiplicador." },
          { tex: String.raw`P \cdot A = L \cdot U`, reason: "Escribe las tres matrices y comprueba una fila." },
        ],
      }}
      reto={{
        titulo: "Reto: elige los pivotes",
        lead: "Con pivote parcial, pulsa la fila que hace de pivote en cada columna.",
        caption: "Primero la columna 1; si aciertas, aparece la columna 2.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure state={state} set={(p) => setState((s) => ({ ...s, ...p, checked: false }))} ok={result?.ok === true} />,
      }}
    />
  );
}
