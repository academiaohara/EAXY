"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { AreaEntre, ArrastreY, Curva, Grafica, Punto, Rotulo, Segmento, Vertical } from "../uni-calc/grafica";
import { LEVEL, R2, checkR2 } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 2. Densidad y función de distribución. */

const r = String.raw;
type State = { h: number; checked: boolean };
const INITIAL: State = { h: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.h, R2.min, R2.max, R2.paso) ? { h: s.h, checked: s.checked === true } : INITIAL;
};

const VISTA = { xMin: -0.3, xMax: 2.5, yMin: 0, yMax: 1.25 };
const f = (x: number) => (x >= 0 && x <= 2 ? x / 2 : NaN);
const F = (x: number) => (x <= 0 ? 0 : x >= 2 ? 1 : (x * x) / 4);
const MARCAS_X = [{ v: 1, label: "1" }, { v: 2, label: "2" }];

function AreaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Densidad f(x) = x/2 entre 0 y 2: la probabilidad es el área" vista={VISTA} xMarcas={MARCAS_X} yMarcas={[]} yLabel="f(x)" sinCuadricula>
      {(e) => (
        <>
          {beat === 1 && <AreaEntre e={e} f={f} a={1} b={1.5} opacity={0.35} />}
          {beat >= 2 && <AreaEntre e={e} f={f} a={0} b={2} color={CAL.ok} opacity={0.25} />}
          <Curva e={e} f={f} from={0} to={2} width={3.4} />
          <Segmento e={e} a={[2, 0]} b={[2, 1]} color={CAL.f} width={1.6} dashed />
          <Rotulo e={e} x={0.5} y={0.55} size={20} bold color={CAL.f}>f(x) = x/2</Rotulo>
          {beat === 0 && (
            <>
              <Segmento e={e} a={[1, 0]} b={[1, 0.5]} color={CAL.p} width={3} />
              <Rotulo e={e} x={1.08} y={0.2} size={19} bold anchor="start" color={CAL.p}>línea: área 0</Rotulo>
            </>
          )}
          {beat === 1 && (
            <>
              <Segmento e={e} a={[1, 0]} b={[1, 0.5]} color={CAL.f} dashed />
              <Segmento e={e} a={[1.5, 0]} b={[1.5, 0.75]} color={CAL.f} dashed />
              <Rotulo e={e} x={1.25} y={0.26} size={18} bold color={CAL.f}>0,3125</Rotulo>
            </>
          )}
          {beat >= 2 && <Rotulo e={e} x={1.35} y={0.26} size={21} bold color={CAL.ok}>área total 1</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function ConstanteFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Triángulo de base 2 y altura 2k bajo la recta f(x) = kx" vista={VISTA} xMarcas={MARCAS_X} yMarcas={[]} yLabel="f(x)" sinCuadricula>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={0} b={2} color={beat >= 1 ? CAL.ok : CAL.f} opacity={0.24} />
          <Curva e={e} f={f} from={0} to={2} width={3.4} />
          <Segmento e={e} a={[2, 0]} b={[2, 1]} color={CAL.p} width={3} />
          <Rotulo e={e} x={0.72} y={0.6} size={20} bold color={CAL.f}>f(x) = kx</Rotulo>
          <Rotulo e={e} x={2.06} y={0.5} size={20} bold anchor="start" color={CAL.p}>2k</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={1.35} y={0.26} size={20} bold color={CAL.ok}>2 · 2k / 2 = 1</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function AcumuladaFigure({ beat }: { beat: number }) {
  if (beat >= 2)
    return (
      <Grafica label="La media, 4/3, es el punto de equilibrio del área" vista={VISTA} xMarcas={[{ v: 2, label: "2" }]} yMarcas={[]} yLabel="f(x)" sinCuadricula>
        {(e) => (
          <>
            <AreaEntre e={e} f={f} a={0} b={2} opacity={0.2} />
            <Curva e={e} f={f} from={0} to={2} width={3.4} />
            <Segmento e={e} a={[2, 0]} b={[2, 1]} color={CAL.f} width={1.6} dashed />
            <Vertical e={e} x={4 / 3} color={CAL.p} />
            <Rotulo e={e} x={4 / 3} y={1.08} dx={-8} size={20} bold anchor="end" color={CAL.p}>media ≈ 1,33</Rotulo>
          </>
        )}
      </Grafica>
    );
  return (
    <Grafica label="Función de distribución F(x) = x²/4: sube de 0 a 1 sin saltos" vista={VISTA} xMarcas={MARCAS_X} yMarcas={[{ v: 1, label: "1" }]} yLabel="F(x)" sinCuadricula>
      {(e) => (
        <>
          <Curva e={e} f={F} color={CAL.ok} width={3.4} />
          <Rotulo e={e} x={1.5} y={0.82} size={20} bold anchor="end" color={CAL.ok}>F(x) = x²/4</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0.55, 0.025]} b={[1.75, 0.625]} color={CAL.f} width={2.4} />
              <Punto e={e} x={1} y={0.25} r={6} />
              <Rotulo e={e} x={0.95} y={0.42} size={18} bold anchor="end" color={CAL.f}>pendiente en 1:</Rotulo>
              <Rotulo e={e} x={0.95} y={0.42} dy={22} size={18} bold anchor="end" color={CAL.f}>f(1) = 0,5</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

export default function C02Densidad() {
  const [state, setState] = useNotebookState("est3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.h) : null;
  const recta = (x: number) => (x >= 0 && x <= 2 ? R2.inicio + ((state.h - R2.inicio) * x) / 2 : NaN);
  return (
    <Leccion
      id="est3-02"
      title="Densidad y función de distribución"
      level={LEVEL}
      dudas={C02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La probabilidad es un área",
          eyebrow: "función de densidad",
          figura: (beat) => <AreaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Una variable <strong>continua</strong> toma cualquier valor de un intervalo. Hay infinitos, así que la probabilidad de uno concreto es 0.</p>
              <Formula tex={r`P(X = x) = 0`} />
            </Fragment>,
            <Fragment key="b">
              <p>Lo que tiene probabilidad es un tramo: el <strong>área bajo la densidad</strong>.</p>
              <Formula tex={r`P(a \le X \le b) = \int_a^b f(x)\, dx`} />
              <Note>Como un punto no suma, da igual escribir ≤ que {"<"}.</Note>
            </Fragment>,
            <Fragment key="c">
              <p>Toda densidad cumple dos condiciones: nunca es negativa y su área total vale 1.</p>
              <Note tone="red">f(x) no es una probabilidad. Dice dónde se concentran los valores y puede pasar de 1.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Hallar la constante",
          eyebrow: "el área total vale 1",
          figura: (beat) => <ConstanteFigure beat={beat} />,
          textos: [
            <p key="a">Si la densidad trae una letra, como f(x) = kx entre 0 y 2, la letra se halla con el área total. Aquí es un triángulo de base 2 y altura 2k.</p>,
            <Fragment key="b">
              <p>Se iguala el área a 1 y se despeja:</p>
              <Formula tex={r`\int_0^2 kx\, dx = 2k = 1 \Rightarrow k = \dfrac{1}{2}`} />
              <Note>Mira después que f no sea negativa en ningún punto del intervalo. Si lo es, no hay densidad.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Acumulada y media",
          eyebrow: "acumular el área",
          figura: (beat) => <AcumuladaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>función de distribución</strong> acumula el área desde el principio hasta x:</p>
              <Formula tex={r`F(x) = \int_0^x \dfrac{t}{2}\, dt = \dfrac{x^2}{4}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Al revés, la densidad es la derivada de F: su pendiente en cada punto.</p>
              <Formula tex={r`f(x) = F'(x), \quad P(a \le X \le b) = F(b) - F(a)`} />
            </Fragment>,
            <Fragment key="c">
              <p>La media es como en la discreta, con integral en lugar de suma:</p>
              <Formula tex={r`E(X) = \int_0^2 x \cdot \dfrac{x}{2}\, dx = \dfrac{4}{3} \approx 1{,}33`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se da la densidad en un intervalo, a veces con una constante, y se piden probabilidades y la media.",
        caption: "La varianza sale como en la discreta: la media de los cuadrados menos el cuadrado de la media.",
        steps: [
          { tex: r`\int_{a}^{b} f(x)\, dx = 1`, reason: "Iguala a 1 el área de todo el intervalo y despeja la constante. Comprueba que f no sea negativa." },
          { tex: r`P(c \le X \le d) = \int_c^d f(x)\, dx`, reason: "La probabilidad es el área del tramo que piden." },
          { tex: r`\mu = E(X) = \int_a^b x\, f(x)\, dx`, reason: "Para la media, multiplica por x antes de integrar." },
        ],
      }}
      reto={{
        titulo: "Reto: que sea una densidad",
        lead: "La recta f(x) = kx + 0,25 vale solo entre 0 y 2. Coloca su extremo derecho para que sea una densidad.",
        caption: "Arrastra el punto morado arriba o abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: recta entre 0 y 2 con el extremo derecho que se arrastra"
            interactive
            vista={{ xMin: -0.3, xMax: 2.5, yMin: 0, yMax: 2.2 }}
            xMarcas={MARCAS_X}
            yMarcas={[0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((v) => ({ v, label: String(v).replace(".", ",") }))}
            yLabel="f(x)"
            overlay={(e) => (
              <ArrastreY e={e} x={2} y={state.h} min={R2.min} max={R2.max} paso={R2.paso} color={result?.ok ? CAL.ok : CAL.p} label={`Altura final: ${String(state.h).replace(".", ",")}`} onChange={(h) => setState({ h, checked: false })} />
            )}
          >
            {(e) => (
              <>
                <AreaEntre e={e} f={recta} a={0} b={2} color={result?.ok ? CAL.ok : CAL.f} opacity={0.24} />
                <Segmento e={e} a={[2, 0]} b={[2, state.h]} color={CAL.f} width={1.6} dashed />
                <Curva e={e} f={recta} from={0} to={2} width={3.4} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
