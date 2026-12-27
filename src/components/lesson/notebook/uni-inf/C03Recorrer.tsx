"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { Lista } from "./listas";
import { Programa, Salida } from "./programa";
import { LEVEL_3, R3, checkR3, corre3, py, type Max3 } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 3. Recorrer una lista: contar, sumar y buscar. */

const N = [R3.fines.length, R3.rels.length, R3.guarda.length];
type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 3 && s.f.every((v, k) => Number.isInteger(v) && v >= 0 && v < N[k]!) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function DosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Recorrer por valores, for x in lis, o por posiciones, for i in range(len(lis))">
      <Lista x={168} y={24} nombre="lis" valores={[5, 7, 8]} marca={[1]} />
      <T x={121} y={122} size={17} bold color={CAL.f}>por valores</T>
      <Programa x={16} y={134} w={210} size={16} lh={32} lineas={[["for ", { text: "x", color: CAL.f }, " in lis:"], ["    print(", { text: "x", color: CAL.f }, ")"]]} />
      <T x={121} y={238} size={17} color={CAL.f}>x = 5, 7, 8</T>
      {beat >= 1 && (
        <>
          <T x={359} y={122} size={17} bold color={CAL.p}>por posiciones</T>
          <Programa x={244} y={134} w={228} size={13.5} lh={32} lineas={[["for ", { text: "i", color: CAL.p }, " in range(len(lis)):"], ["    print(", { text: "lis[i]", color: CAL.p }, ")"]]} />
          <T x={359} y={238} size={17} color={CAL.p}>i = 0, 1, 2</T>
        </>
      )}
      {beat >= 2 && <T x={240} y={288} size={17} bold color={CAL.g}>para cambiar la lista hace falta la posición</T>}
    </Hoja>
  );
}

function ContarFigure({ beat }: { beat: number }) {
  const cuenta = [[], [0], [0, 2, 3]][beat] ?? [0, 2, 3];
  return (
    <Hoja label="Contar cuántas veces está el 7 en una lista: 3">
      <Lista x={140} y={20} nombre="lista" valores={[7, 2, 7, 7, 5]} marca={cuenta} color={CAL.ok} />
      <Programa x={70} y={104} w={340} size={16} lh={30} activa={[[0, 1], [2, 3, 4], [5]][beat]} lineas={["def contar(lista, n):", "    c = 0", "    for x in lista:", "        if x == n:", "            c = c + 1", "    return c"]} />
      {beat >= 1 && <T x={362} y={222} size={19} bold color={CAL.ok}>{`c = ${beat >= 2 ? 3 : 1}`}</T>}
    </Hoja>
  );
}

const MAYOR = [["", "", "4"], ["1", "9", "9"], ["2", "6", "9"], ["3", "11", "11"]];

function MayorFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Buscar el mayor de 4, 9, 6, 11: m vale 4, 9, 9 y 11">
      <Lista x={144} y={16} nombre="lis" valores={[4, 9, 6, 11]} marca={beat === 0 ? [0] : beat === 1 ? [1] : [3]} />
      <Programa x={12} y={112} w={264} size={15} lh={31} activa={beat === 0 ? [0] : [1, 2, 3]} lineas={["m = lis[0]", "for i in range(1, len(lis)):", "    if lis[i] > m:", "        m = lis[i]"]} />
      <Tabla
        x={300}
        y={112}
        rh={31}
        size={18}
        headSize={14.5}
        cols={[{ w: 44, head: "i" }, { w: 58, head: "lis[i]" }, { w: 54, head: "m" }]}
        filas={MAYOR.slice(0, [1, 2, 4][beat] ?? 4)}
        tono={(i, j) => (j === 2 ? (i === 3 ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.fTint, color: CAL.f }) : undefined)}
      />
    </Hoja>
  );
}

