"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BOLSA_SRC = "/lesson/notebook/aritmeticos-1-4esoa/bolsa-monedas.png";

function BolsaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 10},${y - 12} L${x - 6},${y - 18} L${x + 6},${y - 18} L${x + 10},${y - 12} C${x + 18},${y - 2} ${x + 16},${y + 18} ${x},${y + 18} C${x - 16},${y + 18} ${x - 18},${y - 2} ${x - 10},${y - 12} Z`}
        fill="#f7e3a8"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <line x1={x - 8} y1={y - 11} x2={x + 8} y2={y - 11} stroke={C.secant} strokeWidth={2} />
      <circle cx={x} cy={y + 4} r={5} fill="none" stroke={C.secant} strokeWidth={1.4} />
    </g>
  );
}

const TOTAL_EUR = 264;
const BAR_LEFT = 54;
const BAR_RIGHT = 438;
const STEP_EUR = 2;
const xEur = (v: number) => BAR_LEFT + (v / TOTAL_EUR) * (BAR_RIGHT - BAR_LEFT);

export type RepartoState = {
  cut1: number;
  cut2: number;
  checked: boolean;
};

export const INITIAL_REPARTO: RepartoState = {
  cut1: 88,
  cut2: 176,
  checked: false,
};

const snapEur = (px: number, lo: number, hi: number) => {
  const raw = ((px - BAR_LEFT) / (BAR_RIGHT - BAR_LEFT)) * TOTAL_EUR;
  const clamped = Math.max(lo, Math.min(hi, raw));
  return Math.round(clamped / STEP_EUR) * STEP_EUR;
};

const validate = (raw: unknown): RepartoState => {
  const s = (raw ?? {}) as Partial<RepartoState>;
  const cut1 = Math.round(num(s.cut1, INITIAL_REPARTO.cut1, 2, TOTAL_EUR - 4) / STEP_EUR) * STEP_EUR;
  const cut2 = Math.round(num(s.cut2, INITIAL_REPARTO.cut2, cut1 + 2, TOTAL_EUR - 2) / STEP_EUR) * STEP_EUR;
  return {
    cut1,
    cut2,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reparto proporcional de 264 € entre 2, 3 y 7 días:
 * Total de días = 12 → 264 : 12 = 22 €/día.
 * Juan (2 d) = 44 € (cut1 = 44), Pedro (3 d) = 66 € (cut2 = 110), Rufino (7 d) = 154 €.
 */
export function checkRepartosProporcionales(cut1: number, cut2: number) {
  const juan = cut1;
  const pedro = cut2 - cut1;
  const rufino = TOTAL_EUR - cut2;

  if (juan === 88 && pedro === 88 && rufino === 88) {
    return {
      ok: false,
      message: "Has repartido los 264 € en tres partes iguales (88 € cada uno). El reparto debe ser proporcional a los días de uso: 2 + 3 + 7 = 12 días, a 264 : 12 = 22 €/día.",
    };
  }
  if (juan !== 44) {
    return {
      ok: false,
      message: `A Juan le asignas ${es(juan)} €. Como la motosierra cuesta 264 : 12 = 22 €/día y la usa 2 días, Juan paga 2 · 22 = 44 €.`,
    };
  }
  if (pedro !== 66) {
    return {
      ok: false,
      message: `Juan ya tiene sus 44 €, pero a Pedro le asignas ${es(pedro)} € (y a Rufino ${es(rufino)} €). Para 3 días, Pedro paga 3 · 22 = 66 € (corte en 44 + 66 = 110 €).`,
    };
  }
  if (rufino !== 154) {
    return {
      ok: false,
      message: `Revisa la parte de Rufino (${es(rufino)} €): 7 días a 22 €/día son 154 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: a 22 €/día, Juan paga 44 €, Pedro 66 € y Rufino 154 € (44 + 66 + 154 = 264 €).",
  };
}

