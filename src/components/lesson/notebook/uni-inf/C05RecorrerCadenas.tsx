"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { Lista } from "./listas";
import { Programa, Salida } from "./programa";
import { LEVEL_3, R5, checkR5, codigo, corre5, py } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 5. Cadenas: recorrerlas y construir otra. */

const N = [R5.metodos.length, R5.rels.length, R5.une.length];
type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 3 && s.f.every((v, k) => Number.isInteger(v) && v >= 0 && v < N[k]!) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function LetrasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La cadena hola en casillas: se lee como una lista, pero no se puede cambiar">
      <Lista x={144} y={46} nombre="s" valores={["h", "o", "l", "a"]} marca={beat === 0 ? [1] : []} />
      {beat === 0 && <T x={240} y={156} size={20} bold color={CAL.f}>{'s[1] → "o";  len(s) → 4'}</T>}
      {beat === 1 && (
        <>
          <Programa x={90} y={138} w={150} size={17} lh={34} lineas={["for c in s:", "    print(c)"]} />
          <Salida x={290} y={138} w={90} size={17} lineas={["h", "o", "l", "a"]} />
        </>
      )}
      {beat >= 2 && (
        <>
          <Programa x={150} y={138} w={180} size={18} lh={36} lineas={[[{ text: 's[0] = "H"', color: CAL.bad }]]} />
          <T x={240} y={222} size={19} bold color={CAL.bad}>error: una cadena no se cambia</T>
        </>
      )}
    </Hoja>
  );
}

const VUELTAS = [["e", '"_"'], ["s", '"_s"'], ["t", '"_st"'], ["e", '"_st_"']];

function ConstruirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Construir una cadena nueva letra a letra, con las vocales cambiadas por guiones bajos">
      <Programa x={16} y={34} w={290} size={13.5} lh={32} activa={[[1, 2], [3, 4, 5, 6], [7]][beat]} lineas={["def tapa(s):", '    nueva = ""', "    for c in s:", '        if c in "aeiou":', '            nueva = nueva + "_"', "        else:", "            nueva = nueva + c", "    return nueva"]} />
      <T x={393} y={52} size={17} bold color={CAL.f}>{'tapa("este")'}</T>
      <Tabla
        x={318}
        y={68}
        rh={34}
        size={18}
        headSize={15}
        cols={[{ w: 46, head: "c" }, { w: 104, head: "nueva" }]}
        filas={[["", '""'], ...VUELTAS].slice(0, beat === 0 ? 1 : 5)}
        tono={(i, j) => (j === 1 && i > 0 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
      {beat >= 2 && <T x={393} y={298} size={18} bold color={CAL.ok}>{'devuelve "_st_"'}</T>}
    </Hoja>
  );
}

const METODOS = [
  ["s.lower()", '"pan, té"', "todo en minúsculas"],
  ["s.upper()", '"PAN, TÉ"', "todo en mayúsculas"],
  ['s.replace("n", "z")', '"Paz, Té"', "cambia un texto por otro"],
  ['s.split(",")', '["Pan", " Té"]', "corta y da una lista"],
  ['"Pan" in s', "True", "si aparece dentro"],
];

function MetodosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Métodos de cadenas aplicados a Pan, Té">
      <T x={240} y={36} size={18} bold color={CAL.f}>{'s = "Pan, Té"'}</T>
      <Tabla
        x={13}
        y={54}
        rh={40}
        size={15.5}
        headSize={14}
        cols={[{ w: 158, head: "se escribe" }, { w: 122, head: "da" }, { w: 174, head: "qué hace" }]}
        filas={METODOS.slice(0, beat >= 1 ? 5 : 3)}
        tono={(_, j) => (j === 1 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
    </Hoja>
  );
}

