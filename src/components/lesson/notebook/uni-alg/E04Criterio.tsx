"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { BotonSvg, CAL, Lectura, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Poligono, Vector, type Cx } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { Leccion, PlanoUnidad, Tx, enRango } from "./hojas";
import { E04_DOUBTS } from "./tema5-dudas";
import { R4, checkR4 } from "./tema5";

/** Álgebra Lineal · Tema 5 · 4. Endomorfismo diagonalizable: definición, criterio y matrices que no lo son. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: R4.c, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: enRango(s.c, R4.min, R4.max) ? s.c : R4.c, checked: s.checked === true };
};

/** T(x; y) = (2y; x + y) en la base de vectores propios (1; 1) y (−2; 1). */
function BaseFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="En la base de vectores propios, T solo estira o cambia el sentido de cada vector: su matriz es diagonal" centro={[0.2, 0.5]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.f} dashed width={1.3} />
          <Linea e={e} a={1} b={2} c={0} color={CAL.g} dashed width={1.3} />
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 2]} color={CAL.f} dashed />
              <Vector e={e} b={[2, -1]} color={CAL.g} dashed />
              <Rotulo e={e} x={2} y={2} dx={12} dy={12} color={CAL.f} anchor="start">T(v₁) = 2v₁</Rotulo>
              <Rotulo e={e} x={2} y={-1} dx={6} dy={-10} color={CAL.g} anchor="start">T(v₂) = −v₂</Rotulo>
            </>
          )}
          <Vector e={e} b={[1, 1]} color={CAL.f} width={2.8} />
          <Vector e={e} b={[-2, 1]} color={CAL.g} width={2.8} />
          <Rotulo e={e} x={1} y={1} dx={12} dy={14} color={CAL.f} anchor="start">v₁</Rotulo>
          <Rotulo e={e} x={-2} y={1} dx={8} dy={-12} color={CAL.g}>v₂</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

function CriterioFigure({ beat }: { beat: number }) {
  const fila = (y: number, l: string, m: string, d: string, ok: boolean) => (
    <g>
      <Tx x={60} y={y} size={16}>{l}</Tx>
      <Tx x={210} y={y} size={16} anchor="middle" color={CAL.f}>{m}</Tx>
      <Tx x={320} y={y} size={16} anchor="middle" color={CAL.g}>{d}</Tx>
      <Tx x={420} y={y} size={14} anchor="middle" color={ok ? CAL.ok : CAL.bad} bold>{ok ? "igual" : "falta 1"}</Tx>
    </g>
  );
  return (
    <Hoja label="Criterio: es diagonalizable si en cada valor propio coinciden la multiplicidad y la dimensión del subespacio propio">
      <Tx x={210} y={32} size={13} anchor="middle" color={CAL.f}>multiplicidad</Tx>
      <Tx x={320} y={32} size={13} anchor="middle" color={CAL.g}>dim S(λ)</Tx>
      {fila(66, "λ = 0", "1", "1", true)}
      {fila(98, "λ = 3", "2", "2", true)}
      <Tx x={60} y={130} size={15} color={CAL.ok} bold>1 + 2 = 3 vectores: diagonalizable</Tx>
      {beat >= 1 && (
        <>
          <line x1={40} y1={154} x2={450} y2={154} stroke={CAL.cardBorder} strokeWidth={1.4} />
          {fila(190, "λ = 2", "1", "1", true)}
          {fila(222, "λ = 1", "2", "1", false)}
          <Tx x={60} y={254} size={15} color={CAL.bad} bold>1 + 1 = 2 vectores: no llegan a formar base</Tx>
        </>
      )}
    </Hoja>
  );
}

/** Cizalladura (1 1; 0 1): solo conserva las horizontales. */
function CizallaFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="La cizalladura de matriz (1 1; 0 1) solo conserva la dirección horizontal: tiene una única recta propia" centro={[1, 0.6]} alto={3} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.muted} fill={CAL.card} dashed />
          <Poligono e={e} pts={[[0, 0], [1, 0], [2, 1], [1, 1]]} color={CAL.p} fill={CAL.pTint} />
          <Vector e={e} b={[0, 1]} color={CAL.g} dashed />
          <Vector e={e} b={[1, 1]} color={CAL.g} />
          <Rotulo e={e} x={0} y={1} dx={-22} dy={4} color={CAL.g} anchor="end">e₂</Rotulo>
          <Rotulo e={e} x={1} y={1} dx={0} dy={-10} color={CAL.g}>T(e₂)</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={0} b={1} c={0} color={CAL.ok} width={2.6} />
              <Vector e={e} b={[1, 0]} color={CAL.ok} width={2.8} />
              <Rotulo e={e} x={0.9} y={0} dx={0} dy={40} color={CAL.ok} anchor="start">S(1): y = 0; única recta propia</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const lineas = c === 1 ? ["λ = 1 (doble)", "dim S(1) = 1"] : [`λ = 1 y λ = ${n(c)}`, "dos rectas propias"];
  // Vector propio de c, (1; c − 1), llevado siempre a la mitad de arriba y con longitud 1.
  const largo = Math.hypot(1, c - 1);
  const s = c > 1 ? 1 : -1;
  const w: Cx = [s / largo, (s * (c - 1)) / largo];
  return (
    <PlanoUnidad
      label="Reto: cambiar c hasta que las dos rectas propias se junten"
      centro={[0.4, 0.4]}
      alto={5.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={318} y={236} w={150} lines={lineas} tone={solved ? "ok" : "neutral"} />
          <BotonSvg x={28} y={14} w={34} label="Disminuir c" text="−" disabled={c <= R4.min} onPress={() => onChange(c - 1)} />
          <Tx x={98} y={33} anchor="middle" size={16} bold color={CAL.p}>{`c = ${n(c)}`}</Tx>
          <BotonSvg x={134} y={14} w={34} label="Aumentar c" text="+" disabled={c >= R4.max} onPress={() => onChange(c + 1)} />
          <rect x={40} y={52} width={104} height={70} rx={8} fill="#fffef7" />
          <MatrizSvg x={46} y={57} filas={[[1, 1], [0, c]]} cw={36} ch={30} marca={(i, j) => (i === 1 && j === 1 ? CAL.pTint : undefined)} />
        </g>
      )}
    >
      {(e) => (
        <>
          {c !== 1 && <Linea e={e} a={c - 1} b={-1} c={0} color={CAL.g} />}
          <Linea e={e} a={0} b={1} c={0} color={solved ? CAL.ok : CAL.f} width={2.6} />
          {c !== 1 && <Vector e={e} b={w} color={CAL.g} width={3} />}
          <Vector e={e} b={[1, 0]} color={solved ? CAL.ok : CAL.f} width={3} />
          <Rotulo e={e} x={3} y={0} dx={0} dy={-10} color={solved ? CAL.ok : CAL.f} anchor="start">S(1)</Rotulo>
          {c !== 1 && <Rotulo e={e} x={w[0] * 1.9} y={w[1] * 1.9} dx={14} dy={8} color={CAL.g} anchor="start">{`S(${n(c)})`}</Rotulo>}
        </>
      )}
    </PlanoUnidad>
  );
}

