"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { PRIMES, checkDenominador, denominator } from "./reales";

export { checkDenominador };

type State = { e: number[]; checked: boolean };
const INITIAL: State = { e: [0, 1, 0, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = PRIMES.map((_, i) => {
    const v = s.e?.[i];
    return typeof v === "number" && Number.isInteger(v) ? Math.max(0, Math.min(6, v)) : INITIAL.e[i];
  });
  return { e, checked: s.checked === true };
};

/** Cifras decimales de 1/b por división larga; marca dónde empieza a repetirse el resto. */
export function longDivision(b: number, max = 14) {
  const digits: number[] = [];
  const seen = new Map<number, number>();
  let r = 1 % b;
  while (r !== 0 && !seen.has(r) && digits.length < max) {
    seen.set(r, digits.length);
    r *= 10;
    digits.push(Math.floor(r / b));
    r %= b;
  }
  return { digits, exact: r === 0, periodStart: r !== 0 && seen.has(r) ? seen.get(r)! : null };
}

const PRIME_COLORS = [C.curve, C.secant, C.tangent, C.point];

export default function R01RacionalesIrracionales() {
  const [state, setState] = useNotebookState("n1b-01", INITIAL, validate);
  const result = state.checked ? checkDenominador(state.e) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los conjuntos que ya conoces",
      beats: 3,
      tutor: {
        say: ["Cada conjunto amplía el anterior para poder hacer una operación más: restar, dividir, medir la diagonal de un cuadrado."],
        doubts: [{ id: "q", label: "¿Por qué Q?", message: "Por quotient, cociente: los racionales son cocientes de enteros." }],
      },
    },
    {
      title: "¿Decimal exacto o periódico?",
      beats: 3,
      tutor: {
        say: ["Se simplifica la fracción y se mira el denominador: si solo tiene los factores 2 y 5, el decimal es exacto."],
        doubts: [{ id: "por-que", label: "¿Por qué el 2 y el 5?", message: "Porque 10 = 2 · 5: un denominador así se completa hasta una potencia de 10." }],
      },
    },
    {
      title: "De decimal a fracción, e irracionales",
      beats: 3,
      tutor: {
        say: ["Todo decimal exacto o periódico es una fracción. Los que no son ni una cosa ni otra son irracionales."],
        doubts: [{ id: "pi", label: "¿3,14 es π?", message: "No: 3,14 es una aproximación racional. π tiene infinitas cifras sin periodo." }],
      },
    },
    {
      title: "Reto: un decimal exacto",
      done: solved,
      tutor: {
        say: ["Construye con fichas de primos un denominador b entre 30 y 50 para que 1/b sea un decimal exacto. La división de la derecha se hace sola."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Quita el 3 y el 7. Con doses y cincos, ¿qué productos caen entre 30 y 50?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-01" title="Racionales e irracionales" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · conjuntos numéricos">Los conjuntos que ya conoces</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Cada conjunto contiene al anterior.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Naturales y enteros: con los enteros ya se puede restar siempre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Racionales: cocientes a/b de enteros, con b ≠ 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}" />
                    <Note tone="blue">Los reales son los racionales más los irracionales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conjuntos numéricos encajados">
                    {[
                      ["ℝ", 20, 20, 440, 280, C.ink, 2],
                      ["ℚ", 40, 50, 300, 230, C.curve, 1],
                      ["ℤ", 60, 90, 200, 170, C.point, 0],
                      ["ℕ", 80, 130, 100, 110, C.tangent, 0],
                    ].map(([n, x, y, w, h, col, at]) =>
                      beat >= (at as number) ? (
                        <g key={n as string}>
                          <rect x={x as number} y={y as number} width={w as number} height={h as number} rx={18} fill={`${col}0f`} stroke={col as string} strokeWidth={1.8} />
                          <text x={(x as number) + 12} y={(y as number) + 22} fontSize={18} fontWeight={700} fill={col as string}>
                            {n}
                          </text>
                        </g>
                      ) : null,
                    )}
                    <text x={120} y={200} fontSize={14} fill={C.tangent}>
                      3   17
                    </text>
                    <text x={210} y={130} fontSize={14} fill={C.point}>
                      −4
                    </text>
                    {beat >= 1 && (
                      <text x={270} y={250} fontSize={14} fill={C.curve}>
                        2/3   −0,25
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={370} y={150} fontSize={14} fill={C.ink}>
                        √2   π
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1) {
          const ex = longDivision(40);
          const per = longDivision(12);
          return (
            <>
              <PageHeading eyebrow="Explicar · el denominador decide">¿Decimal exacto o periódico?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos fracciones irreducibles:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{7}{40} = 0{,}175 \qquad 40 = 2^3 \cdot 5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{5}{12} = 0{,}41\overline{6} \qquad 12 = 2^2 \cdot 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Exacto si el denominador solo tiene doses y cincos. Si aparece otro primo, periódico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Divisiones de 1 entre 40 y entre 12">
                    <text x={40} y={100} fontSize={22} fontWeight={700} fill={C.tangent} fontFamily="Georgia, serif">
                      {`1/40 = 0,${ex.digits.join("")}`}
                    </text>
                    {beat >= 1 && (
                      <text x={40} y={180} fontSize={22} fontWeight={700} fill={C.secant} fontFamily="Georgia, serif">
                        {`1/12 = 0,${per.digits.join("")}…`}
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={40} y={250} fontSize={14} fill={C.muted}>
                        En 1/12 el resto 4 vuelve una y otra vez: el 3 se repite.
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · fracción generatriz">De decimal a fracción, e irracionales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x = 0,272727…</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="100x - x = 27{,}2727\ldots - 0{,}2727\ldots = 27" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{27}{99} = \dfrac{3}{11}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">√2 = 1,41421356… y π = 3,14159265… no tienen periodo: no son fracciones. Son irracionales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Restar para eliminar el periodo">
                    {(
                      [
                        ["100x", "27,2727…", 110, C.curve, 400],
                        ["x", "0,2727…", 150, C.point, 400],
                        ["99x", "27", 195, C.tangent, 700],
                      ] as const
                    ).map(([l, r, y, col, w]) => (
                      <g key={l} fontSize={22} fill={col} fontWeight={w} fontFamily="Georgia, serif">
                        <text x={150} y={y} textAnchor="end">
                          {l}
                        </text>
                        <text x={160} y={y}>{`= ${r}`}</text>
                      </g>
                    ))}
                    <line x1={60} x2={320} y1={164} y2={164} stroke={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );

        const b = denominator(state.e);
        const div = longDivision(b);
        const chips = state.e.flatMap((n, i) => Array.from({ length: n }, () => i));
        const ink = solved ? C.tangent : C.point;
        const shown =
          div.periodStart === null ? div.digits.join("") : `${div.digits.slice(0, div.periodStart).join("")}(${div.digits.slice(div.periodStart).join("")})`;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un decimal exacto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca las fichas de abajo para <strong>añadir</strong> primos al denominador y las de arriba para <strong>quitarlos</strong>. Consigue un b entre <strong>30 y 50</strong> con 1/b exacto.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: denominador con decimal exacto" data-notebook-interactive="true">
                  <text x={40} y={50} fontSize={26} fontWeight={700} fill={ink} fontFamily="Georgia, serif" pointerEvents="none">
                    {`1/${b}`}
                  </text>
                  <text x={150} y={50} fontSize={20} fill={C.ink} fontFamily="Georgia, serif" pointerEvents="none">
                    {`= 0,${shown}${div.exact || div.periodStart !== null ? "" : "…"}`}
                  </text>
                  <text x={40} y={92} fontSize={12} fill={C.muted} pointerEvents="none">
                    denominador
                  </text>
                  {chips.map((pi, k) => (
                    <Tap key={k} label={`Quitar un factor ${PRIMES[pi]}`} pressed={false} onTap={() => setState((s) => ({ e: s.e.map((v, i) => (i === pi ? v - 1 : v)), checked: false }))}>
                      <circle cx={60 + (k % 9) * 44} cy={128 + Math.floor(k / 9) * 44} r={18} fill={`${PRIME_COLORS[pi]}33`} stroke={PRIME_COLORS[pi]} strokeWidth={2} />
                      <text x={60 + (k % 9) * 44} y={134 + Math.floor(k / 9) * 44} textAnchor="middle" fontSize={16} fontWeight={700} fill={PRIME_COLORS[pi]}>
                        {PRIMES[pi]}
                      </text>
                    </Tap>
                  ))}
                  {chips.length === 0 && (
                    <text x={60} y={134} fontSize={14} fill={C.muted} pointerEvents="none">
                      (b = 1)
                    </text>
                  )}
                  <line x1={30} x2={450} y1={242} y2={242} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />
                  {PRIMES.map((p, i) => (
                    <Tap key={p} label={`Añadir factor ${p}`} pressed={false} onTap={() => setState((s) => ({ e: s.e.map((v, j) => (j === i ? Math.min(6, v + 1) : v)), checked: false }))}>
                      <rect x={70 + i * 95} y={256} width={60} height={46} rx={10} fill="#fff" stroke={PRIME_COLORS[i]} strokeWidth={2.4} />
                      <text x={100 + i * 95} y={286} textAnchor="middle" fontSize={20} fontWeight={700} fill={PRIME_COLORS[i]}>
                        {`+${p}`}
                      </text>
                    </Tap>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
