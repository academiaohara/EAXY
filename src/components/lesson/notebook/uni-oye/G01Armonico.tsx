"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Bolita, Cota, Ejes, Trazo, ex, ey, type Eje } from "./onda";
import { LEVEL, R1, checkR1 } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";

const sen = (t: number) => 3 * Math.sin((Math.PI / 2) * t);
const E: Eje = { x0: 60, x1: 430, cy: 160, h: 96, max: 6, A: 3 };

function MuelleFigure({ beat }: { beat: number }) {
  const x = beat ? 330 : 240;
  const zig = Array.from({ length: 11 }, (_, k) => `L${q(60 + ((x - 100) * (k + 0.5)) / 11)} ${k % 2 ? 150 : 190}`).join("");
  return (
    <Lienzo label="Masa unida a un muelle que se separa del equilibrio">
      <rect x={42} y={110} width={16} height={100} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2} />
      <line x1={58} y1={205} x2={440} y2={205} stroke={CAL.ink} strokeWidth={2} />
      <path d={`M58 170 ${zig} L${x - 36} 170`} fill="none" stroke={CAL.muted} strokeWidth={3} />
      <rect x={x - 36} y={135} width={72} height={70} rx={6} fill="#dbeafe" stroke={CAL.f} strokeWidth={2.5} />
      <T x={x} y={176} size={20} bold color={CAL.f}>m</T>
      <line x1={240} y1={90} x2={240} y2={240} stroke={CAL.muted} strokeWidth={1.5} strokeDasharray="6 5" />
      <T x={240} y={260} size={17} color={CAL.muted}>equilibrio</T>
      {beat >= 1 && (
        <>
          <Cota x0={240} x1={x} y={105} color={CAL.p}>x</Cota>
          <FlechaPx x1={x - 40} y1={122} x2={x - 100} y2={122} color={CAL.ok} width={4} />
          <T x={x - 108} y={128} size={18} bold color={CAL.ok} anchor="end">F = −kx</T>
        </>
      )}
    </Lienzo>
  );
}

function GraficaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Elongación frente al tiempo con la amplitud y el periodo">
      <Ejes e={E} x="t" y="x" />
      <Trazo e={E} f={(t) => 3 * Math.sin((Math.PI / 2) * t)} />
      {beat >= 1 && (
        <>
          <line x1={E.x0} y1={ey(E, 3)} x2={ex(E, 1)} y2={ey(E, 3)} stroke={CAL.g} strokeWidth={2} strokeDasharray="6 5" />
          <T x={E.x0 - 10} y={ey(E, 3) + 6} size={18} bold color={CAL.g} anchor="end">A</T>
          <Cota x0={ex(E, 1)} x1={ex(E, 5)} y={40} color={CAL.p}>T (periodo)</Cota>
          <Bolita e={E} x={1} y={3} />
          <Bolita e={E} x={5} y={3} />
        </>
      )}
    </Lienzo>
  );
}

function FaseFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos movimientos que arrancan en puntos distintos del ciclo">
      <Ejes e={E} x="t" y="x" />
      <Trazo e={E} f={sen} />
      <Bolita e={E} x={0} y={0} color={CAL.f} />
      <T x={E.x0 + 36} y={ey(E, 3) - 12} size={17} bold color={CAL.f} anchor="start">φ = 0; sale subiendo</T>
      {beat >= 1 && (
        <>
          <Trazo e={E} f={(t) => -sen(t)} color={CAL.bad} dashed />
          <T x={ex(E, 1)} y={ey(E, -3) + 30} size={17} bold color={CAL.bad}>φ = π; sale bajando</T>
        </>
      )}
    </Lienzo>
  );
}

type State = { t: number; x: number; checked: boolean };
const INITIAL: State = { t: R1.inicial[0], x: R1.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.t, R1.t.min, R1.t.max, 0.5) && enRango(s.x, R1.x.min, R1.x.max);
  return { t: ok ? s.t! : INITIAL.t, x: ok ? s.x! : INITIAL.x, checked: s.checked === true };
};

const G: Eje = { x0: 60, x1: 420, cy: 160, h: 120, max: 6, A: 4 };

