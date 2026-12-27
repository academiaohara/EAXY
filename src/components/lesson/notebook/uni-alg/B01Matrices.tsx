"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Poligono, Vector, type Cx } from "./plano";
import { FlechaPaso, Hoja, MatrizSvg } from "./matriz";
import { B01_DOUBTS } from "./tema2-dudas";
import { LEVEL, R1, checkR1 } from "./tema2";

/** Álgebra Lineal · Tema 2 · 1. Matrices: tipos, traspuesta, producto y la matriz como transformación del plano. */

type State = { c1: Cx; c2: Cx; checked: boolean };
const INITIAL: State = { c1: R1.c1, c2: R1.c2, checked: false };
const enRejilla = (v: unknown, fallback: Cx): Cx =>
  Array.isArray(v) && v.length === 2 && v.every((t) => Number.isInteger(t) && t >= -3 && t <= 4) ? (v as Cx) : fallback;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c1: enRejilla(s.c1, R1.c1), c2: enRejilla(s.c2, R1.c2), checked: s.checked === true };
};

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una matriz 2 × 3, su traspuesta 3 × 2 y una matriz simétrica">
      <text x={40} y={30} fontSize={13} fill={CAL.muted}>
        A; 2 filas y 3 columnas
      </text>
      <MatrizSvg x={30} y={42} filas={[[1, 4, -2], [0, 3, 5]]} marca={(i) => (beat >= 1 && i === 0 ? CAL.fTint : undefined)} />
      {beat >= 1 && (
        <>
          <FlechaPaso x={186} y={72} label="traspuesta" />
          <text x={270} y={30} fontSize={13} fill={CAL.muted}>
            {"Aᵗ; 3 × 2"}
          </text>
          <MatrizSvg x={262} y={42} filas={[[1, 0], [4, 3], [-2, 5]]} marca={(_, j) => (j === 0 ? CAL.fTint : undefined)} />
        </>
      )}
      {beat >= 2 && (
        <>
          <text x={40} y={170} fontSize={13} fill={CAL.muted}>
            S simétrica: S = Sᵗ
          </text>
          <MatrizSvg
            x={30}
            y={182}
            filas={[[2, 7, -1], [7, 0, 4], [-1, 4, 3]]}
            marca={(i, j) => (i === j ? CAL.okTint : (i === 0 && j === 1) || (i === 1 && j === 0) ? CAL.pTint : (i === 1 && j === 2) || (i === 2 && j === 1) ? CAL.gTint : undefined)}
          />
          <text x={200} y={215} fontSize={13} fill={CAL.ink}>
            Lo de encima de la diagonal
          </text>
          <text x={200} y={235} fontSize={13} fill={CAL.ink}>
            se repite debajo, como en un espejo.
          </text>
        </>
      )}
    </Hoja>
  );
}

function ProductoFigure({ beat }: { beat: number }) {
  const fila = (i: number) => (beat >= 1 && i === 0 ? CAL.fTint : undefined);
  return (
    <Hoja label="Producto de una matriz 2 × 3 por una 3 × 2: fila por columna">
      <text x={30} y={40} fontSize={13} fill={CAL.muted}>
        2 × 3
      </text>
      <MatrizSvg x={20} y={90} filas={[[1, 2, 0], [3, -1, 2]]} cw={38} marca={(i) => fila(i)} />
      <text x={160} y={125} fontSize={18} fill={CAL.ink}>
        ·
      </text>
      <text x={180} y={40} fontSize={13} fill={CAL.muted}>
        3 × 2
      </text>
      <MatrizSvg x={172} y={75} filas={[[2, 1], [0, 1], [1, 3]]} cw={38} marca={(_, j) => (beat >= 1 && j === 1 ? CAL.gTint : undefined)} />
      <text x={286} y={125} fontSize={18} fill={CAL.ink}>
        =
      </text>
      <text x={310} y={40} fontSize={13} fill={CAL.muted}>
        2 × 2
      </text>
      <MatrizSvg
        x={302}
        y={90}
        filas={beat >= 2 ? [[2, 3], [8, 8]] : [["", beat >= 1 ? "?" : ""], ["", ""]]}
        cw={38}
        marca={(i, j) => (beat >= 1 && i === 0 && j === 1 ? CAL.pTint : undefined)}
      />
      {beat >= 1 && (
        <text x={240} y={230} textAnchor="middle" fontSize={15} fill={CAL.p}>
          fila 1 · columna 2 = 1·1 + 2·1 + 0·3 = 3
        </text>
      )}
      {beat >= 2 && (
        <text x={240} y={262} textAnchor="middle" fontSize={13} fill={CAL.muted}>
          Las columnas de la primera tienen que ser tantas como las filas de la segunda.
        </text>
      )}
    </Hoja>
  );
}

