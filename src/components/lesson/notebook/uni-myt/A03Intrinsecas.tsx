"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { ArrastreY, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Circulo, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, Trayectoria, enRango } from "../uni-alg/hojas";
import { MYT } from "./dibujo";
import { A03_DOUBTS } from "./tema1-dudas";
import { LEVEL, R3, checkR3 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 3. Componentes intrínsecas de la aceleración y radio de curvatura. */

type State = { radio: number; checked: boolean };
const INITIAL: State = { radio: R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { radio: enRango(s.radio, R3.min, R3.max, R3.step) ? s.radio : R3.initial, checked: s.checked === true };
};

/** Parábola y = x²/8 y, en x = 2, tangente (0,894; 0,447) y normal (−0,447; 0,894). */
const curva = (t: number): Cx => [t, (t * t) / 8];
const P: Cx = [2, 0.5];
const U: Cx = [2 / Math.sqrt(5), 1 / Math.sqrt(5)];
const N: Cx = [-1 / Math.sqrt(5), 2 / Math.sqrt(5)];
const punto = (at: number, an: number): Cx => [P[0] + at * U[0] + an * N[0], P[1] + at * U[1] + an * N[1]];

function ComponentesFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La aceleración se descompone en una parte tangente a la trayectoria y otra normal a ella" centro={[2.4, 1.6]} alto={4.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={curva} desde={-1.2} hasta={5} color={CAL.muted} flecha={4.4} />
          <Vector e={e} a={P} b={punto(1.5, 1.7)} color={MYT.a} width={3.2} />
          <Rotulo e={e} x={punto(1.5, 1.7)[0]} y={punto(1.5, 1.7)[1]} dx={10} dy={2} anchor="start" size={19} bold color={MYT.a}>a</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={P} b={punto(1.5, 0)} color={CAL.f} width={2.8} />
              <Rotulo e={e} x={punto(1.5, 0)[0]} y={punto(1.5, 0)[1]} dx={8} dy={20} anchor="start" size={18} bold color={CAL.f}>a_t</Rotulo>
              <Vector e={e} a={P} b={punto(0, 1.7)} color={CAL.ok} width={2.8} />
              <Rotulo e={e} x={punto(0, 1.7)[0]} y={punto(0, 1.7)[1]} dx={-10} dy={0} anchor="end" size={18} bold color={CAL.ok}>a_n</Rotulo>
              <Segmento e={e} a={punto(1.5, 0)} b={punto(1.5, 1.7)} color={CAL.muted} dashed width={1.4} />
              <Segmento e={e} a={punto(0, 1.7)} b={punto(1.5, 1.7)} color={CAL.muted} dashed width={1.4} />
            </>
          )}
          <Punto e={e} x={P[0]} y={P[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

const CASOS = [
  { at: 1.1, texto: "va más deprisa" },
  { at: 0, texto: "rapidez constante" },
  { at: -1.1, texto: "frena" },
] as const;

function SignoFigure({ beat }: { beat: number }) {
  const caso = CASOS[Math.min(beat, 2)]!;
  return (
    <PlanoUnidad
      label="El ángulo entre velocidad y aceleración dice si la partícula va más deprisa, mantiene la rapidez o frena"
      centro={[2.4, 1.6]}
      alto={4.6}
      ejes={["x", "y"]}
      overlay={() => <Lectura x={112} y={22} w={150} lines={[caso.texto]} />}
    >
      {(e) => (
        <>
          <Trayectoria e={e} f={curva} desde={-1.2} hasta={5} color={CAL.muted} flecha={4.6} />
          <Vector e={e} a={P} b={punto(1.9, 0)} color={MYT.v} width={3} />
          <Rotulo e={e} x={punto(1.9, 0)[0]} y={punto(1.9, 0)[1]} dx={4} dy={-10} size={19} bold color={MYT.v}>v</Rotulo>
          <Vector e={e} a={P} b={punto(caso.at, 1.5)} color={MYT.a} width={3} />
          <Rotulo e={e} x={punto(caso.at, 1.5)[0]} y={punto(caso.at, 1.5)[1]} dx={12} dy={0} anchor="start" size={19} bold color={MYT.a}>a</Rotulo>
          <Punto e={e} x={P[0]} y={P[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

/** y = x²/4 en el vértice: radio de curvatura 2. */
function CurvaturaFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La circunferencia que mejor se ajusta a la curva en un punto tiene por radio el radio de curvatura" centro={[0, 1.9]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={(t) => [t, (t * t) / 4]} desde={-3.8} hasta={3.8} color={CAL.f} flecha={3} />
          <Circulo e={e} c={[0, 2]} r={2} color={CAL.ok} />
          <Segmento e={e} a={[0, 2]} b={[Math.SQRT2, 2 - Math.SQRT2]} color={CAL.ok} />
          <Rotulo e={e} x={0.7} y={1.3} dx={8} dy={-6} anchor="start" size={19} bold color={CAL.ok}>ρ</Rotulo>
          <Punto e={e} x={0} y={2} color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Vector e={e} b={[0, 1.2]} color={MYT.a} width={3} />
              <Rotulo e={e} x={0} y={0.7} dx={10} dy={0} anchor="start" size={18} bold color={MYT.a}>a_n</Rotulo>
              <Vector e={e} b={[1.6, 0]} color={MYT.v} width={3} />
              <Rotulo e={e} x={1.6} y={0} dx={0} dy={-9} size={18} bold color={MYT.v}>v</Rotulo>
            </>
          )}
          <Punto e={e} x={0} y={0} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ radio, solved, onChange }: { radio: number; solved: boolean; onChange: (r: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad
      label="Reto: ajustar la circunferencia al radio de curvatura"
      centro={[0.6, 2.6]}
      alto={7.2}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={344} y={24} w={116} lines={[`radio ${n(radio)} m`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Circulo e={e} c={[0, radio]} r={radio} color={color} dashed={!solved} width={2.2} />
          <Vector e={e} b={[R3.v, 0]} color={MYT.v} width={3} />
          <Rotulo e={e} x={3} y={0} dx={4} dy={-10} anchor="start" size={18} bold color={MYT.v}>v</Rotulo>
          <Vector e={e} b={R3.a} color={MYT.a} width={3} />
          <Rotulo e={e} x={2} y={3} dx={8} dy={-4} anchor="start" size={18} bold color={MYT.a}>a</Rotulo>
          <Punto e={e} x={0} y={0} color={CAL.ink} />
          <ArrastreY e={e} x={0} y={radio} label={`Centro de la circunferencia: radio ${n(radio)}`} min={R3.min} max={R3.max} paso={R3.step} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function A03Intrinsecas() {
  const [state, setState] = useNotebookState("myt1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.radio) : null;
  return (
    <Leccion
      id="myt1-03"
      title="Componentes intrínsecas de la aceleración"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Tangencial y normal",
          eyebrow: "dos direcciones que viajan con la partícula",
          textos: [
            <p key="a">En vez de usar los ejes x e y, la aceleración se puede descomponer en la dirección de la <strong>tangente</strong> y en la de la <strong>normal</strong> a la trayectoria.</p>,
            <>
              <p>La componente tangencial cambia el módulo de la velocidad; la normal cambia su dirección:</p>
              <Formula tex={String.raw`a_t = \frac{dv}{dt}`} />
              <Formula tex={String.raw`a_n = \frac{v^2}{\rho}`} />
              <Formula tex={String.raw`a^2 = a_t^2 + a_n^2`} />
              <Note tone="red">En la tangencial se deriva el módulo de la velocidad, no el vector.</Note>
            </>,
          ],
          figura: (beat) => <ComponentesFigure beat={beat} />,
        },
        {
          titulo: "Qué dice el ángulo entre v y a",
          eyebrow: "acelerar, mantener o frenar",
          textos: [
            <p key="a">Si el ángulo es <strong>agudo</strong>, la componente tangencial es positiva: el módulo de la velocidad crece.</p>,
            <p key="b">Si es <strong>recto</strong>, la componente tangencial es nula: la rapidez no cambia, solo la dirección.</p>,
            <>
              <p>Si es <strong>obtuso</strong>, es negativa y la partícula frena. El producto escalar lo recoge todo:</p>
              <Formula tex={String.raw`a_t = \frac{\vec v \cdot \vec a}{v}`} />
            </>,
          ],
          figura: (beat) => <SignoFigure beat={beat} />,
        },
        {
          titulo: "Radio de curvatura",
          eyebrow: "la circunferencia que más se parece a la curva",
          textos: [
            <p key="a">En cada punto hay una circunferencia que se ajusta mejor que ninguna otra a la trayectoria. Su radio, <M tex="\rho" />, es el <strong>radio de curvatura</strong>: pequeño en una curva cerrada e infinito en una recta.</p>,
            <>
              <p>La componente normal apunta a su centro. Conocidas v y la componente normal, se despeja el radio:</p>
              <Formula tex={String.raw`\rho = \frac{v^2}{a_n}`} />
              <Note tone="blue">En una recta la componente normal es nula: toda la aceleración es tangencial.</Note>
            </>,
          ],
          figura: (beat) => <CurvaturaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: componentes y radio de curvatura",
        lead: <>Se conocen los vectores <M tex="\vec v" /> y <M tex="\vec a" /> en un instante y se piden las componentes intrínsecas y el radio de curvatura.</>,
        caption: "Es la cuenta más repetida en las cuestiones de cinemática.",
        steps: [
          { tex: String.raw`v = \sqrt{v_x^2 + v_y^2},\quad a = \sqrt{a_x^2 + a_y^2}`, reason: "Módulos de la velocidad y de la aceleración." },
          { tex: String.raw`a_t = \frac{v_x a_x + v_y a_y}{v}`, reason: "Proyección de la aceleración sobre la velocidad. Da lo mismo que derivar el módulo v(t)." },
          { tex: String.raw`a_n = \sqrt{a^2 - a_t^2}`, reason: "Pitágoras: las dos componentes son perpendiculares." },
          { tex: String.raw`\rho = \frac{v^2}{a_n}`, reason: "Se despeja el radio de curvatura." },
        ],
      }}
      reto={{
        titulo: "Reto: ajusta la circunferencia",
        lead: <>En este instante la partícula tiene <M tex="v = 3" /> m/s y <M tex="\vec a = 2\,\vec{i} + 3\,\vec{j}" /> m/s². Lleva el centro hasta que el radio sea el de curvatura de su trayectoria.</>,
        caption: "Arrastra el centro de la circunferencia. Cada cuadro vale 1 m, 1 m/s o 1 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure radio={state.radio} solved={result?.ok === true} onChange={(radio) => setState({ radio, checked: false })} />,
      }}
    />
  );
}
