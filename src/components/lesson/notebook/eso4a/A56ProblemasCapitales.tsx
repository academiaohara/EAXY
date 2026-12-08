"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const COCHE_SRC = "/lesson/notebook/sistemas-2-4esoa/coche-viaje.png";

function CocheViajeFallback({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g pointerEvents="none" transform={flip ? `translate(${2 * x}, 0) scale(-1, 1)` : undefined}>
      <path
        d={`M${x - 18},${y + 4} L${x - 16},${y - 3} L${x - 8},${y - 10} L${x + 6},${y - 10} L${x + 14},${y - 2} L${x + 19},${y + 1} L${x + 19},${y + 6} L${x - 18},${y + 6} Z`}
        fill={flip ? "#ede9fe" : "#dbeafe"}
        stroke={C.ink}
        strokeWidth={1.5}
      />
      <circle cx={x - 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x + 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

const CAP_TOTAL = 20000;
const CAP_STEP = 1000;
const LEFT = 78;
const RIGHT = 442;
const xCap = (eur: number) => LEFT + (eur / CAP_TOTAL) * (RIGHT - LEFT);
const TRACK_STEP = ((RIGHT - LEFT) / CAP_TOTAL) * CAP_STEP;

const MAX_INT = 1500;
const xInt = (eur: number) => LEFT + (eur / MAX_INT) * (RIGHT - LEFT);

const roundCents = (v: number) => Math.round(v * 100) / 100;

type State = {
  x7: number;
  y3: number;
  checked: boolean;
};

const INITIAL: State = {
  x7: 10000,
  y3: 10000,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x7: Math.round(num(s.x7, INITIAL.x7, 0, CAP_TOTAL) / CAP_STEP) * CAP_STEP,
    y3: Math.round(num(s.y3, INITIAL.y3, 0, CAP_TOTAL) / CAP_STEP) * CAP_STEP,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A56 (problemas con capitales y porcentajes):
 * Jaime invierte 20 000 € en dos partes: x al 7 % e y al 3 %, obteniendo 760 € en un año.
 * Sistema: x + y = 20 000 y 0,07x + 0,03y = 760 → x = 4 000 €, y = 16 000 €.
 */
export function checkCapitalSplitProblem(x7: number, y3: number) {
  const total = x7 + y3;
  if (total !== CAP_TOTAL) {
    return {
      ok: false,
      message: `El capital invertido suma x + y = ${nat(total)} €, pero Jaime reparte exactamente ${nat(CAP_TOTAL)} €.`,
    };
  }
  const interest = roundCents(0.07 * x7 + 0.03 * y3);
  if (Math.abs(interest - 760) > 1e-6) {
    return {
      ok: false,
      message: `Los dos capitales ya suman ${nat(CAP_TOTAL)} €, pero el interés anual es ${es(interest)} € en lugar de 760 €.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: ${nat(4000)} € al 7 % (280 €) y ${nat(16000)} € al 3 % (480 €) suman ${nat(20000)} € y generan 760 €.`,
  };
}

export default function A56ProblemasCapitales() {
  const [state, setState] = useNotebookState("n4a-56", INITIAL, validate);
  const result = state.checked ? checkCapitalSplitProblem(state.x7, state.y3) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Repartir un capital en dos inversiones",
      beats: 3,
      tutor: {
        say: ["Una ecuación suma los capitales invertidos y la otra suma los intereses generados por cada parte."],
        doubts: [
          {
            id: "tanto",
            label: "¿Cómo paso el porcentaje a decimal?",
            message: "Divide entre 100: el 4 % es 0,04 y el 5 % es 0,05. Una pérdida del 11 % lleva signo negativo: −0,11.",
          },
        ],
      },
    },
    {
      title: "Precios con rebajas o pérdidas",
      beats: 3,
      tutor: {
        say: ["Con una rebaja del 15 %, se paga el 85 % del precio original (0,85x)."],
        doubts: [
          {
            id: "multiplicar",
            label: "¿Cómo se quitan los decimales del sistema?",
            message: "Multiplica la segunda ecuación por 100: 0,85x + 0,88y = 65,80 pasa a 85x + 88y = 6 580.",
          },
        ],
      },
    },
    {
      title: "Móviles que salen al encuentro",
      beats: 3,
      tutor: {
        say: ["Cuando dos coches salen a la vez uno hacia el otro, la suma de las distancias recorridas es la separación inicial."],
        doubts: [
          {
            id: "encuentro",
            label: "¿Por qué tienen el mismo tiempo t?",
            message: "Porque salen en el mismo instante y se cruzan en el mismo instante: han viajado las mismas t horas.",
          },
        ],
      },
    },
    {
      title: "Reto: el capital de Jaime",
      done: solved,
      tutor: {
        say: ["Ajusta las cantidades al 7 % y al 3 % hasta sumar 20 000 € y obtener 760 € de ganancia."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En 0,07x + 0,03(20 000 − x) = 760 queda 0,04x + 600 = 760 ⇒ 0,04x = 160 ⇒ x = 4 000 €.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-56"
      title="Problemas con sistemas (II)"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · intereses y porcentajes">Repartir un capital en dos inversiones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se reparten <strong>{nat(100000)} €</strong> entre un banco al <strong>4 %</strong> (<strong>x</strong>) y acciones al{" "}
                    <strong>5 %</strong> (<strong>y</strong>), ganando <strong>{nat(4700)} €</strong> al año.
                  </p>
                  <Formula tex="\begin{cases} x + y = 100\,000 \\ 0{,}04x + 0{,}05y = 4\,700 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos la 2.ª por 100 y restamos 4 veces la 1.ª:</p>
                    <Formula tex="4x + 5y - (4x + 4y) = 470\,000 - 400\,000 \;\Rightarrow\; y = 70\,000" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      El 4 % es 0,04 (no 0,4). Si una inversión pierde un 11 %, entra con signo menos: −0,11y. Aquí x = {nat(30000)} € e y = {nat(70000)} €.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 100 000 euros al 4% y al 5% generando 4 700 euros">
                    <text x={36} y={48} fontSize={14} fontWeight={600} fill={C.curve}>
                      Capital invertido: x + y = {nat(100000)} €
                    </text>
                    <rect x={36} y={62} width={122} height={36} rx={5} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={97} y={85} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {beat >= 2 ? `${nat(30000)} €` : "x (4 %)"}
                    </text>
                    <rect x={158} y={62} width={286} height={36} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                    <text x={301} y={85} textAnchor="middle" fontSize={13} fill={C.point}>
                      {beat >= 1 ? `${nat(70000)} €` : "y (5 %)"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={36} y={142} fontSize={14} fontWeight={600} fill={C.secant}>
                          Interés en un año: 0,04x + 0,05y = {nat(4700)} €
                        </text>
                        <rect x={36} y={156} width={104} height={34} rx={5} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={88} y={178} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {beat >= 2 ? `${nat(1200)} €` : "0,04x"}
                        </text>
                        <rect x={140} y={156} width={304} height={34} rx={5} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.5} />
                        <text x={292} y={178} textAnchor="middle" fontSize={13} fill={C.point}>
                          {beat >= 1 ? `0,05 · ${nat(70000)} = ${nat(3500)} €` : "0,05y"}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={222} width={408} height={62} rx={8} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={248} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {nat(1200)} € + {nat(3500)} € = {nat(4700)} € ✓
                        </text>
                        <text x={240} y={270} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          {nat(30000)} € al 4 % y {nat(70000)} € al 5 %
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
              <PageHeading eyebrow="Explicar · descuentos porcentuales">Precios con rebajas o pérdidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una camisa (<strong>x</strong>) y un jersey (<strong>y</strong>) costaban <strong>76 €</strong>. Con un <strong>15 %</strong> de rebaja en la camisa y un <strong>12 %</strong> en el jersey, se pagan <strong>65,80 €</strong>.
                  </p>
                  <Formula tex="\begin{cases} x + y = 76 \\ 0{,}85x + 0{,}88y = 65{,}80 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Sustituimos <strong>x = 76 − y</strong>:</p>
                    <Formula tex="0{,}85(76 - y) + 0{,}88y = 65{,}80 \;\Rightarrow\; 64{,}60 + 0{,}03y = 65{,}80 \;\Rightarrow\; y = 40" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Jersey: 40 € (rebajado: 35,20 €). Camisa: 36 € (rebajada: 30,60 €). Suma: 30,60 + 35,20 = 65,80 € ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Camisa y jersey de 76 euros rebajados a 65,80 euros">
                    <text x={36} y={48} fontSize={14} fontWeight={600} fill={C.curve}>
                      Sin rebaja (100 %): x + y = 76 €
                    </text>
                    <rect x={36} y={62} width={190} height={36} rx={5} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={131} y={85} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {beat >= 2 ? "Camisa: 36 €" : "x (100 %)"}
                    </text>
                    <rect x={226} y={62} width={212} height={36} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                    <text x={332} y={85} textAnchor="middle" fontSize={13} fill={C.point}>
                      {beat >= 1 ? "Jersey: 40 €" : "y (100 %)"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={36} y={142} fontSize={14} fontWeight={600} fill={C.secant}>
                          Con rebaja (−15 % y −12 %): 0,85x + 0,88y = 65,80 €
                        </text>
                        <rect x={36} y={156} width={162} height={34} rx={5} fill={`${C.curve}28`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={117} y={178} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {beat >= 2 ? "30,60 € (85 %)" : "0,85x"}
                        </text>
                        <rect x={198} y={156} width={186} height={34} rx={5} fill={`${C.point}28`} stroke={C.point} strokeWidth={1.6} />
                        <text x={291} y={178} textAnchor="middle" fontSize={13} fill={C.point}>
                          {beat >= 1 ? "35,20 € (88 %)" : "0,88y"}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={222} width={408} height={60} rx={8} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={248} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          30,60 € + 35,20 € = 65,80 € ✓
                        </text>
                        <text x={240} y={270} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          Ahorro total: 10,20 € (5,40 € + 4,80 €)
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
          const xRoad = (km: number) => 48 + (km / 400) * 384;
          const posA = beat === 0 ? 90 : 180;
          const posB = beat === 0 ? 400 - 110 : 180;

          return (
            <>
              <PageHeading eyebrow="Explicar · distancia = velocidad × tiempo">Móviles que salen al encuentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos ciudades A y B distan <strong>400 km</strong>. Un coche sale de A a <strong>90 km/h</strong> y otro, a la vez, de B a{" "}
                    <strong>110 km/h</strong> hacia A.
                  </p>
                  <Formula tex="\begin{cases} x = 90t \\ 400 - x = 110t \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Sumando ambas ecuaciones se elimina <strong>x</strong>:</p>
                    <Formula tex="400 = 200t \;\Rightarrow\; t = 2\text{ h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Se cruzan a x = 90 · 2 = 180 km de A (y a 110 · 2 = 220 km de B; 180 + 220 = 400 km ✓).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos coches saliendo de A y B a 90 y 110 km/h cruzándose a 180 km">
                    <text x={48} y={54} fontSize={14} fontWeight={600} fill={C.curve}>
                      Ciudad A (0 km)
                    </text>
                    <text x={432} y={54} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      Ciudad B (400 km)
                    </text>

                    <line x1={xRoad(0)} y1={136} x2={xRoad(400)} y2={136} stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
                    {[0, 100, 180, 300, 400].map((km) => (
                      <g key={km}>
                        <line x1={xRoad(km)} y1={128} x2={xRoad(km)} y2={144} stroke={km === 180 ? C.tangent : C.muted} strokeWidth={km === 180 ? 2 : 1.3} />
                        <text x={xRoad(km)} y={162} textAnchor="middle" fontSize={11} fill={km === 180 && beat >= 2 ? C.tangent : C.muted}>
                          {km} km
                        </text>
                      </g>
                    ))}

                    <line x1={xRoad(0)} y1={136} x2={xRoad(posA)} y2={136} stroke={C.curve} strokeWidth={4} />
                    <line x1={xRoad(400)} y1={136} x2={xRoad(posB)} y2={136} stroke={C.point} strokeWidth={4} />

                    <Sketch
                      src={COCHE_SRC}
                      x={xRoad(posA)}
                      y={104}
                      w={48}
                      h={30}
                      fallback={<CocheViajeFallback x={xRoad(posA)} y={104} />}
                    />
                    <Sketch
                      src={COCHE_SRC}
                      x={xRoad(posB)}
                      y={104}
                      w={48}
                      h={30}
                      fallback={<CocheViajeFallback x={xRoad(posB)} y={104} flip />}
                    />

                    <text x={xRoad(posA / 2)} y={196} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {beat >= 1 ? "x = 90 · 2 = 180 km" : "90 km/h →"}
                    </text>
                    <text x={xRoad((400 + posB) / 2)} y={196} textAnchor="middle" fontSize={13} fill={C.point}>
                      {beat >= 1 ? "110 · 2 = 220 km" : "← 110 km/h"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={48} y={224} width={384} height={60} rx={8} fill={`${beat >= 2 ? C.tangent : C.secant}18`} stroke={beat >= 2 ? C.tangent : C.secant} strokeWidth={1.6} />
                        <text x={240} y={250} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : C.secant}>
                          {beat >= 2 ? "Encuentro en t = 2 h a 180 km de A ✓" : "Velocidad de acercamiento: 90 + 110 = 200 km/h → t = 2 h"}
                        </text>
                        {beat >= 2 && (
                          <text x={240} y={271} textAnchor="middle" fontSize={12} fill={C.tangent}>
                            180 km + 220 km = 400 km
                          </text>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const totalCap = state.x7 + state.y3;
        const capOk = totalCap === CAP_TOTAL;
        const interest = roundCents(0.07 * state.x7 + 0.03 * state.y3);
        const intOk = Math.abs(interest - 760) < 1e-6;
        const colCap = solved || capOk ? C.tangent : C.curve;
        const colInt = solved || intOk ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El capital de Jaime</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Jaime tiene <strong>{nat(20000)} €</strong>. Pone una parte <strong>x</strong> al <strong>7 %</strong> y otra parte{" "}
                  <strong>y</strong> al <strong>3 %</strong>, y gana <strong>760 €</strong> en un año.
                </p>
                <p>Arrastra ambos capitales (en saltos de {nat(1000)} €) hasta cuadrar el total invertido y la ganancia:</p>
                <Note tone="blue">
                  Al 7 % (x): {nat(state.x7)} € · Al 3 % (y): {nat(state.y3)} €
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: reparto de 20 000 euros al 7% y 3% para ganar 760 euros">
                  <g pointerEvents="none">
                    {[0, 5000, 10000, 15000, 20000].map((eur) => (
                      <g key={`c-${eur}`}>
                        <line x1={xCap(eur)} y1={24} x2={xCap(eur)} y2={134} stroke="#e3e5f3" strokeWidth={1.1} />
                        <text x={xCap(eur)} y={150} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {nat(eur)} €
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* Capital al 7% */}
                  <g>
                    <text x={LEFT} y={35} fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                      Al 7 % (x): {nat(state.x7)} €
                    </text>
                    <line x1={LEFT} y1={54} x2={RIGHT} y2={54} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={42}
                      width={Math.max(2, xCap(state.x7) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.curve}33`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <DraggablePoint
                      x={xCap(state.x7)}
                      y={54}
                      label="Capital al 7 % (x)"
                      color={solved ? C.tangent : C.curve}
                      step={TRACK_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          x7: Math.max(0, Math.min(CAP_TOTAL, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * CAP_TOTAL) / CAP_STEP) * CAP_STEP)),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Capital al 3% */}
                  <g>
                    <text x={LEFT} y={91} fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                      Al 3 % (y): {nat(state.y3)} €
                    </text>
                    <line x1={LEFT} y1={110} x2={RIGHT} y2={110} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={98}
                      width={Math.max(2, xCap(state.y3) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.point}33`}
                      stroke={solved ? C.tangent : C.point}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <DraggablePoint
                      x={xCap(state.y3)}
                      y={110}
                      label="Capital al 3 % (y)"
                      color={solved ? C.tangent : C.point}
                      step={TRACK_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          y3: Math.max(0, Math.min(CAP_TOTAL, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * CAP_TOTAL) / CAP_STEP) * CAP_STEP)),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Barras de comprobación */}
                  <g pointerEvents="none">
                    <text x={LEFT} y={184} fontSize={13} fontWeight={600} fill={colCap}>
                      Capital total: x + y = {nat(totalCap)} € (meta: {nat(20000)} €)
                    </text>
                    <line x1={xCap(CAP_TOTAL / 2)} y1={189} x2={xCap(CAP_TOTAL / 2)} y2={216} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={191}
                      width={Math.max(2, xCap(Math.min(CAP_TOTAL, totalCap / 2)) - LEFT)}
                      height={20}
                      rx={4}
                      fill={`${colCap}28`}
                      stroke={colCap}
                      strokeWidth={1.5}
                    />
                    {[0, 20000, 40000].map((v) => (
                      <text key={`sum-${v}`} x={xCap(v / 2)} y={226} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {nat(v)} €
                      </text>
                    ))}

                    <text x={LEFT} y={248} fontSize={13} fontWeight={600} fill={colInt}>
                      Ganancia anual: 0,07x + 0,03y = {es(interest)} € (meta: 760 €)
                    </text>
                    <line x1={xInt(760)} y1={254} x2={xInt(760)} y2={284} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={256}
                      width={Math.max(2, xInt(Math.min(MAX_INT, interest)) - LEFT)}
                      height={22}
                      rx={4}
                      fill={`${colInt}28`}
                      stroke={colInt}
                      strokeWidth={1.5}
                    />
                    {[0, 380, 760, 1140, 1500].map((v) => (
                      <text key={`i-${v}`} x={xInt(v)} y={302} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {nat(v)} €
                      </text>
                    ))}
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