export default function A27RepartosProporcionales() {
  const [state, setState] = useNotebookState("n4a-27", INITIAL_REPARTO, validate);
  const result = state.checked ? checkRepartosProporcionales(state.cut1, state.cut2) : null;
  const solved = result?.ok === true;

  const juan = state.cut1;
  const pedro = state.cut2 - state.cut1;
  const rufino = TOTAL_EUR - state.cut2;

  const pages: NotebookPage[] = [
    {
      title: "Repartir en partes iguales a los valores",
      beats: 3,
      tutor: {
        say: ["Suma todos los valores para saber en cuántas partes iguales se divide el total."],
        doubts: [
          {
            id: "comprobar-reparto",
            label: "¿Cómo compruebo que el reparto está bien?",
            message: "Las cantidades repartidas deben sumar el total y las fracciones de cada uno deben sumar 1.",
          },
        ],
      },
    },
    {
      title: "Solo importa la proporción",
      beats: 3,
      tutor: {
        say: ["Multiplicar todos los pesos por el mismo número no cambia las fracciones del reparto."],
        doubts: [
          {
            id: "porcentajes",
            label: "¿Y si los pesos vienen en porcentaje?",
            message: "Los porcentajes ya suman 100 partes: basta multiplicar el total por cada porcentaje (en decimal).",
          },
        ],
      },
    },
    {
      title: "Repartir según el tiempo de uso",
      beats: 3,
      tutor: {
        say: ["Cuando se comparte un gasto, quien usa más tiempo un servicio paga la parte proporcional."],
        doubts: [
          {
            id: "precio-dia",
            label: "¿Por qué se divide entre la suma de días?",
            message: "Porque así hallas cuánto cuesta 1 día de uso (el valor de una parte) y multiplicas por los días de cada uno.",
          },
        ],
      },
    },
    {
      title: "Reto: alquiler de la motosierra",
      done: solved,
      tutor: {
        say: ["Mueve los dos divisores sobre la barra de 264 € para asignar a cada vecino su parte según los días."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Son 2 + 3 + 7 = 12 días. Cada día cuesta 264 : 12 = 22 €. Multiplica 22 por 2, por 3 y por 7.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-27"
      title="Repartos proporcionales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_REPARTO)}
    >
      {(page, beat) => {
        if (page === 0) {
          const totalW = 384;
          const unitW = totalW / 8;
          return (
            <>
              <PageHeading eyebrow="Explicar · partes del total">Repartir en partes iguales a los valores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Tres socios invierten <strong>1</strong>, <strong>2</strong> y <strong>5</strong> millones de euros y el negocio rinde <strong>600 000 €</strong>. Dividimos el beneficio entre la suma de aportaciones:
                    </p>
                    <Formula tex="1 + 2 + 5 = 8\text{ partes} \qquad 600\,000 : 8 = 75\,000\text{ €/parte}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada socio recibe tantas partes como millones aportó:</p>
                    <Formula tex="75\,000\text{ €} \qquad 150\,000\text{ €} \qquad 375\,000\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Comprobación: 75 000 + 150 000 + 375 000 = <strong>600 000 €</strong>, y las fracciones 1/8 + 2/8 + 5/8 = 1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra dividida en 8 partes iguales para repartir 600 000 €">
                    <Sketch
                      src={BOLSA_SRC}
                      x={56}
                      y={52}
                      w={44}
                      fallback={<BolsaFallback x={56} y={52} />}
                    />
                    <text x={96} y={48} fontSize={14} fontWeight={600} fill={C.ink}>
                      Total a repartir: 600 000 € en 8 partes
                    </text>
                    <text x={96} y={68} fontSize={13} fill={C.muted}>
                      1 parte = 75 000 €
                    </text>

                    {/* 8 bloques */}
                    {Array.from({ length: 8 }, (_, i) => {
                      const col = i < 1 ? C.curve : i < 3 ? C.point : C.tangent;
                      return (
                        <g key={i}>
                          <rect
                            x={48 + i * unitW}
                            y={104}
                            width={unitW - 3}
                            height={52}
                            rx={4}
                            fill={`${col}24`}
                            stroke={col}
                            strokeWidth={1.6}
                          />
                          <text
                            x={48 + i * unitW + (unitW - 3) / 2}
                            y={135}
                            textAnchor="middle"
                            fontSize={12}
                            fontWeight={600}
                            fill={col}
                          >
                            75k
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        {/* Llaves / rótulos de cada socio */}
                        <rect x={48} y={176} width={unitW - 3} height={42} rx={6} fill={`${C.curve}14`} stroke={C.curve} />
                        <text x={48 + (unitW - 3) / 2} y={195} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>S1</text>
                        <text x={48 + (unitW - 3) / 2} y={211} textAnchor="middle" fontSize={11} fill={C.ink}>75k</text>

                        <rect x={48 + unitW} y={176} width={2 * unitW - 3} height={42} rx={6} fill={`${C.point}14`} stroke={C.point} />
                        <text x={48 + 2 * unitW - 1} y={195} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>Socio 2</text>
                        <text x={48 + 2 * unitW - 1} y={211} textAnchor="middle" fontSize={12} fill={C.ink}>150 000 €</text>

                        <rect x={48 + 3 * unitW} y={176} width={5 * unitW - 3} height={42} rx={6} fill={`${C.tangent}14`} stroke={C.tangent} />
                        <text x={48 + 5.5 * unitW - 1} y={195} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>Socio 3 (5 partes)</text>
                        <text x={48 + 5.5 * unitW - 1} y={211} textAnchor="middle" fontSize={12} fill={C.ink}>375 000 €</text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={264} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        75 000 + 150 000 + 375 000 = 600 000 €
                      </text>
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
              <PageHeading eyebrow="Explicar · fracciones invariantes">Solo importa la proporción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La parte correspondiente a un valor <em>a</em> solo depende de la fracción respecto a la suma:</p>
                    <Formula tex="\text{parte de } a = \dfrac{a}{a + b + c} \cdot \text{total}" />
                    <p>Invertir 1, 2 y 5 da exactamente el mismo reparto que invertir 2, 4 y 10 (o 10, 20 y 50).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si tres socios aportan el <strong>65 %</strong>, <strong>20 %</strong> y el resto (<strong>15 %</strong>) de 272 000 € con un 8 % de rentabilidad (21 760 €), el tercero cobra:
                    </p>
                    <Formula tex="0{,}15 \cdot 21\,760 = 3\,264\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Error típico</span>: dividir 600 000 € entre los 3 socios (200 000 € cada uno) en lugar de dividir entre la suma de aportaciones (8).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mismo reparto con pesos 1, 2, 5 y con 2, 4, 10">
                    <text x={44} y={42} fontSize={14} fill={C.muted}>
                      Pesos proporcionales producen idénticas fracciones:
                    </text>

                    {/* Fila 1: 1, 2, 5 */}
                    <text x={44} y={76} fontSize={13} fontWeight={600} fill={C.ink}>Pesos 1, 2, 5 (suma 8):</text>
                    <rect x={44} y={88} width={48} height={36} fill={`${C.curve}26`} stroke={C.curve} />
                    <rect x={92} y={88} width={96} height={36} fill={`${C.point}26`} stroke={C.point} />
                    <rect x={188} y={88} width={240} height={36} fill={`${C.tangent}26`} stroke={C.tangent} />
                    <text x={68} y={111} textAnchor="middle" fontSize={12} fill={C.curve}>1/8</text>
                    <text x={140} y={111} textAnchor="middle" fontSize={12} fill={C.point}>2/8</text>
                    <text x={308} y={111} textAnchor="middle" fontSize={12} fill={C.tangent}>5/8</text>

                    {/* Fila 2: 2, 4, 10 */}
                    <text x={44} y={156} fontSize={13} fontWeight={600} fill={C.ink}>Pesos 2, 4, 10 (suma 16):</text>
                    <rect x={44} y={168} width={48} height={36} fill={`${C.curve}26`} stroke={C.curve} />
                    <rect x={92} y={168} width={96} height={36} fill={`${C.point}26`} stroke={C.point} />
                    <rect x={188} y={168} width={240} height={36} fill={`${C.tangent}26`} stroke={C.tangent} />
                    <text x={68} y={191} textAnchor="middle" fontSize={12} fill={C.curve}>2/16</text>
                    <text x={140} y={191} textAnchor="middle" fontSize={12} fill={C.point}>4/16</text>
                    <text x={308} y={191} textAnchor="middle" fontSize={12} fill={C.tangent}>10/16</text>

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={228} width={384} height={54} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={236} y={251} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          ✕ Reparto igualitario (1/3 cada uno) ≠ Reparto proporcional
                        </text>
                        <text x={236} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Solo se igualan los importes si los pesos son iguales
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
              <PageHeading eyebrow="Explicar · gastos compartidos">Repartir según el tiempo o la cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos hermanas compran <strong>5 juegos de toallas</strong> por <strong>175 €</strong>. Una se queda con 3 juegos y la otra con 2.
                    </p>
                    <Formula tex="175 : (3 + 2) = 35\text{ €/juego} \;\Rightarrow\; 105\text{ € y } 70\text{ €}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con tiempo de uso pasa igual: si dos amigos comparten un alquiler de <strong>180 €</strong> durante 4 y 5 días:
                    </p>
                    <Formula tex="180 : (4 + 5) = 20\text{ €/día} \;\Rightarrow\; 80\text{ € y } 100\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      La clave en cualquier reparto es encontrar el <strong>valor de una unidad</strong> (1 juego, 1 día, 1 millón) dividiendo el total entre la suma.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 5 juegos de toallas por 175 € y alquiler por días">
                    <text x={44} y={40} fontSize={14} fontWeight={600} fill={C.curve}>
                      Ejemplo 1: 5 juegos por 175 € (35 € cada juego)
                    </text>
                    {[0, 1, 2, 3, 4].map((i) => {
                      const col = i < 3 ? C.curve : C.point;
                      return (
                        <g key={i}>
                          <rect
                            x={44 + i * 76}
                            y={56}
                            width={70}
                            height={44}
                            rx={6}
                            fill={`${col}22`}
                            stroke={col}
                            strokeWidth={1.6}
                          />
                          <text x={79 + i * 76} y={83} textAnchor="middle" fontSize={13} fontWeight={600} fill={col}>
                            35 €
                          </text>
                        </g>
                      );
                    })}
                    <text x={154} y={120} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      3 juegos → 105 €
                    </text>
                    <text x={346} y={120} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      2 juegos → 70 €
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={36} y1={148} x2={444} y2={148} stroke="#d5dceb" strokeWidth={1.2} />
                        <text x={44} y={180} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Ejemplo 2: 9 días por 180 € (20 €/día)
                        </text>
                        <rect x={44} y={196} width={168} height={42} rx={6} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={128} y={222} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          4 días → 80 €
                        </text>
                        <rect x={216} y={196} width={210} height={42} rx={6} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={321} y={222} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          5 días → 100 €
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={276} textAnchor="middle" fontSize={13} fill={C.muted}>
                        Siempre: Total : Suma de unidades = Valor de 1 unidad
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const x1 = xEur(state.cut1);
        const x2 = xEur(state.cut2);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Alquiler de la motosierra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Tres vecinos alquilan una motosierra durante <strong>12 días</strong> por <strong>264 €</strong>: Juan la usa <strong>2 días</strong>, Pedro <strong>3 días</strong> y Rufino <strong>7 días</strong>.
                </p>
                <p>Arrastra los dos divisores sobre la barra del total hasta que cada tramo muestre lo que paga cada vecino.</p>
                <Note tone="blue">
                  Juan: <strong>{es(juan)} €</strong> · Pedro: <strong>{es(pedro)} €</strong> · Rufino: <strong>{es(rufino)} €</strong> (suma: 264 €).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: partir la barra de 264 € para Juan, Pedro y Rufino">
                  <Sketch
                    src={BOLSA_SRC}
                    x={52}
                    y={52}
                    w={42}
                    fallback={<BolsaFallback x={52} y={52} />}
                  />
                  <text x={86} y={46} fontSize={14} fontWeight={600} fill={C.ink} pointerEvents="none">
                    Total del alquiler: 264 € (12 días)
                  </text>
                  <text x={86} y={66} fontSize={13} fill={C.muted} pointerEvents="none">
                    Juan: 2 días · Pedro: 3 días · Rufino: 7 días
                  </text>

                  {/* Regla graduada */}
                  {[0, 44, 88, 132, 176, 220, 264].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xEur(v)} y1={116} x2={xEur(v)} y2={190} stroke="#e3e7f3" strokeWidth={1.2} />
                      <text x={xEur(v)} y={210} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v} €
                      </text>
                    </g>
                  ))}

                  {/* Tres tramos de la barra */}
                  <rect
                    x={BAR_LEFT}
                    y={128}
                    width={Math.max(0, x1 - BAR_LEFT)}
                    height={46}
                    rx={4}
                    fill={`${C.curve}2a`}
                    stroke={C.curve}
                    strokeWidth={1.8}
                    pointerEvents="none"
                  />
                  <rect
                    x={x1}
                    y={128}
                    width={Math.max(0, x2 - x1)}
                    height={46}
                    fill={`${C.point}2a`}
                    stroke={C.point}
                    strokeWidth={1.8}
                    pointerEvents="none"
                  />
                  <rect
                    x={x2}
                    y={128}
                    width={Math.max(0, BAR_RIGHT - x2)}
                    height={46}
                    rx={4}
                    fill={`${C.tangent}2a`}
                    stroke={C.tangent}
                    strokeWidth={1.8}
                    pointerEvents="none"
                  />

                  {/* Rótulos sobre/bajo los tramos */}
                  <text x={(BAR_LEFT + x1) / 2} y={114} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve} pointerEvents="none">
                    J: {es(juan)} €
                  </text>
                  <text x={(x1 + x2) / 2} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point} pointerEvents="none">
                    P: {es(pedro)} €
                  </text>
                  <text x={(x2 + BAR_RIGHT) / 2} y={114} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent} pointerEvents="none">
                    R: {es(rufino)} €
                  </text>

                  {/* Tarjetas resumen abajo */}
                  <g pointerEvents="none">
                    <rect x={48} y={236} width={118} height={46} rx={8} fill={`${C.curve}12`} stroke={C.curve} />
                    <text x={107} y={256} textAnchor="middle" fontSize={12} fill={C.curve}>Juan (2 d)</text>
                    <text x={107} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{es(juan)} €</text>

                    <rect x={181} y={236} width={118} height={46} rx={8} fill={`${C.point}12`} stroke={C.point} />
                    <text x={240} y={256} textAnchor="middle" fontSize={12} fill={C.point}>Pedro (3 d)</text>
                    <text x={240} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{es(pedro)} €</text>

                    <rect x={314} y={236} width={118} height={46} rx={8} fill={`${C.tangent}12`} stroke={C.tangent} />
                    <text x={373} y={256} textAnchor="middle" fontSize={12} fill={C.tangent}>Rufino (7 d)</text>
                    <text x={373} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{es(rufino)} €</text>
                  </g>

                  {/* Asas arrastrables */}
                  <DraggablePoint
                    x={x1}
                    y={151}
                    label="Divisor entre Juan y Pedro"
                    color={C.curve}
                    step={((BAR_RIGHT - BAR_LEFT) * STEP_EUR) / TOTAL_EUR}
                    onMove={(mx) => {
                      const nextCut1 = snapEur(mx, 2, state.cut2 - 2);
                      setState((s) => ({ ...s, cut1: nextCut1, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={x2}
                    y={151}
                    label="Divisor entre Pedro y Rufino"
                    color={C.point}
                    step={((BAR_RIGHT - BAR_LEFT) * STEP_EUR) / TOTAL_EUR}
                    onMove={(mx) => {
                      const nextCut2 = snapEur(mx, state.cut1 + 2, TOTAL_EUR - 2);
                      setState((s) => ({ ...s, cut2: nextCut2, checked: false }));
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
