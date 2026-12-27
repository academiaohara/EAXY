"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Enteros, Py, T, Tabla } from "./dibujo";
import { Programa, Salida } from "./programa";
import { siguiente } from "./tema1";
import { LEVEL_2, R5, checkR5, py, rango } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 5. El bucle for y range. */

const LISTAS: readonly (readonly number[])[] = [R5.extremos, R5.extremos, R5.pasos];
type State = { r: number[]; checked: boolean };
const INITIAL: State = { r: [...R5.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.r) && s.r.length === 3 && s.r.every((v, k) => LISTAS[k]!.includes(v)) ? { r: s.r, checked: s.checked === true } : INITIAL;
};

function RangeFigure({ beat }: { beat: number }) {
  const v = rango(2, 11, 3);
  const X = (n: number) => 36 + (n / 12) * 408;
  return (
    <Hoja label="range(2, 11, 3) recorre 2, 5 y 8; el 11 no entra">
      <Programa x={106} y={24} w={268} size={17} lh={31} lineas={[["for i in range(", { text: "2", color: CAL.f }, ", ", { text: "11", color: CAL.bad }, ", ", { text: "3", color: CAL.ok }, "):"], "    print(i)"]} />
      <Enteros y={170} min={0} max={12} cumple={(n) => (beat >= 1 ? v.includes(n) : n === 2)} />
      {beat >= 1 &&
        [2, 5].map((a) => (
          <g key={a} fill="none" stroke={CAL.ok} strokeWidth={2}>
            <path d={`M ${X(a)} 160 Q ${X(a + 1.5)} 118 ${X(a + 3)} 158`} />
            <path d={`M ${X(a + 3) - 9} 152 L ${X(a + 3)} 159 L ${X(a + 3) + 3} 148`} strokeLinejoin="round" />
          </g>
        ))}
      {beat >= 2 && (
        <>
          <line x1={X(11)} y1={128} x2={X(11)} y2={182} stroke={CAL.bad} strokeWidth={2.5} />
          <T x={X(11)} y={120} size={15} bold color={CAL.bad}>fin</T>
        </>
      )}
      <T x={240} y={250} size={18} bold color={CAL.f}>{beat >= 1 ? "2  5  8" : "empieza en 2"}</T>
      {beat >= 2 && <T x={240} y={280} size={16} color={CAL.bad}>el fin nunca sale</T>}
    </Hoja>
  );
}

const FORMAS = [
  ["range(4)", "0 1 2 3"],
  ["range(1, 4)", "1 2 3"],
  ["range(5, 0, -1)", "5 4 3 2 1"],
  ["range(-4, 5, 4)", "-4 0 4"],
  ["range(4, 1)", "nada"],
];

function FormasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cinco range y los valores que recorren">
      <Tabla
        x={70}
        y={36}
        rh={41}
        size={18}
        headSize={15}
        cols={[{ w: 180, head: "escrito" }, { w: 160, head: "recorre" }]}
        filas={FORMAS.slice(0, [2, 4, 5][beat] ?? 5)}
        tono={(i, j) => (j === 1 ? (i === 4 ? { fill: CAL.badTint, color: CAL.bad } : { fill: CAL.fTint, color: CAL.f }) : undefined)}
      />
    </Hoja>
  );
}

function AcumularFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Suma de 1 a 4 con un for: 1, 3, 6 y 10">
      <Programa x={26} y={62} w={240} size={16} lh={31} activa={beat >= 1 ? [2] : [0]} lineas={["suma = 0", "for i in range(1, 5):", "    suma = suma + i", "print(suma)"]} />
      <Tabla
        x={300}
        y={62}
        rh={33}
        size={18}
        headSize={15}
        cols={[{ w: 70, head: "i" }, { w: 84, head: "suma" }]}
        filas={[["", "0"], ["1", "1"], ["2", "3"], ["3", "6"], ["4", "10"]].slice(0, beat >= 1 ? 5 : 1)}
        tono={(i, j) => (j === 1 && i === 4 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
    </Hoja>
  );
}

