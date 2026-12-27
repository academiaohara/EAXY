"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { FlechaPaso, Hoja, Linea, MatrizSvg } from "./matriz";
import { D05_DOUBTS } from "./tema4-dudas";
import { AR5, LEVEL, R5, aplicar, checkR5 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 5. Núcleo e imagen: definición, bases y ecuaciones implícitas. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R5.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.p;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R5.min[0] && v[0] <= R5.max[0] && v[1] >= R5.min[1] && v[1] <= R5.max[1];
  return { p: ok ? (v as Cx) : R5.p, checked: s.checked === true };
};

/** T de matriz (1 −1; −2 2): el núcleo es la recta y = x y la imagen, la recta y = −2x. */
function NucleoFigure({ beat }: { beat: number }) {
  return (
    <Plano label="El núcleo de T(x; y) = (x − y; −2x + 2y) es la recta y = x: todos sus puntos van al origen" centro={[0.3, 0.6]} alto={4.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.bad} width={2.4} />
          <Rotulo e={e} x={2.2} y={2.2} dx={8} dy={8} color={CAL.bad} anchor="start">Ker T</Rotulo>
          {[-1, 1, 2].map((k) => (
            <Punto key={k} e={e} x={k} y={k} color={CAL.bad} r={4.5} />
          ))}
          {beat >= 1 &&
            [-1, 1, 2].map((k) => (
              <Vector key={k} e={e} a={[k, k]} b={[0, 0]} color={CAL.muted} width={1.6} dashed />
            ))}
          {beat >= 1 && <Rotulo e={e} x={0} y={0} dx={12} dy={20} color={CAL.bad} anchor="start">T(v) = 0</Rotulo>}
        </>
      )}
    </Plano>
  );
}

