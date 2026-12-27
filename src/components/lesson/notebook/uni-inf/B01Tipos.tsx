"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { siguiente } from "./tema1";
import { LEVEL_2, R1, TIPOS_1, checkR1, py, type Tipo1 } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 1. Tipos de dato y operadores. */

type State = { t: Tipo1[]; checked: boolean };
const INITIAL: State = { t: R1.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.t) && s.t.length === R1.length && s.t.every((v) => TIPOS_1.includes(v)) ? { t: s.t, checked: s.checked === true } : INITIAL;
};

const TIPOS = [
  ["7", "int", "número entero"],
  ["3.5", "float", "número con decimales"],
  ['"hola"', "str", "cadena de texto"],
  ["True", "bool", "verdadero o falso"],
];

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los cuatro tipos básicos: int, float, str y bool">
      <Tabla
        x={30}
        y={40}
        rh={42}
        size={18}
        headSize={15}
        cols={[{ w: 110, head: "valor" }, { w: 100, head: "tipo" }, { w: 210, head: "qué es" }]}
        filas={beat >= 1 ? TIPOS : TIPOS.slice(0, 2)}
        tono={(_, j) => (j === 1 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
      />
      {beat >= 2 && <T x={240} y={286} size={17} color={CAL.g} bold>{'7 es int;  7.0 es float;  "7" es str'}</T>}
    </Hoja>
  );
}

function DivisionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="17 puntos en grupos de 5: salen 3 grupos completos y sobran 2">
      {Array.from({ length: 17 }, (_, k) => (
        <circle key={k} cx={50 + (k % 5) * 30} cy={62 + Math.floor(k / 5) * 40} r={9} fill={k < 15 ? CAL.f : CAL.g} />
      ))}
      {[0, 1, 2].map((f) => <rect key={f} x={32} y={45 + 40 * f} width={156} height={34} rx={17} fill="none" stroke={CAL.f} strokeWidth={1.5} />)}
      <T x={110} y={222} color={CAL.muted}>17 en grupos de 5</T>
      {beat >= 1 && (
        <>
          <T x={345} y={96} size={21} bold color={CAL.f}>17 // 5 = 3</T>
          <T x={345} y={118} color={CAL.muted}>grupos completos</T>
          <T x={345} y={166} size={21} bold color={CAL.g}>17 % 5 = 2</T>
          <T x={345} y={188} color={CAL.muted}>los que sobran</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <T x={345} y={236} size={21} bold color={CAL.p}>17 / 5 = 3.4</T>
          <T x={345} y={258} color={CAL.muted}>siempre float</T>
        </>
      )}
    </Hoja>
  );
}

const ORDEN = [
  ["( )", "paréntesis"],
  ["**", "potencia"],
  ["*,  /,  //,  %", "de izquierda a derecha"],
  ["+,  -", "de izquierda a derecha"],
  ["<, <=, >, >=, ==, !=", "comparaciones"],
  ["not, and, or", "en ese orden"],
];

function OrdenFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Orden de los operadores: paréntesis, potencia, producto y división, suma y resta, comparaciones y lógicos">
      <Tabla
        x={36}
        y={22}
        rh={36}
        size={16}
        headSize={15}
        cols={[{ w: 208, head: "primero lo de arriba" }, { w: 200, head: "nota" }]}
        filas={beat >= 1 ? ORDEN : ORDEN.slice(0, 4)}
        tono={(_, j) => (j === 0 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
      {beat >= 2 && <T x={240} y={302} size={16} bold color={CAL.p}>int con float da float: 2 * 1.5 = 3.0</T>}
    </Hoja>
  );
}

