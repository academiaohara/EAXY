"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Agarre } from "../interactivos/Agarre";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 4. Los cambios de estado. */

type Phase = "s" | "l" | "g";
const NODE: Record<Phase, [number, number]> = { s: [86, 250], l: [394, 250], g: [240, 66] };
const NAME: Record<Phase, string> = { s: "sólido", l: "líquido", g: "gas" };

/** Los seis cambios: de dónde a dónde, y si absorben (true) o desprenden energía. */
export const CHANGES: [Phase, Phase, string, boolean][] = [
  ["s", "l", "fusión", true],
  ["l", "g", "vaporización", true],
  ["s", "g", "sublimación", true],
  ["l", "s", "solidificación", false],
  ["g", "l", "condensación", false],
  ["g", "s", "sublimación inversa", false],
];
export const changeName = (from: Phase, to: Phase) => CHANGES.find(([a, b]) => a === from && b === to)?.[2] ?? "";

/** Reto: dibujar la sublimación (desde el sólido) y la condensación (desde el gas). */
type State = { a: Phase; b: Phase; checked: boolean };
const INITIAL: State = { a: "l", b: "s", checked: false };
const phase = (v: unknown, d: Phase): Phase => (v === "s" || v === "l" || v === "g" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = phase(s.a, "l");
  const b = phase(s.b, "s");
  return { a: a === "s" ? "l" : a, b: b === "g" ? "s" : b, checked: s.checked === true };
};

export function checkArrows(a: Phase, b: Phase) {
  if (a === "g" && b === "l") return { ok: true, message: "Conseguido: sublimación de sólido a gas, y condensación de gas a líquido." };
  if (a !== "g") return { ok: false, message: `La flecha que sale del sólido dibuja la ${changeName("s", a)}, no la sublimación: el sólido tiene que pasar directamente a gas.` };
  return { ok: false, message: `La flecha que sale del gas dibuja la ${changeName("g", b)}, no la condensación: el gas tiene que pasar a líquido.` };
}

type EdgeSpec = {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  lx: number;
  ly: number;
  anchor: "start" | "middle" | "end";
  size: number;
  lines: string[];
};

const EDGE: Record<string, EdgeSpec> = {
  "s-l": { x0: 136, y0: 259, cx: 240, cy: 280, x1: 344, y1: 259, lx: 240, ly: 294, anchor: "middle", size: 13, lines: ["fusión"] },
  "l-s": { x0: 344, y0: 241, cx: 240, cy: 220, x1: 136, y1: 241, lx: 240, ly: 217, anchor: "middle", size: 13, lines: ["solidificación"] },
  "s-g": { x0: 108, y0: 228, cx: 176, cy: 167, x1: 222, y1: 88, lx: 164, ly: 186, anchor: "start", size: 12.5, lines: ["sublimación"] },
  "g-s": { x0: 204, y0: 86, cx: 127, cy: 140, x1: 90, y1: 228, lx: 122, ly: 136, anchor: "end", size: 13, lines: ["sublimación", "inversa"] },
  "l-g": { x0: 390, y0: 228, cx: 353, cy: 140, x1: 276, y1: 86, lx: 358, ly: 144, anchor: "start", size: 13, lines: ["vaporización"] },
  "g-l": { x0: 258, y0: 88, cx: 304, cy: 167, x1: 372, y1: 228, lx: 316, ly: 186, anchor: "end", size: 12.5, lines: ["condensación"] },
};

