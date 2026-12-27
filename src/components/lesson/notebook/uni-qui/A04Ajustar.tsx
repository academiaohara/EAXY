"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { LEVEL, R4, checkR4 } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";
import { Caja, Contador, Molecula, Q } from "./tema1-piezas";

/** Química; Tema 1; 4. Ajustar y calcular con la reacción. */

type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return [s.a, s.b, s.c].every((v) => enRango(v, R4.min, R4.max, 1)) ? { a: s.a!, b: s.b!, c: s.c!, checked: s.checked === true } : INITIAL;
};

function MetanoFigure({ beat }: { beat: number }) {
  const ok = beat >= 1;
  return (
    <Hoja label="Combustión del metano: antes de ajustar faltan átomos; con 2 O2 y 2 H2O hay los mismos a cada lado">
      <Molecula x={50} y={100} tipo="CH4" />
      <Q x={104} y={108} size={26}>+</Q>
      <Molecula x={154} y={ok ? 70 : 100} tipo="O2" />
      {ok && <Molecula x={154} y={130} tipo="O2" />}
      <Flecha x1={200} y1={100} x2={250} y2={100} color={CAL.ink} />
      <Molecula x={302} y={100} tipo="CO2" />
      <Q x={354} y={108} size={26}>+</Q>
      <Molecula x={416} y={ok ? 70 : 100} tipo="H2O" />
      {ok && <Molecula x={416} y={130} tipo="H2O" />}
      <Q x={240} y={188} size={25} bold color={ok ? CAL.ok : CAL.ink}>{ok ? "CH4 + 2 O2 → CO2 + 2 H2O" : "CH4 + O2 → CO2 + H2O"}</Q>
      {[["C", 1, 1], ["H", 4, ok ? 4 : 2], ["O", ok ? 4 : 2, ok ? 4 : 3]].map(([el, i, d], k) => (
        <Q key={k} x={240} y={228 + k * 34} size={21} color={i === d ? CAL.ok : CAL.bad} bold>{`${el}: ${i} a la izquierda; ${d} a la derecha`}</Q>
      ))}
    </Hoja>
  );
}

function CadenaFigure({ beat }: { beat: number }) {
  const caja = (x: number, y: number, a: string, b: string) => (
    <g>
      <Caja x={x} y={y} w={140} h={74} color={CAL.f} />
      <Q x={x + 70} y={y + 32} size={20} bold>{a}</Q>
      <Q x={x + 70} y={y + 58} size={17}>{b}</Q>
    </g>
  );
  return (
    <Hoja label="Camino de cálculo: gramos del dato, moles, proporción de la ecuación, moles y gramos pedidos">
      {caja(20, 40, "g de A", "el dato")}
      <Flecha x1={90} y1={118} x2={90} y2={190} color={CAL.ink} />
      <Q x={104} y={160} size={19} bold anchor="start">: M(A)</Q>
      {caja(20, 196, "mol de A", "")}
      {beat >= 1 && (
        <g>
          <Flecha x1={166} y1={233} x2={312} y2={233} color={CAL.p} />
          <Q x={240} y={220} size={20} bold color={CAL.p}>· b / a</Q>
          <Q x={240} y={266} size={17}>coeficientes</Q>
          {caja(320, 196, "mol de B", "")}
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Flecha x1={390} y1={192} x2={390} y2={120} color={CAL.ink} />
          <Q x={376} y={160} size={19} bold anchor="end">· M(B)</Q>
          {caja(320, 40, "g de B", "lo pedido")}
        </g>
      )}
    </Hoja>
  );
}

function RiquezaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De 26,5 g de cobre impuro, el 95 % es cobre y el 5 % es inerte">
      <Q x={240} y={52} size={21} bold>26,5 g de cobre con un 5 % de impurezas</Q>
      <rect x={30} y={90} width={399} height={74} fill="#fdba74" stroke="#334155" strokeWidth={1.8} />
      <rect x={429} y={90} width={21} height={74} fill="#cbd5e1" stroke="#334155" strokeWidth={1.8} />
      <Q x={230} y={134} size={22} bold>95 % Cu</Q>
      <Q x={440} y={190} size={17}>inerte</Q>
      {beat >= 1 && <Q x={240} y={240} size={22} bold color={CAL.p}>26,5 · 0,95 = 25,2 g de Cu reaccionan</Q>}
    </Hoja>
  );
}

