"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { checkBancos } from "./comb";

export { checkBancos };

const FRIENDS = ["A", "B", "C"];
const FRIEND_COLORS = [C.curve, C.point, C.tangent];
const BENCHES = 6;

type Sel = { bench: number; seat: number } | null;
type State = { rows: number[][]; checked: boolean };
const start = () => Array.from({ length: BENCHES }, () => [0, 1, 2]);
const INITIAL: State = { rows: start(), checked: false };
const isPerm = (r: unknown): r is number[] => Array.isArray(r) && r.length === 3 && [0, 1, 2].every((k) => r.includes(k));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const rows = start().map((d, i) => (isPerm(s.rows?.[i]) ? [...(s.rows[i] as number[])] : d));
  return { rows, checked: s.checked === true };
};

export default function B27CombPermutaciones() {
  const [state, setState] = useNotebookState("n4b-27", INITIAL, validate);
  const result = state.checked ? checkBancos(state.rows) : null;
  const solved = result?.ok === true;

  const [sel, setSel] = useState<Sel>(null);
  const tapSeat = (bench: number, seat: number) => {
    if (!sel || sel.bench !== bench) return setSel({ bench, seat });
    setSel(null);
    if (sel.seat === seat) return;
    setState((s) => ({
      rows: s.rows.map((r, i) => {
        if (i !== bench) return r;
        const n = [...r];
        [n[seat], n[sel.seat]] = [n[sel.seat], n[seat]];
        return n;
      }),
      checked: false,
    }));
  };

  const pages: NotebookPage[] = [
    {
      title: "Ordenar todos los elementos",
      beats: 3,
      tutor: {
        say: ["Las permutaciones de m elementos son las formas de ordenarlos todos. Es una variación en la que se usan todos."],
        doubts: [{ id: "factorial", label: "¿Qué es m!?", message: "m factorial: el producto m · (m − 1) · … · 2 · 1." }],
      },
    },
    {
      title: "Permutación o variación",
      beats: 3,
      tutor: {
        say: ["Si hay más sitios que personas, no se ordenan todos los elementos: es una variación."],
        doubts: [{ id: "sitios", label: "¿Quién elige, las personas o los sitios?", message: "Cuenta desde las personas: la primera elige entre 5 sitios, la segunda entre 4…" }],
      },
    },
    {
      title: "Cocientes de factoriales",
      beats: 3,
      tutor: {
        say: ["Los factoriales crecen muy deprisa, pero en los cocientes casi todo se simplifica."],
        doubts: [{ id: "cero", label: "¿Cuánto vale 0!?", message: "Se define 0! = 1, para que las fórmulas funcionen también en los extremos." }],
      },
    },
    {
      title: "Reto: seis bancos",
      done: solved,
      tutor: {
        say: ["En cada banco se sientan A, B y C. Toca dos amigos del mismo banco para que se cambien de sitio, hasta que no haya dos bancos con el mismo orden."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con A en el primer sitio hay dos órdenes: ABC y ACB. Haz lo mismo con B y con C." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-27" title="Permutaciones y factorial" level="4.º de ESO B" pages={pages} onReset={() => {
      setSel(null);
      setState(INITIAL);
    }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · permutaciones">Ordenar todos los elementos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Cuántas ordenaciones hay de las seis letras de «premio»?</p>
                  <Reveal at={0} beat={beat}>
                    <p>La primera letra se elige entre 6, la segunda entre 5… y la última es la que queda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P_6 = 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 720" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P_m = m! = V_{m,m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las letras de premio en fichas">
                    {"PREMIO".split("").map((l, i) => (
                      <g key={i}>
                        <rect x={40 + i * 70} y={110} width={56} height={56} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={2} />
                        <text x={68 + i * 70} y={148} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.curve}>
                          {l}
                        </text>
                        {beat >= 0 && (
                          <text x={68 + i * 70} y={200} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
                            {6 - i}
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
              <PageHeading eyebrow="Explicar · no confundir">Permutación o variación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3 personas se sientan en un banco de 5 asientos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La primera elige entre 5 asientos, la segunda entre 4 y la tercera entre 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{5,3} = 5 \cdot 4 \cdot 3 = 60" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Quedan asientos vacíos: no se ordenan todos, así que no es P₅ = 120.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Banco de cinco asientos con tres personas">
                    <rect x={40} y={180} width={400} height={20} rx={6} fill="#c8a27a" />
                    {[0, 1, 2, 3, 4].map((i) => (
                      <rect key={i} x={48 + i * 78} y={150} width={70} height={30} rx={4} fill="#e8d3b5" stroke="#b08a5e" />
                    ))}
                    {[
                      [0, 1],
                      [1, 3],
                      [2, 4],
                    ].map(([who, seat]) => (
                      <g key={who}>
                        <circle cx={83 + seat * 78} cy={122} r={20} fill={`${FRIEND_COLORS[who]}33`} stroke={FRIEND_COLORS[who]} strokeWidth={2} />
                        <text x={83 + seat * 78} y={128} textAnchor="middle" fontSize={16} fontWeight={700} fill={FRIEND_COLORS[who]}>
                          {FRIENDS[who]}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · simplificar">Cocientes de factoriales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">No hace falta calcular los factoriales enteros:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{P_{10}}{P_9} = \dfrac{10 \cdot 9!}{9!} = 10" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{12!}{9!} = 12 \cdot 11 \cdot 10 = 1320" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V_{m,n} = \dfrac{m!}{(m-n)!}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doce factores de los que se tachan nueve">
                    {Array.from({ length: 12 }, (_, i) => 12 - i).map((n, i) => (
                      <g key={n}>
                        <text x={30 + i * 37} y={160} textAnchor="middle" fontSize={20} fontWeight={700} fill={i < 3 ? C.point : C.ink}>
                          {n}
                        </text>
                        {beat >= 1 && i >= 3 && <line x1={18 + i * 37} y1={164} x2={42 + i * 37} y2={142} stroke={C.secant} strokeWidth={2} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Seis bancos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca a dos amigos del mismo banco para que se <strong>cambien de sitio</strong>. Consigue que los <strong>6 bancos</strong> tengan órdenes distintos.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: seis bancos con órdenes distintos" data-notebook-interactive="true">
                  {state.rows.map((r, b) => {
                    const bx = 20 + (b % 2) * 230;
                    const by = 30 + Math.floor(b / 2) * 100;
                    return (
                      <g key={b}>
                        <rect x={bx} y={by + 52} width={210} height={12} rx={4} fill="#c8a27a" pointerEvents="none" />
                        {r.map((who, seat) => {
                          const on = sel?.bench === b && sel.seat === seat;
                          return (
                            <Tap key={seat} label={`Banco ${b + 1}, sitio ${seat + 1}: ${FRIENDS[who]}`} pressed={on} onTap={() => tapSeat(b, seat)}>
                              <circle cx={bx + 35 + seat * 70} cy={by + 28} r={22} fill={on ? `${C.secant}55` : `${FRIEND_COLORS[who]}33`} stroke={on ? C.secant : FRIEND_COLORS[who]} strokeWidth={on ? 3 : 2} />
                              <text x={bx + 35 + seat * 70} y={by + 34} textAnchor="middle" fontSize={17} fontWeight={700} fill={FRIEND_COLORS[who]}>
                                {FRIENDS[who]}
                              </text>
                            </Tap>
                          );
                        })}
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
