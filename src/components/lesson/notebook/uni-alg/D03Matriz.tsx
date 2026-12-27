"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPaso, Hoja, MatrizSvg, MesaFilas } from "./matriz";
import { D03_DOUBTS } from "./tema4-dudas";
import { LEVEL, R3, checkR3, type Matriz } from "./tema4";

/** Álgebra Lineal · Tema 4 · 3. Matriz asociada en las bases canónicas y respecto de dos bases cualesquiera. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R3], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 3 && m.every((f) => Array.isArray(f) && f.length === 5 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.historia) && s.historia.length >= 1 && s.historia.length <= 40 && s.historia.every(esMatriz);
  return { historia: ok ? (s.historia as Matriz[]) : [R3], checked: s.checked === true };
};

/** T(x; y; z) = (x + 2y; 3z − x): las columnas de A son T(e₁), T(e₂) y T(e₃). */
function CanonicaFigure({ beat }: { beat: number }) {
  const col = (j: number) => (j === 0 ? CAL.fTint : j === 1 ? CAL.gTint : CAL.pTint);
  return (
    <Hoja label="La matriz de T(x; y; z) = (x + 2y; 3z − x) tiene en columnas T(e₁), T(e₂) y T(e₃)">
      <text x={30} y={34} fontSize={15} fill={CAL.ink}>
        T(x; y; z) = (x + 2y; 3z − x)
      </text>
      <text x={30} y={74} fontSize={14} fill={CAL.f}>
        T(e₁) = (1; −1)
      </text>
      <text x={30} y={100} fontSize={14} fill={CAL.g}>
        T(e₂) = (2; 0)
      </text>
      <text x={30} y={126} fontSize={14} fill={CAL.p}>
        T(e₃) = (0; 3)
      </text>
      {beat >= 1 && (
        <>
          <FlechaPaso x={170} y={100} w={50} label="columnas" />
          <text x={240} y={60} fontSize={13} fill={CAL.muted}>
            A; 2 × 3
          </text>
          <MatrizSvg x={232} y={70} filas={[[1, 2, 0], [-1, 0, 3]]} cw={44} marca={(_, j) => col(j)} />
          <text x={240} y={196} textAnchor="middle" fontSize={16} fill={CAL.ink}>
            Y = A X
          </text>
          <text x={240} y={232} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            T de ℝ³ en ℝ²: 3 columnas, una por vector de la base de salida;
          </text>
          <text x={240} y={252} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            2 filas, una por coordenada de llegada.
          </text>
        </>
      )}
    </Hoja>
  );
}

function DosBasesFigure({ beat }: { beat: number }) {
  const caja = (x: number, y: number, texto: string, color: string, fill: string) => (
    <g>
      <rect x={x} y={y} width={130} height={44} rx={10} fill={fill} stroke={color} strokeWidth={1.6} />
      <text x={x + 65} y={y + 28} textAnchor="middle" fontSize={16} fill={color}>
        {texto}
      </text>
    </g>
  );
  return (
    <Hoja label="Respecto de B en V y B′ en W: la columna j son las coordenadas en B′ de la imagen del vector j de B">
      {caja(30, 50, "X en base B", CAL.f, CAL.fTint)}
      {caja(320, 50, "Y en base B′", CAL.g, CAL.gTint)}
      <FlechaPaso x={170} y={72} w={140} label="M_{BB′}(T)" color={CAL.p} />
      {beat >= 1 && (
        <>
          <text x={240} y={150} textAnchor="middle" fontSize={15} fill={CAL.ink}>
            {hsub("columna j = coordenadas en B′ de T(u_j)")}
          </text>
          <text x={240} y={190} textAnchor="middle" fontSize={17} fill={CAL.ok}>
            {hsub("Y_{B′} = M_{BB′} X_B")}
          </text>
          <text x={240} y={246} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            La matriz depende de las bases; la aplicación es la misma.
          </text>
        </>
      )}
    </Hoja>
  );
}

function GaussFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con los datos en filas, (vectores | imágenes), Gauss-Jordan deja (I | imágenes de la base canónica)">
      <text x={30} y={34} fontSize={13} fill={CAL.muted}>
        Cada fila: un vector y su imagen
      </text>
      <MatrizSvg x={14} y={50} filas={[[1, 1, 3, 1], [1, -1, 1, -1]]} cw={36} sep={2} />
      <text x={30} y={140} fontSize={13} fill={CAL.muted}>
        T(1; 1) = (3; 1);  T(1; −1) = (1; −1)
      </text>
      {beat >= 1 && (
        <>
          <FlechaPaso x={186} y={80} w={80} label="Gauss-Jordan" />
          <MatrizSvg x={276} y={50} filas={[[1, 0, 2, 0], [0, 1, 1, 1]]} cw={36} sep={2} marca={(_, j) => (j >= 2 ? CAL.okTint : undefined)} />
          <text x={240} y={196} textAnchor="middle" fontSize={15} fill={CAL.ok}>
            T(e₁) = (2; 0);   T(e₂) = (1; 1)
          </text>
          <text x={240} y={236} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            A la derecha queda la traspuesta de A:
          </text>
          <text x={240} y={256} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            sus filas son las columnas de la matriz.
          </text>
        </>
      )}
    </Hoja>
  );
}

