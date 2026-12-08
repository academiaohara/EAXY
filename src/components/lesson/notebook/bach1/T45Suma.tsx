"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleRay, CircleHandle, GCX, GCY, GonioCircle } from "./trig1b-dibujo";
import { checkSuma75, norm360 } from "./trig1b";

export { checkSuma75 };

type State = { a: number; total: number; checked: boolean };
const INITIAL: State = { a: 15, total: 30, checked: false };
const snap15 = (v: number) => norm360(Math.round(v / 15) * 15);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: snap15(num(s.a, 15, 0, 359)), total: snap15(num(s.total, 30, 0, 359)), checked: s.checked === true };
};

/** α desde 0° y β a continuación, cada uno con su arco. */
function TwoArcs({ a, total, colorA = C.curve, colorB = C.secant }: { a: number; total: number; colorA?: string; colorB?: string }) {
  const b = norm360(total - a);
  return (
    <g pointerEvents="none">
      {a > 0 && <AngleArc x={GCX} y={GCY} from={0} to={a} r={34} color={colorA} />}
      {b > 0 && <AngleArc x={GCX} y={GCY} from={a} to={a + b} r={52} color={colorB} />}
      <AngleRay a={a} color={colorA} arc={false} name={`α = ${a}°`} />
      <AngleRay a={total} color={colorB} arc={false} name={`β = ${b}°`} />
    </g>
  );
}

export default function T45Suma() {
  const [state, setState] = useNotebookState("n1b-45", INITIAL, validate);
  const b = norm360(state.total - state.a);
  const result = state.checked ? checkSuma75(state.a, b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Seno de una suma",
      beats: 3,
      tutor: {
        say: ["El seno de una suma no es la suma de los senos: sen(α + β) = sen α cos β + cos α sen β."],
        doubts: [{ id: "comprobar", label: "¿Cómo veo que sen(α + β) ≠ sen α + sen β?", message: "Con α = β = 90°: sen 180° = 0, pero sen 90° + sen 90° = 2." }],
      },
    },
    {
      title: "Coseno y resta",
      beats: 3,
      tutor: {
        say: ["cos(α + β) = cos α cos β − sen α sen β. Para la resta, se cambia el signo de β."],
        doubts: [{ id: "signos", label: "¿Cómo recuerdo los signos?", message: "En el seno se conserva el signo de la operación; en el coseno, se cambia." }],
      },
    },
    {
      title: "Tangente de la suma",
      beats: 3,
      tutor: {
        say: ["Dividiendo las dos fórmulas: tg(α + β) = (tg α + tg β)/(1 − tg α · tg β)."],
        doubts: [{ id: "no-existe", label: "¿Y si el denominador es 0?", message: "Entonces α + β = 90° (o 270°): su tangente no existe." }],
      },
    },
    {
      title: "Reto: 75° con ángulos notables",
      done: solved,
      tutor: {
        say: ["Mueve α y el final de β (de 15° en 15°) para construir 75° como suma de dos ángulos notables."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los notables son 30°, 45° y 60°. ¿Cuáles suman 75°?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-45" title="Razones de la suma y la resta de ángulos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · seno", "Explicar · coseno", "Explicar · tangente"][page]}>{["Seno de una suma", "Coseno y resta", "Tangente de la suma"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen}(\alpha + \beta) = \operatorname{sen}\alpha\cos\beta + \cos\alpha\operatorname{sen}\beta" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>sen 90° = sen(60° + 30°):</p>
                        <Formula tex="\tfrac{\sqrt3}{2}\cdot\tfrac{\sqrt3}{2} + \tfrac12\cdot\tfrac12 = \tfrac34 + \tfrac14 = 1" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Comprobado: sen 90° = 1.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \operatorname{sen}\alpha\operatorname{sen}\beta" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>cos 15° = cos(45° − 30°):</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\tfrac{\sqrt2}{2}\cdot\tfrac{\sqrt3}{2} + \tfrac{\sqrt2}{2}\cdot\tfrac12 = \tfrac{\sqrt6 + \sqrt2}{4} \approx 0{,}966" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{tg}(\alpha + \beta) = \dfrac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>tg 105° = tg(60° + 45°):</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\dfrac{\sqrt3 + 1}{1 - \sqrt3} = -2 - \sqrt3 \approx -3{,}73" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ángulo como suma de dos">
                    <GonioCircle />
                    {page === 0 && <TwoArcs a={60} total={90} />}
                    {page === 1 && (
                      <>
                        <AngleRay a={45} color={C.curve} name="45°" arcR={48} />
                        {beat >= 1 && <AngleRay a={15} color={C.point} name="45° − 30°" />}
                      </>
                    )}
                    {page === 2 && <TwoArcs a={60} total={105} />}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">75° con ángulos notables</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mueve el punto de <strong>α</strong> y el punto final de <strong>α + β</strong> (de 15° en 15°) para construir <strong>75°</strong> como suma de dos ángulos notables.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: 75 grados como suma" data-notebook-interactive="true">
                  <GonioCircle />
                  <TwoArcs a={state.a} total={state.total} colorA={solved ? C.tangent : C.curve} colorB={solved ? C.tangent : C.secant} />
                  <CircleHandle a={state.a} label="Punto de α" color={C.curve} snap={15} onChange={(a) => setState((s) => ({ ...s, a, checked: false }))} />
                  <CircleHandle a={state.total} label="Punto de α + β" color={C.secant} snap={15} onChange={(total) => setState((s) => ({ ...s, total, checked: false }))} />
                </svg>
                <p className="nb-caption">β = {b}°</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
