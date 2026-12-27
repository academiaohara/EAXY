"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Bolita, Cota, Ejes, Trazo, ex, ey, type Eje } from "./onda";
import { LEVEL, R3, checkR3 } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";

const E: Eje = { x0: 60, x1: 430, cy: 170, h: 90, max: 8, A: 1 };
const onda = (x0: number) => (x: number) => Math.cos((Math.PI / 2) * (x - x0));

function AvanceFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una onda en dos instantes: la forma avanza y cada punto sube y baja">
      <Ejes e={E} x="x" y="y" />
      <Trazo e={E} f={onda(1)} />
      <Bolita e={E} x={3} y={onda(1)(3)} color={CAL.p} />
      {beat >= 1 && (
        <>
          <Trazo e={E} f={onda(2)} color={CAL.g} dashed />
          <FlechaPx x1={ex(E, 1)} y1={52} x2={ex(E, 2)} y2={52} color={CAL.g} width={3} />
          <T x={ex(E, 2) + 12} y={58} size={18} bold color={CAL.g} anchor="start">la onda avanza, v</T>
          <FlechaPx x1={ex(E, 3)} y1={ey(E, -1) - 8} x2={ex(E, 3)} y2={ey(E, 0) + 10} color={CAL.p} width={3} />
          <T x={ex(E, 3)} y={ey(E, -1) + 26} size={17} bold color={CAL.p}>el punto sube y baja</T>
        </>
      )}
    </Lienzo>
  );
}

function DosGraficasFigure({ beat }: { beat: number }) {
  const a: Eje = { x0: 70, x1: 430, cy: 85, h: 42, max: 8, A: 1 };
  const b: Eje = { ...a, cy: 235 };
  return (
    <Lienzo label="Arriba la onda en un instante, abajo el movimiento de un punto en el tiempo">
      <Ejes e={a} x="x" y="" />
      <T x={56} y={42} size={16} bold color={CAL.muted} anchor="end">y</T>
      <T x={440} y={30} size={16} bold color={CAL.muted} anchor="end">foto en un instante</T>
      <Trazo e={a} f={onda(0)} />
      <Cota x0={ex(a, 0)} x1={ex(a, 4)} y={38} color={CAL.p}>λ</Cota>
      {beat >= 1 && (
        <>
          <Ejes e={b} x="t" y="" />
          <T x={56} y={192} size={16} bold color={CAL.muted} anchor="end">y</T>
          <T x={440} y={180} size={16} bold color={CAL.muted} anchor="end">un punto en el tiempo</T>
          <Trazo e={b} f={onda(0)} color={CAL.g} />
          <Cota x0={ex(b, 0)} x1={ex(b, 4)} y={188} color={CAL.p}>T</Cota>
        </>
      )}
    </Lienzo>
  );
}

function SentidoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El signo entre el término del tiempo y el del espacio da el sentido">
      {[0, 1].map((k) => {
        const e: Eje = { x0: 60, x1: 430, cy: 90 + 150 * k, h: 38, max: 8, A: 1 };
        const color = k ? CAL.bad : CAL.f;
        return beat >= k ? (
          <g key={k}>
            <Trazo e={e} f={onda(k ? 4 : 2)} color={color} />
            <FlechaPx x1={k ? 290 : 190} y1={e.cy - 58} x2={k ? 190 : 290} y2={e.cy - 58} color={color} width={4} />
            <T x={k ? 310 : 170} y={e.cy - 52} size={19} bold color={color} anchor={k ? "start" : "end"}>{k ? "ωt + kx" : "ωt − kx"}</T>
          </g>
        ) : null;
      })}
    </Lienzo>
  );
}

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R3.min, R3.max, R3.paso) ? s.x : R3.inicial, checked: s.checked === true };
};
const G: Eje = { x0: 50, x1: 450, cy: 185, h: 85, max: 8, A: 1 };

