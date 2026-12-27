"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, Lectura, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Plano, Poligono, Vector, type Cx } from "./plano";
import { Hoja } from "./matriz";
import { D06_DOUBTS } from "./tema4-dudas";
import { LEVEL, R6, checkR6, detR6, dimensiones, matrizR6 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 6. Teorema de la dimensión; aplicaciones inyectivas, suprayectivas y biyectivas. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R6.a, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a) && s.a >= R6.min && s.a <= R6.max;
  return { a: ok ? (s.a as number) : R6.a, checked: s.checked === true };
};

function TeoremaFigure({ beat }: { beat: number }) {
  const x0 = 40;
  const u = 80;
  return (
    <Hoja label="Teorema de la dimensión: la dimensión de V se reparte entre el núcleo y la imagen">
      <text x={x0} y={36} fontSize={13} fill={CAL.muted}>
        {"T de ℝ⁴ en ℝ³ con rg A = 2"}
      </text>
      <rect x={x0} y={56} width={4 * u} height={40} rx={8} fill={CAL.card} stroke={CAL.ink} strokeWidth={1.4} />
      <text x={x0 + 2 * u} y={82} textAnchor="middle" fontSize={15} fill={CAL.ink}>
        dim V = 4
      </text>
      {beat >= 1 && (
        <>
          <rect x={x0} y={126} width={2 * u} height={40} rx={8} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.4} />
          <text x={x0 + u} y={152} textAnchor="middle" fontSize={15} fill={CAL.bad}>
            dim Ker = 2
          </text>
          <rect x={x0 + 2 * u} y={126} width={2 * u} height={40} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} />
          <text x={x0 + 3 * u} y={152} textAnchor="middle" fontSize={15} fill={CAL.p}>
            dim Im = 2
          </text>
          <text x={240} y={214} textAnchor="middle" fontSize={16} fill={CAL.ok}>
            4 = 2 + 2
          </text>
          <text x={240} y={256} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Lo que se pierde en el núcleo no llega a la imagen.
          </text>
        </>
      )}
    </Hoja>
  );
}

function TiposFigure({ beat }: { beat: number }) {
  const fila = (y: number, tipo: string, cond: string, rg: string, color: string) => (
    <g>
      <text x={20} y={y} fontSize={14} fontWeight={700} fill={color}>
        {tipo}
      </text>
      <text x={150} y={y} fontSize={14} fill={CAL.ink}>
        {cond}
      </text>
      <text x={460} y={y} textAnchor="end" fontSize={14} fill={CAL.ink}>
        {rg}
      </text>
    </g>
  );
  return (
    <Hoja label="Inyectiva si el núcleo es el cero; suprayectiva si la imagen es todo W; biyectiva si las dos cosas">
      <text x={20} y={30} fontSize={13} fill={CAL.muted}>
        {"T de V en W; dim V = n, dim W = m"}
      </text>
      {fila(70, "Inyectiva", "Ker T = {0}", "rg A = n", CAL.f)}
      {beat >= 1 && (
        <>
          {fila(110, "Suprayectiva", "Im T = W", "rg A = m", CAL.g)}
          {fila(150, "Biyectiva", "las dos", "n = m = rg A", CAL.ok)}
          <line x1={20} y1={172} x2={460} y2={172} stroke={CAL.cardBorder} strokeWidth={1.4} />
          <text x={240} y={208} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            {"n > m: nunca inyectiva.   n < m: nunca suprayectiva."}
          </text>
          <text x={240} y={244} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            {"Endomorfismo: inyectiva, suprayectiva y det A ≠ 0"}
          </text>
          <text x={240} y={266} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            son lo mismo.
          </text>
        </>
      )}
    </Hoja>
  );
}

