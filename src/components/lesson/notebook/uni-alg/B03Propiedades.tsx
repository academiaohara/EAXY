"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Plano, Poligono, Vector, type Cx } from "./plano";
import { Hoja, MatrizSvg, MesaFilas } from "./matriz";
import { B03_DOUBTS } from "./tema2-dudas";
import { LEVEL, R3, checkR3, det, esTriangular, type Matriz } from "./tema2";

/** Álgebra Lineal · Tema 2 · 3. Propiedades del determinante, hacer ceros y desarrollo por adjuntos. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R3], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 3 && m.every((f) => Array.isArray(f) && f.length === 3 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const historia = Array.isArray(s.historia) && s.historia.length > 0 && s.historia.every(esMatriz) ? s.historia : [R3];
  return { historia, checked: s.checked === true };
};

function CizallaFigure({ beat }: { beat: number }) {
  const a: Cx = [2, 1];
  const b: Cx = [1, 2];
  const b2: Cx = [b[0] - 0.5 * a[0], b[1] - 0.5 * a[1]];
  return (
    <Plano label="Sumar a una fila un múltiplo de otra desliza el paralelogramo sin cambiar su área" centro={[1.2, 1]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], a, [a[0] + b[0], a[1] + b[1]], b]} color={CAL.f} fill={CAL.fTint} dashed={beat >= 1} />
          <Vector e={e} b={a} color={CAL.f} />
          {beat === 0 && <Vector e={e} b={b} color={CAL.g} />}
          <Rotulo e={e} x={1.5} y={1.5} color={CAL.f}>área 3</Rotulo>
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[0, 0], a, [a[0] + b2[0], a[1] + b2[1]], b2]} color={CAL.ok} fill={CAL.okTint} />
              <Vector e={e} b={b2} color={CAL.ok} />
              <Rotulo e={e} x={b2[0]} y={b2[1]} dx={-8} dy={-4} color={CAL.ok} anchor="end">F₂ − ½F₁</Rotulo>
              <Rotulo e={e} x={1} y={1.1} color={CAL.ok}>sigue siendo 3</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function ProductoFigure({ beat }: { beat: number }) {
  return (
    <Plano label="El cuadrado unidad, por B (área 2) y luego por A (área 3·2 = 6)" centro={[1.6, 1.5]} alto={4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.muted} fill={CAL.card} />
          <Rotulo e={e} x={0.5} y={0.5} color={CAL.muted}>1</Rotulo>
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[0, 0], [2, 0], [2, 1], [0, 1]]} color={CAL.g} dashed />
              <Rotulo e={e} x={1.6} y={0.5} color={CAL.g}>B: 2</Rotulo>
              <Poligono e={e} pts={[[0, 0], [2, 0], [3, 3], [1, 3]]} color={CAL.p} fill={CAL.pTint} />
              <Rotulo e={e} x={1.6} y={1.9} color={CAL.p}>AB: 6</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function AdjuntoFigure({ beat }: { beat: number }) {
  const cw = 54;
  const ch = 44;
  const x0 = 40;
  const y0 = 70;
  return (
    <Hoja label="Signos de los adjuntos en damero y menor que se obtiene al tachar fila y columna">
      <text x={x0 + 10} y={50} fontSize={13} fill={CAL.muted}>
        Signos (−1)^(i+j)
      </text>
      <MatrizSvg
        x={x0}
        y={y0}
        filas={[["+", "−", "+"], ["−", "+", "−"], ["+", "−", "+"]]}
        cw={cw}
        ch={ch}
        color={CAL.ink}
        marca={(i, j) => ((i + j) % 2 === 0 ? CAL.okTint : CAL.badTint)}
      />
      {beat >= 1 && (
        <>
          <text x={270} y={50} fontSize={13} fill={CAL.muted}>
            Menor M_12: tacha fila 1 y columna 2
          </text>
          <MatrizSvg x={262} y={y0} filas={[[1, 2, -1], [2, 5, 1], [-1, 1, 4]]} cw={cw - 8} ch={ch} marca={(i, j) => (i === 0 || j === 1 ? CAL.card : undefined)} />
          <line x1={270} y1={y0 + ch / 2} x2={262 + 20 + 3 * (cw - 8)} y2={y0 + ch / 2} stroke={CAL.bad} strokeWidth={2} />
          <line x1={262 + 10 + 1.5 * (cw - 8)} y1={y0 + 4} x2={262 + 10 + 1.5 * (cw - 8)} y2={y0 + 3 * ch - 4} stroke={CAL.bad} strokeWidth={2} />
        </>
      )}
      {beat >= 2 && (
        <text x={240} y={262} textAnchor="middle" fontSize={15} fill={CAL.p}>
          {"A_12 = −M_12 = −(2·4 − 1·(−1)) = −9"}
        </text>
      )}
    </Hoja>
  );
}

export default function B03Propiedades() {
  const [state, setState] = useNotebookState("alg2-03", INITIAL, validate);
  const m = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR3(m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Lo que hacen las operaciones de fila", beats: 2, tutor: { doubts: B03_DOUBTS[0] } },
    { title: "Producto, traspuesta e inversa", beats: 2, tutor: { doubts: B03_DOUBTS[1] } },
    { title: "Desarrollo por adjuntos", beats: 3, tutor: { doubts: B03_DOUBTS[2] } },
    { title: "Cómo se calcula: hacer ceros y multiplicar la diagonal", tutor: { doubts: B03_DOUBTS[3] } },
    { title: "Reto: dejar la matriz triangular", done: solved, tutor: { doubts: B03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-03" title="Propiedades del determinante y adjuntos" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo cambia el determinante">Lo que hacen las operaciones de fila</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tres operaciones con filas, tres efectos:</p>
                    <ul>
                      <li>Intercambiar dos filas cambia el signo.</li>
                      <li>Multiplicar una fila por k multiplica el determinante por k.</li>
                      <li>Sumar a una fila un múltiplo de otra <strong>no lo cambia</strong>.</li>
                    </ul>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tercera es la útil: desliza el paralelogramo paralelo a un lado, con la misma base y la misma altura. Con ella se hacen ceros, y una matriz triangular tiene por determinante el producto de su diagonal.</p>
                    <Note tone="blue">Si dos filas son iguales o proporcionales, o hay una fila de ceros, el determinante es 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <CizallaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; las áreas se multiplican">Producto, traspuesta e inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si B multiplica las áreas por det B y luego A por det A, el producto las multiplica por los dos:</p>
                    <Formula tex={String.raw`\det(AB) = \det A \cdot \det B`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Además, filas y columnas juegan el mismo papel, y la inversa deshace el estiramiento:</p>
                    <Formula tex={String.raw`\det A^t = \det A, \qquad \det A^{-1} = \frac{1}{\det A}, \qquad \det(kA) = k^n \det A`} />
                    <Note tone="blue">det(A + B) no es det A + det B: esa propiedad no existe.</Note>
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
              <PageHeading eyebrow="Explicar; bajar de orden">Desarrollo por adjuntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>adjunto</strong> de <M tex="a_{ij}" /> es el determinante que queda al tachar su fila y su columna (el menor), con el signo del damero:</p>
                    <Formula tex={String.raw`A_{ij} = (-1)^{i + j}\, M_{ij}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El determinante es la suma de los elementos de una fila (o columna) por sus adjuntos:</p>
                    <Formula tex={String.raw`\det A = a_{i1}A_{i1} + a_{i2}A_{i2} + \cdots + a_{in}A_{in}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Conviene elegir la fila o la columna con más ceros: cada cero ahorra un determinante.</p>
                  </Reveal>
                </div>
                <div>
                  <AdjuntoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: hacer ceros y multiplicar la diagonal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El mismo determinante de la lección anterior, ahora haciendo ceros: <M tex="\begin{vmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ -1 & 1 & 4 \end{vmatrix}" />.</p>
                  <p className="nb-caption">Solo se usan operaciones Fᵢ + k·Fⱼ, que no cambian el determinante.</p>
                </div>
                <WorkedSteps
                  id="alg2-03-calculo"
                  steps={[
                    { tex: String.raw`F_2 - 2F_1,\ F_3 + F_1:\ \begin{vmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 3 & 3 \end{vmatrix}`, reason: "Hacemos ceros bajo el 1 de la primera columna." },
                    { tex: String.raw`F_3 - 3F_2:\ \begin{vmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 0 & -6 \end{vmatrix}`, reason: "Hacemos cero bajo el pivote de la segunda columna." },
                    { tex: String.raw`1 \cdot 1 \cdot (-6) = -6`, reason: "La matriz es triangular: multiplicamos la diagonal." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: dejar la matriz triangular</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con operaciones de fila, deja ceros bajo la diagonal y lee el determinante.</p>
                <p className="nb-caption">Elige la fila que cambia, la que se le suma y cuántas veces (k). Puedes deshacer cada paso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MesaFilas
                  label="Reto: operaciones de fila sobre una matriz 3 × 3"
                  historia={state.historia}
                  solved={solved}
                  onChange={(historia) => setState({ historia, checked: false })}
                  pie={[esTriangular(m) ? `Diagonal: ${n(m[0]![0]!)}·${n(m[1]![1]!)}·${n(m[2]![2]!)} = ${n(det(m))}` : `det = ${n(det(m))}`]}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
