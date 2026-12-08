"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const LOTE_SRC = "/lesson/notebook/algebra-2eso/lote-cajas.png";

function LoteFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 12} width={40} height={24} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={C.curve} strokeWidth={2} />
      <line x1={x - 20} y1={y} x2={x + 20} y2={y} stroke={C.curve} strokeWidth={2} />
    </g>
  );
}

/** Fichas de 4x² + 6x: lado x = AX, ancho de la unidad = AU. */
const AX = 52;
const AU = 18;
/** Esquina del rectángulo 2x por (2x + 3) cuando las fichas ya están juntas. */
const AR_X = 160;
const AR_Y = 92;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Hoja 2: 4 cuadrados x² y 6 tiras x. En el paso 0 están sueltos; en el 1 se
 * juntan en un rectángulo de altura 2x; en el 2 se rotula la base 2x + 3.
 */
function AreaTiles({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat);
  const squares = Array.from({ length: 4 }, (_, i) => ({
    x: lerp(30 + i * (AX + 8), AR_X + (i % 2) * AX, t),
    y: lerp(56, AR_Y + Math.floor(i / 2) * AX, t),
  }));
  const strips = Array.from({ length: 6 }, (_, j) => ({
    x: lerp(30 + 4 * (AX + 8) + 16 + j * (AU + 6), AR_X + 2 * AX + (j % 3) * AU, t),
    y: lerp(56, AR_Y + Math.floor(j / 3) * AX, t),
  }));
  const together = beat >= 1 && t > 0.98;
  const right = AR_X + 2 * AX + 3 * AU;
  const bottom = AR_Y + 2 * AX;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 4x² + 6x juntas en un rectángulo de altura 2x y base 2x + 3">
      <g pointerEvents="none">
        {squares.map((p, i) => (
          <rect key={`s${i}`} x={p.x} y={p.y} width={AX} height={AX} fill={`${C.point}2e`} stroke={C.point} strokeWidth={1.6} />
        ))}
        {strips.map((p, j) => (
          <rect key={`t${j}`} x={p.x} y={p.y} width={AU} height={AX} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
        ))}

        {beat === 0 && (
          <>
            <text x={30 + (4 * (AX + 8) - 8) / 2} y={56 + AX + 26} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.point}>
              4x²
            </text>
            <text x={30 + 4 * (AX + 8) + 16 + (6 * (AU + 6) - 6) / 2} y={56 + AX + 26} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
              6x
            </text>
          </>
        )}

        {together && (
          <g>
            <path d={`M${AR_X - 10},${AR_Y} h-8 V${bottom} h8`} fill="none" stroke={C.tangent} strokeWidth={2} />
            <text x={AR_X - 26} y={AR_Y + AX + 6} textAnchor="end" fontSize={18} fontWeight={700} fill={C.tangent}>
              2x
            </text>
          </g>
        )}

        {beat >= 2 && together && (
          <g>
            <path d={`M${AR_X},${AR_Y - 10} v-8 H${AR_X + 2 * AX - 2} v8`} fill="none" stroke={C.point} strokeWidth={1.8} />
            <text x={AR_X + AX} y={AR_Y - 26} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.point}>
              2x
            </text>
            <path d={`M${AR_X + 2 * AX + 2},${AR_Y - 10} v-8 H${right} v8`} fill="none" stroke={C.curve} strokeWidth={1.8} />
            <text x={AR_X + 2 * AX + 1.5 * AU} y={AR_Y - 26} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
              3
            </text>
            <text x={(AR_X + right) / 2} y={bottom + 34} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
              2x · (2x + 3)
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

const MIN_K = 1;
const MAX_K = 12;
const BASE_Y = 248;
const STEP_H = 14;
const yFromK = (k: number) => BASE_Y - k * STEP_H;

type State = { k: number; exp: number; checked: boolean };
const INITIAL: State = { k: 1, exp: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    k: Math.round(num(s.k, INITIAL.k, MIN_K, MAX_K)),
    exp: Math.round(num(s.exp, INITIAL.exp, 0, 2)),
    checked: s.checked === true,
  };
};

const fmtMonUnicode = (coef: number, exp: number) => {
  const lit = exp === 0 ? "" : exp === 1 ? "x" : "x²";
  if (lit === "") return es(coef);
  return coef === 1 ? lit : `${es(coef)}${lit}`;
};

