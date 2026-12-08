"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleRay, CircleHandle, GCX, GCY, GR, GonioCircle } from "./trig1b-dibujo";
import { checkRadianes, norm360 } from "./trig1b";

export { checkRadianes };

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: norm360(Math.round(num(s.a, 30, 0, 359) / 15) * 15), checked: s.checked === true };
};

const ONE_RAD = 180 / Math.PI;

export default function T41Radianes() {
  const [state, setState] = useNotebookState("n1b-41", INITIAL, validate);
  const result = state.checked ? checkRadianes(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El radián",
      beats: 3,
      tutor: {
        say: ["Un radián es el ángulo cuyo arco mide lo mismo que el radio. No depende del tamaño de la circunferencia."],
        doubts: [{ id: "por-que", label: "¿Para qué otra unidad?", message: "Porque mide el ángulo con una longitud: simplifica muchas fórmulas, sobre todo en derivadas." }],
      },
    },
    {
      title: "Equivalencias",
      beats: 3,
      tutor: {
        say: ["La circunferencia completa mide 2πr, así que tiene 2π radianes: 360° = 2π rad y 180° = π rad."],
        doubts: [{ id: "decimal", label: "¿Cuánto es un radián en grados?", message: "180°/π ≈ 57,3°." }],
      },
    },
    {
      title: "Pasar de grados a radianes",
      beats: 3,
      tutor: {
        say: ["Se usa la proporción 180° ↔ π rad: se multiplica por π/180 o por 180/π."],
        doubts: [{ id: "pi", label: "¿Dejo π o lo calculo?", message: "Se suele dejar π: 5π/6 rad es exacto; 2,618 rad es una aproximación." }],
      },
    },
    {
      title: "Reto: 3π/4 rad",
      done: solved,
      tutor: {
        say: ["La circunferencia solo tiene marcas en radianes. Gira el punto (de 15° en 15°) hasta el ángulo de 3π/4 rad."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "π es media vuelta. 3π/4 son tres cuartas partes de esa media vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-41" title="Medida de ángulos: grados y radianes" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · unidad">El radián</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se toma un trozo de arco igual al radio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El ángulo que abarca es 1 radián.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\alpha \text{ (rad)} = \dfrac{\text{arco}}{\text{radio}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un radián: arco igual al radio">
                    <GonioCircle marks="none" />
                    <line x1={GCX} y1={GCY} x2={GCX + GR} y2={GCY} stroke={C.secant} strokeWidth={4} />
                    <text x={GCX + GR / 2} y={GCY + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                      r
                    </text>
                    {beat >= 0 && (
                      <path
                        d={`M${GCX + GR},${GCY} A${GR},${GR} 0 0 0 ${GCX + GR * Math.cos(1)},${GCY - GR * Math.sin(1)}`}
                        fill="none"
                        stroke={C.secant}
                        strokeWidth={5}
                      />
                    )}
                    {beat >= 1 && <AngleRay a={ONE_RAD} color={C.point} arc={false} />}
                    {beat >= 1 && <AngleArc x={GCX} y={GCY} from={0} to={ONE_RAD} r={34} color={C.point} />}
                    {beat >= 1 && (
                      <text x={GCX + 44} y={GCY - 16} fontSize={13} fontWeight={700} fill={C.point}>
                        1 rad
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · equivalencias">Equivalencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="360^\circ = 2\pi \text{ rad}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="180^\circ = \pi \text{ rad} \qquad 90^\circ = \tfrac{\pi}{2} \text{ rad}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">1 rad ≈ 57,3°: caben algo más de 6 radianes en una vuelta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrantes en radianes">
                    <GonioCircle marks={beat >= 1 ? "pi" : "none"} />
                    {beat >= 2 &&
                      [1, 2, 3, 4, 5, 6].map((k) => <AngleRay key={k} a={k * ONE_RAD} color={C.secant} arc={false} name={`${k}`} />)}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · convertir">Pasar de grados a radianes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="150^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{5\pi}{6} \text{ rad}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{\pi}{3} \text{ rad} \cdot \dfrac{180^\circ}{\pi} = 60^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2 \text{ rad} \cdot \dfrac{180^\circ}{\pi} \approx 114{,}6^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="150 grados son 5π/6 radianes">
                    <GonioCircle marks="pi" />
                    <AngleRay a={150} color={C.point} name="5π/6" />
                    {beat >= 1 && <AngleRay a={60} color={C.curve} name="π/3" arcR={20} />}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">3π/4 rad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Gira el punto (salta de 15° en 15°) hasta el ángulo de <strong>3π/4 radianes</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo de 3π/4 radianes" data-notebook-interactive="true">
                  <GonioCircle marks="pi" />
                  <AngleRay a={state.a} color={ink} />
                  <CircleHandle a={state.a} label="Punto de la circunferencia" color={ink} snap={15} onChange={(a) => setState(() => ({ a, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
