"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Curva, Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Poligono, Vector } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { C01_DOUBTS } from "./tema3-dudas";
import { LEVEL, R1, checkR1, enRectaR1, puntosR1 } from "./tema3";

/** Álgebra Lineal · Tema 3 · 1. Espacio vectorial (ℝⁿ, polinomios, matrices) y criterio de subespacio. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: R1.c, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = Number.isInteger(s.c) && (s.c as number) >= R1.min && (s.c as number) <= R1.max ? (s.c as number) : R1.c;
  return { c, checked: s.checked === true };
};

function OperacionesFigure({ beat }: { beat: number }) {
  const u: [number, number] = [2, 1];
  const v: [number, number] = [1, 2];
  return (
    <Plano label="Suma de vectores por la regla del paralelogramo y producto por un escalar" centro={[1.5, 1.5]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat >= 0 && (
            <>
              <Poligono e={e} pts={[[0, 0], u, [3, 3], v]} color={CAL.cardBorder} fill={CAL.fTint} />
              <Vector e={e} b={u} color={CAL.f} />
              <Vector e={e} b={v} color={CAL.g} />
              <Vector e={e} b={[3, 3]} color={CAL.ok} />
              <Rotulo e={e} x={2} y={1} dx={10} dy={12} color={CAL.f} anchor="start">u</Rotulo>
              <Rotulo e={e} x={1} y={2} dx={-10} dy={-4} color={CAL.g} anchor="end">v</Rotulo>
              <Rotulo e={e} x={3} y={3} dx={8} dy={-6} color={CAL.ok} anchor="start">u + v</Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Vector e={e} b={[-1, -0.5]} color={CAL.p} />
              <Rotulo e={e} x={-1} y={-0.5} dx={-6} dy={16} color={CAL.p} anchor="end">−½u</Rotulo>
              <Vector e={e} a={[0, 0]} b={[4, 2]} color={CAL.p} dashed />
              <Rotulo e={e} x={4} y={2} dx={8} dy={4} color={CAL.p} anchor="start">2u</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function EjemplosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un polinomio y una matriz se tratan como listas de coordenadas, igual que los vectores de ℝⁿ">
      <text x={30} y={40} fontSize={13} fill={CAL.muted}>
        En ℝ³
      </text>
      <text x={30} y={68} fontSize={18} fill={CAL.f}>
        (2; 3; −1)
      </text>
      {beat >= 1 && (
        <>
          <text x={30} y={122} fontSize={13} fill={CAL.muted}>
            En ℝ₂[x], con la base 1, x, x²
          </text>
          <text x={30} y={152} fontSize={18} fill={CAL.ink}>
            2 + 3x − x²
          </text>
          <text x={190} y={152} fontSize={18} fill={CAL.muted}>
            →
          </text>
          <text x={226} y={152} fontSize={18} fill={CAL.f}>
            (2; 3; −1)
          </text>
        </>
      )}
      {beat >= 2 && (
        <>
          <text x={30} y={212} fontSize={13} fill={CAL.muted}>
            En M₂, casilla a casilla
          </text>
          <MatrizSvg x={30} y={224} filas={[[1, 2], [0, -1]]} cw={36} ch={28} />
          <text x={140} y={258} fontSize={18} fill={CAL.muted}>
            →
          </text>
          <text x={176} y={258} fontSize={18} fill={CAL.f}>
            (1; 2; 0; −1)
          </text>
          <text x={340} y={258} fontSize={13} fill={CAL.muted}>
            dimensión 4
          </text>
        </>
      )}
    </Hoja>
  );
}

function SubespacioFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Una recta por el origen es subespacio; una recta que no pasa por él y una parábola, no" centro={[0, 0.5]} alto={7} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={-1} c={0} color={CAL.ok} width={2.6} />
          <Rotulo e={e} x={2.6} y={2.6} dx={6} dy={14} color={CAL.ok} anchor="start">y = x: sí</Rotulo>
          <Punto e={e} x={0} y={0} color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={-1} c={-2} color={CAL.bad} dashed />
              <Rotulo e={e} x={-3.4} y={-1.4} color={CAL.bad} anchor="start">y = x + 2: no tiene el 0</Rotulo>
              <Curva e={e} f={(x) => x * x} color={CAL.g} />
              <Vector e={e} b={[1, 1]} color={CAL.g} />
              <Vector e={e} b={[2, 2]} color={CAL.bad} dashed />
              <Rotulo e={e} x={2} y={2} dx={8} dy={4} color={CAL.bad} anchor="start">2·(1; 1) fuera de y = x²</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const { u, v, s } = puntosR1(c);
  const dentro = enRectaR1(s, c);
  return (
    <Plano
      label="Reto: la recta y = 2x + c y la suma de dos de sus vectores"
      centro={[0, 0]}
      alto={9}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <Lectura
          x={300}
          y={232}
          w={160}
          lines={[`y = 2x ${c < 0 ? "−" : "+"} ${Math.abs(c)}`, `u + v = (0; ${2 * c})`, dentro ? "u + v en la recta" : "u + v fuera"]}
          tone={solved ? "ok" : dentro ? "ok" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Linea e={e} a={2} b={-1} c={-c} color={solved ? CAL.ok : CAL.f} />
          <Vector e={e} b={u} color={CAL.g} />
          <Vector e={e} b={v} color={CAL.g} />
          <Rotulo e={e} x={u[0]} y={u[1]} dx={-8} dy={4} color={CAL.g} anchor="end">u</Rotulo>
          <Rotulo e={e} x={v[0]} y={v[1]} dx={8} dy={4} color={CAL.g} anchor="start">v</Rotulo>
          <Vector e={e} b={s} color={dentro ? CAL.ok : CAL.bad} dashed={!dentro} />
          <Punto e={e} x={s[0]} y={s[1]} color={dentro ? CAL.ok : CAL.bad} hueco={!dentro} />
          <Rotulo e={e} x={s[0]} y={s[1]} dx={-10} dy={-6} color={dentro ? CAL.ok : CAL.bad} anchor="end">u + v</Rotulo>
          <ArrastreRejilla e={e} z={[0, c]} label={`Corte de la recta con el eje y: (0; ${c})`} min={[0, R1.min]} max={[0, R1.max]} onChange={(z) => onChange(z[1])} />
        </>
      )}
    </Plano>
  );
}

export default function C01Espacio() {
  const [state, setState] = useNotebookState("alg3-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Qué es un espacio vectorial", beats: 2, tutor: { doubts: C01_DOUBTS[0] } },
    { title: "Vectores que no son flechas", beats: 3, tutor: { doubts: C01_DOUBTS[1] } },
    { title: "Subespacio vectorial", beats: 2, tutor: { doubts: C01_DOUBTS[2] } },
    { title: "Cómo se calcula: ¿es subespacio?", tutor: { doubts: C01_DOUBTS[3] } },
    { title: "Reto: una recta que sea subespacio", done: solved, tutor: { doubts: C01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-01" title="Espacio vectorial y subespacios" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; suma y producto por un número">Qué es un espacio vectorial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un <strong>espacio vectorial</strong> real es un conjunto V en el que se pueden sumar dos elementos y multiplicar uno por un número real, y el resultado sigue en V.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos operaciones cumplen las reglas de siempre: la suma es asociativa y conmutativa, hay vector nulo y opuesto, y el producto se reparte sobre las sumas.</p>
                    <Formula tex={String.raw`\lambda(u + v) = \lambda u + \lambda v,\qquad (\lambda + \mu)u = \lambda u + \mu u`} />
                    <Note tone="blue">A los elementos de V se les llama vectores aunque no sean flechas.</Note>
                  </Reveal>
                </div>
                <div>
                  <OperacionesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ℝⁿ, polinomios y matrices">Vectores que no son flechas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <M tex="\mathbb{R}^n" /> son las listas de n números, que se suman y se multiplican componente a componente.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <M tex="\mathbb{R}_n[x]" /> son los polinomios de grado como mucho n. Al sumarlos se suman los coeficientes, así que se comportan como la lista de sus coeficientes.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <M tex="M_{m \times n}" /> son las matrices de ese tamaño, con la suma y el producto por un número casilla a casilla.
                    </p>
                    <Note tone="blue">Los ejercicios en polinomios o matrices se resuelven pasando a coordenadas y trabajando como en ℝⁿ.</Note>
                  </Reveal>
                </div>
                <div>
                  <EjemplosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un espacio dentro de otro">Subespacio vectorial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un <strong>subespacio</strong> es un subconjunto S de V que, con las mismas operaciones, es espacio vectorial. Basta comprobar una condición:</p>
                    <Formula tex={String.raw`u, v \in S,\ \lambda, \mu \in \mathbb{R} \Rightarrow \lambda u + \mu v \in S`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tomando λ = μ = 0 sale que el vector nulo tiene que estar en S. Si no está, ya no es subespacio. Una ecuación con término independiente o con potencias suele romper la condición.</p>
                    <Note tone="blue">Las ecuaciones lineales homogéneas (igualadas a 0, sin potencias) siempre dan subespacios.</Note>
                  </Reveal>
                </div>
                <div>
                  <SubespacioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: ¿es subespacio?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    En <M tex="\mathbb{R}^4" />, ¿son subespacios <M tex="V_1 = \{x + 2y = z + 2\}" /> y <M tex="V_2 = \{x = z,\ y = t = 0\}" />?
                  </p>
                  <p className="nb-caption">Primero se mira si está el vector nulo; si está, se comprueba la combinación lineal.</p>
                </div>
                <WorkedSteps
                  id="alg3-01-calculo"
                  steps={[
                    { tex: String.raw`(0, 0, 0, 0):\ 0 + 0 \ne 0 + 2`, reason: "Probamos el vector nulo en V₁: no cumple la ecuación." },
                    { tex: String.raw`V_1 \text{ no es subespacio}`, reason: "Sin el vector nulo no puede ser subespacio." },
                    { tex: String.raw`u = (a, 0, a, 0),\ v = (b, 0, b, 0) \in V_2`, reason: "Escribimos dos vectores cualesquiera de V₂." },
                    { tex: String.raw`\lambda u + \mu v = (\lambda a + \mu b,\ 0,\ \lambda a + \mu b,\ 0) \in V_2`, reason: "La combinación tiene x = z e y = t = 0: está en V₂." },
                    { tex: String.raw`V_2 = \langle (1, 0, 1, 0) \rangle,\ \dim V_2 = 1`, reason: "Es subespacio, generado por un solo vector." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: una recta que sea subespacio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La recta y = 2x + c contiene a u y a v. Mueve el punto donde corta al eje y hasta que la suma u + v también caiga en la recta.</p>
                <p className="nb-caption">El punto solo sube y baja por el eje, de entero en entero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c={state.c} solved={solved} onChange={(c) => setState({ c, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
