"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { checkArbol, es, rad } from "./trig";

export { checkArbol };

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h: Math.round(num(s.h, 8, 2, 20) * 10) / 10, checked: s.checked === true };
};

const Y0 = 290;
const SX = 100; // extremo de la sombra
const M = 14; // px por metro
const TX = SX + 18 * M; // pie del árbol

/** Árbol de altura `h` px con la copa arriba. */
function Tree({ x, top, color }: { x: number; top: number; color: string }) {
  const h = Y0 - top;
  return (
    <g pointerEvents="none">
      <rect x={x - 5} y={top + h * 0.35} width={10} height={h * 0.65} fill="#8d6e63" />
      <ellipse cx={x} cy={top + h * 0.3} rx={Math.max(10, h * 0.18)} ry={h * 0.3} fill={`${C.tangent}55`} stroke={color} strokeWidth={2} />
    </g>
  );
}

export default function B22TrigProblemas() {
  const [state, setState] = useNotebookState("n4b-22", INITIAL, validate);
  const result = state.checked ? checkArbol(state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Alturas con la sombra",
      beats: 3,
      tutor: {
        say: ["La altura, la sombra y el rayo de sol forman un triángulo rectángulo. El ángulo es el de elevación del sol."],
        doubts: [{ id: "elevacion", label: "¿Qué es el ángulo de elevación?", message: "El que forma la visual hacia arriba con la horizontal." }],
      },
    },
    {
      title: "Partir en triángulos rectángulos",
      beats: 3,
      tutor: {
        say: ["Si la figura no es un triángulo rectángulo, se busca una altura que la parta en dos."],
        doubts: [{ id: "isosceles", label: "¿Por qué la altura cae en el centro?", message: "En un triángulo isósceles, la altura sobre la base la divide en dos partes iguales." }],
      },
    },
    {
      title: "Ángulo de depresión",
      beats: 3,
      tutor: {
        say: ["Mirando hacia abajo, el ángulo con la horizontal es el de depresión; es igual al de elevación desde abajo."],
        doubts: [{ id: "igual", label: "¿Por qué son iguales?", message: "Son ángulos alternos entre dos horizontales paralelas." }],
      },
    },
    {
      title: "Reto: la copa toca el rayo",
      done: solved,
      tutor: {
        say: ["La sombra del árbol mide 18 m y el sol está a 40°. Estira el árbol hasta que su copa toque justo el rayo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La altura es 18 · tg 40°: un poco más de 15 m." }],
      },
    },
  ];

  const rayEnd = { x: 460, y: Y0 - (460 - SX) * Math.tan(rad(40)) };

  return (
    <Notebook lessonId="n4b-22" title="Problemas de trigonometría" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · altura inaccesible">Alturas con la sombra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una torre da una sombra de 25 m cuando el sol está a 32° sobre el horizonte.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{tg} 32^\circ = \dfrac{h}{25}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="h = 25 \cdot \operatorname{tg} 32^\circ \approx 15{,}62 \text{ m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Sin subir a la torre: basta medir la sombra y el ángulo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torre, su sombra de 25 m y el rayo de sol a 32°">
                    <line x1={20} x2={460} y1={Y0} y2={Y0} stroke={C.ink} />
                    <rect x={392} y={Y0 - 25 * 12 * Math.tan(rad(32))} width={22} height={25 * 12 * Math.tan(rad(32))} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <line x1={92} y1={Y0} x2={392} y2={Y0} stroke={C.ink} strokeWidth={5} strokeOpacity={0.5} />
                    <line x1={92} y1={Y0} x2={392} y2={Y0 - 25 * 12 * Math.tan(rad(32))} stroke={C.secant} strokeWidth={1.6} strokeDasharray="6 4" />
                    <AngleArc x={92} y={Y0} from={0} to={32} r={46} color={C.secant} />
                    <text x={146} y={Y0 - 8} fontSize={13} fontWeight={700} fill={C.secant}>
                      32°
                    </text>
                    <text x={242} y={Y0 + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      25 m
                    </text>
                    <text x={384} y={Y0 - 90} textAnchor="end" fontSize={13} fontWeight={700} fill={C.curve}>
                      {beat >= 1 ? "≈ 15,62 m" : "h"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulo isósceles">Partir en triángulos rectángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Triángulo isósceles de base 10 cm con ángulos iguales de 70°.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La altura lo parte en dos triángulos rectángulos de cateto 5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="h = 5 \cdot \operatorname{tg} 70^\circ \approx 13{,}74 \text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Área} = \dfrac{10 \cdot 13{,}74}{2} \approx 68{,}69 \text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo isósceles partido por su altura">
                    <polygon points={`160,290 320,290 240,${290 - 80 * Math.tan(rad(70))}`} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    {beat >= 0 && <line x1={240} y1={290} x2={240} y2={290 - 80 * Math.tan(rad(70))} stroke={C.point} strokeWidth={2.2} strokeDasharray="6 4" />}
                    <AngleArc x={160} y={290} from={0} to={70} r={30} color={C.secant} />
                    <text x={176} y={252} fontSize={12} fontWeight={700} fill={C.secant}>
                      70°
                    </text>
                    <text x={200} y={308} textAnchor="middle" fontSize={13} fill={C.ink}>
                      5
                    </text>
                    <text x={280} y={308} textAnchor="middle" fontSize={13} fill={C.ink}>
                      5
                    </text>
                    <text x={248} y={170} fontSize={13} fontWeight={700} fill={C.point}>
                      {beat >= 1 ? "≈ 13,74" : "h"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · mirar hacia abajo">Ángulo de depresión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Desde lo alto de un faro de 40 m se ve un barco 20° por debajo de la horizontal.</p>
                  <Reveal at={0} beat={beat}>
                    <p>En el barco, el ángulo de elevación hacia la luz también es 20°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{tg} 20^\circ = \dfrac{40}{d}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="d = \dfrac{40}{\operatorname{tg} 20^\circ} \approx 109{,}90 \text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Faro de 40 m y barco con ángulo de depresión de 20°">
                    <line x1={20} x2={460} y1={Y0} y2={Y0} stroke={C.curve} />
                    <rect x={50} y={Y0 - 130} width={20} height={130} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />
                    <line x1={60} y1={Y0 - 130} x2={420} y2={Y0 - 130} stroke={C.muted} strokeDasharray="4 4" />
                    <line x1={60} y1={Y0 - 130} x2={60 + 130 / Math.tan(rad(20))} y2={Y0} stroke={C.secant} strokeWidth={1.6} />
                    <polygon points={`${60 + 130 / Math.tan(rad(20)) - 16},${Y0 - 4} ${60 + 130 / Math.tan(rad(20)) + 16},${Y0 - 4} ${60 + 130 / Math.tan(rad(20)) + 10},${Y0 + 4} ${60 + 130 / Math.tan(rad(20)) - 10},${Y0 + 4}`} fill={C.ink} />
                    <AngleArc x={60} y={Y0 - 130} from={-20} to={0} r={60} color={C.secant} />
                    <text x={126} y={Y0 - 124} fontSize={12} fontWeight={700} fill={C.secant}>
                      20°
                    </text>
                    <text x={44} y={Y0 - 60} textAnchor="end" fontSize={13} fill={C.point}>
                      40 m
                    </text>
                    {beat >= 0 && (
                      <>
                        <AngleArc x={60 + 130 / Math.tan(rad(20))} y={Y0} from={160} to={180} r={60} color={C.secant} />
                        <text x={60 + 130 / Math.tan(rad(20)) - 70} y={Y0 - 8} textAnchor="end" fontSize={12} fontWeight={700} fill={C.secant}>
                          20°
                        </text>
                      </>
                    )}
                    <text x={(60 + 60 + 130 / Math.tan(rad(20))) / 2} y={Y0 + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {beat >= 2 ? "d ≈ 109,90 m" : "d"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const top = Y0 - state.h * M;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La copa toca el rayo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La sombra del árbol mide <strong>18 m</strong> y el sol está a <strong>40°</strong>. Estira o encoge el árbol hasta que su copa toque justo el rayo que pasa por el extremo de la sombra.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: altura del árbol con la sombra" data-notebook-interactive="true">
                  <g pointerEvents="none">
                    <line x1={20} x2={460} y1={Y0} y2={Y0} stroke={C.ink} />
                    <line x1={SX} y1={Y0} x2={TX} y2={Y0} stroke={C.ink} strokeWidth={5} strokeOpacity={0.5} />
                    <line x1={SX} y1={Y0} x2={rayEnd.x} y2={rayEnd.y} stroke="#f5a623" strokeWidth={2} />
                    <AngleArc x={SX} y={Y0} from={0} to={40} r={46} color={C.secant} />
                    <text x={SX + 54} y={Y0 - 10} fontSize={13} fontWeight={700} fill={C.secant}>
                      40°
                    </text>
                    <text x={(SX + TX) / 2} y={Y0 + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      18 m
                    </text>
                  </g>
                  <Tree x={TX} top={top} color={ink} />
                  <text x={TX + 14} y={top + 4} fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                    {`${es(state.h, 1)} m`}
                  </text>
                  <DraggablePoint
                    x={TX}
                    y={top}
                    label="Copa del árbol"
                    color={ink}
                    step={M / 2}
                    onMove={(_, my) => setState(() => ({ h: Math.max(2, Math.min(20, Math.round(((Y0 - my) / M) * 10) / 10)), checked: false }))}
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
