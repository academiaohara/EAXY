"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat, natTex } from "../naturales-1eso/shared";
import { plainRelation } from "../format";

import { hsub } from "../svg-sub";
const CINTA_SRC = "/lesson/notebook/decimales-2-4esoa/cinta-agrimensor.png";

function CintaAgrimensorFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={18} fill="#fef3c7" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y} r={7} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x + 15},${y + 10} L${x + 30},${y + 18}`} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <rect x={x - 16} y={y - 22} width={10} height={6} rx={2} fill={C.point} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

const LEFT = 62;
const RIGHT = 418;

// Reto: 234 590 redondeado a 1 cifra significativa -> 200 000.
// Escala 1: intervalo [100 000, 300 000], centro en 200 000, cotaEa en [10 000, 100 000] paso 10 000.
const MIN_V = 100000;
const MAX_V = 300000;
const APPROX = 200000;
const REAL_VAL = 234590;
const xVal = (v: number) => LEFT + ((v - MIN_V) / (MAX_V - MIN_V)) * (RIGHT - LEFT);

// Escala 2: cota del error relativo Er de 0,05 a 0,50 paso 0,05.
const MIN_ER = 0.05;
const MAX_ER = 0.5;
const xEr = (v: number) => LEFT + ((v - MIN_ER) / (MAX_ER - MIN_ER)) * (RIGHT - LEFT);

type State = { cotaEa: number; cotaEr: number; checked: boolean };
const INITIAL: State = { cotaEa: 20000, cotaEr: 0.1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const cotaEa = Math.round(num(s.cotaEa, INITIAL.cotaEa, 10000, 100000) / 10000) * 10000;
  const cotaEr = Math.round(num(s.cotaEr, INITIAL.cotaEr, MIN_ER, MAX_ER) * 20) / 20;
  return { cotaEa, cotaEr, checked: s.checked === true };
};

/** Reto: cota absoluta E_a < 50 000 y relativa E_r < 0,25 para 234 590 → 200 000. */
export function checkErrorBounds(cotaEa: number, cotaEr: number) {
  if (cotaEa !== 50000) {
    return {
      ok: false,
      message: `Has fijado E_a < ${nat(cotaEa)}. En 234 590 → 200 000 la primera cifra suprimida es el 3 (decenas de millar), así que la cota es 5 decenas de millar = 50 000.`,
    };
  }
  if (Math.abs(cotaEr - 0.25) > 1e-9) {
    return {
      ok: false,
      message: `Has marcado E_r < ${es(cotaEr, 2)} (${es(cotaEr * 100, 0)} %). Divide la cota absoluta entre la aproximación: 50 000 / 200 000 = 0,25 (25 %).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con 1 cifra significativa, E_a < 50 000 y E_r < 0,25 (un 25 % de incertidumbre).",
  };
}

