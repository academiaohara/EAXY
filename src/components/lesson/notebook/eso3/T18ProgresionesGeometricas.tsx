"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BROTE_SRC = "/lesson/notebook/progresiones-3eso/brote-ramas.png";

function BroteFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y + 20} V${y - 2} M${x},${y + 4} L${x - 14},${y - 10} M${x},${y} L${x + 14},${y - 12}`} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" fill="none" />
      <ellipse cx={x - 16} cy={y - 12} rx={8} ry={5} transform={`rotate(-25 ${x - 16} ${y - 12})`} fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x + 16} cy={y - 14} rx={8} ry={5} transform={`rotate(25 ${x + 16} ${y - 14})`} fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y - 14} rx={6} ry={9} fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

const SUB_DIGITS = "₀₁₂₃₄₅₆₇₈₉";
/** Subíndice tipográfico de un natural: 12 → «₁₂». */
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUB_DIGITS[Number(d)]!);

const TARGET_GEO = [4, 8, 16, 32] as const;
const MAX_Y = 36;

type State = { terms: number[]; checked: boolean };
const INITIAL: State = { terms: [4, 6, 8, 10], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const terms =
    Array.isArray(s.terms) && s.terms.length === 4
      ? s.terms.map((v) => Math.round(num(v, 6, 0, MAX_Y)))
      : INITIAL.terms;
  return { terms, checked: s.checked === true };
};

export function checkGeometricGrowth(terms: number[]) {
  if (terms.length !== 4) {
    return { ok: false, message: "Ajusta los términos a₂, a₃, a₄ y a₅." };
  }
  const names = ["a₂", "a₃", "a₄", "a₅"] as const;
  for (let i = 0; i < 4; i += 1) {
    const got = terms[i]!;
    const want = TARGET_GEO[i]!;
    if (got !== want) {
      const prev = i === 0 ? 2 : TARGET_GEO[i - 1]!;
      const added = got === prev + 2 ? " Has sumado 2: eso sería una progresión aritmética." : "";
      return {
        ok: false,
        message: `${names[i]} mide ${es(got)}, pero cada término es el anterior multiplicado por r = 2: ${names[i]} = ${prev} · 2 = ${want}.${added}`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: 2, 4, 8, 16, 32 duplica cada término según aₙ = 2 · 2ⁿ⁻¹.",
  };
}

const BASE_Y = 266;
const TOP_Y = 44;
const yGeo = (v: number) => BASE_Y - (v / MAX_Y) * (BASE_Y - TOP_Y);
const xGeo = (n: number) => 76 + (n - 1) * 86;

/** Contorno 80 · (1/2)^t de la progresión 80, −40, 20…: se pega al eje (0). */
const envelope = (sign: number) =>
  Array.from({ length: 46 }, (_, k) => {
    const t = k / 10;
    const x = 74 + t * 86;
    const y = 236 - sign * 80 * 0.5 ** t * 0.65;
    return `${k === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

export default function T18ProgresionesGeometricas() {
  const [state, setState] = useNotebookState("n3e-18", INITIAL, validate);
  const result = state.checked ? checkGeometricGrowth(state.terms) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar siempre por lo mismo",
      beats: 3,
      tutor: {
        say: ["En una progresión geométrica cada término se multiplica por la razón r."],
        doubts: [
          {
            id: "signo",
            label: "¿Qué pasa si la razón r es negativa?",
            message: "Los términos alternan de signo: positivo, negativo, positivo, negativo…",
          },
        ],
      },
    },
    {
      title: "Término general",
      beats: 3,
      tutor: {
        say: ["Para ir de a₁ a aₙ multiplicas n − 1 veces por r: aₙ = a₁ · rⁿ⁻¹."],
        doubts: [
          {
            id: "orden",
            label: "¿Qué se calcula primero en a₁ · rⁿ⁻¹?",
            message: "Siempre la potencia rⁿ⁻¹ primero, y después se multiplica por a₁.",
          },
        ],
      },
    },
    {
      title: "Hallar la razón",
      beats: 3,
      tutor: {
        say: ["La razón es el cociente de dos términos consecutivos: r = a₂ / a₁."],
        doubts: [
          {
            id: "porcentaje",
            label: "¿Por qué subir un 20 % es r = 1,2?",
            message: "Porque al 100 % inicial le sumas un 20 %, que es el 120 % = 1,20 veces el valor anterior.",
          },
        ],
      },
    },
    {
      title: "Crecimiento geométrico",
      done: solved,
      tutor: {
        say: ["Parte de a₁ = 2 y duplica cada término al avanzar un paso."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Multiplica por 2 cada vez: 2 → 4 → 8 → 16 → 32.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-18"
      title="Progresiones geométricas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const g1 = [3, 6, 12, 24, 48];
          const g2 = [80, -40, 20, -10, 5];
          return (
            <>
              <PageHeading eyebrow="Explicar · razón constante r">Multiplicar siempre por lo mismo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>progresión geométrica</strong> pasa de cada término al siguiente multiplicando siempre por un número fijo, la{" "}
                    <strong>razón r</strong>.
                  </p>
                  <Note tone="blue">3, 6, 12, 24, 48, … → r = 2 (se duplica cada vez).</Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">80, −40, 20, −10, 5, … → r = −1/2 (alterna el signo).</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">Si |r| &lt; 1, los términos se acercan cada vez más a 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Progresiones geométricas con r = 2 y r = -1/2">
                    <Sketch
                      src={BROTE_SRC}
                      x={64}
                      y={44}
                      w={50}
                      fallback={<BroteFallback x={64} y={44} />}
                    />
                    <text x={102} y={42} fontSize={13} fill={C.curve}>
                      Crecimiento por duplicación (r = 2):
                    </text>
                    <line x1={40} y1={132} x2={446} y2={132} stroke={C.ink} strokeWidth={1.3} />
                    {g1.map((v, i) => {
                      const cx = 74 + i * 86;
                      const h = v * 1.45;
                      return (
                        <g key={i}>
                          <rect x={cx - 14} y={132 - h} width={28} height={h} rx={3} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.5} />
                          <text x={cx} y={132 - h - 6} textAnchor="middle" fontSize={13} fill={C.curve}>
                            {v}
                          </text>
                          {i < g1.length - 1 && (
                            <text x={cx + 43} y={118} textAnchor="middle" fontSize={12} fill={C.curve}>
                              ·2
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <text x={40} y={156} fontSize={13} fill={INK.red}>
                          Razón negativa (r = −1/2): el signo alterna
                        </text>
                        <line x1={40} y1={236} x2={446} y2={236} stroke={C.ink} strokeDasharray="4 4" strokeWidth={1.2} />
                        {g2.map((v, i) => {
                          const cx = 74 + i * 86;
                          const h = Math.abs(v) * 0.65;
                          const y = v >= 0 ? 236 - h : 236;
                          const col = v >= 0 ? C.tangent : INK.red;
                          return (
                            <g key={i}>
                              <rect x={cx - 14} y={y} width={28} height={Math.max(4, h)} rx={3} fill={`${col}2e`} stroke={col} strokeWidth={1.5} />
                              <text x={cx} y={v >= 0 ? y - 6 : y + h + 14} textAnchor="middle" fontSize={12} fill={col}>
                                {es(v)}
                              </text>
                            </g>
                          );
                        })}
                        {beat >= 2 && (
                          <>
                            {[1, -1].map((sign) => (
                              <path
                                key={sign}
                                d={envelope(sign)}
                                fill="none"
                                stroke={C.point}
                                strokeWidth={1.6}
                                strokeDasharray="5 4"
                              />
                            ))}
                            <text x={452} y={240} fontSize={13} fill={C.point}>
                              0
                            </text>
                          </>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ns = [1, 2, 3, 4, 5];
          const arith = ns.map((n) => 2 + (n - 1) * 4); // 2, 6, 10, 14, 18
          const geom = ns.map((n) => 2 * 2 ** (n - 1)); // 2, 4, 8, 16, 32
          return (
            <>
              <PageHeading eyebrow="Explicar · potencia de la razón">Término general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Desde a<sub>1</sub> hasta a<sub>n</sub> se multiplica <strong>n − 1</strong> veces por r:
                  </p>
                  <Formula tex={String.raw`a_n = a_1 \cdot r^{\,n-1}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      En 2, 4, 8, 16, … (a<sub>1</sub> = 2, r = 2) la potencia se calcula <strong>primero</strong>:
                    </p>
                    <Formula tex={String.raw`a_5 = 2 \cdot 2^{4} = 2 \cdot 16 = 32`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Frente a la aritmética 2, 6, 10, 14, … (d = 4), la geométrica empieza más despacio y después se dispara.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Progresión geométrica 2, 4, 8, 16, 32 frente a la aritmética 2, 6, 10, 14, 18" xMin={0} xMax={7} yMin={0} yMax={36} xLabel="n" yLabel="aₙ">
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && (
                          <>
                            <polyline
                              points={ns.map((n, i) => `${plot.x(n)},${plot.y(arith[i]!)}`).join(" ")}
                              fill="none"
                              stroke={C.curve}
                              strokeWidth={2.2}
                              strokeDasharray="5 4"
                            />
                            {ns.map((n, i) => (
                              <circle key={`a${n}`} cx={plot.x(n)} cy={plot.y(arith[i]!)} r={4.5} fill={C.curve} />
                            ))}
                            <Tag plot={plot} x={5} y={18} text="aritmética (+4)" color={C.curve} side={1} dy={5} />
                          </>
                        )}
                        <polyline
                          points={ns.map((n, i) => `${plot.x(n)},${plot.y(geom[i]!)}`).join(" ")}
                          fill="none"
                          stroke={C.point}
                          strokeWidth={2.8}
                        />
                        {ns.map((n, i) => (
                          <circle
                            key={`g${n}`}
                            cx={plot.x(n)}
                            cy={plot.y(geom[i]!)}
                            r={5.5}
                            fill={beat >= 1 && n === 5 ? C.tangent : C.point}
                          />
                        ))}
                        <Tag
                          plot={plot}
                          x={5}
                          y={32}
                          text={beat >= 1 ? "a₅ = 32" : "geométrica (·2)"}
                          color={beat >= 1 ? C.tangent : C.point}
                          side={-1}
                          dy={-8}
                        />
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const vals = [250, 300, 360, 432, 518.4, 622.08];
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente y porcentajes">Hallar la razón</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dividiendo dos términos consecutivos obtenemos la razón: <strong>r = a<sub>2</sub> / a<sub>1</sub></strong>.
                  </p>
                  <Formula tex={String.raw`a_1 = 250,\; a_2 = 300 \;\Rightarrow\; r = \dfrac{300}{250} = 1{,}2`} />
                  <Reveal at={1} beat={beat}>
                    <p>Cada término es un 20 % mayor que el anterior:</p>
                    <Formula tex={String.raw`a_6 = 250 \cdot 1{,}2^{\,5} = 622{,}08`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Para saber si una sucesión es geométrica, comprueba si a<sub>2</sub>/a<sub>1</sub> = a<sub>3</sub>/a<sub>2</sub>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Crecimiento del 20 % paso a paso con r = 1,2">
                    <line x1={48} y1={256} x2={444} y2={256} stroke={C.ink} strokeWidth={1.5} />
                    {vals.slice(0, beat >= 1 ? 6 : 2).map((v, i) => {
                      if (i === 0) return null;
                      const cx = 78 + i * 64;
                      const top = 256 - v * 0.28;
                      const px = cx - 64;
                      const pTop = 256 - vals[i - 1]! * 0.28;
                      const apex = Math.min(top, pTop) - 44;
                      // Punto medio de la curva de Bézier: ahí va la razón, por encima del arco.
                      const labelY = (pTop - 24 + top - 24) / 4 + apex / 2 - 6;
                      const col = beat >= 2 && i <= 2 ? C.tangent : C.point;
                      return (
                        <g key={`r${i}`}>
                          <path d={`M ${px} ${pTop - 24} Q ${(px + cx) / 2} ${apex} ${cx} ${top - 24}`} fill="none" stroke={col} strokeWidth={1.8} />
                          <text x={(px + cx) / 2} y={labelY} textAnchor="middle" fontSize={12} fill={col}>
                            ·1,2
                          </text>
                        </g>
                      );
                    })}
                    {vals.slice(0, beat >= 1 ? 6 : 2).map((v, i) => {
                      const cx = 78 + i * 64;
                      const h = v * 0.28;
                      const col = i < 2 ? C.curve : C.tangent;
                      return (
                        <g key={i}>
                          <rect x={cx - 18} y={256 - h} width={36} height={h} rx={3} fill={`${col}2e`} stroke={col} strokeWidth={1.6} />
                          <text x={cx} y={256 - h - 8} textAnchor="middle" fontSize={12} fill={col}>
                            {es(v, 2)}
                          </text>
                          <text x={cx} y={276} textAnchor="middle" fontSize={12} fill={C.ink}>
                            a{sub(i + 1)}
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

        const allTerms = [2, ...state.terms];
        const unitPx = (BASE_Y - TOP_Y) / MAX_Y;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Crecimiento geométrico</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Parte de <strong>a<sub>1</sub> = 2</strong> y construye los términos <strong>a<sub>2</sub>, a<sub>3</sub>, a<sub>4</sub> y a<sub>5</sub></strong>{" "}
                  de una progresión geométrica de razón <strong>r = 2</strong>.
                </p>
                <Note tone="blue">Cada término duplica al anterior: ten cuidado de no avanzar en línea recta sumando 2.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir 2, 4, 8, 16, 32 arrastrando las barras">
                  {[0, 8, 16, 24, 32].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={48} y1={yGeo(v)} x2={444} y2={yGeo(v)} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={40} y={yGeo(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <line x1={48} y1={BASE_Y} x2={444} y2={BASE_Y} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />

                  <polyline
                    points={allTerms.map((v, idx) => `${xGeo(idx + 1)},${yGeo(v)}`).join(" ")}
                    fill="none"
                    stroke={solved ? C.tangent : C.point}
                    strokeOpacity={0.45}
                    strokeWidth={2.2}
                    strokeDasharray="4 4"
                    pointerEvents="none"
                  />

                  {allTerms.map((val, idx) => {
                    const n = idx + 1;
                    const cx = xGeo(n);
                    const topY = yGeo(val);
                    const isFixed = idx === 0;
                    const col = isFixed ? C.curve : solved ? C.tangent : C.point;
                    return (
                      <g key={n}>
                        <rect
                          x={cx - 18}
                          y={topY}
                          width={36}
                          height={BASE_Y - topY}
                          rx={3}
                          fill={`${col}28`}
                          stroke={col}
                          strokeWidth={1.7}
                          pointerEvents="none"
                        />
                        <text x={cx} y={topY - 12} textAnchor="middle" fontSize={13} fill={col} pointerEvents="none">
                          {es(val)}
                        </text>
                        <text x={cx} y={BASE_Y + 20} textAnchor="middle" fontSize={13} fill={C.ink} pointerEvents="none">
                          a{sub(n)}
                        </text>
                        {isFixed ? (
                          <circle cx={cx} cy={topY} r={5} fill={C.curve} pointerEvents="none" />
                        ) : (
                          <DraggablePoint
                            x={cx}
                            y={topY}
                            label={`Término a${sub(n)}`}
                            color={col}
                            step={unitPx}
                            onMove={(_, py) => {
                              const raw = ((BASE_Y - py) / (BASE_Y - TOP_Y)) * MAX_Y;
                              const next = Math.max(0, Math.min(MAX_Y, Math.round(raw)));
                              setState((s) => ({
                                terms: s.terms.map((old, i) => (i === idx - 1 ? next : old)),
                                checked: false,
                              }));
                            }}
                          />
                        )}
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
