"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "./plano";
import { Linea } from "./matriz";
import { Leccion, PlanoUnidad, enRejilla } from "./hojas";
import { E01_DOUBTS } from "./tema5-dudas";
import { AR1, R1, checkR1 } from "./tema5";
import { aplicar } from "./tema4";

/** Álgebra Lineal · Tema 5 · 1. Valores y vectores propios: definición, subespacio propio y lectura geométrica. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R1.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: enRejilla(s.p, R1.min, R1.max) ? s.p : R1.p, checked: s.checked === true };
};

/** T(x; y) = (2y; x + y): (1; 1) se estira al doble; (1; 0) cambia de dirección. */
function DefinicionFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="T(x; y) = (2y; x + y) lleva u = (1; 1) a (2; 2), en su misma recta, y w = (1; 0) a (0; 1), en otra" centro={[0.8, 0.9]} alto={3.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.muted} dashed width={1.4} />
          <Vector e={e} b={[2, 2]} color={CAL.ok} dashed />
          <Vector e={e} b={[1, 1]} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={1} y={1} dx={10} dy={14} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={2} y={2} dx={12} dy={10} color={CAL.ok} anchor="start">T(u) = 2u</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[1, 0]} color={CAL.g} width={2.8} />
              <Vector e={e} b={[0, 1]} color={CAL.bad} dashed />
              <Rotulo e={e} x={1} y={0} dx={8} dy={-8} color={CAL.g} anchor="start">w</Rotulo>
              <Rotulo e={e} x={0} y={1} dx={-22} dy={4} color={CAL.bad} anchor="end">T(w)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function SubespacioFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Los subespacios propios de T son dos rectas: S(2), generada por (1; 1), y S(−1), generada por (−2; 1)" centro={[0, 0.3]} alto={4.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} />
          <Vector e={e} b={[1, 1]} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={2} y={2} dx={12} dy={8} color={CAL.f} anchor="start">S(2): x − y = 0</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={2} c={0} color={CAL.g} />
              <Vector e={e} b={[-2, 1]} color={CAL.g} width={2.8} />
              <Rotulo e={e} x={-2} y={1} dx={20} dy={-22} color={CAL.g}>S(−1): x + 2y = 0</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

