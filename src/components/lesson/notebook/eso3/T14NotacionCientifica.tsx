"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const TELESCOPIO_SRC = "/lesson/notebook/potencias-raices-3eso/telescopio.png";
const MICROSCOPIO_SRC = "/lesson/notebook/potencias-raices-3eso/microscopio.png";

function TelescopioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y + 2} x2={x - 12} y2={y + 22} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <line x1={x} y1={y + 2} x2={x + 12} y2={y + 22} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <line x1={x} y1={y + 2} x2={x} y2={y + 20} stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" />
      <rect
        x={x - 18}
        y={y - 10}
        width={34}
        height={10}
        rx={3}
        transform={`rotate(-24 ${x} ${y - 4})`}
        fill="#ecebfc"
        stroke={C.point}
        strokeWidth={1.7}
      />
    </g>
  );
}

function MicroscopioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 14},${y + 18} H${x + 14}`} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <path d={`M${x - 5},${y + 18} C${x - 12},${y + 6} ${x - 10},${y - 8} ${x - 2},${y - 12}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <rect
        x={x - 1}
        y={y - 20}
        width={8}
        height={22}
        rx={2}
        transform={`rotate(24 ${x + 3} ${y - 9})`}
        fill="#ecebfc"
        stroke={C.ink}
        strokeWidth={1.6}
      />
    </g>
  );
}

/** Formatea la mantisa obtenida al colocar la coma tras el índice `comma` de `digits`. */
export function formatMantissa(digits: number[], comma: number): string {
  let intPart = digits.slice(0, comma + 1).join("").replace(/^0+(?=\d)/, "");
  if (intPart === "") intPart = "0";
  const fracPart = digits.slice(comma + 1).join("").replace(/0+$/, "");
  return fracPart ? `${intPart},${fracPart}` : intPart;
}

const DIGITS_BIG = [2, 7, 8, 0, 0, 0, 0, 0];
const DIGITS_SMALL = [0, 0, 0, 0, 5, 7];

type State = { c1: number; n1: number; c2: number; n2: number; checked: boolean };
const INITIAL: State = { c1: 7, n1: 0, c2: 0, n2: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c1: Math.round(num(s.c1, INITIAL.c1, 0, DIGITS_BIG.length - 1)),
    n1: Math.round(num(s.n1, INITIAL.n1, 0, 10)),
    c2: Math.round(num(s.c2, INITIAL.c2, 0, DIGITS_SMALL.length - 1)),
    n2: Math.round(num(s.n2, INITIAL.n2, -8, 2)),
    checked: s.checked === true,
  };
};

