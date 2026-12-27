"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Pulsador } from "../uni-inf/hardware";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EXPONENTES, LEVEL, R5, checkR5 } from "./tema6";
import { F05_DOUBTS } from "./tema6-dudas";
import { Etapas } from "./tema6-piezas";

/** Química; Tema 6; 5. Intermedio en equilibrio previo. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R5.inicial[0], b: R5.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.a, 0, 3) && enRango(s.b, 0, 3);
  return { a: ok ? (s.a as number) : 0, b: ok ? (s.b as number) : 0, checked: s.checked === true };
};

const MEC = [
  { eq: "I₂ ⇌ 2 I", tag: "rápida" },
  { eq: "I + H₂ → HI + H", tag: "lenta", color: CAL.bad },
  { eq: "I + H → HI", tag: "rápida" },
];

function ProblemaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La etapa lenta usa un intermedio">
      <Etapas y={30} filas={MEC} />
      {beat >= 1 && <T x={240} y={232} size={22} bold>v = k₂[I][H₂]</T>}
      {beat >= 1 && <T x={240} y={272} size={19} color={CAL.bad}>I es un intermedio: no puede quedarse</T>}
    </Lienzo>
  );
}

function DespejeFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Despejar el intermedio del equilibrio previo">
      <Etapas y={30} filas={[{ eq: "I₂ ⇌ 2 I", tag: "equilibrio", color: CAL.p }]} />
      <T x={240} y={126} size={22}>k₁[I₂] = k₋₁[I]²</T>
      {beat >= 1 && <T x={240} y={176} size={22}>[I]² = K[I₂], con K = k₁ / k₋₁</T>}
      {beat >= 2 && <T x={240} y={232} size={24} bold color={CAL.p}>[I] = √(K[I₂])</T>}
    </Lienzo>
  );
}

function MedioFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Ecuación final con orden un medio">
      <T x={240} y={74} size={22}>v = k₂[I][H₂]</T>
      <T x={240} y={124} size={22}>v = k₂ √K √[I₂] [H₂]</T>
      {beat >= 1 && (<>
        <rect x={90} y={156} width={300} height={62} rx={10} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={2} />
        <T x={240} y={196} size={26} bold>v = k[H₂]√[I₂]</T>
        <T x={240} y={262} size={19}>la raíz es orden 1/2 en I₂; total 3/2</T>
      </>)}
    </Lienzo>
  );
}

export default function F05Previo() {
  const [state, setState] = useNotebookState("qca6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.a, state.b) : null;
  return (
    <Leccion id="qca6-05" title="Intermedio en equilibrio previo" level={LEVEL} dudas={F05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La lenta no es la primera", eyebrow: "el problema",
          textos: [
            <p key="a">A veces antes de la etapa lenta hay una rápida que va y vuelve.</p>,
            <p key="b">La etapa lenta da una ecuación con un intermedio, que no se puede medir.</p>,
          ],
          figura: (beat) => <ProblemaFigure beat={beat} />,
        },
        {
          titulo: "Despejar el intermedio", eyebrow: "equilibrio",
          textos: [
            <p key="a">La etapa rápida está en equilibrio: ida y vuelta van a la misma velocidad.</p>,
            <p key="b">El cociente de las dos constantes es una constante, K.</p>,
            <p key="c">Se despeja el intermedio en función de los reactivos.</p>,
          ],
          figura: (beat) => <DespejeFigure beat={beat} />,
        },
        {
          titulo: "Sustituir", eyebrow: "resultado",
          textos: [
            <p key="a">Se mete en la ecuación de la etapa lenta.</p>,
            <Fragment key="b">
              <p>Las constantes se juntan en una sola, la que se mide.</p>
              <Formula tex={String.raw`k = k_2\sqrt{K}`} />
              <Note tone="red">Un orden 1/2 delata una molécula que se parte en dos antes de la etapa lenta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MedioFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: quitar el intermedio", lead: "La etapa lenta tiene un intermedio y antes hay un equilibrio.", caption: "El resultado solo puede llevar reactivos, productos o catalizador.",
        steps: [
          { tex: String.raw`v = k_2\,[I]\,[B]`, reason: "Se escribe la velocidad de la etapa lenta." },
          { tex: String.raw`k_1[A] = k_{-1}[I]^n`, reason: "Equilibrio previo: ida igual a vuelta." },
          { tex: String.raw`[I] = \left(\dfrac{k_1}{k_{-1}}[A]\right)^{1/n}`, reason: "Se despeja el intermedio." },
          { tex: String.raw`v = k\,[A]^{1/n}\,[B]`, reason: "Se sustituye y se agrupan las constantes." },
        ],
      }}
      reto={{
        titulo: "Reto: quita el intermedio",
        lead: "Pon los órdenes de la ecuación de velocidad de 2 NO + O₂ → 2 NO₂.",
        caption: "Pulsa cada exponente.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: órdenes con un equilibrio previo" interactive>
            <Etapas y={30} filas={[{ eq: "2 NO ⇌ N₂O₂", tag: "rápida" }, { eq: "N₂O₂ + O₂ → 2 NO₂", tag: "lenta", color: CAL.bad }]} />
            <T x={140} y={238} size={30} bold>v = k [NO]</T>
            <Pulsador x={220} y={185} w={52} h={38} size={22} texto={EXPONENTES[state.a]!} label="Orden de NO" ok={result?.ok} onPress={() => setState((s) => ({ ...s, a: (s.a + 1) % 4, checked: false }))} />
            <T x={318} y={238} size={30} bold>[O₂]</T>
            <Pulsador x={356} y={185} w={52} h={38} size={22} texto={EXPONENTES[state.b]!} label="Orden de O₂" ok={result?.ok} onPress={() => setState((s) => ({ ...s, b: (s.b + 1) % 4, checked: false }))} />
            <T x={240} y={292} size={17}>las fichas moradas son los exponentes</T>
          </Lienzo>
        ),
      }}
    />
  );
}
