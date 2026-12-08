"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 4. Los cambios de estado. */

type Phase = "s" | "l" | "g";
const NODE: Record<Phase, [number, number]> = { s: [90, 250], l: [390, 250], g: [240, 80] };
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

/** Punto de una flecha entre dos estados, recortada para no tapar los rótulos. */
function arrowEnds(from: Phase, to: Phase, bend = 0) {
  const [x1, y1] = NODE[from];
  const [x2, y2] = NODE[to];
  const dx = x2 - x1,
    dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len,
    uy = dy / len;
  const sx = x1 + ux * 52,
    sy = y1 + uy * 30;
  const ex = x2 - ux * 52,
    ey = y2 - uy * 30;
  const mx = (sx + ex) / 2 - uy * bend,
    my = (sy + ey) / 2 + ux * bend;
  return { d: `M${sx},${sy} Q${mx},${my} ${ex},${ey}`, mx, my, ex, ey };
}

function Nodes({ hi }: { hi?: Phase[] }) {
  return (
    <>
      {(Object.keys(NODE) as Phase[]).map((p) => (
        <g key={p}>
          <rect x={NODE[p][0] - 50} y={NODE[p][1] - 22} width={100} height={44} rx={22} fill={hi?.includes(p) ? `${C.curve}22` : "#fffef7"} stroke={C.curve} strokeWidth={2} />
          <text x={NODE[p][0]} y={NODE[p][1] + 6} textAnchor="middle" fontSize={16} fill={C.curve}>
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
    <Notebook lessonId="fq2-09" title="Los cambios de estado" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1) {
          const shown = page === 0 ? (beat === 0 ? 2 : beat === 1 ? 4 : 6) : 6;
          const order = [0, 3, 1, 4, 2, 5];
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · de un estado a otro" : "Explicar · energía que entra o sale"}>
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
                    <defs>
                      {[
                        ["fq2-09-n", C.muted],
                        ["fq2-09-a", C.derivative],
                        ["fq2-09-d", C.curve],
                      ].map(([id, col]) => (
                        <marker key={id} id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M0 0 L10 5 L0 10 z" fill={col} />
                        </marker>
                      ))}
                    </defs>
                    <Nodes />
                    {order.slice(0, shown).map((idx) => {
                      const [from, to, name, absorbs] = CHANGES[idx]!;
                      const e = arrowEnds(from, to, 26);
                      const col = page === 0 ? C.muted : absorbs ? C.derivative : C.curve;
                      const on = page === 0 || (absorbs ? beat >= 0 : beat >= 1);
                      return (
                        <g key={name} opacity={on ? 1 : 0.2}>
                          <path d={e.d} fill="none" stroke={col} strokeWidth={2} markerEnd={`url(#fq2-09-${page === 0 ? "n" : absorbs ? "a" : "d"})`} />
                          <text x={e.mx} y={e.my + 4} textAnchor="middle" fontSize={12} fill={col}>
                            {name}
                          </text>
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
              <PageHeading eyebrow="Explicar · dos formas de pasar a gas">Evaporación y ebullición</PageHeading>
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
                    {[0, 1].map((i) => {
                      const x = 50 + i * 220;
                      return (
                        <g key={i} opacity={beat >= i ? 1 : 0.25}>
                          <rect x={x} y={170} width={160} height={80} fill={`${C.curve}44`} />
                          <path d={`M${x},110 V250 H${x + 160} V110`} fill="none" stroke={C.ink} strokeWidth={2} />
                          {i === 0
                            ? [0, 1, 2].map((k) => <circle key={k} cx={x + 40 + k * 40} cy={150 - k * 8} r={4} fill={C.curve} />)
                            : [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + 24 + k * 28} cy={240 - ((k * 23) % 60)} r={6} fill="#fffef7" stroke={C.curve} />)}
                          {i === 1 && <rect x={x + 10} y={258} width={140} height={10} rx={3} fill={C.derivative} />}
                          <text x={x + 80} y={295} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {i === 0 ? "evaporación" : "ebullición"}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const ea = arrowEnds("s", state.a, 26);
        const eb = arrowEnds("g", state.b, 26);
        const nearest = (x: number, y: number, from: Phase): Phase =>
          (Object.keys(NODE) as Phase[])
            .filter((p) => p !== from)
            .reduce((best, p) => (Math.hypot(NODE[p][0] - x, NODE[p][1] - y) < Math.hypot(NODE[best][0] - x, NODE[best][1] - y) ? p : best), from === "s" ? "l" : "s");
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja los cambios</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La flecha naranja sale del sólido y la verde, del gas. Haz que la naranja sea una sublimación y la verde una condensación.</p>
                <p className="nb-caption">Arrastra la punta de cada flecha hasta otro estado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos flechas entre estados de la materia">
                  <Nodes hi={solved ? ["s", "g", "l"] : undefined} />
                  <path d={ea.d} fill="none" stroke={C.secant} strokeWidth={2.6} />
                  <path d={eb.d} fill="none" stroke={C.tangent} strokeWidth={2.6} />
                  <text x={ea.mx} y={ea.my - 8} textAnchor="middle" fontSize={12} fill={C.secant}>
                    {changeName("s", state.a)}
                  </text>
                  <text x={eb.mx} y={eb.my - 8} textAnchor="middle" fontSize={12} fill={C.tangent}>
                    {changeName("g", state.b)}
                  </text>
                  <DraggablePoint
                    x={ea.ex}
                    y={ea.ey}
                    label={`Punta de la flecha que sale del sólido, en ${NAME[state.a]}`}
                    color={C.secant}
                    step={80}
                    onMove={(mx, my) => {
                      const p = nearest(mx, my, "s");
                      setState((s) => (s.a === p ? s : { ...s, a: p, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={eb.ex}
                    y={eb.ey}
                    label={`Punta de la flecha que sale del gas, en ${NAME[state.b]}`}
                    color={C.tangent}
                    step={80}
                    onMove={(mx, my) => {
                      const p = nearest(mx, my, "g");
                      setState((s) => (s.b === p ? s : { ...s, b: p, checked: false }));
                    }}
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
