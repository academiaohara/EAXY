"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { ArrastreX, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { PuntoCampo, Vector } from "./campo";
import { OYE, Pastilla } from "./capas";
import { LEVEL, R8, checkR8 } from "./tema1";
import { A08_DOUBTS } from "./tema1-dudas";

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R8.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R8.min, R8.max, R8.paso) ? s.x! : INITIAL.x, checked: s.checked === true };
};

const bola = (cx: number, cy: number, r: number, fill: string, stroke: string) => <circle cx={cx} cy={cy} r={r} fill={fill} fillOpacity={0.55} stroke={stroke} strokeWidth={2} />;

function DosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos esferas cargadas: en el punto P se suman los campos de cada una">
      {bola(130, 210, 70, "#fecaca", OYE.mas)}
      {bola(370, 110, 45, "#bfdbfe", OYE.menos)}
      <T x={130} y={218} size={20} bold color={OYE.mas}>+ρ</T>
      <T x={370} y={118} size={20} bold color={OYE.menos}>−ρ</T>
      <line x1={130} y1={210} x2={260} y2={210} stroke={CAL.muted} strokeDasharray="5 5" />
      <Vector x={260} y={210} vx={70} vy={0} color={OYE.mas} texto="E₁" dx={16} dy={6} />
      {beat >= 1 && <Vector x={260} y={210} vx={40} vy={37} color={OYE.menos} texto="E₂" dx={12} dy={-4} />}
      {beat >= 1 && <Vector x={260} y={210} vx={110} vy={37} color={OYE.E} texto="E" dx={14} dy={0} width={5} />}
      <PuntoCampo x={260} y={210} />
    </Lienzo>
  );
}

function HuecoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una esfera con un hueco descentrado equivale a una esfera llena más otra de densidad opuesta">
      {bola(90, 150, 70, "#fecaca", OYE.mas)}
      <circle cx={115} cy={150} r={28} fill="#fff" stroke={OYE.mas} strokeWidth={2} />
      <T x={185} y={160} size={30} bold>=</T>
      {bola(275, 150, 70, "#fecaca", OYE.mas)}
      <T x={275} y={158} size={20} bold color={OYE.mas}>+ρ</T>
      {beat >= 1 && (
        <>
          <T x={368} y={160} size={30} bold>+</T>
          {bola(420, 150, 28, "#bfdbfe", OYE.menos)}
          <T x={420} y={158} size={19} bold color={OYE.menos}>−ρ</T>
        </>
      )}
      <T x={90} y={260} size={18} color={CAL.muted}>con hueco</T>
      <T x={275} y={260} size={18} color={CAL.muted}>llena</T>
      {beat >= 1 && <T x={420} y={260} size={18} color={CAL.muted}>hueco</T>}
    </Lienzo>
  );
}

function DentroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Punto dentro de una esfera y fuera de la otra">
      {bola(150, 160, 100, "#fecaca", OYE.mas)}
      {bola(370, 160, 55, "#bfdbfe", OYE.menos)}
      <line x1={150} y1={160} x2={210} y2={160} stroke={OYE.mas} strokeWidth={2.5} />
      <Pastilla x={176} y={134} texto="r₁" color={OYE.mas} />
      {beat >= 1 && <line x1={210} y1={182} x2={370} y2={182} stroke={OYE.menos} strokeWidth={2.5} />}
      {beat >= 1 && <Pastilla x={285} y={208} texto="r₂" color={OYE.menos} />}
      <PuntoCampo x={210} y={160} dx={4} dy={-14} />
      <T x={240} y={300} size={18} bold color={CAL.muted}>{beat ? "de la otra está fuera: puntual" : "de la grande está dentro"}</T>
    </Lienzo>
  );
}

