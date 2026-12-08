"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { fr, FracText, show } from "./frac";

/* ---------- Piezas de dibujo: barras (cintas) y fichas ---------- */

/** Barra horizontal con `parts` trozos iguales marcados (0 o 1 = sin cortes). */
function Strip({ x, y, w, h = 30, color, parts = 0, dashed = false }: { x: number; y: number; w: number; h?: number; color: string; parts?: number; dashed?: boolean }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill={`${color}2e`} stroke={color} strokeWidth={1.8} strokeDasharray={dashed ? "5 3" : undefined} />
      {parts > 1 &&
        Array.from({ length: parts - 1 }, (_, k) => (
          <line key={k} x1={x + ((k + 1) * w) / parts} y1={y} x2={x + ((k + 1) * w) / parts} y2={y + h} stroke={color} strokeWidth={1} strokeDasharray="3 2" />
        ))}
    </g>
  );
}

/** Rótulo a la izquierda de una fila. */
function RowLabel({ x, y, children, color = C.ink }: { x: number; y: number; children: React.ReactNode; color?: string }) {
  return (
    <text x={x} y={y} textAnchor="end" fontSize={14} fontWeight={600} fill={color} pointerEvents="none">
      {children}
    </text>
  );
}

const X_TILE = 60;
const UNIT = 26;

function XTile({ x, y, color = C.curve, opacity = 1, dashed = false }: { x: number; y: number; color?: string; opacity?: number; dashed?: boolean }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <rect x={x} y={y} width={X_TILE} height={UNIT} rx={3} fill={`${color}30`} stroke={color} strokeWidth={1.7} strokeDasharray={dashed ? "5 3" : undefined} />
      <text x={x + X_TILE / 2} y={y + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
        x
      </text>
    </g>
  );
}

function UnitTile({ x, y, color = C.secant, opacity = 1 }: { x: number; y: number; color?: string; opacity?: number }) {
  return <rect x={x} y={y} width={UNIT} height={UNIT} rx={3} fill={`${color}40`} stroke={color} strokeWidth={1.6} opacity={opacity} pointerEvents="none" />;
}

/* ---------- Reto: x/4 + x/6 = 5 ---------- */

type State = { m: number; x: number; checked: boolean };
const MAX_M = 12;
const MAX_X = 16;
const INITIAL: State = { m: 1, x: 8, checked: false };

