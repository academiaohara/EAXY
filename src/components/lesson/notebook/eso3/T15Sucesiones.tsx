"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CARACOLA_SRC = "/lesson/notebook/progresiones-3eso/caracola.png";

function CaracolaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={22} fill="#fdf6e7" stroke={C.ink} strokeWidth={1.7} />
      <path
        d={`M${x},${y} m-2,0 a4,4 0 1,1 8,0 a7,7 0 1,1 -14,0 a11,11 0 1,1 22,0 a16,16 0 1,1 -32,0`}
        fill="none"
        stroke={INK.amber}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <path
        d={`M${x - 16},${y + 14} Q${x},${y + 24} ${x + 18},${y + 12}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  );
}

const SUB_DIGITS = "₀₁₂₃₄₅₆₇₈₉";
/** Subíndice tipográfico de un natural: 12 → «₁₂». */
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUB_DIGITS[Number(d)]!);

const TARGET_SEQ = [1, 4, 7, 10] as const;
const MAX_H = 12;

type State = { terms: number[]; checked: boolean };
const INITIAL: State = { terms: [3, 3, 3, 3], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const terms =
    Array.isArray(s.terms) && s.terms.length === 4
      ? s.terms.map((v) => Math.round(num(v, 3, 0, MAX_H)))
      : INITIAL.terms;
  return { terms, checked: s.checked === true };
};

export function checkSequenceTowers(terms: number[]) {
  if (terms.length !== 4) {
    return { ok: false, message: "Ajusta los cuatro primeros términos de la sucesión." };
  }
  for (let i = 0; i < 4; i += 1) {
    const n = i + 1;
    const got = terms[i]!;
    const want = TARGET_SEQ[i]!;
    if (got !== want) {
      return {
        ok: false,
        message: `En n = ${n} la torre mide ${es(got)}, pero a${sub(n)} = 3 · ${n} − 2 = ${want}.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: 1, 4, 7, 10 sigue la fórmula aₙ = 3n − 2.",
  };
}

const BASE_Y = 266;
const TOP_Y = 44;
const yVal = (v: number) => BASE_Y - (v / MAX_H) * (BASE_Y - TOP_Y);
const colX = (i: number) => 96 + i * 94;

