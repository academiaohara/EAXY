"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { HundredSquare } from "../naturales-1eso/shared";

/** Reto: ordenar cinco decimales de menor a mayor. */
export const CARDS = ["2,4", "2,307", "2,37", "2,04", "2,3699"];
const val = (s: string) => Number(s.replace(",", "."));
const SLOT = (k: number) => 64 + k * 88;

type State = { order: number[]; checked: boolean };
const INITIAL: State = { order: [0, 1, 2, 3, 4], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.order) && s.order.length === 5 && [...s.order].sort().join() === "0,1,2,3,4";
  return { order: ok ? (s.order as number[]) : INITIAL.order, checked: s.checked === true };
};

/** Mueve la tarjeta que está en la casilla `from` a la casilla `to`, corriendo las demás. */
export function moveCard(order: number[], from: number, to: number) {
  const next = [...order];
  const [card] = next.splice(from, 1);
  next.splice(to, 0, card!);
  return next;
}

export function checkOrder(order: number[]) {
  const vals = order.map((i) => val(CARDS[i]!));
  const k = vals.findIndex((v, i) => i > 0 && v < vals[i - 1]!);
  if (k < 0) return { ok: true, message: "Conseguido: 2,04 < 2,307 < 2,3699 < 2,37 < 2,4. Se compara cifra a cifra, de izquierda a derecha." };
  const a = CARDS[order[k - 1]!]!,
    b = CARDS[order[k]!]!;
  // Primera cifra decimal en la que se diferencian (todas tienen parte entera 2).
  const da = a.split(",")[1]!.padEnd(4, "0"),
    db = b.split(",")[1]!.padEnd(4, "0");
  const p = [...da].findIndex((d, i) => d !== db[i]);
  const unit = ["décimas", "centésimas", "milésimas", "diezmilésimas"][p]!;
  return { ok: false, message: `${a} está delante de ${b}, pero es mayor: en las ${unit} tiene ${da[p]} y ${b} solo ${db[p]}.` };
}

