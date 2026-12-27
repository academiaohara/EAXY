"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Programa, Rejilla, Salida } from "./programa";
import { siguiente } from "./tema1";
import { COMPARADORES, DERECHA, IZQUIERDA, LEVEL_2, PATRONES, R7, checkR7, cumple7, objetivo7, py, type Cond7 } from "./tema2";
import { B07_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 7. Bucles anidados. */

type State = Cond7 & { checked: boolean };
const INITIAL: State = { ...R7.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return IZQUIERDA.includes(s.izq!) && COMPARADORES.includes(s.rel!) && DERECHA.includes(s.der!)
    ? { izq: s.izq!, rel: s.rel!, der: s.der!, checked: s.checked === true }
    : INITIAL;
};

function OrdenFigure({ beat }: { beat: number }) {
  const hasta = [1, 3, 9][beat] ?? 9;
  return (
    <Hoja label="Dos bucles anidados: por cada i, j recorre todos sus valores">
      <Programa x={18} y={88} w={222} size={16} lh={33} activa={[[0, 1, 2], [1, 2], [0, 1, 2]][beat] ?? [0, 1, 2]} lineas={["for i in range(3):", "    for j in range(3):", "        print(i, j)"]} />
      <g>
        {Array.from({ length: 9 }, (_, k) => {
          const [i, j] = [Math.floor(k / 3), k % 3];
          const x = 316 + j * 50;
          const y = 90 + i * 50;
          return (
            <g key={k}>
              <rect x={x} y={y} width={46} height={46} rx={6} fill={k < hasta ? CAL.f : "#fff"} stroke={CAL.f} strokeWidth={1.4} />
              <T x={x + 23} y={y + 30} size={18} bold color={k < hasta ? "#fff" : CAL.muted}>{`${i} ${j}`}</T>
            </g>
          );
        })}
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <T x={339 + 50 * k} y={80} size={14} color={CAL.muted}>{`j=${k}`}</T>
            <T x={304} y={118 + 50 * k} size={14} anchor="end" color={CAL.muted}>{`i=${k}`}</T>
          </g>
        ))}
      </g>
      {beat >= 2 && <T x={240} y={282} size={17} color={CAL.muted}>3 vueltas de i por 3 de j: 9 veces</T>}
    </Hoja>
  );
}

function PrintFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="print con end escribe seguido; print vacío salta de línea">
      <Programa x={18} y={64} w={236} size={15.5} lh={33} activa={beat >= 1 ? [3] : [2]} lineas={["for i in range(2):", "    for j in range(3):", '        print(j, end=" ")', "    print()"]} />
      <Salida x={296} y={90} w={150} min={2} lineas={beat >= 1 ? ["0 1 2", "0 1 2"] : ["0 1 2 0 1 2"]} color={beat >= 1 ? CAL.ok : CAL.bad} size={18} titulo={beat >= 1 ? "con print( )" : "sin la última línea"} />
    </Hoja>
  );
}

function PatronesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cuatro condiciones y su dibujo: diagonal, todo menos la diagonal, triángulo superior y tablero">
      {PATRONES.slice(0, [2, 3, 4][beat] ?? 4).map((p, k) => {
        const x = 78 + (k % 2) * 220;
        const y = 36 + Math.floor(k / 2) * 148;
        return (
          <g key={k}>
            <T x={x + 48} y={y - 12} size={17} bold color={k === 3 ? CAL.p : CAL.f}>{p.cond}</T>
            <Rejilla x={x} y={y} n={3} lado={32} valor={p.f} ejes={false} color={k === 3 ? CAL.p : CAL.f} />
          </g>
        );
      })}
    </Hoja>
  );
}

