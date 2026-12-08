"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BUTACA_SRC = "/lesson/notebook/progresiones-3eso/butaca-teatro.png";

function ButacaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 11} y={y - 14} width={22} height={16} rx={4} fill="#fce4e2" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 13} y={y - 2} width={26} height={9} rx={3} fill={INK.red} fillOpacity={0.28} stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 9} y1={y + 7} x2={x - 9} y2={y + 13} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x + 9} y1={y + 7} x2={x + 9} y2={y + 13} stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

const SUB_DIGITS = "₀₁₂₃₄₅₆₇₈₉";
/** Subíndice tipográfico de un natural: 12 → «₁₂». */
const sub = (n: number) => String(n).replace(/\d/g, (d) => SUB_DIGITS[Number(d)]!);

const MAX_DIST = 12;
const LEFT = 78;
const RIGHT = 446;
const xDist = (m: number) => LEFT + (m / MAX_DIST) * (RIGHT - LEFT);

type State = { distances: number[]; checked: boolean };
const INITIAL: State = { distances: [5, 7, 10], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const distances =
    Array.isArray(s.distances) && s.distances.length === 3
      ? s.distances.map((v) => Math.round(num(v, 6, 0, MAX_DIST) * 2) / 2)
      : INITIAL.distances;
  return { distances, checked: s.checked === true };
};

