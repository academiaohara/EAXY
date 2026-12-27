"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Programa, Salida, type Linea } from "./programa";
import { RELACIONES, siguiente } from "./tema1";
import { LEVEL_2, R6, checkR6, codigo, salida6, type While6 } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 6. Pasar de for a while y al revés. */

const NUMEROS: readonly number[] = R6.numeros;
type State = While6 & { checked: boolean };
const INITIAL: State = { ...R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return NUMEROS.includes(s.ini!) && NUMEROS.includes(s.inc!) && RELACIONES.includes(s.rel!)
    ? { ini: s.ini!, rel: s.rel!, inc: s.inc!, checked: s.checked === true }
    : INITIAL;
};

const az = (text: string) => ({ text, color: CAL.f });
const ro = (text: string) => ({ text, color: CAL.bad });
const ve = (text: string) => ({ text, color: CAL.ok });

function PiezasFigure({ beat }: { beat: number }) {
  const lineas: Linea[] = [[az("i = 0")], [ro("while i < 10:")], "    print(i)", [ve("    i = i + 2")]];
  return (
    <Hoja label="El inicio, el fin y el paso del range, cada uno en su línea del while">
      <Programa x={98} y={26} w={284} size={18} lh={32} lineas={[["for i in range(", az("0"), ", ", ro("10"), ", ", ve("2"), "):"], "    print(i)"]} />
      <path d="M 240 116 V 144 M 232 136 L 240 145 L 248 136" fill="none" stroke={CAL.muted} strokeWidth={2} />
      <Programa x={60} y={158} w={210} size={18} lh={32} lineas={[lineas[0]!, beat >= 1 ? lineas[1]! : "", beat >= 1 ? lineas[2]! : "", beat >= 2 ? lineas[3]! : ""]} />
      <T x={290} y={187} size={16} anchor="start" color={CAL.f}>inicio, antes del bucle</T>
      {beat >= 1 && <T x={290} y={219} size={16} anchor="start" color={CAL.bad}>fin, en la condición</T>}
      {beat >= 2 && <T x={290} y={283} size={16} anchor="start" color={CAL.ok}>paso, al final</T>}
    </Hoja>
  );
}

function AtrasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con paso positivo la condición es menor que el fin; con paso negativo, mayor">
      <T x={121} y={40} size={16} bold color={CAL.ok}>paso positivo</T>
      <Programa x={16} y={52} w={212} size={13} lh={27} lineas={[["for i in range(0, 10, ", ve("2"), "):"], "    print(i)"]} />
      <Programa x={16} y={136} w={210} size={14.5} lh={27} lineas={["i = 0", ["while i ", ro("<"), " 10:"], "    print(i)", [ve("    i = i + 2")]]} />
      {beat >= 1 && (
        <>
          <T x={359} y={40} size={16} bold color={CAL.p}>paso negativo</T>
          <Programa x={250} y={52} w={218} size={13} lh={27} lineas={[["for i in range(14, 0, ", ve("-2"), "):"], "    print(i)"]} />
          <Programa x={250} y={136} w={218} size={14.5} lh={27} lineas={["i = 14", ["while i ", ro(">"), " 0:"], "    print(i)", [ve("    i = i - 2")]]} />
        </>
      )}
      {beat >= 1 && <T x={240} y={296} size={16} color={CAL.muted}>nunca con igual: el fin no entra</T>}
    </Hoja>
  );
}

function VueltaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De while a for: las tres líneas de control se juntan en el range">
      <Programa x={30} y={74} w={190} size={17} lh={32} lineas={[[az("j = 0")], ["while ", ro("j < n"), ":"], "    print(j)", [ve("    j = j + 1")]]} />
      {beat >= 1 && (
        <>
          <path d="M 228 146 H 246 M 239 139 L 247 146 L 239 153" fill="none" stroke={CAL.muted} strokeWidth={2} />
          <Programa x={254} y={106} w={214} size={14.5} lh={32} lineas={[["for j in range(", az("0"), ", ", ro("n"), ", ", ve("1"), "):"], "    print(j)"]} />
        </>
      )}
      {beat >= 2 && <T x={240} y={262} size={16} color={CAL.bad}>si no se sabe cuántas vueltas habrá, solo vale while</T>}
    </Hoja>
  );
}

