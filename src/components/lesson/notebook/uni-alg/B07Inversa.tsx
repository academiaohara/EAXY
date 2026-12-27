"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Plano, Poligono, Vector } from "./plano";
import { FlechaPaso, Hoja, MatrizSvg, MesaFilas } from "./matriz";
import { B07_DOUBTS } from "./tema2-dudas";
import { LEVEL, R7, checkR7, type Matriz } from "./tema2";

/** Álgebra Lineal · Tema 2 · 7. Matriz inversa: deshacer, Gauss-Jordan y adjuntos. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R7], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 2 && m.every((f) => Array.isArray(f) && f.length === 4 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const historia = Array.isArray(s.historia) && s.historia.length > 0 && s.historia.every(esMatriz) ? s.historia : [R7];
  return { historia, checked: s.checked === true };
};

function DeshacerFigure({ beat }: { beat: number }) {
  return (
    <Plano label="A lleva el cuadrado al paralelogramo; la inversa lo devuelve" centro={[1.4, 2]} alto={5.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.f} fill={CAL.fTint} dashed={beat >= 1} />
          <Rotulo e={e} x={0.5} y={0.5} color={CAL.f}>I</Rotulo>
          <Poligono e={e} pts={[[0, 0], [1, 1], [3, 4], [2, 3]]} color={CAL.p} fill={CAL.pTint} />
          <Vector e={e} b={[1, 1]} color={CAL.p} />
          <Vector e={e} b={[2, 3]} color={CAL.p} />
          <Rotulo e={e} x={2} y={2.2} color={CAL.p}>A</Rotulo>
          {beat >= 1 && (
            <Rotulo e={e} x={1.5} y={0.5} color={CAL.ok} anchor="start">
              La inversa lo devuelve al cuadrado
            </Rotulo>
          )}
        </>
      )}
    </Plano>
  );
}

function GaussJordanFigure({ beat }: { beat: number }) {
  const cw = 34;
  return (
    <Hoja label="Gauss-Jordan: de (A | I) a (I | A⁻¹)">
      <MatrizSvg x={4} y={60} filas={[[1, 2, 1, 0], [1, 3, 0, 1]]} sep={2} cw={cw} ch={34} fontSize={16} marca={(_, j) => (j < 2 ? CAL.fTint : CAL.gTint)} />
      {beat >= 1 && (
        <>
          <FlechaPaso x={162} y={94} w={44} label="F₂ − F₁" />
          <MatrizSvg x={210} y={60} filas={[[1, 2, 1, 0], [0, 1, -1, 1]]} sep={2} cw={cw} ch={34} fontSize={16} pivotes={[[0, 0], [1, 1]]} />
        </>
      )}
      {beat >= 2 && (
        <>
          <FlechaPaso x={124} y={214} w={44} label="F₁ − 2F₂" />
          <MatrizSvg x={172} y={180} filas={[[1, 0, 3, -2], [0, 1, -1, 1]]} sep={2} cw={cw} ch={34} fontSize={16} marca={(_, j) => (j < 2 ? CAL.okTint : CAL.pTint)} />
          <text x={240} y={280} textAnchor="middle" fontSize={14} fill={CAL.ok}>
            A la izquierda, I; a la derecha, A⁻¹
          </text>
        </>
      )}
    </Hoja>
  );
}

function AdjuntaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Inversa de una 2 × 2: se cambian los de la diagonal, se cambia el signo de los otros y se divide entre el determinante">
      <MatrizSvg x={40} y={80} filas={[["a", "b"], ["c", "d"]]} cw={44} ch={40} />
      <FlechaPaso x={160} y={120} w={60} />
      <text x={232} y={126} fontSize={18} fill={CAL.ink}>
        1 / (ad − bc) ·
      </text>
      <MatrizSvg x={360} y={80} filas={[["d", "−b"], ["−c", "a"]]} cw={44} ch={40} marca={(i, j) => (beat >= 1 ? (i === j ? CAL.okTint : CAL.badTint) : undefined)} />
      {beat >= 1 && (
        <text x={240} y={230} textAnchor="middle" fontSize={14} fill={CAL.muted}>
          Verde: se intercambian; rojo: cambian de signo
        </text>
      )}
    </Hoja>
  );
}

export default function B07Inversa() {
  const [state, setState] = useNotebookState("alg2-07", INITIAL, validate);
  const m = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR7(m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La matriz inversa", beats: 2, tutor: { doubts: B07_DOUBTS[0] } },
    { title: "Gauss-Jordan: de (A | I) a (I | A⁻¹)", beats: 3, tutor: { doubts: B07_DOUBTS[1] } },
    { title: "Con adjuntos", beats: 2, tutor: { doubts: B07_DOUBTS[2] } },
    { title: "Cómo se calcula: una inversa 3 × 3 con adjuntos", tutor: { doubts: B07_DOUBTS[3] } },
    { title: "Reto: llegar a la identidad", done: solved, tutor: { doubts: B07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg2-07" title="Matriz inversa" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la matriz que deshace">La matriz inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>inversa</strong> de una matriz cuadrada A es la que, multiplicada por ella, da la identidad:</p>
                    <Formula tex={String.raw`A A^{-1} = A^{-1} A = I`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Existe si y solo si <M tex="\det A \ne 0" />: si A aplasta el plano, ya no se puede deshacer. Entonces A es <strong>inversible</strong> (o regular).</p>
                    <Note tone="blue">(AB)⁻¹ = B⁻¹A⁻¹: para deshacer dos pasos se deshace primero el último.</Note>
                  </Reveal>
                </div>
                <div>
                  <DeshacerFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; las mismas operaciones a los dos lados">Gauss-Jordan: de (A | I) a (I | A⁻¹)</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe A con la identidad al lado y se hacen operaciones de fila sobre las dos a la vez.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Primero, ceros bajo la diagonal, como en Gauss.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Después, ceros encima, y se dividen las filas para dejar unos. Cuando a la izquierda queda I, a la derecha está <M tex="A^{-1}" />.</p>
                    <Note tone="blue">Si a la izquierda aparece una fila de ceros, A no tiene inversa.</Note>
                  </Reveal>
                </div>
                <div>
                  <GaussJordanFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; la fórmula general">Con adjuntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se sustituye cada elemento por su adjunto, se traspone y se divide entre el determinante:</p>
                    <Formula tex={String.raw`A^{-1} = \frac{1}{\det A}\,\operatorname{Adj}(A)^t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En orden 2 queda una regla corta: se intercambian los de la diagonal, se cambia el signo de los otros dos y se divide entre ad − bc.</p>
                  </Reveal>
                </div>
                <div>
                  <AdjuntaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una inversa 3 × 3 con adjuntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se calcula la inversa de <M tex="P = \begin{pmatrix} 1 & 3 & 4 \\ -2 & -5 & -3 \\ 1 & 4 & 10 \end{pmatrix}" />.</p>
                  <p className="nb-caption">Primero el determinante: si es 0, no hay inversa.</p>
                </div>
                <WorkedSteps
                  id="alg2-07-calculo"
                  steps={[
                    { tex: String.raw`\det P = 1(-50 + 12) - 3(-20 + 3) + 4(-8 + 5) = 1`, reason: "Desarrollamos por la primera fila: no es 0, así que existe la inversa." },
                    { tex: String.raw`A_{11} = -38,\ A_{12} = 17,\ A_{13} = -3`, reason: "Calculamos los adjuntos de la primera fila, con su signo." },
                    { tex: String.raw`A_{21} = -14,\ A_{22} = 6,\ A_{23} = -1;\quad A_{31} = 11,\ A_{32} = -5,\ A_{33} = 1`, reason: "Hacemos lo mismo con las otras dos filas." },
                    { tex: String.raw`P^{-1} = \frac{1}{1}\begin{pmatrix} -38 & -14 & 11 \\ 17 & 6 & -5 \\ -3 & -1 & 1 \end{pmatrix}`, reason: "Trasponemos la matriz de adjuntos y dividimos entre det P = 1." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: llegar a la identidad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con operaciones de fila sobre (A | I), deja la identidad a la izquierda y lee la inversa a la derecha.</p>
                <p className="nb-caption">Primero un cero bajo la diagonal y después otro encima.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MesaFilas
                  label="Reto: Gauss-Jordan sobre (A | I) con A = (1 2; 1 3)"
                  historia={state.historia}
                  sep={2}
                  cw={44}
                  solved={solved}
                  onChange={(historia) => setState({ historia, checked: false })}
                  pie={[`Derecha: (${n(m[0]![2]!)} ${n(m[0]![3]!)}; ${n(m[1]![2]!)} ${n(m[1]![3]!)})`]}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
