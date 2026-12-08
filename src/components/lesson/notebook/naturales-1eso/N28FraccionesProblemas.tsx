"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar } from "./shared";

/** Reto: un bidón lleno hasta 3/4 contiene 18 l. ¿Capacidad? */
const LIQUID = 18;

type State = { cap: number; checked: boolean };
const INITIAL: State = { cap: 36, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cap: Math.round(num(s.cap, 36, LIQUID, 40)), checked: s.checked === true };
};

export function checkTank(cap: number) {
  if (cap === 24) return { ok: true, message: "Conseguido: 18 l son 3/4. Un cuarto: 18 : 3 = 6 l. Todo: 6 · 4 = 24 l." };
  const frac = LIQUID / cap;
  return {
    ok: false,
    message:
      frac < 0.75
        ? `Con ${cap} l de capacidad, los 18 l no llegan a la tercera marca: la capacidad es menor.`
        : `Con ${cap} l de capacidad, los 18 l pasan de la tercera marca: la capacidad es mayor.`,
  };
}

export default function N28FraccionesProblemas() {
  const [state, setState] = useNotebookState("n1e-28", INITIAL, validate);
  const result = state.checked ? checkTank(state.cap) : null;

  const pages: NotebookPage[] = [
    {
      title: "¿Qué fracción es? ¿Cuánto es?",
      beats: 3,
      tutor: {
        say: ["Si conoces la parte y el total, la fracción es parte entre total. Si conoces el total y la fracción, divides y multiplicas."],
        doubts: [
          {
            id: "simplificar",
            label: "¿Hay que simplificar?",
            message: "Sí: 540/1 800 se entiende mejor como 3/10.",
          },
        ],
      },
    },
    {
      title: "Problema inverso",
      beats: 3,
      tutor: {
        say: ["Si conoces la parte y la fracción, primero divides entre el numerador y después multiplicas por el denominador."],
        doubts: [
          {
            id: "cuidado",
            label: "¿Qué tengo que mirar?",
            message: "A qué parte corresponde el dato: lo que se saca o lo que queda.",
          },
        ],
      },
    },
    {
      title: "Fracciones de hora",
      beats: 2,
      tutor: {
        say: ["Una hora son 60 minutos: 20 minutos son 20/60 de hora, que simplificado es 1/3."],
        doubts: [
          {
            id: "cuarto",
            label: "¿Y un cuarto de hora?",
            message: "60 : 4 = 15 minutos.",
          },
        ],
      },
    },
    {
      title: "Reto: el bidón",
      done: result?.ok === true,
      tutor: {
        say: ["El bidón está lleno hasta 3/4 y tiene 18 litros. Cambia su altura hasta que el líquido llegue justo a la tercera marca."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "3 cuartos son 18 l: cada cuarto son 6 l.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-28"
      title="Problemas con fracciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos preguntas">¿Qué fracción es? ¿Cuánto es?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un sueldo de 1 800 € al mes. La hipoteca son 540 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>¿Qué fracción del sueldo es la hipoteca? Parte entre total:</p>
                    <Formula tex="\frac{540}{1\,800} = \frac{3}{10}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al revés: ¿cuánto son 3/10 de 1 800 €?</p>
                    <Formula tex="(1\,800 : 10) \cdot 3 = 540" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cada décimo del sueldo son 180 €; la hipoteca ocupa tres.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sueldo partido en décimos">
                    <FractionBar x={30} y={110} w={420} h={60} d={10} n={beat >= 1 ? 3 : 0} color={C.secant} />
                    {Array.from({ length: 10 }, (_, k) => (
                      <text key={k} x={30 + 21 + k * 42} y={146} textAnchor="middle" fontSize={12} fill={C.ink}>
                        180
                      </text>
                    ))}
                    <text x={240} y={90} textAnchor="middle" fontSize={16} fill={C.muted}>
                      sueldo: 1 800 €
                    </text>
                    {beat >= 1 && (
                      <text x={93} y={200} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                        hipoteca: 540 €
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
              <PageHeading eyebrow="Explicar · conocida la parte">Problema inverso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Rosario saca 3/5 de su hucha y le quedan 14 €. ¿Cuánto tenía?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Si saca 3/5, le quedan 2/5. Esos 2/5 son los 14 €.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un quinto: 14 : 2 = 7 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los cinco quintos: 7 · 5 = 35 €.</p>
                    <Note tone="red">Los 14 € son lo que queda (2/5), no lo que sacó (3/5).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hucha partida en quintos">
                    <FractionBar x={40} y={110} w={400} h={60} d={5} n={3} color={C.muted} />
                    <rect x={40 + 240} y={110} width={160} height={60} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={2} />
                    <text x={360} y={98} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                      quedan 14 €
                    </text>
                    {beat >= 1 &&
                      Array.from({ length: beat >= 2 ? 5 : 2 }, (_, k) => {
                        const idx = beat >= 2 ? k : k + 3;
                        return (
                          <text key={k} x={40 + 40 + idx * 80} y={146} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink}>
                            7 €
                          </text>
                        );
                      })}
                    {beat >= 2 && (
                      <text x={240} y={220} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.ink}>
                        total: 35 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const r = 100,
            cx = 240,
            cy = 160;
          const r2 = (v: number) => Math.round(v * 100) / 100;
          const arc = (frac: number) => {
            const a = frac * 2 * Math.PI;
            return `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${r2(cx + r * Math.sin(a))},${r2(cy - r * Math.cos(a))} Z`;
          };
          return (
            <>
              <PageHeading eyebrow="Aplicar · el reloj">Fracciones de hora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una hora son 60 minutos. 20 minutos:</p>
                    <Formula tex="\frac{20}{60} = \frac{1}{3}\ \text{de hora}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un cuarto de hora: 60 : 4 = 15 minutos. Tres cuartos: 45 minutos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reloj con un tercio de hora sombreado">
                    <circle cx={cx} cy={cy} r={r} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <path d={arc(beat === 0 ? 1 / 3 : 3 / 4)} fill={beat === 0 ? `${C.secant}55` : `${C.curve}44`} />
                    {Array.from({ length: 12 }, (_, k) => {
                      const a = (k / 12) * 2 * Math.PI;
                      return (
                        <line
                          key={k}
                          x1={r2(cx + (r - 10) * Math.sin(a))}
                          y1={r2(cy - (r - 10) * Math.cos(a))}
                          x2={r2(cx + r * Math.sin(a))}
                          y2={r2(cy - r * Math.cos(a))}
                          stroke={C.ink}
                        />
                      );
                    })}
                    <text x={cx} y={cy + r + 28} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat === 0 ? C.secant : C.curve}>
                      {beat === 0 ? "20 min = 1/3 h" : "45 min = 3/4 h"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const cap = state.cap;
        const bottom = 290,
          px = 6.5;
        const yOf = (l: number) => bottom - l * px;
        const x = 190,
          w = 120;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El bidón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un bidón lleno hasta 3/4 tiene 18 l. Arrastra T, la tapa, para darle la capacidad justa: el líquido tiene que
                  llegar a la tercera marca de cuatro.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bidón de capacidad variable">
                  {Array.from({ length: 9 }, (_, k) => (
                    <g key={k}>
                      <line x1={120} x2={130} y1={yOf(k * 5)} y2={yOf(k * 5)} stroke={C.muted} />
                      <text x={114} y={yOf(k * 5) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {k * 5} l
                      </text>
                    </g>
                  ))}
                  <line x1={130} x2={130} y1={yOf(40)} y2={bottom} stroke={C.muted} />
                  <rect x={x} y={yOf(LIQUID)} width={w} height={LIQUID * px} fill={solved ? `${C.tangent}55` : `${C.curve}44`} />
                  <rect x={x} y={yOf(cap)} width={w} height={cap * px} fill="none" stroke={C.ink} strokeWidth={2.4} />
                  {[1, 2, 3].map((k) => (
                    <line key={k} x1={x} x2={x + w} y1={yOf((cap * k) / 4)} y2={yOf((cap * k) / 4)} stroke={k === 3 ? C.secant : C.muted} strokeDasharray="5 4" strokeWidth={k === 3 ? 2 : 1} />
                  ))}
                  <text x={x + w + 10} y={yOf((cap * 3) / 4) + 5} fontSize={14} fill={C.secant}>
                    3/4
                  </text>
                  <text x={x + w / 2} y={yOf(LIQUID) + 24} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                    18 l
                  </text>
                  <line x1={x - 10} x2={x + w + 10} y1={yOf(cap)} y2={yOf(cap)} stroke={C.point} strokeWidth={3} />
                  <text x={x + w + 40} y={yOf(cap) + 5} fontSize={15} fontWeight={600} fill={C.point}>
                    T
                  </text>
                  <DraggablePoint
                    x={x + w + 22}
                    y={yOf(cap)}
                    label="T"
                    color={C.point}
                    step={px}
                    onMove={(_, py) => {
                      const v = Math.round((bottom - py) / px);
                      setState((s) => ({ ...s, cap: Math.max(LIQUID, Math.min(40, v)), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Las líneas discontinuas parten el bidón en cuartos. La naranja es la de 3/4.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