export default function E04Criterio() {
  const [state, setState] = useNotebookState("alg5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.c) : null;
  return (
    <Leccion
      id="alg5-04"
      title="Criterio de diagonalización"
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué es ser diagonalizable",
          eyebrow: "una base hecha de vectores propios",
          textos: [
            <p key="a">
              Un endomorfismo es <strong>diagonalizable</strong> si hay una base de V formada por vectores propios.
            </p>,
            <>
              <p>En esa base cada vector va a un múltiplo suyo, así que la matriz es diagonal, con los valores propios en la diagonal. En el dibujo:</p>
              <Formula tex={String.raw`D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}`} />
              <Note tone="blue">Una matriz A es diagonalizable si es semejante a una diagonal.</Note>
            </>,
          ],
          figura: (beat) => <BaseFigure beat={beat} />,
        },
        {
          titulo: "El criterio",
          eyebrow: "lo que se pregunta en el examen",
          textos: [
            <>
              <p>T es diagonalizable en un cuerpo si y solo si se cumplen las dos condiciones:</p>
              <p>1. Todas las raíces del polinomio característico están en ese cuerpo.</p>
              <p>2. En cada valor propio, la dimensión de S(λ) es igual a la multiplicidad de λ.</p>
            </>,
            <>
              <p>Basta que falle en un valor propio para que no haya vectores propios suficientes para una base.</p>
              <Note tone="blue">Solo hay que comprobar los valores propios múltiples: en los simples se cumple siempre.</Note>
            </>,
          ],
          figura: (beat) => <CriterioFigure beat={beat} />,
        },
        {
          titulo: "Atajos y un caso que falla",
          eyebrow: "cuándo se ve sin cuentas",
          textos: [
            <p key="a">Si T tiene n valores propios distintos en el cuerpo, es diagonalizable. Al revés no vale: la identidad lo es y solo tiene uno.</p>,
            <>
              <p>
                <M tex="\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> tiene el 1 doble, pero S(1) es solo una recta. No es diagonalizable.
              </p>
              <Note tone="blue">Con un único valor propio λ, A solo es diagonalizable si ya es λI.</Note>
            </>,
          ],
          figura: (beat) => <CizallaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: discutir con parámetros",
        lead: (
          <>
            ¿Para qué valores de a, b y c es diagonalizable en ℝ la matriz <M tex="A = \begin{pmatrix} 1 & a & 1 \\ 0 & 1 & b \\ 0 & 0 & c \end{pmatrix}" />?
          </>
        ),
        caption: "Primero, los valores propios y su multiplicidad. Después, la dimensión solo en los múltiples.",
        steps: [
          { tex: String.raw`\lambda = 1\ \text{(doble)},\quad \lambda = c`, reason: "Es triangular: leemos la diagonal. Si c = 1, el 1 es triple." },
          { tex: String.raw`c \ne 1:\ A - I = \begin{pmatrix} 0 & a & 1 \\ 0 & 0 & b \\ 0 & 0 & c - 1 \end{pmatrix}`, reason: "El 1 es doble: necesitamos dim S(1) = 2, es decir, rango 1." },
          { tex: String.raw`\operatorname{rg}(A - I) = 1 \Leftrightarrow a = 0`, reason: "Con a = 0 solo queda la última columna. Con a distinto de 0, el rango es 2." },
          { tex: String.raw`c = 1:\ \operatorname{rg}(A - I) \ge 1 \Rightarrow \dim S(1) \le 2 < 3`, reason: "El 1 de la esquina impide que A − I sea nula: no es diagonalizable." },
          { tex: String.raw`\text{Diagonalizable} \Leftrightarrow c \ne 1\ \text{y}\ a = 0`, reason: "Juntamos los dos casos: b puede ser cualquiera." },
        ],
      }}
      reto={{
        titulo: "Reto: juntar las dos rectas",
        lead: (
          <>
            Cambia c hasta que <M tex="\begin{pmatrix} 1 & 1 \\ 0 & c \end{pmatrix}" /> deje de ser diagonalizable.
          </>
        ),
        caption: "Se dibujan las rectas propias S(1) y S(c). Hacen falta dos distintas para tener una base del plano.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure c={state.c} solved={result?.ok === true} onChange={(c) => setState({ c, checked: false })} />,
      }}
    />
  );
}
