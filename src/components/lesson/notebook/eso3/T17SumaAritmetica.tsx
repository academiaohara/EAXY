"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BASE_TERMS = [3, 7, 11, 15] as const;
const PAIR_SUM = BASE_TERMS[0] + BASE_TERMS[3]; // 18
const MAX_H = 20;

type State = { partner: number[]; checked: boolean };
const INITIAL: State = { partner: [6, 6, 6, 6], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const partner =
    Array.isArray(s.partner) && s.partner.length === 4
      ? s.partner.map((v) => Math.round(num(v, 6, 0, MAX_H)))
      : INITIAL.partner;
  return { partner, checked: s.checked === true };
};

export function checkGaussRect(partner: number[]) {
  if (partner.length !== 4) {
    return { ok: false, message: "Ajusta las cuatro columnas invertidas." };
  }
  for (let i = 0; i < 4; i += 1) {
    const base = BASE_TERMS[i]!;
    const got = partner[i]!;
    const want = PAIR_SUM - base;
    if (got !== want) {
      return {
        ok: false,
        message: `La columna ${i + 1} mide ${base} + ${es(got)} = ${es(base + got)}, pero en un rectángulo todas miden a₁ + a₄ = 3 + 15 = ${PAIR_SUM}. En la lista al revés (15, 11, 7, 3), a ${base} le corresponde ${want}.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: cada pareja suma 18 y forma un rectángulo de 4 × 18 = 72, así que S₄ = 72 : 2 = 36.",
  };
}

const BASE_Y = 266;
const TOP_Y = 42;
const yVal = (v: number) => BASE_Y - (v / MAX_H) * (BASE_Y - TOP_Y);
const colX = (i: number) => 98 + i * 92;

function GaussStaircaseSvg({ beat }: { beat: number }) {
  const drop = useTween(beat >= 1 ? 0 : -56, `gauss-0-${beat >= 1}`);
  const cols = [1, 2, 3, 4, 5];
  const unit = 28;
  const barW = 54;
  const base = 248;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de 1 a 5 completada hasta un rectángulo de 5 por 6">
      {cols.map((v, i) => {
        const x = 96 + i * 58;
        const h1 = v * unit;
        const h2 = (6 - v) * unit;
        return (
          <g key={v}>
            <rect x={x} y={base - h1} width={barW} height={h1} rx={3} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.6} />
            <text x={x + barW / 2} y={base - h1 / 2 + 5} textAnchor="middle" fontSize={14} fill={C.curve}>
              {v}
            </text>
            {beat >= 1 && (
              <g transform={`translate(0 ${drop})`}>
                <rect
                  x={x}
                  y={base - 6 * unit}
                  width={barW}
                  height={h2}
                  rx={3}
                  fill={`${C.point}2c`}
                  stroke={C.point}
                  strokeWidth={1.6}
                />
                <text x={x + barW / 2} y={base - 6 * unit + h2 / 2 + 5} textAnchor="middle" fontSize={14} fill={C.point}>
                  {6 - v}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {beat >= 2 && (
        <g>
          <rect x={96} y={base - 6 * unit} width={5 * 58 - 4} height={6 * unit} fill="none" stroke={C.tangent} strokeWidth={2.2} strokeDasharray="6 4" />
          <text x={240} y={48} textAnchor="middle" fontSize={14} fill={C.tangent}>
            Rectángulo 5 × 6 = 30 → mitad = 15
          </text>
        </g>
      )}
    </svg>
  );
}

export default function T17SumaAritmetica() {
  const [state, setState] = useNotebookState("n3e-17", INITIAL, validate);
  const result = state.checked ? checkGaussRect(state.partner) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El truco de Gauss",
      beats: 3,
      tutor: {
        say: ["Al sumar una progresión consigo misma al revés, todas las parejas suman lo mismo."],
        doubts: [
          {
            id: "mitad",
            label: "¿Por qué se divide entre 2?",
            message: "Porque el rectángulo contiene la suma dos veces: la progresión original y su copia invertida.",
          },
        ],
      },
    },
    {
      title: "Fórmula de la suma",
      beats: 3,
      tutor: {
        say: ["Basta conocer el primer término a₁, el último aₙ y cuántos términos n hay."],
        doubts: [
          {
            id: "equidistantes",
            label: "¿Siempre suman igual los términos equidistantes?",
            message: "Sí: al avanzar un paso desde el principio se suma d, y al retroceder uno desde el final se resta d, así que la suma no cambia.",
          },
        ],
      },
    },
    {
      title: "Aplicación paso a paso",
      beats: 3,
      tutor: {
        say: ["Si no conoces el último término aₙ, calcúlalo primero con aₙ = a₁ + (n − 1) · d."],
        doubts: [
          {
            id: "once-pasos",
            label: "¿Por qué 11 · (−5) en 12 días?",
            message: "El día 1 ya toma 100 mg; hasta el día 12 hay 12 − 1 = 11 bajadas de 5 mg.",
          },
        ],
      },
    },
    {
      title: "El rectángulo de Gauss",
      done: solved,
      tutor: {
        say: ["Coloca encima de cada barra su pareja de la progresión invertida para formar un rectángulo plano."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Los extremos suman 3 + 15 = 18. Ajusta las barras moradas a 15, 11, 7 y 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-17"
      title="Suma en progresión aritmética"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · parejas simétricas">El truco de Gauss</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para sumar <strong>1 + 2 + 3 + 4 + 5</strong>, dibuja cada sumando como una barra: sale una escalera.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Encima se coloca la misma escalera <strong>al revés</strong>. Cada columna mide lo mismo:
                    </p>
                    <Formula tex={String.raw`1 + 5 = 2 + 4 = 3 + 3 = 6`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sale un rectángulo de 5 columnas de altura 6. La suma buscada es la mitad:</p>
                    <Formula tex={String.raw`S_5 = \dfrac{5 \cdot 6}{2} = 15`} />
                  </Reveal>
                </div>
                <div>
                  <GaussStaircaseSvg beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ap = [2, 5, 8, 11];
          const unit = 14;
          const base = 248;
          return (
            <>
              <PageHeading eyebrow="Explicar · términos equidistantes">Fórmula de la suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Lo mismo pasa en cualquier progresión aritmética. Toma <strong>2, 5, 8, 11</strong> (d = 3).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los términos <strong>equidistantes de los extremos</strong> suman lo mismo que a<sub>1</sub> + a<sub>n</sub>: al avanzar
                      desde el principio se suma d y al retroceder desde el final se resta d.
                    </p>
                    <Formula tex={String.raw`2 + 11 = 5 + 8 = 13`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Hay n columnas de altura a<sub>1</sub> + a<sub>n</sub>, y la suma es la mitad del rectángulo:</p>
                    <Formula tex={String.raw`S_n = \dfrac{(a_1 + a_n) \cdot n}{2} \qquad S_4 = \dfrac{13 \cdot 4}{2} = 26`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parejas equidistantes que suman 13 en 2, 5, 8, 11">
                    {ap.map((v, i) => {
                      const x = 92 + i * 76;
                      const h1 = v * unit;
                      const topV = ap[ap.length - 1 - i]!;
                      const h2 = topV * unit;
                      return (
                        <g key={v}>
                          <rect x={x} y={base - h1} width={60} height={h1} rx={3} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.6} />
                          <text x={x + 30} y={base - 8} textAnchor="middle" fontSize={13} fill={C.curve}>
                            {v}
                          </text>
                          {beat >= 1 && (
                            <>
                              <rect x={x} y={base - 13 * unit} width={60} height={h2} rx={3} fill={`${C.point}2c`} stroke={C.point} strokeWidth={1.6} />
                              <text x={x + 30} y={base - 13 * unit + 18} textAnchor="middle" fontSize={13} fill={C.point}>
                                {topV}
                              </text>
                              <text x={x + 30} y={base - 13 * unit - 10} textAnchor="middle" fontSize={13} fill={C.tangent}>
                                = 13
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <>
                        <rect
                          x={92}
                          y={base - 13 * unit}
                          width={3 * 76 + 60}
                          height={13 * unit}
                          fill="none"
                          stroke={C.tangent}
                          strokeWidth={2.2}
                          strokeDasharray="6 4"
                        />
                        <text x={236} y={276} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Rectángulo 4 × 13 = 52 → mitad = 26
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const days = Array.from({ length: 12 }, (_, i) => ({ d: i + 1, mg: 100 - 5 * i }));
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">Aplicación paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un medicamento se toma <strong>100 mg</strong> el primer día y <strong>5 mg menos</strong> cada día durante{" "}
                    <strong>12 días</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>1. Hallamos la dosis del último día (n = 12, d = −5):</p>
                    <Formula tex={String.raw`a_{12} = 100 + 11 \cdot (-5) = 45\text{ mg}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>2. Aplicamos la suma de los 12 días:</p>
                    <Formula tex={String.raw`S_{12} = \dfrac{(100 + 45) \cdot 12}{2} = 870\text{ mg}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dosis diarias de 100 mg a 45 mg durante 12 días">
                    <line x1={52} y1={256} x2={444} y2={256} stroke={C.ink} strokeWidth={1.5} />
                    {beat >= 2 && (
                      <line x1={52} y1={256 - 145 * 1.3} x2={444} y2={256 - 145 * 1.3} stroke={C.tangent} strokeDasharray="5 4" strokeWidth={1.8} />
                    )}
                    {days.map(({ d, mg }, i) => {
                      const x = 60 + i * 31;
                      const h = mg * 1.3;
                      const partnerMg = 145 - mg;
                      const col = beat >= 1 && (d === 1 || d === 12) ? C.point : C.curve;
                      return (
                        <g key={d}>
                          <rect x={x} y={256 - h} width={22} height={h} rx={2} fill={`${col}30`} stroke={col} strokeWidth={1.3} />
                          {beat >= 2 && (
                            <rect
                              x={x}
                              y={256 - 145 * 1.3}
                              width={22}
                              height={partnerMg * 1.3}
                              rx={2}
                              fill={`${C.tangent}22`}
                              stroke={C.tangent}
                              strokeWidth={1.1}
                            />
                          )}
                          <text x={x + 11} y={274} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {d}
                          </text>
                        </g>
                      );
                    })}
                    {beat < 2 && (
                      <text x={71} y={256 - 100 * 1.3 - 8} textAnchor="middle" fontSize={12} fill={beat >= 1 ? C.point : C.curve}>
                        100
                      </text>
                    )}
                    {beat === 1 && (
                      <text x={412} y={256 - 45 * 1.3 - 8} textAnchor="middle" fontSize={12} fill={C.point}>
                        45
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={248} y={48} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        Día 1 + día 12 = 100 + 45 = 145 mg en cada columna
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const totalPair = state.partner.map((p, i) => BASE_TERMS[i]! + p);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El rectángulo de Gauss</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En azul tienes la progresión <strong>3, 7, 11, 15</strong>. Arrastra las cuatro piezas moradas de arriba para colocar la progresión{" "}
                  <strong>al revés</strong> y formar un rectángulo de altura constante.
                </p>
                <Note tone="blue">Cada columna completa debe sumar a₁ + a₄.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: completar las parejas simétricas de Gauss para 3, 7, 11, 15">
                  {[0, 5, 10, 15, 20].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={56} y1={yVal(v)} x2={436} y2={yVal(v)} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={46} y={yVal(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <line x1={56} y1={BASE_Y} x2={436} y2={BASE_Y} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />

                  {BASE_TERMS.map((base, i) => {
                    const cx = colX(i);
                    const barW = 54;
                    const pVal = state.partner[i]!;
                    const clampedSum = Math.min(MAX_H, totalPair[i]!);
                    const baseTop = yVal(base);
                    const totalTop = yVal(clampedSum);
                    const col = solved ? C.tangent : C.point;
                    const unitPx = (BASE_Y - TOP_Y) / MAX_H;
                    return (
                      <g key={i}>
                        <rect
                          x={cx - barW / 2}
                          y={baseTop}
                          width={barW}
                          height={BASE_Y - baseTop}
                          rx={3}
                          fill={`${C.curve}2e`}
                          stroke={C.curve}
                          strokeWidth={1.6}
                          pointerEvents="none"
                        />
                        <text x={cx} y={(baseTop + BASE_Y) / 2 + 5} textAnchor="middle" fontSize={13} fill={C.curve} pointerEvents="none">
                          {base}
                        </text>
                        <rect
                          x={cx - barW / 2}
                          y={totalTop}
                          width={barW}
                          height={Math.max(0, baseTop - totalTop)}
                          rx={3}
                          fill={`${col}2c`}
                          stroke={col}
                          strokeWidth={1.7}
                          pointerEvents="none"
                        />
                        {baseTop - totalTop >= 20 && (
                          <text x={cx} y={(totalTop + baseTop) / 2 + 5} textAnchor="middle" fontSize={13} fill={col} pointerEvents="none">
                            {pVal}
                          </text>
                        )}
                        <DraggablePoint
                          x={cx}
                          y={totalTop}
                          label={`Pareja superior de la columna ${i + 1}`}
                          color={col}
                          step={unitPx}
                          onMove={(_, py) => {
                            const rawSum = ((BASE_Y - py) / (BASE_Y - TOP_Y)) * MAX_H;
                            const nextPartner = Math.max(0, Math.min(MAX_H - base, Math.round(rawSum - base)));
                            setState((s) => ({
                              partner: s.partner.map((old, idx) => (idx === i ? nextPartner : old)),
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
