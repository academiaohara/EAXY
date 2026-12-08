"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BALON_SRC = "/lesson/notebook/proporcionalidad-2eso/balon.png";
const CHOCO_SRC = "/lesson/notebook/proporcionalidad-2eso/chocolatina.png";
const SURTIDOR_SRC = "/lesson/notebook/proporcionalidad-2eso/surtidor.png";

function BalonFallback({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={C.ink} strokeWidth={1.8} />
      <polygon
        points={`${x},${y - r * 0.42} ${x + r * 0.4},${y - r * 0.12} ${x + r * 0.25},${y + r * 0.35} ${x - r * 0.25},${y + r * 0.35} ${x - r * 0.4},${y - r * 0.12}`}
        fill={C.ink}
        fillOpacity={0.85}
      />
      <path
        d={`M${x},${y - r * 0.42}V${y - r} M${x + r * 0.4},${y - r * 0.12}L${x + r * 0.92},${y - r * 0.32} M${x - r * 0.4},${y - r * 0.12}L${x - r * 0.92},${y - r * 0.32} M${x + r * 0.25},${y + r * 0.35}L${x + r * 0.6},${y + r * 0.78} M${x - r * 0.25},${y + r * 0.35}L${x - r * 0.6},${y + r * 0.78}`}
        stroke={C.ink}
        strokeWidth={1.2}
      />
    </g>
  );
}

function ChocolatinaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 12} width={48} height={24} rx={3} fill="#8d5b3e" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 24} y={y - 12} width={16} height={24} rx={2} fill="#e6ecf8" stroke={C.ink} strokeWidth={1.5} />
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke="#5d3824" strokeWidth={1.2} />
      <line x1={x + 12} y1={y - 12} x2={x + 12} y2={y + 12} stroke="#5d3824" strokeWidth={1.2} />
      <line x1={x - 8} y1={y} x2={x + 24} y2={y} stroke="#5d3824" strokeWidth={1.2} />
    </g>
  );
}

function SurtidorFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 24} width={28} height={46} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 11} y={y - 19} width={18} height={11} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.3} />
      <rect x={x - 19} y={y + 20} width={34} height={5} rx={2} fill={C.curve} fillOpacity={0.25} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 12},${y - 8} C${x + 22},${y - 8} ${x + 22},${y + 12} ${x + 14},${y + 12}`} fill="none" stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

type State = { p6: number; p30: number; checked: boolean };
const INITIAL: State = { p6: 18, p30: 36, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    p6: Math.round(num(s.p6, INITIAL.p6, 0, 60)),
    p30: Math.round(num(s.p30, INITIAL.p30, 0, 60)),
    checked: s.checked === true,
  };
};

/** Constante del reto: 27 € : 18 L = 1,5 € por litro. */
const PRICE_PER_LITRE = 27 / 18;

/** «= 2» o «≈ 2,17» para el precio de un litro. */
const perLitre = (litres: number, eur: number) => {
  const v = eur / litres;
  return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? `= ${es(v)}` : `≈ ${es(v, 2)}`;
};

/**
 * Validador puro del reto: si 18 L cuestan 27 €, el precio de un litro
 * (constante de proporcionalidad) tiene que ser el mismo para 6 L y para 30 L.
 * La corrección dice qué condición falla, sin dar el precio pedido.
 */
export function checkGasoline(p6: number, p30: number) {
  if (Math.abs(p6 / 6 - PRICE_PER_LITRE) > 1e-9) {
    return {
      ok: false,
      message: `Para 6 L marcas ${es(p6)} €, es decir, ${es(p6)} : 6 ${perLitre(6, p6)} € por litro. En el dato, 27 : 18 = 1,5 € por litro, y en proporcionalidad directa ese cociente no cambia.`,
    };
  }
  if (Math.abs(p30 / 30 - PRICE_PER_LITRE) > 1e-9) {
    return {
      ok: false,
      message: `Para 30 L marcas ${es(p30)} €, es decir, ${es(p30)} : 30 ${perLitre(30, p30)} € por litro. Tiene que salir 1,5 € por litro, como en 18 L → 27 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 9 : 6 = 27 : 18 = 45 : 30 = 1,5 € por litro. Los tres repostajes tienen la misma constante.",
  };
}

