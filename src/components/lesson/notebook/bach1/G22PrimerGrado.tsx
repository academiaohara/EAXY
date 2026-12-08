"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GraphStrip, gx } from "./ecuaciones-dibujo";
import { checkSinSolucion } from "./ecuaciones";
import { polyText } from "./algebra";

export { checkSinSolucion };

type State = { r0: number; r2: number; checked: boolean };
const INITIAL: State = { r0: -2, r2: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r0: Math.round(num(s.r0, -2, -10, 10)), r2: Math.round(num(s.r2, 4, -10, 10)), checked: s.checked === true };
};

const AY = 160,
  UNIT = 12;

export default function G22PrimerGrado() {
  const [state, setState] = useNotebookState("n1b-22", INITIAL, validate);
  const result = state.checked ? checkSinSolucion(state.r0, state.r2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Resolver una ecuación de primer grado",
      beats: 3,
      tutor: {
        say: ["Se quitan denominadores multiplicando por su mínimo común múltiplo, se quitan paréntesis y se despeja x."],
        doubts: [{ id: "mcm", label: "¿Por qué el mcm?", message: "Es el número más pequeño que elimina a la vez todos los denominadores." }],
      },
    },
    {
      title: "Cada miembro es una recta",
      beats: 3,
      tutor: {
        say: ["Si dibujas cada miembro como una recta, la solución es la x del punto donde se cortan."],
        doubts: [{ id: "comprobar", label: "¿Cómo compruebo?", message: "Sustituye la solución en los dos miembros: tienen que dar lo mismo." }],
      },
    },
    {
      title: "¿Cuántas soluciones?",
      beats: 3,
      tutor: {
        say: ["Dos rectas se cortan en un punto, son paralelas o coinciden: una solución, ninguna o infinitas."],
        doubts: [{ id: "algebra", label: "¿Cómo se ve sin dibujar?", message: "Al despejar, la x desaparece: si queda algo falso (1 = 3), ninguna; si queda algo cierto (6 = 6), infinitas." }],
      },
    },
    {
      title: "Reto: sin solución",
      done: solved,
      tutor: {
        say: ["La recta azul es 2x + 1. Mueve la naranja, ax + b, para que la ecuación 2x + 1 = ax + b no tenga ninguna solución."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si las rectas no se cortan nunca, no hay ningún x que haga iguales los dos miembros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-22" title="Ecuaciones de primer grado y problemas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · despejar">Resolver una ecuación de primer grado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x + 1)/2 + (x − 1)/3 = 6</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3(x + 1) + 2(x - 1) = 36" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="5x + 1 = 36" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 7" />
                    <Note tone="green">Comprobación: 8/2 + 6/3 = 4 + 2 = 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Multiplicar por el mínimo común múltiplo">
                    <text x={240} y={110} textAnchor="middle" fontSize={15} fill={C.muted}>
                      mcm(2, 3) = 6
                    </text>
                    <text x={240} y={170} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.point} fontFamily="Georgia, serif">
                      {beat >= 0 ? "· 6 a los dos miembros" : ""}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · interpretar">Cada miembro es una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3x − 7 = x + 1</p>
                  <Reveal at={0} beat={beat}>
                    <p>Recta azul: y = 3x − 7. Recta naranja: y = x + 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x = 8 \;\Rightarrow\; x = 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se cortan en (4, 5): en x = 4 los dos miembros valen 5.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos rectas que se cortan en x = 4">
                    <GraphStrip axisY={240} unit={18} top={10} bottom={300} fns={[{ f: (x) => 3 * x - 7, color: C.curve }, { f: (x) => x + 1, color: C.secant }]}>
                      {beat >= 2 && (
                        <>
                          <circle cx={gx(4)} cy={240 - 5 * 18} r={6} fill={C.point} />
                          <line x1={gx(4)} x2={gx(4)} y1={240 - 5 * 18} y2={240} stroke={C.point} strokeDasharray="4 3" />
                          <text x={gx(4)} y={258} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                            4
                          </text>
                        </>
                      )}
                    </GraphStrip>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres casos">¿Cuántas soluciones?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>x + 2 = 3x − 2: se cortan, una solución (x = 2).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2(x + 3) = 2x + 6: la misma recta, infinitas soluciones.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>2x + 1 = 2x + 3: paralelas, ninguna solución.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas que se cortan, coinciden o son paralelas">
                    <GraphStrip
                      axisY={160}
                      unit={12}
                      fns={
                        beat === 0
                          ? [{ f: (x) => x + 2, color: C.curve }, { f: (x) => 3 * x - 2, color: C.secant }]
                          : beat === 1
                            ? [{ f: (x) => 2 * x + 6, color: C.curve, width: 6 }, { f: (x) => 2 * x + 6, color: C.secant, dashed: true }]
                            : [{ f: (x) => 2 * x + 1, color: C.curve }, { f: (x) => 2 * x + 3, color: C.secant }]
                      }
                      bottom={300}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.secant;
        const a = (state.r2 - state.r0) / 2;
        const right = (x: number) => state.r0 + a * x;
        const handle = (x: number, v: number, key: "r0" | "r2") => (
          <DraggablePoint
            x={gx(x)}
            y={AY - v * UNIT}
            label={`Recta derecha en x = ${x}`}
            color={ink}
            step={UNIT}
            onMove={(_, my) => setState((s) => ({ ...s, [key]: Math.max(-10, Math.min(10, Math.round((AY - my) / UNIT))), checked: false }))}
          />
        );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Sin solución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  2x + 1 = {polyText([a, state.r0])}. Arrastra los dos puntos de la recta naranja para que la ecuación <strong>no tenga ninguna solución</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ecuación sin solución" data-notebook-interactive="true">
                  <GraphStrip axisY={AY} unit={UNIT} bottom={300} fns={[{ f: (x) => 2 * x + 1, color: C.curve }, { f: right, color: ink }]} />
                  {handle(0, state.r0, "r0")}
                  {handle(2, state.r2, "r2")}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