export default function G01Armonico() {
  const [state, setState] = useNotebookState("oye7-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.t, state.x) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye7-01"
      title="Movimiento armónico simple"
      level={LEVEL}
      dudas={G01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una fuerza que devuelve", eyebrow: "masa y muelle",
          textos: [
            <p key="a">Una masa unida a un muelle, sin rozamiento, en su posición de equilibrio.</p>,
            <Fragment key="b">
              <p>Si la separas una distancia x, el muelle tira hacia el centro. Ese tipo de fuerza produce un movimiento armónico:</p>
              <Formula tex={String.raw`\omega = \sqrt{\dfrac{k}{m}}`} />
            </Fragment>,
          ],
          figura: (beat) => <MuelleFigure beat={beat} />,
        },
        {
          titulo: "Amplitud y periodo", eyebrow: "la gráfica",
          textos: [
            <Fragment key="a">
              <p>La elongación sigue una senoide:</p>
              <Formula tex={String.raw`x = A\,\operatorname{sen}(\omega t + \varphi)`} />
            </Fragment>,
            <Fragment key="b">
              <p>De la gráfica se leen la amplitud A y el periodo T.</p>
              <Formula tex={String.raw`\omega = \dfrac{2\pi}{T} = 2\pi f`} />
            </Fragment>,
          ],
          figura: (beat) => <GraficaFigure beat={beat} />,
        },
        {
          titulo: "La fase inicial", eyebrow: "cómo arranca",
          textos: [
            <p key="a">φ dice en qué punto del ciclo está en t = 0. Con φ = 0 sale del centro hacia arriba.</p>,
            <Fragment key="b">
              <p>Con φ = π sale del centro hacia abajo.</p>
              <Note tone="red">Posición inicial y signo de la velocidad: hacen falta los dos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FaseFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la ecuación del movimiento",
        lead: "Se conocen k o el periodo y las condiciones iniciales. Se pide x(t).",
        caption: "Comprueba φ con el signo de la velocidad.",
        steps: [
          { tex: String.raw`\omega = \dfrac{2\pi}{T} = \sqrt{\dfrac{k}{m}}`, reason: "La frecuencia angular une el tiempo con el muelle." },
          { tex: String.raw`x_0 = A\,\operatorname{sen}\varphi \quad\text{y}\quad v_0 = A\,\omega\,\cos\varphi`, reason: "Posición y velocidad en t = 0." },
          { tex: String.raw`A = \sqrt{x_0^2 + \left(\dfrac{v_0}{\omega}\right)^2}`, reason: "Se elevan al cuadrado y se suman." },
          { tex: String.raw`v_{max} = A\,\omega \quad\text{y}\quad a_{max} = A\,\omega^2`, reason: "Velocidad máxima en el centro; aceleración máxima en los extremos." },
        ],
      }}
      reto={{
        titulo: "Reto: el primer máximo",
        lead: <>Un muelle sale del centro <strong>hacia arriba</strong>, con amplitud <strong>3 cm</strong> y periodo <strong>4 s</strong>. Coloca el primer máximo.</>,
        caption: "Arrastra el punto; la curva lo sigue.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: colocar el primer máximo de la oscilación" interactive>
            <Ejes e={G} x="t (s)" y="x (cm)" marcas={[1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))}
              marcasY={[-3, -2, -1, 1, 2, 3].map((v) => ({ v, label: String(v).replace("-", "−") }))} />
            {state.t > 0 && <Trazo e={G} f={(t) => state.x * Math.sin((Math.PI * t) / (2 * state.t))} color={color} />}
            <DraggablePoint
              x={ex(G, state.t)} y={ey(G, state.x)} step={30} color={color}
              label={`Primer máximo: ${state.t} segundos y ${state.x} centímetros`}
              onMove={(mx, my) => {
                const t = Math.min(R1.t.max, Math.max(R1.t.min, Math.round((mx - G.x0) / 30) / 2));
                const x = Math.min(R1.x.max, Math.max(R1.x.min, Math.round((G.cy - my) / 30)));
                setState({ t, x, checked: false });
              }}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
