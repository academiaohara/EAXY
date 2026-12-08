"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

/** Fichas de álgebra: cuadrado x² (lado TX), tira x (TX por TU) y cuadradito 1 (TU). */
const TX = 56;
const TU = 18;

type TileKind = "sq" | "x" | "u";

const tileStep = (kind: TileKind) => (kind === "sq" ? TX + 6 : kind === "x" ? TU + 5 : TU + 4);
const groupWidth = (kind: TileKind, n: number) => Math.abs(n) * tileStep(kind) - (tileStep(kind) - (kind === "sq" ? TX : TU));

/** |n| fichas iguales en fila; si n < 0 van rojas y discontinuas (signo menos). */
function TileGroup({ kind, n, x0, y0 }: { kind: TileKind; n: number; x0: number; y0: number }) {
  const neg = n < 0;
  const base = kind === "sq" ? C.point : kind === "x" ? C.curve : C.secant;
  const col = neg ? C.derivative : base;
  const w = kind === "sq" ? TX : TU;
  const h = kind === "u" ? TU : TX;
  const y = kind === "u" ? y0 + TX - TU : y0;
  return (
    <g pointerEvents="none">
      {Array.from({ length: Math.abs(n) }, (_, i) => (
        <rect
          key={i}
          x={x0 + i * tileStep(kind)}
          y={y}
          width={w}
          height={h}
          fill={`${col}33`}
          stroke={col}
          strokeWidth={1.6}
          strokeDasharray={neg ? "4 3" : undefined}
        />
      ))}
    </g>
  );
}

/** Formatea un polinomio ax² + bx + c en notación española con menos tipográfico. */
export function formatPoly(x2: number, x: number, u: number) {
  const parts: string[] = [];
  const push = (coef: number, lit: string) => {
    if (coef === 0) return;
    const abs = Math.abs(coef);
    const numTxt = lit === "" || abs !== 1 ? String(abs) : "";
    const body = `${numTxt}${lit}`;
    if (parts.length === 0) {
      parts.push(coef < 0 ? `−${body}` : body);
    } else {
      parts.push(coef < 0 ? `− ${body}` : `+ ${body}`);
    }
  };
  push(x2, "x²");
  push(x, "x");
  push(u, "");
  return parts.length > 0 ? parts.join(" ") : "0";
}

type State = { x2: number; x: number; u: number; checked: boolean };
const INITIAL: State = { x2: 1, x: 0, u: 1, checked: false };
const clampTile = (v: unknown, fb: number) => Math.round(num(v, fb, -4, 4));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x2: clampTile(s.x2, INITIAL.x2),
    x: clampTile(s.x, INITIAL.x),
    u: clampTile(s.u, INITIAL.u),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir con fichas un trinomio de grado 2 (coeficiente de x² positivo),
 * término independiente −2 y valor numérico P(1) = 0.
 */
/** «1 + 2 − 2»: los coeficientes no nulos sumados con su signo. */
const signedSum = (coefs: number[]) =>
  coefs
    .filter((c) => c !== 0)
    .map((c, i) => (i === 0 ? es(c) : c < 0 ? `− ${es(-c)}` : `+ ${es(c)}`))
    .join(" ") || "0";