/** Simetría respecto de y = x: los vectores del eje no cambian y los perpendiculares cambian de signo. */
function SimetriaFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Simetría respecto de la recta y = x: valor propio 1 en el eje y −1 en la perpendicular" centro={[0, 0]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} />
          <Rotulo e={e} x={1.5} y={1.5} dx={12} dy={10} color={CAL.f} anchor="start">eje; λ = 1</Rotulo>
          <Vector e={e} b={[1, 1]} color={CAL.f} width={2.8} />
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={1} c={0} color={CAL.muted} dashed width={1.4} />
              <Vector e={e} b={[-1, 1]} color={CAL.g} width={2.8} />
              <Vector e={e} b={[1, -1]} color={CAL.bad} dashed width={2.8} />
              <Rotulo e={e} x={-1} y={1} dx={2} dy={-14} color={CAL.g} anchor="start">v</Rotulo>
              <Rotulo e={e} x={1} y={-1} dx={14} dy={2} color={CAL.bad} anchor="start">T(v) = −v; λ = −1</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ p, solved, onChange }: { p: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const tp = aplicar(AR1, p);
  return (
    <PlanoUnidad
      label="Reto: mover v hasta que T(v) sea −v"
      centro={[0, 0.8]}
      alto={7.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={316} y={236} w={150} lines={[`v = (${p[0]}; ${p[1]})`, `T(v) = (${tp[0]}; ${tp[1]})`].map((s) => s.replace(/-/g, "−"))} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={p[1]} b={-p[0]} c={0} color={CAL.muted} dashed width={1.4} />
          {(tp[0] !== 0 || tp[1] !== 0) && <Vector e={e} b={tp} color={CAL.g} dashed />}
          {(p[0] !== 0 || p[1] !== 0) && <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} width={2.8} />}
          <ArrastreRejilla e={e} z={p} label={`Vector v: (${p[0]}; ${p[1]})`} min={R1.min} max={R1.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E01Propios() {
  const [state, setState] = useNotebookState("alg5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.p) : null;
  return (
    <Leccion
      id="alg5-01"
      title="Valores y vectores propios"
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Vectores que no cambian de recta",
          eyebrow: "la idea y la definición",
          textos: [
            <>
              <p>
                En un endomorfismo T de V, un vector <strong>no nulo</strong> v es un <strong>vector propio</strong> si su imagen es un múltiplo de él. Ese número λ es su <strong>valor propio</strong>.
              </p>
              <Formula tex={String.raw`T(v) = \lambda v,\qquad v \ne 0`} />
            </>,
            <>
              <p>Los demás vectores cambian de recta al aplicar T: no son propios.</p>
              <Note tone="blue">También se llaman autovalores y autovectores.</Note>
            </>,
          ],
          figura: (beat) => <DefinicionFigure beat={beat} />,
        },
        {
          titulo: "El subespacio propio",
          eyebrow: "todos los vectores de un mismo valor",
          textos: [
            <>
              <p>
                Los vectores propios de un valor λ, junto con el 0, forman un subespacio: el <strong>subespacio propio</strong> S(λ).
              </p>
              <Formula tex={String.raw`S(\lambda) = \{v \in V : T(v) = \lambda v\}`} />
              <Formula tex={String.raw`S(\lambda) = \ker(A - \lambda I)`} />
            </>,
            <>
              <p>Si u y v están en S(λ), cualquier combinación suya también: T la multiplica por el mismo λ.</p>
              <Note tone="blue">Si u y v tienen valores propios distintos, u + v ya no es vector propio.</Note>
            </>,
          ],
          figura: (beat) => <SubespacioFigure beat={beat} />,
        },
        {
          titulo: "Lo que dice cada valor propio",
          eyebrow: "leerlo en el dibujo",
          textos: [
            <p key="a">Si λ es mayor que 1, el vector se estira; si está entre 0 y 1, se encoge. Con λ = 1 queda fijo.</p>,
            <>
              <p>Con λ negativo cambia de sentido. Con λ = 0 va al vector nulo, así que S(0) es el núcleo:</p>
              <Formula tex={String.raw`S(0) = \ker T`} />
              <Note tone="blue">0 es valor propio justo cuando T no es inyectiva, es decir, cuando det A = 0.</Note>
            </>,
          ],
          figura: (beat) => <SimetriaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿es vector propio?",
        lead: (
          <>
            Con <M tex="A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}" />, ¿son vectores propios <M tex="u = (1,1,1)" />, <M tex="v = (1,0,-1)" /> y <M tex="u + v" />?
          </>
        ),
        caption: "Se multiplica A por el vector y se mira si sale un múltiplo.",
        steps: [
          { tex: String.raw`Au = (0, 0, 0) = 0 \cdot u`, reason: "Es un múltiplo de u: vector propio de valor propio 0. Además, está en el núcleo." },
          { tex: String.raw`Av = (3, 0, -3) = 3v`, reason: "Todas las componentes quedan multiplicadas por 3: vector propio de valor propio 3." },
          { tex: String.raw`A(u + v) = 0 \cdot u + 3v = (3, 0, -3)`, reason: "Usamos la linealidad con los dos resultados anteriores." },
          { tex: String.raw`(3, 0, -3) \ne \lambda\,(2, 1, 0)`, reason: "No es un múltiplo de u + v = (2, 1, 0): la suma de propios de valores distintos no es vector propio." },
        ],
      }}
      reto={{
        titulo: "Reto: un vector que cambia de sentido",
        lead: "T(x, y) = (2y, x + y). Mueve v hasta que T(v) = −v, es decir, un vector propio de valor propio −1.",
        caption: "La flecha discontinua es T(v). La recta gris es la de v: en un vector propio, T(v) cae sobre ella.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure p={state.p} solved={result?.ok === true} onChange={(p) => setState({ p, checked: false })} />,
      }}
    />
  );
}
