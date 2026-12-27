"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { Fichero, Flecha, MatrizLista } from "./listas";
import { Programa, Salida } from "./programa";
import { siguiente } from "./tema1";
import { DATOS_8, LEVEL_3, checkR8, codigo, py } from "./tema3";
import { C08_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 8. El problema completo: funciones y programa principal. */

const DATOS: readonly string[] = DATOS_8;
type State = { f: string[]; checked: boolean };
const INITIAL: State = { f: ["fila", "nombre", "m", "fila"], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 4 && s.f.every((v) => DATOS.includes(v)) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

const NOTAS = [[6, 8, 7], [4, 3, 5]];
const LEE = ["def lee_notas(nombre):", "    filas = []", "    f = open(nombre)", "    for lin in f:", '        p = lin.split(",")', "        for i in range(len(p)):", "            p[i] = float(p[i])", "        filas.append(p)", "    f.close()", "    return filas"];

function PlanFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla con lo que recibe y lo que devuelve cada función">
      <Fichero x={176} y={36} w={128} size={18} nombre="notas.txt" lineas={["6,8,7", "4,3,5"]} />
      <Tabla
        x={24}
        y={146}
        rh={42}
        size={17}
        headSize={15}
        cols={[{ w: 124, head: "función" }, { w: 144, head: "recibe" }, { w: 164, head: "devuelve" }]}
        filas={[["media", "una lista", "un número"], ["lee_notas", "un nombre", "lista de listas"]].slice(0, beat + 1)}
        tono={(_, j) => (j === 1 ? { fill: CAL.gTint, color: CAL.g } : j === 2 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 2 && <T x={240} y={302} size={17} bold color={CAL.f}>el programa las llama y escribe</T>}
    </Hoja>
  );
}

function LeeFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Función que lee el fichero y devuelve una lista de listas">
      <Programa x={12} y={26} w={274} size={14} lh={26} activa={[[1, 2], [4, 5, 6, 7], [8, 9]][beat]} lineas={LEE} />
      <Fichero x={326} y={40} w={104} size={17} nombre="notas.txt" lineas={["6,8,7", "4,3,5"]} activa={beat === 1 ? 0 : undefined} />
      {beat >= 1 && (
        <>
          <Flecha x1={378} y1={120} x2={378} y2={152} />
          <MatrizLista x={318} y={182} m={beat === 1 ? NOTAS.slice(0, 1) : NOTAS} lado={40} color={CAL.ok} marca={beat === 1 ? ["0,0", "0,1", "0,2"] : []} />
        </>
      )}
      {beat >= 2 && <T x={378} y={290} size={17} bold color={CAL.ok}>devuelve filas</T>}
    </Hoja>
  );
}

function PrincipalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Programa principal que usa las dos funciones">
      <Programa x={16} y={40} w={296} size={16} lh={36} activa={[[0, 1], [2, 3], [4, 5]][beat]} lineas={['nombre = input("Fichero: ")', "filas = lee_notas(nombre)", "for fila in filas:", "    m = media(fila)", "    if m >= 5:", '        print("Media:", m)']} />
      <Tabla
        x={336}
        y={54}
        rh={40}
        size={18}
        headSize={15}
        cols={[{ w: 76, head: "fila" }, { w: 52, head: "m" }]}
        filas={[["6,8,7", beat >= 1 ? "7.0" : ""], ["4,3,5", beat >= 1 ? "4.0" : ""]]}
        tono={(i, j) => (j === 1 && beat >= 1 ? (i === 0 ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.badTint, color: CAL.bad }) : undefined)}
      />
      {beat >= 2 && <Salida x={336} y={222} w={128} size={16} lineas={["Media: 7.0"]} color={CAL.ok} />}
    </Hoja>
  );
}

export default function C08ProblemaCompleto() {
  const [state, setState] = useNotebookState("inf3-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number) => ({
    text: state.f[k]!,
    label: `Ficha ${k + 1}`,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? siguiente(DATOS, v) : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf3-08"
      title="El problema completo de examen"
      level={LEVEL_3}
      dudas={C08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Primero, el plan",
          eyebrow: "qué recibe y qué devuelve",
          figura: (beat) => <PlanFigure beat={beat} />,
          textos: [
            <p key="a">Un fichero tiene tres notas por línea, separadas por comas. Hay que escribir las medias aprobadas. El enunciado pide una función <Py>media</Py>…</p>,
            <p key="b">…y otra que lea el fichero. Antes de escribir código, se apunta qué recibe y qué devuelve cada una.</p>,
            <div key="c">
              <p>De esa tabla salen las cabeceras y los return. El programa principal une las piezas.</p>
              <Note>Los apartados se puntúan por separado. Si uno no sale, usa su función en el siguiente como si estuviera hecha.</Note>
            </div>,
          ],
        },
        {
          titulo: "Del fichero a la matriz",
          eyebrow: "la función que más se repite",
          figura: (beat) => <LeeFigure beat={beat} />,
          textos: [
            <p key="a">Se prepara la lista vacía y se abre el fichero cuyo nombre se ha recibido.</p>,
            <p key="b">Cada línea se corta, se convierte trozo a trozo y se añade <strong>entera</strong>, como una fila.</p>,
            <p key="c">Al salir del bucle se cierra el fichero y se devuelve la lista de listas. Merece la pena sabérsela.</p>,
          ],
        },
        {
          titulo: "El programa principal",
          eyebrow: "llamar y escribir",
          figura: (beat) => <PrincipalFigure beat={beat} />,
          textos: [
            <p key="a">Va debajo de las funciones y sin sangría. Pide los datos y guarda lo que devuelve la primera función.</p>,
            <p key="b">Recorre las filas y llama a <Py>media</Py> con cada una.</p>,
            <p key="c">Decide y escribe. Aquí sí van los <Py>input</Py> y los <Py>print</Py>: en las funciones, no.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: la media de una lista",
        lead: "Falta la función media, que recibe una lista con las notas de un alumno.",
        caption: "Vale para cualquier cantidad de notas, porque se divide entre len(lis).",
        steps: [
          { tex: codigo("def media(lis):"), reason: "Recibe una lista: basta un parámetro." },
          { tex: codigo("    s = 0", "    for x in lis:", "        s = s + x"), reason: "Sumamos los valores con un acumulador." },
          { tex: codigo("    return s / len(lis)"), reason: "Dividimos entre cuántos hay y lo devolvemos, fuera del bucle." },
          { tex: `${py("media([6.0, 8.0, 7.0])")} \\to ${py("21.0 / 3")} \\to ${py("7.0")}`, reason: "Probamos con la primera línea del fichero." },
        ],
      }}
      reto={{
        titulo: "Reto: une las piezas",
        lead: "Las dos funciones ya están escritas. Pon en cada ficha la variable que necesita el programa principal.",
        caption: "Pulsa una ficha para cambiar la variable.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa principal con cuatro variables por colocar" interactive>
            <Programa
              x={60}
              y={24}
              w={360}
              size={19}
              lh={42}
              color={color}
              lineas={[
                'nombre = input("Fichero: ")',
                ["filas = lee_notas(", ficha(0), ")"],
                ["for fila in ", ficha(1), ":"],
                ["    m = media(", ficha(2), ")"],
                "    if m >= 5:",
                ["        print(", ficha(3), ")"],
              ]}
            />
          </Hoja>
        ),
      }}
    />
  );
}