export default function B07Anidados() {
  const [state, setState] = useNotebookState("inf2-07", INITIAL, validate);
  const result = state.checked ? checkR7(state) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="inf2-07"
      title="Bucles anidados"
      level={LEVEL_2}
      dudas={B07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un bucle dentro de otro",
          eyebrow: "filas y columnas",
          figura: (beat) => <OrdenFigure beat={beat} />,
          textos: [
            <p key="a">El bucle de fuera empieza con i = 0. Entonces arranca el de dentro, con j = 0.</p>,
            <p key="b">El de dentro da <strong>todas</strong> sus vueltas mientras i no se mueve. Así se completa la fila.</p>,
            <p key="c">Después i pasa a 1 y j vuelve a empezar en 0. Las vueltas se multiplican.</p>,
          ],
        },
        {
          titulo: "Escribir en la misma línea",
          eyebrow: 'print(…, end=" ")',
          figura: (beat) => <PrintFigure beat={beat} />,
          textos: [
            <p key="a"><Py>print</Py> salta de línea al acabar. Con <Py>{'end=" "'}</Py> deja un espacio y no salta.</p>,
            <div key="b">
              <p><Py>print()</Py> vacío solo salta de línea. Se pone al terminar cada fila.</p>
              <Note tone="red">Mira su sangría: va dentro del bucle de i y fuera del de j.</Note>
            </div>,
          ],
        },
        {
          titulo: "Leer la condición como un dibujo",
          eyebrow: "1 donde se cumple, 0 donde no",
          figura: (beat) => <PatronesFigure beat={beat} />,
          textos: [
            <p key="a">El programa típico escribe 1 si se cumple una condición entre i y j, y 0 si no. La diagonal es <Py>i == j</Py>.</p>,
            <p key="b">Con <Py>{"i <= j"}</Py> la columna es igual o mayor que la fila: la diagonal y lo que queda a su derecha.</p>,
            <p key="c"><Py>i % 2 == j % 2</Py> se cumple si los dos son pares o los dos impares: sale un tablero de ajedrez.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la salida con i % 2 == j % 2",
        lead: "Se escribe 1 si se cumple y 0 si no, con i y j de 0 a 2.",
        caption: "Una fila por cada valor de i. Dentro de la fila, i no cambia.",
        steps: [
          { tex: `i = 0 \\to ${py("1 0 1")}`, reason: "Fila 0: el resto de i es 0. Se cumple con j = 0 y con j = 2." },
          { tex: `i = 1 \\to ${py("0 1 0")}`, reason: "Fila 1: el resto de i es 1. Solo se cumple con j = 1." },
          { tex: `i = 2 \\to ${py("1 0 1")}`, reason: "Fila 2: el resto vuelve a ser 0, igual que en la fila 0." },
        ],
      }}
      reto={{
        titulo: "Reto: la otra diagonal",
        lead: "Cambia la condición para que los unos queden en la diagonal que va de arriba a la derecha a abajo a la izquierda.",
        caption: "Pulsa una ficha para cambiarla. A la derecha se ve lo que escribe tu programa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: la condición de dos bucles anidados y lo que escribe" interactive>
            <Programa
              x={120}
              y={14}
              w={240}
              size={18}
              lh={34}
              color={color}
              lineas={[[
                "if ",
                { text: state.izq, label: "Izquierda", onPress: () => setState((s) => ({ ...s, izq: siguiente(IZQUIERDA, s.izq), checked: false })) },
                " ",
                { text: state.rel, label: "Relación", onPress: () => setState((s) => ({ ...s, rel: siguiente(COMPARADORES, s.rel), checked: false })) },
                " ",
                { text: state.der, label: "Derecha", onPress: () => setState((s) => ({ ...s, der: siguiente(DERECHA, s.der), checked: false })) },
                " :",
              ]]}
            />
            <T x={132} y={98} size={15} color={CAL.muted}>tiene que salir</T>
            <Rejilla x={60} y={130} n={4} lado={38} valor={objetivo7} />
            <T x={362} y={98} size={15} color={CAL.muted}>tu programa</T>
            <Rejilla x={290} y={130} n={4} lado={38} valor={(i, j) => cumple7(state, i, j)} color={color} />
          </Hoja>
        ),
      }}
    />
  );
}
