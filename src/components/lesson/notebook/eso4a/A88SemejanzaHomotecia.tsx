"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GeoBoard, Label, Poly, Pt, Seg } from "./semejanza-dibujo";
import { checkCentroHomotecia, F, F2 } from "./semejanza";

export { checkCentroHomotecia };

type P = [number, number];
type State = { ox: number; oy: number; checked: boolean };
const INITIAL: State = { ox: 14, oy: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ox: Math.round(num(s.ox, INITIAL.ox, 0, 20)), oy: Math.round(num(s.oy, INITIAL.oy, 0, 12)), checked: s.checked === true };
};

const homo = (o: P, k: number, pts: P[]): P[] => pts.map(([x, y]) => [o[0] + k * (x - o[0]), o[1] + k * (y - o[1])]);
/** Punto de la recta o → p a `t` veces la distancia de o a p. */
const along = (o: P, p: P, t: number): P => [o[0] + t * (p[0] - o[0]), o[1] + t * (p[1] - o[1])];

const O1: P = [1, 2];
const Q: P[] = [
  [3, 3],
  [5, 3],
  [5, 4],
  [3, 5],
];
const O2: P = [10, 6];
const Q2: P[] = [
  [12, 7],
  [15, 7],
  [15, 8],
  [12, 10],
];

