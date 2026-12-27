"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, Tabla } from "./dibujo";
import { Aparato, Bloque, Marco, Pulsador } from "./hardware";
import { aBits } from "./tema1";
import { INICIAL_3, LEVEL_5, LINEAS_3, PALABRAS_3, bytes3, capacidad, checkR3, siguiente, type R3 } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 3. La memoria principal. */

type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return (LINEAS_3 as readonly unknown[]).includes(s.lineas) && (PALABRAS_3 as readonly unknown[]).includes(s.palabra) ? { lineas: s.lineas!, palabra: s.palabra!, checked: s.checked === true } : INITIAL;
};

const FILAS = ["01001000", "01101111", "01101100", "01100001", "00000000"];

function PosicionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Memoria dividida en posiciones de 8 bits, cada una con su dirección">
      <Tabla
        x={beat >= 1 ? 96 : 143}
        y={40}
        rh={38}
        size={20}
        headSize={16}
        cols={beat >= 1 ? [{ w: 94, head: "Dirección" }, { w: 194, head: "Contenido" }] : [{ w: 194, head: "Contenido" }]}
        filas={FILAS.map((f, k) => (beat >= 1 ? [String(k), f] : [f]))}
        tono={(i, j) => (beat >= 1 && j === 0 ? { fill: CAL.gTint, color: CAL.g } : i === 2 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
      <T x={240} y={302} size={19} bold color={beat >= 1 ? CAL.g : CAL.f}>{beat >= 1 ? "la posición 2 guarda 01101100" : "cada fila es una palabra de 8 bits"}</T>
    </Hoja>
  );
}

function LineasFigure({ beat }: { beat: number }) {
  const n = beat >= 1 ? 3 : 2;
  const filas = Array.from({ length: 2 ** n }, (_, k) => aBits(k, n).join(" "));
  return (
    <Hoja label={`Con ${n} bits de dirección hay ${2 ** n} posiciones`}>
      <T x={141} y={34} size={18} bold color={CAL.g}>dirección</T>
      <T x={299} y={34} size={18} bold color={CAL.f}>posición</T>
      {filas.map((f, k) => (
        <g key={k}>
          <rect x={93} y={44 + k * 28} width={96} height={28} fill={CAL.gTint} stroke="#cbd5e1" />
          <T x={141} y={65 + k * 28} size={19} bold color={CAL.g}>{f}</T>
          <path d={`M 195 ${58 + k * 28} h 28 m -7 -5 l 7 5 l -7 5`} fill="none" stroke={CAL.muted} strokeWidth={1.7} strokeLinecap="round" />
          <rect x={231} y={44 + k * 28} width={136} height={28} fill="#fff" stroke="#64748b" strokeWidth={1.3} />
          <T x={299} y={65 + k * 28} size={18}>{k}</T>
        </g>
      ))}
      <T x={240} y={302} size={20} bold color={CAL.ok}>{beat >= 1 ? "3 líneas: 2 · 2 · 2 = 8 posiciones" : "2 líneas: 2 · 2 = 4 posiciones"}</T>
    </Hoja>
  );
}

function RamRomFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Comparación de RAM y ROM">
      <Marco x={14} y={18} w={218} h={250} n="RAM" color={CAL.f} size={22}>
        <Aparato t="ram" x={123} y={78} s={1.5} />
        <Bloque x={34} y={112} w={178} h={38} n="leer y escribir" />
        <Bloque x={34} y={162} w={178} h={38} n="lo que está en uso" />
        <Bloque x={34} y={212} w={178} h={38} n={beat >= 2 ? "se borra" : "¿y al apagar?"} color={beat >= 2 ? CAL.bad : CAL.muted} />
      </Marco>
      {beat >= 1 && (
        <Marco x={248} y={18} w={218} h={250} n="ROM" color={CAL.g} size={22}>
          <rect x={327} y={58} width={60} height={40} rx={3} fill="#475569" />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M ${333 + k * 9.6} 52 v 6 M ${333 + k * 9.6} 98 v 6`} stroke="#e0b04a" strokeWidth={3} />)}
          <T x={357} y={84} size={18} bold color="#fff">BIOS</T>
          <Bloque x={268} y={112} w={178} h={38} n="solo leer" color={CAL.g} />
          <Bloque x={268} y={162} w={178} h={38} n="el arranque" color={CAL.g} />
          <Bloque x={268} y={212} w={178} h={38} n={beat >= 2 ? "se conserva" : "¿y al apagar?"} color={beat >= 2 ? CAL.ok : CAL.muted} />
        </Marco>
      )}
      {beat >= 2 && <T x={240} y={302} size={20} bold color={CAL.bad}>la RAM es volátil</T>}
    </Hoja>
  );
}

export default function E03Memoria() {
  const [state, setState] = useNotebookState("inf5-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const pos = 2 ** state.lineas;
  return (
    <Leccion
      id="inf5-03"
      title="La memoria principal"
      level={LEVEL_5}
      dudas={E03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Posiciones y direcciones",
          eyebrow: "un armario de casillas",
          figura: (beat) => <PosicionesFigure beat={beat} />,
          textos: [
            <p key="a">La memoria está dividida en <strong>posiciones</strong>, todas con el mismo número de bits. Lo que cabe en una se llama <strong>palabra</strong>: de 8, 16, 32 o 64 bits.</p>,
            <div key="b">
              <p>Cada posición tiene un número fijo, su <strong>dirección</strong>. Para leer o escribir hay que decir cuál.</p>
              <Note>No confundas la dirección con el contenido: la dirección es el sitio; el contenido, lo que hay en él.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuántas posiciones hay",
          eyebrow: "dos elevado al número de líneas",
          figura: (beat) => <LineasFigure beat={beat} />,
          textos: [
            <p key="a">La dirección viaja en binario, con un bit por línea. Con dos líneas se escriben cuatro direcciones.</p>,
            <p key="b">Cada línea más duplica las posiciones. Con <em>n</em> líneas hay 2<sup>n</sup>, y se numeran desde 0 hasta 2<sup>n</sup> − 1.</p>,
          ],
        },
        {
          titulo: "RAM y ROM",
          eyebrow: "qué se borra al apagar",
          figura: (beat) => <RamRomFigure beat={beat} />,
          textos: [
            <p key="a">La memoria principal es <strong>RAM</strong>: se lee y se escribe, y se puede ir a cualquier posición directamente.</p>,
            <p key="b">La <strong>ROM</strong> solo se lee. Guarda los programas que arrancan el ordenador, la <strong>BIOS</strong>.</p>,
            <div key="c">
              <p>La RAM es <strong>volátil</strong>: sin corriente pierde su contenido. La ROM, no.</p>
              <Note tone="red">La BIOS no lleva los datos de la CPU a la memoria: de eso se ocupan los buses.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la capacidad",
        lead: "Una memoria tiene n líneas de dirección y palabras de p bits. ¿Cuánto cabe en ella?",
        caption: "En la memoria, cada unidad es 1024 veces la anterior: byte, KB, MB, GB.",
        steps: [
          { tex: String.raw`\text{posiciones} = 2^{n}`, reason: "Contamos las direcciones que se escriben con n bits." },
          { tex: String.raw`\text{bits} = 2^{n} \cdot p`, reason: "Multiplicamos por los bits de cada posición." },
          { tex: String.raw`\text{bytes} = \dfrac{2^{n} \cdot p}{8}`, reason: "Pasamos a bytes: cada uno son 8 bits." },
          { tex: String.raw`1\ \text{KB} = 2^{10}\ \text{bytes} = 1024\ \text{bytes}`, reason: "Dividimos entre 1024 por cada unidad que subimos." },
        ],
      }}
      reto={{
        titulo: "Reto: una memoria de 4 KB",
        lead: "Cada posición tiene que guardar 2 bytes, y en total deben caber 4 KB. Elige las líneas de dirección y los bits de cada palabra.",
        caption: "Pulsa las dos fichas moradas. El dibujo cuenta las posiciones.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: memoria con líneas de dirección y tamaño de palabra por elegir" interactive>
            <T x={94} y={34} size={18} bold color={CAL.g}>líneas de dirección</T>
            <Pulsador x={54} y={44} w={80} h={38} size={22} texto={String(state.lineas)} ok={result?.ok} label="Líneas de dirección" onPress={() => setState((s) => ({ ...s, lineas: siguiente(LINEAS_3 as readonly number[], s.lineas), checked: false }))} />
            {Array.from({ length: state.lineas }, (_, k) => {
              const y = 108 + (k * 164) / (state.lineas - 1);
              return <path key={k} d={`M 60 ${Math.round(y)} H 196`} stroke={CAL.g} strokeWidth={2.2} />;
            })}
            <rect x={203} y={99} width={220} height={186} rx={7} fill="#dbe3ec" />
            <rect x={200} y={95} width={220} height={186} rx={7} fill="#fff" stroke={CAL.f} strokeWidth={1.8} />
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <path d={`M 200 ${132 + k * 37} H 420`} stroke="#cbd5e1" />
                <T x={310} y={119 + k * 37} size={18} color={CAL.muted}>{`posición ${k}`}</T>
              </g>
            ))}
            <T x={310} y={228} size={20} color={CAL.muted}>…</T>
            <path d="M 200 244 H 420" stroke="#cbd5e1" />
            <T x={310} y={268} size={18} color={CAL.muted}>{`posición ${pos - 1}`}</T>
            <T x={310} y={34} size={18} bold color={CAL.f}>bits de cada palabra</T>
            <Pulsador x={270} y={44} w={80} h={38} size={22} texto={String(state.palabra)} ok={result?.ok} label="Bits de cada palabra" onPress={() => setState((s) => ({ ...s, palabra: siguiente(PALABRAS_3 as readonly number[], s.palabra), checked: false }))} />
            <T x={310} y={309} size={18} bold color={result?.ok ? CAL.ok : CAL.f}>{result?.ok ? `${pos} posiciones: ${capacidad(bytes3(state))}` : `${pos} posiciones de ${state.palabra} bits`}</T>
          </Hoja>
        ),
      }}
    />
  );
}
