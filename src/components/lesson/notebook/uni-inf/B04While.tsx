"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { Programa, Salida } from "./programa";
import { siguiente } from "./tema1";
import { LEVEL_2, R4, checkR4, py } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 4. El bucle while y la tabla de iteraciones. */

type State = { t: string[][]; checked: boolean };
const INITIAL: State = { t: [["?", "?", "?", "?"], ["?", "?", "?", "?"]], checked: false };
const OPCIONES: readonly (readonly string[])[] = [R4.a, R4.b];
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.t) && s.t.length === 2 && s.t.every((f, i) => Array.isArray(f) && f.length === 4 && f.every((v) => OPCIONES[i]!.includes(v)));
  return ok ? { t: s.t!, checked: s.checked === true } : INITIAL;
};

function RepetirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un while que escribe 1, 2 y 3">
      <Programa x={60} y={50} w={220} size={17} lh={32} activa={[[1], [2, 3], [1, 4]][beat] ?? [1, 4]} lineas={["i = 1", "while i <= 3:", "    print(i)", "    i = i + 1", 'print("fin")']} />
      {beat >= 1 && (
        <g fill="none" stroke={CAL.f} strokeWidth={2}>
          <path d="M 56 169 H 34 V 105 H 50" />
          <path d="M 44 99 L 52 105 L 44 111" strokeLinejoin="round" />
        </g>
      )}
      <Salida x={320} y={66} w={100} min={4} lineas={[[], ["1"], ["1", "2", "3", "fin"]][beat] ?? ["1", "2", "3", "fin"]} color={CAL.ok} size={16} />
      {beat >= 2 && <T x={240} y={264} size={16} color={CAL.muted}>con i = 4 la condición es falsa y sale</T>}
    </Hoja>
  );
}

/** x = 6; s = 0; while x > 0: s = s + x; x = x - 2. */
const TRAZA = [["s", "0", "6", "10", "12"], ["x", "6", "4", "2", "0"]];

function TrazaFigure({ beat }: { beat: number }) {
  const cols = [44, 70, 74, 74, 74].map((w, k) => ({ w, head: ["", "inicio", "vuelta 1", "vuelta 2", "vuelta 3"][k]! }));
  return (
    <Hoja label="Tabla de iteraciones de s y x: s pasa por 0, 6, 10 y 12; x por 6, 4, 2 y 0">
      <Programa x={130} y={14} w={220} size={15.5} lh={27} lineas={["s = 0", "x = 6", "while x > 0:", "    s = s + x", "    x = x - 2"]} />
      <Tabla
        x={72}
        y={180}
        rh={34}
        size={18}
        headSize={13.5}
        cols={cols}
        hasta={[2, 3, 5][beat] ?? 5}
        filas={TRAZA}
        tono={(_, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : j === 4 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 2 && <T x={240} y={307} size={15} color={CAL.muted}>{"con x = 0, la condición 0 > 0 es falsa"}</T>}
    </Hoja>
  );
}

function FallosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un bucle que no termina y otro que no da ninguna vuelta">
      <T x={122} y={54} size={17} bold color={CAL.bad}>no termina nunca</T>
      <Programa x={18} y={68} w={208} size={16} lh={30} lineas={["i = 1", "while i <= 3:", "    print(i)"]} />
      <T x={122} y={204} size={15} color={CAL.muted}>i vale siempre 1</T>
      <T x={122} y={226} size={15} color={CAL.muted}>falta i = i + 1</T>
      {beat >= 1 && (
        <>
          <T x={356} y={54} size={17} bold color={CAL.g}>ninguna vuelta</T>
          <Programa x={252} y={68} w={208} size={16} lh={30} lineas={["i = 5", "while i <= 3:", "    print(i)"]} />
          <T x={356} y={204} size={15} color={CAL.muted}>{"5 <= 3 es falsa"}</T>
          <T x={356} y={226} size={15} color={CAL.muted}>ya al empezar</T>
        </>
      )}
    </Hoja>
  );
}

