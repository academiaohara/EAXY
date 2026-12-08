"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GCX, GCY, GonioCircle } from "./trig1b-dibujo";
import { checkCuadranteIV, norm360 } from "./trig1b";

export { checkCuadranteIV };

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 45, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: norm360(Math.round(num(s.a, 45, 0, 359) / 15) * 15), checked: s.checked === true };
};

const SIGNS = [
  ["I", "+", "+", 1, 1],
  ["II", "+", "−", -1, 1],
  ["III", "−", "−", -1, -1],
  ["IV", "−", "+", 1, -1],
] as const;

export default function T43Goniometrica() {
  const [state, setState] = useNotebookState("n1b-43", INITIAL, validate);
  const result = state.checked ? checkCuadranteIV(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La circunferencia goniométrica",
      beats: 3,
      tutor: {
        say: ["Para cualquier ángulo, el punto P de la circunferencia de radio 1 tiene coordenadas (cos α, sen α). Así se definen las razones de ángulos mayores de 90°."],
        doubts: [{ id: "negativos", label: "¿Un coseno negativo?", message: "Sí: si P está a la izquierda del eje vertical, su abscisa es negativa." }],
      },
    },
    {
      title: "Signos por cuadrantes",
      beats: 3,
      tutor: {
        say: ["El seno es positivo arriba (cuadrantes I y II); el coseno, a la derecha (I y IV)."],
        doubts: [{ id: "tangente", label: "¿Y la tangente?", message: "Cociente de los dos: positiva en I y III, negativa en II y IV." }],
      },
    },
    {
      title: "Un ángulo del tercer cuadrante",
      beats: 3,
      tutor: {
        say: ["225° = 180° + 45°: P es el de 45° girado media vuelta, así que sus coordenadas cambian de signo."],
        doubts: [{ id: "mas", label: "¿Y ángulos mayores de 360°?", message: "Se quitan vueltas: 400° y 40° tienen las mismas razones." }],
      },
    },
    {
      title: "Reto: sen α = −1/2, cos α > 0",
      done: solved,
      tutor: {
        say: ["Gira P (de 15° en 15°) hasta un ángulo con seno −1/2 y coseno positivo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Seno negativo: abajo. Coseno positivo: a la derecha. Y sen 30° = 1/2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-43" title="Razones de un ángulo cualquiera" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cualquier ángulo">La circunferencia goniométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>α = 30°: P = (0,87; 0,5).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>α = 150°: P = (−0,87; 0,5).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\cos 150^\circ = -\cos 30^\circ \qquad \operatorname{sen} 150^\circ = \operatorname{sen} 30^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puntos de 30 y 150 grados">
                    <GonioCircle />
                    <AngleRay a={30} color={C.curve} sin cosine />
                    {beat >= 1 && <AngleRay a={150} color={C.point} sin cosine arcR={22} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · signos">Signos por cuadrantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>I: todo positivo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>II: solo el seno positivo. III: solo la tangente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>IV: solo el coseno positivo.</p>
                    <Note tone="blue">Mira hacia dónde está P: arriba o abajo para el seno, derecha o izquierda para el coseno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Signos del seno y el coseno por cuadrantes">
                    <GonioCircle marks="none" />
                    {SIGNS.map(([q, s, c, dx, dy], i) =>
                      beat >= Math.min(i, 2) ? (
                        <g key={q} pointerEvents="none">
                          <text x={GCX + dx * 60} y={GCY - dy * 60 - 8} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            {q}
                          </text>
                          <text x={GCX + dx * 60} y={GCY - dy * 60 + 12} textAnchor="middle" fontSize={12} fill={C.tangent}>
                            {`sen ${s}`}
                          </text>
                          <text x={GCX + dx * 60} y={GCY - dy * 60 + 28} textAnchor="middle" fontSize={12} fill={C.curve}>
                            {`cos ${c}`}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo">Un ángulo del tercer cuadrante</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">sen 225°</p>
                  <Reveal at={0} beat={beat}>
                    <p>225° = 180° + 45°: tercer cuadrante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Seno negativo, con el mismo valor absoluto que el de 45°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{sen} 225^\circ = -\operatorname{sen} 45^\circ = -\tfrac{\sqrt 2}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="225 grados y 45 grados">
                    <GonioCircle />
                    <AngleRay a={45} color={C.muted} sin arc={false} />
                    <AngleRay a={225} color={C.point} sin />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">sen α = −1/2, cos α &gt; 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Gira P (de 15° en 15°) hasta un ángulo con <strong>seno −1/2</strong> y <strong>coseno positivo</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: seno −1/2 y coseno positivo" data-notebook-interactive="true">
                  <GonioCircle marks="none" axisTicks />
                  <AngleRay a={state.a} color={ink} sin cosine />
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