/** Reto: expresar 27 800 000 = 2,78 · 10⁷ y 0,00057 = 5,7 · 10⁻⁴. */
export function checkScientificNotation(c1: number, n1: number, c2: number, n2: number) {
  const m1 = formatMantissa(DIGITS_BIG, c1);
  if (c1 !== 0) {
    return {
      ok: false,
      message: `En 27 800 000 tienes la mantisa ${m1}. Debe quedar una sola cifra entera distinta de cero: coloca la coma tras el 2 (2,78).`,
    };
  }
  if (n1 !== 7) {
    return {
      ok: false,
      message: `En 2,78 · 10^(${es(n1)}) la coma se desplazó 7 lugares hacia la izquierda desde el final, así que el exponente es 7.`,
    };
  }
  const m2 = formatMantissa(DIGITS_SMALL, c2);
  if (c2 !== 4) {
    return {
      ok: false,
      message: `En 0,00057 tienes la mantisa ${m2}. La primera cifra distinta de cero es el 5: coloca la coma tras el 5 (5,7).`,
    };
  }
  if (n2 !== -4) {
    return {
      ok: false,
      message: `En 5,7 · 10^(${es(n2)}) la coma avanzó 4 lugares hacia la derecha, así que el exponente es −4.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 27 800 000 = 2,78 · 10⁷ y 0,00057 = 5,7 · 10⁻⁴.",
  };
}

export default function T14NotacionCientifica() {
  const [state, setState] = useNotebookState("n3e-14", INITIAL, validate);
  const result = state.checked ? checkScientificNotation(state.c1, state.n1, state.c2, state.n2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Forma a · 10ⁿ",
      beats: 3,
      tutor: {
        say: ["La notación científica deja una sola cifra entera distinta de cero y usa una potencia de 10 para el orden de magnitud."],
        doubts: [
          {
            id: "dos-cifras",
            label: "¿Por qué no vale 27,8 · 10⁶?",
            message: "Aunque vale lo mismo, no está normalizado: la parte entera debe estar entre 1 y 9 (una sola cifra).",
          },
        ],
      },
    },
    {
      title: "Pasar a notación científica",
      beats: 3,
      tutor: {
        say: ["Cuenta cuántos lugares salta la coma hasta colocarse tras la primera cifra distinta de cero."],
        doubts: [
          {
            id: "signo-exp",
            label: "¿Cuándo es positivo o negativo el exponente?",
            message: "Positivo si el número es grande (≥ 10); negativo si es pequeño (entre 0 y 1).",
          },
        ],
      },
    },
    {
      title: "Operar en notación científica",
      beats: 3,
      tutor: {
        say: ["Para multiplicar o dividir, opera mantisas y potencias de 10 por separado; para sumar o restar, iguala antes los exponentes."],
        doubts: [
          {
            id: "reajustar",
            label: "¿Qué hago si sale 20 · 10¹⁰?",
            message: "Desplaza la coma un lugar a la izquierda (20 → 2) y suma 1 al exponente: 2 · 10¹¹.",
          },
        ],
      },
    },
    {
      title: "Reto: mueve la coma y el exponente",
      done: solved,
      tutor: {
        say: ["Coloca cada coma tras la primera cifra distinta de cero y ajusta el exponente de 10."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En 27 800 000 la coma va tras el 2 (salta 7 veces a la izquierda → +7). En 0,00057 va tras el 5 (salta 4 a la derecha → −4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-14"
      title="Notación científica"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; orden de magnitud">Forma normalizada a · 10ⁿ</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un número está en <strong>notación científica</strong> cuando se escribe como:
                    </p>
                    <Formula tex="N = a \cdot 10^n \qquad (1 \le |a| < 10,\; n \in \mathbb{Z})" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Exponente positivo</strong> para cantidades enormes (distancia Tierra–Sol):
                    </p>
                    <Formula tex="150\,000\,000\,000\text{ m} = 1{,}5 \cdot 10^{11}\text{ m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Exponente negativo</strong> para cantidades diminutas (tamaño de una bacteria):
                    </p>
                    <Formula tex="0{,}0000025\text{ m} = 2{,}5 \cdot 10^{-6}\text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala desde dimensiones microscópicas hasta astronómicas">
                    <line x1={64} y1={164} x2={416} y2={164} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={108} cy={164} r={6} fill={C.point} />
                    <circle cx={240} cy={164} r={6} fill={C.muted} />
                    <circle cx={372} cy={164} r={6} fill={C.curve} />

                    <text x={240} y={192} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {hsub("10⁰ = 1 m")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Sketch
                          src={TELESCOPIO_SRC}
                          x={372}
                          y={84}
                          w={56}
                          fallback={<TelescopioFallback x={372} y={84} />}
                        />
                        <text x={372} y={140} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          {hsub("1,5 · 10¹¹ m")}
                        </text>
                        <text x={372} y={192} textAnchor="middle" fontSize={12} fill={C.curve}>
                          n &gt; 0 (grande)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Sketch
                          src={MICROSCOPIO_SRC}
                          x={108}
                          y={84}
                          w={52}
                          fallback={<MicroscopioFallback x={108} y={84} />}
                        />
                        <text x={108} y={140} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("2,5 · 10⁻⁶ m")}
                        </text>
                        <text x={108} y={192} textAnchor="middle" fontSize={12} fill={C.point}>
                          n &lt; 0 (entre 0 y 1)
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
          const big = ["3", "5", "6", "0", "0", "0", "0", "0"];
          const small = ["0", "0", "0", "0", "0", "0", "9", "2"];
          return (
            <>
              <PageHeading eyebrow="Explicar; mover la coma">Pasar a notación científica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1. Coloca la coma justo detrás de la primera cifra distinta de cero.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Si el número era grande, la coma salta a la izquierda (exponente positivo):</p>
                    <Formula tex="35\,600\,000 = 3{,}56 \cdot 10^7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Si el número era menor que 1, salta a la derecha (exponente negativo):</p>
                    <Formula tex="0{,}0000092 = 9{,}2 \cdot 10^{-6}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desplazamiento de la coma en 35 600 000 y 0,0000092">
                    <text x={44} y={48} fontSize={13} fill={C.curve}>
                      7 lugares a la izquierda → +7
                    </text>
                    {big.map((d, i) => (
                      <g key={i}>
                        <rect x={44 + i * 48} y={62} width={42} height={44} rx={5} fill={i === 0 ? `${C.curve}22` : "#fffef7"} stroke={C.curve} />
                        <text x={65 + i * 48} y={91} textAnchor="middle" fontSize={20} fill={C.ink}>
                          {d}
                        </text>
                      </g>
                    ))}
                    <text x={beat >= 1 ? 89 : 426} y={114} textAnchor="middle" fontSize={28} fontWeight={700} fill={INK.red}>
                      ,
                    </text>
                    {beat >= 1 && (
                      <path d="M422,126 Q256,158 94,126" fill="none" stroke={C.curve} strokeWidth={2} />
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={188} fontSize={13} fill={C.point}>
                          6 lugares a la derecha → −6
                        </text>
                        {small.map((d, i) => (
                          <g key={i}>
                            <rect x={44 + i * 48} y={202} width={42} height={44} rx={5} fill={i === 6 ? `${C.point}22` : "#fffef7"} stroke={C.point} />
                            <text x={65 + i * 48} y={231} textAnchor="middle" fontSize={20} fill={C.ink}>
                              {d}
                            </text>
                          </g>
                        ))}
                        <text x={377} y={254} textAnchor="middle" fontSize={28} fontWeight={700} fill={INK.red}>
                          ,
                        </text>
                        <path d="M90,266 Q234,298 372,266" fill="none" stroke={C.point} strokeWidth={2} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado; separar y normalizar">Operar en notación científica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En productos y cocientes operamos las mantisas por un lado y las potencias de 10 por otro:</p>
                    <Formula tex="(2{,}5 \cdot 10^7) \cdot (8 \cdot 10^3) = (2{,}5 \cdot 8) \cdot 10^{7+3} = 20 \cdot 10^{10}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la parte entera pasa de 9 (o queda menor que 1), reajustamos la coma y el exponente:</p>
                    <Formula tex="20 \cdot 10^{10} = 2 \cdot 10^{11} \qquad \dfrac{8 \cdot 10^{12}}{2 \cdot 10^{17}} = 4 \cdot 10^{-5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para sumar o restar, igualamos primero las potencias de 10 al mismo exponente:</p>
                    <Formula tex="3{,}2 \cdot 10^8 + 7 \cdot 10^7 = 32 \cdot 10^7 + 7 \cdot 10^7 = 3{,}9 \cdot 10^8" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reajuste de 20; 10¹⁰ a 2; 10¹¹ e igualación de exponentes en sumas">
                    <rect x={40} y={40} width={400} height={74} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={240} y={68} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Producto: separa mantisas y potencias
                    </text>
                    <text x={240} y={96} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {hsub("2,5 · 8 = 20   |   10⁷ · 10³ = 10¹⁰")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={40} y={132} width={400} height={68} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={158} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {hsub("Normaliza: 20 = 2 · 10¹")}
                        </text>
                        <text x={240} y={184} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          {hsub("20 · 10¹⁰ = 2 · 10¹¹")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={40} y={218} width={400} height={72} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.5} />
                        <text x={240} y={244} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {hsub("Suma: primero mismo exponente (10⁷)")}
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("(32 + 7) · 10⁷ = 39 · 10⁷ = 3,9 · 10⁸")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const W_CELL = 36;
        const xBig = 136;
        const xSmall = 172;
        const commaBigX = xBig + (state.c1 + 1) * W_CELL;
        const commaSmallX = xSmall + (state.c2 + 1) * W_CELL;

        const EXP1_L = 136;
        const EXP1_R = 426;
        const xExp1 = (n: number) => EXP1_L + (n / 10) * (EXP1_R - EXP1_L);

        const EXP2_L = 136;
        const EXP2_R = 426;
        const xExp2 = (n: number) => EXP2_L + ((n + 8) / 10) * (EXP2_R - EXP2_L);

        const col1 = solved ? C.tangent : C.curve;
        const col2 = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mueve la coma y el exponente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Expresa las dos cantidades en notación científica moviendo cada coma roja y el exponente n:</p>
                <Formula tex={`27\\,800\\,000 \\quad\\rightarrow\\quad ${formatMantissa(DIGITS_BIG, state.c1).replace(",", "{,}")} \\cdot 10^{${state.n1}}`} />
                <Formula tex={`0{,}00057 \\quad\\rightarrow\\quad ${formatMantissa(DIGITS_SMALL, state.c2).replace(",", "{,}")} \\cdot 10^{${state.n2}}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: notación científica de 27 800 000 y 0,00057">
                  {/* Bloque 1: 27 800 000 */}
                  <Sketch
                    src={TELESCOPIO_SRC}
                    x={54}
                    y={64}
                    w={54}
                    fallback={<TelescopioFallback x={54} y={64} />}
                  />
                  <text x={xBig} y={20} fontSize={12} fill={C.muted} pointerEvents="none">
                    1. 27 800 000: coloca la coma y elige exponente n
                  </text>
                  {DIGITS_BIG.map((d, i) => (
                    <g key={`b${i}`} pointerEvents="none">
                      <rect
                        x={xBig + i * W_CELL}
                        y={28}
                        width={W_CELL - 3}
                        height={34}
                        rx={4}
                        fill={i === state.c1 ? `${col1}18` : "#fffef7"}
                        stroke="#264e8238"
                      />
                      <text x={xBig + i * W_CELL + (W_CELL - 3) / 2} y={51} textAnchor="middle" fontSize={18} fill={C.ink}>
                        {d}
                      </text>
                    </g>
                  ))}
                  <text x={commaBigX - 1.5} y={66} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK.red} pointerEvents="none">
                    ,
                  </text>
                  <DraggablePoint
                    x={commaBigX - 1.5}
                    y={78}
                    label="Coma de 27 800 000"
                    color={INK.red}
                    step={W_CELL}
                    onMove={(mx) => {
                      const k = Math.round((mx - xBig) / W_CELL) - 1;
                      setState((s) => ({ ...s, c1: Math.max(0, Math.min(DIGITS_BIG.length - 1, k)), checked: false }));
                    }}
                  />
                  <line x1={EXP1_L} y1={122} x2={EXP1_R} y2={122} stroke={C.ink} strokeWidth={1.5} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, n) => (
                    <g key={`e1${n}`} pointerEvents="none">
                      <line x1={xExp1(n)} y1={117} x2={xExp1(n)} y2={127} stroke={C.ink} />
                      {n % 2 === 0 && (
                        <text x={xExp1(n)} y={142} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {n}
                        </text>
                      )}
                    </g>
                  ))}
                  <text x={xExp1(state.n1)} y={108} textAnchor="middle" fontSize={12} fontWeight={600} fill={col1} pointerEvents="none">
                    n = {es(state.n1)}
                  </text>
                  <DraggablePoint
                    x={xExp1(state.n1)}
                    y={122}
                    label="Exponente de 27 800 000"
                    color={col1}
                    step={(EXP1_R - EXP1_L) / 10}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP1_L) / (EXP1_R - EXP1_L)) * 10);
                      setState((s) => ({ ...s, n1: Math.max(0, Math.min(10, n)), checked: false }));
                    }}
                  />

                  <line x1={32} y1={158} x2={448} y2={158} stroke="#e3e5f3" strokeWidth={1.4} pointerEvents="none" />

                  {/* Bloque 2: 0,00057 */}
                  <Sketch
                    src={MICROSCOPIO_SRC}
                    x={54}
                    y={224}
                    w={54}
                    fallback={<MicroscopioFallback x={54} y={224} />}
                  />
                  <text x={xSmall} y={178} fontSize={12} fill={C.muted} pointerEvents="none">
                    2. 0,00057: coloca la coma y elige exponente n
                  </text>
                  {DIGITS_SMALL.map((d, i) => (
                    <g key={`s${i}`} pointerEvents="none">
                      <rect
                        x={xSmall + i * W_CELL}
                        y={186}
                        width={W_CELL - 3}
                        height={34}
                        rx={4}
                        fill={i === state.c2 ? `${col2}18` : "#fffef7"}
                        stroke="#264e8238"
                      />
                      <text x={xSmall + i * W_CELL + (W_CELL - 3) / 2} y={209} textAnchor="middle" fontSize={18} fill={C.ink}>
                        {d}
                      </text>
                    </g>
                  ))}
                  <text x={commaSmallX - 1.5} y={224} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK.red} pointerEvents="none">
                    ,
                  </text>
                  <DraggablePoint
                    x={commaSmallX - 1.5}
                    y={236}
                    label="Coma de 0,00057"
                    color={INK.red}
                    step={W_CELL}
                    onMove={(mx) => {
                      const k = Math.round((mx - xSmall) / W_CELL) - 1;
                      setState((s) => ({ ...s, c2: Math.max(0, Math.min(DIGITS_SMALL.length - 1, k)), checked: false }));
                    }}
                  />
                  <line x1={EXP2_L} y1={280} x2={EXP2_R} y2={280} stroke={C.ink} strokeWidth={1.5} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, k) => {
                    const n = k - 8;
                    return (
                      <g key={`e2${n}`} pointerEvents="none">
                        <line x1={xExp2(n)} y1={275} x2={xExp2(n)} y2={285} stroke={C.ink} />
                        {n % 2 === 0 && (
                          <text x={xExp2(n)} y={300} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {es(n)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text x={xExp2(state.n2)} y={266} textAnchor="middle" fontSize={12} fontWeight={600} fill={col2} pointerEvents="none">
                    n = {es(state.n2)}
                  </text>
                  <DraggablePoint
                    x={xExp2(state.n2)}
                    y={280}
                    label="Exponente de 0,00057"
                    color={col2}
                    step={(EXP2_R - EXP2_L) / 10}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP2_L) / (EXP2_R - EXP2_L)) * 10) - 8;
                      setState((s) => ({ ...s, n2: Math.max(-8, Math.min(2, n)), checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
