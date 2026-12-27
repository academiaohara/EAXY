"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo, type Ejes } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { C07_DOUBTS } from "./tema3-dudas";
import { LEVEL, R7, checkR7, enRecta } from "./tema3";

/** Álgebra Lineal · Tema 3 · 7. Suma e intersección de subespacios, fórmula de Grassmann, suma directa y suplementario. */

type State = { u: Cx; checked: boolean };
const INITIAL: State = { u: R7.u, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.u;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R7.min[0] && v[0] <= R7.max[0] && v[1] >= R7.min[1] && v[1] <= R7.max[1];
  return { u: ok ? (v as Cx) : R7.u, checked: s.checked === true };
};

/** Las rectas U = ⟨(2; 1)⟩ y W = ⟨(−1; 1)⟩ del plano. */
function Rectas({ e }: { e: Ejes }) {
  return (
    <>
      <Linea e={e} a={1} b={-2} c={0} color={CAL.ok} width={2.4} />
      <Linea e={e} a={1} b={1} c={0} color={CAL.g} width={2.4} />
      <Rotulo e={e} x={3.6} y={1.8} dy={-10} color={CAL.ok} anchor="end">U</Rotulo>
      <Rotulo e={e} x={-2.6} y={2.6} dx={10} color={CAL.g} anchor="start">W</Rotulo>
    </>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Plano label="Dos rectas por el origen: se cortan solo en el 0 y su suma es todo el plano" centro={[0.5, 0.5]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Rectas e={e} />
          <Punto e={e} x={0} y={0} color={CAL.bad} r={5.5} />
          <Rotulo e={e} x={0} y={0} dx={10} dy={18} color={CAL.bad} anchor="start">U ∩ W = {"{0}"}</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 1]} color={CAL.ok} />
              <Vector e={e} a={[2, 1]} b={[1, 2]} color={CAL.g} />
              <Vector e={e} b={[1, 2]} color={CAL.p} />
              <Rotulo e={e} x={1} y={2} dx={-8} dy={-6} color={CAL.p} anchor="end">u + w</Rotulo>
              <Rotulo e={e} x={-3.4} y={-2} color={CAL.p} anchor="start">U + W = ℝ²</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function GrassmannFigure({ beat }: { beat: number }) {
  const fila = (y: number, a: string, b: string, color: string) => (
    <g>
      <text x={30} y={y} fontSize={15} fill={CAL.ink}>
        {a}
      </text>
      <text x={450} y={y} textAnchor="end" fontSize={16} fontWeight={700} fill={color}>
        {b}
      </text>
    </g>
  );
  return (
    <Hoja label="Grassmann en un ejemplo de ℝ⁴: dim U = 2, dim W = 3, dim de la intersección 1, dim de la suma 4">
      <text x={30} y={34} fontSize={13} fill={CAL.muted}>
        Un ejemplo en ℝ⁴
      </text>
      {fila(70, "dim U", "2", CAL.ok)}
      {fila(104, "dim W", "3", CAL.g)}
      {beat >= 1 && (
        <>
          {fila(138, "dim (U ∩ W)", "1", CAL.bad)}
          <line x1={30} y1={156} x2={450} y2={156} stroke={CAL.cardBorder} strokeWidth={1.4} />
          {fila(188, "dim (U + W) = 2 + 3 − 1", "4", CAL.p)}
          <text x={240} y={240} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            U + W = ℝ⁴, pero no es suma directa:
          </text>
          <text x={240} y={264} textAnchor="middle" fontSize={14} fill={CAL.ink}>
            el vector común se contaría dos veces.
          </text>
        </>
      )}
    </Hoja>
  );
}

function DirectaFigure({ beat }: { beat: number }) {
  return (
    <Plano label="En una suma directa cada vector se reparte de una sola forma: v = u + w con u en U y w en W" centro={[0.5, 0.5]} alto={6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Rectas e={e} />
          <Vector e={e} b={R7.v} color={CAL.p} width={2.6} />
          <Rotulo e={e} x={R7.v[0]} y={R7.v[1]} dx={8} dy={-6} color={CAL.p} anchor="start">v = (1; 2)</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[2, 1]} color={CAL.ok} dashed />
              <Vector e={e} a={[2, 1]} b={R7.v} color={CAL.g} dashed />
              <Rotulo e={e} x={2} y={1} dx={8} dy={14} color={CAL.ok} anchor="start">u = (2; 1)</Rotulo>
              <Rotulo e={e} x={1.5} y={1.5} dx={10} dy={4} color={CAL.g} anchor="start">w = (−1; 1)</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function RetoFigure({ u, solved, onChange }: { u: Cx; solved: boolean; onChange: (u: Cx) => void }) {
  const w: Cx = [R7.v[0] - u[0], R7.v[1] - u[1]];
  const okU = enRecta(u, R7.du);
  const okW = enRecta(w, R7.dw);
  return (
    <Plano
      label="Reto: repartir v entre la recta U y la recta W"
      centro={[0.5, 1]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => (
        <Lectura x={306} y={226} w={160} lines={[`u = (${u[0]}; ${u[1]})`, okU ? "u en U: sí" : "u en U: no", okW ? "v − u en W: sí" : "v − u en W: no"]} tone={solved ? "ok" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Rectas e={e} />
          <Vector e={e} b={R7.v} color={CAL.p} width={2.6} />
          <Rotulo e={e} x={R7.v[0]} y={R7.v[1]} dx={8} dy={-8} color={CAL.p} anchor="start">v</Rotulo>
          {(u[0] !== 0 || u[1] !== 0) && <Vector e={e} b={u} color={okU ? CAL.ok : CAL.bad} />}
          {(w[0] !== 0 || w[1] !== 0) && <Vector e={e} a={u} b={R7.v} color={okW ? CAL.g : CAL.bad} dashed />}
          <ArrastreRejilla e={e} z={u} label={`Vector u: (${u[0]}; ${u[1]})`} min={R7.min} max={R7.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function C07SumaInterseccion() {
  const [state, setState] = useNotebookState("alg3-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.u) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Suma e intersección", beats: 2, tutor: { doubts: C07_DOUBTS[0] } },
    { title: "Fórmula de Grassmann", beats: 2, tutor: { doubts: C07_DOUBTS[1] } },
    { title: "Suma directa y suplementario", beats: 2, tutor: { doubts: C07_DOUBTS[2] } },
    { title: "Cómo se calcula: suma e intersección en ℝ⁴", tutor: { doubts: C07_DOUBTS[3] } },
    { title: "Reto: repartir v entre U y W", done: solved, tutor: { doubts: C07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg3-07" title="Suma, intersección y suma directa" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo común y lo que generan juntos">Suma e intersección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>intersección</strong> U ∩ W, los vectores que están en los dos, es un subespacio. Sus implícitas son las de U y las de W juntas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La unión casi nunca es subespacio. El menor que contiene a los dos es la <strong>suma</strong>, U + W = {"{u + w}"}, generada por las bases de U y de W juntas.</p>
                    <Note tone="blue">Para una base de U + W se juntan las dos bases y se quitan los vectores que sobran, escalonando.</Note>
                  </Reveal>
                </div>
                <div>
                  <SumaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar sin repetir">Fórmula de Grassmann</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al juntar las bases, la parte común se cuenta dos veces. Restándola sale la dimensión de la suma:</p>
                    <Formula tex={String.raw`\dim(U + W) = \dim U + \dim W - \dim(U \cap W)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Basta conocer tres de las cuatro dimensiones: muchas veces se calcula la suma escalonando y la intersección sale de la fórmula.</p>
                  </Reveal>
                </div>
                <div>
                  <GrassmannFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir un vector de una sola forma">Suma directa y suplementario</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La suma es <strong>directa</strong>, <M tex="U \oplus W" />, si <M tex="U \cap W = \{0\}" />. Entonces cada vector de la suma se escribe de una sola forma como u + w.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      W es <strong>suplementario</strong> de U en V si <M tex="U \oplus W = V" />. Se obtiene completando una base de U hasta una de V: los vectores añadidos generan un suplementario.
                    </p>
                    <Note tone="blue">El suplementario no es único: cualquier recta distinta de U sirve en el plano.</Note>
                  </Reveal>
                </div>
                <div>
                  <DirectaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: suma e intersección en ℝ⁴</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    <M tex="U = \{z = t\}" /> y <M tex="V = \langle (1,1,1,1), (1,1,2,3), (0,0,2,3) \rangle" />. Halla U ∩ V y U + V. ¿Es suma directa?
                  </p>
                  <p className="nb-caption">Implícitas de V, intersección con las implícitas juntas y la suma por Grassmann.</p>
                </div>
                <WorkedSteps
                  id="alg3-07-calculo"
                  steps={[
                    { tex: String.raw`\dim U = 4 - 1 = 3`, reason: "Contamos: U tiene una implícita en ℝ⁴." },
                    { tex: String.raw`(1,1,1,1),\ (0,0,1,2),\ (0,0,0,-1) \Rightarrow \dim V = 3`, reason: "Escalonamos los generadores de V: los tres son libres." },
                    { tex: String.raw`V:\ x - y = 0`, reason: "Vemos que los tres tienen x = y; como falta una sola implícita, es esa." },
                    { tex: String.raw`U \cap V:\ z = t,\ x = y \Rightarrow \langle (1,1,0,0), (0,0,1,1) \rangle`, reason: "Juntamos las implícitas: dos ecuaciones independientes, dimensión 2." },
                    { tex: String.raw`\dim(U + V) = 3 + 3 - 2 = 4 \Rightarrow U + V = \mathbb{R}^4`, reason: "Aplicamos Grassmann. No es directa: la intersección no es {0}." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: repartir v entre U y W</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">ℝ² = U ⊕ W, con U = ⟨(2, 1)⟩ y W = ⟨(−1, 1)⟩. Mueve u hasta que u esté en U y lo que falta hasta v, v − u, esté en W.</p>
                <p className="nb-caption">u salta de nudo en nudo. La flecha discontinua es v − u.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure u={state.u} solved={solved} onChange={(u) => setState({ u, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
