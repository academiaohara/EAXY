"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n, rel } from "../uni-calc/dibujo";
import { Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { AnguloRecto, ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { PlanoU, Recto3, Vector3 } from "./euclides";
import { F07_DOUBTS } from "./tema6-dudas";
import { LEVEL, R7, U7, checkR7, proyeccion } from "./tema6";

/** Álgebra Lineal · Tema 6 · 7. Proyección ortogonal sobre un vector y sobre un subespacio; distancia a U. */

type State = { v: Cx; checked: boolean };
const INITIAL: State = { v: R7.v, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRejilla(s.v, R7.min, R7.max) ? s.v : R7.v, checked: s.checked === true };
};

/** v = (4; 3) sobre u = (1; 2): 10/5 = 2, proyección (2; 4) y resto (2; −1). */
function RectaFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La proyección de v = (4; 3) sobre la recta de u = (1; 2) es p = (2; 4); el resto, (2; −1), es ortogonal a u" centro={[2, 2]} alto={5.2} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Linea e={e} a={2} b={-1} c={0} color={CAL.muted} dashed width={1.4} />
          <Vector e={e} b={[4, 3]} color={CAL.p} width={2.8} />
          <Rotulo e={e} x={4} y={3} dx={12} dy={4} color={CAL.p} anchor="start" size={16}>v</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 4]} color={CAL.ok} width={3} />
              <Rotulo e={e} x={2} y={4} dx={-12} dy={2} color={CAL.ok} anchor="end" size={16}>p = 2u</Rotulo>
              <Vector e={e} a={[2, 4]} b={[4, 3]} color={CAL.g} dashed />
              <Rotulo e={e} x={3} y={3.5} dx={10} dy={-10} color={CAL.g} anchor="start" size={16}>v − p</Rotulo>
              <AnguloRecto e={e} c={[2, 4]} u={[-1, -2]} v={[2, -1]} />
            </>
          )}
          <Vector e={e} b={[1, 2]} color={CAL.f} width={3.2} />
          <Rotulo e={e} x={1} y={2} dx={-12} dy={4} color={CAL.f} anchor="end" size={16}>u</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

function PlanoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La proyección de v sobre el plano U es el vector p de U que deja v − p perpendicular al plano">
      <PlanoU />
      <Vector3 b={[1.8, 0.3, 2]} color={CAL.p} width={3} />
      <Tx x={314} y={112} size={18} color={CAL.p}>v</Tx>
      {beat >= 1 && (
        <>
          <Vector3 b={[1.8, 0.3, 0]} color={CAL.ok} width={3} />
          <Tx x={264} y={250} size={18} color={CAL.ok}>p</Tx>
          <Vector3 a={[1.8, 0.3, 0]} b={[1.8, 0.3, 2]} color={CAL.g} dashed />
          <Tx x={314} y={176} size={18} color={CAL.g}>v − p</Tx>
          <Recto3 c={[1.8, 0.3, 0]} u={[-0.28, -0.05, 0]} v={[0, 0, 0.28]} />
        </>
      )}
    </Hoja>
  );
}