export default function A08Superponer() {
  const [state, setState] = useNotebookState("oye1-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.x) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye1-08"
      title="Superponer distribuciones"
      level={LEVEL}
      dudas={A08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una esfera cada vez",
          eyebrow: "se suman resultados",
          textos: [
            <p key={0}>Dos esferas juntas no tienen simetría. Pero cada una sola, sí.</p>,
            <Fragment key={1}>
              <p>Se calcula con Gauss el campo de cada una y se suman los vectores. Los potenciales, como números.</p>
              <Formula tex={String.raw`\vec E = \vec E_1 + \vec E_2 \qquad V = V_1 + V_2`} />
            </Fragment>,
          ],
          figura: (beat) => <DosFigure beat={beat} />,
        },
        {
          titulo: "El hueco descentrado",
          eyebrow: "carga negativa",
          textos: [
            <p key={0}>Un hueco que no está en el centro rompe la simetría.</p>,
            <Fragment key={1}>
              <p>Se cambia por una esfera llena de densidad ρ más una pequeña de densidad −ρ en el sitio del hueco.</p>
              <Note tone="blue">Dentro del hueco el campo sale uniforme: ρd/(3ε₀), con d la separación entre centros.</Note>
            </Fragment>,
          ],
          figura: (beat) => <HuecoFigure beat={beat} />,
        },
        {
          titulo: "Dentro de una, fuera de otra",
          eyebrow: "cada una con su distancia",
          textos: [
            <p key={0}>Para cada esfera se mira si el punto está dentro, con la distancia a su centro.</p>,
            <p key={1}>Así puede tocar la fórmula de dentro para una y la de fuera para la otra.</p>,
          ],
          figura: (beat) => <DentroFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: dos distribuciones",
        lead: <>Se conocen centros, radios y densidades. Se piden E, V o un trabajo en puntos concretos.</>,
        caption: "Dibuja las dos flechas antes de poner signos.",
        steps: [
          { tex: String.raw`E_i = \dfrac{\rho_i\,r_i}{3\varepsilon_0}\ \text{o}\ \dfrac{\rho_i R_i^3}{3\varepsilon_0 r_i^2}`, reason: "Dentro o fuera de cada esfera, con la distancia a su centro." },
          { tex: String.raw`\vec E = \sum E_i\,\vec u_i`, reason: "Por componentes; con ρ negativa, hacia el centro." },
          { tex: String.raw`V = \sum \dfrac{\rho_i R_i^3}{3\varepsilon_0\,r_i}`, reason: "Potencial, para puntos fuera de las esferas." },
          { tex: String.raw`W = q\,(V_A - V_C)`, reason: "Trabajo del campo entre dos puntos." },
        ],
      }}
      reto={{
        titulo: "Reto: el punto sin campo",
        lead: <>La esfera A tiene radio 2 y densidad ρ; la B, radio 1 y densidad 2ρ. Lleva P al punto entre ellas donde <strong>E = 0</strong>.</>,
        caption: "Arrastra P por la línea de centros.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: punto de campo nulo entre dos esferas"
            interactive
            vista={{ xMin: -5.4, xMax: 4.6, yMin: -3.4, yMax: 3.4 }}
            sinCuadricula
            xLabel="x"
            xMarcas={[-3, -1, 1, 3].map((v) => ({ v, label: String(v).replace("-", "−") }))}
            yMarcas={[]}
            overlay={(e) => (
              <ArrastreX e={e} x={state.x} f={() => 0} min={R8.min} max={R8.max} paso={R8.paso} color={color} label={`Punto P en x ${String(state.x).replace(".", ",")}`} onChange={(x) => setState({ x, checked: false })} />
            )}
          >
            {(e) => (
              <>
                <circle cx={q(e.X(R8.a.x))} cy={q(e.Y(0))} r={q(e.X(R8.a.R) - e.X(0))} fill="#fecaca" fillOpacity={0.6} stroke={OYE.mas} strokeWidth={2} />
                <circle cx={q(e.X(R8.b.x))} cy={q(e.Y(0))} r={q(e.X(R8.b.R) - e.X(0))} fill="#fecaca" stroke={OYE.mas} strokeWidth={2} />
                <Segmento e={e} a={[R8.a.x, 0]} b={[R8.b.x, 0]} color={CAL.muted} dashed />
                <Punto e={e} x={R8.a.x} y={0} color={CAL.ink} />
                <Punto e={e} x={R8.b.x} y={0} color={CAL.ink} />
                <Rotulo e={e} x={R8.a.x} y={2.5} size={19} bold color={OYE.mas}>A: ρ</Rotulo>
                <Rotulo e={e} x={R8.b.x} y={1.5} size={19} bold color={OYE.mas}>B: 2ρ</Rotulo>
                <Rotulo e={e} x={state.x} y={0.6} size={19} bold>P</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