/** Reto: extraer el mayor factor común de 12x² + 18x = 6x(2x + 3). */
export function checkCommonFactor(k: number, exp: number) {
  if (exp === 2) {
    return {
      ok: false,
      message: "El segundo término (18x) solo tiene x¹: no puedes sacar x² como factor común.",
    };
  }
  if (12 % k !== 0 || 18 % k !== 0) {
    const bad = 12 % k !== 0 ? `12 : ${es(k)}` : `18 : ${es(k)}`;
    return {
      ok: false,
      message: `El número ${es(k)} no divide a la vez a 12 y a 18 (${bad} no es exacta): no es un factor común.`,
    };
  }
  if (k < 6) {
    return {
      ok: false,
      message: `${fmtMonUnicode(k, exp)} divide a los dos términos, pero dentro del paréntesis ${es(12 / k)} y ${es(18 / k)} aún comparten un divisor. Busca el m.c.d.(12, 18).`,
    };
  }
  if (exp === 0) {
    return {
      ok: false,
      message: "El número ya es el mayor posible, pero la letra x también está en 12x² y en 18x. Extrae también la x.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: m.c.d.(12, 18) = 6 y la menor potencia común es x¹, luego 12x² + 18x = 6x(2x + 3).",
  };
}

export default function E32FactorComun() {
  const [state, setState] = useNotebookState("n2e-32", INITIAL, validate);
  const result = state.checked ? checkCommonFactor(state.k, state.exp) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La distributiva al revés",
      beats: 3,
      tutor: {
        say: ["Dos rectángulos con la misma altura se juntan en uno solo cuya base es la suma."],
        doubts: [
          {
            id: "distributiva",
            label: "¿Por qué sirve en dos sentidos?",
            message: "a(b + c) = ab + ac reparte el factor; leída de derecha a izquierda, ab + ac = a(b + c) recoge el factor repetido.",
          },
        ],
      },
    },
    {
      title: "Extraer el mayor factor común",
      beats: 3,
      tutor: {
        say: ["Saca el m.c.d. de los coeficientes y las letras comunes con el menor exponente."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo sé si lo he sacado bien?",
            message: "Multiplica el factor de fuera por todo el paréntesis: debes recuperar la expresión inicial sin que quede divisor común dentro.",
          },
        ],
      },
    },
    {
      title: "Cálculo rápido con factor común",
      beats: 3,
      tutor: {
        say: ["Sacar factor común convierte una suma de productos en un producto mucho más sencillo."],
        doubts: [
          {
            id: "resta",
            label: "¿Funciona también con restas?",
            message: "Sí: 25 · 13 − 25 · 3 = 25 · (13 − 3) = 25 · 10 = 250.",
          },
        ],
      },
    },
    {
      title: "Factoriza 12x² + 18x",
      done: solved,
      tutor: {
        say: ["La altura común es el factor que sale fuera; las bases son lo que queda dentro del paréntesis."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca el m.c.d.(12, 18) = 6 y extrae x¹, que es la menor potencia de x presente en ambos términos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-32"
      title="Extracción de factor común"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const gap = beat >= 1 ? 0 : 28;
          return (
            <>
              <PageHeading eyebrow="Explicar · rectángulos que encajan">La distributiva al revés</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>propiedad distributiva</strong> repartía un factor sobre una suma:
                  </p>
                  <Formula tex="a \cdot (b + c) = a \cdot b + a \cdot c" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Leída de derecha a izquierda, es la <strong>extracción de factor común</strong>: dos rectángulos de igual alto se unen en uno solo.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="3 \cdot 4 + 3 \cdot 2 = 3 \cdot (4 + 2) = 18" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos rectángulos de altura a y bases b y c que se juntan">
                    <rect x={80} y={88} width={160} height={120} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2} />
                    <text x={160} y={154} textAnchor="middle" fontSize={20} fill={C.curve}>
                      {beat >= 2 ? "3 · 4" : "a · b"}
                    </text>

                    <rect x={240 + gap} y={88} width={96} height={120} fill={`${C.point}24`} stroke={C.point} strokeWidth={2} />
                    <text x={288 + gap} y={154} textAnchor="middle" fontSize={20} fill={C.point}>
                      {beat >= 2 ? "3 · 2" : "a · c"}
                    </text>

                    <text x={66} y={154} textAnchor="end" fontSize={19} fontWeight={600} fill={C.ink}>
                      {beat >= 2 ? "3" : "a"}
                    </text>
                    <text x={160} y={76} textAnchor="middle" fontSize={17} fill={C.curve}>
                      {beat >= 2 ? "4" : "b"}
                    </text>
                    <text x={288 + gap} y={76} textAnchor="middle" fontSize={17} fill={C.point}>
                      {beat >= 2 ? "2" : "c"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M80,224 V234 H336 V224" fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={208} y={260} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.tangent}>
                          {beat >= 2 ? "3 · (4 + 2) = 18" : "a · (b + c)"}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · m.c.d. y menor exponente">Extraer el mayor factor común</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para sacar factor común en <strong>4x² + 6x</strong>, se juntan sus fichas en un solo rectángulo.
                  </p>
                  <Formula tex="4x^2 + 6x" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las dos partes comparten la altura <strong>2x</strong>: el m.c.d.(4, 6) = 2 y la x con su menor exponente. Ese es el factor común.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La base es lo que queda al dividir cada término entre 2x:</p>
                    <Formula tex="4x^2 + 6x = 2x\,(2x + 3)" />
                  </Reveal>
                </div>
                <div>
                  <AreaTiles beat={beat} />
                  <p className="nb-caption">Cuadrado: x². Tira: x.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · simplificar operaciones numéricas">Cálculo rápido con factor común</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Calcula <strong>37 · 8 + 37 · 2</strong>. El primer producto son 8 lotes de 37.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>El segundo añade 2 lotes más del mismo tamaño. El 37 se repite: es el factor común.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En total hay 8 + 2 = 10 lotes:</p>
                    <Formula tex="37 \cdot 8 + 37 \cdot 2 = 37 \cdot (8 + 2) = 37 \cdot 10 = 370" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lotes de 37: 8 lotes más 2 lotes forman 10 lotes, 370 en total">
                    <text x={232} y={52} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.ink}>
                      {beat === 0 ? "8 lotes de 37" : beat === 1 ? "8 lotes + 2 lotes" : "10 lotes de 37 = 370"}
                    </text>
                    {Array.from({ length: beat >= 1 ? 10 : 8 }, (_, i) => {
                      const x = 52 + (i % 5) * 78;
                      const y = 92 + Math.floor(i / 5) * 78;
                      const col = i >= 8 ? C.point : C.curve;
                      return (
                        <g key={i}>
                          <Sketch src={LOTE_SRC} x={x + 24} y={y + 14} w={46} h={30} fallback={<LoteFallback x={x + 24} y={y + 14} />} />
                          <text x={x + 24} y={y + 46} textAnchor="middle" fontSize={13} fontWeight={600} fill={col}>
                            37
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <rect x={40} y={72} width={384} height={162} rx={12} fill="none" stroke={C.tangent} strokeWidth={2} strokeDasharray="6 4" />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exact1 = 12 % state.k === 0;
        const exact2 = 18 % state.k === 0 && state.exp <= 1;
        const hPx = state.k * STEP_H;
        const topY = yFromK(state.k);
        const col = solved ? C.tangent : C.curve;
        const factorTxt = fmtMonUnicode(state.k, state.exp);
        const lit = state.exp === 0 ? "" : state.exp === 1 ? "x" : "x²";
        const rem1 = exact1 ? fmtMonUnicode(12 / state.k, 2 - state.exp) : null;
        const rem2 = exact2 ? fmtMonUnicode(18 / state.k, 1 - state.exp) : null;
        const notExact = (term: string) => `${term} : ${factorTxt} no es exacta`;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Factoriza 12x² + 18x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Los dos rectángulos tienen áreas <strong>12x²</strong> y <strong>18x</strong> y comparten la altura: el factor común. Arrastra la altura y elige la letra que sale fuera.
                </p>
                <p>Encima de cada rectángulo se lee su base: lo que queda dentro del paréntesis.</p>
                <p>Busca el <strong>mayor</strong> factor común posible.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: rectángulos de áreas 12x² y 18x con altura común arrastrable">
                  {/* Escala vertical 1..12, todas las marcas iguales */}
                  <g pointerEvents="none">
                    <line x1={82} y1={yFromK(MAX_K)} x2={82} y2={BASE_Y} stroke={C.ink} strokeOpacity={0.3} strokeWidth={2} />
                    {Array.from({ length: MAX_K }, (_, i) => i + 1).map((tick) => (
                      <g key={tick}>
                        <line x1={77} y1={yFromK(tick)} x2={87} y2={yFromK(tick)} stroke={C.muted} strokeWidth={1.2} />
                        <text x={64} y={yFromK(tick) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {tick}
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* Dos rectángulos de altura común: si la división no es exacta, la base no se puede cerrar */}
                  <rect
                    x={110}
                    y={topY}
                    width={168}
                    height={hPx}
                    fill={`${col}20`}
                    stroke={col}
                    strokeWidth={2}
                    strokeDasharray={exact1 ? undefined : "5 3"}
                    pointerEvents="none"
                  />
                  <rect
                    x={278}
                    y={topY}
                    width={148}
                    height={hPx}
                    fill={`${col}14`}
                    stroke={col}
                    strokeWidth={2}
                    strokeDasharray={exact2 ? undefined : "5 3"}
                    pointerEvents="none"
                  />
                  <text x={194} y={topY - 10} textAnchor="middle" fontSize={rem1 ? 15 : 12} fontWeight={600} fill={rem1 ? col : C.muted} pointerEvents="none">
                    {rem1 ?? notExact("12x²")}
                  </text>
                  <text x={352} y={topY - 10} textAnchor="middle" fontSize={rem2 ? 15 : 12} fontWeight={600} fill={rem2 ? col : C.muted} pointerEvents="none">
                    {rem2 ?? notExact("18x")}
                  </text>
                  {hPx >= 26 && (
                    <g pointerEvents="none">
                      <text x={194} y={topY + hPx / 2 + 5} textAnchor="middle" fontSize={15} fill={C.ink}>
                        12x²
                      </text>
                      <text x={352} y={topY + hPx / 2 + 5} textAnchor="middle" fontSize={15} fill={C.ink}>
                        18x
                      </text>
                    </g>
                  )}

                  {/* Altura común (el factor) a la derecha, lejos del asa */}
                  <path d={`M432,${topY} h6 V${BASE_Y} h-6`} fill="none" stroke={C.point} strokeWidth={1.6} pointerEvents="none" />
                  <text x={444} y={topY + hPx / 2 + 5} fontSize={15} fontWeight={700} fill={C.point} pointerEvents="none">
                    {es(state.k)}
                    {lit}
                  </text>

                  {/* Asa arrastrable en la altura común */}
                  <DraggablePoint
                    x={82}
                    y={topY}
                    label="Factor numérico común"
                    color={solved ? C.tangent : C.point}
                    step={STEP_H}
                    onMove={(_, py) => {
                      const nextK = Math.max(MIN_K, Math.min(MAX_K, Math.round((BASE_Y - py) / STEP_H)));
                      setState((s) => ({ ...s, k: nextK, checked: false }));
                    }}
                  />

                  {/* Selector de letra común: sin x, x, x² */}
                  <text x={110} y={286} fontSize={14} fill={C.muted} pointerEvents="none">
                    Letra común:
                  </text>
                  <g data-notebook-interactive="true">
                    {(
                      [
                        { exp: 0, label: "sin x", x: 204 },
                        { exp: 1, label: "x", x: 282 },
                        { exp: 2, label: "x²", x: 350 },
                      ] as const
                    ).map((opt) => {
                      const active = state.exp === opt.exp;
                      const optCol = active ? (solved ? C.tangent : C.point) : C.muted;
                      return (
                        <g
                          key={opt.exp}
                          role="button"
                          tabIndex={0}
                          aria-label={`Extraer letra ${opt.label}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, exp: opt.exp, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, exp: opt.exp, checked: false }));
                            }
                          }}
                        >
                          <rect
                            x={opt.x}
                            y={264}
                            width={62}
                            height={34}
                            rx={8}
                            fill={active ? `${optCol}24` : "#ffffff"}
                            stroke={optCol}
                            strokeWidth={active ? 2.2 : 1.4}
                          />
                          <text x={opt.x + 31} y={286} textAnchor="middle" fontSize={15} fontWeight={active ? 700 : 500} fill={optCol} pointerEvents="none">
                            {opt.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
