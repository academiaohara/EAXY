"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Bits, T, Tabla } from "./dibujo";
import { Bloque, Bus, Pulsador } from "./hardware";
import { cambiarBit, esBits, pesos } from "./tema1";
import { INICIAL_4, LEVEL_5, checkR4, renglones, valor, type R4 } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 4. Los tres buses. */

type State = R4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esBits(s.dir, 3) && esBits(s.dato, 4) && (s.orden === "leer" || s.orden === "escribir") ? { dir: s.dir, dato: s.dato, orden: s.orden, checked: s.checked === true } : INITIAL;
};

const BUSES = [
  { y: 70, n: "direcciones", c: CAL.g },
  { y: 154, n: "datos", c: CAL.f },
  { y: 238, n: "control", c: CAL.p },
] as const;

/** CPU a la izquierda, memoria a la derecha y los tres buses entre las dos. `haciaCpu` da el sentido del de datos. */
function Trio({ textos, activos, haciaCpu }: { textos: readonly [string, string, string]; activos: readonly boolean[]; haciaCpu?: boolean }) {
  return (
    <>
      <Bloque x={10} y={24} w={94} h={244} n="CPU" size={22} color={CAL.axis} />
      <Bloque x={376} y={24} w={94} h={244} n="Memoria" size={20} color={CAL.axis} />
      {BUSES.map((b, k) => {
        const vuelve = k === 1 && haciaCpu === true;
        return (
          <g key={b.n}>
            <Bus x1={vuelve ? 371 : 110} y1={b.y} x2={vuelve ? 110 : 371} y2={b.y} g={26} color={b.c} doble={k === 1 && haciaCpu === undefined} apagado={!activos[k]} />
            <T x={240} y={b.y - 21} size={18} bold color={activos[k] ? b.c : CAL.muted}>{`bus de ${b.n}`}</T>
            {activos[k] && <T x={240} y={b.y + 6} size={18} bold color={b.c}>{textos[k]}</T>}
          </g>
        );
      })}
    </>
  );
}

function TresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Bus de direcciones, de datos y de control entre la CPU y la memoria">
      <Trio textos={["¿dónde?", "¿qué?", "¿leer o escribir?"]} activos={[beat >= 1, true, beat >= 2]} />
    </Hoja>
  );
}

function LeerFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Lectura: la CPU manda la dirección y la orden, y la memoria devuelve el dato">
      <Trio textos={["2", "9", "leer"]} activos={[true, beat >= 1, true]} haciaCpu />
      <T x={240} y={302} size={19} bold color={beat >= 1 ? CAL.f : CAL.g}>{beat >= 1 ? "la memoria responde: hay un 9" : "«lee la posición 2»"}</T>
    </Hoja>
  );
}

function EscribirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Escritura: la CPU manda dirección, dato y orden, y la memoria lo guarda">
      <Trio textos={["5", "7", "escribir"]} activos={[true, true, true]} haciaCpu={false} />
      <T x={240} y={302} size={19} bold color={beat >= 1 ? CAL.ok : CAL.f}>{beat >= 1 ? "la posición 5 guarda ahora un 7" : "«guarda un 7 en la posición 5»"}</T>
    </Hoja>
  );
}

const MEM_4 = ["2", "0", "9", "4", "1", "15", "0", "8"];

