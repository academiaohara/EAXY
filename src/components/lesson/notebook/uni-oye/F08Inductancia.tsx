"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Anillos, EM, Solenoide } from "./espira";
import { F08_DOUBTS } from "./tema6-dudas";
import { LEVEL, R8, checkR8, type Estado8 } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 8. Autoinducción e inducción mutua. */

type State = Estado8 & { checked: boolean };
const INITIAL: State = { ...R8.inicial, checked: false };
const en = (lista: readonly number[], v: unknown, def: number) => (typeof v === "number" && lista.includes(v) ? v : def);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: en(R8.a, s.a, R8.inicial.a), b: en(R8.b, s.b, R8.inicial.b), N: en(R8.N, s.N, R8.inicial.N), checked: s.checked === true };
};

function AutoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Solenoide: su propia corriente crea el flujo que atraviesa sus espiras">
      <Solenoide x={90} y={160} w={300} r={60} vueltas={14} />
      {beat >= 1 && (
        <>
          <line x1={60} y1={160} x2={430} y2={160} stroke={EM.B} strokeWidth={3.4} />
          <path d="M448,160 L428,151 L428,169 Z" fill={EM.B} />
          <T x={450} y={146} size={20} bold color={EM.B}>B</T>
        </>
      )}
      <T x={240} y={60} size={20} bold color={EM.I}>I(t)</T>
      <line x1={90} y1={246} x2={390} y2={246} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={240} y={270} size={19} bold>longitud ℓ; N espiras</T>
    </Lienzo>
  );
}

function MutuaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Solenoide abrazado por una bobina más ancha">
      <Solenoide x={60} y={165} w={360} r={48} vueltas={18} />
      <Anillos x={214} y={165} r={88} n={4} />
      <T x={240} y={54} size={19} bold color={EM.B}>bobina: N espiras; radio b</T>
      <T x={240} y={296} size={19} bold color={CAL.ink}>solenoide: n espiras por metro; radio a</T>
      {beat >= 1 && <T x={110} y={94} size={19} bold color={CAL.g}>B solo si r &lt; a</T>}
    </Lienzo>
  );
}

function LCFigure({ beat }: { beat: number }) {
  const w = 2 * Math.PI;
  return (
    <Grafica label="Circuito LC: la energía pasa del condensador a la bobina y vuelve" vista={{ xMin: -0.08, xMax: 1.12, yMin: -0.12, yMax: 1.4 }} xLabel="t/T" yLabel="U" xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => Math.cos(w * t) ** 2} from={0} to={1.05} color={EM.E} width={3.2} />
          <Rotulo e={e} x={0.2} y={1.25} size={18} bold color={EM.E}>condensador</Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(t) => Math.sin(w * t) ** 2} from={0} to={1.05} color={EM.B} width={3.2} />
              <Rotulo e={e} x={0.72} y={1.25} size={18} bold color={EM.B}>bobina</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const ESC = 22;
function RetoFigure({ v, solved, onChange }: { v: Estado8; solved: boolean; onChange: (v: Estado8) => void }) {
  const ciclo = (lista: readonly number[], x: number) => lista[(lista.indexOf(x) + 1) % lista.length]!;
  return (
    <Lienzo label="Reto: duplicar la inducción mutua" interactive>
      <Solenoide x={50} y={125} w={380} r={q(v.a * 16)} vueltas={20} />
      <Anillos x={226} y={125} r={v.b * ESC * 0.9} n={v.N / 10} sep={12} color={solved ? "#86d3a5" : "#7fb2e5"} />
      <BotonSvg x={20} y={262} w={140} h={36} label={`Radio a del solenoide: ${v.a} centímetros`} text={`a = ${v.a} cm`} onPress={() => onChange({ ...v, a: ciclo(R8.a, v.a) })} />
      <BotonSvg x={170} y={262} w={140} h={36} label={`Radio b de la bobina: ${v.b} centímetros`} text={`b = ${v.b} cm`} onPress={() => onChange({ ...v, b: ciclo(R8.b, v.b) })} />
      <BotonSvg x={320} y={262} w={140} h={36} label={`Espiras de la bobina: ${v.N}`} text={`N = ${v.N}`} onPress={() => onChange({ ...v, N: ciclo(R8.N, v.N) })} />
    </Lienzo>
  );
}

