"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Vertical } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, OYE } from "./capas";
import { LEVEL, R5, campoUniforme, checkR5 } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: enRango(s.r, R5.min, R5.max, R5.paso) ? s.r! : INITIAL.r, checked: s.checked === true };
};

function DentroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Esfera uniforme: la superficie de Gauss interior encierra solo parte de la carga">
      <Capas cx={240} cy={150} escala={55} capas={[{ a: 2, tipo: "aislante" }]} gauss={{ r: beat ? 2.4 : 1.2 }} flechas={[{ r: beat ? 2.4 : 1.2, sentido: 1 }]} />
      <T x={362} y={52} size={18} anchor="start">radio R</T>
      <T x={240} y={308} size={19} bold color={CAL.p}>{beat ? "fuera: toda la carga Q" : "dentro: Q por (r/R)³"}</T>
    </Lienzo>
  );
}

const VISTA = { xMin: -0.3, xMax: 6, yMin: -0.04, yMax: 0.32 };
function GraficaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Campo de una esfera uniforme: crece dentro y decae fuera" vista={VISTA} xLabel="r" yLabel="E" xMarcas={[{ v: 2, label: "R" }]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <Vertical e={e} x={2} />
          <Curva e={e} f={(r) => campoUniforme(r)} from={0} to={2} color={OYE.E} width={3.5} />
          {beat >= 1 && <Curva e={e} f={(r) => campoUniforme(r)} from={2} to={6} color={OYE.E} width={3.5} />}
          <Rotulo e={e} x={1} y={0.2} size={19} bold color={OYE.E}>∝ r</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={3.8} y={0.16} size={19} bold color={OYE.E}>∝ 1/r²</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function HuecoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Esfera con un hueco concéntrico: solo cuenta la carga entre el hueco y la superficie de Gauss">
      <Capas cx={240} cy={150} escala={55} capas={[{ de: 1, a: 2.2, tipo: "aislante" }]} radios={[{ r: 1, texto: "a", ang: 205 }, { r: 2.2, texto: "b", ang: 140 }]} gauss={{ r: beat ? 1.6 : 0.8 }} />
      <T x={240} y={302} size={19} bold color={CAL.p}>{beat ? "encierra de a hasta r" : "en el hueco: nada, E = 0"}</T>
    </Lienzo>
  );
}

export default function A05Esferas() {
  const [state, setState] = useNotebookState("oye1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.r) : null;
  return (
    <Leccion
      id="oye1-05"
      title="Gauss en esferas"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dentro y fuera",
          eyebrow: "densidad uniforme",
          textos: [
            <Fragment key={0}>
              <p>La superficie es una esfera de radio r, de área 4πr². Dentro de la carga:</p>
              <Formula tex={String.raw`E = \dfrac{\rho\,r}{3\,\varepsilon_0}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Fuera se comporta como una carga puntual en el centro:</p>
              <Formula tex={String.raw`E = \dfrac{Q}{4\pi\varepsilon_0\,r^2}`} />
            </Fragment>,
          ],
          figura: (beat) => <DentroFigure beat={beat} />,
        },
        {
          titulo: "La gráfica",
          eyebrow: "E frente a r",
          textos: [
            <p key={0}>Desde el centro, donde vale cero, E crece en línea recta hasta la superficie.</p>,
            <Fragment key={1}>
              <p>Fuera cae con el cuadrado de la distancia. En r = R las dos fórmulas coinciden.</p>
              <Note tone="red">Compruébalo siempre: es la forma rápida de cazar un error.</Note>
            </Fragment>,
          ],
          figura: (beat) => <GraficaFigure beat={beat} />,
        },
        {
          titulo: "Hueco y densidad variable",
          eyebrow: "carga encerrada",
          textos: [
            <p key={0}>En un hueco central no hay carga dentro de la superficie.</p>,
            <Fragment key={1}>
              <p>En la parte cargada solo cuenta lo que hay entre el hueco y r:</p>
              <Formula tex={String.raw`Q_{int} = \rho\,\dfrac{4}{3}\pi\,(r^3-a^3)`} />
              <p>Si ρ cambia con r, se suma capa a capa:</p>
              <Formula tex={String.raw`Q_{int} = \int \rho(r)\,4\pi r^2\,dr`} />
            </Fragment>,
          ],
          figura: (beat) => <HuecoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una esfera cargada",
        lead: <>Se conocen los radios y la densidad. Se pide el campo en varias distancias al centro.</>,
        caption: "El vector es radial: indica si va hacia fuera o hacia dentro.",
        steps: [
          { tex: String.raw`E\,4\pi r^2 = \dfrac{Q_{int}}{\varepsilon_0}`, reason: "Gauss con una esfera concéntrica." },
          { tex: String.raw`Q_{int} = \int_a^r \rho\,4\pi r^2\,dr`, reason: "a es el radio del hueco, o cero." },
          { tex: String.raw`r > b \Rightarrow Q_{int} = Q`, reason: "Fuera se encierra toda la carga." },
          { tex: String.raw`E = \dfrac{Q_{int}}{4\pi\varepsilon_0\,r^2}`, reason: "Se escribe una expresión por región." },
        ],
      }}
      reto={{
        titulo: "Reto: el mismo campo, fuera",
        lead: <>La esfera tiene radio <strong>R</strong> y carga uniforme. Lleva la superficie de Gauss al punto <strong>exterior</strong> donde E vale lo mismo que en r = R/4.</>,
        caption: "Arrastra el punto de la superficie; la gráfica de la derecha sigue a tu radio.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: radio exterior con el mismo campo" interactive>
            <Capas cx={165} cy={160} escala={32} capas={[{ a: R5.R, tipo: "aislante" }]}
              gauss={{ r: state.r, ang: 0, min: R5.min, max: R5.max, paso: R5.paso, onChange: (r) => r !== state.r && setState({ r, checked: false }) }} />
            <circle cx={q(165 + 0.5 * 32)} cy={160} r={4} fill={OYE.E} />
            <T x={20} y={30} size={18} bold color={OYE.E} anchor="start">punto de partida: r = R/4</T>
            <T x={310} y={66} size={18} bold anchor="start">{`r = ${String(state.r / R5.R).replace(".", ",")} R`}</T>
            <line x1={310} y1={260} x2={466} y2={260} stroke={CAL.axis} strokeWidth={1.4} />
            <rect x={334} y={q(260 - campoUniforme(R5.dato) * 640)} width={36} height={q(campoUniforme(R5.dato) * 640)} fill={OYE.E} />
            <rect x={406} y={q(260 - Math.min(0.26, campoUniforme(state.r)) * 640)} width={36} height={q(Math.min(0.26, campoUniforme(state.r)) * 640)} fill={result?.ok ? CAL.ok : CAL.p} />
            <T x={352} y={284} size={16} bold>E en R/4</T>
            <T x={424} y={284} size={16} bold>E en r</T>
          </Lienzo>
        ),
      }}
    />
  );
}