export default function E04Buses() {
  const [state, setState] = useNotebookState("inf5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const dir = valor(state.dir);
  const lee = state.orden === "leer";
  return (
    <Leccion
      id="inf5-04"
      title="Los tres buses"
      level={LEVEL_5}
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Tres buses, tres trabajos",
          eyebrow: "la pregunta que más se repite",
          figura: (beat) => <TresFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>bus de datos</strong> lleva la información entre la CPU y la memoria o los periféricos. Va en los dos sentidos.</p>,
            <p key="b">El <strong>bus de direcciones</strong> dice a qué posición o a qué dispositivo va destinada esa información.</p>,
            <p key="c">El <strong>bus de control</strong> lleva las órdenes de la unidad de control: por ejemplo, si se lee o se escribe.</p>,
          ],
        },
        {
          titulo: "Leer un dato",
          eyebrow: "de la memoria a la CPU",
          figura: (beat) => <LeerFigure beat={beat} />,
          textos: [
            <p key="a">La CPU pone la dirección en su bus y la orden de leer en el de control.</p>,
            <p key="b">La memoria contesta por el bus de datos con lo que hay en esa posición. El contenido no se borra: se copia.</p>,
          ],
        },
        {
          titulo: "Escribir un dato",
          eyebrow: "de la CPU a la memoria",
          figura: (beat) => <EscribirFigure beat={beat} />,
          textos: [
            <p key="a">Ahora la CPU pone las tres cosas: dónde, qué y la orden de escribir.</p>,
            <div key="b">
              <p>La memoria guarda el dato. Lo que hubiera antes en esa posición se pierde.</p>
              <Note tone="red">«Los datos viajan por el bus de direcciones» es falso: por él solo va la dirección.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: los tipos de buses",
        lead: "«Indica los tipos de buses que hay en un sistema informático y la función de cada uno.» Vale hasta un punto.",
        caption: "Una frase por bus es suficiente.",
        steps: [
          { tex: renglones("bus: líneas que transmiten bits", "  entre las partes del ordenador"), reason: "Empezamos diciendo qué es un bus." },
          { tex: renglones("datos: la información que se mueve"), reason: "Escribimos el de datos: entre la CPU y la memoria o los periféricos." },
          { tex: renglones("direcciones: a dónde va destinada"), reason: "Escribimos el de direcciones: la posición de memoria o el dispositivo." },
          { tex: renglones("control: qué operación se hace"), reason: "Escribimos el de control: las órdenes de la unidad de control." },
        ],
      }}
      reto={{
        titulo: "Reto: escribe un dato en la memoria",
        lead: "La CPU quiere guardar un 13 en la posición 6. Pon los bits de cada bus y la orden.",
        caption: "Pulsa los bits y la orden para cambiarlos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: bus de direcciones de 3 bits, bus de datos de 4 bits y bus de control" interactive>
            <T x={24} y={28} size={18} bold anchor="start" color={CAL.g}>bus de direcciones</T>
            <Bits x={20} y={56} bits={state.dir} pesos={pesos(3)} w={50} h={42} color={CAL.g} onToggle={(k) => setState((s) => ({ ...s, dir: cambiarBit(s.dir, k), checked: false }))} />
            <T x={24} y={134} size={18} bold anchor="start" color={CAL.f}>bus de datos</T>
            <Bits x={20} y={162} bits={state.dato} pesos={pesos(4)} w={50} h={42} onToggle={(k) => setState((s) => ({ ...s, dato: cambiarBit(s.dato, k), checked: false }))} />
            <T x={24} y={240} size={18} bold anchor="start" color={CAL.p}>bus de control</T>
            <Pulsador x={22} y={252} w={146} h={42} size={21} texto={state.orden} ok={result?.ok} label="Orden" onPress={() => setState((s) => ({ ...s, orden: s.orden === "leer" ? "escribir" : "leer", checked: false }))} />
            <Tabla
              x={306}
              y={12}
              rh={32}
              size={19}
              headSize={15}
              cols={[{ w: 78, head: "Dirección" }, { w: 84, head: "Memoria" }]}
              filas={MEM_4.map((v, k) => [String(k), result?.ok && k === 6 ? "13" : v])}
              tono={(i) => (i !== dir ? undefined : result?.ok ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.gTint, color: CAL.g })}
            />
            <Bus x1={238} y1={77} x2={298} y2={77} g={11} color={CAL.g} />
            <Bus x1={lee ? 298 : 238} y1={183} x2={lee ? 238 : 298} y2={183} g={11} color={CAL.f} />
            <Bus x1={238} y1={273} x2={298} y2={273} g={11} color={CAL.p} />
          </Hoja>
        ),
      }}
    />
  );
}
