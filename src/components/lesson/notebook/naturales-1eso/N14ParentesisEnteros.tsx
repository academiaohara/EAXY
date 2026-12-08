"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Jump, Mark, NumberLine } from "./shared";

/** Reto: 15 − (6 − 9 + 4). Términos de dentro con su signo. */
export const INSIDE = [6, -9, 4] as const;

type State = { flipped: boolean[]; checked: boolean };
const INITIAL: State = { flipped: [false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const flipped =
    Array.isArray(s.flipped) && s.flipped.length === 3 ? s.flipped.map((f) => f === true) : INITIAL.flipped;
  return { flipped, checked: s.checked === true };
};

export function checkUnbracket(flipped: boolean[]) {
  const count = flipped.filter(Boolean).length;
  if (count === 3)
    return { ok: true, message: "Conseguido: 15 − (6 − 9 + 4) = 15 − 6 + 9 − 4 = 14. El − de delante cambia todos los signos." };
  if (count === 0)
    return { ok: false, message: "Has quitado el paréntesis sin cambiar nada. Con un − delante, cada término cambia de signo." };
  if (flipped[0] && count === 1)
    return { ok: false, message: "Solo has cambiado el primero: es el error típico. El − de delante afecta a todo lo de dentro." };
  return { ok: false, message: "Te falta cambiar algún término: con un − delante cambian todos." };
}

const sign = (n: number) => (n < 0 ? "−" : "+");

export default function N14ParentesisEnteros() {
  const [state, setState] = useNotebookState("n1e-14", INITIAL, validate);
  const result = state.checked ? checkUnbracket(state.flipped) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sumar o restar un entero",
      beats: 3,
      tutor: {
        say: ["Sumar una deuda te hace bajar. Quitarte una deuda te hace subir."],
        doubts: [
          {
            id: "regla",
            label: "¿Cuál es la regla?",
            message: "Con + delante, el número conserva su signo. Con − delante, cambia de signo.",
            detail: ["Restar es sumar el opuesto: a − (−b) = a + b."],
          },
        ],
      },
    },
    {
      title: "Con − delante, todos cambian",
      beats: 3,
      tutor: {
        say: ["Un − delante de un paréntesis quita el bloque entero: cada término de dentro pasa a su opuesto."],
        doubts: [
          {
            id: "mas",
            label: "¿Y con + delante?",
            message: "El bloque entra tal cual: los signos se quedan.",
          },
        ],
      },
    },
    {
      title: "De dentro hacia fuera",
      beats: 3,
      tutor: {
        say: ["Con paréntesis dentro de paréntesis, se empieza por el de más dentro."],
        doubts: [
          {
            id: "corchetes",
            label: "¿Qué son los corchetes?",
            message: "Paréntesis más grandes, para que se vea qué cierra con qué. Se tratan igual.",
          },
        ],
      },
    },
    {
      title: "Reto: quita el paréntesis",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa cada término de dentro que tenga que cambiar de signo al quitar el paréntesis."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Delante del paréntesis hay un −.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-14"
      title="Paréntesis en sumas y restas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ganancias y deudas">Sumar o restar un entero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tienes 8 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Te añaden una deuda de 2 €: bajas.</p>
                    <Formula tex="8 + (-2) = 8 - 2 = 6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Te quitan una deuda de 2 €: subes.</p>
                    <Formula tex="8 - (-2) = 8 + 2 = 10" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Restar un número es sumar su opuesto.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="8 + (−2) en la recta" min={0} max={12} tick={1} every={2} height={150} y={100}>
                    {(line) => (
                      <>
                        <Mark line={line} at={8} label="8" />
                        <Jump line={line} from={8} to={6} label="+(−2)" color={C.derivative} />
                        <Mark line={line} at={6} color={C.derivative} />
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="8 − (−2) en la recta" min={0} max={12} tick={1} every={2} height={150} y={100}>
                      {(line) => (
                        <>
                          <Mark line={line} at={8} label="8" />
                          <Jump line={line} from={8} to={10} label="−(−2)" color={C.curve} />
                          <Mark line={line} at={10} color={C.curve} />
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Arriba: sumar una deuda. Abajo: quitar una deuda.</p>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const terms = [7, -12];
          return (
            <>
              <PageHeading eyebrow="Explicar · quitar un bloque">Con − delante, todos cambian</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">20 − (7 − 12)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro hay dos términos: +7 y −12.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El − de delante los cambia a los dos por su opuesto.</p>
                    <Formula tex="20 - (7 - 12) = 20 - 7 + 12 = 25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error típico: cambiar solo el primero. −(8 − 6) es −8 + 6, no −8 − 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los signos de dentro del paréntesis cambian">
                    <text x={78} y={110} fontSize={34} fill={C.ink}>
                      20
                    </text>
                    {beat === 0 && (
                      <>
                        <text x={126} y={110} fontSize={34} fill={C.derivative}>
                          −
                        </text>
                        <text x={160} y={112} fontSize={60} fontWeight={200} fill={C.muted}>
                          (
                        </text>
                        <text x={400} y={112} fontSize={60} fontWeight={200} fill={C.muted}>
                          )
                        </text>
                      </>
                    )}
                    {terms.map((t, i) => {
                      const flipped = beat >= 1 ? -t : t;
                      return (
                        <g key={i}>
                          <rect x={190 + i * 105} y={66} width={92} height={60} rx={8} fill={beat >= 1 ? "#f5d85a55" : "#264e8210"} stroke={beat >= 1 ? "#e7c749" : "#264e8233"} />
                          <text x={236 + i * 105} y={108} textAnchor="middle" fontSize={32} fill={flipped < 0 ? C.derivative : C.curve}>
                            {sign(flipped)}
                            {Math.abs(t)}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={240} y={220} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.tangent}>
                        20 − 7 + 12 = 25
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">Amarillo: los términos ya cambiados de signo.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis anidados">De dentro hacia fuera</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">10 − [3 − (5 − 9)]</p>
                  {[
                    [String.raw`10 - [3 - (-4)]`, "El paréntesis de dentro: 5 − 9 = −4."],
                    [String.raw`10 - [3 + 4] = 10 - 7`, "El corchete: restar −4 es sumar 4."],
                    [String.raw`= 3`, "Por último, la resta de fuera."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capas de paréntesis, de dentro hacia fuera">
                    {[
                      { w: 400, h: 230, label: beat >= 2 ? "10 − 7 = 3" : "10 − [ … ]", lit: 2 },
                      { w: 290, h: 160, label: beat >= 1 ? "3 − (−4) = 7" : "3 − ( … )", lit: 1 },
                      { w: 170, h: 70, label: "5 − 9 = −4", lit: 0 },
                    ].map((r, i) => (
                      <g key={i}>
                        <rect x={240 - r.w / 2} y={150 - r.h / 2} width={r.w} height={r.h} rx={14} fill={beat === r.lit ? "#f5d85a44" : "none"} stroke={beat === r.lit ? "#e7c749" : "#264e8240"} strokeWidth={1.6} />
                        <text x={240} y={i === 2 ? 157 : 150 - r.h / 2 + 24} textAnchor="middle" fontSize={i === 2 ? 20 : 16} fontWeight={beat === r.lit ? 600 : 400} fill={beat === r.lit ? C.ink : C.muted}>
                          {r.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Se resuelve la capa de más dentro y se sale hacia fuera.</p>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Quita el paréntesis</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  15 − (6 − 9 + 4). Abajo están los términos ya sin paréntesis. Pulsa los que tienen que cambiar de signo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <p style={{ fontSize: "2em", textAlign: "center", margin: "1.2em 0 0.4em" }}>15 − (6 − 9 + 4)</p>
                <p style={{ textAlign: "center", color: C.muted }}>sin paréntesis:</p>
                <div
                  data-notebook-interactive
                  role="group"
                  aria-label="Términos sin paréntesis"
                  style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "0.4em", fontSize: "2em" }}
                >
                  <span>15</span>
                  {INSIDE.map((t, i) => {
                    const v = state.flipped[i] ? -t : t;
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Cambiar el signo del término ${i + 1}`}
                        aria-pressed={state.flipped[i]}
                        onClick={() => setState((s) => ({ flipped: s.flipped.map((f, j) => (j === i ? !f : f)), checked: false }))}
                        style={{
                          font: "inherit",
                          padding: "0 0.25em",
                          borderRadius: 8,
                          border: `2px solid ${state.flipped[i] ? "#e7c749" : `${C.point}55`}`,
                          background: state.flipped[i] ? "#f5d85a55" : "#7e3fa010",
                          color: v < 0 ? C.derivative : C.curve,
                          cursor: "pointer",
                        }}
                      >
                        {sign(v)} {Math.abs(t)}
                      </button>
                    );
                  })}
                  {solved && <span style={{ color: C.tangent, fontWeight: 600 }}>= 14</span>}
                </div>
                <p className="nb-caption" style={{ textAlign: "center", marginTop: "1em" }}>
                  Amarillo: términos cambiados de signo.
                </p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