export default function E10Decimales() {
  const [state, setState] = useNotebookState("n2e-10", INITIAL, validate);
  const result = state.checked ? checkOrder(state.order) : null;

  const pages: NotebookPage[] = [
    {
      title: "El sistema decimal",
      beats: 2,
      tutor: { say: ["Cada unidad se parte en diez del orden siguiente: décimas, centésimas, milésimas…"], doubts: [{ id: "coma", label: "¿Para qué la coma?", message: "Separa la parte entera de la decimal: a la izquierda, unidades enteras; a la derecha, trozos de unidad." }] },
    },
    {
      title: "Clases de decimales",
      beats: 3,
      tutor: {
        say: ["Al dividir, cada cifra sale de un resto. Si el resto llega a 0, el decimal es exacto; si un resto se repite, las cifras se repiten."],
        doubts: [
          { id: "siempre", label: "¿Por qué acaba repitiéndose?", message: "El resto siempre es menor que el divisor: al dividir entre 6 solo puede valer de 0 a 5. Tarde o temprano vuelve uno que ya salió." },
          { id: "pi", label: "¿π es periódico?", message: "No: tiene infinitas cifras sin ningún bloque que se repita. No es exacto ni periódico." },
        ],
      },
    },
    {
      title: "De decimal a fracción",
      beats: 2,
      tutor: { say: ["Un decimal exacto se escribe como fracción con denominador 10, 100, 1 000…"], doubts: [{ id: "simpl", label: "¿Hay que simplificar?", message: "Conviene: 75/100 = 3/4, que es la fracción irreducible." }] },
    },
    {
      title: "Ordenar decimales",
      beats: 2,
      tutor: { say: ["Se comparan cifra a cifra, empezando por la izquierda. Más cifras no significa mayor."], doubts: [{ id: "siguiente", label: "¿Cuál va después de 3,4?", message: "Ninguno: entre dos decimales siempre cabe otro. No existe «el siguiente»." }] },
    },
    {
      title: "Ordenar cinco decimales",
      done: result?.ok === true,
      tutor: { say: ["Arrastra las tarjetas para ordenarlas de menor a mayor."], doubts: [{ id: "pista", label: "Dame una pista", message: "Todas empiezan por 2. Mira las décimas: 4, 3, 3, 0, 3. Si empatan, las centésimas." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-10" title="Números decimales" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de diez en diez">El sistema decimal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una unidad partida en 10 tiras: cada tira es una <strong>décima</strong>, 0,1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada décima, en 10 casillas: <strong>centésimas</strong>, 0,01. Una unidad tiene 100.</p>
                    <Formula tex="0{,}7 = 7 \text{ décimas} = 70 \text{ centésimas}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado unidad con siete décimas">
                    <HundredSquare x={140} y={40} size={240} cells={70} grid={beat >= 1 ? "cells" : "strips"} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          // Cada fila es una división: cada cifra sale de un resto. Si un resto vuelve, vuelven las cifras.
          const rows = [
            { tag: "exacto", div: "3 : 4 =", digits: "0,75", per: "", rest: [3, 2, 0], back: -1 },
            { tag: "periódico puro", div: "1 : 3 =", digits: "0,", per: "333…", rest: [1, 1], back: 0 },
            { tag: "periódico mixto", div: "1 : 6 =", digits: "0,1", per: "666…", rest: [1, 4, 4], back: 1 },
          ];
          const rx = (k: number) => 300 + k * 56;
          return (
            <>
              <PageHeading eyebrow="Explicar · acaba o se repite">Clases de decimales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Exacto:</strong> la división acaba. En 3 : 4 los restos son 3, 2 y 0: al llegar a 0 no salen más cifras.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Periódico puro:</strong> en 1 : 3 el resto 1 vuelve siempre, y con él la cifra 3. El <strong>periodo</strong> empieza justo tras la coma.
                    </p>
                    <Formula tex="1 : 3 = 0{,}\overline{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Periódico mixto:</strong> en 1 : 6 el resto 4 se repite desde la segunda cifra. Antes del periodo queda un 1.
                    </p>
                    <Formula tex="1 : 6 = 0{,}1\overline{6}" />
                    <Note tone="blue">π = 3,14159… no es exacto ni periódico: no sale de dividir dos enteros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres divisiones con sus restos: una acaba en 0 y dos repiten un resto">
                    <defs>
                      <marker id="e10-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
                      </marker>
                      <marker id="e10-arrow-rep" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C.secant} />
                      </marker>
                    </defs>
                    <text x={rx(1)} y={30} textAnchor="middle" fontSize={12} fill={C.muted}>
                      restos
                    </text>
                    {rows.slice(0, beat + 1).map((r, i) => {
                      const y = 82 + i * 96;
                      const last = r.rest.length - 1;
                      const inPeriod = (k: number) => r.back >= 0 && k >= r.back;
                      return (
                        <g key={r.tag} opacity={i === beat ? 1 : 0.4}>
                          <text x={20} y={y - 26} fontSize={13} fill={C.muted}>
                            {r.tag}
                          </text>
                          <text x={20} y={y + 8} fontSize={24} fill={C.ink}>
                            {r.div} {r.digits}
                            <tspan fill={C.secant} fontWeight={700}>
                              {r.per}
                            </tspan>
                          </text>
                          {r.rest.map((v, k) => {
                            const tone = v === 0 ? C.tangent : inPeriod(k) ? C.secant : C.muted;
                            return (
                              <g key={k}>
                                {k > 0 && <line x1={rx(k - 1) + 16} x2={rx(k) - 19} y1={y} y2={y} stroke={C.muted} strokeWidth={1.6} markerEnd="url(#e10-arrow)" />}
                                <circle cx={rx(k)} cy={y} r={15} fill="#fffef7" stroke={tone} strokeWidth={2} />
                                <text x={rx(k)} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={tone === C.muted ? C.ink : tone}>
                                  {v}
                                </text>
                              </g>
                            );
                          })}
                          {r.back >= 0 ? (
                            <path
                              d={`M${rx(last) - 6},${y - 15} Q${(rx(r.back) + rx(last)) / 2},${y - 52} ${rx(r.back) + 6},${y - 15}`}
                              fill="none"
                              stroke={C.secant}
                              strokeWidth={2}
                              markerEnd="url(#e10-arrow-rep)"
                            />
                          ) : (
                            <text x={rx(last) + 24} y={y + 5} fontSize={13} fill={C.tangent}>
                              fin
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
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar casillas">De decimal a fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>0,75 son 75 centésimas: 75 casillas de las 100.</p>
                    <Formula tex="0{,}75 = \dfrac{75}{100}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las mismas 75 casillas, juntas en bloques de 25, llenan tres de los cuatro cuartos del cuadrado.</p>
                    <Formula tex="\dfrac{75}{100} = \dfrac{3}{4}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat >= 1 ? "Setenta y cinco centésimas agrupadas en tres cuartos" : "Setenta y cinco centésimas"}>
                    <HundredSquare x={140} y={40} size={240} cells={beat >= 1 ? 0 : 75} />
                    {beat >= 1 && (
                      <>
                        {[
                          [140, 40],
                          [140, 160],
                          [260, 40],
                        ].map(([qx, qy]) => (
                          <rect key={`${qx}-${qy}`} x={qx} y={qy} width={120} height={120} fill={`${C.curve}55`} />
                        ))}
                        <line x1={140} x2={380} y1={160} y2={160} stroke={C.secant} strokeWidth={2.4} />
                        <line x1={260} x2={260} y1={40} y2={280} stroke={C.secant} strokeWidth={2.4} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3) {
          const x0 = 40,
            w = 400;
          return (
            <>
              <PageHeading eyebrow="Explicar · cifra a cifra">Ordenar decimales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3,4 y 3,45: la misma parte entera y las mismas décimas. 3,4 = 3,40, que tiene menos centésimas.</p>
                    <Formula tex="3{,}4 < 3{,}405 < 3{,}45" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al ampliar el tramo de 3,4 a 3,5 se ven las centésimas: 3,405 cae entre 3,40 y 3,41. En la recta, el de más a la izquierda es el menor.</p>
                    <Note tone="green">Entre dos decimales siempre hay otro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta ampliada entre 3,4 y 3,5">
                    <line x1={x0} x2={x0 + w} y1={90} y2={90} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 11 }, (_, i) => (
                      <g key={i}>
                        <line x1={x0 + (i * w) / 10} x2={x0 + (i * w) / 10} y1={84} y2={96} stroke={C.ink} />
                        {i % 2 === 0 && (
                          <text x={x0 + (i * w) / 10} y={114} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {i === 0 ? "3" : i === 10 ? "4" : `3,${i}`}
                          </text>
                        )}
                      </g>
                    ))}
                    <rect x={x0 + (4 * w) / 10} y={80} width={w / 10} height={20} fill={`${C.secant}44`} />
                    {beat >= 1 && (
                      <>
                        <line x1={x0 + (4 * w) / 10} y1={100} x2={x0} y2={170} stroke={C.muted} strokeDasharray="4 3" />
                        <line x1={x0 + (5 * w) / 10} y1={100} x2={x0 + w} y2={170} stroke={C.muted} strokeDasharray="4 3" />
                        <line x1={x0} x2={x0 + w} y1={240} y2={240} stroke={C.ink} strokeWidth={1.6} />
                        {Array.from({ length: 11 }, (_, i) => (
                          <g key={i}>
                            <line x1={x0 + (i * w) / 10} x2={x0 + (i * w) / 10} y1={234} y2={246} stroke={C.ink} />
                            <text x={x0 + (i * w) / 10} y={264} textAnchor="middle" fontSize={11} fill={C.muted}>
                              {i === 10 ? "3,5" : `3,4${i}`}
                            </text>
                          </g>
                        ))}
                        {[
                          { v: 0, t: "3,4", c: C.curve, dy: 0 },
                          { v: 0.5, t: "3,405", c: C.secant, dy: 18 },
                          { v: 5, t: "3,45", c: C.point, dy: 0 },
                        ].map((p) => (
                          <g key={p.t}>
                            <circle cx={x0 + (p.v * w) / 10} cy={240} r={6} fill={p.c} />
                            <text x={x0 + (p.v * w) / 10 + (p.v === 0.5 ? 6 : 0)} y={220 - p.dy} textAnchor={p.v === 0.5 ? "start" : "middle"} fontSize={13} fill={p.c}>
                              {p.t}
                            </text>
                          </g>
                        ))}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ordenar cinco decimales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra las tarjetas para ordenarlas de menor a mayor, de izquierda a derecha.</p>
                <p className="nb-caption">Arrastra el punto de debajo de cada tarjeta a otra casilla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinco tarjetas con decimales">
                  <text x={SLOT(0)} y={90} textAnchor="middle" fontSize={13} fill={C.muted}>
                    menor
                  </text>
                  <text x={SLOT(4)} y={90} textAnchor="middle" fontSize={13} fill={C.muted}>
                    mayor
                  </text>
                  {CARDS.map((_, card) => {
                    // Orden fijo en el DOM: si los nodos se reordenan, el navegador suelta el arrastre.
                    const k = state.order.indexOf(card);
                    const color = solved ? C.tangent : C.curve;
                    return (
                      <g key={card}>
                        <rect x={SLOT(k) - 40} y={110} width={80} height={60} rx={8} fill={`${color}22`} stroke={color} strokeWidth={2} pointerEvents="none" />
                        <text x={SLOT(k)} y={147} textAnchor="middle" fontSize={19} fill={C.ink} pointerEvents="none">
                          {CARDS[card]}
                        </text>
                        <DraggablePoint
                          x={SLOT(k)}
                          y={200}
                          label={`Tarjeta ${CARDS[card]}`}
                          color={solved ? C.tangent : C.point}
                          step={88}
                          onMove={(mx) => {
                            const to = Math.max(0, Math.min(4, Math.round((mx - SLOT(0)) / 88)));
                            setState((s) => {
                              const from = s.order.indexOf(card);
                              return from === to ? s : { order: moveCard(s.order, from, to), checked: false };
                            });
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