export function checkPolynomialMat(x2: number, x: number, u: number) {
  if (x2 <= 0) {
    return {
      ok: false,
      message: x2 === 0
        ? "Sin fichas x² el polinomio no es de grado 2. Añade fichas +x²."
        : "Las fichas x² son negativas: el coeficiente de x² debe ser positivo. Cambia las fichas −x² por +x².",
    };
  }
  if (u !== -2) {
    return {
      ok: false,
      message: `El término independiente es ${es(u)} y debe ser −2: dos cuadraditos −1.`,
    };
  }
  if (x === 0) {
    return {
      ok: false,
      message: `La expresión ${formatPoly(x2, 0, u)} solo tiene dos términos (binomio). Añade fichas +x o −x para que sea un trinomio.`,
    };
  }
  const valAt1 = x2 + x + u;
  if (valAt1 !== 0) {
    return {
      ok: false,
      message: `Con x = 1, cada ficha vale 1 con su signo: P(1) = ${signedSum([x2, x, u])} = ${es(valAt1)}, y debe valer 0.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: ${formatPoly(x2, x, u)} es un trinomio de grado 2, término independiente −2 y P(1) = 0.`,
  };
}

export default function E30Polinomios() {
  const [state, setState] = useNotebookState("n2e-30", INITIAL, validate);
  const result = state.checked ? checkPolynomialMat(state.x2, state.x, state.u) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Términos, binomios y trinomios",
      beats: 3,
      tutor: {
        say: ["Un polinomio suma o resta monomios no semejantes, llamados términos."],
        doubts: [
          {
            id: "nombres",
            label: "¿Qué es un binomio o un trinomio?",
            message: "Un binomio tiene dos términos (−3ab + 4b) y un trinomio tiene tres (x² − 3x + 1).",
          },
        ],
      },
    },
    {
      title: "Grado y término independiente",
      beats: 3,
      tutor: {
        say: ["El grado del polinomio es el mayor de los grados de sus términos."],
        doubts: [
          {
            id: "independiente",
            label: "¿Y si no hay número suelto?",
            message: "Entonces el polinomio no tiene término independiente (su término independiente es 0), como −3ab + 4b.",
          },
        ],
      },
    },
    {
      title: "Valor numérico de un polinomio",
      beats: 3,
      tutor: {
        say: ["Sustituye la x entre paréntesis, sobre todo cuando es negativa."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué (−1)² da +1?",
            message: "Porque (−1) · (−1) = +1. En 2x² − 3x + 1 con x = −1, tanto 2·(−1)² como −3·(−1) salen positivos.",
          },
        ],
      },
    },
    {
      title: "Construye el trinomio",
      done: solved,
      tutor: {
        say: ["Pulsa en los botones de las fichas para poner o quitar +x², −x², +x, −x, +1 y −1 sobre el tapete."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pon primero dos fichas −1 para el término independiente −2. Luego añade +x² y +x (u otra combinación) para que sumen 0 cuando x = 1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-30"
      title="Polinomios"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const examples: { groups: { kind: TileKind; n: number; label: string }[][]; caption: string }[] = [
            {
              groups: [[{ kind: "sq", n: 1, label: "x²" }], [{ kind: "x", n: -3, label: "−3x" }], [{ kind: "u", n: 1, label: "+1" }]],
              caption: "3 términos: trinomio",
            },
            {
              groups: [[{ kind: "x", n: 2, label: "2x" }], [{ kind: "u", n: 5, label: "+5" }]],
              caption: "2 términos: binomio",
            },
            {
              groups: [
                [
                  { kind: "x", n: 2, label: "" },
                  { kind: "x", n: 3, label: "5x" },
                ],
                [{ kind: "u", n: 1, label: "+1" }],
              ],
              caption: "2x y 3x son semejantes: van juntos. 2 términos",
            },
          ];
          const ex = examples[Math.min(beat, 2)]!;
          let cursor = 60;
          const frames = ex.groups.map((group) => {
            const x0 = cursor;
            const parts = group.map((g) => {
              const px = cursor;
              cursor += groupWidth(g.kind, g.n) + 10;
              return { ...g, px };
            });
            const width = cursor - 10 - x0;
            cursor += 34;
            return { x0, width, parts, label: group[group.length - 1]!.label };
          });
          return (
            <>
              <PageHeading eyebrow="Explicar · suma de monomios no semejantes">Términos, binomios y trinomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>polinomio</strong> es una suma de monomios <strong>no semejantes</strong>. Cada uno es un <strong>término</strong>: en fichas, cada grupo de fichas iguales.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^2 - 3x + 1 \quad \text{(trinomio)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x + 5 \quad \text{(binomio)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Antes de contar términos se juntan los semejantes:</p>
                    <Formula tex="2x + 3x + 1 = 5x + 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Fichas de álgebra: ${ex.caption}`}>
                    {frames.map((f, i) => (
                      <g key={`${beat}-${i}`}>
                        <rect
                          x={f.x0 - 10}
                          y={98}
                          width={f.width + 20}
                          height={TX + 24}
                          rx={10}
                          fill="none"
                          stroke={C.muted}
                          strokeDasharray="5 4"
                        />
                        {f.parts.map((p, k) => (
                          <TileGroup key={k} kind={p.kind} n={p.n} x0={p.px} y0={110} />
                        ))}
                        <text x={f.x0 + f.width / 2} y={110 + TX + 40} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink}>
                          {f.label}
                        </text>
                      </g>
                    ))}
                    <text x={240} y={62} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                      {ex.caption}
                    </text>
                  </svg>
                  <p className="nb-caption">Cuadrado: x². Tira: x. Cuadradito: 1. En rojo discontinuo, con signo menos.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const towers: { term: string; blocks: ("x" | "y")[]; cx: number }[] = [
            { term: "2x⁴", blocks: ["x", "x", "x", "x"], cx: 120 },
            { term: "−x²y³", blocks: ["x", "x", "y", "y", "y"], cx: 240 },
            { term: "+7", blocks: [], cx: 360 },
          ];
          const BASE = 250;
          const B = 26;
          return (
            <>
              <PageHeading eyebrow="Explicar · el término de mayor grado">Grado y término independiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>grado</strong> de un polinomio es el mayor de los grados de sus términos. Cada torre apila las letras de un término:
                  </p>
                  <Formula tex="2x^4 - x^2y^3 + 7" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Grados: 4, <strong>2 + 3 = 5</strong> y 0. La torre más alta manda: el polinomio es de <strong>grado 5</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El número sin letras, +7, es el término independiente. Su grado es 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torres de letras de 2x⁴, −x²y³ y 7: grados 4, 5 y 0">
                    <line x1={60} y1={BASE} x2={420} y2={BASE} stroke={C.ink} strokeWidth={1.8} />
                    {towers.map((t, ti) => {
                      const top = ti === 1 && beat >= 1;
                      const indep = ti === 2 && beat >= 2;
                      return (
                        <g key={t.term}>
                          {t.blocks.map((b, i) => {
                            const col = top ? C.tangent : b === "x" ? C.curve : C.point;
                            return (
                              <g key={i}>
                                <rect x={t.cx - B / 2} y={BASE - (i + 1) * (B + 2)} width={B} height={B} rx={3} fill={`${col}2b`} stroke={col} strokeWidth={1.6} />
                                <text x={t.cx} y={BASE - (i + 1) * (B + 2) + 18} textAnchor="middle" fontSize={14} fill={col}>
                                  {b}
                                </text>
                              </g>
                            );
                          })}
                          {t.blocks.length === 0 && <circle cx={t.cx} cy={BASE} r={5} fill={indep ? C.tangent : C.secant} />}
                          <text x={t.cx} y={BASE + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
                            {t.term}
                          </text>
                          {beat >= 1 && t.blocks.length > 0 && (
                            <text
                              x={t.cx}
                              y={BASE - t.blocks.length * (B + 2) - 12}
                              textAnchor="middle"
                              fontSize={15}
                              fontWeight={top ? 700 : 500}
                              fill={top ? C.tangent : C.muted}
                            >
                              {top ? "grado 5: el mayor" : `grado ${t.blocks.length}`}
                            </text>
                          )}
                          {indep && (
                            <text x={t.cx} y={BASE - 16} textAnchor="middle" fontSize={15} fill={C.tangent}>
                              grado 0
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

        if (page === 2) {
          const ROW = 52;
          const OUT = 170;
          const unit = (key: string, x: number, y: number, col = C.secant) => (
            <rect key={key} x={x} y={y} width={TU} height={TU} fill={`${col}55`} stroke={col} strokeWidth={1.4} />
          );
          const sqX = [40, 102];
          const stripX = [178, 201, 224];
          const oneX = 280;
          return (
            <>
              <PageHeading eyebrow="Explicar · evaluar con cuidado en los signos">Valor numérico de un polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Calculamos <strong>P(x) = 2x² − 3x + 1</strong> para x = −1. Cada letra se cambia por (−1):
                  </p>
                  <Formula tex="P(-1) = 2(-1)^2 - 3(-1) + 1" />
                  <Reveal at={1} beat={beat}>
                    <p>Cada cuadrado x² vale (−1)² = +1:</p>
                    <Formula tex="2 \cdot (-1)^2 = 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada tira −x vale −(−1) = +1. Se suman todas las unidades:</p>
                    <Formula tex="P(-1) = 2 + 3 + 1 = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 2x² − 3x + 1 convertidas en unidades para x = −1: 6 unidades">
                    <g opacity={beat >= 1 ? 0.45 : 1}>
                      <TileGroup kind="sq" n={2} x0={sqX[0]!} y0={ROW} />
                    </g>
                    <g opacity={beat >= 2 ? 0.45 : 1}>
                      <TileGroup kind="x" n={-3} x0={stripX[0]!} y0={ROW} />
                    </g>
                    <TileGroup kind="u" n={1} x0={oneX} y0={ROW} />
                    <text x={350} y={ROW + 34} fontSize={16} fill={C.muted}>
                      x = −1
                    </text>

                    {beat >= 1 &&
                      sqX.map((x, i) => (
                        <g key={`s${i}`}>
                          <line x1={x + TX / 2} y1={ROW + TX + 6} x2={x + TX / 2} y2={OUT - 8} stroke={C.point} strokeWidth={1.4} markerEnd="url(#e30-arrow)" />
                          {unit(`su${i}`, x + TX / 2 - TU / 2, OUT)}
                        </g>
                      ))}
                    {beat >= 1 && (
                      <text x={sqX[0]! + 59} y={OUT + 44} textAnchor="middle" fontSize={14} fill={C.point}>
                        (−1)² = +1
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        {stripX.map((x, i) => (
                          <g key={`x${i}`}>
                            <line x1={x + TU / 2} y1={ROW + TX + 6} x2={x + TU / 2} y2={OUT - 8} stroke={C.derivative} strokeWidth={1.4} markerEnd="url(#e30-arrow)" />
                            {unit(`xu${i}`, x, OUT)}
                          </g>
                        ))}
                        <text x={stripX[1]! + TU / 2} y={OUT + 44} textAnchor="middle" fontSize={14} fill={C.derivative}>
                          −(−1) = +1
                        </text>
                        <line x1={oneX + TU / 2} y1={ROW + TX + 6} x2={oneX + TU / 2} y2={OUT - 8} stroke={C.secant} strokeWidth={1.4} markerEnd="url(#e30-arrow)" />
                        {unit("one", oneX, OUT)}
                        <text x={240} y={282} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                          6 unidades: P(−1) = 6
                        </text>
                      </g>
                    )}
                    <defs>
                      <marker id="e30-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
                      </marker>
                    </defs>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exprText = formatPoly(state.x2, state.x, state.u);
        const stepTile = (key: "x2" | "x" | "u", delta: number) =>
          setState((s) => ({
            ...s,
            [key]: clampTile(s[key] + delta, s[key]),
            checked: false,
          }));

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el trinomio</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Pon fichas en el tapete hasta construir un polinomio que cumpla las tres condiciones:
                </p>
                <ul>
                  <li>es un trinomio de grado 2, con coeficiente de x² positivo;</li>
                  <li>su término independiente es −2;</li>
                  <li>su valor numérico para x = 1 es P(1) = 0.</li>
                </ul>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tapete de fichas para construir el trinomio">
                  {/* Botones de fichas arriba */}
                  <g data-notebook-interactive="true">
                    {(
                      [
                        { key: "x2", delta: 1, label: "+x²", x: 40, col: C.point },
                        { key: "x2", delta: -1, label: "−x²", x: 108, col: C.derivative },
                        { key: "x", delta: 1, label: "+x", x: 184, col: C.curve },
                        { key: "x", delta: -1, label: "−x", x: 252, col: C.derivative },
                        { key: "u", delta: 1, label: "+1", x: 328, col: C.secant },
                        { key: "u", delta: -1, label: "−1", x: 396, col: C.derivative },
                      ] as const
                    ).map((btn) => (
                      <g
                        key={btn.label}
                        role="button"
                        tabIndex={0}
                        aria-label={`Añadir ficha ${btn.label}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => stepTile(btn.key, btn.delta)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            stepTile(btn.key, btn.delta);
                          }
                        }}
                      >
                        <rect
                          x={btn.x}
                          y={24}
                          width={58}
                          height={36}
                          rx={8}
                          fill={`${btn.col}22`}
                          stroke={btn.col}
                          strokeWidth={1.8}
                        />
                        <text x={btn.x + 29} y={48} textAnchor="middle" fontSize={16} fontWeight={600} fill={btn.col} pointerEvents="none">
                          {btn.label}
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* Tapete con tres zonas */}
                  <rect x={28} y={76} width={424} height={186} rx={14} fill="#f8fafc" stroke="#e3e5f3" strokeWidth={1.6} pointerEvents="none" />

                  {/* Zona x² */}
                  <g pointerEvents="none">
                    <text x={100} y={98} textAnchor="middle" fontSize={13} fill={C.muted}>
                      x²
                    </text>
                    {Array.from({ length: Math.abs(state.x2) }, (_, i) => {
                      const pos = state.x2 > 0;
                      const col = pos ? C.point : C.derivative;
                      const gx = 46 + (i % 2) * 54;
                      const gy = 110 + Math.floor(i / 2) * 54;
                      return (
                        <g key={i}>
                          <rect
                            x={gx}
                            y={gy}
                            width={46}
                            height={46}
                            rx={5}
                            fill={`${col}2e`}
                            stroke={col}
                            strokeDasharray={pos ? undefined : "4 3"}
                            strokeWidth={1.8}
                          />
                          <text x={gx + 23} y={gy + 28} textAnchor="middle" fontSize={14} fontWeight={600} fill={col}>
                            {pos ? "+x²" : "−x²"}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  {/* Zona x */}
                  <g pointerEvents="none">
                    <text x={240} y={98} textAnchor="middle" fontSize={13} fill={C.muted}>
                      x
                    </text>
                    {Array.from({ length: Math.abs(state.x) }, (_, i) => {
                      const pos = state.x > 0;
                      const col = pos ? C.curve : C.derivative;
                      const gx = 186 + i * 28;
                      return (
                        <g key={i}>
                          <rect
                            x={gx}
                            y={114}
                            width={22}
                            height={96}
                            rx={4}
                            fill={`${col}2e`}
                            stroke={col}
                            strokeDasharray={pos ? undefined : "4 3"}
                            strokeWidth={1.8}
                          />
                          <text x={gx + 11} y={166} textAnchor="middle" fontSize={12} fontWeight={600} fill={col}>
                            {pos ? "+x" : "−x"}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  {/* Zona 1 */}
                  <g pointerEvents="none">
                    <text x={380} y={98} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1
                    </text>
                    {Array.from({ length: Math.abs(state.u) }, (_, i) => {
                      const pos = state.u > 0;
                      const col = pos ? C.secant : C.derivative;
                      const gx = 342 + (i % 2) * 38;
                      const gy = 114 + Math.floor(i / 2) * 38;
                      return (
                        <g key={i}>
                          <rect
                            x={gx}
                            y={gy}
                            width={30}
                            height={30}
                            rx={5}
                            fill={`${col}2e`}
                            stroke={col}
                            strokeDasharray={pos ? undefined : "4 3"}
                            strokeWidth={1.8}
                          />
                          <text x={gx + 15} y={gy + 20} textAnchor="middle" fontSize={13} fontWeight={600} fill={col}>
                            {pos ? "+1" : "−1"}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <text x={240} y={294} textAnchor="middle" fontSize={17} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    P(x) = {exprText}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
