"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Flecha, MatrizLista } from "./listas";
import { Programa } from "./programa";
import { LEVEL_3, R6, checkR6, codigo, py } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 6. Matrices: listas de listas. */

type State = { sel: string[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.sel) && s.sel.every((v) => /^[0-2],[0-3]$/.test(String(v))) ? { sel: s.sel, checked: s.checked === true } : INITIAL;
};

const M = [[1, 5, 2], [4, 0, 3]];

function FilasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Matriz de dos filas y tres columnas guardada como lista de listas">
      <T x={240} y={44} size={19} bold color={CAL.f}>{"m = [[1, 5, 2], [4, 0, 3]]"}</T>
      <MatrizLista x={155} y={94} m={M} lado={58} marca={[[], ["1,0", "1,1", "1,2"], ["1,2"]][beat]} color={beat === 1 ? CAL.g : CAL.f} />
      <T x={240} y={248} size={20} bold color={beat === 1 ? CAL.g : CAL.f}>{["2 filas, 3 columnas", "m[1] → [4, 0, 3]", "m[1][2] → 3"][beat]}</T>
      <T x={240} y={276} size={16} color={CAL.muted}>{["len(m) → 2;  len(m[0]) → 3", "una fila entera, que es una lista", "fila 1, columna 2"][beat]}</T>
    </Hoja>
  );
}

function DosBuclesFigure({ beat }: { beat: number }) {
  const marca = [["0,0"], ["0,0", "0,1", "0,2"], ["0,0", "0,1", "0,2", "1,0", "1,1", "1,2"]][beat] ?? [];
  return (
    <Hoja label="Dos bucles recorren la matriz por filas">
      <Programa x={80} y={22} w={320} size={17} lh={32} activa={beat === 0 ? [0] : [1, 2]} lineas={["for i in range(len(m)):", "    for j in range(len(m[i])):", "        s = s + m[i][j]"]} />
      <MatrizLista x={165} y={168} m={M} lado={50} marca={marca} color={CAL.ok} />
      <T x={390} y={212} size={18} bold color={CAL.ok}>{["i = 0, j = 0", "s = 8", "s = 15"][beat]}</T>
    </Hoja>
  );
}

function PorFilasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una función de listas aplicada a cada fila de la matriz">
      <Programa x={110} y={26} w={260} size={18} lh={36} activa={[beat]} lineas={["for fila in m:", "    print(suma(fila))"]} />
      <MatrizLista x={90} y={158} m={M} lado={54} marca={["0,0", "0,1", "0,2", ...(beat >= 1 ? ["1,0", "1,1", "1,2"] : [])]} color={CAL.g} />
      <Flecha x1={262} y1={185} x2={312} y2={185} color={CAL.g} />
      <T x={370} y={191} size={18} bold color={CAL.g}>suma: 8</T>
      {beat >= 1 && (
        <>
          <Flecha x1={262} y1={239} x2={312} y2={239} color={CAL.g} />
          <T x={370} y={245} size={18} bold color={CAL.g}>suma: 7</T>
        </>
      )}
    </Hoja>
  );
}

export default function C06Matrices() {
  const [state, setState] = useNotebookState("inf3-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.sel) : null;
  return (
    <Leccion
      id="inf3-06"
      title="Matrices: listas de listas"
      level={LEVEL_3}
      dudas={C06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cada fila es una lista",
          eyebrow: "primero la fila, luego la columna",
          figura: (beat) => <FilasFigure beat={beat} />,
          textos: [
            <p key="a">Una matriz se guarda como una lista que tiene dentro otras listas: una por fila. <Py>len(m)</Py> da el número de filas.</p>,
            <p key="b">Con un solo índice se saca una <strong>fila entera</strong>.</p>,
            <p key="c">Con dos, un número: primero la fila y después la columna. Las dos empiezan en 0.</p>,
          ],
        },
        {
          titulo: "Dos bucles para verla entera",
          eyebrow: "i filas, j columnas",
          figura: (beat) => <DosBuclesFigure beat={beat} />,
          textos: [
            <p key="a">El bucle de fuera elige la fila, i. El de dentro recorre sus columnas, j.</p>,
            <p key="b">Con i = 0, j pasa por toda la primera fila: 1 + 5 + 2.</p>,
            <div key="c">
              <p>Después i vale 1 y se repite con la segunda. La suma total es 15.</p>
              <Note>El acumulador s empieza en 0 antes de los dos bucles.</Note>
            </div>,
          ],
        },
        {
          titulo: "Usar una función con cada fila",
          eyebrow: "lo más pedido",
          figura: (beat) => <PorFilasFigure beat={beat} />,
          textos: [
            <p key="a">Si ya hay una función que trabaja con una lista, no hacen falta dos bucles. Se recorre la matriz fila a fila.</p>,
            <div key="b">
              <p>Cada <Py>fila</Py> es una lista normal, y se le pasa a la función.</p>
              <Note>Si la función cambia la fila, cambia la matriz: es la misma lista.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: la matriz en pantalla",
        lead: "«Escribe la matriz m por filas, con los números separados por un espacio».",
        caption: "Con print(m) saldría con corchetes y en una sola línea.",
        steps: [
          { tex: codigo("for fila in m:"), reason: "Vamos fila a fila." },
          { tex: codigo("    for x in fila:"), reason: "Dentro de cada fila, número a número." },
          { tex: codigo('        print(x, end=" ")'), reason: "Escribimos sin saltar de línea: end pone un espacio." },
          { tex: codigo("    print()"), reason: "Saltamos de línea al acabar la fila: a la altura del segundo for." },
          { tex: `${py("[[1, 2], [3, 4]]")} \\to \\begin{array}{l}${py("1 2")}\\\\${py("3 4")}\\end{array}`, reason: "Probamos con una matriz pequeña." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué casillas lee?",
        lead: "Marca las casillas de la matriz que escribe este programa.",
        caption: "Pulsa una casilla para marcarla o quitarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: marcar las casillas que lee el programa" interactive>
            <Programa x={110} y={18} w={260} size={18} lh={34} lineas={["for i in range(len(m)):", "    print(m[i][i + 1])"]} />
            <MatrizLista
              x={144}
              y={138}
              m={R6.m}
              lado={50}
              marca={state.sel}
              color={result?.ok ? CAL.ok : CAL.p}
              onCell={(i, j) => {
                const c = `${i},${j}`;
                const si = state.sel.includes(c);
                return { label: `Fila ${i}, columna ${j}: ${si ? "marcada" : "sin marcar"}`, onPress: () => setState((s) => ({ sel: si ? s.sel.filter((v) => v !== c) : [...s.sel, c], checked: false })) };
              }}
            />
          </Hoja>
        ),
      }}
    />
  );
}
