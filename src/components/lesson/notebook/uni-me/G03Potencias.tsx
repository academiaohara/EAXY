"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL2 } from "./fasores";
import { L23, checkS3 } from "./sincrona";
import { G03_DOUBTS } from "./tema2-dudas";
import {
  AvrLoopFigure,
  ConstantPFigure,
  PowerComponentsFigure,
  UnityPfChallengeFigure,
} from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 3. Potencia activa y reactiva. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1.6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L23.min && s.ex <= L23.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};

export default function G03Potencias() {
  const [state, setState] = useNotebookState("me2-03", INITIAL, validate);
  const result = state.checked ? checkS3(state.ex) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Altura y avance de E₀", beats: 3, tutor: { doubts: G03_DOUBTS[0] } },
    { title: "La turbina fija P, la excitación fija Q", beats: 2, tutor: { doubts: G03_DOUBTS[1] } },
    { title: "El regulador de tensión", beats: 2, tutor: { doubts: G03_DOUBTS[2] } },
    { title: "Cómo se calcula: P, Q y δ", tutor: { doubts: G03_DOUBTS[3] } },
    { title: "Reto: factor de potencia unidad", done: solved, tutor: { doubts: G03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me2-03" title="Potencia activa y reactiva" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; las potencias se leen en el diagrama">Altura y avance de E₀</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con U fija en el eje, la potencia que entrega una fase depende solo de dónde está la punta de E₀.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`P = \frac{E_0\,U}{X_s}\,\sin\delta`} />
                    <p>Su altura, <M tex={String.raw`E_0\operatorname{sen}\delta`} />, es proporcional a la potencia activa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`} />
                    <p>Lo que la punta avanza más allá de U es proporcional a la reactiva: si sobrepasa U, el generador cede reactiva.</p>
                    <Note tone="blue">En trifásico, con tensiones simples, se multiplica por 3.</Note>
                  </Reveal>
                </div>
                <div>
                  <PowerComponentsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos mandos independientes">La turbina fija P, la excitación fija Q</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina da la misma potencia, la punta de E₀ no puede subir ni bajar: se mueve por una recta horizontal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al subir la excitación, E₀ crece, la punta avanza, δ disminuye y el generador cede más reactiva (sobreexcitado). Al bajarla, la absorbe (subexcitado).</p>
                    <Note tone="purple">Para cambiar P hay que actuar sobre la turbina: entonces la punta sube o baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <ConstantPFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; quién mueve la excitación">El regulador de tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>regulador de tensión</strong> mide la tensión en bornes y actúa sobre la corriente de excitación del rotor: si la tensión baja, sube la excitación. Así controla E₀ y, con ella, la reactiva que da o absorbe el generador.</p>
                    <p>También ayuda a la estabilidad: más excitación es más potencia máxima, <M tex={String.raw`E_0\,U/X_s`} />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada zona de trabajo carga un devanado. Sobreexcitado (cede reactiva, factor de potencia inductivo) la corriente de excitación es grande: se calienta el <strong>inductor</strong>, el rotor. Subexcitado (absorbe reactiva) la excitación es pequeña y la máquina se acerca al límite de estabilidad.</p>
                    <Note tone="blue">La turbina no puede cambiar la reactiva ni el regulador la activa: son dos mandos independientes.</Note>
                  </Reveal>
                </div>
                <div>
                  <AvrLoopFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: P, Q y δ</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona y dos de estas tres: E₀, δ y P. Se piden la que falta y la reactiva.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-03-calculo"
                  steps={[
                    { tex: String.raw`P = \frac{E_0\,U}{X_s}\sin\delta`, reason: "La potencia activa la fija la turbina y, con ella, el ángulo de carga." },
                    { tex: String.raw`\sin\delta = \frac{P\,X_s}{E_0\,U}`, reason: "Para despejar el ángulo con P y E₀ conocidas." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "Q positiva: cede reactiva (sobreexcitado). Negativa: la absorbe (subexcitado)." },
                    { tex: String.raw`E_0\sin\delta = \text{cte}`, reason: "Si se cambia la excitación sin tocar la turbina, P no varía: E₀·sen δ se mantiene, δ se ajusta y cambia Q." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: factor de potencia unidad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead"><M tex="X_s = 1{,}25" /> p.u. y la turbina da <M tex="P = 0{,}8" /> p.u. a una red de 1 p.u. Ajusta la excitación para que el generador no intercambie reactiva con la red.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <UnityPfChallengeFigure
                  ex={state.ex}
                  solved={solved}
                  onChangeEx={(ex) => setState((s) => (s.ex === ex ? s : { ex, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