function EdgeLabel({ edge, color }: { edge: EdgeSpec; color: string }) {
  return (
    <text x={edge.lx} y={edge.ly} textAnchor={edge.anchor} fontSize={edge.size} fill={color} pointerEvents="none">
      {edge.lines.map((line, idx) => (
        <tspan key={idx} x={edge.lx} y={edge.ly + idx * 15}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function Nodes({ hi }: { hi?: Phase[] }) {
  return (
    <>
      {(Object.keys(NODE) as Phase[]).map((p) => (
        <g key={p}>
          <rect x={NODE[p][0] - 48} y={NODE[p][1] - 20} width={96} height={40} rx={20} fill={hi?.includes(p) ? `${C.curve}22` : "#fffef7"} stroke={C.curve} strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => {
            const dx = p === "s" ? (i % 3) * 7 : p === "l" ? (i % 3) * 7 + (i > 2 ? 3 : 0) : (i * 13) % 25;
            const dy = p === "g" ? (i * 7) % 22 : Math.floor(i / 3) * 7;
            return <circle key={i} cx={NODE[p][0] - 13 + dx} cy={NODE[p][1] - 15 + dy} r={2.5} fill={C.curve} />;
          })}
          <text x={NODE[p][0]} y={NODE[p][1] + 15} textAnchor="middle" fontSize={12} fill={C.curve}>
            {NAME[p]}
          </text>
        </g>
      ))}
    </>
  );
}

export default function L09CambiosEstado() {
  const [state, setState] = useNotebookState("fq2-09", INITIAL, validate);
  const result = state.checked ? checkArrows(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Seis cambios de estado",
      beats: 3,
      tutor: {
        say: ["Al calentar o enfriar, una sustancia puede pasar de un estado a otro. Sigue siendo la misma sustancia."],
        doubts: [{ id: "sublimacion", label: "¿Un ejemplo de sublimación?", message: "Las bolas de alcanfor o el hielo seco: pasan de sólido a gas sin fundirse." }],
      },
    },
    {
      title: "¿Absorben o desprenden energía?",
      beats: 2,
      tutor: {
        say: ["Para separar las partículas hace falta energía; al juntarse, la sueltan."],
        doubts: [{ id: "sudor", label: "¿Por qué el sudor refresca?", message: "Al evaporarse absorbe energía de la piel, y la piel se enfría." }],
      },
    },
    {
      title: "Evaporación y ebullición",
      beats: 2,
      tutor: {
        say: ["Las dos son vaporización, pero no son iguales."],
        doubts: [{ id: "montana", label: "¿Por qué en la montaña el agua hierve antes?", message: "Hay menos presión: el agua hierve a menos de 100 °C." }],
      },
    },
    {
      title: "Dibuja los cambios",
      done: result?.ok === true,
      tutor: {
        say: ["Lleva la punta de cada flecha al estado correcto: una sublimación y una condensación."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sublimación: de sólido a gas, sin pasar por líquido. Condensación: de gas a líquido, como el vaho en un cristal." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-09" title="Los cambios de estado" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1) {
          const shown = page === 0 ? (beat === 0 ? 2 : beat === 1 ? 4 : 6) : 6;
          const order = [0, 3, 1, 4, 2, 5];
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar; de un estado a otro" : "Explicar; energía que entra o sale"}>
                {page === 0 ? "Seis cambios de estado" : "¿Absorben o desprenden energía?"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p><strong>Fusión</strong> (sólido → líquido) y <strong>solidificación</strong>, el camino de vuelta.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p><strong>Vaporización</strong> (líquido → gas) y <strong>condensación</strong>.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p><strong>Sublimación</strong> (sólido → gas, sin pasar por líquido) y <strong>sublimación inversa</strong>.</p>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Fusión, vaporización y sublimación <strong>absorben</strong> energía: hay que calentar para separar las partículas.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Solidificación, condensación y sublimación inversa <strong>desprenden</strong> energía: las partículas se juntan y sueltan calor.</p>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de los seis cambios de estado">
                    {page === 1 && (
                      <g>
                        <circle cx={18} cy={22} r={4.5} fill={C.derivative} />
                        <text x={28} y={26} textAnchor="start" fontSize={13} fill={C.derivative}>
                          absorben energía
                        </text>
                        <g opacity={beat >= 1 ? 1 : 0.25}>
                          <circle cx={326} cy={22} r={4.5} fill={C.curve} />
                          <text x={462} y={26} textAnchor="end" fontSize={13} fill={C.curve}>
                            desprenden energía
                          </text>
                        </g>
                      </g>
                    )}
                    <Nodes />
                    {order.slice(0, shown).map((idx) => {
                      const [from, to, name, absorbs] = CHANGES[idx]!;
                      const e = EDGE[`${from}-${to}`]!;
                      const { arc, head } = curvedArrow(e.x0, e.y0, e.cx, e.cy, e.x1, e.y1, { size: 8 });
                      const col = page === 0 ? C.muted : absorbs ? C.derivative : C.curve;
                      const on = page === 0 || (absorbs ? beat >= 0 : beat >= 1);
                      return (
                        <g key={name} opacity={on ? 1 : 0.2}>
                          <path d={arc} fill="none" stroke={col} strokeWidth={2} strokeLinecap="round" />
                          <path d={head} fill={col} />
                          <EdgeLabel edge={e} color={col} />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos formas de pasar a gas">Evaporación y ebullición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Evaporación:</strong> ocurre a cualquier temperatura y solo en la superficie. Así se seca la ropa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Ebullición:</strong> ocurre a una temperatura fija, 100 °C para el agua a presión normal, y en todo el líquido: se forman burbujas.</p>
                    <Note tone="blue">Las temperaturas de fusión y de ebullición son propiedades características de cada sustancia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Agua que se evapora y agua que hierve">
                    {[
                      { x: 46, title: "evaporación", sub1: "solo en la superficie", sub2: "a cualquier temperatura", col: C.curve, boil: false },
                      { x: 274, title: "ebullición", sub1: "en todo el líquido", sub2: "a 100 °C (agua)", col: C.derivative, boil: true },
                    ].map(({ x, title, sub1, sub2, col, boil }, i) => (
                      <g key={title} opacity={beat >= i ? 1 : 0.25}>
                        <text x={x + 80} y={70} textAnchor="middle" fontSize={13} fill={col}>
                          {sub1}
                        </text>
                        <text x={x + 80} y={88} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {sub2}
                        </text>
                        <rect x={x} y={160} width={160} height={76} fill={`${C.curve}30`} />
                        <path d={`M${x},160 q40,-4 80,0 t80,0`} fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <path d={`M${x},104 V236 H${x + 160} V104`} fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
                        {!boil ? (
                          [42, 80, 118].map((dx, k) => (
                            <g key={k}>
                              <path d={`M${x + dx},152 q-6,-14 0,-26 t0,-12`} fill="none" stroke={C.curve} strokeWidth={1.6} strokeLinecap="round" />
                              <circle cx={x + dx} cy={112} r={3} fill={C.curve} />
                            </g>
                          ))
                        ) : (
                          <>
                            {[
                              [28, 224, 4.5],
                              [58, 206, 5.5],
                              [92, 222, 4],
                              [126, 200, 6],
                              [44, 182, 6.5],
                              [80, 174, 5],
                              [114, 178, 6.5],
                            ].map(([dx, cy, r], k) => (
                              <circle key={k} cx={x + dx} cy={cy} r={r} fill="#fffef7" stroke={C.curve} strokeWidth={1.5} />
                            ))}
                            {[48, 82, 116].map((dx, k) => (
                              <path key={k} d={`M${x + dx},150 q6,-14 0,-26 t0,-12`} fill="none" stroke={C.derivative} strokeWidth={1.6} strokeLinecap="round" />
                            ))}
                            <rect x={x + 14} y={242} width={132} height={10} rx={4} fill={`${C.derivative}cc`} />
                            {[34, 58, 82, 106, 130].map((dx, k) => (
                              <path key={k} d={`M${x + dx - 4},262 l4,-10 l4,10 Z`} fill={`${C.derivative}cc`} />
                            ))}
                          </>
                        )}
                        <text x={x + 80} y={286} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                          {title}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const ea = EDGE[`s-${state.a}`]!;
        const eb = EDGE[`g-${state.b}`]!;
        const arrA = curvedArrow(ea.x0, ea.y0, ea.cx, ea.cy, ea.x1, ea.y1, { size: 8, tipBack: 8 });
        const arrB = curvedArrow(eb.x0, eb.y0, eb.cx, eb.cy, eb.x1, eb.y1, { size: 8, tipBack: 8 });
        const nearest = (x: number, y: number, from: Phase): Phase =>
          (Object.keys(NODE) as Phase[])
            .filter((p) => p !== from)
            .reduce((best, p) => (Math.hypot(NODE[p][0] - x, NODE[p][1] - y) < Math.hypot(NODE[best][0] - x, NODE[best][1] - y) ? p : best), from === "s" ? "l" : "s");
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja los cambios</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La flecha naranja sale del sólido y la verde, del gas. Haz que la naranja sea una sublimación y la verde una condensación.</p>
                <p className="nb-caption">Arrastra la punta de cada flecha hasta otro estado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dos flechas entre estados de la materia">
                  <Nodes hi={solved ? ["s", "g", "l"] : undefined} />
                  <g pointerEvents="none">
                    <path d={arrA.arc} fill="none" stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
                    <path d={arrA.head} fill={C.secant} />
                    <path d={arrB.arc} fill="none" stroke={C.tangent} strokeWidth={2.4} strokeLinecap="round" />
                    <path d={arrB.head} fill={C.tangent} />
                    <EdgeLabel edge={ea} color={C.secant} />
                    <EdgeLabel edge={eb} color={C.tangent} />
                  </g>
                  <Agarre x={ea.x1} y={ea.y1} label={`Flecha del sólido hacia ${NAME[state.a]}`}
                    onMove={(x, y) => {
                      const a = nearest(x, y, "s");
                      setState((s) => s.a === a ? s : { ...s, a, checked: false });
                    }}
                    onStep={() => setState((s) => ({ ...s, a: s.a === "g" ? "l" : "g", checked: false }))}>
                    <circle r={12} fill="none" stroke={C.secant} strokeWidth={1.6} strokeDasharray="3 2" />
                  </Agarre>
                  <Agarre x={eb.x1} y={eb.y1} label={`Flecha del gas hacia ${NAME[state.b]}`}
                    onMove={(x, y) => {
                      const b = nearest(x, y, "g");
                      setState((s) => s.b === b ? s : { ...s, b, checked: false });
                    }}
                    onStep={() => setState((s) => ({ ...s, b: s.b === "l" ? "s" : "l", checked: false }))}>
                    <circle r={12} fill="none" stroke={C.tangent} strokeWidth={1.6} strokeDasharray="3 2" />
                  </Agarre>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