export default function B06ForWhile() {
  const [state, setState] = useNotebookState("inf2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const { v, infinito } = salida6(state);
  const visibles = v.slice(0, 9).join(" ") + (infinito ? " … no termina" : v.length > 9 ? " …" : "");
  return (
    <Leccion
      id="inf2-06"
      title="De for a while y al revés"
      level={LEVEL_2}
      dudas={B06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las tres piezas del range",
          eyebrow: "de for a while",
          figura: (beat) => <PiezasFigure beat={beat} />,
          textos: [
            <p key="a">Los tres números del range se reparten en tres líneas. El <strong>inicio</strong> se asigna antes del bucle.</p>,
            <p key="b">El <strong>fin</strong> pasa a la condición. El cuerpo se copia igual.</p>,
            <div key="c">
              <p>El <strong>paso</strong> es la última línea del cuerpo.</p>
              <Note tone="red">Va dentro del while, con su sangría. Fuera, el bucle no termina.</Note>
            </div>,
          ],
        },
        {
          titulo: "Contar hacia atrás",
          eyebrow: "el signo del paso cambia la condición",
          figura: (beat) => <AtrasFigure beat={beat} />,
          textos: [
            <p key="a">Con paso positivo se sigue mientras la variable sea <strong>menor</strong> que el fin.</p>,
            <p key="b">Con paso negativo, mientras sea <strong>mayor</strong>, y en cada vuelta se resta.</p>,
          ],
        },
        {
          titulo: "De while a for",
          eyebrow: "el camino contrario",
          figura: (beat) => <VueltaFigure beat={beat} />,
          textos: [
            <p key="a">Se buscan las tres líneas que controlan el bucle: la asignación de antes, la condición y el cambio de la variable.</p>,
            <p key="b">Las tres se juntan en el <Py>range</Py> y se <strong>borran</strong> del programa. Lo demás no cambia.</p>,
            <p key="c">Un while que pide datos hasta que el usuario quiera no se puede pasar a for con range.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: for j in range(-10, 11, 5)",
        lead: <>Se pasa a while un for cuyo cuerpo es <Py>print(j)</Py>.</>,
        caption: "Inicio, condición, cuerpo y paso, en ese orden.",
        steps: [
          { tex: codigo("j = -10"), reason: "Escribimos el inicio antes del bucle." },
          { tex: codigo("while j < 11:"), reason: "El paso es positivo: seguimos mientras j sea menor que el fin." },
          { tex: codigo("    print(j)"), reason: "Copiamos el cuerpo, sangrado." },
          { tex: codigo("    j = j + 5"), reason: "Acabamos el cuerpo sumando el paso." },
        ],
      }}
      reto={{
        titulo: "Reto: el mismo bucle con while",
        lead: <>Cambia las fichas para que el while haga lo mismo que <Py>for i in range(4, 12, 4)</Py>.</>,
        caption: "Pulsa una ficha para cambiarla. Las dos pantallas tienen que coincidir.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: un for y su while equivalente, con lo que escribe cada uno" interactive>
            <Programa x={20} y={24} w={236} size={15.5} lh={28} lineas={["for i in range(4, 12, 4):", "    print(i)"]} />
            <Salida x={290} y={40} w={170} lineas={[R6.objetivo.join(" ")]} color={CAL.f} size={16} titulo="tiene que salir" />
            <Programa
              x={20}
              y={122}
              w={236}
              size={17}
              lh={34}
              color={color}
              lineas={[
                ["i = ", { text: String(state.ini), label: "Inicio", onPress: () => setState((s) => ({ ...s, ini: siguiente(NUMEROS, s.ini), checked: false })) }],
                ["while i ", { text: state.rel, label: "Relación", onPress: () => setState((s) => ({ ...s, rel: siguiente(RELACIONES, s.rel), checked: false })) }, " 12:"],
                "    print(i)",
                ["    i = i + ", { text: String(state.inc), label: "Paso", onPress: () => setState((s) => ({ ...s, inc: siguiente(NUMEROS, s.inc), checked: false })) }],
              ]}
            />
            <Salida x={290} y={178} w={170} lineas={[v.length === 0 ? "(nada)" : visibles.length > 16 ? `${v.slice(0, 5).join(" ")} …` : visibles]} color={color} size={16} titulo={infinito ? "no termina nunca" : "tu while"} />
          </Hoja>
        ),
      }}
    />
  );
}