export default function B01Tipos() {
  const [state, setState] = useNotebookState("inf2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.t) : null;
  return (
    <Leccion
      id="inf2-01"
      title="Tipos de dato y operadores"
      level={LEVEL_2}
      dudas={B01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cada valor tiene un tipo",
          eyebrow: "int, float, str, bool",
          figura: (beat) => <TiposFigure beat={beat} />,
          textos: [
            <p key="a">Una variable guarda un valor: <Py>a = 7</Py>. El <strong>tipo</strong> del valor decide qué se puede hacer con él. Los números son <Py>int</Py> o <Py>float</Py>.</p>,
            <p key="b">Entre comillas es texto, <Py>str</Py>. El resultado de una comparación es <Py>bool</Py>.</p>,
            <div key="c">
              <p>El punto decimal ya hace que un número sea float, aunque no tenga decimales.</p>
              <Note tone="red">El examen trae una tabla de expresiones y pide siempre dos cosas: el resultado y su tipo.</Note>
            </div>,
          ],
        },
        {
          titulo: "Tres formas de dividir",
          eyebrow: "// % y /",
          figura: (beat) => <DivisionFigure beat={beat} />,
          textos: [
            <p key="a">Con 17 cosas se hacen grupos de 5.</p>,
            <p key="b"><Py>{"//"}</Py> cuenta los grupos completos: el cociente entero. <Py>%</Py> da lo que sobra: el resto.</p>,
            <div key="c">
              <p><Py>/</Py> divide con decimales y su resultado <strong>siempre es float</strong>.</p>
              <Note tone="red">También si es exacta: 10 / 5 no es 2, es 2.0.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué se calcula antes",
          eyebrow: "prioridad de los operadores",
          figura: (beat) => <OrdenFigure beat={beat} />,
          textos: [
            <p key="a">El orden es el de las matemáticas. <Py>{"//"}</Py> y <Py>%</Py> van al mismo nivel que el producto.</p>,
            <p key="b">Después se compara y, al final, se aplican not, and y or.</p>,
            <div key="c">
              <p>Si en una operación entra un float, el resultado es float.</p>
              <Note>La potencia es la única que va de derecha a izquierda: 2 ** 3 ** 2 es 2 ** 9.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: resultado y tipo",
        lead: <>Con <Py>a = 7</Py>, ¿cuánto vale <Py>2 + a // 2 * 1.5</Py> y de qué tipo es?</>,
        caption: "Una operación por línea, apuntando el tipo de cada resultado.",
        steps: [
          { tex: `${py("7 // 2")} \\to ${py("3")}; \\quad \\text{int}`, reason: "La división entera y el producto van al mismo nivel: empezamos por la izquierda." },
          { tex: `${py("3 * 1.5")} \\to ${py("4.5")}; \\quad \\text{float}`, reason: "Multiplicamos. Entra un float, así que el resultado es float." },
          { tex: `${py("2 + 4.5")} \\to ${py("6.5")}; \\quad \\text{float}`, reason: "Sumamos al final." },
        ],
      }}
      reto={{
        titulo: "Reto: elige el tipo",
        lead: <>Con <Py>a = 7</Py> y <Py>b = 2</Py>, pon el tipo del resultado de cada expresión.</>,
        caption: "Pulsa una casilla para cambiar de tipo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco expresiones y el tipo de su resultado" interactive>
            <Tabla
              x={70}
              y={34}
              rh={42}
              size={19}
              headSize={15}
              cols={[{ w: 200, head: "expresión" }, { w: 140, head: "tipo" }]}
              filas={R1.map((e, k) => [e.expr, state.t[k]!])}
              tono={(_, j) => (j === 1 ? { fill: CAL.pTint, color: result?.ok ? CAL.ok : CAL.p } : undefined)}
              onCell={(i, j) =>
                j === 0
                  ? undefined
                  : {
                      label: `Tipo de ${R1[i]!.expr}: ${state.t[i]}`,
                      onPress: () => setState((s) => ({ t: s.t.map((v, k) => (k === i ? siguiente(TIPOS_1, v) : v)), checked: false })),
                    }
              }
            />
          </Hoja>
        ),
      }}
    />
  );
}