function TransformaFigure({ beat }: { beat: number }) {
  const c1: Cx = [1, 0];
  const c2: Cx = [1, 2];
  return (
    <Plano label="La matriz (1 1; 0 2) lleva el cuadrado unidad a un paralelogramo" centro={[1, 1]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.muted} fill={CAL.card} />
          <Vector e={e} b={[1, 0]} color={beat >= 1 ? CAL.muted : CAL.f} />
          <Vector e={e} b={[0, 1]} color={beat >= 1 ? CAL.muted : CAL.g} />
          <Rotulo e={e} x={1} y={0} dx={4} dy={16} color={CAL.muted} anchor="start">e₁</Rotulo>
          <Rotulo e={e} x={0} y={1} dx={-6} dy={0} color={CAL.muted} anchor="end">e₂</Rotulo>
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={CAL.p} fill={CAL.pTint} />
              <Vector e={e} b={c1} color={CAL.f} />
              <Vector e={e} b={c2} color={CAL.g} />
              <Rotulo e={e} x={c2[0]} y={c2[1]} dx={8} dy={-4} color={CAL.g} anchor="start">A·e₂ = (1; 2)</Rotulo>
              <Rotulo e={e} x={c1[0]} y={c1[1]} dx={8} dy={-8} color={CAL.f} anchor="start">A·e₁ = (1; 0)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ c1, c2, solved, onChange }: { c1: Cx; c2: Cx; solved: boolean; onChange: (c1: Cx, c2: Cx) => void }) {
  const obj1: Cx = [2, 1];
  const obj2: Cx = [1, 2];
  return (
    <Plano
      label="Reto: la matriz que lleva el cuadrado al paralelogramo de vértices (2; 1) y (1; 2)"
      centro={[0.5, 0]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={318} y={244} w={150} lines={[`A = (${c1[0]}  ${c2[0]};  ${c1[1]}  ${c2[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], obj1, [3, 3], obj2]} color={CAL.muted} dashed fill={CAL.card} />
          <Rotulo e={e} x={2} y={1} dx={8} dy={10} color={CAL.muted} anchor="start">(2; 1)</Rotulo>
          <Rotulo e={e} x={1} y={2} dx={-8} dy={-2} color={CAL.muted} anchor="end">(1; 2)</Rotulo>
          <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={solved ? CAL.ok : CAL.p} fill={solved ? CAL.okTint : CAL.pTint} />
          <Vector e={e} b={c1} color={CAL.f} />
          <Vector e={e} b={c2} color={CAL.g} />
          <ArrastreRejilla e={e} z={c1} label={`Primera columna, imagen de e₁: (${c1[0]}; ${c1[1]})`} min={R1.min} max={R1.max} color={CAL.f} onChange={(z) => onChange(z, c2)} />
          <ArrastreRejilla e={e} z={c2} label={`Segunda columna, imagen de e₂: (${c2[0]}; ${c2[1]})`} min={R1.min} max={R1.max} color={CAL.g} onChange={(z) => onChange(c1, z)} />
        </>
      )}
    </Plano>
  );
}

export default function B01Matrices() {
  const [state, setState] = useNotebookState("alg2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.c1, state.c2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Matrices, traspuesta y simétricas", beats: 3, tutor: { doubts: B01_DOUBTS[0] } },
    { title: "El producto: fila por columna", beats: 3, tutor: { doubts: B01_DOUBTS[1] } },
    { title: "Una matriz mueve el plano", beats: 2, tutor: { doubts: B01_DOUBTS[2] } },
    { title: "Cómo se calcula: un producto que existe y otro que no", tutor: { doubts: B01_DOUBTS[3] } },
    { title: "Reto: la matriz del paralelogramo", done: solved, tutor: { doubts: B01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-01" title="Matrices y operaciones" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; números en filas y columnas">Matrices, traspuesta y simétricas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una matriz <M tex="m \times n" /> es una tabla de m filas y n columnas. El elemento de la fila i y la columna j se escribe <M tex="a_{ij}" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>traspuesta</strong> cambia filas por columnas: la fila 1 de A es la columna 1 de Aᵗ.</p>
                    <Formula tex={String.raw`(A^t)_{ij} = a_{ji}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Una matriz cuadrada es <strong>simétrica</strong> si coincide con su traspuesta: es un espejo respecto de la diagonal principal.</p>
                    <Note tone="blue">Otras cuadradas con nombre: diagonal (ceros fuera de la diagonal), triangular (ceros a un lado) e identidad I (unos en la diagonal).</Note>
                  </Reveal>
                </div>
                <div>
                  <TiposFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada casilla es una fila por una columna">El producto: fila por columna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Suma y producto por un número se hacen casilla a casilla. El producto de matrices, no: se puede hacer si las columnas de A son tantas como las filas de B.</p>
                    <Formula tex={String.raw`(m \times n)\cdot(n \times p) = m \times p`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La casilla (i; j) del producto es la fila i de A por la columna j de B: se multiplican pareja a pareja y se suma.</p>
                    <Formula tex={String.raw`(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En general <M tex="AB \ne BA" />: a veces uno de los dos ni siquiera existe. También <M tex="(AB)^t = B^t A^t" />, con el orden cambiado.</p>
                  </Reveal>
                </div>
                <div>
                  <ProductoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las columnas son imágenes">Una matriz mueve el plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una matriz 2 × 2 multiplica a cada vector (x; y) y lo lleva a otro. Al vector <M tex="e_1 = (1;\,0)" /> lo lleva a la primera columna, y a <M tex="e_2" />, a la segunda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el cuadrado de lados <M tex="e_1" /> y <M tex="e_2" /> se convierte en el paralelogramo de las dos columnas.</p>
                    <Formula tex={String.raw`\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}`} />
                    <Note tone="blue">Multiplicar AB es hacer primero B y después A: por eso el orden importa.</Note>
                  </Reveal>
                </div>
                <div>
                  <TransformaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un producto que existe y otro que no</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con <M tex="A = \begin{pmatrix} 2 & 1 & -1 \\ 1 & 0 & -1 \end{pmatrix}" /> y <M tex="B = \begin{pmatrix} 1 & -1 \\ 2 & 5 \end{pmatrix}" />, se calculan AB y BA si existen.</p>
                  <p className="nb-caption">Lo primero es mirar los tamaños.</p>
                </div>
                <WorkedSteps
                  id="alg2-01-calculo"
                  steps={[
                    { tex: String.raw`A:\ 2 \times 3,\quad B:\ 2 \times 2`, reason: "Escribimos los tamaños." },
                    { tex: String.raw`AB:\ (2 \times 3)(2 \times 2)\ \text{no existe}`, reason: "A tiene 3 columnas y B 2 filas: no encajan." },
                    { tex: String.raw`BA:\ (2 \times 2)(2 \times 3) = 2 \times 3`, reason: "B tiene 2 columnas y A 2 filas: sí encajan." },
                    { tex: String.raw`\text{fila 1}:\ (1 \cdot 2 - 1 \cdot 1;\ 1 \cdot 1 - 1 \cdot 0;\ -1 + 1)`, reason: "Multiplicamos la fila 1 de B por cada columna de A." },
                    { tex: String.raw`BA = \begin{pmatrix} 1 & 1 & 0 \\ 9 & 2 & -7 \end{pmatrix}`, reason: "Hacemos lo mismo con la fila 2 de B." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la matriz del paralelogramo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve las dos columnas de A para que el cuadrado unidad se convierta en el paralelogramo gris y e₁ vaya a (2; 1).</p>
                <p className="nb-caption">La azul es la imagen de e₁ y la amarilla, la de e₂. Cada asa salta de nudo en nudo; con el teclado se mueven con las flechas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c1={state.c1} c2={state.c2} solved={solved} onChange={(c1, c2) => setState({ c1, c2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