export default function D03Matriz() {
  const [state, setState] = useNotebookState("alg4-03", INITIAL, validate);
  const actual = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR3(actual) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La matriz en las bases canónicas", beats: 2, tutor: { doubts: D03_DOUBTS[0] } },
    { title: "Respecto de dos bases cualesquiera", beats: 2, tutor: { doubts: D03_DOUBTS[1] } },
    { title: "Datos sueltos por Gauss-Jordan", beats: 2, tutor: { doubts: D03_DOUBTS[2] } },
    { title: "Cómo se calcula: la matriz con datos de examen", tutor: { doubts: D03_DOUBTS[3] } },
    { title: "Reto: la matriz desde tres datos", done: solved, tutor: { doubts: D03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-03" title="Matriz asociada" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; las imágenes, en columnas">La matriz en las bases canónicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>matriz asociada</strong> a <M tex="T: \mathbb{R}^n \to \mathbb{R}^m" /> tiene en la columna j la imagen <M tex="T(e_j)" />. Es de tamaño m × n.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con ella, la imagen de cualquier vector es un producto:</p>
                    <Formula tex={String.raw`Y = A\,X`} />
                    <Note tone="blue">Al revés también: cada matriz m × n define una aplicación lineal de ℝⁿ en ℝᵐ.</Note>
                  </Reveal>
                </div>
                <div>
                  <CanonicaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; coordenadas a la entrada y a la salida">Respecto de dos bases cualesquiera</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con una base <M tex="B = \{u_1, \dots, u_n\}" /> en V y otra B′ en W, la matriz <M tex="M_{BB'}(T)" /> tiene en la columna j las coordenadas en B′ de <M tex="T(u_j)" />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Trabaja con coordenadas: multiplica las de v en B y da las de T(v) en B′.</p>
                    <Formula tex={String.raw`Y_{B'} = M_{BB'}(T)\, X_B`} />
                    <Note tone="blue">Sirve igual para polinomios o matrices: todo se pasa a coordenadas.</Note>
                  </Reveal>
                </div>
                <div>
                  <DosBasesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un método para no despejar a mano">Datos sueltos por Gauss-Jordan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si los datos son las imágenes de una base cualquiera, se escribe cada vector en una fila y su imagen al lado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las operaciones de fila combinan los vectores y, a la vez, sus imágenes. Al llegar a la identidad a la izquierda, cada fila dice <M tex="e_i \mid T(e_i)" />.
                    </p>
                    <Note tone="blue">Funciona porque la imagen de una combinación es la combinación de las imágenes.</Note>
                  </Reveal>
                </div>
                <div>
                  <GaussFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la matriz con datos de examen</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    <M tex="T: \mathbb{R}^3 \to \mathbb{R}^4" /> cumple <M tex="e_1 + e_3 \in \ker T" />, <M tex="T(e_1 + e_2) = e'_2 + e'_3" /> y <M tex="T(e_3) = e'_2 + e'_4" />. Halla su matriz en las canónicas y respecto de <M tex="B_1 = \{e_1 + e_3, e_1 + e_2, e_3\}" /> y la canónica C.
                  </p>
                  <p className="nb-caption">Respecto de B₁ los datos ya son las columnas.</p>
                </div>
                <WorkedSteps
                  id="alg4-03-calculo"
                  steps={[
                    { tex: String.raw`M_{B_1C} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}`, reason: "Ponemos en columnas las imágenes de los vectores de B₁: 0, (0, 1, 1, 0) y (0, 1, 0, 1)." },
                    { tex: String.raw`T(e_1) = -T(e_3) = (0, -1, 0, -1)`, reason: "Despejamos con T(e₁) + T(e₃) = 0." },
                    { tex: String.raw`T(e_2) = (0, 1, 1, 0) - T(e_1) = (0, 2, 1, 1)`, reason: "Restamos T(e₁) a T(e₁ + e₂)." },
                    { tex: String.raw`A = \begin{pmatrix} 0 & 0 & 0 \\ -1 & 2 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}`, reason: "Ponemos en columnas T(e₁), T(e₂) y T(e₃)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la matriz desde tres datos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">T(1, 0, 1) = (0, 0), T(1, 1, 0) = (1, 1) y T(0, 0, 1) = (1, 0). Cada fila es un vector y su imagen. Opera filas hasta dejar la identidad a la izquierda.</p>
                <p className="nb-caption">A la derecha quedarán T(e₁), T(e₂) y T(e₃): las columnas de la matriz.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MesaFilas
                  label="Reto: llevar (vectores | imágenes) a (I | imágenes de la base canónica)"
                  historia={state.historia}
                  sep={3}
                  cw={42}
                  solved={solved}
                  onChange={(historia) => setState({ historia, checked: false })}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
