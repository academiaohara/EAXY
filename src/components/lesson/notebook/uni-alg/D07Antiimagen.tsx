"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Plano, Vector, type Cx } from "./plano";
import { Hoja, Linea } from "./matriz";
import { D07_DOUBTS } from "./tema4-dudas";
import { AR7, LEVEL, R7, aplicar, checkR7 } from "./tema4";

/** Álgebra Lineal · Tema 4 · 7. Imagen de un subespacio y antiimagen de un vector y de un subespacio. */

type State = { p: Cx; checked: boolean };
const INITIAL: State = { p: R7.p, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = s.p;
  const ok =
    Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= R7.min[0] && v[0] <= R7.max[0] && v[1] >= R7.min[1] && v[1] <= R7.max[1];
  return { p: ok ? (v as Cx) : R7.p, checked: s.checked === true };
};

/** T de matriz (1 2; 2 4): las antiimágenes de los vectores de la imagen son las rectas x + 2y = c, paralelas al núcleo. */
function AntiimagenFigure({ beat }: { beat: number }) {
  return (
    <Plano label="La antiimagen de un vector de la imagen es una recta paralela al núcleo: un vector particular más el núcleo" centro={[0.4, 0.6]} alto={4.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Linea e={e} a={1} b={2} c={0} color={CAL.bad} width={2.4} />
          <Rotulo e={e} x={-2.6} y={1.3} dx={0} dy={-10} color={CAL.bad} anchor="start">Ker T</Rotulo>
          {beat >= 1 && (
            <>
              <Linea e={e} a={1} b={2} c={2} color={CAL.p} width={2.4} />
              <Punto e={e} x={0} y={1} color={CAL.p} r={5} />
              <Rotulo e={e} x={0} y={1} dx={10} dy={-8} color={CAL.p} anchor="start">v₀ = (0; 1)</Rotulo>
              <Rotulo e={e} x={3.2} y={-0.6} dx={0} dy={18} color={CAL.p} anchor="end">{"T⁻¹(2; 4) = v₀ + Ker T"}</Rotulo>
              <Rotulo e={e} x={1.2} y={2.5} color={CAL.muted} anchor="start">{"T⁻¹(1; 0): vacía"}</Rotulo>
            </>
          )}
        </>
      )}
    </Plano>
  );
}

function SubespacioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La antiimagen de un subespacio es un subespacio que contiene al núcleo; se obtiene exigiendo a T(v) las implícitas de U">
      <text x={24} y={30} fontSize={13} fill={CAL.muted}>
        {"T(x; y; z) = (x + y; y + z);  U = ⟨(1; 1)⟩"}
      </text>
      <text x={24} y={70} fontSize={15} fill={CAL.ink}>
        {"U: y₁ − y₂ = 0"}
      </text>
      {beat >= 1 && (
        <>
          <text x={24} y={110} fontSize={15} fill={CAL.p}>
            {"T(v) en U:  (x + y) − (y + z) = 0"}
          </text>
          <text x={24} y={146} fontSize={15} fill={CAL.ok}>
            {"T⁻¹(U):  x − z = 0;  dim 2"}
          </text>
          <text x={24} y={186} fontSize={15} fill={CAL.bad}>
            {"Ker T = ⟨(1; −1; 1)⟩ cumple x − z = 0"}
          </text>
          <text x={240} y={250} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Siempre contiene al núcleo, que es la antiimagen del 0.
          </text>
        </>
      )}
    </Hoja>
  );
}

function ImagenSubFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La imagen de un subespacio la generan las imágenes de una base suya">
      <text x={24} y={30} fontSize={13} fill={CAL.muted}>
        {"Misma T;  W = ⟨(1; 0; 0); (0; 0; 1)⟩"}
      </text>
      <text x={24} y={70} fontSize={15} fill={CAL.ink}>
        {"T(1; 0; 0) = (1; 0);   T(0; 0; 1) = (0; 1)"}
      </text>
      {beat >= 1 && (
        <>
          <text x={24} y={112} fontSize={15} fill={CAL.ok}>
            {"T(W) = ⟨(1; 0); (0; 1)⟩ = ℝ²"}
          </text>
          <text x={24} y={160} fontSize={15} fill={CAL.ink}>
            {"T(1; −1; 1) = (0; 0)"}
          </text>
          <text x={24} y={190} fontSize={15} fill={CAL.ink}>
            {"T(⟨(1; −1; 1)⟩) = {0}"}
          </text>
          <text x={240} y={250} textAnchor="middle" fontSize={13} fill={CAL.muted}>
            Las imágenes generan T(W), pero pueden no ser libres.
          </text>
        </>
      )}
    </Hoja>
  );
}

