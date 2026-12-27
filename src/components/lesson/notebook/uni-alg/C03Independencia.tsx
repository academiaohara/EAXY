"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Plano, Vector } from "./plano";
import { Hoja, Linea, MatrizSvg, MesaFilas } from "./matriz";
import { C03_DOUBTS } from "./tema3-dudas";
import { LEVEL, R3, checkR3, type Matriz } from "./tema3";

/** Álgebra Lineal · Tema 3 · 3. Dependencia e independencia lineal; criterio del rango. */

type State = { historia: Matriz[]; checked: boolean };
const INITIAL: State = { historia: [R3], checked: false };
const esMatriz = (m: unknown): m is Matriz =>
  Array.isArray(m) && m.length === 3 && m.every((f) => Array.isArray(f) && f.length === 3 && f.every((v) => typeof v === "number" && Number.isFinite(v)));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.historia) && s.historia.length >= 1 && s.historia.length <= 40 && s.historia.every(esMatriz);
  return { historia: ok ? (s.historia as Matriz[]) : [R3], checked: s.checked === true };
};

function DefinicionFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Dos vectores alineados son dependientes; dos no alineados, independientes" centro={[0.5, 0.5]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat === 0 && (
            <>
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Vector e={e} b={[-1, 2]} color={CAL.g} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={4} color={CAL.f} anchor="start">u</Rotulo>
              <Rotulo e={e} x={-1} y={2} dx={-8} dy={-2} color={CAL.g} anchor="end">v</Rotulo>
              <Rotulo e={e} x={-3.5} y={-2.2} color={CAL.ok} anchor="start">libres: ninguno es múltiplo del otro</Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={-2} c={0} color={CAL.cardBorder} dashed />
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Vector e={e} b={[-3, -1.5]} color={CAL.bad} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={4} color={CAL.f} anchor="start">u</Rotulo>
              <Rotulo e={e} x={-3} y={-1.5} dx={-4} dy={18} color={CAL.bad}>w = −1,5u</Rotulo>
              <Rotulo e={e} x={-3.5} y={2.4} color={CAL.bad} anchor="start">ligados: 1,5u + w = 0</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function PropiedadesFigure({ beat }: { beat: number }) {
  const linea = (y: number, texto: string, color: string) => (
    <text x={30} y={y} fontSize={15} fill={color}>
      {texto}
    </text>
  );
  return (
    <Hoja label="Propiedades: el nulo hace ligado; quitar vectores a un libre lo deja libre; más de n vectores en un espacio de dimensión n son ligados">
      {linea(46, "Si está el vector 0, el sistema es ligado.", CAL.bad)}
      {linea(80, "Un solo vector no nulo es libre.", CAL.ok)}
      {beat >= 1 && (
        <>
          {linea(130, "Quitar vectores a un sistema libre: sigue libre.", CAL.ok)}
          {linea(164, "Añadir vectores a uno ligado: sigue ligado.", CAL.bad)}
        </>
      )}
      {beat >= 2 && (
        <>
          {linea(214, "En un espacio de dimensión n,", CAL.ink)}
          {linea(240, "más de n vectores siempre son ligados.", CAL.bad)}
          <text x={30} y={286} fontSize={13} fill={CAL.muted}>
            Cinco vectores de ℝ⁴: ligados, sin hacer cuentas.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RangoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los vectores en filas: escalonando, el número de filas no nulas es el rango; si es menor que el número de vectores, son ligados">
      <text x={30} y={34} fontSize={13} fill={CAL.muted}>
        u₁, u₂, u₃ en filas
      </text>
      <MatrizSvg x={30} y={46} filas={[[1, 0, 2], [0, 1, 1], [2, 1, 5]]} cw={40} />
      {beat >= 1 && (
        <>
          <text x={250} y={34} fontSize={13} fill={CAL.muted}>
            escalonada
          </text>
          <MatrizSvg x={250} y={46} filas={[[1, 0, 2], [0, 1, 1], [0, 0, 0]]} cw={40} pivotes={[[0, 0], [1, 1]]} marca={(i) => (i === 2 ? CAL.badTint : undefined)} />
          <text x={240} y={186} textAnchor="middle" fontSize={15} fill={CAL.bad}>
            rango 2 {"<"} 3 vectores: ligados
          </text>
          <text x={240} y={216} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            u₃ = 2u₁ + u₂
          </text>
          <text x={240} y={262} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Con tantos vectores como dimensión, basta mirar el determinante.
          </text>
        </>
      )}
    </Hoja>
  );
}

export default function C03Independencia() {
  const [state, setState] = useNotebookState("alg3-03", INITIAL, validate);
  const actual = state.historia[state.historia.length - 1]!;
  const result = state.checked ? checkR3(actual) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Libres y ligados", beats: 2, tutor: { doubts: C03_DOUBTS[0] } },
    { title: "Propiedades que ahorran cuentas", beats: 3, tutor: { doubts: C03_DOUBTS[1] } },
    { title: "El rango decide", beats: 2, tutor: { doubts: C03_DOUBTS[2] } },
    { title: "Cómo se calcula: independencia con un parámetro", tutor: { doubts: C03_DOUBTS[3] } },
    { title: "Reto: encontrar la dependencia", done: solved, tutor: { doubts: C03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-03" title="Dependencia e independencia lineal" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la única forma de llegar a cero">Libres y ligados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los vectores u₁, …, uₖ son <strong>linealmente independientes</strong> (un sistema libre) si la única combinación que da el vector nulo es la de todos los coeficientes 0:</p>
                    <Formula tex={String.raw`\lambda_1 u_1 + \dots + \lambda_k u_k = 0 \Rightarrow \lambda_1 = \dots = \lambda_k = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si hay otra forma de llegar a cero, son <strong>dependientes</strong> (ligados). Entonces alguno se puede despejar como combinación de los demás y sobra para generar.</p>
                    <Note tone="blue">Dos vectores son ligados justo cuando uno es múltiplo del otro.</Note>
                  </Reveal>
                </div>
                <div>
                  <DefinicionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se sabe sin calcular">Propiedades que ahorran cuentas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el vector nulo está en el sistema, es ligado: 1·0 = 0 es una combinación con un coeficiente distinto de 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Todo subsistema de un sistema libre es libre. Al revés no: que una parte sea libre no dice nada del total.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En un espacio de dimensión n no caben más de n vectores libres. En los verdadero o falso del examen esto se usa mucho.</p>
                    <Note tone="blue">Que un sistema sea ligado no dice nada de sus partes: en u, u, v, w los dos primeros ya son ligados.</Note>
                  </Reveal>
                </div>
                <div>
                  <PropiedadesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; criterio práctico">El rango decide</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escriben los vectores (o sus coordenadas) como filas de una matriz. Las operaciones de fila no cambian el subespacio que generan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Son libres si el rango es igual al número de vectores. Si aparece una fila de ceros, siguiendo las operaciones se lee la dependencia.</p>
                    <Formula tex={String.raw`\text{libres} \iff \operatorname{rg} = k`} />
                  </Reveal>
                </div>
                <div>
                  <RangoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: independencia con un parámetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Para qué valores de k son dependientes (1, 1, 0), (1, 0, 1) y (0, 1, k)?</p>
                  <p className="nb-caption">Tres vectores de ℝ³: son libres si el determinante no es 0.</p>
                </div>
                <WorkedSteps
                  id="alg3-03-calculo"
                  steps={[
                    { tex: String.raw`\begin{vmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & k \end{vmatrix}`, reason: "Ponemos los tres vectores en filas." },
                    { tex: String.raw`= 1 \cdot (0 - 1) - 1 \cdot (k - 0) + 0 = -1 - k`, reason: "Desarrollamos por la primera fila." },
                    { tex: String.raw`-1 - k = 0 \iff k = -1`, reason: "Buscamos cuándo se anula el determinante." },
                    { tex: String.raw`k = -1:\ \text{ligados};\quad k \ne -1:\ \text{libres}`, reason: "Con determinante 0 el rango baja de 3." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: encontrar la dependencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Las filas son u₁ = (1, 2, 1), u₂ = (2, 1, 0) y u₃ = (0, 3, 2). Escalona hasta que aparezca una fila de ceros.</p>
                <p className="nb-caption">Elige la fila que cambia, la que se le suma y cuántas veces. Si te equivocas, deshaz.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MesaFilas
                  label="Reto: escalonar los tres vectores hasta encontrar una fila nula"
                  historia={state.historia}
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