const LEFT = 76;
const RIGHT = 446;
const MAX_EUR = 60;
const xEur = (eur: number) => LEFT + (eur / MAX_EUR) * (RIGHT - LEFT);

/* Recta doble de la hoja 3: 0–4 chocolatinas arriba y 0–80 g abajo. */
const DL_X0 = 60;
const DL_UNIT = 90;
const xChoco = (n: number) => DL_X0 + n * DL_UNIT;
const xGram = (g: number) => DL_X0 + (g / 20) * DL_UNIT;
const TOP_LINE = 120;
const BOTTOM_LINE = 200;

/** Arco con flecha entre dos marcas de una recta (encima si `up`). */
function Hop({ from, to, y, up, label, color }: { from: number; to: number; y: number; up: boolean; label: string; color: string }) {
  const mid = (from + to) / 2;
  const ctrl = up ? y - 34 : y + 34;
  const peak = up ? y - 17 : y + 17;
  return (
    <g pointerEvents="none">
      <path d={`M${from},${y} Q${mid},${ctrl} ${to},${y}`} fill="none" stroke={color} strokeWidth={2} markerEnd={`url(#e24-arrow-${color === C.tangent ? "t" : "s"})`} />
      <text x={mid} y={up ? peak - 8 : peak + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function E24ProporcionalidadDirecta() {
  const [state, setState] = useNotebookState("n2e-24", INITIAL, validate);
  const result = state.checked ? checkGasoline(state.p6, state.p30) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Razón y proporción",
      beats: 2,
      tutor: {
        say: ["Una razón compara dos cantidades como un cociente; una proporción iguala dos razones."],
        doubts: [
          {
            id: "medios",
            label: "¿Qué son medios y extremos?",
            message: "En a/b = c/d, a y d son los extremos y b y c son los medios. Siempre cumplen a · d = b · c.",
          },
        ],
      },
    },
    {
      title: "Constante de proporcionalidad",
      beats: 2,
      tutor: {
        say: ["Al multiplicar o dividir una magnitud por un número, la otra cambia por el mismo factor."],
        doubts: [
          {
            id: "constante",
            label: "¿Por qué el cociente no cambia?",
            message: "Porque cada balón añade el mismo precio (5 €): 5/1 = 10/2 = 15/3 = 20/4 = 5.",
          },
        ],
      },
    },
    {
      title: "Reducción a la unidad y regla de tres",
      beats: 3,
      tutor: {
        say: ["Halla primero el valor de una unidad dividiendo, o plantea dos razones iguales y despeja."],
        doubts: [
          {
            id: "orden",
            label: "¿Cómo coloco la regla de tres?",
            message: "Cada magnitud en su columna o en su fila: chocolatinas con chocolatinas y gramos con gramos.",
          },
        ],
      },
    },
    {
      title: "Repostaje de gasolina",
      done: solved,
      tutor: {
        say: ["Usa la referencia de 18 L → 27 € para situar cuánto cuestan 6 L y 30 L."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Calcula cuánto cuesta 1 litro, o compara 6 L y 30 L con 18 L: ¿qué parte o cuántas veces son?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-24"
      title="Proporcionalidad directa"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · igualdad de dos razones">Razón y proporción</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>razón</strong> entre dos números a y b es el cociente a/b. Dos razones iguales forman una{" "}
                    <strong>proporción</strong>.
                  </p>
                  <Formula tex="\dfrac{3}{5} = \dfrac{12}{20}" />
                  <Reveal at={1} beat={beat}>
                    <p>Cada quinto son 4 veinteavos: 3 · 4 = 12 y 5 · 4 = 20. Por eso coincide el producto de extremos y medios:</p>
                    <Formula tex="3 \cdot 20 = 5 \cdot 12 = 60" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las barras de 3/5 y 12/20 tienen coloreada la misma longitud">
                    <text x={50} y={76} fontSize={15} fill={C.curve}>
                      3 de 5
                    </text>
                    {Array.from({ length: 5 }, (_, i) => (
                      <rect
                        key={i}
                        x={50 + i * 76}
                        y={88}
                        width={76}
                        height={44}
                        fill={i < 3 ? `${C.curve}38` : "#ffffff"}
                        stroke={C.ink}
                        strokeWidth={1.6}
                      />
                    ))}
                    {beat >= 1 &&
                      Array.from({ length: 20 }, (_, k) =>
                        k % 4 === 0 ? null : (
                          <line
                            key={k}
                            x1={50 + k * 19}
                            y1={90}
                            x2={50 + k * 19}
                            y2={130}
                            stroke={C.point}
                            strokeWidth={1.2}
                            strokeDasharray="3 3"
                          />
                        ),
                      )}
                    <text x={50} y={176} fontSize={15} fill={C.point}>
                      12 de 20
                    </text>
                    {Array.from({ length: 20 }, (_, i) => (
                      <rect
                        key={i}
                        x={50 + i * 19}
                        y={188}
                        width={19}
                        height={44}
                        fill={i < 12 ? `${C.point}38` : "#ffffff"}
                        stroke={C.ink}
                        strokeWidth={1.2}
                      />
                    ))}
                    <line x1={278} y1={84} x2={278} y2={238} stroke={C.tangent} strokeWidth={2.5} strokeDasharray="5 4" />
                    {beat >= 1 && (
                      <text x={164} y={262} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                        · 4 en cada quinto
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const rows = beat >= 1 ? [1, 2, 3, 4] : [1, 2];
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente constante">Constante de proporcionalidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos magnitudes son <strong>directamente proporcionales</strong> si al multiplicar una por 2, 3 o 4, la otra se multiplica por el mismo número.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada balón añade el mismo trozo de precio. El cociente entre cada pareja es la <strong>constante</strong>:</p>
                    <Formula tex="\dfrac{10}{2} = \dfrac{15}{3} = \dfrac{20}{4} = 5\ \text{€ por balón}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cada balón suma 5 € a la barra del precio">
                    {rows.map((count, r) => {
                      const y = 52 + r * 66;
                      return (
                        <g key={count}>
                          {Array.from({ length: count }, (_, i) => (
                            <Sketch
                              key={i}
                              src={BALON_SRC}
                              x={68 + i * 44}
                              y={y}
                              w={34}
                              fallback={<BalonFallback x={68 + i * 44} y={y} />}
                            />
                          ))}
                          {Array.from({ length: count }, (_, i) => (
                            <rect
                              key={`p${i}`}
                              x={256 + i * 38}
                              y={y - 14}
                              width={38}
                              height={28}
                              fill={`${C.curve}26`}
                              stroke={C.curve}
                              strokeWidth={1.6}
                            />
                          ))}
                          <text x={264 + count * 38} y={y + 5} fontSize={15} fill={C.ink}>
                            {count * 5} €
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={275} y={300} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                        cada trozo: 5 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const chocoOpacity = (i: number) => {
            if (beat === 0) return i < 3 ? 1 : 0;
            if (beat === 1) return i === 0 ? 1 : i < 3 ? 0.25 : 0;
            return 1;
          };
          const pairs: { n: number; g: number; color: string }[] = [{ n: 3, g: 60, color: C.curve }];
          if (beat >= 1) pairs.push({ n: 1, g: 20, color: C.secant });
          if (beat >= 2) pairs.push({ n: 4, g: 80, color: C.tangent });
          return (
            <>
              <PageHeading eyebrow="Explicar · dos caminos">Reducción a la unidad y regla de tres</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Tres chocolatinas pesan 60 g. ¿Cuánto pesan cuatro? En la <strong>recta doble</strong>, cada número de chocolatinas queda encima de su peso.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Reducción a la unidad: se divide entre 3 en las dos rectas. Una chocolatina pesa 60 : 3 = 20 g.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se multiplica por 4 en las dos: 4 · 20 = 80 g. La regla de tres da lo mismo:</p>
                    <Formula tex="\dfrac{3}{4} = \dfrac{60}{x} \;\Rightarrow\; x = \dfrac{4 \cdot 60}{3} = 80\text{ g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta doble: 3 chocolatinas y 60 g, 1 chocolatina y 20 g, 4 chocolatinas y 80 g">
                    <defs>
                      {[
                        ["s", C.secant],
                        ["t", C.tangent],
                      ].map(([id, color]) => (
                        <marker key={id} id={`e24-arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                          <path d="M0 0 L10 5 L0 10 z" fill={color} />
                        </marker>
                      ))}
                    </defs>
                    {[0, 1, 2, 3].map((i) => (
                      <Sketch
                        key={i}
                        src={CHOCO_SRC}
                        x={xChoco(i) + DL_UNIT / 2}
                        y={36}
                        w={54}
                        h={30}
                        opacity={chocoOpacity(i)}
                        fallback={<ChocolatinaFallback x={xChoco(i) + DL_UNIT / 2} y={36} />}
                      />
                    ))}

                    {/* Recta de chocolatinas (números encima) */}
                    <line x1={40} y1={TOP_LINE} x2={440} y2={TOP_LINE} stroke={C.ink} strokeWidth={1.8} />
                    {[0, 1, 2, 3, 4].map((n) => (
                      <g key={n}>
                        <line x1={xChoco(n)} y1={TOP_LINE - 6} x2={xChoco(n)} y2={TOP_LINE + 6} stroke={C.ink} strokeWidth={1.6} />
                        <text x={xChoco(n)} y={TOP_LINE - 12} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {n}
                        </text>
                      </g>
                    ))}
                    <text x={40} y={TOP_LINE + 24} fontSize={13} fill={C.muted}>
                      chocolatinas
                    </text>

                    {/* Recta de gramos (números debajo) */}
                    <line x1={40} y1={BOTTOM_LINE} x2={440} y2={BOTTOM_LINE} stroke={C.ink} strokeWidth={1.8} />
                    {[0, 20, 40, 60, 80].map((g) => (
                      <line key={g} x1={xGram(g)} y1={BOTTOM_LINE - 6} x2={xGram(g)} y2={BOTTOM_LINE + 6} stroke={C.ink} strokeWidth={1.6} />
                    ))}
                    <text x={xGram(0)} y={BOTTOM_LINE + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      0
                    </text>
                    <text x={40} y={BOTTOM_LINE - 12} fontSize={13} fill={C.muted}>
                      gramos
                    </text>

                    {pairs.map((p) => (
                      <g key={p.n}>
                        <line x1={xChoco(p.n)} y1={TOP_LINE + 8} x2={xGram(p.g)} y2={BOTTOM_LINE - 8} stroke={p.color} strokeWidth={1.6} strokeDasharray="4 4" />
                        <circle cx={xChoco(p.n)} cy={TOP_LINE} r={6} fill={p.color} />
                        <circle cx={xGram(p.g)} cy={BOTTOM_LINE} r={6} fill={p.color} />
                        <text x={xGram(p.g)} y={BOTTOM_LINE + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={p.color}>
                          {p.g}
                        </text>
                      </g>
                    ))}

                    {beat === 1 && (
                      <>
                        <Hop from={xChoco(3)} to={xChoco(1)} y={TOP_LINE - 28} up label=": 3" color={C.secant} />
                        <Hop from={xGram(60)} to={xGram(20)} y={BOTTOM_LINE + 28} up={false} label=": 3" color={C.secant} />
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <Hop from={xChoco(1)} to={xChoco(4)} y={TOP_LINE - 28} up label="· 4" color={C.tangent} />
                        <Hop from={xGram(20)} to={xGram(80)} y={BOTTOM_LINE + 28} up={false} label="· 4" color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const markColor = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Repostaje de gasolina</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Por <strong>18 litros</strong> de gasolina se pagan <strong>27 €</strong>. Arrastra las dos marcas sobre la escala de euros para indicar cuánto cuestan <strong>6 litros</strong> y <strong>30 litros</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: recta de euros para 6 L y 30 L">
                  <Sketch
                    src={SURTIDOR_SRC}
                    x={36}
                    y={50}
                    w={40}
                    h={50}
                    fallback={<SurtidorFallback x={36} y={50} />}
                  />
                  {[0, 15, 30, 45, 60].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xEur(v)} y1={72} x2={xEur(v)} y2={256} stroke="#e3e5f3" strokeWidth={1.2} />
                      <text x={xEur(v)} y={276} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {v} €
                      </text>
                    </g>
                  ))}

                  {/* Referencia fija 18 L -> 27 € */}
                  <g pointerEvents="none">
                    <text x={LEFT - 10} y={109} textAnchor="end" fontSize={13} fill={C.curve}>
                      18 L
                    </text>
                    <line x1={LEFT} y1={104} x2={RIGHT} y2={104} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} />
                    <rect x={LEFT} y={96} width={xEur(27) - LEFT} height={16} rx={8} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
                    <circle cx={xEur(27)} cy={104} r={5} fill={C.curve} />
                    <text x={xEur(27)} y={88} textAnchor="middle" fontSize={13} fill={C.curve}>
                      27 €
                    </text>
                  </g>

                  {/* 6 L */}
                  <g>
                    <text x={LEFT - 10} y={175} textAnchor="end" fontSize={13} fill={C.ink} pointerEvents="none">
                      6 L
                    </text>
                    <line x1={LEFT} y1={170} x2={RIGHT} y2={170} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={162}
                      width={Math.max(0, xEur(state.p6) - LEFT)}
                      height={16}
                      rx={8}
                      fill={`${markColor}33`}
                      stroke={markColor}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xEur(state.p6)} y={150} textAnchor="middle" fontSize={14} fill={markColor} pointerEvents="none">
                      {es(state.p6)} €
                    </text>
                    <DraggablePoint
                      x={xEur(state.p6)}
                      y={170}
                      label="Precio de 6 litros"
                      color={markColor}
                      step={(RIGHT - LEFT) / MAX_EUR}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          p6: Math.max(0, Math.min(MAX_EUR, Math.round(((mx - LEFT) / (RIGHT - LEFT)) * MAX_EUR))),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* 30 L */}
                  <g>
                    <text x={LEFT - 10} y={237} textAnchor="end" fontSize={13} fill={C.ink} pointerEvents="none">
                      30 L
                    </text>
                    <line x1={LEFT} y1={232} x2={RIGHT} y2={232} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={224}
                      width={Math.max(0, xEur(state.p30) - LEFT)}
                      height={16}
                      rx={8}
                      fill={`${markColor}33`}
                      stroke={markColor}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xEur(state.p30)} y={212} textAnchor="middle" fontSize={14} fill={markColor} pointerEvents="none">
                      {es(state.p30)} €
                    </text>
                    <DraggablePoint
                      x={xEur(state.p30)}
                      y={232}
                      label="Precio de 30 litros"
                      color={markColor}
                      step={(RIGHT - LEFT) / MAX_EUR}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          p30: Math.max(0, Math.min(MAX_EUR, Math.round(((mx - LEFT) / (RIGHT - LEFT)) * MAX_EUR))),
                          checked: false,
                        }))
                      }
                    />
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
