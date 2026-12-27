"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Flecha } from "./listas";
import { Programa, Salida } from "./programa";
import { FICHAS_1, LEVEL_3, checkR1, codigo, py } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 1. Funciones: def, parámetros y return. */

type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 5 && s.f.every((v, k) => FICHAS_1[k]![v] !== undefined) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function LlamadaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La llamada doble(4) salta a la función, calcula 8 y vuelve">
      <Programa x={40} y={50} w={210} size={17} lh={33} activa={[[3], [0, 1], [3, 4]][beat] ?? [3, 4]} lineas={["def doble(x):", "    return 2 * x", "", "a = doble(4)", "print(a)"]} />
      <T x={285} y={176} size={17} anchor="start" bold color={CAL.p}>1. llamada con 4</T>
      {beat >= 1 && <T x={285} y={92} size={17} anchor="start" bold color={CAL.f}>2. x = 4; devuelve 8</T>}
      {beat >= 2 && (
        <>
          <T x={285} y={204} size={17} anchor="start" bold color={CAL.ok}>3. a = 8</T>
          <Salida x={285} y={250} w={110} lineas={["8"]} color={CAL.ok} size={17} />
        </>
      )}
    </Hoja>
  );
}

const V = [
  { p: "n1", v: "4", c: CAL.f },
  { p: "n2", v: "9", c: CAL.g },
  { p: "n3", v: "2", c: CAL.p },
];

function ParametrosFigure({ beat }: { beat: number }) {
  const con = (k: "p" | "v") => V.flatMap((x, i) => [{ text: x[k], color: x.c }, ...(i < 2 ? [", "] : [])]);
  return (
    <Hoja label="Los valores 4, 9 y 2 pasan, por orden, a los parámetros n1, n2 y n3">
      <Programa x={70} y={30} w={340} size={17} lh={33} lineas={[["def media(", ...con("p"), "):"], "    m = (n1 + n2 + n3) / 3", "    return m"]} />
      <Programa x={70} y={194} w={340} size={17} lh={33} lineas={[["r = media(", ...con("v"), ")"]]} />
      {V.map((x, k) => beat >= 1 && <T key={k} x={150 + 90 * k} y={172} size={18} bold color={x.c}>{`${x.p} = ${x.v}`}</T>)}
      {beat >= 2 && <T x={240} y={276} size={18} bold color={CAL.ok}>r = 15 / 3 = 5.0</T>}
    </Hoja>
  );
}

function ReturnFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con return el resultado se puede usar; con print solo se escribe">
      <T x={121} y={48} size={17} bold color={CAL.ok}>return devuelve</T>
      <Programa x={16} y={62} w={210} size={16} lh={32} lineas={["def doble(x):", [{ text: "    return", color: CAL.ok }, " 2 * x"], "", "y = doble(4) + 1"]} />
      <T x={121} y={234} size={19} bold color={CAL.ok}>y = 9</T>
      {beat >= 1 && (
        <>
          <T x={359} y={48} size={17} bold color={CAL.bad}>print solo escribe</T>
          <Programa x={254} y={62} w={210} size={16} lh={32} lineas={["def doble(x):", [{ text: "    print", color: CAL.bad }, "(2 * x)"], "", "y = doble(4) + 1"]} />
          <T x={359} y={234} size={19} bold color={CAL.bad}>error</T>
          <T x={359} y={258} size={15} color={CAL.muted}>doble(4) vale None: nada</T>
        </>
      )}
    </Hoja>
  );
}

export default function C01Funciones() {
  const [state, setState] = useNotebookState("inf3-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number, label: string) => ({
    text: FICHAS_1[k]![state.f[k]!]!,
    label,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v + 1) % FICHAS_1[k]!.length : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf3-01"
      title="Funciones: def y return"
      level={LEVEL_3}
      dudas={C01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un trozo de programa con nombre",
          eyebrow: "definir y llamar",
          figura: (beat) => <LlamadaFigure beat={beat} />,
          textos: [
            <p key="a"><Py>def</Py> guarda unas líneas con un nombre, pero no las ejecuta. Se ejecutan al <strong>llamar</strong> a la función: su nombre y, entre paréntesis, los datos.</p>,
            <p key="b">El programa salta a la función. El dato, 4, entra en <Py>x</Py>.</p>,
            <p key="c"><Py>return</Py> termina la función y su valor ocupa el sitio de la llamada: es como si pusiera <Py>a = 8</Py>.</p>,
          ],
        },
        {
          titulo: "Los datos entran por orden",
          eyebrow: "parámetros",
          figura: (beat) => <ParametrosFigure beat={beat} />,
          textos: [
            <p key="a">Los <strong>parámetros</strong> son los nombres de la cabecera, separados por comas. La cabecera acaba en dos puntos.</p>,
            <p key="b">En la llamada, el primer valor va al primer parámetro, el segundo al segundo, y así todos.</p>,
            <div key="c">
              <p>Lo que se crea dentro de la función, como <Py>m</Py>, solo existe dentro. Fuera se recoge con <Py>r = …</Py></p>
              <Note>Si se llama sin guardar el resultado, el valor se pierde.</Note>
            </div>,
          ],
        },
        {
          titulo: "Devolver no es escribir",
          eyebrow: "return frente a print",
          figura: (beat) => <ReturnFigure beat={beat} />,
          textos: [
            <p key="a">Si el enunciado dice «devuelve» o «retorna», la función acaba en <Py>return</Py>. El programa decide qué hacer con el valor.</p>,
            <div key="b">
              <p>Con <Py>print</Py> el número sale por pantalla, pero el programa no lo recibe.</p>
              <Note tone="red">Tampoco se lee con input dentro de la función si el enunciado dice que «recibe» el dato: ya está en el parámetro.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: del enunciado a la función",
        lead: "«Una función que reciba un precio y lo devuelva aumentado en un 4 %».",
        caption: "Primero la cabecera: qué recibe. Después, qué devuelve.",
        steps: [
          { tex: codigo("def con_iva(precio):"), reason: "Recibe un dato: ponemos un parámetro." },
          { tex: codigo("    total = precio * 1.04"), reason: "Calculamos con el parámetro, sin pedir nada por teclado." },
          { tex: codigo("    return total"), reason: "Devolvemos el resultado, sin escribirlo." },
          { tex: `${py("con_iva(50)")} \\to ${py("52.0")}`, reason: "Probamos con una llamada." },
        ],
      }}
      reto={{
        titulo: "Reto: arregla la función",
        lead: "Esta función tendría que devolver la media de tres números, pero tiene cinco errores. Corrígelos.",
        caption: "Pulsa cada ficha para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: función media con cinco errores" interactive>
            <Programa
              x={40}
              y={60}
              w={400}
              size={18}
              lh={44}
              color={color}
              lineas={[
                [ficha(0, "Palabra inicial"), " media(", ficha(1, "Parámetros"), ")", ficha(2, "Final de la cabecera")],
                ["    m = ", ficha(3, "Cuenta")],
                ["    ", ficha(4, "Última línea")],
              ]}
            />
            <Flecha x1={240} y1={222} x2={240} y2={250} />
            <T x={240} y={276} size={18} bold color={color}>{result?.ok ? "media(4, 9, 2) → 5.0" : "media(4, 9, 2) → ?"}</T>
          </Hoja>
        ),
      }}
    />
  );
}