export default function C03Recorrer() {
  const [state, setState] = useNotebookState("inf3-03", INITIAL, validate);
  const f = state.f as unknown as Max3;
  const result = state.checked ? checkR3(f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const salida = corre3(f);
  const ficha = (k: number, texto: string, label: string) => ({
    text: texto,
    label,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v + 1) % N[k]! : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf3-03"
      title="Recorrer una lista"
      level={LEVEL_3}
      dudas={C03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos formas de recorrerla",
          eyebrow: "por valores o por posiciones",
          figura: (beat) => <DosFigure beat={beat} />,
          textos: [
            <p key="a">Con <Py>for x in lis</Py>, x es cada <strong>valor</strong>. Es la forma más corta si solo hay que leerlos.</p>,
            <p key="b">Con <Py>range(len(lis))</Py>, i es cada <strong>posición</strong>, y el valor es <Py>lis[i]</Py>.</p>,
            <div key="c">
              <p>Las posiciones hacen falta para cambiar la lista o para decir dónde está algo.</p>
              <Note tone="red">No las mezcles: con for x in lis, escribir lis[x] es un error.</Note>
            </div>,
          ],
        },
        {
          titulo: "Contar los que cumplen algo",
          eyebrow: "la función más pedida",
          figura: (beat) => <ContarFigure beat={beat} />,
          textos: [
            <p key="a">La función recibe la lista y el número que se busca. El contador empieza en 0, <strong>dentro</strong> de la función.</p>,
            <p key="b">Se recorre la lista y se suma 1 en cada coincidencia.</p>,
            <div key="c">
              <p>El <Py>return</Py> va a la altura del <Py>for</Py>: se devuelve cuando ya se ha mirado todo.</p>
              <Note tone="red">Si el return queda dentro del for, la función acaba en la primera vuelta.</Note>
            </div>,
          ],
        },
        {
          titulo: "Buscar el mayor",
          eyebrow: "guardar el mejor hasta ahora",
          figura: (beat) => <MayorFigure beat={beat} />,
          textos: [
            <p key="a">Se empieza por el primero de la lista: de momento, es el mayor.</p>,
            <p key="b">Se compara con los demás. Si aparece uno más grande, se guarda.</p>,
            <p key="c">Al final, m es el mayor. Para el menor solo cambia <Py>{">"}</Py> por <Py>{"<"}</Py>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un recorrido con saltos",
        lead: <>Con <Py>a = [3, 8, 6, 2, 9]</Py> y <Py>s = 0</Py>, ¿cuánto vale s después de <Py>for i in range(0, len(a), 2):</Py> con <Py>s = s + a[i]</Py>?</>,
        caption: "Primero qué posiciones se visitan; después, sus valores.",
        steps: [
          { tex: `${py("range(0, 5, 2)")} \\to 0,\\ 2,\\ 4`, reason: "La lista tiene 5 elementos. Escribimos los valores de i." },
          { tex: "a[0] = 3,\\quad a[2] = 6,\\quad a[4] = 9", reason: "Leemos solo esas casillas: el 8 y el 2 no se miran." },
          { tex: "s = 3 + 6 + 9 = 18", reason: "Acumulamos." },
        ],
      }}
      reto={{
        titulo: "Reto: que escriba el mayor",
        lead: "Cambia las fichas para que el programa escriba el mayor de la lista, 9.",
        caption: "Pulsa una ficha para cambiarla. Abajo se ve lo que escribe tu programa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa que busca el mayor de 3, 8, 5, 9" interactive>
            <Lista x={144} y={14} nombre="lis" valores={R3.lista} />
            <Programa
              x={62}
              y={88}
              w={356}
              size={16.5}
              lh={32}
              color={color}
              lineas={[
                "m = lis[0]",
                ["for i in range(1, ", ficha(0, R3.fines[f[0]]!, "Fin"), "):"],
                ["    if lis[i] ", ficha(1, R3.rels[f[1]]!, "Relación"), " m:"],
                ["        m = ", ficha(2, R3.guarda[f[2]]!, "Qué se guarda")],
                "print(m)",
              ]}
            />
            <Salida x={165} y={280} w={150} lineas={[salida.texto]} color={salida.error ? CAL.bad : color} size={16} />
          </Hoja>
        ),
      }}
    />
  );
}