export default function G03Viajera() {
  const [state, setState] = useNotebookState("oye7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.x) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye7-03"
      title="La onda viajera"
      level={LEVEL}
      dudas={G03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué viaja y qué no", eyebrow: "onda transversal",
          textos: [
            <p key="a">Una cuerda con una onda, vista en un instante.</p>,
            <p key="b">La forma avanza con velocidad v. Cada punto solo sube y baja, perpendicular al avance (onda transversal; en el sonido, el movimiento es paralelo).</p>,
          ],
          figura: (beat) => <AvanceFigure beat={beat} />,
        },
        {
          titulo: "Dos gráficas", eyebrow: "en x y en t",
          textos: [
            <p key="a">Si el eje es x, ves una foto: entre dos crestas hay una longitud de onda λ.</p>,
            <Fragment key="b">
              <p>Si el eje es t, ves un solo punto: entre dos máximos pasa un periodo T.</p>
              <Formula tex={String.raw`k = \dfrac{2\pi}{\lambda} ; \quad \omega = \dfrac{2\pi}{T} ; \quad v = \dfrac{\lambda}{T} = \dfrac{\omega}{k}`} />
            </Fragment>,
          ],
          figura: (beat) => <DosGraficasFigure beat={beat} />,
        },
        {
          titulo: "La función de onda", eyebrow: "el sentido",
          textos: [
            <Fragment key="a">
              <p>Con signos contrarios, avanza hacia +x:</p>
              <Formula tex={String.raw`y = A\,\operatorname{sen}(\omega t - kx + \varphi)`} />
            </Fragment>,
            <Fragment key="b">
              <p>Con el mismo signo, hacia −x.</p>
              <Note tone="red">La velocidad de la onda (ω/k) no es la del punto (derivada de y respecto a t).</Note>
            </Fragment>,
          ],
          figura: (beat) => <SentidoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: escribir y(x, t)",
        lead: "Se conocen amplitud, frecuencia o periodo, λ o v, el sentido y lo que hace x = 0 en t = 0.",
        caption: "Comprueba tu función en x = 0: debe subir o bajar como dice la gráfica.",
        steps: [
          { tex: String.raw`\omega = 2\pi f \quad\text{y}\quad k = \dfrac{2\pi}{\lambda}`, reason: "Primero las magnitudes; si te dan v, λ = v/f." },
          { tex: String.raw`y = A\,\operatorname{sen}(\omega t \mp kx + \varphi)`, reason: "Signo de arriba si va hacia +x." },
          { tex: String.raw`y(0,0) = A\,\operatorname{sen}\varphi \quad\text{y}\quad v_y(0,0) = A\,\omega\,\cos\varphi`, reason: "La fase inicial: posición y sentido del movimiento." },
          { tex: String.raw`v_y = \dfrac{\partial y}{\partial t} \quad\text{y}\quad v_{y,max} = A\,\omega`, reason: "Velocidad transversal de un punto." },
        ],
      }}
      reto={{
        titulo: "Reto: un cuarto de periodo después",
        lead: <>Onda <strong>y = A sen(ωt + kx)</strong>, con λ = 4 m. En t = 0 la cresta marcada está en x = 5 m. Colócala en <strong>t = T/4</strong>.</>,
        caption: "Arrastra la cresta: la onda va con ella.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: posición de la cresta un cuarto de periodo después" interactive>
            <Ejes e={G} x="x (m)" y="y" marcas={[1, 2, 3, 4, 5, 6, 7, 8].map((v) => ({ v, label: String(v) }))} />
            <Trazo e={G} f={onda(R3.inicial)} color={CAL.muted} width={2} dashed />
            <Trazo e={G} f={onda(state.x)} color={color} />
            <T x={ex(G, 5)} y={58} size={17} color={CAL.muted}>t = 0 (discontinua)</T>
            <DraggablePoint
              x={ex(G, state.x)} y={ey(G, 1)} step={25} color={color}
              label={`Cresta en x = ${state.x} metros`}
              onMove={(mx) => setState({ x: Math.min(R3.max, Math.max(R3.min, Math.round((mx - G.x0) / 25) / 2)), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
