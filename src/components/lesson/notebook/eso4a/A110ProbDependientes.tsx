"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkCuadrado } from "./probabilidad";

export { checkCuadrado };

type State = { cutV: number; cutR: number; checked: boolean };
const INITIAL: State = { cutV: 3, cutR: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cutV: Math.round(num(s.cutV, 3, 0, 4)), cutR: Math.round(num(s.cutR, 1, 0, 4)), checked: s.checked === true };
};

const GREEN = C.tangent;
const RED = C.derivative;
// Cuadrado de área 1: de x0 a x1 y de y0 a y1. La columna V ocupa 3/5 del ancho.
const X0 = 70,
  X1 = 390,
  Y0 = 34,
  Y1 = 290;
const XV = X0 + (X1 - X0) * 0.6;
const H = Y1 - Y0;

/**
 * Cuadrado de probabilidades: columnas «1.ª verde» (3/5) y «1.ª roja» (2/5);
 * en cada una, la parte de arriba (`v` cuartos, o `vR` en la roja) es «2.ª verde».
 */
function Square({ v, r, show = { v: true, r: true }, highlight = [] as string[] }: { v: number; r: number; show?: { v: boolean; r: boolean }; highlight?: string[] }) {
  const part = (x: number, w: number, cut: number, shown: boolean, first: "V" | "R") => {
    const yCut = Y0 + (H * cut) / 4;
    return (
      <g>
        {shown ? (
          <>
            <rect x={x} y={Y0} width={w} height={yCut - Y0} fill={highlight.includes(`${first}V`) ? `${GREEN}66` : `${GREEN}22`} stroke={GREEN} />
            <rect x={x} y={yCut} width={w} height={Y1 - yCut} fill={highlight.includes(`${first}R`) ? `${RED}66` : `${RED}1c`} stroke={RED} />
            {Array.from({ length: 3 }, (_, k) => (
              <line key={k} x1={x} x2={x + w} y1={Y0 + (H * (k + 1)) / 4} y2={Y0 + (H * (k + 1)) / 4} stroke={C.muted} strokeDasharray="2 4" />
            ))}
          </>
        ) : (
          <rect x={x} y={Y0} width={w} height={H} fill={first === "V" ? `${GREEN}14` : `${RED}14`} stroke={first === "V" ? GREEN : RED} />
        )}
      </g>
    );
  };
  return (
    <g pointerEvents="none">
      {part(X0, XV - X0, v, show.v, "V")}
      {part(XV, X1 - XV, r, show.r, "R")}
      <text x={(X0 + XV) / 2} y={Y1 + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={GREEN}>
        1.ª verde · 3/5
      </text>
      <text x={(XV + X1) / 2} y={Y1 + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={RED}>
        1.ª roja · 2/5
      </text>
      <text x={X1 + 8} y={Y0 + 12} fontSize={12} fill={GREEN}>
        2.ª verde
      </text>
      <text x={X1 + 8} y={Y1 - 4} fontSize={12} fill={RED}>
        2.ª roja
      </text>
    </g>
  );
}

export default function A110ProbDependientes() {
  const [state, setState] = useNotebookState("n4a-110", INITIAL, validate);
  const result = state.checked ? checkCuadrado(state.cutV, state.cutR) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Probabilidad condicionada",
      beats: 3,
      tutor: {
        say: ["En experiencias dependientes, la 2.ª probabilidad se calcula sabiendo lo que pasó en la 1.ª."],
        doubts: [{ id: "area", label: "¿Por qué un cuadrado?", message: "Su área total es 1. Cada rectángulo tiene de área la probabilidad de un camino: ancho por alto." }],
      },
    },
    {
      title: "Roja y luego verde",
      beats: 3,
      tutor: {
        say: ["Tras sacar roja, la urna tiene otra composición: la columna de la roja se parte de otra manera."],
        doubts: [{ id: "distinto", label: "¿Por qué no se parten igual?", message: "Porque lo que queda en la urna depende de lo que salió: 2 verdes de 4 tras verde, 3 verdes de 4 tras roja." }],
      },
    },
    {
      title: "Tres extracciones",
      beats: 3,
      tutor: {
        say: ["Con tres extracciones se encadena: cada factor se calcula con lo que queda en la urna."],
        doubts: [{ id: "formula", label: "¿Cómo se escribe?", message: "P[S₁ y S₂ y S₃] = P[S₁] · P[S₂/S₁] · P[S₃/S₁ y S₂]." }],
      },
    },
    {
      title: "Reto: parte el cuadrado",
      done: solved,
      tutor: {
        say: ["Arrastra los dos cortes para que cada columna se parta según lo que queda en la urna."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tras sacar verde quedan 2 verdes y 2 rojas; tras sacar roja, 3 verdes y 1 roja." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-110" title="Experiencias dependientes" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P[S₁ y S₂] = P[S₁] · P[S₂/S₁]">Probabilidad condicionada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Urna con 3 verdes y 2 rojas. Se sacan dos bolas sin reemplazamiento.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El cuadrado de área 1 se parte primero por la 1.ª bola: verde 3/5 y roja 2/5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tras una verde quedan 2 verdes de 4: la columna verde se parte por la mitad.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P[\text{dos verdes}] = \dfrac{3}{5} \cdot \dfrac{2}{4} = \dfrac{3}{10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de probabilidades de dos extracciones">
                    <Square v={2} r={3} show={{ v: beat >= 1, r: false }} highlight={beat >= 2 ? ["VV"] : []} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · otro camino">Roja y luego verde</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En la misma urna, «1.ª roja y 2.ª verde».</p>
                  <Reveal at={0} beat={beat}>
                    <p>Tras una roja quedan 3 verdes y 1 roja: la columna roja se parte en 3/4 y 1/4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{roja y verde}] = \dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{6}{20} = \dfrac{3}{10}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Los cuatro rectángulos suman 1: 3/10 + 3/10 + 3/10 + 1/10.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado con las dos columnas partidas">
                    <Square v={2} r={3} highlight={beat >= 1 ? ["RV"] : []} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres sucesos">Tres extracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De la misma urna se sacan tres bolas sin devolver. ¿P[tres verdes]?</p>
                  <Reveal at={0} beat={beat}>
                    <p>1.ª verde: 3/5. 2.ª verde, tras una verde: 2/4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3.ª verde, tras dos verdes: queda 1 verde de 3, 1/3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P = \dfrac{3}{5} \cdot \dfrac{2}{4} \cdot \dfrac{1}{3} = \dfrac{6}{60} = \dfrac{1}{10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El rectángulo de dos verdes partido en tres">
                    <Square v={2} r={3} highlight={["VV"]} />
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={X0 + (XV - X0) / 3} x2={X0 + (XV - X0) / 3} y1={Y0} y2={Y0 + H / 2} stroke={C.point} strokeWidth={2} />
                        <rect x={X0} y={Y0} width={(XV - X0) / 3} height={H / 2} fill={`${C.point}55`} />
                        <text x={X0 + (XV - X0) / 6} y={Y0 + H / 4 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                          1/10
                        </text>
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Parte el cuadrado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Urna con 3 verdes y 2 rojas, dos extracciones <strong>sin reemplazamiento</strong>. Arrastra el corte de cada columna para que su parte verde sea P[2.ª verde] sabiendo lo que salió primero.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: partir el cuadrado de probabilidades" data-notebook-interactive="true">
                  <Square v={state.cutV} r={state.cutR} />
                  {(
                    [
                      ["cutV", (X0 + XV) / 2, "Corte de la columna 1.ª verde"],
                      ["cutR", (XV + X1) / 2, "Corte de la columna 1.ª roja"],
                    ] as const
                  ).map(([k, x, label]) => (
                    <DraggablePoint
                      key={k}
                      x={x}
                      y={Y0 + (H * state[k]) / 4}
                      label={label}
                      color={ink}
                      step={H / 4}
                      onMove={(_, my) => setState((s) => ({ ...s, [k]: Math.max(0, Math.min(4, Math.round(((my - Y0) / H) * 4))), checked: false }))}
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