export default function A13ErroresAbsolutoRelativo() {
  const [state, setState] = useNotebookState("n4a-13", INITIAL, validate);
  const result = state.checked ? checkErrorBounds(state.cotaEa, state.cotaEr) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Error absoluto y por qué se acota",
      beats: 3,
      tutor: {
        say: ["El error absoluto mide la distancia entre el valor real y la aproximación, sin signo."],
        doubts: [
          {
            id: "valor-absoluto",
            label: "¿Por qué lleva valor absoluto?",
            message: "Equivocarse por 3 de más o por 3 de menos supone el mismo tamaño de error: |15,123 − 15,12| = 0,003.",
          },
          {
            id: "sin-valor-real",
            label: "¿Y si no conocemos el valor real?",
            message: "Entonces no podemos calcular el error exacto, pero sí acotarlo: decir «E_a es menor que…».",
          },
        ],
      },
    },
    {
      title: "La cota del error al redondear",
      beats: 3,
      tutor: {
        say: ["Al redondear, el error es siempre menor que media unidad del orden redondeado: 5 unidades de la primera cifra suprimida."],
        doubts: [
          {
            id: "ejemplo-cota",
            label: "¿Cómo aplico la regla a 81 394 → 81 000?",
            message: "La primera cifra suprimida es el 3 (centenas). Cinco centenas son 500, así que E_a < 500.",
          },
        ],
      },
    },
    {
      title: "Error relativo: el peso del error",
      beats: 3,
      tutor: {
        say: ["El mismo error absoluto no pesa igual sobre 126 km que sobre 13 m: el error relativo divide entre la medida."],
        doubts: [
          {
            id: "mas-precisa",
            label: "¿Qué medida es más precisa?",
            message: "La que tiene menor error relativo (E_r): 0,5 / 126 ≈ 0,004 (0,4 %) es mucho más precisa que 0,5 / 13 ≈ 0,04 (4 %).",
          },
        ],
      },
    },
    {
      title: "Reto: acota los errores de 234 590",
      done: solved,
      tutor: {
        say: ["Al aproximar 234 590 por 200 000, ajusta la cota del error absoluto y luego la del error relativo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Se suprime el 3 (decenas de millar): E_a < 50 000. Después calcula 50 000 / 200 000 para E_r.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-13"
      title="Error absoluto y error relativo"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const xP0 = (v: number) => 60 + ((v - 175000) / 10000) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar; distancia al valor real">Error absoluto: cuánto nos equivocamos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>error absoluto</strong> es la diferencia positiva entre el valor real y el aproximado:
                    </p>
                    <Formula tex="E_a = |\,\text{valor real} - \text{aproximación}\,|" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si conocemos ambos valores, lo calculamos directo:</p>
                    <Formula tex={`15{,}123 \\to 15{,}12 \\implies E_a = |15{,}123 - 15{,}12| = 0{,}003`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Si no conocemos el valor real (como en mediciones o estimaciones), no hallamos el error exacto, sino una <strong>cota</strong>: un número del que seguro no pasa.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancia de 183 594 a la aproximación 180 000 en la recta">
                    <Sketch
                      src={CINTA_SRC}
                      x={78}
                      y={54}
                      w={54}
                      fallback={<CintaAgrimensorFallback x={78} y={54} />}
                    />
                    <text x={122} y={50} fontSize={13} fill={C.muted}>
                      Medida real frente a redondeo
                    </text>
                    <text x={122} y={68} fontSize={13} fontWeight={600} fill={C.curve}>
                      {nat(183594)} → {nat(180000)}
                    </text>

                    {beat >= 2 && (
                      <rect x={60} y={136} width={360} height={44} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.4} />
                    )}
                    <line x1={52} y1={158} x2={428} y2={158} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={xP0(180000)} cy={158} r={5.5} fill={C.tangent} />
                    <text x={xP0(180000)} y={202} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                      {nat(180000)}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={xP0(180000)} y1={158} x2={xP0(183594)} y2={158} stroke={INK.red} strokeWidth={4} />
                        <circle cx={xP0(183594)} cy={158} r={6} fill={C.curve} />
                        <text x={xP0(183594)} y={122} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          {nat(183594)}
                        </text>
                        <text x={(xP0(180000) + xP0(183594)) / 2} y={146} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                          {hsub("E_a = ")}{nat(3594)}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={60} y={202} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {nat(175000)}
                        </text>
                        <text x={420} y={202} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {nat(185000)}
                        </text>
                        <text x={240} y={256} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("Sin conocer el valor real, sabemos que E_a < ")}{nat(5000)}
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
          const digits = ["8", "1", "3", "9", "4"];
          return (
            <>
              <PageHeading eyebrow="Explicar; primera cifra suprimida">La cota del error al redondear</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Note tone="purple">
                      <strong>Cota al redondear:</strong> el error absoluto cometido es menor que <strong>5 unidades del orden de la primera cifra suprimida</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`${natTex(81394)} \\to ${natTex(81000)} \\qquad E_a < 500`} />
                    <p>Se suprime desde las centenas (el 3), luego la cota son 5 centenas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={`${natTex(183594)} \\to ${natTex(180000)} \\qquad E_a < ${natTex(5000)}`} />
                    <Formula tex={`11\\,892\\,583 \\to 12\\text{ millones} \\qquad E_a < 0{,}5\\text{ millones}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Primera cifra suprimida al redondear 81 394 a 81 000">
                    <text x={240} y={56} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Redondeo a los millares: {nat(81394)} → {nat(81000)}
                    </text>
                    {digits.map((d, i) => {
                      const kept = i < 2;
                      const firstDropped = i === 2;
                      const fill = kept ? `${C.curve}1a` : firstDropped && beat >= 1 ? `${INK.red}24` : "#fffef7";
                      const stroke = kept ? C.curve : firstDropped && beat >= 1 ? INK.red : "#cbd5e1";
                      return (
                        <g key={i}>
                          <rect x={84 + i * 64} y={84} width={54} height={58} rx={7} fill={fill} stroke={stroke} strokeWidth={2} />
                          <text
                            x={111 + i * 64}
                            y={121}
                            textAnchor="middle"
                            fontSize={24}
                            fontWeight={700}
                            fill={firstDropped && beat >= 1 ? INK.red : kept ? C.curve : C.muted}
                          >
                            {d}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <line x1={239} y1={152} x2={239} y2={176} stroke={INK.red} strokeWidth={2} />
                        <text x={239} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          1.ª cifra suprimida: centenas
                        </text>
                        <text x={239} y={216} textAnchor="middle" fontSize={13} fill={C.ink}>
                          5 unidades de ese orden = 5 centenas = 500
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={70} y={240} width={340} height={46} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Intervalo de redondeo: [{nat(80500)}, {nat(81500)}{hsub(") → E_a < 500")}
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
          return (
            <>
              <PageHeading eyebrow="Explicar; comparar mediciones">Error relativo: el peso del error</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para comparar la precisión de dos medidas de distinto tamaño dividimos el error absoluto entre el valor real:
                    </p>
                    <Formula tex="E_r = \dfrac{E_a}{\text{valor real}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Misma cota de 0,5 unidades sobre <strong>126 km</strong> que sobre <strong>13 m</strong>:
                    </p>
                    <Formula tex="E_{r,1} < \dfrac{0{,}5}{126} \approx 0{,}004\;(0{,}4\,\%) \quad\text{vs}\quad E_{r,2} < \dfrac{0{,}5}{13} \approx 0{,}038\;(3{,}8\,\%)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Cuantas <strong>más cifras significativas</strong> tiene una aproximación, menor es su error relativo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación del error relativo entre 126 km, 13 m y 1 cifra significativa">
                    <text x={44} y={48} fontSize={13} fill={C.muted}>
                      {hsub("Distancia entre ciudades: 126 km (E_a < 0,5 km)")}
                    </text>
                    <rect x={44} y={58} width={360} height={26} rx={6} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.5} />
                    <rect x={44} y={58} width={4} height={26} rx={2} fill={C.tangent} />
                    <text x={44} y={104} fontSize={13} fontWeight={600} fill={C.tangent}>
                      {hsub("E_r < 0,5 / 126 ")}{plainRelation(0.5 / 126, 3)} (0,4 %) · muy precisa
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={148} fontSize={13} fill={C.muted}>
                          {hsub("Anchura de un arroyo: 13 m (E_a < 0,5 m)")}
                        </text>
                        <rect x={44} y={158} width={360} height={26} rx={6} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.5} />
                        <rect x={44} y={158} width={16} height={26} rx={3} fill={`${C.secant}66`} stroke={C.secant} strokeWidth={1.3} />
                        <text x={44} y={204} fontSize={13} fontWeight={600} fill={C.secant}>
                          {hsub("E_r < 0,5 / 13 ")}{plainRelation(0.5 / 13, 3)} (3,8 %) · menos precisa
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={246} fontSize={13} fill={C.muted}>
                          Solo 1 cifra significativa ({nat(180000)} vs {nat(200000)})
                        </text>
                        <rect x={44} y={256} width={360} height={26} rx={6} fill={`${INK.red}18`} stroke={INK.red} strokeWidth={1.5} />
                        <rect x={44} y={256} width={90} height={26} rx={4} fill={`${INK.red}55`} stroke={INK.red} strokeWidth={1.3} />
                        <text x={144} y={274} fontSize={13} fontWeight={600} fill={INK.red}>
                          hasta 25 % de error relativo
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cotaL = xVal(APPROX - state.cotaEa);
        const cotaR = xVal(APPROX + state.cotaEa);
        const handleEaPx = cotaR;
        const handleErPx = xEr(state.cotaEr);
        const colEa = solved ? C.tangent : C.point;
        const colEr = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Acota el error absoluto y relativo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Se aproxima una asistencia de <strong>{nat(REAL_VAL)}</strong> personas por <strong>{nat(APPROX)}</strong> (1 cifra significativa).
                </p>
                <p>
                  Arrastra el extremo del intervalo hasta la <strong>cota de error absoluto</strong> y ajusta la barra inferior con la <strong>cota de error relativo</strong>:
                </p>
                <Formula tex={`E_a < ${natTex(state.cotaEa)} \\qquad E_r < ${es(state.cotaEr, 2).replace(",", "{,}")}\\;(${es(state.cotaEr * 100, 0)}\\,\\%)`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar la cota absoluta y relativa de 234 590 aproximado a 200 000">
                  <Sketch
                    src={CINTA_SRC}
                    x={60}
                    y={32}
                    w={40}
                    fallback={<CintaAgrimensorFallback x={60} y={32} />}
                  />
                  <text x={92} y={36} fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("1. Cota absoluta E_a alrededor de ")}{nat(APPROX)}
                  </text>

                  <rect
                    x={cotaL}
                    y={92}
                    width={Math.max(0, cotaR - cotaL)}
                    height={36}
                    rx={6}
                    fill={`${colEa}20`}
                    stroke={colEa}
                    strokeWidth={1.5}
                    pointerEvents="none"
                  />
                  <line x1={LEFT} y1={110} x2={RIGHT} y2={110} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[100000, 150000, 200000, 250000, 300000].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xVal(v)} y1={103} x2={xVal(v)} y2={117} stroke={C.ink} strokeWidth={1.3} />
                      <text x={xVal(v)} y={145} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {nat(v)}
                      </text>
                    </g>
                  ))}
                  <circle cx={xVal(APPROX)} cy={110} r={5} fill={C.ink} pointerEvents="none" />
                  <circle cx={xVal(REAL_VAL)} cy={110} r={5} fill={INK.red} pointerEvents="none" />
                  <text x={xVal(REAL_VAL)} y={84} textAnchor="middle" fontSize={11} fontWeight={600} fill={INK.red} pointerEvents="none">
                    {nat(REAL_VAL)}
                  </text>
                  <text x={handleEaPx} y={164} textAnchor="middle" fontSize={12} fontWeight={600} fill={colEa} pointerEvents="none">
                    ±{nat(state.cotaEa)}
                  </text>
                  <DraggablePoint
                    x={handleEaPx}
                    y={110}
                    label="Cota del error absoluto"
                    color={colEa}
                    step={(RIGHT - LEFT) / 20}
                    onMove={(mx) => {
                      const v = MIN_V + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_V - MIN_V);
                      const dist = Math.round((v - APPROX) / 10000) * 10000;
                      setState((s) => ({ ...s, cotaEa: Math.max(10000, Math.min(100000, dist)), checked: false }));
                    }}
                  />

                  <text x={LEFT} y={208} fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("2. Cota del error relativo E_r < cota E_a / aproximación")}
                  </text>
                  <line x1={LEFT} y1={248} x2={RIGHT} y2={248} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  <rect
                    x={LEFT}
                    y={241}
                    width={Math.max(0, handleErPx - LEFT)}
                    height={14}
                    rx={7}
                    fill={`${colEr}33`}
                    stroke={colEr}
                    strokeWidth={1.4}
                    pointerEvents="none"
                  />
                  {Array.from({ length: 10 }, (_, i) => {
                    const v = 0.05 + i * 0.05;
                    const px = xEr(v);
                    const major = i % 2 === 1 || i === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 239 : 243} x2={px} y2={major ? 257 : 253} stroke={C.ink} />
                        {major && (
                          <text x={px} y={276} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {es(v, 2)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text x={handleErPx} y={230} textAnchor="middle" fontSize={12} fontWeight={600} fill={colEr} pointerEvents="none">
                    {hsub("E_r < ")}{es(state.cotaEr, 2)}
                  </text>
                  <DraggablePoint
                    x={handleErPx}
                    y={248}
                    label="Cota del error relativo"
                    color={colEr}
                    step={(RIGHT - LEFT) / 9}
                    onMove={(mx) => {
                      const raw = MIN_ER + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_ER - MIN_ER);
                      const snapped = Math.round(Math.max(MIN_ER, Math.min(MAX_ER, raw)) * 20) / 20;
                      setState((s) => ({ ...s, cotaEr: snapped, checked: false }));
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
