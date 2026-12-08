"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { AngleHandle } from "./trig-dibujo";
import { checkCometa, es, rad } from "./trig";

export { checkCometa };

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 55, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angle: Math.round(num(s.angle, 55, 5, 85)), checked: s.checked === true };
};

const H = { x: 70, y: 290 };
const M = 7; // px por metro
const STRING = 36;

/** Mano, hilo y cometa a `angle` grados; con `height`, la vertical hasta el suelo. */
function Kite({ angle, color, height = true, label }: { angle: number; color: string; height?: boolean; label?: string }) {
  const k = { x: H.x + STRING * M * Math.cos(rad(angle)), y: H.y - STRING * M * Math.sin(rad(angle)) };
  return (
    <g pointerEvents="none">
      <line x1={20} x2={460} y1={H.y + 14} y2={H.y + 14} stroke={C.ink} />
      <circle cx={H.x - 12} cy={H.y - 22} r={7} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <line x1={H.x - 12} y1={H.y - 15} x2={H.x - 12} y2={H.y + 2} stroke={C.ink} strokeWidth={1.6} />
      <line x1={H.x - 12} y1={H.y + 2} x2={H.x - 20} y2={H.y + 14} stroke={C.ink} strokeWidth={1.6} />
      <line x1={H.x - 12} y1={H.y + 2} x2={H.x - 4} y2={H.y + 14} stroke={C.ink} strokeWidth={1.6} />
      <line x1={H.x - 12} y1={H.y - 10} x2={H.x} y2={H.y} stroke={C.ink} strokeWidth={1.6} />
      <line x1={H.x} y1={H.y} x2={k.x} y2={k.y} stroke={color} strokeWidth={1.6} />
      <line x1={H.x} y1={H.y} x2={H.x + 300} y2={H.y} stroke={C.muted} strokeDasharray="4 4" />
      {height && <line x1={k.x} y1={k.y} x2={k.x} y2={H.y} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="6 4" />}
      <polygon points={`${k.x},${k.y - 18} ${k.x + 12},${k.y} ${k.x},${k.y + 22} ${k.x - 12},${k.y}`} fill={`${color}55`} stroke={color} strokeWidth={2} />
      <AngleArc x={H.x} y={H.y} from={0} to={angle} r={46} color={C.secant} />
      <text x={H.x + 54} y={H.y - 10} fontSize={13} fontWeight={700} fill={C.secant}>
        {`${es(angle, 0)}°`}
      </text>
      <text x={(H.x + k.x) / 2 - 10} y={(H.y + k.y) / 2 - 8} textAnchor="end" fontSize={13} fill={color}>
        36 m
      </text>
      {label && height && (
        <text x={k.x + 10} y={(k.y + H.y) / 2} fontSize={13} fontWeight={700} fill={C.tangent}>
          {label}
        </text>
      )}
    </g>
  );
}

export default function B21TrigLadoAngulo() {
  const [state, setState] = useNotebookState("n4b-21", INITIAL, validate);
  const result = state.checked ? checkCometa(state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hipotenusa y un ángulo",
      beats: 3,
      tutor: {
        say: ["El hilo tenso es la hipotenusa; la altura de la cometa es el cateto opuesto al ángulo del hilo."],
        doubts: [{ id: "razon", label: "¿Qué razón uso?", message: "La que relaciona el dato con lo que buscas: opuesto e hipotenusa, el seno." }],
      },
    },
    {
      title: "Los demás elementos",
      beats: 3,
      tutor: {
        say: ["El otro cateto sale con el coseno y el otro ángulo agudo es 90° menos el conocido."],
        doubts: [{ id: "pitagoras", label: "¿Y con Pitágoras?", message: "También vale, pero usa un dato redondeado; el coseno usa los datos del enunciado." }],
      },
    },
    {
      title: "Cateto y un ángulo",
      beats: 3,
      tutor: {
        say: ["Si conoces un cateto y el ángulo, la tangente da el otro cateto y el coseno o el seno, la hipotenusa."],
        doubts: [{ id: "dividir", label: "¿Multiplico o divido?", message: "Despeja de la razón: si el lado buscado está en el denominador, se divide." }],
      },
    },
    {
      title: "Reto: cometa a 18 m",
      done: solved,
      tutor: {
        say: ["Mueve la cometa por su hilo de 36 m hasta que esté a 18 m de altura."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "sen α = 18/36: la altura es la mitad del hilo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-21" title="Resolver un triángulo rectángulo: un lado y un ángulo" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · el cateto opuesto" : "Explicar · completar el triángulo"}>
                {page === 0 ? "Hipotenusa y un ángulo" : "Los demás elementos"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Iris vuela una cometa con 36 m de hilo tenso que forma 62° con la horizontal.</p>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} 62^\circ = \dfrac{h}{36}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="h = 36 \cdot \operatorname{sen} 62^\circ \approx 31{,}79 \text{ m}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Es la altura sobre la mano de Iris, no sobre el suelo.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="d = 36 \cdot \cos 62^\circ \approx 16{,}90 \text{ m}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\beta = 90^\circ - 62^\circ = 28^\circ" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>Triángulo resuelto: 36 m, ≈ 31,79 m y ≈ 16,90 m; 90°, 62° y 28°.</p>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cometa con 36 m de hilo a 62°">
                    <Kite angle={62} color={C.point} height={page === 1 || beat >= 1} label="≈ 31,79 m" />
                    {page === 1 && beat >= 0 && (
                      <text x={H.x + (36 * M * Math.cos(rad(62))) / 2} y={H.y + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        ≈ 16,90 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · otro caso">Cateto y un ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un cateto mide 12 y el ángulo opuesto a él, 35°.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{tg} 35^\circ = \dfrac{12}{b} \;\Rightarrow\; b = \dfrac{12}{\operatorname{tg} 35^\circ} \approx 17{,}14" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="c = \dfrac{12}{\operatorname{sen} 35^\circ} \approx 20{,}92" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\beta = 90^\circ - 35^\circ = 55^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo con cateto 12 y ángulo opuesto de 35°">
                    <polygon points="60,280 400,280 400,42" fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2.2} />
                    <polyline points="388,280 388,268 400,268" fill="none" stroke={C.ink} />
                    <AngleArc x={60} y={280} from={0} to={35} r={44} color={C.secant} />
                    <text x={112} y={270} fontSize={13} fontWeight={700} fill={C.secant}>
                      35°
                    </text>
                    <text x={410} y={165} fontSize={14} fill={C.tangent}>
                      12
                    </text>
                    <text x={230} y={300} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {beat >= 0 ? "≈ 17,14" : "b"}
                    </text>
                    <text x={220} y={150} textAnchor="end" fontSize={14} fill={C.point}>
                      {beat >= 1 ? "≈ 20,92" : "c"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Cometa a 18 m</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El hilo sigue midiendo 36 m. Mueve la <strong>cometa</strong> hasta que esté a <strong>18 m</strong> de altura sobre la mano.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cometa a 18 m de altura" data-notebook-interactive="true">
                  <line x1={H.x} x2={460} y1={H.y - 18 * M} y2={H.y - 18 * M} stroke={C.tangent} strokeDasharray="3 5" pointerEvents="none" />
                  <text x={456} y={H.y - 18 * M - 6} textAnchor="end" fontSize={12} fill={C.tangent} pointerEvents="none">
                    18 m
                  </text>
                  <Kite angle={state.angle} color={ink} />
                  <AngleHandle origin={H} r={STRING * M} angle={state.angle} min={5} max={85} label="Cometa en el extremo del hilo" color={ink} onChange={(angle) => setState(() => ({ angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