function ImagenFigure({ beat }: { beat: number }) {
  return (
    <Plano label="La imagen de T es la recta generada por sus columnas (1; −2) y (−1; 2)" centro={[0.3, 0]} alto={4.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Vector e={e} b={[1, -2]} color={CAL.f} />
          <Vector e={e} b={[-1, 2]} color={CAL.g} />
          <Rotulo e={e} x={1} y={-2} dx={8} dy={4} color={CAL.f} anchor="start">T(e₁) = (1; −2)</Rotulo>
          <Rotulo e={e} x={-1} y={2} dx={-8} dy={4} color={CAL.g} anchor="end">T(e₂) = (−1; 2)</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={2} b={1} c={0} color={CAL.p} width={2.4} />
              <Rotulo e={e} x={0.7} y={-1.4} dx={10} dy={0} color={CAL.p} anchor="start">Im T</Rotulo>
              <Rotulo e={e} x={1.4} y={1.4} color={CAL.ok} anchor="start">dim Im T = rg A = 1</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function BasesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Núcleo: se resuelve A X = 0 escalonando las filas. Imagen: se escalonan las columnas y se busca la implícita">
      <text x={24} y={30} fontSize={13} fill={CAL.muted}>
        A de ℝ³ en ℝ³
      </text>
      <MatrizSvg x={20} y={42} filas={[[1, 1, 0], [0, 1, 1], [1, 0, -1]]} cw={36} />
      <FlechaPaso x={152} y={86} w={40} />
      <MatrizSvg x={200} y={42} filas={[[1, 1, 0], [0, 1, 1], [0, 0, 0]]} cw={36} marca={(i) => (i === 2 ? CAL.badTint : undefined)} />
      <text x={340} y={70} fontSize={14} fill={CAL.ink}>
        rg A = 2
      </text>
      {beat >= 1 && (
        <>
          <text x={24} y={176} fontSize={15} fill={CAL.bad}>
            Ker T: x + y = 0;  y + z = 0
          </text>
          <text x={24} y={204} fontSize={15} fill={CAL.bad}>
            {"base (1; −1; 1);  dim 3 − 2 = 1"}
          </text>
          <text x={24} y={244} fontSize={15} fill={CAL.p}>
            {"Im T = ⟨(1; 0; 1); (0; 1; −1)⟩;  dim 2"}
          </text>
          <text x={24} y={272} fontSize={15} fill={CAL.p}>
            implícita: x − y − z = 0
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ p, solved, onChange }: { p: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const tp = aplicar(AR5, p);
  return (
    <Plano
      label="Reto: mover v hasta que T(v) sea el vector nulo sin que v lo sea"
      centro={[0, 0.2]}
      alto={6.6}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={316} y={14} w={150} lines={[`v = (${p[0]}; ${p[1]})`, `T(v) = (${tp[0]}; ${tp[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={2} b={1} c={0} color={CAL.g} width={2} />
          <Rotulo e={e} x={-1.4} y={2.8} dx={-14} dy={4} color={CAL.g} anchor="end">Im T</Rotulo>
          {solved && <Linea e={e} a={1} b={-1} c={0} color={CAL.bad} width={2.2} dashed />}
          {(tp[0] !== 0 || tp[1] !== 0) && <Vector e={e} b={tp} color={CAL.g} dashed />}
          {(p[0] !== 0 || p[1] !== 0) && <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} />}
          <ArrastreRejilla e={e} z={p} label={`Vector v: (${p[0]}; ${p[1]})`} min={R5.min} max={R5.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function D05NucleoImagen() {
  const [state, setState] = useNotebookState("alg4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "El núcleo: lo que va al cero", beats: 2, tutor: { doubts: D05_DOUBTS[0] } },
    { title: "La imagen: lo que se alcanza", beats: 2, tutor: { doubts: D05_DOUBTS[1] } },
    { title: "Bases e implícitas", beats: 2, tutor: { doubts: D05_DOUBTS[2] } },
    { title: "Cómo se calcula: núcleo e imagen en ℝ⁴", tutor: { doubts: D05_DOUBTS[3] } },
    { title: "Reto: un vector del núcleo", done: solved, tutor: { doubts: D05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-05" title="Núcleo e imagen" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los vectores que se pierden">El núcleo: lo que va al cero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>núcleo</strong> de T es el conjunto de vectores que van al vector nulo. Es un subespacio de V.</p>
                    <Formula tex={String.raw`\ker T = \{v \in V : T(v) = 0\}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la matriz, es el conjunto de soluciones del sistema homogéneo AX = 0. Las filas de A son sus ecuaciones implícitas.</p>
                    <Note tone="blue">Siempre contiene al 0. Si no contiene nada más, T no aplasta ningún vector.</Note>
                  </Reveal>
                </div>
                <div>
                  <NucleoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; los vectores que se alcanzan">La imagen: lo que se alcanza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>imagen</strong> de T son los vectores de W que son imagen de alguno. Es un subespacio de W.</p>
                    <Formula tex={String.raw`\operatorname{Im} T = \{T(v) : v \in V\} = \langle T(u_1), \dots, T(u_n) \rangle`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La generan las imágenes de una base, que son las columnas de A. Por eso su dimensión es el rango de A.</p>
                    <Formula tex={String.raw`\dim \operatorname{Im} T = \operatorname{rg} A`} />
                  </Reveal>
                </div>
                <div>
                  <ImagenFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se pide en el examen">Bases e implícitas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para el núcleo, se escalona A: las filas no nulas son sus implícitas. Al resolver, los parámetros dan una base.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para la imagen, se quitan las columnas que dependen de las otras y quedan una base. La implícita sale al exigir que un vector genérico no suba el rango.</p>
                    <Note tone="blue">En ℝⁿ el núcleo tiene n − rg A parámetros y la imagen en ℝᵐ, m − rg A implícitas.</Note>
                  </Reveal>
                </div>
                <div>
                  <BasesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: núcleo e imagen en ℝ⁴</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    <M tex="f(x_1, x_2, x_3, x_4) = (x_1 + 2x_2 + x_3 + 3x_4,\ 2x_1 + 3x_2 + x_3 + 5x_4,\ x_2 + x_3 + x_4,\ x_1 + 2x_2 + x_3 + 4x_4)" />. Halla una base e implícitas de Im f y la dimensión de Ker f.
                  </p>
                  <p className="nb-caption">Escalonar A da el rango; las columnas dan la imagen.</p>
                </div>
                <WorkedSteps
                  id="alg4-05-calculo"
                  steps={[
                    { tex: String.raw`A \sim \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & -1 & -1 & -1 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix} \Rightarrow \operatorname{rg} A = 3`, reason: "Escalonamos con F₂ − 2F₁, F₄ − F₁ y F₃ + F₂, y bajamos la fila nula." },
                    { tex: String.raw`\dim \ker f = 4 - 3 = 1,\quad \ker f = \langle (1, -1, 1, 0) \rangle`, reason: "Restamos el rango a la dimensión de partida y resolvemos." },
                    { tex: String.raw`c_2 = c_1 + c_3 \Rightarrow \operatorname{Im} f = \langle (1,2,0,1), (1,1,1,1), (3,5,1,4) \rangle`, reason: "La segunda columna sobra: es la suma de la primera y la tercera." },
                    { tex: String.raw`\operatorname{Im} f:\ -2x_1 + x_2 + x_3 = 0`, reason: "Buscamos la ecuación que cumplen las tres columnas: hace falta 4 − 3 = 1." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un vector del núcleo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">T(x, y) = (x − y, −2x + 2y). Mueve v hasta encontrar un vector no nulo con T(v) = 0.</p>
                <p className="nb-caption">La flecha discontinua es T(v): siempre cae en la recta de la imagen.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure p={state.p} solved={solved} onChange={(p) => setState({ p, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
