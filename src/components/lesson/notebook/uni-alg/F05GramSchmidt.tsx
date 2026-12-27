"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Rotulo, Segmento } from "../uni-calc/grafica";
import { AnguloRecto, ArrastreRejilla, Vector, type Cx } from "./plano";
import { Linea } from "./matriz";
import { Leccion, PlanoUnidad, enRango } from "./hojas";
import { F05_DOUBTS } from "./tema6-dudas";
import { LEVEL, R5, checkR5, escalar, multiploR5, pieR5, restoR5 } from "./tema6";

/** Álgebra Lineal · Tema 6 · 5. Ortogonalidad, bases ortonormales y método de Gram-Schmidt. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: R5.k, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: enRango(s.k, R5.min, R5.max, R5.paso) ? s.k : R5.k, checked: s.checked === true };
};

function OrtogonalFigure({ beat }: { beat: number }) {
  const [u, v]: [Cx, Cx] = [[2, 1], [-1, 2]];
  return (
    <PlanoUnidad label="u = (2; 1) y v = (−1; 2) son ortogonales con el producto usual; la suma cumple el teorema de Pitágoras" centro={[0.6, 1.4]} alto={4} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <AnguloRecto e={e} u={u} v={v} />
          <Vector e={e} b={u} color={CAL.f} width={2.8} />
          <Vector e={e} b={v} color={CAL.g} width={2.8} />
          <Rotulo e={e} x={2} y={1} dx={12} dy={8} color={CAL.f} anchor="start" size={16}>u</Rotulo>
          <Rotulo e={e} x={-1} y={2} dx={-12} dy={-2} color={CAL.g} anchor="end" size={16}>v</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={u} b={[1, 3]} color={CAL.g} dashed />
              <Vector e={e} b={[1, 3]} color={CAL.p} width={2.4} />
              <Rotulo e={e} x={1} y={3} dx={14} dy={6} color={CAL.p} anchor="start" size={16}>u + v</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

/** Base ortonormal u₁ = (0,8; 0,6), u₂ = (−0,6; 0,8): (1; 2) tiene coordenadas 2 y 1. */
function OrtonormalFigure({ beat }: { beat: number }) {
  const u1: Cx = [0.8, 0.6];
  const u2: Cx = [-0.6, 0.8];
  return (
    <PlanoUnidad label="En la base ortonormal u₁ = (0,8; 0,6), u₂ = (−0,6; 0,8), el vector v = (1; 2) tiene coordenadas 2 y 1" centro={[0.6, 0.9]} alto={3} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[1.6, 1.2]} color={CAL.f} dashed width={1.8} />
              <Segmento e={e} a={[1.6, 1.2]} b={[1, 2]} color={CAL.g} dashed />
              <Vector e={e} b={[1, 2]} color={CAL.p} width={2.8} />
              <Rotulo e={e} x={1} y={2} dx={14} dy={2} color={CAL.p} anchor="start" size={16}>v = 2u₁ + u₂</Rotulo>
            </>
          )}
          <AnguloRecto e={e} u={u1} v={u2} />
          <Vector e={e} b={u1} color={CAL.f} width={3.2} />
          <Vector e={e} b={u2} color={CAL.g} width={3.2} />
          <Rotulo e={e} x={0.8} y={0.6} dx={6} dy={20} color={CAL.f} anchor="start" size={16}>u₁</Rotulo>
          <Rotulo e={e} x={-0.6} y={0.8} dx={-10} dy={0} color={CAL.g} anchor="end" size={16}>u₂</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