export function checkTheaterRows(d2: number, d3: number, d4: number) {
  if (Math.abs(d2 - 6) > 1e-9) {
    return {
      ok: false,
      message: `La fila 2 está a ${es(d2)} m. Entre la fila 1 (4,5 m) y la 5 (10,5 m) hay 4 pasos: d = (10,5 − 4,5) : 4 = 1,5 m, así que la fila 2 va a 6 m.`,
    };
  }
  if (Math.abs(d3 - 7.5) > 1e-9) {
    return {
      ok: false,
      message: `La fila 3 está a ${es(d3)} m. Con d = 1,5 m, desde 6 m avanza a 7,5 m.`,
    };
  }
  if (Math.abs(d4 - 9) > 1e-9) {
    return {
      ok: false,
      message: `La fila 4 está a ${es(d4)} m. Sumando 1,5 m más a 7,5 m queda en 9 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con d = 1,5 m entre filas consecutivas, las distancias son 4,5; 6; 7,5; 9 y 10,5 m.",
  };
}

/** Recta ampliada entre 5,80 y 5,95 para la progresión decimal. */
const xDec = (v: number) => 110 + ((v - 5.8) / 0.15) * 330;

export default function T16ProgresionesAritmeticas() {
  const [state, setState] = useNotebookState("n3e-16", INITIAL, validate);
  const [d2, d3, d4] = state.distances as [number, number, number];
  const result = state.checked ? checkTheaterRows(d2, d3, d4) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar siempre lo mismo",
      beats: 3,
      tutor: {
        say: ["En una progresión aritmética siempre se suma la misma diferencia d."],
        doubts: [
          {
            id: "negativa",
            label: "¿Puede ser d negativa o decimal?",
            message: "Sí: si d < 0 la sucesión decrece, y también puede valer un decimal como 0,04.",
          },
        ],
      },
    },
    {
      title: "Término general",
      beats: 3,
      tutor: {
        say: ["De a₁ a aₙ hay n − 1 pasos de longitud d: por eso aₙ = a₁ + (n − 1) · d."],
        doubts: [
          {
            id: "menos-uno",
            label: "¿Por qué n − 1 y no n?",
            message: "Porque el primer término a₁ no da ningún salto; para llegar a a₄ solo das 3 saltos de amplitud d.",
          },
        ],
      },
    },
    {
      title: "Conociendo dos términos",
      beats: 3,
      tutor: {
        say: ["Entre dos términos conocidos hay tantos saltos de amplitud d como lugares los separan: de a₂ a a₅ hay 5 − 2 = 3 saltos."],
        doubts: [
          {
            id: "retroceder",
            label: "¿Cómo hallo a₁ desde a₂?",
            message: "Resta una diferencia d: a₁ = a₂ − d.",
          },
        ],
      },
    },
    {
      title: "Las filas del teatro",
      done: solved,
      tutor: {
        say: ["Halla primero la diferencia d entre la fila 1 y la fila 5, y reparte las filas intermedias."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De la fila 1 a la 5 hay 4 pasos: (10,5 − 4,5) : 4 = 1,5 m cada paso.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-16"
      title="Progresiones aritméticas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pos = [2, 5, 8, 11, 14];
          const dec = [9, 7, 5, 3, 1, -1];
          return (
            <>
              <PageHeading eyebrow="Explicar · diferencia constante d">Sumar siempre lo mismo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>progresión aritmética</strong> pasa de cada término al siguiente sumando siempre un número fijo, la{" "}
                    <strong>diferencia d</strong>.
                  </p>
                  <Note tone="blue">2, 5, 8, 11, 14, … → d = 3 (creciente).</Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">9, 7, 5, 3, 1, −1, … → d = −2 (decreciente).</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">5,83; 5,87; 5,91; … → d = 0,04 (también puede ser decimal).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de progresiones aritméticas creciente, decreciente y decimal">
                    <text x={32} y={32} fontSize={13} fill={C.curve}>
                      Creciente (d = 3):
                    </text>
                    <line x1={32} y1={108} x2={448} y2={108} stroke={C.ink} strokeWidth={1.3} />
                    {pos.map((v, i) => {
                      const cx = 64 + i * 86;
                      const h = v * 4;
                      return (
                        <g key={i}>
                          <rect x={cx - 14} y={108 - h} width={28} height={h} rx={3} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.5} />
                          <text x={cx} y={108 - h - 6} textAnchor="middle" fontSize={13} fill={C.curve}>
                            {v}
                          </text>
                          {i < pos.length - 1 && (
                            <text x={cx + 43} y={96} textAnchor="middle" fontSize={12} fill={C.curve}>
                              +3
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <text x={32} y={142} fontSize={13} fill={INK.red}>
                          Decreciente (d = −2):
                        </text>
                        <line x1={32} y1={210} x2={448} y2={210} stroke={C.ink} strokeDasharray="4 4" strokeWidth={1.2} />
                        {dec.map((v, i) => {
                          const cx = 56 + i * 72;
                          const h = Math.abs(v) * 5;
                          const y = v >= 0 ? 210 - h : 210;
                          const col = v >= 0 ? C.point : INK.red;
                          return (
                            <g key={i}>
                              <rect x={cx - 12} y={y} width={24} height={Math.max(4, h)} rx={3} fill={`${col}2e`} stroke={col} strokeWidth={1.5} />
                              <text x={cx} y={v >= 0 ? y - 6 : y + h + 14} textAnchor="middle" fontSize={12} fill={col}>
                                {es(v)}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={32} y={276} fontSize={13} fill={C.point}>
                          d = 0,04
                        </text>
                        <line x1={xDec(5.8)} y1={272} x2={xDec(5.95)} y2={272} stroke={C.ink} strokeWidth={1.3} />
                        {Array.from({ length: 16 }, (_, k) => (
                          <line
                            key={k}
                            x1={xDec(5.8 + k / 100)}
                            y1={k % 5 === 0 ? 266 : 269}
                            x2={xDec(5.8 + k / 100)}
                            y2={k % 5 === 0 ? 278 : 275}
                            stroke={C.ink}
                            strokeWidth={1}
                          />
                        ))}
                        {[5.83, 5.87, 5.91].map((v, i) => (
                          <g key={v}>
                            <circle cx={xDec(v)} cy={272} r={5} fill={C.point} />
                            <text x={xDec(v)} y={296} textAnchor="middle" fontSize={12} fill={C.point}>
                              {es(v)}
                            </text>
                            <path
                              d={`M ${xDec(v)} 264 Q ${xDec(v + 0.02)} 238 ${xDec(v + 0.04)} 264`}
                              fill="none"
                              stroke={C.point}
                              strokeWidth={1.6}
                              strokeDasharray={i === 2 ? "4 3" : undefined}
                            />
                            <text x={xDec(v + 0.02)} y={246} textAnchor="middle" fontSize={11} fill={C.point}>
                              +0,04
                            </text>
                          </g>
                        ))}
                        <circle cx={xDec(5.95)} cy={272} r={5} fill="none" stroke={C.point} strokeWidth={1.5} strokeDasharray="3 2" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ns = [1, 2, 3, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · n − 1 saltos desde a₁">Término general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para llegar desde a<sub>1</sub> hasta a<sub>n</sub> se dan <strong>n − 1</strong> pasos de amplitud d:
                  </p>
                  <Formula tex={String.raw`a_n = a_1 + (n - 1) \cdot d`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ejemplo con <strong>1, 6, 11, 16, …</strong> (a<sub>1</sub> = 1, d = 5):
                    </p>
                    <Formula tex={String.raw`a_n = 1 + (n - 1) \cdot 5 = 5n - 4`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`a_{100} = 5 \cdot 100 - 4 = 496`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de a_n sumando n-1 bloques de diferencia d">
                    <line x1={48} y1={258} x2={440} y2={258} stroke={C.ink} strokeWidth={1.5} />
                    {ns.map((n, i) => {
                      const cx = 92 + i * 94;
                      const unit = 11;
                      const baseH = unit;
                      const stepH = 5 * unit;
                      const steps = beat >= 1 ? n - 1 : 0;
                      const totalH = baseH + steps * stepH;
                      return (
                        <g key={n}>
                          <rect x={cx - 22} y={258 - baseH} width={44} height={baseH} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.6} />
                          {Array.from({ length: steps }, (_, s) => (
                            <rect
                              key={s}
                              x={cx - 22}
                              y={258 - baseH - (s + 1) * stepH}
                              width={44}
                              height={stepH - 1.5}
                              rx={2}
                              fill={`${C.point}30`}
                              stroke={C.point}
                              strokeWidth={1.5}
                            />
                          ))}
                          <text x={cx} y={258 - totalH - 8} textAnchor="middle" fontSize={14} fill={steps > 0 ? C.point : C.curve}>
                            {1 + steps * 5}
                          </text>
                          <text x={cx} y={278} textAnchor="middle" fontSize={13} fill={C.ink}>
                            a{sub(n)}
                          </text>
                          <text x={cx} y={296} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {n - 1} {n - 1 === 1 ? "paso" : "pasos"}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <text x={240} y={32} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        a₁₀₀ = 1 + 99 pasos de 5 = 496
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const pts = [
            { n: 1, val: 7, known: false },
            { n: 2, val: 10, known: true },
            { n: 3, val: 13, known: false },
            { n: 4, val: 16, known: false },
            { n: 5, val: 19, known: true },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · pasos entre dos datos">Conociendo dos términos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si conocemos a<sub>p</sub> y a<sub>q</sub>, entre ambos hay <strong>q − p</strong> pasos de amplitud d:
                  </p>
                  <Formula tex={String.raw`d = \dfrac{a_q - a_p}{q - p}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con <strong>a<sub>2</sub> = 10</strong> y <strong>a<sub>5</sub> = 19</strong> hay 5 − 2 = 3 pasos:
                    </p>
                    <Formula tex={String.raw`d = \dfrac{19 - 10}{5 - 2} = 3`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`a_1 = a_2 - d = 7 \;\Rightarrow\; a_n = 3n + 4`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hallar la diferencia d entre a_2 = 10 y a_5 = 19">
                    <line x1={48} y1={220} x2={438} y2={220} stroke={C.ink} strokeWidth={1.6} />
                    {pts.map((p, i) => {
                      const cx = 76 + i * 82;
                      const show = p.known || (beat >= 1 && p.n > 2) || (beat >= 2 && p.n === 1);
                      const col = p.known ? C.curve : p.n === 1 ? C.tangent : C.point;
                      return (
                        <g key={p.n}>
                          <line x1={cx} y1={214} x2={cx} y2={226} stroke={C.ink} strokeWidth={1.5} />
                          <text x={cx} y={244} textAnchor="middle" fontSize={13} fill={C.ink}>
                            a{sub(p.n)}
                          </text>
                          {show && (
                            <>
                              <circle cx={cx} cy={220} r={6} fill={col} />
                              <text x={cx} y={200} textAnchor="middle" fontSize={15} fill={col}>
                                {p.val}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        {[1, 2, 3].map((k) => {
                          const x0 = 76 + k * 82;
                          const x1 = x0 + 82;
                          return (
                            <g key={k}>
                              <path d={`M ${x0} 174 Q ${(x0 + x1) / 2} 138 ${x1} 174`} fill="none" stroke={C.point} strokeWidth={2} />
                              <text x={(x0 + x1) / 2} y={144} textAnchor="middle" fontSize={12} fill={C.point}>
                                +3
                              </text>
                            </g>
                          );
                        })}
                        <text x={281} y={106} textAnchor="middle" fontSize={14} fill={C.point}>
                          3 pasos suman 19 − 10 = 9 → d = 3
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <path d="M 158 258 Q 117 292 76 258" fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={117} y={294} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          −3 → a₁ = 7
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const lanes = [
          { row: 1, fixed: true, value: 4.5, y: 74, label: "Fila 1 (dato)" },
          { row: 2, fixed: false, value: d2, idx: 0, y: 120, label: "Distancia fila 2" },
          { row: 3, fixed: false, value: d3, idx: 1, y: 166, label: "Distancia fila 3" },
          { row: 4, fixed: false, value: d4, idx: 2, y: 212, label: "Distancia fila 4" },
          { row: 5, fixed: true, value: 10.5, y: 258, label: "Fila 5 (dato)" },
        ] as const;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Las filas del teatro</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En un teatro, la <strong>fila 1</strong> está a <strong>4,5 m</strong> del escenario y la <strong>fila 5</strong> a{" "}
                  <strong>10,5 m</strong>. Arrastra las filas <strong>2, 3 y 4</strong> para que todas guarden la misma separación.
                </p>
                <Note tone="blue">Cada salto ajusta 0,5 m. Calcula primero la diferencia d entre filas consecutivas.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancias de las cinco filas del teatro al escenario">
                  <rect x={6} y={54} width={26} height={224} rx={6} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.4} pointerEvents="none" />
                  <text
                    x={23}
                    y={166}
                    textAnchor="middle"
                    fontSize={12}
                    fill={C.curve}
                    transform="rotate(-90 23 166)"
                    pointerEvents="none"
                  >
                    ESCENARIO (0 m)
                  </text>
                  {[0, 2, 4, 6, 8, 10, 12].map((m) => (
                    <g key={m} pointerEvents="none">
                      <line x1={xDist(m)} y1={52} x2={xDist(m)} y2={278} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={xDist(m)} y={298} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {m} m
                      </text>
                    </g>
                  ))}

                  {lanes.map((lane) => {
                    const cx = xDist(lane.value);
                    const col = lane.fixed ? C.curve : solved ? C.tangent : C.point;
                    // Junto al borde derecho la cota pasa al otro lado de la butaca.
                    const nearEnd = cx > RIGHT - 44;
                    return (
                      <g key={lane.row}>
                        <line
                          x1={LEFT}
                          y1={lane.y}
                          x2={RIGHT}
                          y2={lane.y}
                          stroke={C.ink}
                          strokeOpacity={0.18}
                          strokeWidth={1.6}
                          pointerEvents="none"
                        />
                        <text x={LEFT - 16} y={lane.y + 4} textAnchor="end" fontSize={12} fill={lane.fixed ? C.curve : C.ink} pointerEvents="none">
                          Fila {lane.row}
                        </text>
                        <Sketch
                          src={BUTACA_SRC}
                          x={cx}
                          y={lane.y - 14}
                          w={26}
                          h={26}
                          opacity={0.9}
                          fallback={<ButacaFallback x={cx} y={lane.y - 14} />}
                        />
                        <text
                          x={nearEnd ? cx - 18 : cx + 18}
                          y={lane.y - 10}
                          textAnchor={nearEnd ? "end" : "start"}
                          fontSize={12}
                          fill={col}
                          pointerEvents="none"
                        >
                          {es(lane.value)} m
                        </text>
                        {lane.fixed ? (
                          <circle cx={cx} cy={lane.y} r={5} fill={C.curve} pointerEvents="none" />
                        ) : (
                          <DraggablePoint
                            x={cx}
                            y={lane.y}
                            label={lane.label}
                            color={col}
                            step={(RIGHT - LEFT) / (MAX_DIST * 2)}
                            onMove={(mx) => {
                              const raw = ((mx - LEFT) / (RIGHT - LEFT)) * MAX_DIST;
                              const snapped = Math.max(0, Math.min(MAX_DIST, Math.round(raw * 2) / 2));
                              setState((s) => ({
                                distances: s.distances.map((old, i) => (i === lane.idx ? snapped : old)),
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
