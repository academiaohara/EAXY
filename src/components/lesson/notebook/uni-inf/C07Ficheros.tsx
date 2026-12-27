"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Fichero, Flecha, Lista } from "./listas";
import { Programa, Salida } from "./programa";
import { LEVEL_3, R7, checkR7, codigo, corre7, py } from "./tema3";
import { C07_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 7. Ficheros de texto. */

const N = [R7.seps.length, R7.inicios.length, R7.fines.length, R7.suma.length];
type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 4 && s.f.every((v, k) => Number.isInteger(v) && v >= 0 && v < N[k]!) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function LeerFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Leer un fichero línea a línea: abrir, recorrer y cerrar">
      <Fichero x={36} y={72} w={104} size={19} nombre="num.txt" lineas={["7", "3", "5"]} activa={beat === 1 ? 0 : undefined} />
      <Programa x={186} y={58} w={270} size={17} lh={34} activa={[[0], [1, 2], [3]][beat]} lineas={['f = open("num.txt")', "for lin in f:", "    s = s + int(lin)", "f.close()"]} />
      {beat === 1 && <T x={321} y={244} size={18} bold color={CAL.f}>{'lin = "7\\n";  int(lin) = 7'}</T>}
      {beat >= 2 && <T x={321} y={244} size={18} bold color={CAL.ok}>s = 7 + 3 + 5 = 15</T>}
    </Hoja>
  );
}

function CortarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una línea con varios datos se corta con split y se convierte trozo a trozo">
      <T x={240} y={44} size={19} bold color={CAL.g}>{'lin = "6,8,7\\n"'}</T>
      <Flecha x1={240} y1={56} x2={240} y2={86} />
      <T x={256} y={78} size={16} anchor="start" color={CAL.muted}>{'p = lin.split(",")'}</T>
      <Lista x={150} y={96} w={60} nombre="p" valores={['"6"', '"8"', '"7\\n"']} color={CAL.g} size={17} />
      {beat >= 1 && (
        <>
          <Flecha x1={240} y1={160} x2={240} y2={192} />
          <T x={256} y={182} size={16} anchor="start" color={CAL.muted}>p[i] = int(p[i])</T>
          <Lista x={150} y={202} w={60} nombre="p" valores={[6, 8, 7]} color={CAL.ok} />
          <T x={240} y={290} size={16} color={CAL.muted}>ahora ya se pueden sumar</T>
        </>
      )}
    </Hoja>
  );
}

function EscribirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Escribir un fichero con w y con a">
      <Programa x={20} y={56} w={312} size={16.5} lh={34} activa={[[0], [1, 2], [3]][beat]} lineas={['f = open("medias.txt", "w")', "for x in [7.0, 5.5]:", '    f.write(str(x) + "\\n")', "f.close()"]} />
      <Fichero x={360} y={74} w={100} size={18} nombre="medias.txt" lineas={beat === 0 ? ["", ""] : ["7.0", "5.5"]} />
      {beat >= 2 && (
        <>
          <T x={240} y={250} size={17} bold color={CAL.p}>{'"w" borra lo que hubiera'}</T>
          <T x={240} y={276} size={17} bold color={CAL.f}>{'"a" añade al final'}</T>
        </>
      )}
    </Hoja>
  );
}

