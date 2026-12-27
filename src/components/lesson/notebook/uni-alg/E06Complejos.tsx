"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { AnguloRecto, ArrastreRejilla, Vector, type Cx } from "./plano";
import { Hoja } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRejilla } from "./hojas";
import { E06_DOUBTS } from "./tema5-dudas";
import { R6, checkR6, sumaProducto } from "./tema5";

/** Álgebra Lineal · Tema 5 · 6. Valores propios complejos: pares conjugados y diagonalización en ℝ y en ℂ. */

type State = { l: Cx; checked: boolean };
const INITIAL: State = { l: R6.l, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { l: enRejilla(s.l, R6.min, R6.max) ? s.l : R6.l, checked: s.checked === true };
};

/** Giro de 90°: (x; y) → (−y; x). Ningún vector queda en su recta. */
function GiroFigure({ beat }: { beat: number }) {
  const u: Cx = [2, 1];
  const v: Cx = [1, -1];
  return (
    <PlanoUnidad label="Un giro de 90 grados cambia de recta a todos los vectores: no tiene valores propios reales" centro={[0.4, 0.4]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={u} color={CAL.f} width={2.8} />
          <Vector e={e} b={[-1, 2]} color={CAL.f} dashed />
          <AnguloRecto e={e} u={u} v={[-1, 2]} color={CAL.f} />
          <Rotulo e={e} x={2} y={1} dx={10} dy={4} color={CAL.f} anchor="start">u</Rotulo>
          <Rotulo e={e} x={-1} y={2} dx={-10} dy={8} color={CAL.f} anchor="end">T(u)</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={v} color={CAL.g} width={2.8} />
              <Vector e={e} b={[1, 1]} color={CAL.g} dashed />
              <Rotulo e={e} x={1} y={-1} dx={10} dy={4} color={CAL.g} anchor="start">w</Rotulo>
              <Rotulo e={e} x={1} y={1} dx={4} dy={-10} color={CAL.g} anchor="start">T(w)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function ConjugadosFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Los valores propios 1 + 2i y 1 − 2i son simétricos respecto del eje real" centro={[1, 0]} alto={6}>
      {(e) => (
        <>
          <Vector e={e} b={[1, 2]} color={CAL.p} width={1.8} />
          <Punto e={e} x={1} y={2} color={CAL.p} r={6} />
          <Rotulo e={e} x={1} y={2} dx={14} dy={2} color={CAL.p} anchor="start" size={15}>λ = 1 + 2i</Rotulo>
          {beat >= 1 && (
            <>
              <line x1={e.X(1)} y1={e.Y(2)} x2={e.X(1)} y2={e.Y(-2)} stroke={CAL.muted} strokeDasharray="4 4" />
              <Vector e={e} b={[1, -2]} color={CAL.g} width={1.8} />
              <Punto e={e} x={1} y={-2} color={CAL.g} r={6} />
              <Rotulo e={e} x={1} y={-2} dx={14} dy={8} color={CAL.g} anchor="start" size={15}>conjugado: 1 − 2i</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function CuerpoFigure({ beat }: { beat: number }) {
  const fila = (y: number, a: string, r: string, c: string, rOk: boolean, cOk: boolean) => (
    <g>
      <Tx x={30} y={y} size={15}>{a}</Tx>
      <Tx x={305} y={y} size={16} anchor="middle" color={rOk ? CAL.ok : CAL.bad} bold>{r}</Tx>
      <Tx x={410} y={y} size={16} anchor="middle" color={cOk ? CAL.ok : CAL.bad} bold>{c}</Tx>
    </g>
  );
  return (
    <Hoja label="Diagonalizable en ℝ y en ℂ según las raíces del polinomio característico y las dimensiones">
      <Tx x={30} y={40} size={13} color={CAL.muted}>¿Es diagonalizable?</Tx>
      <Tx x={305} y={40} size={16} anchor="middle">en ℝ</Tx>
      <Tx x={410} y={40} size={16} anchor="middle">en ℂ</Tx>
      <line x1={24} y1={56} x2={456} y2={56} stroke={CAL.cardBorder} strokeWidth={1.4} />
      {fila(94, "raíces reales y distintas", "sí", "sí", true, true)}
      {fila(138, "raíces complejas y distintas", "no", "sí", false, true)}
      {beat >= 1 && (
        <>
          {fila(182, "raíz doble con dim S(λ) = 2", "sí", "sí", true, true)}
          {fila(226, "raíz doble con dim S(λ) = 1", "no", "no", false, false)}
          <Tx x={240} y={280} size={13} anchor="middle" color={CAL.muted}>En la tercera y la cuarta, la raíz doble es real.</Tx>
        </>
      )}
    </Hoja>
  );
}

const forma = (l: Cx) => {
  const b = Math.abs(l[1]);
  if (b === 0) return n(l[0]);
  const im = `${b === 1 ? "" : n(b)}i`;
  if (l[0] === 0) return `${l[1] < 0 ? "−" : ""}${im}`;
  return `${n(l[0])} ${l[1] < 0 ? "−" : "+"} ${im}`;
};

function RetoFigure({ l, solved, onChange }: { l: Cx; solved: boolean; onChange: (l: Cx) => void }) {
  const { suma, producto } = sumaProducto(l);
  return (
    <PlanoUnidad
      label="Reto: colocar λ para que con su conjugado sume la traza y multiplique el determinante de A"
      centro={[0.8, 0]}
      alto={7}
      interactive
      overlay={() => (
        <g>
          <Lectura x={330} y={14} w={138} lines={[`λ = ${forma(l)}`, `suma = ${n(suma)}`, `producto = ${n(producto)}`]} tone={solved ? "ok" : "neutral"} />
          <Lectura x={330} y={238} w={138} lines={["tr A = 2", "det A = 5"]} />
        </g>
      )}
    >
      {(e) => (
        <>
          <line x1={e.X(l[0])} y1={e.Y(l[1])} x2={e.X(l[0])} y2={e.Y(-l[1])} stroke={CAL.muted} strokeDasharray="4 4" />
          <Punto e={e} x={l[0]} y={-l[1]} color={CAL.g} r={6} />
          {l[1] !== 0 && <Rotulo e={e} x={l[0]} y={-l[1]} dx={10} dy={l[1] > 0 ? -8 : 20} color={CAL.g} anchor="start">conjugado</Rotulo>}
          <ArrastreRejilla e={e} z={l} label={`Valor propio λ: ${forma(l)}`} min={R6.min} max={R6.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E06Complejos() {
  const [state, setState] = useNotebookState("alg5-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.l) : null;
  return (
    <Leccion
      id="alg5-06"
      title="Valores propios complejos"
      dudas={E06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cuando no hay raíces reales",
          eyebrow: "un giro no conserva ninguna recta",
          textos: [
            <>
              <p>El giro de 90° cambia de recta a todos los vectores del plano. Su polinomio característico no tiene raíces reales:</p>
              <Formula tex={String.raw`\begin{vmatrix} -\lambda & -1 \\ 1 & -\lambda \end{vmatrix} = \lambda^2 + 1`} />
            </>,
            <>
              <p>Sus raíces son i y −i. En ℝ no tiene valores propios, pero en ℂ tiene dos.</p>
              <Note tone="blue">En ℂ siempre hay n raíces contando repeticiones, así que la primera condición del criterio se cumple siempre.</Note>
            </>,
          ],
          figura: (beat) => <GiroFigure beat={beat} />,
        },
        {
          titulo: "Van por pares conjugados",
          eyebrow: "con una matriz real, la mitad del trabajo",
          textos: [
            <p key="a">Si A es real, su polinomio característico tiene coeficientes reales. Entonces, si a + bi es valor propio, a − bi también lo es, con la misma multiplicidad.</p>,
            <>
              <p>Los vectores propios también van por pares: se conjuga cada componente.</p>
              <Formula tex={String.raw`Av = \lambda v \Rightarrow A\bar{v} = \bar{\lambda}\bar{v}`} />
              <Note tone="blue">Solo hay que resolver un sistema de cada par. Una matriz real de orden impar tiene al menos un valor propio real.</Note>
            </>,
          ],
          figura: (beat) => <ConjugadosFigure beat={beat} />,
        },
        {
          titulo: "¿Diagonalizable en ℝ o en ℂ?",
          eyebrow: "la respuesta depende del cuerpo",
          textos: [
            <p key="a">Con alguna raíz no real, A no es diagonalizable en ℝ. En ℂ sí lo es si las dimensiones coinciden con las multiplicidades.</p>,
            <>
              <p>Si el fallo está en la dimensión de un subespacio propio, pasar a ℂ no lo arregla.</p>
              <Note tone="blue">En ℂ, las matrices P y D tienen números complejos, pero el proceso es el mismo.</Note>
            </>,
          ],
          figura: (beat) => <CuerpoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: diagonalizar en ℂ",
        lead: (
          <>
            Diagonaliza en ℂ la matriz <M tex="A = \begin{pmatrix} 3 & -2 \\ 4 & -1 \end{pmatrix}" />.
          </>
        ),
        caption: "Se resuelve el sistema con uno de los dos valores propios y el otro sale conjugando.",
        steps: [
          { tex: String.raw`\lambda^2 - 2\lambda + 5 = 0 \Rightarrow \lambda = 1 \pm 2i`, reason: "Escribimos el polinomio con la traza, 2, y el determinante, 5." },
          { tex: String.raw`(2 - 2i)x - 2y = 0 \Rightarrow y = (1 - i)x`, reason: "Con λ = 1 + 2i basta la primera fila: la segunda es múltiplo de ella." },
          { tex: String.raw`v_1 = (1,\ 1 - i),\quad v_2 = \bar{v}_1 = (1,\ 1 + i)`, reason: "Damos x = 1 y conjugamos para el otro valor propio." },
          { tex: String.raw`P = \begin{pmatrix} 1 & 1 \\ 1 - i & 1 + i \end{pmatrix},\quad D = \begin{pmatrix} 1 + 2i & 0 \\ 0 & 1 - 2i \end{pmatrix}`, reason: "Dos valores distintos: es diagonalizable en ℂ, y no en ℝ." },
        ],
      }}
      reto={{
        titulo: "Reto: el par de valores propios",
        lead: (
          <>
            Mueve λ hasta que él y su conjugado sean los valores propios de <M tex="A = \begin{pmatrix} 3 & -2 \\ 4 & -1 \end{pmatrix}" />.
          </>
        ),
        caption: "Entre los dos tienen que sumar la traza y multiplicar el determinante.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure l={state.l} solved={result?.ok === true} onChange={(l) => setState({ l, checked: false })} />,
      }}
    />
  );
}
