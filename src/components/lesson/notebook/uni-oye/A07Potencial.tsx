"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { OYE } from "./capas";
import { LEVEL, R7, areaR7, campoR7, campoUniforme, checkR7 } from "./tema1";
import { A07_DOUBTS } from "./tema1-dudas";

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R7.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R7.min, R7.max, R7.paso) ? s.x! : INITIAL.x, checked: s.checked === true };
};

const VISTA = { xMin: -0.3, xMax: 6, yMin: -0.04, yMax: 0.32 };
const E = (r: number) => campoUniforme(r);

function AreaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La diferencia de potencial es el área bajo el campo" vista={VISTA} xLabel="r" yLabel="E" xMarcas={[{ v: 3, label: "A" }, { v: 5, label: "B" }]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          {beat >= 1 && <AreaEntre e={e} f={E} a={3} b={5} color={CAL.f} />}
          <Curva e={e} f={E} from={0} to={6} color={OYE.E} width={3.5} />
          {beat >= 1 && <Rotulo e={e} x={4} y={0.16} size={19} bold color={CAL.f}>área = V_A − V_B</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function TramosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Dos regiones: se integra de fuera hacia dentro" vista={VISTA} xLabel="r" yLabel="E" xMarcas={[{ v: 0.8, label: "A" }, { v: 2, label: "R" }, { v: 5, label: "B" }]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <AreaEntre e={e} f={E} a={2} b={5} color={CAL.f} />
          {beat >= 1 && <AreaEntre e={e} f={E} a={0.8} b={2} color={CAL.g} />}
          <Curva e={e} f={E} from={0} to={6} color={OYE.E} width={3.5} />
          <Rotulo e={e} x={3.6} y={0.15} size={19} bold color={CAL.f}>fuera</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={1.2} y={0.27} size={19} bold color={CAL.g}>dentro</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

const VE = (r: number) => (r <= 2 ? (3 * 4 - r * r) / 16 : 1 / r);
function VFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Potencial de una esfera uniforme: continuo en la superficie" vista={{ xMin: -0.3, xMax: 6, yMin: -0.1, yMax: 0.9 }} xLabel="r" yLabel="V" xMarcas={[{ v: 2, label: "R" }]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <Segmento e={e} a={[2, 0]} b={[2, 0.5]} color={CAL.muted} dashed />
          <Curva e={e} f={VE} from={2} to={6} color={CAL.f} width={3.5} />
          {beat >= 1 && <Curva e={e} f={VE} from={0} to={2} color={CAL.g} width={3.5} />}
          <Rotulo e={e} x={4} y={0.38} size={19} bold color={CAL.f}>Q/(4πε₀ r)</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={1.9} y={0.8} size={19} bold color={CAL.g}>empalma en R</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

export default function A07Potencial() {
  const [state, setState] = useNotebookState("oye1-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.x) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye1-07"
      title="De E a V por tramos"
      level={LEVEL}
      dudas={A07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "V es el área bajo E",
          eyebrow: "integrar el campo",
          textos: [
            <Fragment key={0}>
              <p>Al avanzar en el sentido del campo, el potencial baja.</p>
              <Formula tex={String.raw`\vec E = -\nabla V`} />
            </Fragment>,
            <Fragment key={1}>
              <p>La diferencia entre dos puntos es la integral de E, es decir, el área bajo su gráfica:</p>
              <Formula tex={String.raw`V_A - V_B = \int_A^B E\,dr`} />
            </Fragment>,
          ],
          figura: (beat) => <AreaFigure beat={beat} />,
        },
        {
          titulo: "Si E cambia de fórmula",
          eyebrow: "una integral por región",
          textos: [
            <p key={0}>El camino se parte en las fronteras: primero el tramo de una región.</p>,
            <p key={1}>Después el de la otra, cada uno con su propia expresión de E. Se suman.</p>,
          ],
          figura: (beat) => <TramosFigure beat={beat} />,
        },
        {
          titulo: "V no da saltos",
          eyebrow: "continuidad",
          textos: [
            <Fragment key={0}>
              <p>Si la carga está acotada, se toma V = 0 muy lejos y se integra desde fuera.</p>
              <Formula tex={String.raw`V(r) = \int_r^{\infty} E\,dr`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Dentro se parte del valor de la superficie y se añade lo que falta.</p>
              <Note tone="red">No pongas V = 0 en el centro por tu cuenta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el potencial desde el campo",
        lead: <>Se conoce E en cada región (o se saca con Gauss) y se pide V en un punto o una diferencia de potencial.</>,
        caption: "En hilos, cilindros y láminas infinitas solo tienen sentido las diferencias.",
        steps: [
          { tex: String.raw`V_A - V_B = \int_A^B E\,dr`, reason: "Con E de cada región; se parte en cada frontera." },
          { tex: String.raw`V(b) = \int_b^{\infty} E\,dr`, reason: "Valor en la superficie exterior, si se anula lejos." },
          { tex: String.raw`V(r) = V(b) + \int_r^b E\,dr`, reason: "Hacia dentro, empalmando." },
        ],
      }}
      reto={{
        titulo: "Reto: dónde está B",
        lead: <>E crece hasta valer 2 en x = 2 y luego se mantiene. Lleva B hasta que <strong>V_O − V_B = 6</strong>.</>,
        caption: "Arrastra B; el área sombreada es la diferencia de potencial.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: punto B con la diferencia de potencial pedida"
            interactive
            vista={{ xMin: -0.4, xMax: 5.6, yMin: -0.4, yMax: 3.4 }}
            xLabel="x"
            yLabel="E"
            xMarcas={[1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) }))}
            yMarcas={[1, 2].map((v) => ({ v, label: String(v) }))}
            overlay={(e) => (
              <>
                <ArrastreX e={e} x={state.x} f={campoR7} min={R7.min} max={R7.max} paso={R7.paso} color={color} label={`Punto B en x ${String(state.x).replace(".", ",")}`} onChange={(x) => setState({ x, checked: false })} />
                <Lectura x={250} y={24} w={190} lines={[result?.ok ? `área = ${String(areaR7(state.x)).replace(".", ",")}` : "área = ?"]} tone={result?.ok ? "ok" : "neutral"} />
              </>
            )}
          >
            {(e) => (
              <>
                <AreaEntre e={e} f={campoR7} a={0} b={state.x} color={color} />
                <Curva e={e} f={campoR7} from={0} to={5.4} color={OYE.E} width={3.5} />
                <Rotulo e={e} x={state.x} y={campoR7(state.x)} dy={-14} size={19} bold color={color}>B</Rotulo>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