export default function C07Ficheros() {
  const [state, setState] = useNotebookState("inf3-07", INITIAL, validate);
  const { f } = state;
  const result = state.checked ? checkR7(f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const salida = corre7(f);
  const ficha = (k: number, texto: string, label: string) => ({
    text: texto,
    label,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v + 1) % N[k]! : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf3-07"
      title="Ficheros de texto"
      level={LEVEL_3}
      dudas={C07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Abrir, recorrer y cerrar",
          eyebrow: "leer línea a línea",
          figura: (beat) => <LeerFigure beat={beat} />,
          textos: [
            <p key="a"><Py>open</Py> abre el fichero. Se le da el nombre, entre comillas o en una variable.</p>,
            <div key="b">
              <p>Con un <Py>for</Py>, cada vuelta lee una línea. Es siempre <strong>texto</strong>, y acaba en <Py>\n</Py>, el salto de línea.</p>
              <Note>int y float no hacen caso de ese salto: int(&quot;7\n&quot;) da 7.</Note>
            </div>,
            <p key="c">Al terminar se cierra con <Py>f.close()</Py>, fuera del bucle. Los paréntesis no se pueden olvidar.</p>,
          ],
        },
        {
          titulo: "Varios datos en una línea",
          eyebrow: "split y convertir",
          figura: (beat) => <CortarFigure beat={beat} />,
          textos: [
            <p key="a">Si los datos van separados por comas, <Py>{'split(",")'}</Py> los corta. Si van separados por espacios, <Py>split()</Py>.</p>,
            <div key="b">
              <p>Los trozos siguen siendo texto. Se convierten uno a uno, con un bucle por posiciones.</p>
              <Note tone="red">No se puede escribir int(p) con la lista entera.</Note>
            </div>,
          ],
        },
        {
          titulo: "Escribir en un fichero",
          eyebrow: "w y a",
          figura: (beat) => <EscribirFigure beat={beat} />,
          textos: [
            <p key="a">Para escribir se añade <Py>{'"w"'}</Py> al abrir. Si el fichero no existe, lo crea.</p>,
            <p key="b"><Py>write</Py> solo admite texto, y no salta de línea. Por eso se pone <Py>str</Py> y se le une <Py>{'"\\n"'}</Py>.</p>,
            <p key="c">Con <Py>{'"w"'}</Py> se empieza de cero. Para conservar lo que ya hay, <Py>{'"a"'}</Py>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: de un fichero a una lista",
        lead: "«Una función que reciba el nombre de un fichero con un número en cada línea y devuelva la lista de los números».",
        caption: "Con una lista en la mano, el resto del problema es como siempre.",
        steps: [
          { tex: codigo("def lee(nombre):", "    lis = []"), reason: "Recibe el nombre. Preparamos la lista vacía." },
          { tex: codigo("    f = open(nombre)"), reason: "Abrimos con la variable, sin comillas." },
          { tex: codigo("    for lin in f:", "        lis.append(float(lin))"), reason: "Convertimos cada línea y la añadimos." },
          { tex: codigo("    f.close()", "    return lis"), reason: "Cerramos y devolvemos la lista. El return va el último: lo de detrás no se ejecuta." },
          { tex: `${py('"7\\n", "3\\n"')} \\to ${py("[7.0, 3.0]")}`, reason: "Probamos con dos líneas." },
        ],
      }}
      reto={{
        titulo: "Reto: la media de una línea",
        lead: <>La línea leída es <Py>{'lin = "Ana,6,8,7"'}</Py>. Haz que el programa escriba la media de las tres notas, 7.0.</>,
        caption: "Pulsa una ficha para cambiarla. Abajo se ve lo que escribe tu programa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa que calcula la media de una línea de texto" interactive>
            <Programa
              x={70}
              y={26}
              w={340}
              size={18}
              lh={38}
              color={color}
              lineas={[
                ["p = lin.split(", ficha(0, R7.seps[f[0]!]!, "Separador"), ")"],
                "s = 0",
                ["for i in range(", ficha(1, String(R7.inicios[f[1]!]), "Inicio"), ", ", ficha(2, String(R7.fines[f[2]!]), "Fin"), "):"],
                ["    s = s + ", ficha(3, R7.suma[f[3]!]!, "Qué se suma")],
                "print(s / 3)",
              ]}
            />
            <Salida x={150} y={258} w={180} size={18} lineas={[salida.texto]} color={salida.error ? CAL.bad : color} />
          </Hoja>
        ),
      }}
    />
  );
}
