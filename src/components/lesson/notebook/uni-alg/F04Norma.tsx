"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, rel } from "../uni-calc/dibujo";
import { Rotulo, Segmento } from "../uni-calc/grafica";
import { Arco, ArrastreRejilla, Circulo, Vector, type Cx } from "./plano";
import { Leccion, PlanoUnidad, enRejilla } from "./hojas";
import { F04_DOUBTS } from "./tema6-dudas";
import { LEVEL, R4, anguloGrados, checkR4, escalar } from "./tema6";

/** Álgebra Lineal · Tema 6 · 4. Norma, ángulo y distancia; Cauchy-Schwarz y la matriz de Gram desde condiciones. */

type State = { v: Cx; checked: boolean };
const INITIAL: State = { v: R4.v, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRejilla(s.v, R4.min, R4.max) ? s.v : R4.v, checked: s.checked === true };
};
const ang = (v: Cx) => Math.atan2(v[1], v[0]);
/** Giro de `a` a `b` por el lado corto, entre −π y π. */
const giroCorto = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** v = (4; 3), de norma 5, y su unitario (0,8; 0,6). */
function NormaFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="v = (4; 3) tiene norma 5; al dividirlo entre 5 queda un vector unitario en la misma dirección" centro={[2, 1.3]} alto={4.6} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Vector e={e} b={[4, 3]} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={2.5} y={1.9} dx={-14} dy={-14} color={CAL.f} anchor="end" size={16}>v; norma 5</Rotulo>
          <Segmento e={e} a={[4, 0]} b={[4, 3]} color={CAL.muted} dashed />
          {beat >= 1 && (
            <>
              <Circulo e={e} r={1} color={CAL.ok} />
              <Vector e={e} b={[0.8, 0.6]} color={CAL.ok} width={3.6} />
              <Rotulo e={e} x={1} y={0.5} dx={16} dy={10} color={CAL.ok} anchor="start" size={16}>(0,8; 0,6)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

/** u = (3; 1), v = (1; 2): u · v = 5 y el ángulo es de 45°. */
function AnguloFigure({ beat }: { beat: number }) {
  const [u, v]: [Cx, Cx] = [[3, 1], [1, 2]];
  return (
    <PlanoUnidad label="El ángulo entre u = (3; 1) y v = (1; 2) es de 45 grados" centro={[1.6, 0.9]} alto={3.6} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Vector e={e} b={u} color={CAL.f} width={2.8} />
          <Vector e={e} b={v} color={CAL.g} width={2.8} />
          <Rotulo e={e} x={3} y={1} dx={4} dy={-12} color={CAL.f} size={16}>u</Rotulo>
          <Rotulo e={e} x={1} y={2} dx={14} dy={2} color={CAL.g} anchor="start" size={16}>v</Rotulo>
          {beat >= 1 && (
            <>
              <Arco e={e} desde={ang(u)} hasta={ang(v)} radio={46} />
              <Rotulo e={e} x={0} y={0} dx={46} dy={-38} color={CAL.p} anchor="start" size={16}>45°</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function DistanciaFigure({ beat }: { beat: number }) {
  const [u, v]: [Cx, Cx] = [[3, 1], [1, 3]];
  return (
    <PlanoUnidad label="La distancia entre u = (3; 1) y v = (1; 3) es la norma de u − v, 2√2" centro={[1.8, 1.4]} alto={4.4} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Vector e={e} b={u} color={CAL.f} width={2.8} />
          <Vector e={e} b={v} color={CAL.g} width={2.8} />
          <Rotulo e={e} x={1.5} y={0.5} dx={8} dy={20} color={CAL.f} size={16}>u</Rotulo>
          <Rotulo e={e} x={0.5} y={1.5} dx={-14} dy={0} color={CAL.g} size={16}>v</Rotulo>
          <Vector e={e} a={v} b={u} color={CAL.p} width={2.4} />
          <Rotulo e={e} x={2} y={2} dx={12} dy={-8} color={CAL.p} anchor="start" size={16}>{beat >= 1 ? "u − v; norma 2√2" : "u − v"}</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ v, solved, onChange }: { v: Cx; solved: boolean; onChange: (v: Cx) => void }) {
  const nulo = v[0] === 0 && v[1] === 0;
  const lineas = [`v · v = ${n(escalar(v, v))}`, nulo ? "sin ángulo" : `ángulo ${rel(anguloGrados(R4.u, v), 1)}°`];
  return (
    <PlanoUnidad
      label="Reto: colocar v con norma raíz de 10 y a 45 grados de u = (1; 2)"
      centro={[0.5, 0.9]}
      alto={5.2}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => <Lectura x={322} y={250} w={146} lines={lineas} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Vector e={e} b={R4.u} color={CAL.f} width={2.8} />
          <Rotulo e={e} x={1} y={2} dx={12} dy={-4} color={CAL.f} anchor="start" size={16}>u</Rotulo>
          {!nulo && <Arco e={e} desde={ang(R4.u)} hasta={ang(R4.u) + giroCorto(ang(R4.u), ang(v))} radio={30} color={CAL.p} />}
          <Vector e={e} b={v} color={solved ? CAL.ok : CAL.p} width={2.8} />
          <ArrastreRejilla e={e} z={v} label={`Vector v: (${v[0]}; ${v[1]})`} min={R4.min} max={R4.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F04Norma() {
  const [state, setState] = useNotebookState("alg6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.v) : null;
  return (
    <Leccion
      id="alg6-04"
      title="Norma, ángulo y distancia"
      level={LEVEL}
      dudas={F04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Norma de un vector",
          eyebrow: "la longitud que da el producto",
          textos: [
            <>
              <p>
                La <strong>norma</strong> es la raíz del cuadrado escalar. Solo es 0 en el vector nulo.
              </p>
              <Formula tex={String.raw`\lVert v \rVert = \sqrt{v \cdot v}`} />
              <p>Al multiplicar un vector por a, su norma se multiplica por el valor absoluto de a.</p>
            </>,
            <>
              <p>
                Un vector es <strong>unitario</strong> si su norma es 1. Para conseguirlo se divide entre la norma:
              </p>
              <Formula tex={String.raw`\frac{v}{\lVert v \rVert}`} />
              <Note tone="blue">Con un producto que no es el usual, v · v se calcula con la matriz de Gram.</Note>
            </>,
          ],
          figura: (beat) => <NormaFigure beat={beat} />,
        },
        {
          titulo: "Ángulo entre dos vectores",
          eyebrow: "y la desigualdad que lo permite",
          textos: [
            <>
              <p>
                <strong>Desigualdad de Cauchy-Schwarz</strong>: en valor absoluto, el producto escalar nunca pasa del producto de las normas.
              </p>
              <Formula tex={String.raw`|u \cdot v| \le \lVert u \rVert\, \lVert v \rVert`} />
            </>,
            <>
              <p>Por eso este cociente está entre −1 y 1 y es el coseno de un ángulo entre 0 y π:</p>
              <Formula tex={String.raw`\cos\theta = \frac{u \cdot v}{\lVert u \rVert\, \lVert v \rVert}`} />
              <Note tone="blue">Las dos partes son iguales solo cuando los vectores son proporcionales.</Note>
            </>,
          ],
          figura: (beat) => <AnguloFigure beat={beat} />,
        },
        {
          titulo: "Distancia y datos de examen",
          eyebrow: "de normas y ángulos a la matriz de Gram",
          textos: [
            <>
              <p>La distancia entre dos vectores es la norma de su diferencia:</p>
              <Formula tex={String.raw`d(u, v) = \lVert u - v \rVert`} />
              <Formula tex={String.raw`\lVert u - v \rVert^2 = u \cdot u - 2\,u \cdot v + v \cdot v`} />
            </>,
            <>
              <p>En los exámenes suelen dar normas y ángulos de la base. Cada dato es un número de G:</p>
              <Formula tex={String.raw`g_{ii} = \lVert e_i \rVert^2,\quad g_{ij} = \lVert e_i \rVert\, \lVert e_j \rVert \cos\theta_{ij}`} />
              <Note tone="blue">Si dicen que dos vectores son ortogonales, su número en G es 0.</Note>
            </>,
          ],
          figura: (beat) => <DistanciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: G desde normas y ángulos",
        lead: (
          <>
            En una base, <M tex="\lVert e_1 \rVert = 1" />, <M tex="\lVert e_2 \rVert = \sqrt 2" />, <M tex="\lVert e_3 \rVert = 2" />, y los ángulos son <M tex="\tfrac{3\pi}{4}" /> entre e₁ y e₂, <M tex="\tfrac{\pi}{3}" /> entre e₁ y e₃ y <M tex="\tfrac{\pi}{2}" /> entre e₂ y e₃. Halla G y el ángulo entre x = (1, −1, 1) e y = (2, 0, −1).
          </>
        ),
        caption: "Primero la matriz. Después, todo se calcula con ella.",
        steps: [
          { tex: String.raw`e_1 \cdot e_2 = \sqrt 2 \cos\tfrac{3\pi}{4} = -1,\quad e_1 \cdot e_3 = 2\cos\tfrac{\pi}{3} = 1,\quad e_2 \cdot e_3 = 0`, reason: "Cada producto es el de las normas por el coseno del ángulo." },
          { tex: String.raw`G = \begin{pmatrix} 1 & -1 & 1 \\ -1 & 2 & 0 \\ 1 & 0 & 4 \end{pmatrix}`, reason: "En la diagonal van las normas al cuadrado." },
          { tex: String.raw`X^t G = (3, -3, 5) \Rightarrow x \cdot y = 6 - 5 = 1,\quad x \cdot x = 3 + 3 + 5 = 11`, reason: "Con la fila XᵗG salen los dos productos de x." },
          { tex: String.raw`Y^t G = (1, -2, -2) \Rightarrow y \cdot y = 2 + 2 = 4`, reason: "Igual con y: su norma es 2." },
          { tex: String.raw`\cos\theta = \frac{1}{2\sqrt{11}} \Rightarrow \theta \approx 1{,}42\ \text{rad}`, reason: "Dividimos entre las dos normas: unos 81,3°." },
        ],
      }}
      reto={{
        titulo: "Reto: norma y ángulo a la vez",
        lead: (
          <>
            Con el producto usual y u = (1, 2), coloca v para que tenga norma <M tex="\sqrt{10}" /> y forme 45° con u.
          </>
        ),
        caption: "La tarjeta da el cuadrado escalar de v y el ángulo con u.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
