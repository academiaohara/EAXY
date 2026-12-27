"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, n } from "../uni-calc/dibujo";
import { AreaEntre, ArrastreY, Curva, Grafica, Horizontal, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { MYT } from "./dibujo";
import { A04_DOUBTS } from "./tema1-dudas";
import { LEVEL, R4, checkR4 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 4. Integrar el movimiento cuando se conoce a(t), a(v), a(x) o v(x). */

type State = { v2: number; v4: number; checked: boolean };
const INITIAL: State = { ...R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    v2: enRango(s.v2, R4.min, R4.max, R4.step) ? s.v2 : R4.initial.v2,
    v4: enRango(s.v4, R4.min, R4.max, R4.step) ? s.v4 : R4.initial.v4,
    checked: s.checked === true,
  };
};

function AreaFigure({ beat }: { beat: number }) {
  const a = (t: number) => 0.8 + 0.5 * t;
  return (
    <Grafica label="El área bajo la aceleración entre dos instantes es el cambio de velocidad" vista={{ xMin: -0.4, xMax: 5, yMin: -0.5, yMax: 3.8 }} xLabel="t" yLabel="a" xMarcas={[{ v: 1, label: "t₀" }, { v: 4, label: "t" }]} yMarcas={[]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <AreaEntre e={e} f={a} a={1} b={4} color={CAL.f} />
              <Rotulo e={e} x={2.6} y={0.9} size={19} bold color={CAL.f}>v − v₀</Rotulo>
            </>
          )}
          <Curva e={e} f={a} color={MYT.a} from={0} />
          <Rotulo e={e} x={4.3} y={3.2} size={19} bold color={MYT.a}>a(t)</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function VelocidadFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Con a = −kv la velocidad cae de forma exponencial y la posición tiende a un límite" vista={{ xMin: -0.4, xMax: 5, yMin: -0.3, yMax: 3.4 }} xLabel="t" yLabel="" xMarcas={[]} yMarcas={[{ v: 2.6, label: "v₀" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => 2.6 * Math.exp(-t)} color={MYT.v} from={0} />
          <Rotulo e={e} x={0.75} y={1.9} anchor="start" size={19} bold color={MYT.v}>v(t)</Rotulo>
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={1.8} color={CAL.muted} />
              <Curva e={e} f={(t) => 1.8 * (1 - Math.exp(-t))} color={CAL.p} from={0} />
              <Rotulo e={e} x={4} y={1.8} dy={-10} size={18} color={CAL.muted}>v₀/k</Rotulo>
              <Rotulo e={e} x={3.2} y={1.35} size={19} bold color={CAL.p}>x(t)</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function PosicionFigure({ beat }: { beat: number }) {
  return beat === 0 ? (
    <Grafica label="Velocidad en función de la posición: v = p − qx, que se anula en x = p/q" vista={{ xMin: -0.4, xMax: 5, yMin: -0.4, yMax: 3.6 }} xLabel="x" yLabel="v" xMarcas={[{ v: 4, label: "p/q" }]} yMarcas={[{ v: 3, label: "p" }]}>
      {(e) => (
        <>
          <Segmento e={e} a={[0, 3]} b={[4, 0]} color={MYT.v} width={2.8} />
          <Rotulo e={e} x={2.2} y={1.9} anchor="start" size={19} bold color={MYT.v}>v = p − qx</Rotulo>
        </>
      )}
    </Grafica>
  ) : (
    <Grafica label="Posición en función del tiempo: tiende a p/q sin llegar" vista={{ xMin: -0.4, xMax: 5, yMin: -0.4, yMax: 3.6 }} xLabel="t" yLabel="x" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Horizontal e={e} y={3} color={CAL.muted} />
          <Rotulo e={e} x={1} y={3} dy={-10} size={18} color={CAL.muted}>p/q</Rotulo>
          <Curva e={e} f={(t) => 3 * (1 - Math.exp(-0.9 * t))} color={CAL.p} from={0} />
          <Rotulo e={e} x={2.1} y={1.9} anchor="start" size={19} bold color={CAL.p}>x(t)</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ v2, v4, solved, onChange }: { v2: number; v4: number; solved: boolean; onChange: (v2: number, v4: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica label="Reto: construir la gráfica de la velocidad a partir de la de la aceleración" vista={{ xMin: -0.4, xMax: 5, yMin: -1.7, yMax: 6.6 }} xLabel="t (s)" yLabel="" interactive>
      {(e) => (
        <>
          <AreaEntre e={e} f={() => R4.a1} a={0} b={2} color={MYT.a} />
          <AreaEntre e={e} f={() => R4.a2} a={2} b={4} color={MYT.a} />
          <Segmento e={e} a={[0, R4.a1]} b={[2, R4.a1]} color={MYT.a} width={2.6} />
          <Segmento e={e} a={[2, R4.a2]} b={[4, R4.a2]} color={MYT.a} width={2.6} />
          <Rotulo e={e} x={3} y={-0.55} dy={5} size={18} bold color={MYT.a}>a</Rotulo>
          <Segmento e={e} a={[0, R4.v0]} b={[2, v2]} color={color} width={2.8} />
          <Segmento e={e} a={[2, v2]} b={[4, v4]} color={color} width={2.8} />
          <Punto e={e} x={0} y={R4.v0} color={color} />
          <Rotulo e={e} x={4} y={v4} dx={16} dy={5} anchor="start" size={18} bold color={color}>v</Rotulo>
          <ArrastreY e={e} x={2} y={v2} label={`Velocidad en t = 2 s: ${n(v2)}`} min={R4.min} max={R4.max} paso={R4.step} color={color} onChange={(v) => onChange(v, v4)} />
          <ArrastreY e={e} x={4} y={v4} label={`Velocidad en t = 4 s: ${n(v4)}`} min={R4.min} max={R4.max} paso={R4.step} color={color} onChange={(v) => onChange(v2, v)} />
        </>
      )}
    </Grafica>
  );
}

export default function A04Integrar() {
  const [state, setState] = useNotebookState("myt1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.v2, state.v4) : null;
  return (
    <Leccion
      id="myt1-04"
      title="De la aceleración a la posición"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Aceleración en función del tiempo",
          eyebrow: "se integra dos veces",
          textos: [
            <>
              <p>Si se conoce a(t), la definición de aceleración se escribe con diferenciales y se integra:</p>
              <Formula tex={String.raw`a = \frac{dv}{dt} \;\Rightarrow\; dv = a\,dt`} />
            </>,
            <>
              <Formula tex={String.raw`v = v_0 + \int_{t_0}^{t} a\,dt \qquad x = x_0 + \int_{t_0}^{t} v\,dt`} />
              <p>El área bajo a(t) es el cambio de velocidad, y el área bajo v(t), el cambio de posición.</p>
              <Note tone="blue">En el plano se integra cada componente por separado, con sus propias condiciones iniciales.</Note>
            </>,
          ],
          figura: (beat) => <AreaFigure beat={beat} />,
        },
        {
          titulo: "Aceleración en función de la velocidad",
          eyebrow: "se separan las variables",
          textos: [
            <>
              <p>Con <M tex="a = -kv" />, por ejemplo, no se puede integrar directamente: v no se conoce como función de t. Se deja <strong>toda la v a un lado y el t al otro</strong>:</p>
              <Formula tex={String.raw`\frac{dv}{dt} = -kv \;\Rightarrow\; \int_{v_0}^{v} \frac{dv}{v} = -k\int_0^t dt`} />
              <Formula tex={String.raw`v = v_0\,e^{-kt}`} />
            </>,
            <>
              <p>Con v(t) conocida, otra integral da la posición:</p>
              <Formula tex={String.raw`x = \int_0^t v_0\,e^{-kt}\,dt = \frac{v_0}{k}\left(1 - e^{-kt}\right)`} />
            </>,
          ],
          figura: (beat) => <VelocidadFigure beat={beat} />,
        },
        {
          titulo: "Cuando el dato depende de la posición",
          eyebrow: "v(x) o a(x)",
          textos: [
            <>
              <p>Si se da <strong>v(x)</strong>, se separan x y t. Con <M tex="v = p - qx" />:</p>
              <Formula tex={String.raw`\frac{dx}{dt} = p - qx \;\Rightarrow\; \int_0^x \frac{dx}{p - qx} = \int_0^t dt`} />
            </>,
            <>
              <Formula tex={String.raw`x = \frac{p}{q}\left(1 - e^{-qt}\right)`} />
              <p>Si se da <strong>a(x)</strong>, se quita el tiempo con la regla de la cadena:</p>
              <Formula tex={String.raw`a = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx} \;\Rightarrow\; v\,dv = a\,dx`} />
              <Note tone="blue">Sobre una trayectoria curva es lo mismo, con el arco s y la aceleración tangencial.</Note>
            </>,
          ],
          figura: (beat) => <PosicionFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: elegir la integral",
        lead: <>Se da una relación entre a, v, x y t, y se pide la ecuación horaria <M tex="x(t)" />.</>,
        caption: "Lo que decide el camino es de qué variable depende el dato.",
        steps: [
          { tex: String.raw`a(t):\quad dv = a\,dt`, reason: "Depende del tiempo: integral directa, y otra más para la posición." },
          { tex: String.raw`a(v):\quad \frac{dv}{a(v)} = dt`, reason: "Depende de la velocidad: se separan v y t." },
          { tex: String.raw`a(x):\quad v\,dv = a\,dx`, reason: "Depende de la posición: se usa a = v dv/dx y sale v(x)." },
          { tex: String.raw`v(x):\quad \frac{dx}{v(x)} = dt`, reason: "Último paso si se tiene v(x): se separan x y t." },
          { tex: String.raw`\int_{x_0}^{x},\quad \int_{0}^{t}`, reason: "Los límites inferiores son las condiciones iniciales: así no hace falta la constante de integración." },
        ],
      }}
      reto={{
        titulo: "Reto: de a(t) a v(t)",
        lead: <>La partícula parte con 1 m/s. Su aceleración, en naranja, vale 2 m/s² durante dos segundos y −1 m/s² durante los dos siguientes. Construye la gráfica de su velocidad.</>,
        caption: "Arrastra los puntos de t = 2 s y t = 4 s. Las dos gráficas comparten la escala vertical.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v2={state.v2} v4={state.v4} solved={result?.ok === true} onChange={(v2, v4) => setState({ v2, v4, checked: false })} />,
      }}
    />
  );
}
