"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const TILES = 50;

type State = { side: number; checked: boolean };
const INITIAL: State = { side: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { side: Math.round(num(s.side, 3, 1, 8)), checked: s.checked === true };
};

/** Raíz entera y resto: el mayor r con r² ≤ n, y lo que sobra. */
export function integerRoot(n: number) {
  const r = Math.floor(Math.sqrt(n));
  return { root: r, rest: n - r * r };
}

/** Reto: el mayor cuadrado que se puede formar con 50 baldosas (7 · 7 = 49, sobra 1). */
export function checkSquare(side: number) {
  const used = side * side;
  if (side === 7)
    return {
      ok: true,
      message: "Conseguido: 50 = 7² + 1. La raíz entera de 50 es 7 y el resto, 1.",
    };
  if (used > TILES)
    return { ok: false, message: `Un cuadrado de lado ${side} necesita ${used} baldosas y solo hay ${TILES}.` };
  return {
    ok: false,
    message: `Sobran ${TILES - used} baldosas: todavía se puede hacer un cuadrado más grande.`,
  };
}

/** Cuadrado de n × n baldosas con su esquina superior izquierda en (x, y). */
function TileSquare({ x, y, n, u, color = C.curve }: { x: number; y: number; n: number; u: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: n * n }, (_, k) => (
        <rect key={k} x={x + (k % n) * u} y={y + Math.floor(k / n) * u} width={u} height={u} fill={`${color}26`} stroke={color} strokeWidth={1} />
      ))}
    </g>
  );
}

/** Baldosas sueltas en filas de `per`. */
function Loose({ x, y, count, u, per = 5 }: { x: number; y: number; count: number; u: number; per?: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, k) => (
        <rect
          key={k}
          x={x + (k % per) * (u + 3)}
          y={y + Math.floor(k / per) * (u + 3)}
          width={u}
          height={u}
          rx={2}
          fill={`${C.secant}33`}
          stroke={C.secant}
        />
      ))}
    </g>
  );
}

