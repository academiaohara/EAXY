"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Flecha, Lista } from "./listas";
import { Programa } from "./programa";
import { LEVEL_3, LINEAS_4, R4, checkR4, corre4, py } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";

/** Fundamentos de Informática · Tema 3 · 4. Funciones que cambian una lista. */

type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [...R4.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 3 && s.f.every((v) => LINEAS_4[v] !== undefined) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function Caja({ x, y, nombre, valor, color }: { x: number; y: number; nombre: string; valor: string; color: string }) {
  return (
    <g>
      <T x={x - 8} y={y + 25} size={18} bold anchor="end" color={color}>{nombre}</T>
      <rect x={x} y={y} width={54} height={38} rx={6} fill="#fff" stroke={color} strokeWidth={1.6} />
      <T x={x + 27} y={y + 26} size={20} bold>{valor}</T>
    </g>
  );
}

function NumeroFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un número se copia: cambiar n dentro de la función no cambia a">
      <Programa x={24} y={60} w={196} size={16} lh={32} activa={beat >= 1 ? [1] : [4]} lineas={["def sube(n):", "    n = n + 1", "", "a = 5", "sube(a)", "print(a)"]} />
      <T x={360} y={82} size={15} color={CAL.muted}>dentro de la función</T>
      <Caja x={334} y={94} nombre="n" valor={beat >= 1 ? "6" : "5"} color={CAL.p} />
      <T x={360} y={184} size={15} color={CAL.muted}>en el programa</T>
      <Caja x={334} y={196} nombre="a" valor="5" color={CAL.f} />
      {beat >= 1 && <T x={360} y={266} size={18} bold color={CAL.f}>escribe 5</T>}
    </Hoja>
  );
}

function ListaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una lista no se copia: v y lis son la misma, y el cambio se ve fuera">
      <Programa x={24} y={60} w={196} size={16} lh={32} activa={beat >= 1 ? [1] : [4]} lineas={["def sube(v):", "    v[0] = v[0] + 1", "", "lis = [5, 7]", "sube(lis)", "print(lis)"]} />
      <T x={300} y={92} size={20} bold color={CAL.p}>v</T>
      <T x={300} y={232} size={20} bold color={CAL.f}>lis</T>
      <Flecha x1={308} y1={98} x2={338} y2={136} color={CAL.p} />
      <Flecha x1={308} y1={216} x2={338} y2={180} color={CAL.f} />
      <Lista x={344} y={138} valores={[beat >= 1 ? 6 : 5, 7]} marca={beat >= 1 ? [0] : []} color={CAL.g} indices={false} />
      {beat >= 1 && <T x={370} y={266} size={18} bold color={CAL.g}>{"escribe [6, 7]"}</T>}
    </Hoja>
  );
}

function AuxFigure({ beat }: { beat: number }) {
  const lis = [[11, 7], [7, 7], [7, 11]][beat] ?? [7, 11];
  return (
    <Hoja label="Intercambiar dos casillas en tres pasos con una variable auxiliar">
      <Programa x={140} y={40} w={200} size={18} lh={38} activa={[beat]} lineas={["aux = lis[i]", "lis[i] = lis[j]", "lis[j] = aux"]} />
      <Lista x={130} y={214} w={64} h={46} size={22} nombre="lis" valores={lis} marca={beat === 0 ? [] : beat === 1 ? [0] : [1]} indices={false} />
      <T x={162} y={282} size={16} color={CAL.muted}>i</T>
      <T x={226} y={282} size={16} color={CAL.muted}>j</T>
      <Caja x={350} y={218} nombre="aux" valor="11" color={CAL.g} />
    </Hoja>
  );
}