/** v = (1; 3) y la recta de (2; 1): el punto más cercano es (2; 1). */
function DistanciaFigure({ beat }: { beat: number }) {
  const v: Cx = [1, 3];
  return (
    <PlanoUnidad label="De todos los vectores de U, la proyección p es el más cercano a v" centro={[1.6, 1.4]} alto={4.4} ejes={["x₁", "x₂"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-2} c={0} color={CAL.f} />
          <Rotulo e={e} x={4.4} y={2.2} dx={0} dy={26} color={CAL.f} size={17} bold>U</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={v} b={[0, 0]} color={CAL.muted} dashed />
              <Segmento e={e} a={v} b={[3.6, 1.8]} color={CAL.muted} dashed />
              <Punto e={e} x={3.6} y={1.8} color={CAL.muted} />
              <Rotulo e={e} x={3.6} y={1.8} dx={8} dy={24} color={CAL.muted} size={15}>q</Rotulo>
            </>
          )}
          <Segmento e={e} a={v} b={[2, 1]} color={CAL.ok} width={3} />
          <AnguloRecto e={e} c={[2, 1]} u={[2, 1]} v={[-1, 2]} />
          <Punto e={e} x={2} y={1} color={CAL.ok} />
          <Punto e={e} x={1} y={3} color={CAL.p} />
          <Rotulo e={e} x={1} y={3} dx={12} dy={-2} color={CAL.p} anchor="start" size={16}>v</Rotulo>
          <Rotulo e={e} x={2} y={1} dx={4} dy={24} color={CAL.ok} size={16}>p</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ v, solved, onChange }: { v: Cx; solved: boolean; onChange: (v: Cx) => void }) {
  const p = proyeccion(v, U7);
  const d = Math.hypot(v[0] - p[0], v[1] - p[1]);
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad
      label="Reto: colocar v para que su proyección sobre U sea (2; 2) y su distancia a U sea raíz de 2"
      centro={[1.9, 1.6]}
      alto={6}
      ejes={["x₁", "x₂"]}
      interactive
      overlay={() => <Lectura x={326} y={250} w={142} lines={[`p = (${n(p[0])}; ${n(p[1])})`, `distancia ${rel(d)}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} width={1.6} />
          <Rotulo e={e} x={4} y={4} dx={18} dy={10} color={CAL.f} size={17} bold>U</Rotulo>
          <Punto e={e} x={2} y={2} color={CAL.f} hueco r={7} />
          <Segmento e={e} a={v} b={p} color={solved ? CAL.ok : CAL.g} dashed />
          <Vector e={e} b={p} color={solved ? CAL.ok : CAL.g} width={2.8} />
          <Vector e={e} b={v} color={color} width={2.4} />
          <ArrastreRejilla e={e} z={v} label={`Vector v: (${v[0]}; ${v[1]})`} min={R7.min} max={R7.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F07Proyeccion() {
  const [state, setState] = useNotebookState("alg6-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.v) : null;
  return (
    <Leccion
      id="alg6-07"
      title="Proyección ortogonal"
      level={LEVEL}
      dudas={F07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Proyección sobre un vector",
          eyebrow: "una parte proporcional y otra ortogonal",
          textos: [
            <p key="a">
              Se busca escribir v como suma de un múltiplo de u y un vector ortogonal a u. El múltiplo es la <strong>proyección ortogonal</strong> de v sobre la recta de u.
            </p>,
            <>
              <p>Si v − ku es ortogonal a u, el valor de k se despeja:</p>
              <Formula tex={String.raw`(v - ku) \cdot u = 0 \Rightarrow k = \frac{v \cdot u}{u \cdot u}`} />
              <Formula tex={String.raw`\operatorname{proy}_{\langle u \rangle}(v) = \frac{v \cdot u}{u \cdot u}\,u`} />
              <Note tone="blue">Es lo que resta el método de Gram-Schmidt en cada paso.</Note>
            </>,
          ],
          figura: (beat) => <RectaFigure beat={beat} />,
        },
        {
          titulo: "Proyección sobre un subespacio",
          eyebrow: "el vector p de U con v − p ortogonal a U",
          textos: [
            <>
              <p>La proyección de v sobre U es el único vector p que cumple:</p>
              <Formula tex={String.raw`p \in U,\qquad v - p \in U^{\perp}`} />
            </>,
            <>
              <p>Con una base ortogonal de U se suman las proyecciones sobre cada vector:</p>
              <Formula tex={String.raw`p = \frac{v \cdot u_1}{u_1 \cdot u_1}\,u_1 + \frac{v \cdot u_2}{u_2 \cdot u_2}\,u_2`} />
              <Note tone="blue">Si la base no es ortogonal, esa suma no vale: se plantea p = au₁ + bu₂ y se resuelve un sistema.</Note>
            </>,
          ],
          figura: (beat) => <PlanoFigure beat={beat} />,
        },
        {
          titulo: "Distancia a un subespacio",
          eyebrow: "y el atajo del suplemento",
          textos: [
            <>
              <p>De todos los vectores de U, la proyección es el más cercano a v. Esa distancia es la distancia de v a U:</p>
              <Formula tex={String.raw`d(v, U) = \lVert v - p \rVert`} />
            </>,
            <>
              <p>Las dos partes suman v, así que se puede calcular la más corta y restar:</p>
              <Formula tex={String.raw`\operatorname{proy}_U(v) = v - \operatorname{proy}_{U^{\perp}}(v)`} />
              <Note tone="blue">Si U es un plano de ℝ³, su suplemento es una recta: solo hay que proyectar sobre un vector.</Note>
            </>,
          ],
          figura: (beat) => <DistanciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: proyectar sobre un plano",
        lead: (
          <>
            Con el producto usual, proyecta <M tex="v = (1, 2, -2)" /> sobre <M tex="U = \langle (1, 1, 0), (0, 1, 1) \rangle" /> y halla la distancia de v a U.
          </>
        ),
        caption: "La base de U no es ortogonal, así que se plantea un sistema con dos incógnitas.",
        steps: [
          { tex: String.raw`p = a\,u_1 + b\,u_2,\quad (v - p) \cdot u_1 = 0,\quad (v - p) \cdot u_2 = 0`, reason: "p está en U, y lo que falta es ortogonal a los dos vectores de la base." },
          { tex: String.raw`2a + b = v \cdot u_1 = 3,\quad a + 2b = v \cdot u_2 = 0`, reason: "Los coeficientes son los productos entre los vectores de la base: 2, 1 y 2." },
          { tex: String.raw`a = 2,\ b = -1 \Rightarrow p = (2, 1, -1)`, reason: "Resolvemos y sustituimos." },
          { tex: String.raw`v - p = (-1, 1, -1) \Rightarrow d(v, U) = \sqrt 3`, reason: "Comprobación: su producto con los dos vectores de la base es 0." },
        ],
      }}
      reto={{
        titulo: "Reto: proyección y distancia dadas",
        lead: (
          <>
            Con el producto usual y U generado por (1, 1), coloca v para que su proyección sobre U sea (2, 2) y su distancia a U sea <M tex="\sqrt 2" />.
          </>
        ),
        caption: "El círculo hueco marca dónde tiene que caer la proyección.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
