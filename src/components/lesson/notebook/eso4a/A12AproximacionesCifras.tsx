"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, nat, natTex } from "../naturales-1eso/shared";

const PENDRIVE_SRC = "/lesson/notebook/decimales-1-4esoa/pendrive-regla.png";
const SACO_SRC = "/lesson/notebook/decimales-1-4esoa/saco-arroz.png";

function PendriveFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 36} y={y - 10} width={52} height={20} rx={3} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x + 16} y={y - 7} width={16} height={14} rx={1} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x + 21} y={y - 4} width={4} height={3} fill={C.ink} />
      <rect x={x + 21} y={y + 1} width={4} height={3} fill={C.ink} />
    </g>
  );
}

function SacoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 18},${y + 22} C${x - 24},${y + 6} ${x - 16},${y - 10} ${x - 8},${y - 14} L${x - 12},${y - 24} H${x + 12} L${x + 8},${y - 14} C${x + 16},${y - 10} ${x + 24},${y + 6} ${x + 18},${y + 22} Z`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <line x1={x - 9} y1={y - 14} x2={x + 9} y2={y - 14} stroke={C.secant} strokeWidth={2} />
    </g>
  );
}

const LEFT = 62;
const RIGHT = 418;

const MIN_R = 0.28;
const MAX_R = 0.36;
const xR = (v: number) => LEFT + ((v - MIN_R) / (MAX_R - MIN_R)) * (RIGHT - LEFT);

const MIN_S = 18.04;
const MAX_S = 18.10;
const xS = (v: number) => LEFT + ((v - MIN_S) / (MAX_S - MIN_S)) * (RIGHT - LEFT);

const VIRUS_DIGITS = ["0", "0", "0", "8", "4"] as const;

type State = { r: number; s: number; sigMask: number[]; checked: boolean };
const INITIAL: State = { r: 0.3, s: 18.09, sigMask: [1, 0, 0, 1, 0], checked: false };

const snapHundredth = (v: number, lo: number, hi: number) =>
  Number((Math.round(Math.max(lo, Math.min(hi, v)) * 100) / 100).toFixed(2));

const validate = (raw: unknown): State => {
  const obj = (raw ?? {}) as Partial<State>;
  const mask =
    Array.isArray(obj.sigMask) && obj.sigMask.length === VIRUS_DIGITS.length
      ? obj.sigMask.map((v) => (v ? 1 : 0))
      : INITIAL.sigMask;
  return {
    r: snapHundredth(num(obj.r, INITIAL.r, MIN_R, MAX_R), MIN_R, MAX_R),
    s: snapHundredth(num(obj.s, INITIAL.s, MIN_S, MAX_S), MIN_S, MAX_S),
    sigMask: mask,
    checked: obj.checked === true,
  };
};

/**
 * Reto: redondear 0,318 a las centésimas (0,32), redondear 18,073 a las centésimas (18,07)
 * y seleccionar las 2 cifras significativas de 0,0084 (índices 3 y 4: el 8 y el 4).
 */
export function checkApproxAndSigFigs(r: number, s: number, sigMask: number[]) {
  if (Math.abs(r - 0.32) > 1e-6) {
    return {
      ok: false,
      message: `Has redondeado 0,318 a ${dec(r, 2)}. La primera cifra suprimida es 8 (≥ 5), así que sube a 0,32.`,
    };
  }
  if (Math.abs(s - 18.07) > 1e-6) {
    return {
      ok: false,
      message: `Has redondeado 18,073 a ${dec(s, 2)}. La primera cifra suprimida es 3 (< 5), así que se queda en 18,07.`,
    };
  }
  const hasLeadingZero = sigMask[0] === 1 || sigMask[1] === 1 || sigMask[2] === 1;
  if (hasLeadingZero) {
    return {
      ok: false,
      message: "Los ceros a la izquierda (0,00…) solo colocan la coma: no son cifras significativas. Desmárcalos y deja solo el 8 y el 4.",
    };
  }
  if (sigMask[3] !== 1 || sigMask[4] !== 1) {
    return {
      ok: false,
      message: "En 0,0084 mm se usan 2 cifras significativas: marca tanto el 8 como el 4.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: 0,318 ≈ 0,32; 18,073 ≈ 18,07; y 0,0084 tiene 2 cifras significativas (8 y 4).",
  };
}

export default function A12AproximacionesCifras() {
  const [state, setState] = useNotebookState("n4a-12", INITIAL, validate);
  const result = state.checked ? checkApproxAndSigFigs(state.r, state.s, state.sigMask) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Medir es aproximar",
      beats: 3,
      tutor: {
        say: ["Todo instrumento tiene un límite de apreciación y muchas divisiones tienen infinitas cifras: en la realidad manejamos aproximaciones."],
        doubts: [
          {
            id: "medida-exacta",
            label: "¿Por qué una regla de milímetros no da el valor exacto?",
            message: "No distingue entre 4,21 cm y 4,24 cm: solo asegura que el objeto mide entre 4,2 cm y 4,3 cm.",
          },
        ],
      },
    },
    {
      title: "Cifras significativas: cuántas decir",
      beats: 3,
      tutor: {
        say: ["Las cifras significativas son las que aportan información real; dar cifras de más engaña sobre la precisión."],
        doubts: [
          {
            id: "ceros-izquierda",
            label: "¿Los ceros de 0,0084 son significativos?",
            message: "No: los ceros a la izquierda solo colocan la coma decimal. Empieza a contar desde la primera cifra distinta de cero (8 y 4 → 2 cifras).",
          },
        ],
      },
    },
    {
      title: "Redondear: cortar y mirar la siguiente cifra",
      beats: 3,
      tutor: {
        say: ["Corta en el orden elegido y mira la primera cifra suprimida: si es 5 o mayor, sube 1; si es menor que 5, se deja igual."],
        doubts: [
          {
            id: "orden-redondeo",
            label: "¿Qué significa redondear a las centésimas?",
            message: "La última cifra conservada es la de las centésimas y se mira la milésima: en 0,318 la milésima es 8 ≥ 5, luego 0,32.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba",
      done: solved,
      tutor: {
        say: ["Redondea 0,318 y 18,073 a las centésimas en las dos rectas y marca las cifras significativas de 0,0084."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "0,318 sube a 0,32; 18,073 queda en 18,07; en 0,0084 los ceros iniciales no cuentan, solo el 8 y el 4.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-12"
      title="Cantidades aproximadas y cifras significativas"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · medida y cálculo">Medir es aproximar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una medición real casi nunca se conoce el valor exacto: o falta precisión en el instrumento o el cociente tiene infinitas cifras.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="4{,}2\text{ cm} < l < 4{,}3\text{ cm} \;\Rightarrow\; l \approx 4{,}2\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="k = 2 : 3 = 0{,}\overline{6}\text{ m} \approx 67\text{ cm} \approx 667\text{ mm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pendrive medido con una regla graduada en milímetros">
                    <Sketch
                      src={PENDRIVE_SRC}
                      x={186}
                      y={84}
                      w={96}
                      h={38}
                      fallback={<PendriveFallback x={186} y={84} />}
                    />
                    <g pointerEvents="none">
                      <rect x={54} y={118} width={372} height={42} rx={4} fill="#fef9c3" stroke={C.ink} strokeWidth={1.5} />
                      {Array.from({ length: 17 }, (_, i) => {
                        const px = 70 + i * 21;
                        const big = i % 5 === 0;
                        return <line key={i} x1={px} y1={118} x2={px} y2={big ? 142 : 132} stroke={C.ink} strokeWidth={big ? 1.4 : 0.9} />;
                      })}
                      <text x={70} y={154} textAnchor="middle" fontSize={12} fill={C.ink}>
                        0
                      </text>
                      <text x={280} y={154} textAnchor="middle" fontSize={12} fill={C.ink}>
                        4 cm
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={238} y1={72} x2={238} y2={182} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 3" />
                        <text x={240} y={206} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                          4,2 cm &lt; longitud &lt; 4,3 cm → l ≈ 4,2 cm
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={44} y={232} width={392} height={52} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={263} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Varilla de 2 m en 3 trozos: 0,666… m ≈ 67 cm ≈ 667 mm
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
              <PageHeading eyebrow="Explicar · información fiable">Cifras significativas: cuántas decir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las <strong>cifras significativas</strong> son las que se usan para expresar un número aproximado y que aportan información real.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>Exacta:</strong> visitantes de un museo contados en taquilla ({nat(183594)}). <br />
                      <strong>Aproximada:</strong> granos en un saco → «unos 12 millones» (2 cifras, no {nat(11892583)}).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      En <strong>0,0084 mm</strong>, los ceros de la izquierda solo colocan la coma: tiene <strong>2</strong> cifras significativas (8 y 4).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cifras significativas en un saco de arroz y en la medida de un virus">
                    <Sketch
                      src={SACO_SRC}
                      x={78}
                      y={84}
                      w={56}
                      h={56}
                      fallback={<SacoFallback x={78} y={84} />}
                    />
                    <g pointerEvents="none">
                      <text x={126} y={72} fontSize={14} fill={INK.red}>
                        {nat(11892583)} granos (precisión falsa)
                      </text>
                      <line x1={124} y1={67} x2={344} y2={67} stroke={INK.red} strokeWidth={1.8} />
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <text x={126} y={104} fontSize={16} fontWeight={600} fill={C.tangent}>
                          Unos 12 millones (2 cifras significativas)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={40} y={156} width={400} height={116} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={240} y={184} textAnchor="middle" fontSize={14} fill={C.muted}>
                          Virus: 0,008375 mm → redondeado a 0,0084 mm
                        </text>
                        <text x={240} y={224} textAnchor="middle" fontSize={26} fontWeight={700}>
                          <tspan fill={C.muted}>0,00</tspan>
                          <tspan fill={C.curve}>84</tspan>
                        </text>
                        <text x={240} y={254} textAnchor="middle" fontSize={13} fill={C.curve}>
                          Los ceros iniciales solo sitúan la coma · 2 cifras significativas
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const xBig = (v: number) => 64 + ((v - 81000) / 1000) * 352;
          return (
            <>
              <PageHeading eyebrow="Explicar · regla del 5">Redondear: cortar y mirar la siguiente cifra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se corta en el orden elegido. Si la <strong>primera cifra suprimida</strong> es <strong>≥ 5</strong>, sube 1 la última conservada; si es <strong>&lt; 5</strong>, se deja igual.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`${natTex(81394)} \\approx ${natTex(81000)} \\quad (3 < 5)`} />
                    <Formula tex={`${natTex(81629)} \\approx ${natTex(82000)} \\quad (6 \\ge 5)`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="18{,}073 \approx 18{,}07 \qquad 0{,}318 \approx 0{,}32" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Redondeo a los millares de 81 394 y 81 629">
                    <text x={240} y={56} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Redondeo a los millares entre 81 000 y 82 000:
                    </text>
                    <line x1={64} y1={164} x2={416} y2={164} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={64} y1={154} x2={64} y2={174} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={240} y1={156} x2={240} y2={172} stroke={INK.red} strokeWidth={1.6} strokeDasharray="3 2" />
                    <line x1={416} y1={154} x2={416} y2={174} stroke={C.ink} strokeWidth={1.6} />
                    <text x={64} y={196} textAnchor="middle" fontSize={13} fill={C.ink}>
                      81 000
                    </text>
                    <text x={240} y={196} textAnchor="middle" fontSize={12} fill={INK.red}>
                      81 500 (umbral 5)
                    </text>
                    <text x={416} y={196} textAnchor="middle" fontSize={13} fill={C.ink}>
                      82 000
                    </text>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <circle cx={xBig(81394)} cy={164} r={6} fill={C.curve} />
                        <text x={xBig(81394)} y={144} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          81 394
                        </text>
                        <path d={`M${xBig(81394)},156 Q${(xBig(81394) + 64) / 2},100 64,156`} fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={126} y={108} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                          baja a 81 000
                        </text>

                        <circle cx={xBig(81629)} cy={164} r={6} fill={C.tangent} />
                        <text x={xBig(81629)} y={144} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          81 629
                        </text>
                        <path d={`M${xBig(81629)},156 Q${(xBig(81629) + 416) / 2},100 416,156`} fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={356} y={108} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          sube a 82 000
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={262} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        En centésimas se mira la milésima: 18,073 → 18,07 · 0,318 → 0,32
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = xR(state.r);
        const sPx = xS(state.s);
        const colR = solved ? C.tangent : C.point;
        const colS = solved ? C.tangent : C.curve;
        const tileXs = [132, 198, 248, 298, 348];

        const toggleDigit = (idx: number) =>
          setState((st) => ({
            ...st,
            sigMask: st.sigMask.map((v, i) => (i === idx ? (v ? 0 : 1) : v)),
            checked: false,
          }));

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Redondeo y cifras significativas</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Arrastra <strong>R</strong> hasta el redondeo de <strong>0,318</strong> a las centésimas.
                </p>
                <p>
                  2. Arrastra <strong>S</strong> hasta el redondeo de <strong>18,073</strong> a las centésimas.
                </p>
                <p>
                  3. Pulsa sobre las <strong>cifras significativas</strong> de <strong>0,0084</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: redondear 0,318 y 18,073 a las centésimas y marcar las cifras significativas de 0,0084"
                >
                  {/* Recta 1: 0,318 -> 0,32 */}
                  <text x={LEFT} y={28} fontSize={13} fill={C.ink} pointerEvents="none">
                    1. Redondea 0,318 a las centésimas
                  </text>
                  <line x1={LEFT} y1={62} x2={RIGHT} y2={62} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 9 }, (_, i) => {
                    const v = MIN_R + i * 0.01;
                    const px = xR(v);
                    const major = i % 2 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 54 : 58} x2={px} y2={major ? 70 : 66} stroke={C.ink} />
                        {major && (
                          <text x={px} y={86} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {dec(v, 2)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <circle cx={xR(0.318)} cy={62} r={5} fill={C.secant} pointerEvents="none" />
                  <text x={xR(0.318)} y={46} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant} pointerEvents="none">
                    0,318
                  </text>
                  <text x={rPx} y={102} textAnchor="middle" fontSize={12} fontWeight={600} fill={colR} pointerEvents="none">
                    R = {dec(state.r, 2)}
                  </text>
                  <DraggablePoint
                    x={rPx}
                    y={62}
                    label="Redondeo R de 0,318"
                    color={colR}
                    step={(RIGHT - LEFT) / 8}
                    onMove={(mx) => {
                      const raw = MIN_R + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_R - MIN_R);
                      setState((st) => ({ ...st, r: snapHundredth(raw, MIN_R, MAX_R), checked: false }));
                    }}
                  />

                  {/* Recta 2: 18,073 -> 18,07 */}
                  <text x={LEFT} y={132} fontSize={13} fill={C.ink} pointerEvents="none">
                    2. Redondea 18,073 a las centésimas
                  </text>
                  <line x1={LEFT} y1={164} x2={RIGHT} y2={164} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 7 }, (_, i) => {
                    const v = MIN_S + i * 0.01;
                    const px = xS(v);
                    const major = i % 2 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 156 : 160} x2={px} y2={major ? 172 : 168} stroke={C.ink} />
                        {major && (
                          <text x={px} y={188} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {dec(v, 2)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <circle cx={xS(18.073)} cy={164} r={5} fill={C.secant} pointerEvents="none" />
                  <text x={xS(18.073)} y={148} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant} pointerEvents="none">
                    18,073
                  </text>
                  <text x={sPx} y={204} textAnchor="middle" fontSize={12} fontWeight={600} fill={colS} pointerEvents="none">
                    S = {dec(state.s, 2)}
                  </text>
                  <DraggablePoint
                    x={sPx}
                    y={164}
                    label="Redondeo S de 18,073"
                    color={colS}
                    step={(RIGHT - LEFT) / 6}
                    onMove={(mx) => {
                      const raw = MIN_S + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_S - MIN_S);
                      setState((st) => ({ ...st, s: snapHundredth(raw, MIN_S, MAX_S), checked: false }));
                    }}
                  />

                  {/* Casillas de cifras significativas de 0,0084 */}
                  <text x={LEFT} y={236} fontSize={13} fill={C.ink} pointerEvents="none">
                    3. Pulsa las cifras significativas de 0,0084
                  </text>
                  <text x={165} y={282} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink} pointerEvents="none">
                    ,
                  </text>
                  {VIRUS_DIGITS.map((dig, i) => {
                    const selected = state.sigMask[i] === 1;
                    const cx = tileXs[i]!;
                    const tileColor = solved ? C.tangent : C.curve;
                    return (
                      <g
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-pressed={selected}
                        aria-label={`Cifra ${i + 1}: ${dig}`}
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={() => toggleDigit(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleDigit(i);
                          }
                        }}
                      >
                        <rect
                          x={cx - 19}
                          y={248}
                          width={38}
                          height={44}
                          rx={7}
                          fill={selected ? `${tileColor}24` : "#f8fafc"}
                          stroke={selected ? tileColor : "#cbd5e1"}
                          strokeWidth={selected ? 2.2 : 1.3}
                        />
                        <text
                          x={cx}
                          y={278}
                          textAnchor="middle"
                          fontSize={22}
                          fontWeight={700}
                          fill={selected ? tileColor : C.muted}
                          pointerEvents="none"
                        >
                          {dig}
                        </text>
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
