"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { ArrastreY, Curva, Grafica } from "../uni-calc/grafica";
import { DEBIL, FUERTE, LEVEL, R6, checkR6, pHValoracion } from "./tema8";
import { H06_DOUBTS } from "./tema8-dudas";
import { CurvaV, MARCAS_PH, MARCAS_V, VISTA_V } from "./tema8-piezas";

/** Química; Tema 8; 6. Curva de valoración e indicador. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: enRango(s.c, R6.min, R6.max, R6.paso) ? s.c! : R6.inicial, checked: s.checked === true };
};

export default function H06Curva() {
  const [state, setState] = useNotebookState("qca8-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.c) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion id="qca8-06" title="Curva de valoración e indicador" level={LEVEL} dudas={H06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El pH mientras cae la base", eyebrow: "curva",
          textos: [
            <p key="a">Se valoran 20 mL de HCl 0,10 M con NaOH 0,10 M. Antes de la equivalencia sobra ácido.</p>,
            <p key="b">A los 20 mL los moles se igualan: el pH da un salto y pasa por 7.</p>,
            <p key="c">Después sobra base y la curva se aplana arriba.</p>,
          ],
          figura: (beat) => <CurvaV v={FUERTE} hasta={[18, 20, 40][beat]} punto={[10, 20, 30][beat]} />,
        },
        {
          titulo: "Con un ácido débil", eyebrow: "comparar",
          textos: [
            <p key="a">El ácido acético empieza con un pH más alto.</p>,
            <Fragment key="b"><p>Su equivalencia queda por encima de 7, porque en el vaso hay acetato.</p><Note>A media valoración, pH = pKa.</Note></Fragment>,
          ],
          figura: (beat) => <CurvaV v={DEBIL} punto={beat ? 20 : 0} salto={beat >= 1} />,
        },
        {
          titulo: "Elegir el indicador", eyebrow: "viraje",
          textos: [
            <p key="a">Un indicador cambia de color en un intervalo de pH. Naranja de metilo: 3,1 a 4,4. Con este ácido vira demasiado pronto.</p>,
            <Fragment key="b"><p>La fenolftaleína, de 8,2 a 10, cae dentro del salto: es la buena.</p><Note tone="red">El intervalo tiene que caer en el salto, no tiene que incluir el 7.</Note></Fragment>,
          ],
          figura: (beat) => <CurvaV v={DEBIL} salto banda={beat ? { y0: 8.2, y1: 10, t: "fenolftaleína", color: "#f9a8d4" } : { y0: 3.1, y1: 4.4, t: "naranja de metilo", color: "#fdba74" }} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un punto de la curva", lead: "Te dan el volumen de base añadido y piden el pH.", caption: "El volumen siempre es el total.",
        steps: [
          { tex: String.raw`n_a = M_a V_a \qquad n_b = M_b V_b`, reason: "Se comparan los moles." },
          { tex: String.raw`[\text{H}^+] = \dfrac{n_a - n_b}{V_a + V_b}`, reason: "Antes de la equivalencia, con ácido fuerte." },
          { tex: String.raw`\text{pH} = 7`, reason: "En la equivalencia de fuerte con fuerte; con un débil, hidrólisis." },
          { tex: String.raw`[\text{OH}^-] = \dfrac{n_b - n_a}{V_a + V_b}`, reason: "Después de la equivalencia: manda la base que sobra." },
        ],
      }}
      reto={{
        titulo: "Reto: coloca el viraje",
        lead: "Valoras ácido acético con NaOH. Sube la banda de color del indicador hasta donde sirva.",
        caption: "Arrastra el punto morado.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: intervalo de viraje sobre la curva" interactive vista={VISTA_V} xLabel="mL" yLabel="pH" xMarcas={MARCAS_V} yMarcas={MARCAS_PH}
            overlay={(e) => <ArrastreY e={e} x={34} y={state.c} min={R6.min} max={R6.max} paso={R6.paso} label={`Centro del viraje: pH ${state.c}`} onChange={(c) => setState({ c, checked: false })} />}>
            {(e) => (
              <>
                <rect x={q(e.X(0))} y={q(e.Y(state.c + R6.medio))} width={q(e.X(40) - e.X(0))} height={q(e.Y(state.c - R6.medio) - e.Y(state.c + R6.medio))} fill={color} opacity={0.22} />
                <Curva e={e} f={(x) => pHValoracion(x, DEBIL)} from={0} to={40} width={3} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
