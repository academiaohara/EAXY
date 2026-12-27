"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { Lista } from "./listas";
import { Programa } from "./programa";
import { siguiente } from "./tema1";
import { LEVEL_3, R2, checkR2, py } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 2. Listas: posiciones y cambios. */

const OPC: readonly string[] = R2.opciones;
type State = { v: string[]; checked: boolean };
const INITIAL: State = { v: ["?", "?", "?", "?"], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.v) && s.v.length === 4 && s.v.every((v) => OPC.includes(v)) ? { v: s.v, checked: s.checked === true } : INITIAL;
};

function PosicionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Lista de cuatro casillas con posiciones del 0 al 3 y del -4 al -1">
      <T x={240} y={48} size={18} bold color={CAL.f}>{"lis = [5, 7, 1, 8]"}</T>
      <Lista x={120} y={92} w={60} h={50} size={24} nombre="lis" valores={[5, 7, 1, 8]} negativos={beat >= 1} marca={beat === 0 ? [0] : beat === 1 ? [3] : [1, 2]} />
      <T x={240} y={214} size={20} bold color={CAL.f}>{["lis[0] → 5", "lis[3] → 8;  lis[-1] → 8", "lis[1:3] → [7, 1]"][beat]}</T>
      {beat >= 2 && <T x={240} y={244} size={16} color={CAL.muted}>de la 1 a la 3, sin incluir la 3</T>}
    </Hoja>
  );
}

function CambiosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cambiar una casilla y añadir otra al final con append">
      <Lista x={130} y={40} nombre="lis" valores={[5, 7, 1, 8]} indices={false} />
      {beat >= 0 && (
        <>
          <T x={240} y={112} size={18} bold color={CAL.p}>lis[1] = 9</T>
          <Lista x={130} y={126} nombre="lis" valores={[5, 9, 1, 8]} marca={[1]} color={CAL.p} indices={false} />
        </>
      )}
      {beat >= 1 && (
        <>
          <T x={240} y={198} size={18} bold color={CAL.ok}>lis.append(4)</T>
          <Lista x={130} y={212} nombre="lis" valores={[5, 9, 1, 8, 4]} marca={[4]} color={CAL.ok} />
        </>
      )}
    </Hoja>
  );
}

const HERRAMIENTAS = [
  ["len(lis)", "4", "cuántos hay"],
  ["min(lis), max(lis)", "1, 7", "menor y mayor"],
  ["sum(lis)", "20", "la suma"],
  ["lis.index(7)", "1", "dónde está el primero"],
  ["lis.count(7)", "2", "cuántas veces sale"],
  ["3 in lis", "False", "si está o no"],
];

function HerramientasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Funciones y métodos de listas aplicados a 5, 7, 1, 7">
      <T x={240} y={28} size={18} bold color={CAL.f}>{"lis = [5, 7, 1, 7]"}</T>
      <Tabla
        x={30}
        y={44}
        rh={36}
        size={17}
        headSize={14}
        cols={[{ w: 150, head: "se escribe" }, { w: 80, head: "da" }, { w: 190, head: "qué es" }]}
        filas={HERRAMIENTAS.slice(0, beat >= 1 ? 6 : 3)}
        tono={(_, j) => (j === 1 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
    </Hoja>
  );
}

export default function C02Listas() {
  const [state, setState] = useNotebookState("inf3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.v) : null;
  return (
    <Leccion
      id="inf3-02"
      title="Listas: posiciones y cambios"
      level={LEVEL_3}
      dudas={C02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Muchos valores en una variable",
          eyebrow: "corchetes y posiciones",
          figura: (beat) => <PosicionesFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>lista</strong> guarda varios valores en orden, entre corchetes. Cada uno tiene su posición, y la primera es la <strong>0</strong>.</p>,
            <p key="b">Con cuatro elementos, la última es la 3. También se puede contar desde el final: <Py>lis[-1]</Py> es siempre el último.</p>,
            <div key="c">
              <p>Con dos puntos se saca un trozo. Como en range, el fin no entra.</p>
              <Note tone="red">lis[4] da error: esa posición no existe.</Note>
            </div>,
          ],
        },
        {
          titulo: "Una lista se puede cambiar",
          eyebrow: "asignar y append",
          figura: (beat) => <CambiosFigure beat={beat} />,
          textos: [
            <p key="a">Al asignar a una posición, cambia esa casilla y las demás se quedan igual.</p>,
            <div key="b">
              <p><Py>append</Py> añade <strong>uno al final</strong>. Se empieza con la lista vacía, <Py>lis = []</Py>, y se va llenando dentro de un bucle.</p>
              <Note tone="red">Se escribe lis.append(4), sin lis = delante. Con lis = lis.append(4) la lista se pierde.</Note>
            </div>,
          ],
        },
        {
          titulo: "Lo que ya trae Python",
          eyebrow: "len, index, count, in",
          figura: (beat) => <HerramientasFigure beat={beat} />,
          textos: [
            <p key="a"><Py>len</Py> es la más usada: dice cuántos elementos hay, y la última posición es siempre <Py>len(lis) - 1</Py>.</p>,
            <div key="b">
              <p><Py>index</Py> da la posición del primero que encuentra. Si no está, da error; por eso antes se comprueba con <Py>in</Py> o con <Py>count</Py>.</p>
              <Note>El examen dice a veces «sin usar count»: entonces hay que escribir el bucle.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: expresiones con una lista",
        lead: <>Con <Py>a = 1</Py> y <Py>{'b = ["no", 2.5, 3]'}</Py>, ¿cuánto vale <Py>b[0] * b[a + 1]</Py>? ¿Y <Py>b[0] * b[a]</Py>?</>,
        caption: "Primero se resuelve lo que va entre corchetes; después, los tipos deciden.",
        steps: [
          { tex: `${py("b[a + 1]")} \\to ${py("b[2]")} \\to ${py("3")}`, reason: "Calculamos la posición y leemos esa casilla: un int." },
          { tex: `${py('"no" * 3')} \\to ${py('"nonono"')}; \\quad \\text{str}`, reason: "Una cadena por un entero: se repite." },
          { tex: `${py("b[a]")} \\to ${py("b[1]")} \\to ${py("2.5")}`, reason: "En la segunda expresión leemos otra casilla, que guarda un float." },
          { tex: `${py('"no" * 2.5')} \\to \\text{error}`, reason: "Una cadena no se puede repetir un número float de veces." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿cómo queda la lista?",
        lead: "Sigue el programa y pon en cada casilla el valor que tiene la lista al final.",
        caption: "Pulsa una casilla para cambiar su valor.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: programa que cambia una lista y la lista final" interactive>
            <Programa x={110} y={26} w={260} size={18} lh={34} lineas={["lis = [4, 7, 1]", "lis.append(5)", "lis[0] = lis[2] + 1", "lis[-1] = 0"]} />
            <Lista
              x={120}
              y={218}
              w={60}
              h={50}
              size={24}
              nombre="lis"
              valores={state.v}
              color={result?.ok ? CAL.ok : CAL.p}
              onCell={(k) => ({ label: `Posición ${k}: ${state.v[k]}`, onPress: () => setState((s) => ({ v: s.v.map((x, i) => (i === k ? siguiente(OPC, x) : x)), checked: false })) })}
            />
          </Hoja>
        ),
      }}
    />
  );
}
