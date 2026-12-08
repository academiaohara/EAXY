"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { checkTorre, es } from "./trig1b";

export { checkTorre };

type State = { x: number; h: number; checked: boolean };
const INITIAL: State = { x: 40, h: 10, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: half(num(s.x, 40, 22, 90)), h: half(num(s.h, 10, 1, 50)), checked: s.checked === true };
};

const GX = 30,
  GY = 280,
  S = 4.5;
const px = (m: number) => GX + m * S;
const py = (m: number) => GY - m * S;

/** Suelo, dos observadores separados 20 m y sus visuales de 30° y 45°. */
function Scene({ rays = true }: { rays?: boolean }) {
  const far = 95;
  return (
    <g pointerEvents="none">
      <line x1={10} x2={470} y1={GY} y2={GY} stroke={C.ink} />
      {[0, 20].map((m, i) => (
        <g key={m}>
          <circle cx={px(m)} cy={GY - 14} r={5} fill="none" stroke={C.ink} strokeWidth={1.6} />
          <line x1={px(m)} y1={GY - 9} x2={px(m)} y2={GY} stroke={C.ink} strokeWidth={1.6} />
          <text x={px(m)} y={GY + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
            {i === 0 ? "P" : "Q"}
          </text>
        </g>
      ))}
      <text x={px(10)} y={GY + 16} textAnchor="middle" fontSize={11} fill={C.ink}>
        20 m
      </text>
      {rays && (
        <>
          <line x1={px(0)} y1={GY} x2={px(far)} y2={py(far * Math.tan(Math.PI / 6))} stroke={C.curve} strokeWidth={1.8} />
          <line x1={px(20)} y1={GY} x2={px(20 + 58)} y2={py(58)} stroke={C.secant} strokeWidth={1.8} />
          <AngleArc x={px(0)} y={GY} from={0} to={30} r={30} color={C.curve} />
          <AngleArc x={px(20)} y={GY} from={0} to={45} r={30} color={C.secant} />
          <text x={px(0) + 36} y={GY - 6} fontSize={11} fontWeight={700} fill={C.curve}>
            30°
          </text>
          <text x={px(20) + 36} y={GY - 10} fontSize={11} fontWeight={700} fill={C.secant}>
            45°
          </text>
        </>
      )}
    </g>
  );
}

export default function T53Problemas() {
  const [state, setState] = useNotebookState("n1b-53", INITIAL, validate);
  const result = state.checked ? checkTorre(state.x, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Altura con una sola medida",
      beats: 3,
      tutor: {
        say: ["Si se puede medir la distancia al pie del objeto, basta un ángulo: h = d · tg α."],
        doubts: [{ id: "ojos", label: "¿Y la altura de los ojos?", message: "Si se mide desde los ojos, hay que sumarla al final." }],
      },
    },
    {
      title: "Altura inaccesible: dos medidas",
      beats: 3,
      tutor: {
        say: ["Si no se puede llegar al pie, se mide el ángulo desde dos puntos alineados con él. Salen dos ecuaciones con h y la distancia x."],
        doubts: [{ id: "sistema", label: "¿Cómo se resuelve?", message: "h = x · tg β y h = (x + 20) · tg α: se igualan y se despeja x." }],
      },
    },
    {
      title: "Distancias inaccesibles",
      beats: 3,
      tutor: {
        say: ["Para la distancia entre dos puntos a los que no se puede llegar, se forman triángulos con una base medida y se aplican los teoremas del seno y del coseno."],
        doubts: [{ id: "orden", label: "¿Por dónde empiezo?", message: "Por el triángulo del que tengas más datos." }],
      },
    },
    {
      title: "Reto: la torre inaccesible",
      done: solved,
      tutor: {
        say: ["Desde P se ve la cima con 30° y desde Q, 20 m más cerca, con 45°. Arrastra la cima de la torre (de 0,5 en 0,5 m) hasta su sitio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La cima está en las dos visuales a la vez: donde se cortan." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-53" title="Problemas de trigonometría" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · una medida", "Explicar · dos medidas", "Explicar · distancias"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <p className="nb-lead">A 30 m del pie de un edificio, se ve la cima con 35°.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{tg} 35^\circ = \dfrac{h}{30}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="h = 30 \operatorname{tg} 35^\circ \approx 21{,}01 \text{ m}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Si no se puede medir los 30 m, hace falta otra medida.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">Ángulos de 30° y 45° desde dos puntos a 20 m.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="h = x \operatorname{tg} 45^\circ = x" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="h = (x + 20) \operatorname{tg} 30^\circ" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="x = \tfrac{x + 20}{\sqrt3} \;\Rightarrow\; x = \tfrac{20}{\sqrt3 - 1} \approx 27{,}32" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Se mide una base AB y, desde sus extremos, los ángulos hacia los dos puntos.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Con el teorema del seno se calculan las distancias desde A.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>Con el teorema del coseno, la distancia entre los dos puntos.</p>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Visuales hacia la cima de una torre">
                    <Scene rays={page === 1 && beat >= 0} />
                    {page === 0 && (
                      <g pointerEvents="none">
                        <rect x={px(30) - 8} y={py(21)} width={16} height={21 * S} fill={`${C.curve}33`} stroke={C.curve} />
                        <line x1={px(0)} y1={GY} x2={px(30)} y2={py(21)} stroke={C.secant} strokeWidth={1.8} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La torre inaccesible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Desde P se ve la cima con <strong>30°</strong> y desde Q, 20 m más cerca, con <strong>45°</strong>. Arrastra la <strong>cima</strong> de la torre hasta su sitio.
                </p>
                <p>
                  Torre: {es(state.h, 1)} m de altura, a {es(state.x - 20, 1)} m de Q.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: torre vista desde dos puntos" data-notebook-interactive="true">
                  <Scene />
                  <rect x={px(state.x) - 8} y={py(state.h)} width={16} height={state.h * S} fill={`${ink}33`} stroke={ink} pointerEvents="none" />
                  <DraggablePoint
                    x={px(state.x)}
                    y={py(state.h)}
                    label="Cima de la torre"
                    color={ink}
                    step={S / 2}
                    onMove={(mx, my) => setState(() => ({ x: Math.max(22, Math.min(90, half((mx - GX) / S))), h: Math.max(1, Math.min(50, half((GY - my) / S))), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
