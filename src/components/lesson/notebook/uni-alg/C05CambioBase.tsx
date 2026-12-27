"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPaso, Hoja, MatrizSvg, MesaFilas } from "./matriz";
import { C05_DOUBTS } from "./tema3-dudas";
import { LEVEL, R5, checkR5, type Matriz } from "./tema3";

/** Álgebra Lineal · Tema 3 · 5. Matriz de cambio de base, cambio entre dos bases y bases de polinomios. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R5], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 2 && m.every((f) => Array.isArray(f) && f.length === 3 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.historia) && s.historia.length >= 1 && s.historia.length <= 40 && s.historia.every(esMatriz);
  return { historia: ok ? (s.historia as Matriz[]) : [R5], checked: s.checked === true };
};

function MatrizCambioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La matriz de cambio de B a la canónica tiene en columnas los vectores de B; multiplica las coordenadas en B y da las canónicas">
      <text x={30} y={36} fontSize={15} fill={CAL.ink}>
        B = {"{"}u = (1, 1), v = (1, 2){"}"}
      </text>
      <text x={30} y={86} fontSize={13} fill={CAL.muted}>
        P: columnas u y v
      </text>
      <MatrizSvg x={30} y={98} filas={[[1, 1], [1, 2]]} cw={40} marca={(_, j) => (j === 0 ? CAL.fTint : CAL.gTint)} />
      {beat >= 1 && (
        <>
          <MatrizSvg x={150} y={98} filas={[["x₁"], ["x₂"]]} cw={34} />
          <text x={222} y={124} fontSize={18} fill={CAL.ink}>
            =
          </text>
          <MatrizSvg x={244} y={98} filas={[["x"], ["y"]]} cw={30} />
          <text x={30} y={200} fontSize={15} fill={CAL.ink}>
            P · X_B = X_C
          </text>
          <text x={30} y={232} fontSize={14} fill={CAL.muted}>
            (1; 2) en B: 1·u + 2·v = (3; 5) en la canónica.
          </text>
        </>
      )}
    </Hoja>
  );
}

function DosBasesFigure({ beat }: { beat: number }) {
  const caja = (x: number, y: number, texto: string, color: string, fill: string) => (
    <g>
      <rect x={x} y={y} width={110} height={44} rx={10} fill={fill} stroke={color} strokeWidth={1.6} />
      <text x={x + 55} y={y + 28} textAnchor="middle" fontSize={16} fill={color}>
        {texto}
      </text>
    </g>
  );
  return (
    <Hoja label="Para pasar de B₁ a B₂ se va a la canónica con P₁ y se vuelve con la inversa de P₂">
      {caja(20, 40, "X_B₁", CAL.f, CAL.fTint)}
      {caja(185, 40, "X_C", CAL.ink, CAL.card)}
      <FlechaPaso x={134} y={62} w={46} label="P₁" color={CAL.f} />
      {beat >= 1 && (
        <>
          {caja(350, 40, "X_B₂", CAL.g, CAL.gTint)}
          <FlechaPaso x={299} y={62} w={46} label="P₂⁻¹" color={CAL.g} />
          <text x={240} y={150} textAnchor="middle" fontSize={17} fill={CAL.ink}>
            P₁ X_B₁ = X_C = P₂ X_B₂
          </text>
          <text x={240} y={190} textAnchor="middle" fontSize={17} fill={CAL.ok}>
            X_B₂ = P₂⁻¹ P₁ X_B₁
          </text>
          <text x={240} y={250} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            En la práctica no se invierte: se resuelve el sistema P₂ X = X_C.
          </text>
        </>
      )}
    </Hoja>
  );
}

function PolinomiosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="En ℝ₂[x], los vectores de la base B = {1, 1 + x, 1 + x + x²} escritos en la base canónica forman las columnas de P">
      <text x={30} y={34} fontSize={15} fill={CAL.ink}>
        B = {"{"}1, 1 + x, 1 + x + x²{"}"}
      </text>
      <text x={30} y={70} fontSize={13} fill={CAL.muted}>
        Coeficientes en 1, x, x², en columnas
      </text>
      <MatrizSvg x={30} y={82} filas={[[1, 1, 1], [0, 1, 1], [0, 0, 1]]} cw={40} marca={(_, j) => (j === 0 ? CAL.fTint : j === 1 ? CAL.gTint : CAL.pTint)} />
      {beat >= 1 && (
        <>
          <text x={240} y={110} fontSize={15} fill={CAL.ink}>
            3 + 2x + x² = (3, 2, 1)_C
          </text>
          <text x={240} y={146} fontSize={15} fill={CAL.ok}>
            = 1 + (1 + x) + (1 + x + x²)
          </text>
          <text x={240} y={182} fontSize={15} fill={CAL.ok}>
            = (1, 1, 1)_B
          </text>
          <text x={240} y={250} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Con matrices de M₂ se hace igual, con cuatro coordenadas.
          </text>
        </>
      )}
    </Hoja>
  );
}

export default function C05CambioBase() {
  const [state, setState] = useNotebookState("alg3-05", INITIAL, validate);
  const actual = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR5(actual) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La matriz de cambio de base", beats: 2, tutor: { doubts: C05_DOUBTS[0] } },
    { title: "Entre dos bases", beats: 2, tutor: { doubts: C05_DOUBTS[1] } },
    { title: "Polinomios y matrices", beats: 2, tutor: { doubts: C05_DOUBTS[2] } },
    { title: "Cómo se calcula: de una base a otra en ℝ³", tutor: { doubts: C05_DOUBTS[3] } },
    { title: "Reto: coordenadas por Gauss-Jordan", done: solved, tutor: { doubts: C05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-05" title="Cambio de base" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; columnas que traducen coordenadas">La matriz de cambio de base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>matriz de cambio de base</strong> de B a la canónica C tiene en columnas las coordenadas de los vectores de B en C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicada por las coordenadas en B, da las coordenadas en C: es hacer la combinación lineal de las columnas.</p>
                    <Formula tex={String.raw`X_C = P\,X_B \qquad X_B = P^{-1} X_C`} />
                    <Note tone="blue">P siempre es inversible: sus columnas forman una base.</Note>
                  </Reveal>
                </div>
                <div>
                  <MatrizCambioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; pasando por la canónica">Entre dos bases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con dos bases B₁ y B₂, lo más seguro es pasar por la canónica: P₁ lleva las coordenadas en B₁ a C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desde C se llega a B₂ con la inversa de P₂. La matriz de cambio de B₁ a B₂ es el producto:</p>
                    <Formula tex={String.raw`P_{B_1 \to B_2} = P_2^{-1} P_1`} />
                    <Note tone="blue">Sus columnas son los vectores de B₁ escritos en coordenadas de B₂.</Note>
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
              <PageHeading eyebrow="Explicar; todo pasa a coordenadas">Polinomios y matrices</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En <M tex="\mathbb{R}_n[x]" /> la base canónica es 1, x, …, xⁿ. Las columnas de P son los coeficientes de cada polinomio de la base nueva.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las coordenadas de un polinomio en la base nueva salen de resolver P X = (sus coeficientes). En los exámenes cae en ℝ₃[x] y en M₂.</p>
                  </Reveal>
                </div>
                <div>
                  <PolinomiosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: de una base a otra en ℝ³</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Con <M tex="B_1 = \{(1,0,1), (1,1,1), (0,1,1)\}" /> y <M tex="B_2 = \{(1,1,2), (1,0,1), (1,1,0)\}" />, halla las coordenadas en B₂ de <M tex="v = (1, 1, 1)_{B_1}" />.
                  </p>
                  <p className="nb-caption">Se pasa a la canónica con P₁ y se resuelve el sistema con P₂.</p>
                </div>
                <WorkedSteps
                  id="alg3-05-calculo"
                  steps={[
                    { tex: String.raw`X_C = 1\,(1,0,1) + 1\,(1,1,1) + 1\,(0,1,1) = (2, 2, 3)`, reason: "Pasamos v a la canónica: es la combinación de los vectores de B₁." },
                    { tex: String.raw`a(1,1,2) + b(1,0,1) + c(1,1,0) = (2, 2, 3)`, reason: "Buscamos las coordenadas a, b, c en B₂." },
                    { tex: String.raw`a + b + c = 2,\quad a + c = 2,\quad 2a + b = 3`, reason: "Igualamos componente a componente." },
                    { tex: String.raw`b = 0,\quad a = \tfrac{3}{2},\quad c = \tfrac{1}{2}`, reason: "Restando las dos primeras sale b; luego a y c." },
                    { tex: String.raw`v = \left(\tfrac{3}{2},\ 0,\ \tfrac{1}{2}\right)_{B_2}`, reason: "Escribimos las coordenadas en B₂." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: coordenadas por Gauss-Jordan</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A la izquierda está P, con los vectores de B = {"{(1, 1), (1, 2)}"} en columnas, y a la derecha w = (3, 5). Opera filas hasta dejar la identidad a la izquierda.</p>
                <p className="nb-caption">Lo que queda a la derecha son las coordenadas de w en B.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MesaFilas
                  label="Reto: llevar (P | w) a (I | coordenadas en B)"
                  historia={state.historia}
                  sep={2}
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
