"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Ficha positiva (azul) o negativa (roja); `gone` la tacha porque se anula con otra. */
function Chip({ x, y, pos, gone = false }: { x: number; y: number; pos: boolean; gone?: boolean }) {
  const color = pos ? C.curve : C.derivative;
  return (
    <g opacity={gone ? 0.3 : 1}>
      <circle cx={x} cy={y} r={14} fill={`${color}44`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={600} fill={color}>
        {pos ? "+" : "−"}
      </text>
    </g>
  );
}

/** Reto: 9 − (2 − 7 + 3) + (−2 + 6) sin paréntesis. */
const TERMS = [
  { n: 9, sign: 1, group: 0 },
  { n: 2, sign: 1, group: -1 },
  { n: 7, sign: -1, group: -1 },
  { n: 3, sign: 1, group: -1 },
  { n: 2, sign: -1, group: 1 },
  { n: 6, sign: 1, group: 1 },
];
export const TARGET_SIGNS = TERMS.map((t) => (t.group === -1 ? -t.sign : t.sign));

type State = { signs: number[]; checked: boolean };
const INITIAL: State = { signs: TERMS.map((t) => t.sign), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const signs = Array.isArray(s.signs) && s.signs.length === TERMS.length ? s.signs.map((v, i) => (i === 0 ? 1 : v === -1 ? -1 : 1)) : INITIAL.signs;
  return { signs, checked: s.checked === true };
};

export function checkSigns(signs: number[]) {
  const i = signs.findIndex((v, k) => v !== TARGET_SIGNS[k]);
  if (i < 0) return { ok: true, message: "Conseguido: 9 − 2 + 7 − 3 − 2 + 6 = 15. Positivos 22, negativos 7: 22 − 7 = 15." };
  const t = TERMS[i]!;
  return t.group === -1
    ? { ok: false, message: `El ${t.n} estaba en el paréntesis precedido de −: tiene que cambiar de signo.` }
    : { ok: false, message: `El ${t.n} estaba en el paréntesis precedido de +: conserva su signo.` };
}

const show = (n: number, sign: number, first: boolean) => (sign < 0 ? `− ${n}` : first ? `${n}` : `+ ${n}`);

export default function E06SumaRestaEnteros() {
  const [state, setState] = useNotebookState("n2e-06", INITIAL, validate);
  const result = state.checked ? checkSigns(state.signs) : null;

  const pages: NotebookPage[] = [
    {
      title: "Reglas de la suma",
      beats: 3,
      tutor: { say: ["Una ficha positiva y una negativa se anulan: juntas valen 0."], doubts: [{ id: "regla", label: "¿Y la regla corta?", message: "Mismo signo: se suman y se pone el signo común. Distinto signo: se restan y se pone el signo del de mayor valor absoluto." }] },
    },
    {
      title: "Varios sumandos",
      beats: 2,
      tutor: { say: ["Con muchos sumandos, se juntan los positivos por un lado y los negativos por otro."], doubts: [{ id: "orden", label: "¿Puedo cambiar el orden?", message: "Sí: cada número lleva su signo pegado, y la suma no depende del orden." }] },
    },
    {
      title: "Quitar paréntesis",
      beats: 2,
      tutor: { say: ["Un − delante del paréntesis cambia el signo de todo lo de dentro."], doubts: [{ id: "por", label: "¿Por qué cambian?", message: "Restar un grupo es quitar cada una de sus fichas: quitar +2 es lo mismo que sumar −2." }] },
    },
    {
      title: "Paréntesis y corchetes",
      beats: 2,
      tutor: { say: ["Se puede operar dentro primero o quitar paréntesis de dentro hacia fuera. Sale lo mismo."], doubts: [{ id: "cual", label: "¿Qué camino elijo?", message: "El que dé cuentas más sencillas. Operar dentro suele ser más corto." }] },
    },
    {
      title: "Reto: sin paréntesis",
      done: result?.ok === true,
      tutor: { say: ["Pulsa los signos que tienen que cambiar al quitar los paréntesis."], doubts: [{ id: "pista", label: "Dame una pista", message: "Mira qué hay delante de cada paréntesis: si es −, cambian todos los de dentro; si es +, ninguno." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-06" title="Suma y resta de números enteros" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fichas que se anulan">Reglas de la suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(+3) + (+4): todas las fichas son positivas. Se juntan: +7.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>(+3) + (−5): cada positiva se anula con una negativa. Quedan 2 negativas: −2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Mismo signo: se suman los valores absolutos. Distinto signo: se restan, y gana el signo del mayor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas positivas y negativas que se anulan">
                    {Array.from({ length: 7 }, (_, i) => (
                      <Chip key={`a${i}`} x={60 + i * 36 + (i >= 3 ? 14 : 0)} y={70} pos />
                    ))}
                    <text x={330} y={76} fontSize={16} fill={C.ink}>
                      = +7
                    </text>
                    {beat >= 1 && (
                      <>
                        {Array.from({ length: 3 }, (_, i) => (
                          <Chip key={`p${i}`} x={60 + i * 36} y={170} pos gone />
                        ))}
                        {Array.from({ length: 5 }, (_, i) => (
                          <Chip key={`n${i}`} x={60 + i * 36} y={215} pos={false} gone={i < 3} />
                        ))}
                        {[0, 1, 2].map((i) => (
                          <line key={i} x1={60 + i * 36} x2={60 + i * 36} y1={184} y2={201} stroke={C.muted} strokeDasharray="3 3" />
                        ))}
                        <text x={330} y={221} fontSize={16} fill={C.ink}>
                          = −2
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · positivos y negativos aparte">Varios sumandos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="3 - 9 + 4 - 8 - 2 + 13" />
                  <Reveal at={0} beat={beat}>
                    <p>Positivos: 3 + 4 + 13 = 20. Negativos: 9 + 8 + 2 = 19.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="20 - 19 = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sumandos positivos y negativos separados">
                    {[3, 4, 13].map((n, i) => (
                      <g key={`p${i}`}>
                        <rect x={40} y={50 + i * 40} width={n * 14} height={30} fill={`${C.curve}44`} stroke={C.curve} />
                        <text x={46 + n * 14} y={71 + i * 40} fontSize={14} fill={C.curve}>
                          +{n}
                        </text>
                      </g>
                    ))}
                    {[9, 8, 2].map((n, i) => (
                      <g key={`n${i}`}>
                        <rect x={40} y={190 + i * 40} width={n * 14} height={30} fill={`${C.derivative}44`} stroke={C.derivative} />
                        <text x={46 + n * 14} y={211 + i * 40} fontSize={14} fill={C.derivative}>
                          −{n}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <rect x={290} y={110} width={20 * 8} height={24} fill={`${C.curve}66`} />
                        <rect x={290} y={140} width={19 * 8} height={24} fill={`${C.derivative}66`} />
                        <text x={290 + 20 * 8 - 4} y={186} textAnchor="end" fontSize={14} fill={C.ink}>
                          sobra 1
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el signo de delante">Quitar paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Sumar un grupo es añadir sus fichas tal como están. Precedido de +, los signos de dentro no cambian:</p>
                    <Formula tex="+(-2 + 6) = -2 + 6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Restar un grupo es quitar sus fichas, y quitar una ficha equivale a añadir la contraria. Precedido de −, cambian todos:</p>
                    <Formula tex="-(2 - 7 + 3) = -2 + 7 - 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de cada paréntesis antes y después de quitarlo">
                    {[
                      { y: 62, terms: [-2, 6], flip: false },
                      { y: 212, terms: [2, -7, 3], flip: true },
                    ]
                      .slice(0, beat + 1)
                      .map((row) => {
                        let x = 96;
                        const groups = row.terms.map((v) => {
                          const start = x;
                          x += Math.abs(v) * 28 + 16;
                          return { v, start, mid: start + ((Math.abs(v) - 1) * 28) / 2 };
                        });
                        const label = (v: number) => (v < 0 ? `−${-v}` : `+${v}`);
                        return (
                          <g key={row.y}>
                            <text x={74} y={row.y + 8} textAnchor="end" fontSize={22} fill={C.ink}>
                              {row.flip ? "−(" : "+("}
                            </text>
                            {groups.map((g) => (
                              <g key={g.start}>
                                <text x={g.mid} y={row.y - 22} textAnchor="middle" fontSize={14} fill={g.v < 0 ? C.derivative : C.curve}>
                                  {label(g.v)}
                                </text>
                                {Array.from({ length: Math.abs(g.v) }, (_, i) => (
                                  <Chip key={`a${i}`} x={g.start + i * 28} y={row.y} pos={g.v > 0} />
                                ))}
                                <path d={`M${g.mid},${row.y + 18} v14 l-4,-6 m4,6 l4,-6`} fill="none" stroke={C.muted} strokeWidth={1.4} />
                                {Array.from({ length: Math.abs(g.v) }, (_, i) => (
                                  <Chip key={`b${i}`} x={g.start + i * 28} y={row.y + 50} pos={row.flip ? g.v < 0 : g.v > 0} />
                                ))}
                                <text x={g.mid} y={row.y + 84} textAnchor="middle" fontSize={14} fontWeight={row.flip ? 700 : 400} fill={(row.flip ? -g.v : g.v) < 0 ? C.derivative : C.curve}>
                                  {label(row.flip ? -g.v : g.v)}
                                </text>
                              </g>
                            ))}
                          </g>
                        );
                      })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · de dentro hacia fuera">Paréntesis y corchetes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="6 - [5 + (8 - 2)]" />
                  <Reveal at={0} beat={beat}>
                    <p>Operando dentro primero:</p>
                    <Formula tex="6 - [5 + 6] = 6 - 11 = -5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Quitando paréntesis: el − del corchete cambia todo lo de dentro.</p>
                    <Formula tex="6 - 5 - 8 + 2 = -5" />
                    <Note tone="green">Los dos caminos dan lo mismo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta con el resultado −5">
                    <line x1={30} x2={450} y1={180} y2={180} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 15 }, (_, i) => i - 7).map((v) => (
                      <g key={v}>
                        <line x1={240 + v * 28} x2={240 + v * 28} y1={174} y2={186} stroke={C.ink} />
                        <text x={240 + v * 28} y={206} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {v < 0 ? `−${-v}` : v}
                        </text>
                      </g>
                    ))}
                    <path d={`M${240 + 6 * 28},180 Q${240 + 0.5 * 28},90 ${240 - 5 * 28},180`} fill="none" stroke={C.secant} strokeWidth={2.4} />
                    <text x={240 + 0.5 * 28} y={110} textAnchor="middle" fontSize={14} fill={C.secant}>
                      − 11
                    </text>
                    <circle cx={240 - 5 * 28} cy={180} r={6} fill={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const toggle = (i: number) => setState((s) => ({ signs: s.signs.map((v, j) => (j === i ? -v : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: sin paréntesis</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quita los paréntesis. Pulsa los términos cuyo signo cambia.</p>
                <Formula tex="9 - (2 - 7 + 3) + (-2 + 6)" />
                <p className="nb-caption">Pulsar un término cambia su signo. El 9 no está en ningún paréntesis.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: términos con su signo">
                  <text x={240} y={60} textAnchor="middle" fontSize={22} fill={C.muted}>
                    9 − (2 − 7 + 3) + (−2 + 6)
                  </text>
                  <text x={240} y={110} textAnchor="middle" fontSize={22} fill={C.muted}>
                    ↓
                  </text>
                  <g data-notebook-interactive>
                    {TERMS.map((t, i) => {
                      const sign = state.signs[i]!;
                      const color = solved ? C.tangent : sign < 0 ? C.derivative : C.curve;
                      const x = 50 + i * 70;
                      const body = (
                        <>
                          <rect x={x - 30} y={140} width={60} height={56} rx={8} fill={`${color}22`} stroke={color} strokeWidth={i === 0 ? 1.2 : 2} />
                          <text x={x} y={177} textAnchor="middle" fontSize={22} fill={color}>
                            {show(t.n, sign, i === 0)}
                          </text>
                        </>
                      );
                      return i === 0 ? (
                        <g key={i}>{body}</g>
                      ) : (
                        <g
                          key={i}
                          role="button"
                          tabIndex={0}
                          aria-label={`Término ${t.n}, signo ${sign < 0 ? "menos" : "más"}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => toggle(i)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggle(i);
                            }
                          }}
                        >
                          {body}
                        </g>
                      );
                    })}
                  </g>
                  {solved && (
                    <text x={240} y={250} textAnchor="middle" fontSize={20} fill={C.tangent}>
                      = 15
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
