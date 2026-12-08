"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BONO_SRC = "/lesson/notebook/ecuaciones-2-4esoa/bono-sesiones.png";

function BonoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 22} y={y - 14} width={44} height={28} rx={5} fill="#eef3fb" stroke={C.ink} strokeWidth={1.7} />
      <line x1={x - 14} y1={y - 4} x2={x + 14} y2={y - 4} stroke={C.curve} strokeWidth={1.6} />
      <line x1={x - 14} y1={y + 4} x2={x + 4} y2={y + 4} stroke={C.muted} strokeWidth={1.4} />
    </g>
  );
}

export type RayDir = "left" | "right";
type State = { b: number; included: boolean; dir: RayDir; checked: boolean };
const INITIAL: State = { b: 1, included: true, dir: "right", checked: false };

const MIN_X = -4;
const MAX_X = 6;
const LINE_LEFT = 44;
const LINE_RIGHT = 436;
const xPos = (v: number) => LINE_LEFT + ((v - MIN_X) / (MAX_X - MIN_X)) * (LINE_RIGHT - LINE_LEFT);
const snapHalf = (px: number) => {
  const raw = MIN_X + ((px - LINE_LEFT) / (LINE_RIGHT - LINE_LEFT)) * (MAX_X - MIN_X);
  const clamped = Math.max(MIN_X, Math.min(MAX_X, raw));
  return Math.round(clamped * 2) / 2;
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    b: Math.max(MIN_X, Math.min(MAX_X, Math.round(num(s.b, INITIAL.b, MIN_X, MAX_X) * 2) / 2)),
    included: typeof s.included === "boolean" ? s.included : INITIAL.included,
    dir: s.dir === "left" || s.dir === "right" ? s.dir : INITIAL.dir,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de inecuación con coeficiente negativo:
 *   −2x + 1 > −5  ⇒  −2x > −6  ⇒  x < 3
 * (extremo b = 3 vacío, es decir included = false, y semirrecta hacia la izquierda).
 */
export function checkInequalityRay(b: number, included: boolean, dir: RayDir) {
  if (Math.abs(b - 3) > 1e-6) {
    return {
      ok: false,
      message: `La frontera actual está en x = ${es(b)}, donde −2 · (${es(b)}) + 1 = ${es(-2 * b + 1)} en lugar de −5. Despeja −2x + 1 = −5 para situar el extremo.`,
    };
  }
  if (included) {
    return {
      ok: false,
      message: "La frontera x = 3 es correcta, pero la desigualdad es estricta (>): para x = 3 queda −5 > −5, que no se cumple. Usa un extremo vacío.",
    };
  }
  if (dir !== "left") {
    return {
      ok: false,
      message: "Al dividir entre −2 (< 0) el signo > se invierte a <: prueba x = 0 (−2 · 0 + 1 = 1 > −5), así que la semirrecta va hacia la izquierda.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: −2x + 1 > −5 ⇒ x < 3 (extremo vacío en 3 y semirrecta hacia la izquierda).",
  };
}

export default function A48Inecuaciones() {
  const [state, setState] = useNotebookState("n4a-48", INITIAL, validate);
  const result = state.checked ? checkInequalityRay(state.b, state.included, state.dir) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una desigualdad con incógnita",
      beats: 3,
      tutor: {
        say: ["Las soluciones de una inecuación forman una semirrecta; círculo lleno si incluye el extremo, vacío si no."],
        doubts: [
          {
            id: "extremo",
            label: "¿Cómo distingo círculo lleno y círculo vacío?",
            message: "Con ≤ o ≥ el extremo cumple la igualdad y va lleno (●); con < o > queda fuera y va vacío (○).",
          },
        ],
      },
    },
    {
      title: "Dividir entre un negativo invierte el signo",
      beats: 3,
      tutor: {
        say: ["Multiplicar o dividir los dos miembros por un número negativo da la vuelta al orden en la recta."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué cambia el sentido al dividir entre −4?",
            message: "Porque 2 < 3, pero sus opuestos están al revés en la recta: −2 > −3.",
          },
        ],
      },
    },
    {
      title: "De la recta al problema",
      beats: 3,
      tutor: {
        say: ["Plantea la desigualdad del enunciado y, si la incógnita debe ser entera, toma el entero válido de la semirrecta."],
        doubts: [
          {
            id: "redondeo",
            label: "¿Por qué en n ≤ 11,25 no redondeamos a 12?",
            message: "Porque 12 sesiones costarían 15 + 4 · 12 = 63 €, superando el límite de 60 €.",
          },
        ],
      },
    },
    {
      title: "Reto: representa −2x + 1 > −5",
      done: solved,
      tutor: {
        say: ["Resuelve −2x + 1 > −5, arrastra el extremo B hasta la frontera, elige si entra o no y orienta la semirrecta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−2x > −6; al dividir entre −2 se invierte a x < 3: extremo vacío en 3 hacia la izquierda.",
          },
        ],
      },
    },
  ];

  const col = solved ? C.tangent : C.point;
  const bx = xPos(state.b);

  return (
    <Notebook
      lessonId="n4a-48"
      title="Inecuaciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · intervalos y semirrectas">Una desigualdad con incógnita</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>inecuación</strong> usa &lt;, ≤, &gt; o ≥. Sus soluciones suelen ser infinitas y forman una semirrecta:
                    </p>
                    <Formula tex="3x - 1 \geq 8 \;\Rightarrow\; 3x \geq 9 \;\Rightarrow\; x \geq 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Extremo lleno (●):</strong> ≤ o ≥ incluyen el extremo (x ≥ 3). <strong>Extremo vacío (○):</strong> &lt; o &gt; lo excluyen.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="5x + 2 < 27 \;\Rightarrow\; 5x < 25 \;\Rightarrow\; x < 5" />
                    <Note tone="green">
                      Como el 5 no entra (○), el mayor número entero que cumple x &lt; 5 es <strong>4</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Semirrectas x ≥ 3 y x < 5">
                    {/* Recta 1: x >= 3 */}
                    <text x={44} y={48} fontSize={14} fontWeight={700} fill={C.curve}>
                      3x − 1 ≥ 8 → x ≥ 3 (extremo lleno)
                    </text>
                    <line x1={40} y1={90} x2={440} y2={90} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3, 4, 5, 6].map((n) => {
                      const px = 60 + n * 58;
                      return (
                        <g key={`r1-${n}`}>
                          <line x1={px} y1={84} x2={px} y2={96} stroke={C.ink} strokeWidth={1.2} />
                          <text x={px} y={116} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {n}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={60 + 3 * 58} y1={90} x2={440} y2={90} stroke={C.curve} strokeWidth={5} />
                    <path d="M444,90 l-10,-6 v12 z" fill={C.curve} />
                    <circle cx={60 + 3 * 58} cy={90} r={6.5} fill={C.curve} stroke="#fff" strokeWidth={1.5} />

                    {/* Recta 2: x < 5 */}
                    {beat >= 2 && (
                      <g>
                        <text x={44} y={188} fontSize={14} fontWeight={700} fill={C.tangent}>
                          5x + 2 &lt; 27 → x &lt; 5 (extremo vacío, mayor entero: 4)
                        </text>
                        <line x1={40} y1={230} x2={440} y2={230} stroke={C.ink} strokeWidth={1.6} />
                        {[0, 1, 2, 3, 4, 5, 6].map((n) => {
                          const px = 60 + n * 58;
                          return (
                            <g key={`r2-${n}`}>
                              <line x1={px} y1={224} x2={px} y2={236} stroke={C.ink} strokeWidth={1.2} />
                              <text x={px} y={256} textAnchor="middle" fontSize={13} fill={n === 4 ? C.tangent : C.muted} fontWeight={n === 4 ? 700 : 400}>
                                {n}
                              </text>
                            </g>
                          );
                        })}
                        <line x1={40} y1={230} x2={60 + 5 * 58} y2={230} stroke={C.tangent} strokeWidth={5} />
                        <path d="M36,230 l10,-6 v12 z" fill={C.tangent} />
                        <circle cx={60 + 5 * 58} cy={230} r={6.5} fill="#fff" stroke={C.tangent} strokeWidth={2.5} />
                        <circle cx={60 + 4 * 58} cy={230} r={4.5} fill={C.tangent} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cambio de sentido">Dividir entre un negativo invierte el signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En la recta real, <strong>2 &lt; 3</strong>; pero al cambiar el signo (multiplicar por −1) los opuestos quedan invertidos: <strong>−2 &gt; −3</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Regla clave:</span> si multiplicas o divides los dos miembros por un número <strong>negativo</strong>, la desigualdad <strong>cambia de sentido</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="-4x < 12 \;\Rightarrow\; x > \dfrac{12}{-4} \;\Rightarrow\; x > -3" />
                    <Note tone="green">
                      Comprobación rápida: para x = 0, −4 · 0 = 0 &lt; 12 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inversión de desigualdad al multiplicar por un número negativo">
                    <text x={240} y={40} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      2 &lt; 3, pero al multiplicar por −1: −3 &lt; −2 (−2 &gt; −3)
                    </text>
                    <line x1={44} y1={96} x2={436} y2={96} stroke={C.ink} strokeWidth={1.6} />
                    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => {
                      const px = 240 + n * 44;
                      return (
                        <g key={n}>
                          <line x1={px} y1={90} x2={px} y2={102} stroke={C.ink} strokeWidth={n === 0 ? 1.8 : 1.1} />
                          <text x={px} y={122} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {es(n)}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx={240 + 2 * 44} cy={96} r={5} fill={C.curve} />
                    <circle cx={240 + 3 * 44} cy={96} r={5} fill={C.curve} />
                    <circle cx={240 - 2 * 44} cy={96} r={5} fill={INK.red} />
                    <circle cx={240 - 3 * 44} cy={96} r={5} fill={INK.red} />
                    <path d={`M${240 + 2 * 44},88 Q240,48 ${240 - 2 * 44},88`} fill="none" stroke={INK.red} strokeWidth={1.5} strokeDasharray="4 3" />

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={194} fontSize={14} fontWeight={700} fill={C.tangent}>
                          −4x &lt; 12 → x &gt; −3 (sentido invertido)
                        </text>
                        <line x1={44} y1={236} x2={436} y2={236} stroke={C.ink} strokeWidth={1.6} />
                        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => {
                          const px = 240 + n * 44;
                          return (
                            <g key={`b-${n}`}>
                              <line x1={px} y1={230} x2={px} y2={242} stroke={C.ink} strokeWidth={1.1} />
                              <text x={px} y={262} textAnchor="middle" fontSize={12} fill={n === 0 ? C.tangent : C.muted} fontWeight={n === 0 ? 700 : 400}>
                                {es(n)}
                              </text>
                            </g>
                          );
                        })}
                        <line x1={240 - 3 * 44} y1={236} x2={436} y2={236} stroke={C.tangent} strokeWidth={5} />
                        <path d="M440,236 l-10,-6 v12 z" fill={C.tangent} />
                        <circle cx={240 - 3 * 44} cy={236} r={6.5} fill="#fff" stroke={C.tangent} strokeWidth={2.5} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · aplicaciones">De la recta al problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un bono cuesta <strong>15 €</strong> fijos más <strong>4 €</strong> por sesión, y el presupuesto máximo es de <strong>60 €</strong>:
                    </p>
                    <Formula tex="15 + 4n \leq 60" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="4n \leq 45 \;\Rightarrow\; n \leq \dfrac{45}{4} = 11{,}25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Como n es un número entero de sesiones, el máximo es <strong>11 sesiones</strong> (59 € ≤ 60 €). <span style={{ color: INK.red }}>Con 12 costaría 63 € &gt; 60 €.</span>
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Presupuesto máximo de 60 euros y límite 11,25 sesiones">
                    <Sketch
                      src={BONO_SRC}
                      x={414}
                      y={56}
                      w={56}
                      h={40}
                      fallback={<BonoFallback x={414} y={56} />}
                    />
                    <text x={44} y={56} fontSize={14} fontWeight={600} fill={C.ink}>
                      15 + 4n ≤ 60 → n ≤ 11,25 sesiones
                    </text>

                    <line x1={44} y1={146} x2={436} y2={146} stroke={C.ink} strokeWidth={1.8} />
                    {[9, 10, 11, 12, 13].map((n) => {
                      const px = 70 + (n - 9) * 86;
                      return (
                        <g key={n}>
                          <line x1={px} y1={138} x2={px} y2={154} stroke={C.ink} strokeWidth={1.4} />
                          <text x={px} y={176} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {n}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <line x1={44} y1={146} x2={70 + 2.25 * 86} y2={146} stroke={C.curve} strokeWidth={5} />
                        <circle cx={70 + 2.25 * 86} cy={146} r={6} fill={C.curve} />
                        <text x={70 + 2.25 * 86} y={124} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          11,25
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={70 + 2 * 86} cy={146} r={6} fill={C.tangent} />
                        <text x={70 + 2 * 86} y={214} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          11 → 59 € ✓
                        </text>
                        <circle cx={70 + 3 * 86} cy={146} r={5.5} fill={INK.red} />
                        <text x={70 + 3 * 86} y={214} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                          12 → 63 € ✗
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Representa −2x + 1 &gt; −5</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve <strong>−2x + 1 &gt; −5</strong>. Arrastra la frontera <strong>B</strong> en la recta, indica si el extremo entra y orienta la semirrecta solución.
                </p>
                <Formula tex="-2x + 1 > -5" />
                <Note tone="blue">
                  Extremo en x = {es(state.b)} ({state.included ? "lleno: entra" : "vacío: no entra"}) · semirrecta hacia la {state.dir === "left" ? "izquierda" : "derecha"}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, included: !s.included, checked: false }))}
                  >
                    {state.included ? "Extremo: lleno (●)" : "Extremo: vacío (○)"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setState((s) => ({ ...s, dir: s.dir === "left" ? "right" : "left", checked: false }))
                    }
                  >
                    {state.dir === "left" ? "Sentido: izquierda (←)" : "Sentido: derecha (→)"}
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true" style={{ marginTop: "0.45em" }}>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: representar la inecuación −2x + 1 > −5 en la recta">
                  <text x={240} y={54} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink} pointerEvents="none">
                    −2x + 1 &gt; −5
                  </text>

                  <line x1={LINE_LEFT - 14} y1={164} x2={LINE_RIGHT + 14} y2={164} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {Array.from({ length: 21 }, (_, i) => {
                    const v = MIN_X + i * 0.5;
                    const px = xPos(v);
                    const major = i % 2 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 156 : 160} x2={px} y2={major ? 172 : 168} stroke={C.ink} strokeWidth={major ? 1.4 : 0.9} />
                        {major && (
                          <text x={px} y={194} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {es(v)}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Semirrecta construida */}
                  <line
                    x1={state.dir === "left" ? LINE_LEFT - 14 : bx}
                    y1={164}
                    x2={state.dir === "left" ? bx : LINE_RIGHT + 14}
                    y2={164}
                    stroke={col}
                    strokeWidth={5.5}
                    pointerEvents="none"
                  />
                  {state.dir === "left" ? (
                    <path d={`M${LINE_LEFT - 18},164 l11,-6 v12 z`} fill={col} pointerEvents="none" />
                  ) : (
                    <path d={`M${LINE_RIGHT + 18},164 l-11,-6 v12 z`} fill={col} pointerEvents="none" />
                  )}

                  {/* Aro visual de extremo lleno/vacío */}
                  <circle
                    cx={bx}
                    cy={164}
                    r={10}
                    fill={state.included ? col : "#ffffff"}
                    stroke={col}
                    strokeWidth={2.5}
                    pointerEvents="none"
                  />
                  <text x={bx} y={134} textAnchor="middle" fontSize={13} fontWeight={700} fill={col} pointerEvents="none">
                    B ({es(state.b)})
                  </text>

                  <DraggablePoint
                    x={bx}
                    y={164}
                    label="Frontera B"
                    color={col}
                    step={(LINE_RIGHT - LINE_LEFT) / 20}
                    onMove={(mx) => setState((s) => ({ ...s, b: snapHalf(mx), checked: false }))}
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