export default function F08Inductancia() {
  const [state, setState] = useNotebookState("oye6-08", INITIAL, validate);
  const result = state.checked ? checkR8(state) : null;
  return (
    <Leccion
      id="oye6-08"
      title="Autoinducción e inducción mutua"
      level={LEVEL}
      dudas={F08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una bobina se induce a sí misma",
          eyebrow: "autoinducción L",
          textos: [
            <Fragment key={0}>
              <p>El flujo total de una bobina es proporcional a su propia corriente:</p>
              <Formula tex={String.raw`N\,\Phi = L\,I`} />
              <Formula tex={String.raw`\varepsilon = -L\,\frac{dI}{dt}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>En un solenoide largo:</p>
              <Formula tex={String.raw`L = \frac{\mu_0 N^2 S}{\ell}`} />
              <p>L se mide en henrios (H). La bobina guarda una energía:</p>
              <Formula tex={String.raw`U = \tfrac{1}{2}L I^2`} />
            </Fragment>,
          ],
          figura: (beat) => <AutoFigure beat={beat} />,
        },
        {
          titulo: "De un circuito a otro",
          eyebrow: "inducción mutua M",
          textos: [
            <Fragment key={0}>
              <p>La corriente de un circuito crea flujo en otro:</p>
              <Formula tex={String.raw`N_2\,\Phi_2 = M\,I_1`} />
              <Formula tex={String.raw`\varepsilon_2 = -M\,\frac{dI_1}{dt}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Con la bobina abrazando al solenoide, solo cuenta el área del solenoide:</p>
              <Formula tex={String.raw`M = \mu_0\,n\,N\,\pi a^2`} />
              <Note>M es la misma calculada en un sentido o en el otro: elige el fácil.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MutuaFigure beat={beat} />,
        },
        {
          titulo: "Circuito LC",
          eyebrow: "la energía va y viene",
          textos: [
            <Fragment key={0}>
              <p>Un condensador cargado unido a una bobina oscila con periodo:</p>
              <Formula tex={String.raw`T = 2\pi\sqrt{L C}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Sin resistencia, la energía total no cambia:</p>
              <Formula tex={String.raw`\frac{Q^2}{2C} = \tfrac{1}{2}L\,I_{max}^2`} />
            </Fragment>,
          ],
          figura: (beat) => <LCFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: L y M",
        lead: "Se pide la autoinducción, la inducción mutua o la fem cuando cambia una corriente.",
        caption: "Un toroide se hace igual: B = μ₀ N I / 2πr y se integra en su sección.",
        steps: [
          { tex: String.raw`B`, reason: "El campo de la corriente que lo crea." },
          { tex: String.raw`\Phi = \int \vec{B}\cdot d\vec{S}`, reason: "Flujo en una espira del circuito que lo recibe." },
          { tex: String.raw`M = \dfrac{N_2\,\Phi_2}{I_1}`, reason: "Con el mismo circuito en los dos papeles, es L." },
          { tex: String.raw`|\varepsilon_2| = M|\dfrac{dI_1}{dt}|`, reason: "Solo queda derivar la corriente." },
        ],
      }}
      reto={{
        titulo: "Reto: el doble de M",
        lead: <>Empiezas con a = 2 cm, b = 4 cm y N = 10. Consigue <strong>exactamente el doble</strong> de inducción mutua.</>,
        caption: "Pulsa los botones para cambiar cada valor.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state} solved={result?.ok === true} onChange={(v) => setState({ a: v.a, b: v.b, N: v.N, checked: false })} />,
      }}
    />
  );
}
