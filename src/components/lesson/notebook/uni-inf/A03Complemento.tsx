"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Bits, T } from "./dibujo";
import { LEVEL, R3, aBits, cambiarBit, checkR3, ent, esBits, pesosC2, valorC2, type Bit } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 3. Negativos en complemento a 2 y resta binaria. */

type State = { bits: Bit[]; checked: boolean };
const INITIAL: State = { bits: aBits(20, R3.n), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bits: esBits(s.bits, R3.n) ? s.bits : INITIAL.bits, checked: s.checked === true };
};

function PesoNegativoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="11001110 en complemento a 2: −128 + 64 + 8 + 4 + 2 = −50">
      <rect x={33} y={70} width={57} height={86} rx={9} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.6} strokeDasharray="5 4" />
      <Bits x={36} y={96} w={51} h={54} bits={aBits(-50, 8)} pesos={pesosC2(8)} />
      {beat >= 1 && <T x={240} y={206} size={20} bold color={CAL.f}>−128 + 64 + 8 + 4 + 2 = −50</T>}
      {beat >= 2 && <T x={240} y={262} size={15} color={CAL.muted}>con 8 bits: del −128 al 127</T>}
    </Hoja>
  );
}

function InvertirFigure({ beat }: { beat: number }) {
  const filas = [
    { t: "+50", b: aBits(50, 8), c: CAL.f },
    { t: "invertir", b: aBits(~50, 8), c: CAL.g },
    { t: "+ 1", b: aBits(-50, 8), c: CAL.ok },
  ];
  return (
    <Hoja label="De +50 a −50: 00110010, se invierte a 11001101 y se suma 1: 11001110">
      {filas.slice(0, beat + 1).map((f, k) => (
        <g key={f.t}>
          <T x={92} y={72 + k * 86} size={17} bold anchor="end" color={f.c}>{f.t}</T>
          <Bits x={112} y={42 + k * 86} w={42} h={46} bits={f.b} color={f.c} />
        </g>
      ))}
    </Hoja>
  );
}

function RestaFigure({ beat }: { beat: number }) {
  const fila = (v: number, y: number, color: string) => (
    <g>
      <T x={86} y={y + 28} size={17} bold anchor="end" color={color}>{ent(v)}</T>
      <Bits x={122} y={y} w={40} h={42} bits={aBits(v, 8)} color={color} />
    </g>
  );
  return (
    <Hoja label="15 − 12 como suma: 00001111 + 11110100 = 00000011, y el acarreo final se descarta">
      {fila(15, 40, CAL.f)}
      {beat >= 1 && fila(-12, 104, CAL.g)}
      {beat >= 2 && (
        <g>
          <line x1={60} y1={164} x2={450} y2={164} stroke={CAL.axis} strokeWidth={2} />
          {fila(3, 182, CAL.ok)}
          <T x={108} y={210} size={21} mono color={CAL.bad}>1</T>
          <line x1={99} y1={214} x2={117} y2={192} stroke={CAL.bad} strokeWidth={2} />
          <T x={240} y={266} color={CAL.muted}>el acarreo que sale por la izquierda no se guarda</T>
        </g>
      )}
    </Hoja>
  );
}

export default function A03Complemento() {
  const [state, setState] = useNotebookState("inf1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.bits) : null;
  return (
    <Leccion
      id="inf1-03"
      title="Negativos: complemento a 2"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El primer bit resta",
          eyebrow: "enteros con signo",
          figura: (beat) => <PesoNegativoFigure beat={beat} />,
          textos: [
            <p key="a">En <strong>complemento a 2</strong> todos los pesos son los de siempre, salvo el primero, que es negativo.</p>,
            <p key="b">Si el primer bit es 1, el número es negativo; si es 0, se lee como hasta ahora.</p>,
            <div key="c">
              <p>Con N bits caben desde <M tex="-2^{N-1}" /> hasta <M tex="2^{N-1} - 1" />.</p>
              <Note tone="red">Los mismos bits dan números distintos según se lean: 11001110 es 206 sin signo y −50 con signo. Fíjate en lo que dice el enunciado.</Note>
            </div>,
          ],
        },
        {
          titulo: "Escribir un negativo: invertir y sumar 1",
          eyebrow: "de +50 a −50",
          figura: (beat) => <InvertirFigure beat={beat} />,
          textos: [
            <p key="a">Primero se escribe el positivo <strong>con todos los bits</strong> que pida el enunciado. Los ceros de la izquierda son imprescindibles.</p>,
            <p key="b">Se invierten todos: los 0 pasan a 1 y los 1 a 0.</p>,
            <div key="c">
              <p>Se suma 1.</p>
              <Formula tex="-50 = 11001110_{C2}" />
              <Note tone="blue">Para volver del negativo al positivo se hace exactamente lo mismo.</Note>
            </div>,
          ],
        },
        {
          titulo: "Restar es sumar el opuesto",
          eyebrow: "la cuenta que hace el ordenador",
          figura: (beat) => <RestaFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>El ordenador resta sumando: así usa el mismo circuito para las dos cuentas.</p>
              <Formula tex="15 - 12 = 15 + (-12)" />
            </div>,
            <p key="b">Pasa el 12 a −12 en complemento a 2.</p>,
            <div key="c">
              <p>Suma bit a bit, de derecha a izquierda: 1 + 1 da 0 y me llevo 1; 1 + 1 + 1 da 1 y me llevo 1.</p>
              <p>Lo que se sale por la izquierda se descarta.</p>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: −33 con 8 bits",
        lead: "Positivo con 8 bits, invertir y sumar 1.",
        caption: "La comprobación con el peso −128 confirma el resultado en una línea.",
        steps: [
          { tex: "33 = 32 + 1 = 100001_2", reason: "Escribimos el positivo en binario." },
          { tex: "00100001", reason: "Completamos con ceros hasta los 8 bits, antes de invertir." },
          { tex: "11011110", reason: "Invertimos todos los bits, también los ceros que hemos añadido." },
          { tex: "11011110 + 1 = 11011111", reason: "Sumamos 1." },
          { tex: "-128 + 64 + 16 + 8 + 4 + 2 + 1 = -33", reason: "Comprobamos: el primer bit resta 128 y los demás suman." },
        ],
      }}
      reto={{
        titulo: "Reto: de +20 a −20",
        lead: "Los bits muestran +20. Cámbialos hasta que el número guardado en complemento a 2 sea −20.",
        caption: "Puedes invertir y sumar 1, o partir de −128 y sumar pesos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ocho bits en complemento a 2" interactive>
            <Bits x={36} y={120} w={51} h={56} bits={state.bits} pesos={pesosC2(8)} color={result?.ok ? CAL.ok : CAL.f} onToggle={(k) => setState((s) => ({ bits: cambiarBit(s.bits, k), checked: false }))} />
            <Lectura x={165} y={220} w={150} lines={[`vale ${ent(valorC2(state.bits))}`]} tone={result?.ok ? "ok" : "neutral"} />
          </Hoja>
        ),
      }}
    />
  );
}
