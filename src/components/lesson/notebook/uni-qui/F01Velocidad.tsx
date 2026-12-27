"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { Pulsador } from "../uni-inf/hardware";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R1, checkR1 } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";

/** Química; Tema 6; 1. Velocidad y ecuación de velocidad. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R1.inicial[0], b: R1.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.a, 0, 2) && enRango(s.b, 0, 2);
  return { a: ok ? (s.a as number) : 0, b: ok ? (s.b as number) : 0, checked: s.checked === true };
};

const cae = (t: number) => q(Math.exp(-0.45 * t));
const sube = (t: number) => q(1 - Math.exp(-0.45 * t));

function CurvasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Concentración de reactivo y producto frente al tiempo" vista={{ xMin: -0.3, xMax: 7, yMin: -0.08, yMax: 1.15 }} xLabel="t" yLabel="mol/L" xMarcas={[]} yMarcas={[]} sinCuadricula>
      {(e) => (<>
        <Curva e={e} f={cae} from={0} to={7} width={3} />
        <Rotulo e={e} x={1.2} y={0.85} size={18} bold color={CAL.f}>[A], reactivo: baja</Rotulo>
        {beat >= 1 && (<>
          <Curva e={e} f={sube} from={0} to={7} width={3} color={CAL.ok} />
          <Rotulo e={e} x={5} y={1.04} size={18} bold color={CAL.ok}>[C], producto: sube</Rotulo>
        </>)}
      </>)}
    </Grafica>
  );
}

function BarrasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Qué pasa con la velocidad al duplicar la concentración de A">
      <T x={240} y={34} size={20} bold>se duplica [A]</T>
      {[0, 1, 2].slice(0, beat + 1).map((m) => {
        const x = 80 + m * 130;
        const h = 50 * 2 ** m;
        return (
          <g key={m}>
            <rect x={x} y={262 - h} width={60} height={h} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
            <T x={x + 30} y={250 - h} size={20} bold color={CAL.f}>{`v × ${2 ** m}`}</T>
            <T x={x + 30} y={288} size={19}>{`orden ${m}`}</T>
          </g>
        );
      })}
      <line x1={50} y1={262} x2={430} y2={262} stroke={CAL.ink} strokeWidth={2} />
    </Lienzo>
  );
}

const UNIDADES = [
  ["0", "v = k", "mol·L⁻¹·s⁻¹"],
  ["1", "v = k[A]", "s⁻¹"],
  ["2", "v = k[A]²", "L·mol⁻¹·s⁻¹"],
  ["3", "v = k[A]²[B]", "L²·mol⁻²·s⁻¹"],
] as const;

function UnidadesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Unidades de la constante según el orden total">
      <T x={80} y={50} size={17} bold>orden</T>
      <T x={200} y={50} size={17} bold>ejemplo</T>
      <T x={370} y={50} size={17} bold>unidades de k</T>
      {UNIDADES.slice(0, beat ? 4 : 2).map(([o, v, u], i) => (
        <g key={o}>
          <rect x={36} y={66 + i * 54} width={408} height={46} rx={8} fill="#ffffff" stroke="#94a3b8" strokeWidth={1.5} />
          <T x={80} y={96 + i * 54} size={20} bold>{o}</T>
          <T x={200} y={96 + i * 54} size={20}>{v}</T>
          <T x={370} y={96 + i * 54} size={20} color={CAL.f}>{u}</T>
        </g>
      ))}
    </Lienzo>
  );
}

export default function F01Velocidad() {
  const [state, setState] = useNotebookState("qca6-01", INITIAL, validate);
  const result = state.checked ? checkR1(R1.factores[state.a]!, R1.factores[state.b]!) : null;
  const v = R1.factores[state.a]! ** 2 * R1.factores[state.b]!;
  return (
    <Leccion id="qca6-01" title="Velocidad y ecuación de velocidad" level={LEVEL} dudas={F01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La velocidad de reacción", eyebrow: "definición",
          textos: [
            <p key="a">La velocidad mide cuánto cambia una concentración por segundo. En un reactivo, baja.</p>,
            <Fragment key="b">
              <p>Para que todas las especies den el mismo número, se divide entre su coeficiente. En aA + bB → cC:</p>
              <Formula tex={String.raw`v = -\dfrac{1}{a}\dfrac{\Delta[A]}{\Delta t} = \dfrac{1}{c}\dfrac{\Delta[C]}{\Delta t}`} />
            </Fragment>,
          ],
          figura: (beat) => <CurvasFigure beat={beat} />,
        },
        {
          titulo: "La ecuación de velocidad", eyebrow: "órdenes",
          textos: [
            <Fragment key="a">
              <p>La velocidad depende de las concentraciones así. Si el orden de A es 0, duplicar [A] no cambia nada.</p>
              <Formula tex={String.raw`v = k\,[A]^m\,[B]^n`} />
            </Fragment>,
            <p key="b">Con orden 1, la velocidad se duplica.</p>,
            <Fragment key="c">
              <p>Con orden 2, se multiplica por 4. El orden total es m + n.</p>
              <Note tone="red">Los órdenes se miden en el laboratorio: no son los coeficientes de la reacción.</Note>
            </Fragment>,
          ],
          figura: (beat) => <BarrasFigure beat={beat} />,
        },
        {
          titulo: "Las unidades de k", eyebrow: "constante",
          textos: [
            <p key="a">La velocidad siempre va en mol·L⁻¹·s⁻¹. Por eso las unidades de k cambian con el orden.</p>,
            <p key="b">Cada orden de más añade un L/mol. La constante k solo depende de la temperatura y del catalizador.</p>,
          ],
          figura: (beat) => <UnidadesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: velocidad y unidades", lead: "Te dan una ecuación de velocidad o la variación de una especie.", caption: "Escribe siempre las unidades de k: se piden.",
        steps: [
          { tex: String.raw`v = \dfrac{1}{\nu}\left|\dfrac{\Delta[X]}{\Delta t}\right|`, reason: "De una especie a la velocidad: se divide entre su coeficiente." },
          { tex: String.raw`v = k\,[A]^m\,[B]^n`, reason: "La ecuación de velocidad, con los órdenes medidos." },
          { tex: String.raw`\dfrac{v_2}{v_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^m \left(\dfrac{[B]_2}{[B]_1}\right)^n`, reason: "Para saber cómo cambia v al cambiar concentraciones." },
          { tex: String.raw`k = \dfrac{v}{[A]^m\,[B]^n}`, reason: "Se despeja k y se operan también las unidades." },
        ],
      }}
      reto={{
        titulo: "Reto: multiplica la velocidad por 12",
        lead: "La ecuación es v = k[A]²[B]. Elige por cuánto multiplicar cada concentración.",
        caption: "Pulsa cada ficha morada.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: factores de concentración" interactive>
            <T x={240} y={52} size={24} bold>v = k[A]²[B]</T>
            <T x={140} y={116} size={20}>[A] se multiplica por</T>
            <T x={340} y={116} size={20}>[B] se multiplica por</T>
            <Pulsador x={100} y={134} w={80} h={48} size={24} texto={`× ${R1.factores[state.a]}`} label="Factor de A" ok={result?.ok} onPress={() => setState((s) => ({ ...s, a: (s.a + 1) % 3, checked: false }))} />
            <Pulsador x={300} y={134} w={80} h={48} size={24} texto={`× ${R1.factores[state.b]}`} label="Factor de B" ok={result?.ok} onPress={() => setState((s) => ({ ...s, b: (s.b + 1) % 3, checked: false }))} />
            <T x={240} y={248} size={24} bold color={result?.ok ? CAL.ok : CAL.ink}>{`la velocidad se multiplica por ${v}`}</T>
          </Lienzo>
        ),
      }}
    />
  );
}