/** v₁ = (3; 1), v₂ = (2; 4): se quita (3; 1) y queda u₂ = (−1; 3). */
function GramSchmidtFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Gram-Schmidt en el plano: a v₂ = (2; 4) se le quita su parte en la dirección de u₁ = (3; 1) y queda u₂ = (−1; 3), ortogonal a u₁" centro={[1.2, 1.9]} alto={5.2} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Vector e={e} b={[3, 1]} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={3} y={1} dx={12} dy={8} color={CAL.f} anchor="start" size={16}>u₁ = v₁</Rotulo>
          <Vector e={e} b={[2, 4]} color={CAL.p} width={2.8} />
          <Rotulo e={e} x={2} y={4} dx={12} dy={2} color={CAL.p} anchor="start" size={16}>v₂</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[3, 1]} b={[2, 4]} color={CAL.muted} dashed />
              <AnguloRecto e={e} u={[3, 1]} v={[-1, 3]} />
              <Vector e={e} b={[-1, 3]} color={CAL.ok} width={2.8} />
              <Rotulo e={e} x={-1} y={3} dx={-10} dy={-4} color={CAL.ok} anchor="end" size={16}>u₂</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const p = pieR5(k);
  const w = restoR5(k);
  return (
    <PlanoUnidad
      label="Reto: elegir cuánto se resta de v₂ para que u₂ sea ortogonal a u₁"
      centro={[1.4, 1.5]}
      alto={6.8}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => <Lectura x={326} y={236} w={142} lines={[`k = ${n(k)}`, `u₂ = (${n(w[0])}; ${n(w[1])})`, `u₁ · u₂ = ${n(escalar(w, R5.v1))}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={1} b={-2} c={0} color={CAL.muted} dashed width={1.3} />
          <Vector e={e} b={R5.v2} color={CAL.p} width={2.4} />
          <Rotulo e={e} x={3} y={4} dx={12} dy={2} color={CAL.p} anchor="start" size={16}>v₂</Rotulo>
          <Segmento e={e} a={p} b={R5.v2} color={solved ? CAL.ok : CAL.muted} dashed />
          {solved && <AnguloRecto e={e} u={R5.v1} v={w} />}
          <Vector e={e} b={R5.v1} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={1.4} y={0.7} dx={6} dy={20} color={CAL.f} size={16}>u₁</Rotulo>
          <Vector e={e} b={w} color={solved ? CAL.ok : CAL.g} width={2.8} />
          <Rotulo e={e} x={w[0]} y={w[1]} dx={-12} dy={k === 0 ? 14 : 0} color={solved ? CAL.ok : CAL.g} anchor="end" size={16}>u₂</Rotulo>
          <ArrastreRejilla e={e} z={p} label={`Punto k · u₁, con k = ${n(k)}`} color={solved ? CAL.ok : CAL.f} onChange={(z) => multiploR5(z) !== k && onChange(multiploR5(z))} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F05GramSchmidt() {
  const [state, setState] = useNotebookState("alg6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.k) : null;
  return (
    <Leccion
      id="alg6-05"
      title="Ortogonalidad y Gram-Schmidt"
      level={LEVEL}
      dudas={F05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Vectores ortogonales",
          eyebrow: "producto escalar cero",
          textos: [
            <>
              <p>
                Dos vectores son <strong>ortogonales</strong> si su producto escalar es 0. Depende del producto: con otro distinto pueden dejar de serlo.
              </p>
              <Formula tex={String.raw`u \perp v \Leftrightarrow u \cdot v = 0`} />
            </>,
            <>
              <p>Si u y v son ortogonales se cumple el teorema de Pitágoras:</p>
              <Formula tex={String.raw`\lVert u + v \rVert^2 = \lVert u \rVert^2 + \lVert v \rVert^2`} />
              <Note tone="blue">Varios vectores no nulos ortogonales dos a dos son siempre independientes.</Note>
            </>,
          ],
          figura: (beat) => <OrtogonalFigure beat={beat} />,
        },
        {
          titulo: "Bases ortogonales y ortonormales",
          eyebrow: "donde todo se calcula fácil",
          textos: [
            <>
              <p>
                En una base <strong>ortogonal</strong>, la matriz de Gram es diagonal. Si además los vectores son unitarios, la base es <strong>ortonormal</strong> y G es la identidad.
              </p>
              <Formula tex={String.raw`u_i \cdot u_j = 0\ (i \ne j),\qquad u_i \cdot u_i = 1`} />
            </>,
            <>
              <p>En una base ortonormal, las coordenadas de v son productos escalares y no hay que resolver un sistema:</p>
              <Formula tex={String.raw`v = (v \cdot u_1)u_1 + \dots + (v \cdot u_n)u_n`} />
              <Note tone="blue">En esas coordenadas, el producto escalar se calcula como el usual.</Note>
            </>,
          ],
          figura: (beat) => <OrtonormalFigure beat={beat} />,
        },
        {
          titulo: "Método de Gram-Schmidt",
          eyebrow: "de una base cualquiera a una ortogonal",
          textos: [
            <>
              <p>Se empieza con u₁ = v₁. A cada vector siguiente se le quita su parte en la dirección de los que ya están:</p>
              <Formula tex={String.raw`u_2 = v_2 - \frac{v_2 \cdot u_1}{u_1 \cdot u_1}\,u_1`} />
            </>,
            <>
              <Formula tex={String.raw`u_3 = v_3 - \frac{v_3 \cdot u_1}{u_1 \cdot u_1}\,u_1 - \frac{v_3 \cdot u_2}{u_2 \cdot u_2}\,u_2`} />
              <p>Al final, para que sea ortonormal, se divide cada vector entre su norma.</p>
              <Note tone="blue">Un vector se puede cambiar por un múltiplo suyo antes de seguir: así se evitan fracciones.</Note>
            </>,
          ],
          figura: (beat) => <GramSchmidtFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Gram-Schmidt en ℝ³",
        lead: (
          <>
            Con el producto usual, halla una base ortogonal desde <M tex="v_1 = (1, 1, 1)" />, <M tex="v_2 = (1, -1, 1)" /> y <M tex="v_3 = (1, 1, -1)" />.
          </>
        ),
        caption: "Con otro producto los pasos son los mismos, pero cada producto escalar se hace con G.",
        steps: [
          { tex: String.raw`u_1 = v_1 = (1, 1, 1),\quad u_1 \cdot u_1 = 3`, reason: "El primero se queda igual." },
          { tex: String.raw`v_2 - \frac{1}{3}u_1 = \left(\frac{2}{3}, -\frac{4}{3}, \frac{2}{3}\right) \to u_2 = (1, -2, 1)`, reason: "v₂ · u₁ = 1. Quitamos esa parte y multiplicamos por 3/2 para no arrastrar fracciones." },
          { tex: String.raw`v_3 \cdot u_1 = 1,\quad v_3 \cdot u_2 = -2,\quad u_2 \cdot u_2 = 6`, reason: "Preparamos los productos del tercero con los dos anteriores." },
          { tex: String.raw`v_3 - \frac{1}{3}u_1 + \frac{1}{3}u_2 = (1, 0, -1) = u_3`, reason: "Quitamos las dos partes. El signo cambia porque v₃ · u₂ es negativo." },
          { tex: String.raw`u_1 \cdot u_2 = 0,\quad u_1 \cdot u_3 = 0,\quad u_2 \cdot u_3 = 0`, reason: "Comprobamos. Para una base ortonormal se dividiría entre √3, √6 y √2." },
        ],
      }}
      reto={{
        titulo: "Reto: el múltiplo que hay que restar",
        lead: "Con el producto usual, u₁ = (2, 1) y v₂ = (3, 4). Mueve el punto sobre la recta de u₁ hasta que u₂ = v₂ − k u₁ sea ortogonal a u₁.",
        caption: "El punto marca k u₁. La línea discontinua que sube hasta v₂ es paralela a u₂.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure k={state.k} solved={result?.ok === true} onChange={(k) => setState({ k, checked: false })} />,
      }}
    />
  );
}