export default function C05RecorrerCadenas() {
  const [state, setState] = useNotebookState("inf3-05", INITIAL, validate);
  const { f } = state;
  const result = state.checked ? checkR5(f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number, texto: string, label: string) => ({
    text: texto,
    label,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v + 1) % N[k]! : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf3-05"
      title="Cadenas: recorrer y construir"
      level={LEVEL_3}
      dudas={C05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una cadena, letra a letra",
          eyebrow: "se lee, pero no se cambia",
          figura: (beat) => <LetrasFigure beat={beat} />,
          textos: [
            <p key="a">Una cadena tiene posiciones, como una lista: <Py>s[1]</Py> es la segunda letra y <Py>len(s)</Py>, cuántas hay.</p>,
            <p key="b">También se recorre igual. En cada vuelta, c es una letra; los espacios cuentan.</p>,
            <div key="c">
              <p>La diferencia: no se puede cambiar una letra. Hay que construir otra cadena.</p>
              <Note tone="red">Tampoco tiene append: eso es solo de las listas.</Note>
            </div>,
          ],
        },
        {
          titulo: "Construir una cadena nueva",
          eyebrow: "empezar vacía y añadir",
          figura: (beat) => <ConstruirFigure beat={beat} />,
          textos: [
            <p key="a">Se empieza con la cadena vacía, <Py>{'""'}</Py>, antes del bucle. Es el 0 de los textos.</p>,
            <p key="b">En cada vuelta se le une algo al final. Con <Py>{'c in "aeiou"'}</Py> se pregunta si c es una vocal.</p>,
            <p key="c">Al acabar el bucle se devuelve la cadena nueva. La original sigue igual.</p>,
          ],
        },
        {
          titulo: "Métodos que ahorran trabajo",
          eyebrow: "lower, replace, split",
          figura: (beat) => <MetodosFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Un método va detrás de la cadena, con un punto. Devuelve <strong>otra</strong> cadena.</p>
              <Note tone="red">s.lower() no cambia s. Hay que guardarlo: s = s.lower().</Note>
            </div>,
            <p key="b"><Py>split</Py> corta la cadena por donde se le diga y da una lista. Sin nada entre los paréntesis, corta por los espacios.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: contar un carácter",
        lead: "«Una función que reciba una cadena y un carácter y devuelva cuántas veces aparece».",
        caption: "Es el mismo contador de las listas: solo cambia lo que se recorre.",
        steps: [
          { tex: codigo("def veces(s, car):", "    n = 0"), reason: "Recibe dos datos. El contador empieza en 0." },
          { tex: codigo("    for c in s:"), reason: "Recorremos la cadena letra a letra." },
          { tex: codigo("        if c == car:", "            n = n + 1"), reason: "Sumamos 1 si la letra es la que se busca." },
          { tex: codigo("    return n"), reason: "Devolvemos la cuenta, ya fuera del bucle." },
          { tex: `${py('veces("12FA2F", "F")')} \\to ${py("2")}`, reason: "Probamos con un ejemplo." },
        ],
      }}
      reto={{
        titulo: "Reto: del revés y sin espacios",
        lead: <>Con <Py>{'frase = "La ruta"'}</Py>, haz que el programa escriba <Py>atural</Py>: en minúsculas, sin el espacio y del revés.</>,
        caption: "Pulsa una ficha para cambiarla. Abajo se ve lo que escribe tu programa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa que limpia e invierte una frase" interactive>
            <Programa
              x={70}
              y={26}
              w={340}
              size={18}
              lh={38}
              color={color}
              lineas={[
                'nueva = ""',
                ["for c in ", ficha(0, R5.metodos[f[0]!]!, "Qué se recorre"), ":"],
                ["    if c ", ficha(1, R5.rels[f[1]!]!, "Condición"), ' " ":'],
                ["        nueva = ", ficha(2, R5.une[f[2]!]!, "Qué se une")],
                "print(nueva)",
              ]}
            />
            <Salida x={150} y={258} w={180} size={18} lineas={[corre5(f)]} color={color} />
          </Hoja>
        ),
      }}
    />
  );
}