export default function A04Ajustar() {
  const [state, setState] = useNotebookState("qca1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.a, state.b, state.c) : null;
  const pon = (parte: Partial<State>) => setState((s) => ({ ...s, ...parte, checked: false }));
  const cuenta = [["C", 3, state.b], ["H", 8, 2 * state.c], ["O", 2 * state.a, 2 * state.b + state.c]] as const;
  return (
    <Leccion
      id="qca1-04"
      title="Ajustar y calcular con la reacción"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ajustar",
          eyebrow: "los átomos se conservan",
          figura: (beat) => <MetanoFigure beat={beat} />,
          textos: [
            <p key="a">En una reacción los átomos no aparecen ni desaparecen. Así, sin números delante, no cuadra.</p>,
            <p key="b">Con un 2 delante del O₂ y del H₂O hay los mismos átomos a cada lado.</p>,
          ],
        },
        {
          titulo: "De una sustancia a otra",
          eyebrow: "siempre por moles",
          figura: (beat) => <CadenaFigure beat={beat} />,
          textos: [
            <p key="a">Los gramos del dato se pasan a moles.</p>,
            <p key="b">Los <strong>coeficientes</strong> de a A → b B dan la proporción en moles.</p>,
            <p key="c">Y los moles pedidos se pasan a gramos.</p>,
          ],
        },
        {
          titulo: "Riqueza",
          eyebrow: "muestras impuras",
          figura: (beat) => <RiquezaFigure beat={beat} />,
          textos: [
            <p key="a">Los reactivos reales traen impurezas, que no reaccionan.</p>,
            <div key="b">
              <p>La <strong>riqueza</strong> es el porcentaje que sí es la sustancia. Se aplica antes de pasar a moles.</p>
              <Note tone="red">Si el dato es «5 % de impurezas», se usa el 95 %, no el 5 %.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "De la masa de un reactivo A a la de un producto B.",
        caption: "La ecuación tiene que estar ajustada antes de usar los coeficientes.",
        steps: [
          { tex: String.raw`n_A = \dfrac{m \cdot R / 100}{M_A}`, reason: "Con la ecuación ajustada, quitamos impurezas (R es la riqueza en %) y pasamos a moles." },
          { tex: String.raw`n_B = n_A \cdot \dfrac{b}{a}`, reason: "Usamos la proporción de a A → b B." },
          { tex: String.raw`m_B = n_B \cdot M_B`, reason: "Volvemos a gramos." },
        ],
      }}
      reto={{
        titulo: "Reto: ajusta el propano",
        lead: "C₃H₈ + a O₂ → b CO₂ + c H₂O. Pon los tres coeficientes.",
        caption: "La tabla cuenta los átomos de cada lado.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: coeficientes de la combustión del propano y recuento de átomos" interactive>
            <Q x={48} y={74} size={22} bold>C3H8 +</Q>
            <Contador x={162} y={50} nombre="oxígeno" valor={state.a} min={R4.min} max={R4.max} onChange={(a) => pon({ a })} />
            <Q x={251} y={74} size={20} bold>O2 →</Q>
            <Contador x={340} y={50} nombre="dióxido de carbono" valor={state.b} min={R4.min} max={R4.max} onChange={(b) => pon({ b })} />
            <Q x={432} y={74} size={20} bold>CO2 +</Q>
            <Contador x={340} y={106} nombre="agua" valor={state.c} min={R4.min} max={R4.max} onChange={(c) => pon({ c })} />
            <Q x={432} y={130} size={20} bold>H2O</Q>
            <Q x={180} y={186} size={18} color={CAL.muted}>izquierda</Q>
            <Q x={320} y={186} size={18} color={CAL.muted}>derecha</Q>
            {cuenta.map(([el, i, d], k) => (
              <g key={el}>
                <Q x={72} y={222 + k * 38} size={22} bold>{el}</Q>
                <Q x={180} y={222 + k * 38} size={22}>{String(i)}</Q>
                <Q x={320} y={222 + k * 38} size={22}>{String(d)}</Q>
                <Q x={408} y={222 + k * 38} size={24} bold color={i === d ? CAL.ok : CAL.bad}>{i === d ? "=" : "≠"}</Q>
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