export default function T15Sucesiones() {
  const [state, setState] = useNotebookState("n3e-15", INITIAL, validate);
  const result = state.checked ? checkSequenceTowers(state.terms) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es una sucesión",
      beats: 3,
      tutor: {
        say: ["Una sucesión ordena números según una regla: cada lugar n tiene su término aₙ."],
        doubts: [
          {
            id: "subindice",
            label: "¿Qué indica el subíndice?",
            message: "Indica la posición: a₁ es el primer término, a₂ el segundo, a₁₀ el décimo.",
          },
        ],
      },
    },
    {
      title: "Término general",
      beats: 3,
      tutor: {
        say: ["Con el término general aₙ calculas cualquier término sustituyendo n por su lugar."],
        doubts: [
          {
            id: "ajuste",
            label: "¿Por qué 4n − 3 y no 4n?",
            message: "Porque suma 4 en cada paso (4n), pero para n = 1 da 4 y el primer término es 1: hace falta restar 3.",
          },
        ],
      },
    },
    {
      title: "Sucesiones recurrentes",
      beats: 3,
      tutor: {
        say: ["En una sucesión recurrente cada término se calcula usando los términos anteriores."],
        doubts: [
          {
            id: "inicio",
            label: "¿Por qué hay que dar los primeros términos?",
            message: "Sin un punto de partida no puedes arrancar la regla: en Fibonacci hacen falta f₁ = 1 y f₂ = 1.",
          },
        ],
      },
    },
    {
      title: "Construye aₙ = 3n − 2",
      done: solved,
      tutor: {
        say: ["Calcula a₁, a₂, a₃ y a₄ sustituyendo n = 1, 2, 3, 4 y arrastra cada torre."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para n = 1 sale 3 · 1 − 2 = 1; después cada paso suma 3: 1, 4, 7, 10.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-15"
      title="Sucesiones y término general"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          // 1, 5, 9, 13, 17 (y a₆ = 21 en el último paso): barras sobre el lugar n.
          const terms = [1, 5, 9, 13, 17, 21];
          const unit = 9.5;
          const base = 262;
          const cx = (i: number) => 74 + i * 66;
          const top = (v: number) => base - v * unit;
          return (
            <>
              <PageHeading eyebrow="Explicar · lugar n y término aₙ">Qué es una sucesión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>sucesión</strong> es una lista ordenada de números. Cada número es un <strong>término</strong> y ocupa un lugar{" "}
                    <strong>n</strong> = 1, 2, 3, …
                  </p>
                  <Formula tex={String.raw`1,\; 5,\; 9,\; 13,\; 17,\; \dots`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El término del lugar n se escribe <strong>a<sub>n</sub></strong>. El subíndice dice el lugar, no el valor: a<sub>3</sub> = 9.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Esta sucesión sigue un criterio: <strong>sumar 4</strong> para pasar de un término al siguiente. Con él se continúa la lista:
                      a<sub>6</sub> = 17 + 4 = 21.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Términos 1, 5, 9, 13, 17 como barras sobre su lugar n">
                    <line x1={40} y1={base} x2={452} y2={base} stroke={C.ink} strokeWidth={1.5} />
                    <text x={30} y={base + 20} textAnchor="end" fontSize={13} fill={C.muted}>
                      n
                    </text>
                    {terms.map((v, i) => {
                      const n = i + 1;
                      const ghost = n === 6;
                      if (ghost && beat < 2) return null;
                      const hi = beat >= 1 && n === 3;
                      const col = ghost ? C.tangent : hi ? C.point : C.curve;
                      const step = beat >= 2 && i > 0;
                      return (
                        <g key={n}>
                          <rect
                            x={cx(i) - 20}
                            y={top(v)}
                            width={40}
                            height={base - top(v)}
                            rx={3}
                            fill={ghost ? "none" : `${col}2c`}
                            stroke={col}
                            strokeWidth={hi ? 2.4 : 1.6}
                            strokeDasharray={ghost ? "5 4" : undefined}
                          />
                          {step && (
                            <>
                              <rect x={cx(i) - 20} y={top(v)} width={40} height={4 * unit} fill={`${INK.red}22`} stroke={INK.red} strokeWidth={1.2} />
                              <text x={cx(i) - 24} y={top(v) + 4 * unit - 6} textAnchor="end" fontSize={12} fill={INK.red}>
                                +4
                              </text>
                            </>
                          )}
                          <text x={cx(i)} y={top(v) - 8} textAnchor="middle" fontSize={14} fill={col}>
                            {hi ? `a₃ = ${v}` : es(v)}
                          </text>
                          <text x={cx(i)} y={base + 20} textAnchor="middle" fontSize={13} fill={hi ? C.point : C.ink}>
                            {n}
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

        if (page === 1) {
          // 1, 5, 9, 13 frente a 4n; en el último paso, a₅ calculado directamente.
          const ns = beat >= 2 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
          const unit = 9.5;
          const base = 246;
          const cx = (n: number) => 84 + (n - 1) * 78;
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula en n">Término general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>término general</strong> a<sub>n</sub> es una fórmula que da el término a partir de su lugar <strong>n</strong>.
                  </p>
                  <Formula tex={String.raw`1,\; 5,\; 9,\; 13,\; \dots`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sube de 4 en 4, como <strong>4n</strong> = 4, 8, 12, 16. Cada término queda <strong>3</strong> por debajo:
                    </p>
                    <Formula tex={String.raw`a_n = 4n - 3`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ya no hace falta calcular los anteriores: basta sustituir n.</p>
                    <Formula tex={String.raw`a_5 = 4 \cdot 5 - 3 = 17, \qquad a_{100} = 4 \cdot 100 - 3 = 397`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras 1, 5, 9, 13 comparadas con 4n: cada una tiene 3 menos">
                    <line x1={40} y1={base} x2={452} y2={base} stroke={C.ink} strokeWidth={1.5} />
                    {ns.map((n) => {
                      const full = 4 * n;
                      const real = 4 * n - 3;
                      const yFull = base - full * unit;
                      const yReal = base - real * unit;
                      const col = n === 5 ? C.tangent : C.point;
                      return (
                        <g key={n}>
                          <rect x={cx(n) - 22} y={yReal} width={44} height={base - yReal} rx={3} fill={`${col}30`} stroke={col} strokeWidth={1.8} />
                          {beat >= 1 && (
                            <>
                              <rect
                                x={cx(n) - 22}
                                y={yFull}
                                width={44}
                                height={3 * unit}
                                fill={`${INK.red}1c`}
                                stroke={INK.red}
                                strokeWidth={1.3}
                                strokeDasharray="4 3"
                              />
                              <text x={cx(n)} y={yFull - 8} textAnchor="middle" fontSize={12} fill={C.curve}>
                                4 · {n} = {full}
                              </text>
                              <text x={cx(n) + 26} y={yFull + 3 * unit - 8} fontSize={12} fill={INK.red}>
                                −3
                              </text>
                            </>
                          )}
                          <text x={cx(n)} y={base + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                            n = {n}
                          </text>
                          <text x={cx(n)} y={base + 40} textAnchor="middle" fontSize={14} fontWeight={700} fill={col}>
                            {real}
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

        if (page === 2) {
          // Fibonacci: cada barra nueva apila las dos anteriores.
          const fib = [1, 1, 2, 3, 5, 8, 13];
          const shown = beat >= 2 ? 7 : beat >= 1 ? 5 : 2;
          const unit = 14.5;
          const base = 250;
          const cx = (i: number) => 66 + i * 58;
          return (
            <>
              <PageHeading eyebrow="Explicar · apoyarse en los anteriores">Sucesiones recurrentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una sucesión <strong>recurrente</strong> cada término se calcula con los anteriores. La de Fibonacci suma los dos últimos:
                  </p>
                  <Formula tex={String.raw`f_n = f_{n-1} + f_{n-2}`} />
                  <p>
                    Para arrancar hay que dar los primeros: <strong>f<sub>1</sub> = 1</strong> y <strong>f<sub>2</sub> = 1</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada barra nueva es la anterior (azul) con la de antes encima (morada):</p>
                    <Formula tex={String.raw`f_3 = 1 + 1 = 2,\quad f_4 = 2 + 1 = 3,\quad f_5 = 3 + 2 = 5`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f_6 = 5 + 3 = 8,\qquad f_7 = 8 + 5 = 13`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesión de Fibonacci: cada barra apila las dos anteriores">
                    <Sketch src={CARACOLA_SRC} x={96} y={78} w={58} fallback={<CaracolaFallback x={96} y={78} />} />
                    <line x1={34} y1={base} x2={452} y2={base} stroke={C.ink} strokeWidth={1.5} />
                    {fib.slice(0, shown).map((v, i) => {
                      const x = cx(i) - 20;
                      const given = i < 2;
                      const lower = given ? v : fib[i - 1]!;
                      const upper = given ? 0 : fib[i - 2]!;
                      return (
                        <g key={i}>
                          <rect
                            x={x}
                            y={base - lower * unit}
                            width={40}
                            height={lower * unit}
                            rx={2}
                            fill={given ? `${C.tangent}30` : `${C.curve}2c`}
                            stroke={given ? C.tangent : C.curve}
                            strokeWidth={1.6}
                          />
                          {upper > 0 && (
                            <rect
                              x={x}
                              y={base - v * unit}
                              width={40}
                              height={upper * unit}
                              rx={2}
                              fill={`${C.point}2c`}
                              stroke={C.point}
                              strokeWidth={1.6}
                            />
                          )}
                          <text x={cx(i)} y={base - v * unit - 8} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {v}
                          </text>
                          <text x={cx(i)} y={base + 20} textAnchor="middle" fontSize={13} fill={C.muted}>
                            f{sub(i + 1)}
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

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye aₙ = 3n − 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el asa superior de cada torre hasta construir los cuatro primeros términos de la sucesión:
                </p>
                <Formula tex={String.raw`a_n = 3n - 2`} />
                <Note tone="blue">Cada división vertical vale 1 unidad. Sustituye n = 1, 2, 3 y 4.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: torres de la sucesión a_n = 3n - 2">
                  {[0, 2, 4, 6, 8, 10, 12].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={54} y1={yVal(v)} x2={436} y2={yVal(v)} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={44} y={yVal(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <line x1={54} y1={BASE_Y} x2={436} y2={BASE_Y} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />

                  {state.terms.map((val, i) => {
                    const cx = colX(i);
                    const topY = yVal(val);
                    const barW = 46;
                    const unitH = (BASE_Y - TOP_Y) / MAX_H;
                    const col = solved ? C.tangent : C.point;
                    return (
                      <g key={i}>
                        <rect
                          x={cx - barW / 2}
                          y={topY}
                          width={barW}
                          height={BASE_Y - topY}
                          rx={4}
                          fill={`${col}28`}
                          stroke={col}
                          strokeWidth={1.8}
                          pointerEvents="none"
                        />
                        {Array.from({ length: Math.max(0, val - 1) }, (_, k) => (
                          <line
                            key={k}
                            x1={cx - barW / 2 + 2}
                            y1={BASE_Y - (k + 1) * unitH}
                            x2={cx + barW / 2 - 2}
                            y2={BASE_Y - (k + 1) * unitH}
                            stroke={col}
                            strokeOpacity={0.35}
                            strokeWidth={1}
                            pointerEvents="none"
                          />
                        ))}
                        <text x={cx} y={topY - 14} textAnchor="middle" fontSize={14} fill={col} pointerEvents="none">
                          {es(val)}
                        </text>
                        <text x={cx} y={BASE_Y + 22} textAnchor="middle" fontSize={13} fill={C.ink} pointerEvents="none">
                          n = {i + 1}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={topY}
                          label={`Término a${sub(i + 1)}`}
                          color={col}
                          step={unitH}
                          onMove={(_, py) => {
                            const raw = ((BASE_Y - py) / (BASE_Y - TOP_Y)) * MAX_H;
                            const next = Math.max(0, Math.min(MAX_H, Math.round(raw)));
                            setState((s) => ({
                              terms: s.terms.map((old, idx) => (idx === i ? next : old)),
                              checked: false,
                            }));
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
