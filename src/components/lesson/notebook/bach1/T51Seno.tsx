"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleHandle } from "../eso4b/trig-dibujo";
import { C51, checkAmbiguo, end51 } from "./trig1b";

export { checkAmbiguo };

type State = { phis: number[]; checked: boolean };
const INITIAL: State = { phis: [270, 200], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { phis: INITIAL.phis.map((fb, i) => Math.round(num(s.phis?.[i], fb, 180, 359))), checked: s.checked === true };
};

const S = 22,
  X0 = 40,
  Y0 = 270;
const P = (x: number, y: number) => ({ x: X0 + x * S, y: Y0 - y * S });
const COLORS = [C.point, C.curve];

export default function T51Seno() {
  const [state, setState] = useNotebookState("n1b-51", INITIAL, validate);
  const result = state.checked ? checkAmbiguo(state.phis) : null;
  const solved = result?.ok === true;
  const Cpx = P(C51.x, C51.y);

  const pages: NotebookPage[] = [
    {
      title: "Lados y senos son proporcionales",
      beats: 3,
      tutor: {
        say: ["En cualquier triángulo, cada lado dividido entre el seno del ángulo opuesto da el mismo número."],
        doubts: [{ id: "radio", label: "¿Qué número es?", message: "El diámetro de la circunferencia que pasa por los tres vértices: 2R." }],
      },
    },
    {
      title: "Usar el teorema del seno",
      beats: 3,
      tutor: {
        say: ["Sirve cuando se conocen dos ángulos y un lado, o dos lados y el ángulo opuesto a uno de ellos."],
        doubts: [{ id: "tercer", label: "¿Y el tercer ángulo?", message: "Los tres suman 180°." }],
      },
    },
    {
      title: "El caso ambiguo",
      beats: 3,
      tutor: {
        say: ["Con dos lados y el ángulo opuesto a uno de ellos puede haber dos triángulos, uno o ninguno: sen B da dos ángulos suplementarios."],
        doubts: [{ id: "cuando", label: "¿Cuándo hay dos?", message: "Cuando sen B < 1 y los dos valores de B dejan sitio para C (A + B < 180°)." }],
      },
    },
    {
      title: "Reto: los dos triángulos",
      done: solved,
      tutor: {
        say: ["A = 30° y b = 10 están fijos. El lado a = 6 gira alrededor de C. Colócalo en las dos posiciones en las que toca la base."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Es como un compás de radio 6 con la punta en C: corta la base en dos puntos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-51" title="El teorema del seno y el caso ambiguo" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · teorema", "Explicar · ejemplo", "Explicar · ambigüedad"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\dfrac{a}{\operatorname{sen} A} = \dfrac{b}{\operatorname{sen} B} = \dfrac{c}{\operatorname{sen} C}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>El lado mayor está frente al ángulo mayor.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Esa razón común es 2R, el diámetro de la circunferencia circunscrita.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">A = 30°, B = 45°, a = 10</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="C = 180^\circ - 30^\circ - 45^\circ = 105^\circ" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="b = \dfrac{10 \operatorname{sen} 45^\circ}{\operatorname{sen} 30^\circ} \approx 14{,}14" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="c = \dfrac{10 \operatorname{sen} 105^\circ}{\operatorname{sen} 30^\circ} \approx 19{,}32" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">A = 30°, b = 10, a = 8</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} B = \dfrac{10 \cdot \tfrac12}{8} = 0{,}625" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>B ≈ 38,7° o B ≈ 141,3°.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>Las dos valen: 30° + 141,3° &lt; 180°. Hay dos triángulos.</p>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo y teorema del seno">
                    <line x1={20} x2={470} y1={Y0} y2={Y0} stroke={C.ink} />
                    <line x1={X0} y1={Y0} x2={Cpx.x} y2={Cpx.y} stroke={C.ink} strokeWidth={2} />
                    <AngleArc x={X0} y={Y0} from={0} to={30} r={40} color={C.secant} />
                    <text x={X0 + 48} y={Y0 - 8} fontSize={12} fontWeight={700} fill={C.secant}>
                      30°
                    </text>
                    {page === 2 &&
                      beat >= 1 &&
                      [Math.asin(-5 / 8), Math.PI - Math.asin(-5 / 8)].map((phi, i) => {
                        const e = P(C51.x + 8 * Math.cos(phi), C51.y + 8 * Math.sin(phi));
                        return <line key={i} x1={Cpx.x} y1={Cpx.y} x2={e.x} y2={e.y} stroke={COLORS[i]} strokeWidth={3} />;
                      })}
                    {page === 2 && <circle cx={Cpx.x} cy={Cpx.y} r={8 * S} fill="none" stroke={C.muted} strokeDasharray="4 4" />}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los dos triángulos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  A = 30° y b = 10 están fijos. Gira los dos lados <strong>a = 6</strong> alrededor de C hasta las <strong>dos posiciones</strong> en las que tocan la base.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: caso ambiguo del teorema del seno" data-notebook-interactive="true">
                  <g pointerEvents="none">
                    <line x1={20} x2={470} y1={Y0} y2={Y0} stroke={C.ink} />
                    <line x1={X0} y1={Y0} x2={Cpx.x} y2={Cpx.y} stroke={C.ink} strokeWidth={2} />
                    <AngleArc x={X0} y={Y0} from={0} to={30} r={40} color={C.secant} />
                    <text x={X0 + 48} y={Y0 - 8} fontSize={12} fontWeight={700} fill={C.secant}>
                      30°
                    </text>
                    <text x={(X0 + Cpx.x) / 2 + 30} y={(Y0 + Cpx.y) / 2 + 30} fontSize={13} fill={C.ink}>
                      b = 10
                    </text>
                    <text x={Cpx.x + 6} y={Cpx.y - 8} fontSize={13} fontWeight={700} fill={C.ink}>
                      C
                    </text>
                    {state.phis.map((phi, i) => {
                      const e = P(end51(phi).x, end51(phi).y);
                      return <line key={i} x1={Cpx.x} y1={Cpx.y} x2={e.x} y2={e.y} stroke={solved ? C.tangent : COLORS[i]} strokeWidth={3} />;
                    })}
                  </g>
                  {state.phis.map((phi, i) => (
                    <AngleHandle
                      key={i}
                      origin={Cpx}
                      r={6 * S}
                      angle={phi}
                      min={180}
                      max={359}
                      label={`Lado a, posición ${i + 1}`}
                      color={solved ? C.tangent : COLORS[i]!}
                      onChange={(v) => setState((s) => ({ phis: s.phis.map((w, k) => (k === i ? v : w)), checked: false }))}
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