export default function B04While() {
  const [state, setState] = useNotebookState("inf2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.t) : null;
  return (
    <Leccion
      id="inf2-04"
      title="El bucle while y su traza"
      level={LEVEL_2}
      dudas={B04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Repetir mientras se cumpla",
          eyebrow: "while",
          figura: (beat) => <RepetirFigure beat={beat} />,
          textos: [
            <p key="a"><Py>while</Py> mira la condición. Si es verdadera, entra en el bloque sangrado.</p>,
            <p key="b">Al acabar el bloque <strong>vuelve arriba</strong> y mira la condición otra vez. Cada pasada es una iteración, o vuelta.</p>,
            <p key="c">Cuando la condición es falsa, sigue por la primera línea sin sangrar.</p>,
          ],
        },
        {
          titulo: "La tabla de iteraciones",
          eyebrow: "cómo se responde en el examen",
          figura: (beat) => <TrazaFigure beat={beat} />,
          textos: [
            <p key="a">Una fila por variable. La primera columna es el valor <strong>antes</strong> del bucle.</p>,
            <p key="b">En cada columna se apunta lo que valen <strong>al terminar</strong> la vuelta. Las líneas se hacen en orden: s usa la x de antes de restarle 2.</p>,
            <p key="c">Antes de abrir otra columna se comprueba la condición. Si es falsa, las que sobran quedan en blanco.</p>,
          ],
        },
        {
          titulo: "Dos bucles con problemas",
          eyebrow: "infinito o ninguna vuelta",
          figura: (beat) => <FallosFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Dentro del bucle tiene que cambiar algo que acabe haciendo falsa la condición.</p>
              <Note tone="red">Al escribir un while es fácil olvidar <Py>i = i + 1</Py>. Compruébalo siempre.</Note>
            </div>,
            <p key="b">Si la condición ya es falsa al llegar, el bloque no se ejecuta ni una vez. No es un error.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: las cifras de 725",
        lead: <>¿Qué escribe <Py>{"while n > 0:"}</Py> con <Py>print(n % 10)</Py> y <Py>n = n // 10</Py> dentro, si n = 725?</>,
        caption: "En cada vuelta: comprobar, hacer las líneas en orden y volver arriba.",
        steps: [
          { tex: `${py("725 % 10")} \\to ${py("5")}; \\quad ${py("n = 725 // 10")} \\to ${py("72")}`, reason: "Vuelta 1: 725 es mayor que 0. Escribe la última cifra y se la quita al número." },
          { tex: `${py("72 % 10")} \\to ${py("2")}; \\quad ${py("n = 72 // 10")} \\to ${py("7")}`, reason: "Vuelta 2: 72 es mayor que 0." },
          { tex: `${py("7 % 10")} \\to ${py("7")}; \\quad ${py("n = 7 // 10")} \\to ${py("0")}`, reason: "Vuelta 3: 7 es mayor que 0." },
          { tex: `${py("0 > 0")} \\to \\text{False}`, reason: "Termina. Ha escrito 5, 2 y 7: las cifras de la última a la primera." },
        ],
      }}
      reto={{
        titulo: "Reto: rellena la tabla",
        lead: "Apunta lo que valen a y b al terminar cada vuelta. Si una vuelta no se da, pon una raya.",
        caption: "Pulsa una casilla para cambiar su valor.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tabla de iteraciones de a y b" interactive>
            <Programa x={130} y={14} w={220} size={15.5} lh={27} lineas={["a = 10", "b = 1", "while a > b:", "    a = a - 2", "    b = b + 1"]} />
            <Tabla
              x={35}
              y={184}
              rh={36}
              size={19}
              headSize={13.5}
              cols={[40, 66, 76, 76, 76, 76].map((w, k) => ({ w, head: ["", "inicio", "vuelta 1", "vuelta 2", "vuelta 3", "vuelta 4"][k]! }))}
              filas={[["a", "10", ...state.t[0]!], ["b", "1", ...state.t[1]!]]}
              tono={(_, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : j >= 2 ? { fill: CAL.pTint, color: result?.ok ? CAL.ok : CAL.p } : undefined)}
              onCell={(i, j) =>
                j < 2
                  ? undefined
                  : {
                      label: `${i === 0 ? "a" : "b"}, vuelta ${j - 1}: ${state.t[i]![j - 2]}`,
                      onPress: () => setState((s) => ({ t: s.t.map((f, r) => (r === i ? f.map((v, c) => (c === j - 2 ? siguiente(OPCIONES[i]!, v) : v)) : f)), checked: false })),
                    }
              }
            />
          </Hoja>
        ),
      }}
    />
  );
}