export default function C04CambiarListas() {
  const [state, setState] = useNotebookState("inf3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const fin = corre4(state.f);
  return (
    <Leccion
      id="inf3-04"
      title="Funciones que cambian una lista"
      level={LEVEL_3}
      dudas={C04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un número entra copiado",
          eyebrow: "int, float, str",
          figura: (beat) => <NumeroFigure beat={beat} />,
          textos: [
            <p key="a">Al llamar a <Py>sube(a)</Py>, la función recibe el <strong>valor</strong> 5 en su propia variable n.</p>,
            <p key="b">Cambiar n no toca a. Para que el programa reciba el nuevo valor hace falta <Py>return</Py> y guardarlo: <Py>a = sube(a)</Py>.</p>,
          ],
        },
        {
          titulo: "Una lista entra sin copiar",
          eyebrow: "el cambio se ve fuera",
          figura: (beat) => <ListaFigure beat={beat} />,
          textos: [
            <p key="a">Con una lista, el parámetro v y la variable lis son <strong>dos nombres de la misma lista</strong>.</p>,
            <div key="b">
              <p>Si la función cambia una casilla, el programa ve el cambio, aunque no haya return.</p>
              <Note tone="red">En el examen, «la función cambiará la lista y devolverá…» son dos cosas: se cambia la lista y además se devuelve otro dato.</Note>
            </div>,
          ],
        },
        {
          titulo: "Intercambiar dos casillas",
          eyebrow: "la variable auxiliar",
          figura: (beat) => <AuxFigure beat={beat} />,
          textos: [
            <p key="a">Para cambiar dos valores de sitio, primero se guarda uno en <Py>aux</Py>.</p>,
            <p key="b">Ahora ya se puede pisar esa casilla con la otra. Sin aux, el 11 se habría perdido.</p>,
            <p key="c">Por último, el valor guardado va a la segunda casilla.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: qué cambia y qué no",
        lead: <>La función <Py>f(lis, n)</Py> hace <Py>lis[n] = lis[n] * 10</Py>, luego <Py>n = n + 1</Py> y acaba en <Py>return n</Py>. El programa tiene <Py>v = [1, 2, 3]</Py> y <Py>k = 1</Py>, y ejecuta <Py>r = f(v, k)</Py>.</>,
        caption: "Se siguen por separado la lista, que es compartida, y el número, que es una copia.",
        steps: [
          { tex: `${py("lis[1] = 2 * 10")} \\to ${py("[1, 20, 3]")}`, reason: "Cambiamos la casilla 1. Como la lista es la misma, v también cambia." },
          { tex: "n = 1 + 1 = 2", reason: "Aumentamos n, que es solo de la función: k no se entera." },
          { tex: `${py("return 2")} \\to r = 2`, reason: "Devolvemos el valor, y el programa lo guarda en r." },
          { tex: `v = ${py("[1, 20, 3]")},\\quad k = 1,\\quad r = 2`, reason: "Juntamos cómo queda cada variable del programa." },
        ],
      }}
      reto={{
        titulo: "Reto: cambia el 11 por el 12",
        lead: "Elige las tres líneas para que las posiciones i = 0 y j = 2 intercambien sus valores.",
        caption: "Pulsa una línea para cambiarla. Abajo se ve cómo queda la lista.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tres líneas para intercambiar dos casillas" interactive>
            <Lista x={144} y={16} nombre="antes" valores={R4.lista} marca={[R4.i, R4.j]} indices={false} />
            <Programa
              x={140}
              y={74}
              w={200}
              size={18}
              lh={40}
              color={color}
              lineas={state.f.map((n, k) => [{ text: LINEAS_4[n]!, label: `Línea ${k + 1}`, onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v + 1) % LINEAS_4.length : v)), checked: false })) }])}
            />
            {fin.error ? (
              <T x={240} y={262} size={20} bold color={CAL.bad}>error: aux no existe</T>
            ) : (
              <Lista x={144} y={232} nombre="después" valores={fin.l} marca={[R4.i, R4.j]} color={color} />
            )}
          </Hoja>
        ),
      }}
    />
  );
}
