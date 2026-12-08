"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { LEVEL4 } from "./capacidad";
import { W46, checkW6, cp, tsr, windPower } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 6. Turbina eólica: potencia del viento, velocidad específica y multiplicadora. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W46.min && s.n <= W46.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const snap = (n: number) => Math.round(Math.max(W46.min, Math.min(W46.max, n)) / W46.step) * W46.step;

/** Curva Cp(λ): λ de 0 a 16 entre x = 50 y x = 430; Cp de 0 a 0,6 entre y = 270 e y = 50. */
const lx = (l: number) => q(50 + (l / 16) * 380);
const cy = (c: number) => q(270 - (c / 0.6) * 220);
const xToN = (x: number) => (((x - 50) / 380) * 16 * W46.v * 60) / (2 * Math.PI * W46.r);
const CURVE = Array.from({ length: 71 }, (_, k) => {
  const l = 2 + (14 * k) / 70;
  return `${k ? "L" : "M"}${lx(l)},${cy(cp(l))}`;
}).join(" ");

function CpChart({ children }: { children?: ReactNode }) {
  return (
    <g>
      <line x1={50} x2={440} y1={270} y2={270} stroke={C.muted} />
      <line x1={50} x2={50} y1={270} y2={40} stroke={C.muted} />
      <text x={440} y={290} fontSize={12} fill={C.muted} textAnchor="end">λ</text>
      <text x={44} y={46} fontSize={12} fill={C.muted} textAnchor="end">Cp</text>
      {[4, 8, 12, 16].map((l) => (
        <text key={l} x={lx(l)} y={286} fontSize={11} fill={C.muted} textAnchor="middle">{l}</text>
      ))}
      <line x1={50} x2={430} y1={cy(0.593)} y2={cy(0.593)} stroke={C.derivative} strokeDasharray="5 4" />
      <text x={430} y={cy(0.593) - 6} fontSize={11} fill={C.derivative} textAnchor="end">límite de Betz 0,593</text>
      <path d={CURVE} fill="none" stroke={C.curve} strokeWidth={3} />
      {children}
    </g>
  );
}

export default function W06Turbina() {
  const [state, setState] = useNotebookState("me4-06", INITIAL, validate);
  const result = state.checked ? checkW6(state.n) : null;
  const solved = result?.ok === true;
  const l = tsr(state.n);
  const c = cp(l);

  const pages: NotebookPage[] = [
    { title: "La potencia del viento", beats: 2 },
    { title: "Velocidad específica y multiplicadora", beats: 2 },
    { title: "Cómo se calcula: potencia, palas y multiplicadora" },
    { title: "Reto: el mejor rendimiento", done: solved },
  ];

  return (
    <Notebook lessonId="me4-06" title="Turbina eólica" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que hay en el viento">La potencia del viento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El aire que cruza el área barrida por las palas lleva una potencia que crece con el cubo de su velocidad: el doble de viento, ocho veces más potencia.</p>
                    <Formula tex={String.raw`P = \tfrac12\,\rho\,A\,v^3\,C_p,\qquad A = \pi R^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La turbina solo puede sacar una parte, el coeficiente de potencia C<sub>p</sub>. Nunca pasa de 16/27 ≈ 0,593 (límite de Betz); una buena pala llega a 0,45–0,50.</p>
                    <Note tone="blue">ρ ≈ 1,225 kg/m³ al nivel del mar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencia del viento frente a su velocidad">
                    <line x1={50} x2={440} y1={270} y2={270} stroke={C.muted} />
                    <line x1={50} x2={50} y1={270} y2={40} stroke={C.muted} />
                    <text x={440} y={290} fontSize={12} fill={C.muted} textAnchor="end">v</text>
                    <text x={44} y={46} fontSize={12} fill={C.muted} textAnchor="end">P</text>
                    <path d={Array.from({ length: 41 }, (_, k) => `${k ? "L" : "M"}${q(50 + k * 9.5)},${q(270 - (k / 40) ** 3 * 220)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && <path d={Array.from({ length: 41 }, (_, k) => `${k ? "L" : "M"}${q(50 + k * 9.5)},${q(270 - (k / 40) ** 3 * 220 * 0.45 / 0.593)}`).join(" ")} fill="none" stroke={C.tangent} strokeWidth={3} strokeDasharray="6 4" />}
                    {beat >= 1 && <text x={300} y={200} fontSize={12} fill={C.tangent}>lo que saca la turbina</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · girar al ritmo del viento">Velocidad específica y multiplicadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>C<sub>p</sub> depende de cuánto corre la punta de la pala respecto al viento: la velocidad específica λ. Cada pala tiene un λ óptimo, en torno a 7–8.</p>
                    <Formula tex={String.raw`\lambda = \frac{\omega\,R}{v}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para seguir el óptimo, la turbina tiene que girar más deprisa cuanto más viento hay: velocidad variable, por eso se usa el DFIG. Las palas giran a pocas decenas de r/min; la multiplicadora sube la velocidad hasta la del generador.</p>
                    <Formula tex={String.raw`i = \frac{n_{gen}}{n_{turbina}}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coeficiente de potencia frente a la velocidad específica">
                    <CpChart>
                      <circle cx={lx(8.1)} cy={cy(cp(8.1))} r={6} fill={C.tangent} />
                      <text x={lx(8.1)} y={cy(cp(8.1)) + 22} fontSize={12} fill={C.tangent} textAnchor="middle">óptimo</text>
                    </CpChart>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: potencia, palas y multiplicadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: radio de las palas, viento, velocidad específica, coeficiente de potencia y velocidad del generador. Se piden la potencia, la velocidad de las palas y la relación de la multiplicadora.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-06-calculo"
                  steps={[
                    { tex: String.raw`P = \tfrac12\,\rho\,\pi R^2\,v^3\,C_p`, reason: "Potencia que la turbina saca del viento; ρ es la densidad del aire." },
                    { tex: String.raw`\omega = \frac{\lambda\,v}{R},\quad n = \frac{60\,\omega}{2\pi}`, reason: "Velocidad de las palas para trabajar con la velocidad específica λ." },
                    { tex: String.raw`i = \frac{n_{gen}}{n_{palas}}`, reason: "Relación de la multiplicadora." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el mejor rendimiento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una turbina de palas de 50 m recibe viento de 10 m/s. Ajusta la velocidad de las palas, en pasos de 0,5 r/min, para sacar la máxima potencia.</p>
                <p className="nb-caption">Arrastra el punto sobre la curva de la pala.</p>
                <p className="nb-caption">{`${es(state.n, 1)} r/min · λ ${plainRelation(l, 2)} · Cp ${plainRelation(c, 3)} · ${plainRelation(windPower(state.n) / 1e6, 2)} MW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto de trabajo sobre la curva Cp–λ">
                  <CpChart>
                    <DraggablePoint
                      x={lx(l)}
                      y={cy(c)}
                      label={`velocidad de las palas: ${es(state.n, 1)} r/min`}
                      color={solved ? C.tangent : C.point}
                      step={(tsr(W46.step) / 16) * 380}
                      onMove={(mx) => {
                        const n = snap(xToN(mx));
                        setState((s) => (s.n === n ? s : { n, checked: false }));
                      }}
                    />
                  </CpChart>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
