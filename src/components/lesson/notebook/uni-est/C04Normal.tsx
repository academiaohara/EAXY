"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Rotulo, Vertical } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal, type Zona } from "./distribuciones";
import { LEVEL, R4, checkR4 } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 4. Normal y tipificación. */

const r = String.raw;
type State = { x: number; checked: boolean };
const INITIAL: State = { x: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.x, R4.min, R4.max) ? { x: s.x, checked: s.checked === true } : INITIAL;
};

const N50 = normal(50, 4);
const ANCHA = normal(50, 8);
const Z = normal();

function CampanaFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <CurvaDist label="Curva normal de media 50 y desviación 4" dist={N50} variable="x">
        {(e) => (
          <>
            <Vertical e={e} x={50} color={CAL.p} />
            <Rotulo e={e} x={50} y={0.012} dx={8} size={20} bold anchor="start" color={CAL.p}>media 50</Rotulo>
          </>
        )}
      </CurvaDist>
    );
  if (beat === 1)
    return (
      <CurvaDist label="Dos normales con la misma media y desviaciones 4 y 8" dist={N50} variable="x" desde={24} hasta={76} xMarcas={[26, 34, 42, 50, 58, 66, 74].map((v) => ({ v, label: String(v) }))}>
        {(e) => (
          <>
            <Curva e={e} f={ANCHA.f} color={CAL.g} width={3} />
            <Rotulo e={e} x={54.5} y={0.075} size={20} bold anchor="start" color={CAL.f}>σ = 4</Rotulo>
            <Rotulo e={e} x={62} y={0.025} size={20} bold anchor="start" color={CAL.g}>σ = 8</Rotulo>
          </>
        )}
      </CurvaDist>
    );
  return <CurvaDist label="Entre la media menos una desviación y la media más una está el 68 %" dist={N50} variable="X" zona={{ tipo: "centro", a: 46, b: 54 }} />;
}

function TipificarFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="El valor 56 está 1,5 desviaciones por encima de la media" dist={N50} variable="x" zona={{ tipo: "izquierda", x: 56 }} texto={beat >= 1 ? "56 mm es z = 1,5" : "¿qué área hay hasta 56?"}
      xMarcas={[38, 42, 46, 50, 54, 58, 62].map((v, k) => ({ v, label: beat >= 1 ? `z = ${["−3", "−2", "−1", "0", "1", "2", "3"][k]}` : String(v) }))} xLabel="" />
  );
}

const ZONAS: Zona[] = [{ tipo: "izquierda", x: 1.5 }, { tipo: "derecha", x: 1.5 }, { tipo: "izquierda", x: -1.5 }, { tipo: "centro", a: -1.5, b: 1.5 }];

export default function C04Normal() {
  const [state, setState] = useNotebookState("est3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.x) : null;
  return (
    <Leccion
      id="est3-04"
      title="Normal y tipificación"
      level={LEVEL}
      dudas={C04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La campana",
          eyebrow: "media y desviación",
          figura: (beat) => <CampanaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>normal</strong> describe medidas que se agrupan alrededor de un valor: longitudes, pesos, consumos. Es simétrica y su centro es la media μ.</p>,
            <p key="b">La desviación σ fija la anchura. Con más σ, la curva es más ancha y más baja, porque el área sigue valiendo 1.</p>,
            <Fragment key="c">
              <p>El área depende solo de cuántas desviaciones te alejas. A una desviación de la media queda el 68 %; a dos, el 95 %.</p>
              <Note>Aquí, N(50; 4) lleva la desviación. Si el enunciado da la varianza, saca antes la raíz.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Tipificar",
          eyebrow: "contar desviaciones",
          figura: (beat) => <TipificarFigure beat={beat} />,
          textos: [
            <p key="a">El área de la normal no se integra a mano. El enunciado da valores de una sola normal, la N(0; 1), que se llama Z.</p>,
            <Fragment key="b">
              <p>Para usarlos se <strong>tipifica</strong>: se cuenta a cuántas desviaciones de la media está el valor.</p>
              <Formula tex={r`z = \dfrac{x - \mu}{\sigma} = \dfrac{56 - 50}{4} = 1{,}5`} />
              <Formula tex={r`P(X \le 56) = P(Z \le 1{,}5)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Usar el valor que dan",
          eyebrow: "colas y simetría",
          figura: (beat) => <CurvaDist label="Área pedida en la N(0; 1) a partir de P(Z ≤ 1,5)" dist={Z} variable="Z" zona={ZONAS[Math.min(beat, 3)]} color={beat === 0 ? CAL.f : CAL.g} />,
          textos: [
            <Fragment key="a"><p>El dato suele ser la cola izquierda:</p><Formula tex={r`P(Z \le 1{,}5) = 0{,}9332`} /></Fragment>,
            <Fragment key="b"><p>Si piden <strong>más de</strong>, se resta a 1:</p><Formula tex={r`1 - 0{,}9332 = 0{,}0668`} /></Fragment>,
            <Fragment key="c"><p>Si z es <strong>negativo</strong>, la simetría lo pasa a positivo:</p><Formula tex={r`P(Z \le -1{,}5) = P(Z > 1{,}5)`} /></Fragment>,
            <Fragment key="d"><p>Si piden <strong>entre dos valores</strong>, se restan las dos acumuladas:</p><Formula tex={r`0{,}9332 - 0{,}0668 = 0{,}8664`} /></Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen μ y σ, y se pide la probabilidad de un tramo de X con algún valor de Z como dato.",
        caption: "Dibuja la campana y sombrea lo que piden: evita restar cuando no toca.",
        steps: [
          { tex: r`z = \dfrac{x - \mu}{\sigma}`, reason: "Tipifica cada límite, con su signo. Comprueba si te dan la desviación o la varianza." },
          { tex: r`P(Z > z) = 1 - P(Z \le z)`, reason: "Cola derecha: resta a 1." },
          { tex: r`P(Z \le -z) = 1 - P(Z \le z)`, reason: "Valor negativo: usa la simetría." },
          { tex: r`P(z_1 \le Z \le z_2) = P(Z \le z_2) - P(Z \le z_1)`, reason: "Entre dos valores: resta las acumuladas." },
        ],
      }}
      reto={{
        titulo: "Reto: el camino al revés",
        lead: "Una pieza mide N(50; 4) mm. Coloca el límite que deja por debajo al 97,72 % de las piezas. Dato: P(Z < 2) = 0,9772.",
        caption: "Arrastra el punto por la curva.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <CurvaDist label="Reto: colocar un límite en la normal de media 50 y desviación 4" dist={N50} variable="x" desde={36} hasta={64} zona={{ tipo: "izquierda", x: state.x }} texto={`límite: ${state.x} mm`} paso={1}
          color={result?.ok ? CAL.ok : CAL.f} xMarcas={[40, 45, 50, 55, 60].map((v) => ({ v, label: String(v) }))} onZona={(z) => "x" in z && setState({ x: Math.min(R4.max, Math.max(R4.min, z.x)), checked: false })} />,
      }}
    />
  );
}
