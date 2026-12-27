"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Bits, T, Tabla } from "./dibujo";
import { LEVEL, R1, aBits, cambiarBit, checkR1, divisiones, esBits, pesos, valor, type Bit } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 1. Sistema binario. */

type State = { bits: Bit[]; checked: boolean };
const INITIAL: State = { bits: aBits(0, R1.n), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bits: esBits(s.bits, R1.n) ? s.bits : INITIAL.bits, checked: s.checked === true };
};

function PesosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El binario 101101 con el peso de cada bit: 32 + 8 + 4 + 1 = 45">
      <Bits x={72} y={110} w={56} h={56} bits={aBits(45, 6)} pesos={beat >= 1 ? pesos(6) : undefined} />
      {beat >= 1 && <T x={240} y={66} color={CAL.muted}>peso de cada posición</T>}
      {beat >= 2 && <T x={240} y={222} size={22} bold color={CAL.f}>32 + 8 + 4 + 1 = 45</T>}
    </Hoja>
  );
}

function DivisionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Divisiones de 35 entre 2; los restos leídos de abajo arriba dan 100011">
      <Tabla
        x={70}
        y={26}
        rh={32}
        cols={[{ w: 110, head: "división" }, { w: 90, head: "cociente" }, { w: 80, head: "resto" }]}
        hasta={beat >= 1 ? 3 : 2}
        filas={divisiones(35, 2).map((f) => [`${f.n} : 2`, String(f.c), String(f.r)])}
        tono={(_, j) => (j === 2 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
      {beat >= 2 && (
        <g>
          <path d="M372 240V74" stroke={CAL.p} strokeWidth={2.4} fill="none" />
          <path d="M365 82L372 68L379 82Z" fill={CAL.p} />
          <T x={386} y={150} anchor="start" color={CAL.p}>se lee</T>
          <T x={386} y={168} anchor="start" color={CAL.p}>hacia arriba</T>
          <T x={210} y={290} size={22} bold mono color={CAL.f}>100011</T>
        </g>
      )}
    </Hoja>
  );
}

function RangoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con 1, 2, 3 y 8 bits hay 2, 4, 8 y 256 combinaciones">
      <Tabla
        x={60}
        y={40}
        rh={38}
        size={17}
        cols={[{ w: 90, head: "bits" }, { w: 130, head: "combinaciones" }, { w: 140, head: "del 0 al" }]}
        hasta={beat >= 1 ? 3 : 2}
        filas={[["1", "2", "1"], ["2", "4", "3"], ["3", "8", "7"], ["8", "256", "255"]]}
        tono={(i) => (i === 3 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 1 && <T x={240} y={272} color={CAL.muted}>8 bits = 1 byte</T>}
    </Hoja>
  );
}

export default function A01Binario() {
  const [state, setState] = useNotebookState("inf1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.bits) : null;
  return (
    <Leccion
      id="inf1-01"
      title="Sistema binario"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De binario a decimal",
          eyebrow: "sumar pesos",
          figura: (beat) => <PesosFigure beat={beat} />,
          textos: [
            <p key="a">Un ordenador solo guarda dos valores, 0 y 1. Cada cifra binaria es un <strong>bit</strong>.</p>,
            <p key="b">Funciona como el decimal, pero cada posición vale el doble que la de su derecha: 1, 2, 4, 8, 16…</p>,
            <div key="c">
              <p>Para pasar a decimal se suman los pesos de los bits que están a 1.</p>
              <Formula tex="101101_2 = 32 + 8 + 4 + 1 = 45" />
            </div>,
          ],
        },
        {
          titulo: "De decimal a binario",
          eyebrow: "dividir entre 2",
          figura: (beat) => <DivisionesFigure beat={beat} />,
          textos: [
            <p key="a">Se divide entre 2 una y otra vez, hasta que el cociente es 0.</p>,
            <p key="b">En cada división se apunta el <strong>resto</strong>: siempre es 0 o 1.</p>,
            <div key="c">
              <p>Los restos se leen <strong>del último al primero</strong>.</p>
              <Formula tex="35 = 100011_2" />
              <Note tone="red">Los enunciados suelen pedir los pasos: deja escritas las divisiones.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuántos números caben",
          eyebrow: "bits y combinaciones",
          figura: (beat) => <RangoFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Cada bit que se añade duplica las combinaciones. Con N bits hay</p>
              <Formula tex="2^N" />
            </div>,
            <div key="b">
              <p>Sin signo, van del 0 al <M tex="2^N - 1" />: el 0 también cuenta.</p>
              <Note tone="blue">Con 8 bits hay 256 combinaciones y el mayor es 255, no 256.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: 98 en binario con 8 bits",
        lead: "Divisiones entre 2, restos hacia arriba y ceros a la izquierda hasta completar 8 bits.",
        caption: "Al final conviene comprobar sumando pesos: es una línea y descubre cualquier despiste.",
        steps: [
          { tex: String.raw`98 = 2 \cdot 49 + 0`, reason: "Dividimos entre 2: 98 es par, el resto es 0. Es el bit de la derecha." },
          { tex: String.raw`49 = 2 \cdot 24 + 1`, reason: "Seguimos con el cociente: 49 es impar, el resto es 1." },
          { tex: String.raw`24 \to 0; \quad 12 \to 0; \quad 6 \to 0; \quad 3 \to 1; \quad 1 \to 1`, reason: "Repetimos con 24, 12, 6, 3 y 1, y apuntamos cada resto." },
          { tex: String.raw`98 = 1100010_2 = 01100010_2`, reason: "Leemos los restos del último al primero y completamos con un 0 a la izquierda." },
          { tex: String.raw`64 + 32 + 2 = 98`, reason: "Comprobamos con los pesos." },
        ],
      }}
      reto={{
        titulo: "Reto: escribe 150 en binario",
        lead: "Enciende los bits que hacen falta para que la suma de sus pesos sea 150.",
        caption: "Pulsa un bit para cambiarlo. Prueba siempre con el mayor peso que quepa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ocho bits con sus pesos" interactive>
            <Bits x={36} y={120} w={51} h={56} bits={state.bits} pesos={pesos(8)} color={result?.ok ? CAL.ok : CAL.f} onToggle={(k) => setState((s) => ({ bits: cambiarBit(s.bits, k), checked: false }))} />
            <Lectura x={165} y={220} w={150} lines={[`suma = ${valor(state.bits)}`]} tone={result?.ok ? "ok" : "neutral"} />
          </Hoja>
        ),
      }}
    />
  );
}