function RetoFigure({ p, solved, onChange }: { p: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const tp = aplicar(AR7, p);
  return (
    <Plano
      label="Reto: mover v hasta que T(v) = (2; 4)"
      centro={[0, 0.4]}
      alto={6.4}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={316} y={14} w={150} lines={[`v = (${p[0]}; ${p[1]})`, `T(v) = (${tp[0]}; ${tp[1]})`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Linea e={e} a={1} b={2} c={0} color={CAL.bad} width={2} dashed />
          <Rotulo e={e} x={-3.6} y={1.8} dx={0} dy={-10} color={CAL.bad} anchor="start">Ker T</Rotulo>
          {solved && <Linea e={e} a={1} b={2} c={2} color={CAL.ok} width={2.4} />}
          {(p[0] !== 0 || p[1] !== 0) && <Vector e={e} b={p} color={solved ? CAL.ok : CAL.p} />}
          <ArrastreRejilla e={e} z={p} label={`Vector v: (${p[0]}; ${p[1]})`} min={R7.min} max={R7.max} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Plano>
  );
}

export default function D07Antiimagen() {
  const [state, setState] = useNotebookState("alg4-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Antiimagen de un vector", beats: 2, tutor: { doubts: D07_DOUBTS[0] } },
    { title: "Antiimagen de un subespacio", beats: 2, tutor: { doubts: D07_DOUBTS[1] } },
    { title: "Imagen de un subespacio", beats: 2, tutor: { doubts: D07_DOUBTS[2] } },
    { title: "Cómo se calcula: antiimágenes con datos de examen", tutor: { doubts: D07_DOUBTS[3] } },
    { title: "Reto: un vector que va a (2; 4)", done: solved, tutor: { doubts: D07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg4-07" title="Imagen y antiimagen" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de dónde viene un vector">Antiimagen de un vector</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>antiimagen</strong> de w son los vectores que T lleva a w. Se halla resolviendo el sistema AX = w.</p>
                    <Formula tex={String.raw`T^{-1}(w) = \{v \in V : T(v) = w\}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si w no está en la imagen, el sistema es incompatible y la antiimagen es vacía. Si está, es un vector particular más todo el núcleo:</p>
                    <Formula tex={String.raw`T^{-1}(w) = v_0 + \ker T`} />
                    <Note tone="blue">No es un subespacio salvo para w = 0: no contiene al 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <AntiimagenFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; todo lo que cae dentro de U">Antiimagen de un subespacio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La antiimagen de un subespacio U de W, <M tex="T^{-1}(U) = \{v : T(v) \in U\}" />, sí es un subespacio de V, y contiene al núcleo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se calcula escribiendo T(v) con las coordenadas de v y exigiéndole las implícitas de U: salen las implícitas de la antiimagen.</p>
                    <Note tone="blue">Si U viene dado por generadores, se pide AX = λu₁ + μu₂ y se eliminan los parámetros.</Note>
                  </Reveal>
                </div>
                <div>
                  <SubespacioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; hacia delante">Imagen de un subespacio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La imagen de un subespacio W de V la generan las imágenes de una base de W: <M tex="T(\langle w_1, \dots, w_k \rangle) = \langle T(w_1), \dots, T(w_k) \rangle" />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esas imágenes generan, pero no siempre son libres: se escalonan y se quitan las que sobran. Si W está dentro del núcleo, su imagen es {"{0}"}.</p>
                  </Reveal>
                </div>
                <div>
                  <ImagenSubFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: antiimágenes con datos de examen</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Con la T de ℝ³ en ℝ⁴ de las hojas anteriores, de columnas <M tex="(0,-1,0,-1)" />, <M tex="(0,2,1,1)" /> y <M tex="(0,1,0,1)" />, halla <M tex="T^{-1}(e'_2 + e'_3)" /> y <M tex="T^{-1}(2e'_1 + e'_2 - e'_3)" />.
                  </p>
                  <p className="nb-caption">Se resuelve AX = w en cada caso.</p>
                </div>
                <WorkedSteps
                  id="alg4-07-calculo"
                  steps={[
                    { tex: String.raw`T(x,y,z) = (0,\ -x + 2y + z,\ y,\ -x + y + z)`, reason: "Escribimos T con la matriz." },
                    { tex: String.raw`-x + 2y + z = 1,\quad y = 1,\quad -x + y + z = 0`, reason: "Igualamos a (0, 1, 1, 0); la primera componente da 0 = 0." },
                    { tex: String.raw`y = 1,\ z = x - 1 \Rightarrow T^{-1}(e'_2 + e'_3) = (0, 1, -1) + \langle (1, 0, 1) \rangle`, reason: "Resolvemos con x libre: un vector particular más el núcleo." },
                    { tex: String.raw`0 = 2 \Rightarrow T^{-1}(2e'_1 + e'_2 - e'_3) = \varnothing`, reason: "La primera componente de toda imagen es 0 y aquí debería ser 2: no está en la imagen." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un vector que va a (2; 4)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">T(x, y) = (x + 2y, 2x + 4y). Mueve v hasta que T(v) = (2, 4).</p>
                <p className="nb-caption">La recta discontinua es el núcleo. Cuando aciertes, aparecerá toda la antiimagen.</p>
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