export default function N06RaizCuadrada() {
  const [state, setState] = useNotebookState("n1e-06", INITIAL, validate);
  const result = state.checked ? checkSquare(state.side) : null;

  const pages: NotebookPage[] = [
    {
      title: "Deshacer el cuadrado",
      beats: 3,
      tutor: {
        say: ["La raíz cuadrada responde a la pregunta inversa: si el área es 25, ¿cuánto mide el lado?"],
        doubts: [
          {
            id: "nombres",
            label: "¿Cómo se llaman las partes?",
            message: "√ es el signo radical y el número de dentro, el radicando.",
          },
          {
            id: "mitad",
            label: "¿No es dividir entre 2?",
            message: "No: 25 : 2 no da 5. Se busca el número que multiplicado por sí mismo da 25.",
          },
        ],
      },
    },
    {
      title: "Cuadrados perfectos",
      beats: 2,
      tutor: {
        say: ["Los números que forman un cuadrado completo son cuadrados perfectos. Su raíz es exacta."],
        doubts: [
          {
            id: "lista",
            label: "¿Hay que saberlos?",
            message: "Conviene saber los cuadrados hasta 15² = 225: ahorran mucho tanteo.",
          },
        ],
      },
    },
    {
      title: "Raíz entera y resto",
      beats: 3,
      tutor: {
        say: ["Si las baldosas no forman un cuadrado completo, se hace el mayor posible. Lo que sobra es el resto."],
        doubts: [
          {
            id: "redondeo",
            label: "¿Es redondear la raíz?",
            message: "No: es el mayor cuadrado que no se pasa, aunque el siguiente quede más cerca.",
          },
          {
            id: "control",
            label: "¿Cómo sé que no me he quedado corto?",
            message: "El resto tiene que ser menor que 2 · raíz + 1.",
            detail: ["Con raíz 5, el resto no llega a 11: con 11 baldosas más ya se formaría el cuadrado de 6."],
          },
        ],
      },
    },
    {
      title: "Reto: el mayor cuadrado",
      done: result?.ok === true,
      tutor: {
        say: ["Con 50 baldosas, forma el cuadrado más grande que puedas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca los dos cuadrados perfectos que rodean a 50.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-06"
      title="Raíz cuadrada"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la operación inversa">Deshacer el cuadrado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un suelo cuadrado está hecho con 25 baldosas. ¿Cuántas hay en cada lado?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Elevar al cuadrado va del lado al área: 5² = 25.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La raíz cuadrada va al revés, del área al lado:</p>
                    <Formula tex="\sqrt{25} = 5 \quad\text{porque}\quad 5^2 = 25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La raíz cuadrada deshace el cuadrado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de 5 por 5 baldosas">
                    <TileSquare x={140} y={40} n={5} u={44} />
                    {beat >= 1 && (
                      <>
                        <path d="M140,28 H360" stroke={C.secant} strokeWidth={2.4} />
                        <text x={250} y={20} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.secant}>
                          lado = 5
                        </text>
                      </>
                    )}
                    <text x={250} y={300} textAnchor="middle" fontSize={17} fill={C.curve}>
                      área = 25
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · raíces exactas">Cuadrados perfectos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1, 4, 9, 16, 25, 36… se pueden colocar formando un cuadrado completo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Son los cuadrados perfectos. Cada uno es n · n.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\sqrt{1}=1,\quad \sqrt{4}=2,\quad \sqrt{9}=3" />
                    <Formula tex="\sqrt{16}=4,\quad \sqrt{25}=5,\quad \sqrt{36}=6" />
                    <Note tone="green">Solo los cuadrados perfectos tienen raíz exacta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrados de lado 1 a 6">
                    {[1, 2, 3, 4, 5, 6].map((n, i) => {
                      const u = 15;
                      const x = 14 + [0, 1, 3, 6, 10, 15][i]! * u + i * 10;
                      return (
                        <g key={n}>
                          <TileSquare x={x} y={220 - n * u} n={n} u={u} />
                          <text x={x + (n * u) / 2} y={246} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                            {n * n}
                          </text>
                          {beat >= 1 && (
                            <text x={x + (n * u) / 2} y={270} textAnchor="middle" fontSize={13} fill={C.secant}>
                              {`${n}²`}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const { root, rest } = integerRoot(30);
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando no sale exacta">Raíz entera y resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con 30 baldosas no se forma un cuadrado completo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>25 = 5² cabe; 36 = 6² ya se pasa. El mayor cuadrado tiene lado 5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sobran 30 − 25 = 5 baldosas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={`30 = ${root}^2 + ${rest}`} />
                    <p>
                      La <strong>raíz entera</strong> de 30 es {root} y el <strong>resto</strong>, {rest}.
                    </p>
                    <Note tone="green">El resto siempre es menor que 2 · raíz + 1. Si llega, la raíz entera es una más.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="30 baldosas: un cuadrado de 5 por 5 y 5 sueltas">
                    <TileSquare x={50} y={50} n={5} u={40} />
                    {beat === 0 && (
                      <rect x={50} y={50} width={240} height={240} fill="none" stroke={C.derivative} strokeDasharray="6 5" strokeWidth={1.6} />
                    )}
                    {beat === 0 && (
                      <text x={296} y={300} fontSize={14} fill={C.derivative}>
                        6 · 6 = 36: no llega
                      </text>
                    )}
                    {beat >= 1 && <Loose x={330} y={50} count={5} u={26} per={2} />}
                    {beat >= 1 && (
                      <text x={358} y={160} textAnchor="middle" fontSize={15} fill={C.secant}>
                        sobran 5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const n = state.side;
        const u = 30;
        const x0 = 20,
          y0 = 20;
        const fits = Math.min(n * n, TILES);
        const left = TILES - fits;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El mayor cuadrado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Hay 50 baldosas. Arrastra la esquina E para formar el mayor cuadrado completo posible.
                </p>
                <p className="nb-caption">A la derecha, las baldosas que sobran.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
                {solved && <Formula tex="50 = 7^2 + 1" />}
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: el mayor cuadrado con 50 baldosas">
                  {Array.from({ length: n * n }, (_, k) => {
                    const placed = k < fits;
                    return (
                      <rect
                        key={k}
                        x={x0 + (k % n) * u}
                        y={y0 + Math.floor(k / n) * u}
                        width={u}
                        height={u}
                        fill={placed ? (solved ? `${C.tangent}33` : `${C.curve}26`) : "none"}
                        stroke={placed ? (solved ? C.tangent : C.curve) : C.derivative}
                        strokeDasharray={placed ? undefined : "3 3"}
                      />
                    );
                  })}
                  <Loose x={x0 + 8 * u + 24} y={y0} count={left} u={14} per={8} />
                  <text x={x0 + (n * u) / 2} y={y0 + n * u + 22} textAnchor="middle" fontSize={14} fill={C.muted}>
                    lado {n}
                  </text>
                  <DraggablePoint
                    x={x0 + n * u}
                    y={y0 + n * u}
                    label="E"
                    color={C.point}
                    step={u}
                    onMove={(px, py) => {
                      const curX = x0 + n * u;
                      const curY = y0 + n * u;
                      const dx = px - curX;
                      const dy = py - curY;
                      const raw =
                        Math.abs(dy) < 0.5 && Math.abs(dx) > 0
                          ? (px - x0) / u
                          : Math.abs(dx) < 0.5 && Math.abs(dy) > 0
                            ? (py - y0) / u
                            : Math.max(px - x0, py - y0) / u;
                      const next = Math.round(raw);
                      setState((s) => ({ ...s, side: Math.max(1, Math.min(8, next)), checked: false }));
                    }}
                  />
                  <text x={x0 + n * u + 16} y={y0 + n * u + 20} fontSize={15} fontWeight={600} fill={C.point} pointerEvents="none">
                    E
                  </text>
                </svg>
                <p className="nb-caption">Rojo discontinuo: huecos que no se pueden llenar.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