export default function B05For() {
  const [state, setState] = useNotebookState("inf2-05", INITIAL, validate);
  const [ini, fin, paso] = state.r as [number, number, number];
  const result = state.checked ? checkR5([ini, fin, paso]) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const v = rango(ini, fin, paso);
  const ficha = (k: number, label: string) => ({
    text: String(state.r[k]),
    label,
    onPress: () => setState((s) => ({ r: s.r.map((x, i) => (i === k ? siguiente(LISTAS[k]!, x) : x)), checked: false })),
  });
  return (
    <Leccion
      id="inf2-05"
      title="El bucle for y range"
      level={LEVEL_2}
      dudas={B05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "range(inicio, fin, paso)",
          eyebrow: "contar vueltas",
          figura: (beat) => <RangeFigure beat={beat} />,
          textos: [
            <p key="a"><Py>for</Py> repite el bloque dando a <Py>i</Py> un valor distinto en cada vuelta. El primero es el <strong>inicio</strong>.</p>,
            <p key="b">En cada vuelta se suma el <strong>paso</strong>. No hace falta escribir <Py>i = i + 3</Py>: lo hace el for.</p>,
            <div key="c">
              <p>Se para <strong>antes</strong> de llegar al fin.</p>
              <Note tone="red">El fin no entra nunca. Para llegar hasta 10 hay que escribir 11.</Note>
            </div>,
          ],
        },
        {
          titulo: "Formas de escribirlo",
          eyebrow: "con uno, dos o tres números",
          figura: (beat) => <FormasFigure beat={beat} />,
          textos: [
            <p key="a">Con un número, es el fin: se empieza en 0. Con dos, inicio y fin. Si no se escribe el paso, es 1.</p>,
            <p key="b">Con paso negativo se cuenta hacia atrás, y el inicio tiene que ser mayor que el fin.</p>,
            <p key="c">Si el paso va en sentido contrario al fin, no hay ninguna vuelta.</p>,
          ],
        },
        {
          titulo: "Acumular en un bucle",
          eyebrow: "sumas y productos",
          figura: (beat) => <AcumularFigure beat={beat} />,
          textos: [
            <p key="a">Para sumar muchos números se usa una variable que empieza en 0, <strong>antes</strong> del bucle.</p>,
            <div key="b">
              <p>En cada vuelta se le añade el nuevo: <Py>suma = suma + i</Py>.</p>
              <Note>Para un producto, como el factorial, se empieza en 1. Si empezara en 0, todo daría 0.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: qué recorre range(-10, 11, 5)",
        lead: "Se escriben los valores uno a uno, comparando siempre con el fin.",
        caption: "Paso positivo: se sigue mientras el valor sea menor que el fin.",
        steps: [
          { tex: "-10", reason: "El primer valor es el inicio." },
          { tex: "-10,\\ -5,\\ 0,\\ 5,\\ 10", reason: "Sumamos 5 cada vez." },
          { tex: `10 + 5 = 15; \\quad ${py("15 < 11")} \\to \\text{False}`, reason: "El siguiente ya no es menor que 11: paramos." },
          { tex: "-10,\\ -5,\\ 0,\\ 5,\\ 10", reason: "Contamos los valores: el bucle da 5 vueltas." },
        ],
      }}
      reto={{
        titulo: "Reto: cuenta atrás de 14 a 2",
        lead: "Cambia los tres números de range para que el programa escriba 14 12 10 8 6 4 2.",
        caption: "Pulsa un número para cambiarlo. En la recta se ven los valores que recorre tu bucle.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: un for con range y los valores que recorre" interactive>
            <Programa
              x={90}
              y={36}
              w={300}
              size={17}
              lh={34}
              color={color}
              lineas={[["for i in range(", ficha(0, "Inicio"), ", ", ficha(1, "Fin"), ", ", ficha(2, "Paso"), "):"], "    print(i)"]}
            />
            <Enteros y={164} min={0} max={16} cumple={(n) => v.includes(n)} color={color} />
            <Salida x={50} y={234} w={380} lineas={[v.length ? v.join(" ") : "(ninguna vuelta)"]} color={color} size={16} />
          </Hoja>
        ),
      }}
    />
  );
}
