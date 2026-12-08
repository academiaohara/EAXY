"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/**
 * Reto: 18 − 2 · (3 + 4) : 7, reducido pulsando cada vez la operación que toca.
 * Cada etapa es la expresión que queda y el índice del operador correcto.
 */
export const STAGES: { tokens: string[]; next: number }[] = [
  { tokens: ["18", "−", "2", "·", "(", "3", "+", "4", ")", ":", "7"], next: 6 },
  { tokens: ["18", "−", "2", "·", "7", ":", "7"], next: 3 },
  { tokens: ["18", "−", "14", ":", "7"], next: 3 },
  { tokens: ["18", "−", "2"], next: 1 },
  { tokens: ["16"], next: -1 },
];
const OPS = new Set(["+", "−", "·", ":"]);
const LAST = STAGES.length - 1;

type State = { stage: number; wrong: string | null };
const INITIAL: State = { stage: 0, wrong: null };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    stage: Math.round(num(s.stage, 0, 0, LAST)),
    wrong: typeof s.wrong === "string" ? s.wrong : null,
  };
};

/** Explica por qué la operación pulsada no es la que toca. */
export function whyNot(stage: number, index: number): string | null {
  const { tokens, next } = STAGES[stage]!;
  if (index === next) return null;
  const op = tokens[index];
  if (tokens.includes("(")) return "Hay un paréntesis: lo de dentro se calcula antes que nada.";
  if ((op === "+" || op === "−") && tokens.some((t) => t === "·" || t === ":"))
    return "Sumas y restas esperan: antes van las multiplicaciones y divisiones.";
  return "Multiplicar y dividir tienen el mismo nivel: se hace primero la que está más a la izquierda.";
}

export function checkReduction(stage: number) {
  if (stage === LAST)
    return { ok: true, message: "Conseguido: 18 − 2 · (3 + 4) : 7 = 18 − 2 · 7 : 7 = 18 − 14 : 7 = 18 − 2 = 16." };
  return null;
}

