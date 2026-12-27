"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { BotonSvg, CAL, Lectura, n } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { Vector } from "./plano";
import { Linea } from "./matriz";
import { Leccion, PlanoUnidad, Trayectoria, Tx, enRango } from "./hojas";
import { E07_DOUBTS } from "./tema5-dudas";
import { R7, checkR7, solucionR7 } from "./tema5";

/** Álgebra Lineal · Tema 5 · 7. Sistemas Y′ = AY con valores propios reales: solución general y valor inicial. */

type State = { c1: number; c2: number; checked: boolean };
const INITIAL: State = { c1: R7.c1, c2: R7.c2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.c1, R7.min, R7.max) && enRango(s.c2, R7.min, R7.max);
  return { c1: ok ? s.c1! : R7.c1, c2: ok ? s.c2! : R7.c2, checked: s.checked === true };
};

/** Una sola ecuación, y′ = λy: crece, es constante o decrece según el signo de λ. */
function UnaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Las soluciones de y′ = λy son exponenciales: crecen si λ es positivo y decrecen si es negativo" vista={{ xMin: -0.4, xMax: 3.4, yMin: -0.5, yMax: 4 }} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.exp(0.6 * x)} />
          <Rotulo e={e} x={1.9} y={3.3} dx={-8} color={CAL.f} anchor="end" size={15}>λ positivo: crece</Rotulo>
          <Punto e={e} x={0} y={1} color={CAL.p} />
          <Rotulo e={e} x={0} y={1} dx={10} dy={-16} color={CAL.p} anchor="start">C</Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={() => 1} color={CAL.muted} dashed width={2} />
              <Curva e={e} f={(x) => Math.exp(-1.1 * x)} color={CAL.g} />
              <Rotulo e={e} x={3.3} y={1} dy={-8} color={CAL.muted} anchor="end">λ = 0: constante</Rotulo>
              <Rotulo e={e} x={1.5} y={0.36} dx={0} color={CAL.g} anchor="start" size={15}>λ negativo: se apaga</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Plano (y₁; y₂) de A = (1 2; 2 1): las soluciones e^{λx}v van por las rectas propias. */
function RectasFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Si Y(0) es un vector propio, la solución se mueve por su recta: se aleja con λ = 3 y va al origen con λ = −1" centro={[0, 0]} alto={6} ejes={["y₁", "y₂"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} />
          <Trayectoria e={e} f={(t) => solucionR7(1, 0, t)} desde={0} hasta={0.3} flecha={0.28} color={CAL.f} width={3.4} />
          <Trayectoria e={e} f={(t) => solucionR7(-1, 0, t)} desde={0} hasta={0.3} flecha={0.28} color={CAL.f} width={3.4} />
          <Punto e={e} x={1} y={1} color={CAL.f} />
          <Rotulo e={e} x={1} y={1} dx={14} dy={14} color={CAL.f} anchor="start">v₁; λ = 3: se aleja</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={1} c={0} color={CAL.g} />
              <Trayectoria e={e} f={(t) => solucionR7(0, 2, t)} desde={0} hasta={0.8} flecha={0.4} color={CAL.g} width={3.4} />
              <Trayectoria e={e} f={(t) => solucionR7(0, -2, t)} desde={0} hasta={0.8} flecha={0.4} color={CAL.g} width={3.4} />
              <Punto e={e} x={1} y={-1} color={CAL.g} />
              <Rotulo e={e} x={1} y={-1} dx={16} dy={-2} color={CAL.g} anchor="start">v₂; λ = −1: va al 0</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function InicialFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La condición inicial Y(0) se reparte entre los vectores propios y fija C₁ y C₂; por ella pasa una sola solución" centro={[1.4, 0.8]} alto={5} ejes={["y₁", "y₂"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} dashed width={1.2} />
          <Linea e={e} a={1} b={1} c={0} color={CAL.g} dashed width={1.2} />
          <Vector e={e} b={[1, 1]} color={CAL.f} />
          <Vector e={e} b={[1, -1]} color={CAL.g} />
          <Rotulo e={e} x={1} y={1} dx={-4} dy={-12} color={CAL.f} anchor="end">C₁v₁</Rotulo>
          <Rotulo e={e} x={1} y={-1} dx={-8} dy={12} color={CAL.g} anchor="end">C₂v₂</Rotulo>
          <Punto e={e} x={2} y={0} color={CAL.p} r={6} />
          <Rotulo e={e} x={2} y={0} dx={12} dy={18} color={CAL.p} anchor="start" size={15}>Y(0)</Rotulo>
          {beat >= 1 && (
            <>
              <Trayectoria e={e} f={(t) => solucionR7(1, 1, t)} desde={-1.2} hasta={0.7} flecha={0.2} />
              <Rotulo e={e} x={3.7} y={2} dx={14} dy={4} color={CAL.p} anchor="start">Y(x)</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ c1, c2, solved, onChange }: { c1: number; c2: number; solved: boolean; onChange: (c1: number, c2: number) => void }) {
  const y0 = solucionR7(c1, c2, 0);
  const control = (y: number, nombre: string, texto: string, v: number, color: string, set: (v: number) => void) => (
    <g>
      <BotonSvg x={36} y={y} w={30} label={`Disminuir ${nombre}`} text="−" color={color} disabled={v <= R7.min} onPress={() => set(v - 1)} />
      <Tx x={102} y={y + 19} anchor="middle" size={16} bold color={color}>{`${texto} = ${n(v)}`}</Tx>
      <BotonSvg x={138} y={y} w={30} label={`Aumentar ${nombre}`} text="+" color={color} disabled={v >= R7.max} onPress={() => set(v + 1)} />
    </g>
  );
  return (
    <PlanoUnidad
      label="Reto: elegir C₁ y C₂ para que la solución pase por Y(0) = (3; 1)"
      centro={[1.2, 0.6]}
      alto={8.4}
      ejes={["y₁", "y₂"]}
      interactive
      overlay={() => (
        <g>
          <rect x={30} y={10} width={144} height={74} rx={8} fill="#fffef7" />
          {control(14, "C1", "C₁", c1, CAL.f, (v) => onChange(v, c2))}
          {control(50, "C2", "C₂", c2, CAL.g, (v) => onChange(c1, v))}
          <Lectura x={330} y={236} w={138} lines={["Y(0)", `(${n(y0[0])}; ${n(y0[1])})`]} tone={solved ? "ok" : "neutral"} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} dashed width={1.2} />
          <Linea e={e} a={1} b={1} c={0} color={CAL.g} dashed width={1.2} />
          {(c1 !== 0 || c2 !== 0) && <Trayectoria e={e} f={(t) => solucionR7(c1, c2, t)} desde={-1.6} hasta={0.9} flecha={0.12} color={solved ? CAL.ok : CAL.p} />}
          {c1 !== 0 && <Vector e={e} b={[c1, c1]} color={CAL.f} />}
          {c2 !== 0 && <Vector e={e} b={[c2, -c2]} color={CAL.g} />}
          <Punto e={e} x={y0[0]} y={y0[1]} color={solved ? CAL.ok : CAL.p} r={5} />
          <Punto e={e} x={R7.y0[0]} y={R7.y0[1]} color={CAL.bad} hueco r={8} />
          <Rotulo e={e} x={3} y={1} dx={14} dy={16} color={CAL.bad} anchor="start">(3; 1)</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E07SistemasReales() {
  const [state, setState] = useNotebookState("alg5-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.c1, state.c2) : null;
  return (
    <Leccion
      id="alg5-07"
      title="Sistemas de ecuaciones diferenciales"
      dudas={E07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De una ecuación a un sistema",
          eyebrow: "qué se busca",
          textos: [
            <>
              <p>
                En una ecuación diferencial la incógnita es una función. La más sencilla dice que la derivada es proporcional a la función:
              </p>
              <Formula tex={String.raw`y' = \lambda y \Rightarrow y = C e^{\lambda x}`} />
            </>,
            <>
              <p>En un sistema lineal homogéneo hay n funciones, y cada derivada es una combinación de todas:</p>
              <Formula tex={String.raw`Y'(x) = A\,Y(x)`} />
              <Note tone="blue">Las soluciones del sistema forman un espacio vectorial de dimensión n: hacen falta n soluciones independientes.</Note>
            </>,
          ],
          figura: (beat) => <UnaFigure beat={beat} />,
        },
        {
          titulo: "Una solución por cada vector propio",
          eyebrow: "por qué hay que diagonalizar",
          textos: [
            <>
              <p>Si v es vector propio de A con valor propio λ, esta función es solución:</p>
              <Formula tex={String.raw`Y = e^{\lambda x} v`} />
              <p>Al derivar sale λ delante, y al multiplicar por A, también.</p>
            </>,
            <>
              <p>Si A es diagonalizable, sus n vectores propios dan n soluciones independientes: un <strong>sistema fundamental de soluciones</strong>.</p>
              <Formula tex={String.raw`\{e^{\lambda_1 x} v_1,\ \dots,\ e^{\lambda_n x} v_n\}`} />
              <Note tone="blue">Un valor propio doble con dos vectores propios da dos soluciones con la misma exponencial.</Note>
            </>,
          ],
          figura: (beat) => <RectasFigure beat={beat} />,
        },
        {
          titulo: "Solución general y valor inicial",
          eyebrow: "las constantes",
          textos: [
            <>
              <p>
                La <strong>solución general</strong> es la combinación de todas las del sistema fundamental:
              </p>
              <Formula tex={String.raw`Y = C_1 e^{\lambda_1 x} v_1 + \dots + C_n e^{\lambda_n x} v_n`} />
            </>,
            <>
              <p>
                En un <strong>problema de valor inicial</strong> se da Y en un punto. En x = 0 las exponenciales valen 1 y queda un sistema para las constantes:
              </p>
              <Formula tex={String.raw`C_1 v_1 + \dots + C_n v_n = Y(0)`} />
              <Note tone="blue">Las constantes son las coordenadas de Y(0) en la base de vectores propios: hay una única solución.</Note>
            </>,
          ],
          figura: (beat) => <InicialFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: general y con valor inicial",
        lead: (
          <>
            Resuelve <M tex="Y' = \begin{pmatrix} 1 & 1 & -1 \\ -1 & -1 & 1 \\ 2 & 2 & -2 \end{pmatrix} Y" /> con <M tex="Y(0) = (1, 1, 1)" />.
          </>
        ),
        caption: "Primero se halla la solución general con los vectores propios y al final se ajustan las constantes.",
        steps: [
          { tex: String.raw`p(\lambda) = -\lambda^2(\lambda + 2) \Rightarrow \lambda = 0\ \text{(doble)},\ \lambda = -2`, reason: "Calculamos los valores propios." },
          { tex: String.raw`S(0) = \langle (1,0,1), (0,1,1) \rangle,\quad S(-2) = \langle (-1,1,-2) \rangle`, reason: "Resolvemos x + y − z = 0 para el 0, y el sistema de A + 2I para el −2. Hay tres vectores: es diagonalizable." },
          { tex: String.raw`Y = C_1 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} + C_2 \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} + C_3 e^{-2x} \begin{pmatrix} -1 \\ 1 \\ -2 \end{pmatrix}`, reason: "Escribimos la solución general: con λ = 0 la exponencial es 1." },
          { tex: String.raw`C_1 - C_3 = 1,\ \ C_2 + C_3 = 1,\ \ C_1 + C_2 - 2C_3 = 1`, reason: "Ponemos x = 0 e igualamos a (1, 1, 1)." },
          { tex: String.raw`C_1 = \tfrac{3}{2},\ C_2 = \tfrac{1}{2},\ C_3 = \tfrac{1}{2}`, reason: "Resolvemos: al sumar las dos primeras sale C₁ + C₂ = 2 y, con la tercera, C₃." },
          { tex: String.raw`Y = \left(\tfrac{3}{2} - \tfrac{1}{2}e^{-2x},\ \tfrac{1}{2} + \tfrac{1}{2}e^{-2x},\ 2 - e^{-2x}\right)`, reason: "Sustituimos las constantes en la solución general." },
        ],
      }}
      reto={{
        titulo: "Reto: pasar por la condición inicial",
        lead: (
          <>
            <M tex="Y = C_1 e^{3x}(1, 1) + C_2 e^{-x}(1, -1)" /> es la solución general de un sistema. Elige C₁ y C₂ para que <M tex="Y(0) = (3, 1)" />.
          </>
        ),
        caption: "La curva es la trayectoria de la solución. El punto lleno es Y(0) y tiene que caer en el círculo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure c1={state.c1} c2={state.c2} solved={result?.ok === true} onChange={(c1, c2) => setState({ c1, c2, checked: false })} />,
      }}
    />
  );
}
