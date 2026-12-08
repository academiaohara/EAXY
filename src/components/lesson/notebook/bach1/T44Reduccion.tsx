"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GonioCircle } from "./trig1b-dibujo";
import { checkRelacionados, norm360 } from "./trig1b";

export { checkRelacionados };

type State = { angles: number[]; checked: boolean };
const INITIAL: State = { angles: [60, 100, 270], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angles: INITIAL.angles.map((fb, i) => norm360(Math.round(num(s.angles?.[i], fb, 0, 359) / 5) * 5)), checked: s.checked === true };
};

const COLORS = [C.curve, C.point, C.muted];

export default function T44Reduccion() {
  const [state, setState] = useNotebookState("n1b-44", INITIAL, validate);
  const result = state.checked ? checkRelacionados(state.angles) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ángulos relacionados con α",
      beats: 3,
      tutor: {
        say: ["Los ángulos 180° − α, 180° + α y 360° − α tienen las razones de α con otro signo: son su reflejo en los ejes o en el origen."],
        doubts: [{ id: "reflejo", label: "¿Qué reflejo es cada uno?", message: "180° − α: eje vertical. 360° − α: eje horizontal. 180° + α: el origen." }],
      },
    },
    {
      title: "Reducir al primer cuadrante",
      beats: 3,
      tutor: {
        say: ["Para calcular la razón de un ángulo de otro cuadrante, se busca el agudo relacionado y se pone el signo del cuadrante."],
        doubts: [{ id: "memoria", label: "¿Tengo que memorizar fórmulas?", message: "Mejor dibujar: el punto en la circunferencia dice el signo." }],
      },
    },
    {
      title: "Hallar todas las razones",
      beats: 3,
      tutor: {
        say: ["Si se conoce una razón y el cuadrante, las otras salen de sen² + cos² = 1 con el signo del cuadrante."],
        doubts: [{ id: "cuadrante", label: "¿Por qué hace falta el cuadrante?", message: "Porque la raíz cuadrada da el valor absoluto: el signo lo decide el cuadrante." }],
      },
    },
    {
      title: "Reto: los relacionados con 40°",
      done: solved,
      tutor: {
        say: ["El radio naranja es 40°. Coloca los otros tres puntos (de 5° en 5°) en los ángulos cuyas razones son las de 40° con otro signo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Refleja el punto de 40° en el eje vertical, en el horizontal y en el origen." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-44" title="Reducción al primer cuadrante" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · simetrías", "Explicar · reducir", "Explicar · completar"][page]}>{["Ángulos relacionados con α", "Reducir al primer cuadrante", "Hallar todas las razones"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Con α = 30°: 150°, 210° y 330°.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\operatorname{sen}(180^\circ - \alpha) = \operatorname{sen}\alpha" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\cos(180^\circ + \alpha) = -\cos\alpha" />
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">cos 120°</p>
                      <Reveal at={0} beat={beat}>
                        <p>120° = 180° − 60°: segundo cuadrante.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Allí el coseno es negativo.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\cos 120^\circ = -\cos 60^\circ = -\tfrac{1}{2}" />
                        <Note tone="blue">Igual: tg 135° = −tg 45° = −1.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">sen α = 3/5 y α en el segundo cuadrante.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\cos^2\alpha = 1 - \tfrac{9}{25} = \tfrac{16}{25}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos\alpha = -\tfrac{4}{5} \quad (\text{segundo cuadrante})" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\operatorname{tg}\alpha = -\tfrac{3}{4}" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulos relacionados en la circunferencia">
                    <GonioCircle />
                    {page === 0 && (
                      <>
                        <AngleRay a={30} color={C.curve} />
                        {[150, 210, 330].map((a, i) => (beat >= Math.min(i, 2) ? <AngleRay key={a} a={a} color={C.point} arc={false} /> : null))}
                      </>
                    )}
                    {page === 1 && (
                      <>
                        <AngleRay a={60} color={C.muted} cosine arc={false} />
                        <AngleRay a={120} color={C.point} cosine />
                      </>
                    )}
                    {page === 2 && <AngleRay a={143} color={C.point} sin cosine />}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los relacionados con 40°</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El radio naranja marca <strong>40°</strong>. Coloca los otros tres puntos en los ángulos cuyas razones son las de 40° salvo el signo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulos relacionados con 40 grados" data-notebook-interactive="true">
                  <GonioCircle />
                  <AngleRay a={40} color={C.secant} name="40°" />
                  {state.angles.map((a, i) => (
                    <AngleRay key={`r${i}`} a={a} color={solved ? C.tangent : COLORS[i]!} arc={false} />
                  ))}
                  {state.angles.map((a, i) => (
                    <CircleHandle
                      key={i}
                      a={a}
                      label={`Ángulo ${i + 1}`}
                      color={solved ? C.tangent : COLORS[i]!}
                      snap={5}
                      onChange={(v) => setState((s) => ({ angles: s.angles.map((w, k) => (k === i ? v : w)), checked: false }))}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