/** Tres escalones: cuanto más arriba, antes se calcula. */
function Levels({ lit }: { lit: number }) {
  const rows = [
    { name: "1. Paréntesis", ops: "( )" },
    { name: "2. Multiplicar y dividir", ops: "·  :" },
    { name: "3. Sumar y restar", ops: "+  −" },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los tres niveles de las operaciones">
      {rows.map((r, i) => (
        <g key={i}>
          <rect
            x={40 + i * 40}
            y={40 + i * 80}
            width={400 - i * 80}
            height={62}
            rx={8}
            fill={lit === i ? "#f5d85a55" : "#264e8210"}
            stroke={lit === i ? "#e7c749" : "#264e8233"}
          />
          <text x={60 + i * 40} y={78 + i * 80} fontSize={17} fontWeight={600} fill={C.ink}>
            {r.name}
          </text>
          <text x={420 - i * 40} y={80 + i * 80} textAnchor="end" fontSize={22} fill={C.curve}>
            {r.ops}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function N04OrdenOperaciones() {
  const [state, setState] = useNotebookState("n1e-04", INITIAL, validate);
  const result = checkReduction(state.stage);
  const feedback = result ?? (state.wrong ? { ok: false, message: state.wrong } : null);

  const pages: NotebookPage[] = [
    {
      title: "¿Quién tiene razón?",
      beats: 3,
      tutor: {
        say: ["Una expresión tiene que significar lo mismo para todo el mundo. Para eso hay un orden fijo."],
        doubts: [
          {
            id: "izquierda",
            label: "¿No se lee de izquierda a derecha?",
            message: "Solo entre operaciones del mismo nivel. Multiplicar va antes que sumar.",
          },
        ],
      },
    },
    {
      title: "Los niveles",
      beats: 3,
      tutor: {
        say: ["Primero paréntesis, después multiplicaciones y divisiones, al final sumas y restas."],
        doubts: [
          {
            id: "varios",
            label: "¿Y si hay paréntesis dentro de paréntesis?",
            message: "Se empieza por el de más dentro.",
          },
        ],
      },
    },
    {
      title: "Mismo nivel: de izquierda a derecha",
      beats: 2,
      tutor: {
        say: ["Si dos operaciones tienen el mismo nivel, se hacen en el orden en que aparecen."],
        doubts: [
          {
            id: "error",
            label: "¿Multiplicar no va antes que dividir?",
            message: "No: tienen el mismo nivel. 24 : 4 · 2 = 6 · 2 = 12.",
          },
        ],
      },
    },
    {
      title: "Del problema a la expresión",
      beats: 2,
      tutor: {
        say: ["Escribir el problema como una sola expresión ayuda a no olvidar ningún paso."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Hacen falta paréntesis?",
            message: "Aquí no: las multiplicaciones ya se hacen antes que la suma.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve por niveles",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa cada vez la operación que toca hacer. Si aciertas, la expresión se reduce."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Mira primero si hay paréntesis. Después, multiplicaciones y divisiones de izquierda a derecha.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-04"
      title="Orden de operaciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar · dos lecturas">¿Quién tiene razón?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ana y Leo calculan 6 + 2 · 4.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Ana suma primero: 8 · 4 = 32.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Leo multiplica primero: 6 + 8 = 14.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Tiene razón Leo: se multiplica antes de sumar. Para sumar antes, hay que escribir (6 + 2) · 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las dos formas de calcular 6 + 2 · 4">
                    <text x={240} y={50} textAnchor="middle" fontSize={28} fill={C.ink}>
                      6 + 2 · 4
                    </text>
                    {[
                      { x: 120, who: "Ana", steps: ["8 · 4", "32"], color: C.derivative, ok: false },
                      { x: 360, who: "Leo", steps: ["6 + 8", "14"], color: C.tangent, ok: true },
                    ].map((p, i) => (
                      <g key={p.who} opacity={beat >= i ? 1 : 0.12}>
                        <text x={p.x} y={110} textAnchor="middle" fontSize={16} fill={C.muted}>
                          {p.who}
                        </text>
                        <text x={p.x} y={160} textAnchor="middle" fontSize={26} fill={C.ink}>
                          {p.steps[0]}
                        </text>
                        <text x={p.x} y={215} textAnchor="middle" fontSize={30} fontWeight={600} fill={beat >= 2 ? p.color : C.ink}>
                          {p.steps[1]}
                        </text>
                        {beat >= 2 && (
                          <text x={p.x} y={262} textAnchor="middle" fontSize={22} fill={p.color}>
                            {p.ok ? "✓" : "✗"}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el orden fijo">Los niveles</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3 + 4 · (5 − 2) − 6 : 2</p>
                  {[
                    ["3 + 4 \\cdot 3 - 6 : 2", "Nivel 1: el paréntesis, 5 − 2 = 3."],
                    ["3 + 12 - 3", "Nivel 2: 4 · 3 = 12 y 6 : 2 = 3."],
                    ["= 12", "Nivel 3: sumas y restas, de izquierda a derecha."],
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
                  <Levels lit={beat} />
                  <p className="nb-caption">Cuanto más arriba, antes se calcula.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · empates">Mismo nivel: de izquierda a derecha</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Cuando hay empate de nivel, manda el orden de lectura.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="24 : 4 \cdot 2 = 6 \cdot 2 = 12" />
                    <p className="nb-caption">No es 24 : 8. Multiplicar no pasa por delante de dividir.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="13 - 9 + 3 = 4 + 3 = 7" />
                    <Note tone="red">No es 13 − 12. Si quieres sumar antes, tienes que escribir el paréntesis.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lectura de izquierda a derecha">
                    {[
                      { y: 90, parts: ["24 : 4", " · 2"], show: 0 },
                      { y: 220, parts: ["13 − 9", " + 3"], show: 1 },
                    ].map((row, i) => (
                      <g key={i} opacity={beat >= row.show ? 1 : 0.12}>
                        <rect x={92} y={row.y - 34} width={108} height={48} rx={6} fill="#f5d85a55" />
                        <text x={100} y={row.y} fontSize={32} fill={C.ink}>
                          {row.parts[0]}
                          <tspan fill={C.muted}>{row.parts[1]}</tspan>
                        </text>
                        <path d={`M90,${row.y + 30} H380`} stroke={C.curve} strokeWidth={2} />
                        <path d={`M380,${row.y + 30} l-9,-4 v8 z`} fill={C.curve} />
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Amarillo: lo que se calcula primero.</p>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Aplicar · escribir la cuenta">Del problema a la expresión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Un hortelano vende 12 kg de tomates a 2 € el kilo y 5 kg de pimientos a 3 € el kilo. ¿Cuánto cobra?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada producto es kilos por precio. Se suman los dos ingresos.</p>
                    <Formula tex="12 \cdot 2 + 5 \cdot 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= 24 + 15 = 39" />
                    <Note tone="green">Cobra 39 €. No hace falta paréntesis: los productos ya van antes que la suma.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ingresos de tomates y pimientos como dos rectángulos">
                    <rect x={40} y={60} width={12 * 24} height={2 * 40} fill="#b34e4922" stroke={C.derivative} strokeWidth={2} />
                    <text x={40 + 6 * 24} y={108} textAnchor="middle" fontSize={17} fill={C.derivative}>
                      12 · 2
                    </text>
                    <text x={40} y={50} fontSize={14} fill={C.muted}>
                      tomates
                    </text>
                    <text x={40} y={162} fontSize={14} fill={C.muted}>
                      pimientos
                    </text>
                    <rect x={40} y={170} width={5 * 24} height={3 * 40} fill="#167a3f22" stroke={C.tangent} strokeWidth={2} />
                    <text x={100} y={236} textAnchor="middle" fontSize={15} fill={C.tangent}>
                      5 · 3
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={350} y={108} fontSize={22} fontWeight={600} fill={C.derivative}>
                          24 €
                        </text>
                        <text x={200} y={236} fontSize={22} fontWeight={600} fill={C.tangent}>
                          15 €
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Cada rectángulo: kilos de ancho por euros de alto.</p>
                </div>
              </div>
            </>
          );
        const { tokens, next } = STAGES[state.stage]!;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Resuelve por niveles</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pulsa la operación que toca hacer primero. La expresión se irá reduciendo.</p>
                <Feedback result={feedback} />
                {state.stage > 0 && (
                  <div className="nb-controls" data-notebook-interactive>
                    <button type="button" onClick={() => setState(INITIAL)}>
                      Empezar de nuevo
                    </button>
                  </div>
                )}
              </div>
              <div>
                <div
                  data-notebook-interactive
                  role="group"
                  aria-label="Expresión del reto"
                  style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0.3em", fontSize: "2.1em", marginTop: "4em" }}
                >
                  {tokens.map((t, i) =>
                    OPS.has(t) && next >= 0 ? (
                      <button
                        key={`${state.stage}-${i}`}
                        type="button"
                        aria-label={`Hacer la operación ${t}`}
                        onClick={() => {
                          const why = whyNot(state.stage, i);
                          setState((s) => (why ? { ...s, wrong: why } : { stage: s.stage + 1, wrong: null }));
                        }}
                        style={{
                          font: "inherit",
                          minWidth: "1.4em",
                          padding: "0 0.15em",
                          borderRadius: 8,
                          border: `2px solid ${C.point}55`,
                          background: "#7e3fa010",
                          color: C.point,
                          cursor: "pointer",
                        }}
                      >
                        {t}
                      </button>
                    ) : (
                      <span key={`${state.stage}-${i}`} style={{ color: next < 0 ? C.tangent : C.ink, fontWeight: next < 0 ? 600 : 400 }}>
                        {t}
                      </span>
                    ),
                  )}
                </div>
                <p className="nb-caption" style={{ textAlign: "center", marginTop: "1.2em" }}>
                  {state.stage === LAST ? `Resuelto en ${LAST} pasos.` : `Paso ${state.stage + 1} de ${LAST}. En morado, las operaciones que puedes pulsar.`}
                </p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
