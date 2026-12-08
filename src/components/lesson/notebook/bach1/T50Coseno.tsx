"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleHandle } from "../eso4b/trig-dibujo";
import { checkCoseno7, es } from "./trig1b";

export { checkCoseno7 };

type State = { A: number; checked: boolean };
const INITIAL: State = { A: 90, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { A: Math.round(num(s.A, 90, 10, 170)), checked: s.checked === true };
};

const rad = (d: number) => (d * Math.PI) / 180;

/** Triángulo con el vértice A en (x0, y0), el lado c sobre la horizontal y el lado b formando el ángulo A. */
export function SasTriangle({ A, b, c, S, x0 = 80, y0 = 260, color = C.point, labels = true }: { A: number; b: number; c: number; S: number; x0?: number; y0?: number; color?: string; labels?: boolean }) {
  const B = { x: x0 + c * S, y: y0 };
  const Cp = { x: x0 + b * S * Math.cos(rad(A)), y: y0 - b * S * Math.sin(rad(A)) };
  return (
    <g pointerEvents="none">
      <polygon points={`${x0},${y0} ${B.x},${B.y} ${Cp.x},${Cp.y}`} fill={`${color}14`} stroke={C.ink} strokeWidth={1.4} />
      <line x1={B.x} y1={B.y} x2={Cp.x} y2={Cp.y} stroke={color} strokeWidth={3} />
      <AngleArc x={x0} y={y0} from={0} to={A} r={30} color={C.secant} />
      {labels && (
        <>
          <text x={x0 - 12} y={y0 + 16} fontSize={13} fontWeight={700} fill={C.ink}>
            A
          </text>
          <text x={B.x + 6} y={B.y + 16} fontSize={13} fontWeight={700} fill={C.ink}>
            B
          </text>
          <text x={Cp.x - 4} y={Cp.y - 10} fontSize={13} fontWeight={700} fill={C.ink}>
            C
          </text>
          <text x={(x0 + B.x) / 2} y={y0 + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
            {`c = ${es(c)}`}
          </text>
          <text x={(x0 + Cp.x) / 2 - 12} y={(y0 + Cp.y) / 2} textAnchor="end" fontSize={13} fill={C.ink}>
            {`b = ${es(b)}`}
          </text>
          <text x={(B.x + Cp.x) / 2 + 10} y={(B.y + Cp.y) / 2} fontSize={14} fontWeight={700} fill={color}>
            a
          </text>
        </>
      )}
    </g>
  );
}

export default function T50Coseno() {
  const [state, setState] = useNotebookState("n1b-50", INITIAL, validate);
  const result = state.checked ? checkCoseno7(state.A) : null;
  const solved = result?.ok === true;
  const S = 28;

  const pages: NotebookPage[] = [
    {
      title: "Un Pitágoras para cualquier triángulo",
      beats: 3,
      tutor: {
        say: ["En cualquier triángulo, a² = b² + c² − 2bc cos A. Si A = 90°, el último término se anula y queda Pitágoras."],
        doubts: [{ id: "obtuso", label: "¿Y si A es obtuso?", message: "cos A es negativo: el término se suma y a sale más largo, como debe ser." }],
      },
    },
    {
      title: "Calcular un lado",
      beats: 3,
      tutor: {
        say: ["Con dos lados y el ángulo que forman, el teorema del coseno da el tercer lado."],
        doubts: [{ id: "angulo", label: "¿Tiene que ser el ángulo de entre medias?", message: "Sí: el ángulo A es el opuesto al lado a, entre b y c." }],
      },
    },
    {
      title: "Despejar un ángulo",
      beats: 3,
      tutor: {
        say: ["Con los tres lados, se despeja cos A y la calculadora da el ángulo."],
        doubts: [{ id: "unico", label: "¿Puede haber dos ángulos?", message: "No: el arcocoseno da un único ángulo entre 0° y 180°." }],
      },
    },
    {
      title: "Reto: a = 7",
      done: solved,
      tutor: {
        say: ["b = 5 y c = 8 son fijos. Abre o cierra el ángulo A hasta que el lado a mida lo mismo que el palito de 7."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "49 = 25 + 64 − 80 cos A: despeja cos A." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-50" title="El teorema del coseno" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · teorema", "Explicar · un lado", "Explicar · un ángulo"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="a^2 = b^2 + c^2 - 2bc\cos A" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>A = 90°: cos A = 0 y queda a² = b² + c².</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Cuanto más se abre A, más largo es a.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">b = 5, c = 7, A = 60°</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="a^2 = 25 + 49 - 2 \cdot 5 \cdot 7 \cdot \tfrac12" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="a^2 = 39" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="a = \sqrt{39} \approx 6{,}24" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">Lados 4, 5 y 6 (a = 4).</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos A = \dfrac{25 + 36 - 16}{60} = 0{,}75" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="A \approx 41{,}41^\circ" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo con dos lados y el ángulo que forman">
                    {page === 0 && <SasTriangle A={beat >= 1 ? 90 : 60} b={5} c={7} S={S} />}
                    {page === 1 && <SasTriangle A={60} b={5} c={7} S={S} />}
                    {page === 2 && <SasTriangle A={41.41} b={5} c={6} S={S} />}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const x0 = 70,
          y0 = 270;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">a = 7</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  b = 5 y c = 8 son fijos. Mueve el vértice C (de grado en grado) hasta que el lado <strong>a</strong> mida igual que el <strong>palito de 7</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo para que a mida 7" data-notebook-interactive="true">
                  <SasTriangle A={state.A} b={5} c={8} S={S} x0={x0} y0={y0} color={ink} />
                  <g pointerEvents="none">
                    <line x1={268} x2={268 + 7 * S} y1={30} y2={30} stroke={C.secant} strokeWidth={6} strokeLinecap="round" />
                    <text x={268 + 3.5 * S} y={52} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.secant}>
                      palito de 7
                    </text>
                    <text x={x0 + 36} y={y0 - 8} fontSize={12} fontWeight={700} fill={C.secant}>
                      {`${state.A}°`}
                    </text>
                  </g>
                  <AngleHandle origin={{ x: x0, y: y0 }} r={5 * S} angle={state.A} min={10} max={170} label="Vértice C" color={ink} onChange={(A) => setState(() => ({ A, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