/** Acepta también el estado antiguo (m de 1 a 12 y x de 0 a 8). */
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, 1, MAX_M)),
    x: Math.round(num(s.x, INITIAL.x, 1, MAX_X)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto x/4 + x/6 = 5.
 * La barra x se parte en m trozos iguales: x/4 y x/6 son trozos enteros solo si m es
 * múltiplo de 4 y de 6, es decir, m = m.c.m.(4, 6) = 12. Entonces x/4 + x/6 son
 * 3 + 2 = 5 trozos de x/12, que deben medir 5: x = 12.
 */
export function checkDenominators(m: number, x: number) {
  const ok4 = m % 4 === 0;
  const ok6 = m % 6 === 0;
  if (!ok4 && !ok6) {
    return {
      ok: false,
      message: `Con ${es(m)} ${m === 1 ? "trozo" : "trozos"}, ni x/4 ni x/6 son un número entero de trozos: el número de trozos tiene que ser múltiplo de 4 y de 6.`,
    };
  }
  if (!ok4) {
    return {
      ok: false,
      message: `Con ${es(m)} trozos, x/6 son ${es(m / 6)} trozos, pero x/4 no cae en un corte: ${es(m)} no es múltiplo de 4.`,
    };
  }
  if (!ok6) {
    return {
      ok: false,
      message: `Con ${es(m)} trozos, x/4 son ${es(m / 4)} trozos, pero x/6 no cae en un corte: ${es(m)} no es múltiplo de 6.`,
    };
  }
  if (x !== 12) {
    return {
      ok: false,
      message: `Bien partida: x/4 + x/6 son 3 + 2 = 5 trozos de x/12 y tienen que medir 5, así que cada trozo debe medir 1, como una casilla. Ahora cada trozo mide ${show(fr(x, 12))}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: m.c.m.(4, 6) = 12. Al multiplicar por 12 queda 3x + 2x = 60, así que 5x = 60 y x = 12.",
  };
}

const RX0 = 90;
const RU = 22;

export default function E35EcuacionesDenominadores() {
  const [state, setState] = useNotebookState("n2e-35", INITIAL, validate);
  const result = state.checked ? checkDenominators(state.m, state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar por el m.c.m.",
      beats: 3,
      tutor: {
        say: ["Multiplica los dos miembros por el m.c.m. de todos los denominadores: la ecuación queda sin fracciones."],
        doubts: [
          {
            id: "mcm",
            label: "¿Por qué justamente el m.c.m.?",
            message: "Es el menor número de trozos iguales en el que todas las fracciones son trozos enteros. Otro múltiplo común también sirve, pero da números más grandes.",
          },
        ],
      },
    },
    {
      title: "Multiplicar todos los términos",
      beats: 4,
      tutor: {
        say: ["Los términos sin denominador también se multiplican por el m.c.m."],
        doubts: [
          {
            id: "enteros",
            label: "¿Por qué el 5 pasa a ser 30?",
            message: "Porque 5 = 5/1: al multiplicar por 6 queda 6 · 5 = 30. Si no, los dos miembros dejan de ser iguales.",
          },
        ],
      },
    },
    {
      title: "Numeradores con varios términos",
      beats: 3,
      tutor: {
        say: ["La raya de fracción agrupa todo el numerador: al multiplicar, va entre paréntesis."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Qué pasa si olvido el paréntesis?",
            message: "Multiplicarías solo el primer término del numerador (3x + 1 en lugar de 3x + 3) y la solución cambiaría.",
          },
        ],
      },
    },
    {
      title: "Reto: quita denominadores",
      done: solved,
      tutor: {
        say: ["Arrastra el primer corte para partir la barra x en trozos iguales y el extremo de la barra para darle su longitud."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x/4 y x/6 son trozos enteros si el número de trozos es múltiplo de 4 y de 6. Entonces cuenta cuántos trozos suman x/4 + x/6.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="n2e-35" title="Ecuaciones con denominadores" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          // x = 2 a escala 150 px por unidad: x mide 300 px y cada doceavo 25 px.
          const X0 = 100;
          return (
            <>
              <PageHeading eyebrow="Explicar · trozos iguales">Multiplicar por el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para quitar los denominadores se multiplican <strong>los dos miembros</strong> por el m.c.m. de todos ellos.
                  </p>
                  <Formula tex="\dfrac{x}{3} + \dfrac{x}{4} = \dfrac{7}{6}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{m.c.m.}(3, 4, 6) = 12 \;\Rightarrow\; 12 \cdot \dfrac{x}{3} + 12 \cdot \dfrac{x}{4} = 12 \cdot \dfrac{7}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4x + 3x = 14 \;\Rightarrow\; 7x = 14 \;\Rightarrow\; x = 2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra x partida en doceavos: x/3 son 4 trozos y x/4 son 3">
                    <RowLabel x={X0 - 12} y={72} color={C.ink}>
                      x
                    </RowLabel>
                    <Strip x={X0} y={52} w={300} color={C.ink} parts={beat >= 1 ? 12 : 0} />

                    <Strip x={X0} y={124} w={100} color={C.curve} parts={beat >= 1 ? 4 : 0} />
                    <Strip x={X0 + 100} y={124} w={75} color={C.point} parts={beat >= 1 ? 3 : 0} />
                    <text x={X0 + 50} y={176} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      x/3
                    </text>
                    <text x={X0 + 137.5} y={176} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      x/4
                    </text>

                    <FracText x={X0 - 22} y={226} n={7} d={6} size={15} color={C.secant} />
                    <Strip x={X0} y={208} w={175} color={C.secant} parts={beat >= 2 ? 7 : 0} />

                    {beat >= 2 && (
                      <line x1={X0 + 175} y1={114} x2={X0 + 175} y2={250} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
                    )}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "x/3 y x/4 son trozos de x de distinto tamaño."
                      : beat === 1
                        ? "En 12 trozos iguales, x/3 son 4 trozos y x/4 son 3: al multiplicar por 12 quedan 4x y 3x."
                        : "Los 7 trozos miden 7/6: multiplicados por 12, 7x = 14."}
                  </p>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          // x = 6 a escala 12 px por unidad: cada x mide 72 px.
          const X0 = 100;
          const U = 12;
          return (
            <>
              <PageHeading eyebrow="Explicar · también los enteros">Multiplicar todos los términos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Hay que multiplicar <strong>todos</strong> los términos, también los números que no llevan denominador.
                  </p>
                  <Formula tex="\dfrac{x}{2} + \dfrac{x}{3} = 5" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">Si solo se multiplican las fracciones: 3x + 2x = 5. Error.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="6 \cdot \dfrac{x}{2} + 6 \cdot \dfrac{x}{3} = 6 \cdot 5 \;\Rightarrow\; 3x + 2x = 30" />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex="5x = 30 \;\Rightarrow\; x = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los dos miembros de x/2 + x/3 = 5 antes y después de multiplicar por 6">
                    <RowLabel x={X0 - 10} y={58}>
                      x/2 + x/3
                    </RowLabel>
                    <Strip x={X0} y={38} w={3 * U} h={28} color={C.curve} />
                    <Strip x={X0 + 3 * U} y={38} w={2 * U} h={28} color={C.point} />
                    <RowLabel x={X0 - 10} y={100}>
                      5
                    </RowLabel>
                    <Strip x={X0} y={80} w={5 * U} h={28} color={C.secant} parts={5} />

                    {beat >= 1 && (
                      <>
                        <text x={X0} y={140} fontSize={14} fontWeight={700} fill={C.tangent} pointerEvents="none">
                          × 6
                        </text>
                        <RowLabel x={X0 - 10} y={180}>
                          3x + 2x
                        </RowLabel>
                        {Array.from({ length: 5 }, (_, i) => (
                          <Strip key={i} x={X0 + i * 6 * U} y={160} w={6 * U} h={28} color={i < 3 ? C.curve : C.point} parts={beat >= 3 ? 6 : 0} />
                        ))}
                        {beat === 1 ? (
                          <>
                            <RowLabel x={X0 - 10} y={224} color={C.derivative}>
                              5
                            </RowLabel>
                            <Strip x={X0} y={204} w={5 * U} h={28} color={C.derivative} dashed />
                          </>
                        ) : (
                          <>
                            <RowLabel x={X0 - 10} y={224}>
                              30
                            </RowLabel>
                            <Strip x={X0} y={204} w={30 * U} h={28} color={C.secant} parts={30} />
                          </>
                        )}
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Los dos miembros miden lo mismo."
                      : beat === 1
                        ? "Si el 5 no se multiplica, el segundo miembro se queda corto."
                        : beat === 2
                          ? "Con el 5 multiplicado por 6, los dos miembros vuelven a medir lo mismo."
                          : "Cada x ocupa 6 unidades: x = 6."}
                  </p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const X0 = 112;
          const groupX = (g: number) => X0 + g * 112;
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis en el numerador">Numeradores con varios términos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La raya de fracción agrupa todo el numerador. Al multiplicar por el m.c.m., el numerador va entre paréntesis.</p>
                  <Formula tex="\dfrac{x + 1}{2} - \dfrac{x}{3} = 1 \quad (\times 6)" />
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3(x + 1) - 2x = 6" />
                    <Note tone="red">3(x + 1), nunca 3x + 1: el 3 multiplica también al 1.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x + 3 - 2x = 6 \;\Rightarrow\; x + 3 = 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 6 - 3 = 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas: tres grupos de x + 1, menos dos x, igual a seis unidades">
                    <RowLabel x={X0 - 14} y={66} color={C.curve}>
                      3(x + 1)
                    </RowLabel>
                    {[0, 1, 2].map((g) => (
                      <g key={g}>
                        <rect x={groupX(g) - 4} y={40} width={102} height={40} rx={8} fill="none" stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 3" pointerEvents="none" />
                        <XTile x={groupX(g)} y={47} opacity={beat >= 1 && g < 2 ? 0.2 : 1} color={beat >= 2 && g === 2 ? C.tangent : C.curve} />
                        <UnitTile x={groupX(g) + 66} y={47} opacity={beat >= 2 ? 0.2 : 1} />
                      </g>
                    ))}

                    <RowLabel x={X0 - 14} y={146} color={C.derivative}>
                      − 2x
                    </RowLabel>
                    {[0, 1].map((g) => (
                      <XTile key={g} x={groupX(g)} y={127} color={C.derivative} dashed opacity={beat >= 1 ? 0.2 : 1} />
                    ))}

                    <RowLabel x={X0 - 14} y={226}>
                      = 6
                    </RowLabel>
                    {Array.from({ length: 6 }, (_, i) => (
                      <UnitTile key={i} x={X0 + i * 32} y={207} opacity={beat >= 2 && i < 3 ? 0.2 : 1} color={beat >= 2 && i >= 3 ? C.tangent : C.secant} />
                    ))}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Tres grupos de (x + 1): tres x y tres unidades."
                      : beat === 1
                        ? "Cada −x anula una x: queda x + 3 = 6."
                        : "Se quitan 3 unidades de cada miembro: x = 3."}
                  </p>
                </div>
              </div>
            </>
          );
        }

        const { m, x } = state;
        const barW = x * RU;
        const cutX = RX0 + barW / m;
        const barColor = solved ? C.tangent : C.ink;
        const cuts = Array.from({ length: m - 1 }, (_, k) => RX0 + ((k + 1) * barW) / m);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Quita denominadores</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el <strong>primer corte</strong> para partir la barra <strong>x</strong> en trozos iguales en los que x/4 y x/6 sean trozos enteros.
                </p>
                <Formula tex="\dfrac{x}{4} + \dfrac{x}{6} = 5" />
                <p>
                  Después arrastra el <strong>extremo</strong> de la barra para darle a x la longitud que cumple la ecuación. Las cinco casillas de abajo miden 5.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: partir la barra x en trozos iguales y darle longitud para que x/4 + x/6 = 5">
                  {cuts.map((px, k) => (
                    <line key={k} x1={px} y1={90} x2={px} y2={212} stroke={C.muted} strokeWidth={0.8} strokeDasharray="2 4" pointerEvents="none" />
                  ))}

                  <RowLabel x={RX0 - 12} y={80} color={barColor}>
                    x
                  </RowLabel>
                  <Strip x={RX0} y={58} w={barW} h={32} color={barColor} parts={m} />
                  <line x1={cutX} y1={90} x2={cutX} y2={100} stroke={C.point} strokeWidth={1.5} pointerEvents="none" />

                  <RowLabel x={RX0 - 12} y={152} color={C.curve}>
                    x/4
                  </RowLabel>
                  <Strip x={RX0} y={134} w={barW / 4} h={26} color={C.curve} />
                  <RowLabel x={RX0 - 12} y={198} color={C.point}>
                    x/6
                  </RowLabel>
                  <Strip x={RX0} y={180} w={barW / 6} h={26} color={C.point} />

                  <RowLabel x={RX0 - 12} y={266} color={C.secant}>
                    5
                  </RowLabel>
                  <Strip x={RX0} y={246} w={5 * RU} h={30} color={C.secant} parts={5} />

                  <DraggablePoint
                    x={cutX}
                    y={108}
                    label="Primer corte de la barra"
                    color={C.point}
                    step={RU / 2}
                    onMove={(px) => {
                      const w = Math.max(1, px - RX0);
                      const next = Math.max(1, Math.min(MAX_M, Math.round(barW / w)));
                      setState((s) => ({ ...s, m: next, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={RX0 + barW}
                    y={74}
                    label="Extremo de la barra x"
                    color={barColor}
                    step={RU}
                    onMove={(px) => {
                      const next = Math.max(1, Math.min(MAX_X, Math.round((px - RX0) / RU)));
                      setState((s) => ({ ...s, x: next, checked: false }));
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