/** Inyectiva conserva los sistemas libres: la imagen de una base de V es base de Im T. */
function LibresFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Una aplicación inyectiva lleva vectores libres a vectores libres: el cuadrado unidad va a un paralelogramo con área" centro={[1, 1]} alto={4.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.muted} fill={CAL.card} />
          <Vector e={e} b={[1, 0]} color={CAL.muted} />
          <Vector e={e} b={[0, 1]} color={CAL.muted} />
          {beat >= 1 && (
            <>
              <Poligono e={e} pts={[[0, 0], [2, 1], [3, 3], [1, 2]]} color={CAL.ok} fill={CAL.okTint} />
              <Vector e={e} b={[2, 1]} color={CAL.f} />
              <Vector e={e} b={[1, 2]} color={CAL.g} />
              <Rotulo e={e} x={2} y={1} dx={8} dy={8} color={CAL.f} anchor="start">T(e₁)</Rotulo>
              <Rotulo e={e} x={1} y={2} dx={-8} dy={-2} color={CAL.g} anchor="end">T(e₂)</Rotulo>
              <Rotulo e={e} x={-0.2} y={2.8} color={CAL.ok} anchor="end">det A = 3; biyectiva</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  const c1: Cx = [1, 1];
  const c2: Cx = [a, 2];
  const d = dimensiones(matrizR6(a));
  return (
    <Plano
      label="Reto: elegir a para que T de matriz (1 a; 1 2) deje de ser inyectiva"
      centro={[0.9, 1.2]}
      alto={4.8}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={322} y={182} w={146} lines={[`det A = ${n(detR6(a))}`, `dim Im = ${d.dimIm}`, `dim Ker = ${d.dimKer}`]} tone={solved ? "ok" : "neutral"} />
          <BotonSvg x={28} y={14} w={34} label="Disminuir a" text="−" disabled={a <= R6.min} onPress={() => onChange(a - 1)} />
          <text x={98} y={33} textAnchor="middle" fontSize={16} fontWeight={700} fill={CAL.p}>
            {`a = ${n(a)}`}
          </text>
          <BotonSvg x={134} y={14} w={34} label="Aumentar a" text="+" disabled={a >= R6.max} onPress={() => onChange(a + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Poligono e={e} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} color={CAL.muted} fill={CAL.card} dashed />
          <Poligono e={e} pts={[[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2]} color={solved ? CAL.ok : CAL.p} fill={solved ? CAL.okTint : CAL.pTint} />
          <Vector e={e} b={c1} color={CAL.f} />
          {(c2[0] !== 0 || c2[1] !== 0) && <Vector e={e} b={c2} color={CAL.g} />}
          <Rotulo e={e} x={1} y={1} dx={10} dy={12} color={CAL.f} anchor="start">T(e₁)</Rotulo>
          <Rotulo e={e} x={a} y={2} dx={-8} dy={-6} color={CAL.g} anchor="end">T(e₂)</Rotulo>
        </>
      )}
    </Plano>
  );
}

export default function D06Dimension() {
  const [state, setState] = useNotebookState("alg4-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Teorema de la dimensión", beats: 2, tutor: { doubts: D06_DOUBTS[0] } },
    { title: "Inyectiva, suprayectiva y biyectiva", beats: 2, tutor: { doubts: D06_DOUBTS[1] } },
    { title: "Inyectivas y sistemas libres", beats: 2, tutor: { doubts: D06_DOUBTS[2] } },
    { title: "Cómo se calcula: ¿para qué a es biyectiva?", tutor: { doubts: D06_DOUBTS[3] } },
    { title: "Reto: aplastar el cuadrado", done: solved, tutor: { doubts: D06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-06" title="Dimensiones e inyectividad" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar lo que se pierde y lo que llega">Teorema de la dimensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si V tiene dimensión finita, la dimensión del espacio de partida es la suma de la del núcleo y la de la imagen:</p>
                    <Formula tex={String.raw`\dim V = \dim \ker T + \dim \operatorname{Im} T`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con la matriz es la cuenta de un sistema homogéneo: rg A ecuaciones independientes dejan <M tex="n - \operatorname{rg} A" /> parámetros.
                    </p>
                    <Note tone="blue">Basta conocer una de las dos dimensiones para tener la otra.</Note>
                  </Reveal>
                </div>
                <div>
                  <TeoremaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; según el núcleo y la imagen">Inyectiva, suprayectiva y biyectiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      T es <strong>inyectiva</strong> si vectores distintos van a imágenes distintas. Por linealidad, basta con que el núcleo sea solo el cero.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Es <strong>suprayectiva</strong> si alcanza todo W, y <strong>biyectiva</strong> si es las dos cosas. Una biyectiva es un isomorfismo: su inversa también es lineal y tiene matriz A⁻¹.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <TiposFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que conserva una inyectiva">Inyectivas y sistemas libres</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una aplicación inyectiva lleva sistemas libres a sistemas libres: si una combinación de las imágenes da 0, la combinación está en el núcleo y es 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso una inyectiva lleva una base de V a una base de Im T, y una biyectiva, a una base de W.</p>
                    <Note tone="blue">En el plano se ve en el área: si el cuadrado va a un paralelogramo con área, no hay nada aplastado.</Note>
                  </Reveal>
                </div>
                <div>
                  <LibresFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: ¿para qué a es biyectiva?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    <M tex="T(x, y, z) = (x + ay,\ y + z,\ x + az)" />. ¿Para qué valores de a es biyectiva? Para los demás, da las dimensiones del núcleo y de la imagen.
                  </p>
                  <p className="nb-caption">En un endomorfismo basta mirar el determinante.</p>
                </div>
                <WorkedSteps
                  id="alg4-06-calculo"
                  steps={[
                    { tex: String.raw`A = \begin{pmatrix} 1 & a & 0 \\ 0 & 1 & 1 \\ 1 & 0 & a \end{pmatrix}`, reason: "Escribimos la matriz en la canónica, con los coeficientes de cada componente en filas." },
                    { tex: String.raw`\det A = 1(a - 0) - a(0 - 1) + 0 = 2a`, reason: "Desarrollamos por la primera fila." },
                    { tex: String.raw`a \ne 0 \Rightarrow \operatorname{rg} A = 3:\ \text{biyectiva}`, reason: "Con determinante no nulo, el núcleo es {0} y la imagen es ℝ³." },
                    { tex: String.raw`a = 0:\ \operatorname{rg} A = 2,\ \dim \operatorname{Im} T = 2,\ \dim \ker T = 1`, reason: "Con a = 0 el menor de las dos primeras filas y columnas no es nulo; aplicamos el teorema de la dimensión." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: aplastar el cuadrado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">T tiene matriz (1 a; 1 2). Cambia a con los botones hasta que T deje de ser inyectiva.</p>
                <p className="nb-caption">El paralelogramo es la imagen del cuadrado unidad. Mira qué le pasa y qué dicen las dimensiones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure a={state.a} solved={solved} onChange={(a) => setState({ a, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