export default function A88SemejanzaHomotecia() {
  const [state, setState] = useNotebookState("n4a-88", INITIAL, validate);
  const result = state.checked ? checkCentroHomotecia(state.ox, state.oy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ampliar desde un punto",
      beats: 3,
      tutor: {
        say: ["Una homotecia de centro O y razón k lleva cada punto A a A′, en la recta OA, con OA′ = k · OA."],
        doubts: [{ id: "paralelos", label: "¿Por qué salen lados paralelos?", message: "Por Tales: cada lado de F′ es paralelo al de F y mide k veces más." }],
      },
    },
    {
      title: "Ampliar y reducir",
      beats: 3,
      tutor: {
        say: ["Si k > 1, la figura se amplía; si 0 < k < 1, se reduce. Las áreas se multiplican por k²."],
        doubts: [{ id: "uno", label: "¿Y si k = 1?", message: "Cada punto se queda donde estaba: la figura no cambia." }],
      },
    },
    {
      title: "Razón negativa",
      beats: 3,
      tutor: {
        say: ["Con k negativa, A′ cae al otro lado de O: la figura sale girada media vuelta."],
        doubts: [{ id: "medida", label: "¿Los lados miden k veces más?", message: "Miden |k| veces más. Con k = −1 la figura tiene el mismo tamaño, pero dada la vuelta." }],
      },
    },
    {
      title: "Reto: el centro de la homotecia",
      done: solved,
      tutor: {
        say: ["F′ es F ampliada con una homotecia. Arrastra O hasta su centro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El centro está en la recta que une cada vértice de F con su vértice de F′. Prolonga dos de esas rectas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-88" title="Construir figuras semejantes: homotecia" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const Q2x = homo(O1, 2, Q);
          return (
            <>
              <PageHeading eyebrow="Explicar · homotecia">Ampliar desde un punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Para ampliar F al doble desde un punto O:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se trazan rectas desde O por cada vértice de F.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En cada recta se lleva el vértice al doble de distancia de O:</p>
                    <Formula tex="OA' = 2 \cdot OA" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Uniendo los nuevos vértices sale F′, semejante a F con razón 2.</p>
                    <Note tone="green">Los lados de F′ son paralelos a los de F y miden el doble.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Homotecia de centro O y razón 2">
                    {(b) => (
                      <>
                        {Q.map((p, i) => (
                          <Seg key={i} b={b} from={O1} to={along(O1, p, 2.25)} color={C.muted} dashed />
                        ))}
                        <Poly b={b} pts={Q} color={C.curve} />
                        <Label b={b} at={[4, 3]} dy={18} text="F" color={C.curve} bold />
                        {beat >= 1 && Q2x.map((p, i) => <circle key={i} cx={b.px(p[0])} cy={b.py(p[1])} r={4} fill={C.point} pointerEvents="none" />)}
                        {beat >= 2 && (
                          <>
                            <Poly b={b} pts={Q2x} color={C.point} />
                            <Label b={b} at={[7, 4]} dy={18} text="F′" color={C.point} bold />
                          </>
                        )}
                        <Pt b={b} at={O1} name="O" dx={-16} dy={14} />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const k3 = homo(O1, 3, Q);
          const k05 = homo(O1, 0.5, Q);
          return (
            <>
              <PageHeading eyebrow="Explicar · la razón k">Ampliar y reducir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La razón k decide el tamaño de F′.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <strong>k = 3</strong>, F′ es el triple: si F mide 8 cm², F′ mide 8 · 3² = 72 cm².
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con <strong>k = 1/2</strong>, F′ se reduce a la mitad y queda entre O y F.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="k > 1 \;\Rightarrow\; \text{ampliación} \qquad 0 < k < 1 \;\Rightarrow\; \text{reducción}" />
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Homotecias de razón 3 y razón 1/2">
                    {(b) => (
                      <>
                        {Q.map((p, i) => (
                          <Seg key={i} b={b} from={O1} to={along(O1, p, 3.15)} color={C.muted} dashed />
                        ))}
                        <Poly b={b} pts={Q} color={C.curve} />
                        <Poly b={b} pts={k3} color={C.point} />
                        <Label b={b} at={[10, 5]} dy={18} text="k = 3" color={C.point} bold />
                        {beat >= 1 && (
                          <>
                            <Poly b={b} pts={k05} color={C.tangent} />
                            <Label b={b} at={[3, 2.5]} dx={6} dy={18} anchor="start" text="k = 1/2" color={C.tangent} bold />
                          </>
                        )}
                        <Pt b={b} at={O1} name="O" dx={-16} dy={14} />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const neg = homo(O2, -1, Q2);
          return (
            <>
              <PageHeading eyebrow="Explicar · k negativa">Razón negativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con k negativa, cada vértice pasa al otro lado de O.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con k = −1, A′ está en la recta OA, a la misma distancia de O pero al otro lado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>F′ tiene el mismo tamaño que F y está girada media vuelta alrededor de O.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con k = −2 sería el doble de grande y también girada media vuelta.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Homotecia de razón −1">
                    {(b) => (
                      <>
                        {Q2.map((p, i) => (
                          <Seg key={i} b={b} from={along(O2, p, -1.2)} to={along(O2, p, 1.2)} color={C.muted} dashed />
                        ))}
                        <Poly b={b} pts={Q2} color={C.curve} />
                        <Label b={b} at={[13.5, 7]} dy={18} text="F" color={C.curve} bold />
                        {beat >= 0 && (
                          <>
                            <Poly b={b} pts={neg} color={C.point} />
                            <Label b={b} at={[6.5, 5]} dy={-8} text="F′" color={C.point} bold />
                          </>
                        )}
                        <Pt b={b} at={O2} name="O" dx={8} dy={-8} />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        const Op: P = [state.ox, state.oy];
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El centro de la homotecia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El triángulo morado F′ es el azul F ampliado con una homotecia. Arrastra O hasta el <strong>centro</strong> de esa homotecia.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: encontrar el centro de la homotecia" interactive>
                  {(b) => (
                    <>
                      {F.map((p, i) => (
                        <Seg key={i} b={b} from={Op} to={along(Op, p, 3)} color={C.secant} dashed />
                      ))}
                      <Poly b={b} pts={F} color={C.curve} />
                      <Poly b={b} pts={F2} color={C.point} fill={false} />
                      <Label b={b} at={[5, 2]} dy={18} text="F" color={C.curve} bold />
                      <Label b={b} at={[8, 3]} dy={18} text="F′" color={C.point} bold />
                      <Label b={b} at={Op} dx={-12} dy={16} anchor="end" text="O" color={ink} bold />
                      <DraggablePoint
                        x={b.px(Op[0])}
                        y={b.py(Op[1])}
                        label="Centro O"
                        color={ink}
                        step={20}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            ox: Math.max(0, Math.min(20, Math.round(b.unx(mx)))),
                            oy: Math.max(0, Math.min(12, Math.round(b.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                    </>
                  )}
                </GeoBoard>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
