"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const COCHE_SRC = "/lesson/notebook/aritmeticos-2-4esoa/coche-movil.png";
const CICLISTA_SRC = "/lesson/notebook/aritmeticos-2-4esoa/ciclista-movil.png";

function CocheFallback({ x, y, color = C.curve }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <path
        d={`M${x - 18},${y + 6} H${x + 18} V${y - 1} L${x + 10},${y - 3} L${x + 4},${y - 10} H${x - 8} L${x - 14},${y - 2} L${x - 18},${y - 1} Z`}
        fill={`${color}2e`}
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <circle cx={x - 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

function CiclistaFallback({ x, y, color = C.point }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <circle cx={x - 11} cy={y + 6} r={6} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 11} cy={y + 6} r={6} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <path
        d={`M${x - 11},${y + 6} L${x - 2},${y - 2} L${x + 7},${y - 2} L${x + 11},${y + 6} M${x - 2},${y - 2} L${x},${y + 6} L${x + 7},${y - 2}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={x + 3} cy={y - 9} r={3} fill={color} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 428;

// Pista 1: Encuentro en 270 km (100 km/h vs 80 km/h) -> t = 1,5 h = 90 min
const DIST_MEET = 270;
const xMeet = (km: number) => LEFT + (km / DIST_MEET) * (RIGHT - LEFT);
const T_MEET_MIN = 0.25;
const T_MEET_MAX = 2.5;
const T_MEET_STEP = 0.25;

// Pista 2: Alcance en 330 km (110 km/h alcanza a 70 km/h con 90 km de ventaja) -> t = 2,25 h = 135 min
const DIST_CHASE = 330;
const xChase = (km: number) => LEFT + (km / DIST_CHASE) * (RIGHT - LEFT);
const T_CHASE_MIN = 0.25;
const T_CHASE_MAX = 3;
const T_CHASE_STEP = 0.25;

const formatHoursMin = (h: number) => {
  const mins = Math.round(h * 60);
  const hh = Math.floor(mins / 60);
  const mm = mins % 60;
  if (hh === 0) return `${mm} min`;
  if (mm === 0) return `${hh} h`;
  return `${hh} h ${mm} min`;
};

type State = { tMeet: number; tChase: number; checked: boolean };
const INITIAL: State = { tMeet: 0.5, tChase: 0.75, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    tMeet: Math.round(num(s.tMeet, INITIAL.tMeet, T_MEET_MIN, T_MEET_MAX) * 4) / 4,
    tChase: Math.round(num(s.tChase, INITIAL.tChase, T_CHASE_MIN, T_CHASE_MAX) * 4) / 4,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Encuentro entre dos coches separados 270 km a 100 km/h y 80 km/h -> tMeet = 1,5 h (90 min).
 * 2) Alcance entre trenes (70 km/h con 90 km de ventaja vs 110 km/h) -> tChase = 2,25 h (135 min, 247,5 km).
 */
export function checkMoviles(tMeet: number, tChase: number) {
  const pos1 = 100 * tMeet;
  const pos2 = 270 - 80 * tMeet;
  if (Math.abs(tMeet - 1.5) > 1e-9) {
    const gap = pos2 - pos1;
    return {
      ok: false,
      message:
        gap > 0
          ? `A las ${formatHoursMin(tMeet)} (${es(tMeet)} h) aún quedan ${es(gap)} km entre los coches. Suma sus velocidades: 100 + 80 = 180 km/h.`
          : `A las ${formatHoursMin(tMeet)} (${es(tMeet)} h) ya se han cruzado y separado ${es(-gap)} km. Retrocede hasta 270 : 180 = 1,5 h.`,
    };
  }
  const trainSlow = 90 + 70 * tChase;
  const trainFast = 110 * tChase;
  if (Math.abs(tChase - 2.25) > 1e-9) {
    const diff = trainSlow - trainFast;
    return {
      ok: false,
      message:
        diff > 0
          ? `El cruce ya está bien (1 h 30 min). En el alcance, a las ${formatHoursMin(tChase)} el tren rápido aún está ${es(diff)} km por detrás (en ${es(trainFast)} km frente a ${es(trainSlow)} km).`
          : `El cruce ya está bien (1 h 30 min). En el alcance, a las ${formatHoursMin(tChase)} el tren rápido ya adelantó ${es(-diff)} km al lento. Retrocede hasta 90 : (110 − 70) = 2,25 h.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: los coches se cruzan en 1,5 h (90 min, a 150 km de A) y el tren rápido alcanza al lento en 2,25 h (135 min, en el km 247,5).",
  };
}

export default function A29ProblemasMoviles() {
  const [state, setState] = useNotebookState("n4a-29", INITIAL, validate);
  const result = state.checked ? checkMoviles(state.tMeet, state.tChase) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Encuentros: sentidos opuestos, se suman",
      beats: 3,
      tutor: {
        say: ["Si dos móviles se acercan desde sentidos opuestos, la distancia entre ellos disminuye con la suma de sus velocidades."],
        doubts: [
          {
            id: "hora-decimal",
            label: "¿Por qué 1,75 h son 1 h 45 min y no 1 h 75 min?",
            message: "Porque 1 hora tiene 60 minutos: 0,75 · 60 = 45 min.",
          },
        ],
      },
    },
    {
      title: "Alcances: mismo sentido, se restan",
      beats: 3,
      tutor: {
        say: ["Cuando van en el mismo sentido, la ventaja inicial se recorta al ritmo de la diferencia de velocidades."],
        doubts: [
          {
            id: "no-alcanza",
            label: "¿Qué pasa si el que va detrás es más lento?",
            message: "Si v₂ ≤ v₁, la distancia nunca disminuye y jamás lo alcanza.",
          },
        ],
      },
    },
    {
      title: "Salida con retraso",
      beats: 3,
      tutor: {
        say: ["Si el segundo sale más tarde, calcula primero cuántos kilómetros ha recorrido ya el primero."],
        doubts: [
          {
            id: "ventaja-retraso",
            label: "¿Cómo paso 15 minutos a horas?",
            message: "Divide entre 60: 15 min = 15/60 h = 0,25 h. Trabaja siempre en la misma unidad.",
          },
        ],
      },
    },
    {
      title: "Reto: cruce y alcance en carretera",
      done: solved,
      tutor: {
        say: ["Arrastra cada tiempo hasta el instante exacto en que los dos móviles coinciden en la vía."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cruce: t = 270 : (100 + 80) = 1,5 h. Alcance: t = 90 : (110 − 70) = 2,25 h.",
          },
        ],
      },
    },
  ];

  const posMeet1 = 100 * state.tMeet;
  const posMeet2 = DIST_MEET - 80 * state.tMeet;
  const meetExact = Math.abs(state.tMeet - 1.5) < 1e-9;

  const posSlow = 90 + 70 * state.tChase;
  const posFast = 110 * state.tChase;
  const chaseExact = Math.abs(state.tChase - 2.25) < 1e-9;

  return (
    <Notebook
      lessonId="n4a-29"
      title="Problemas de móviles: encuentros y alcances"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const t = beat >= 1 ? 1.75 : 0;
          const xA = 56 + ((80 * t) / 350) * 368;
          const xB = 424 - ((120 * t) / 350) * 368;
          return (
            <>
              <PageHeading eyebrow="Explicar · sentidos opuestos">Encuentros: sentidos opuestos, se suman</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A y B distan <strong>350 km</strong>. A las 9:00 sale de A un camión a <strong>80 km/h</strong> y de B un coche a <strong>120 km/h</strong>, uno hacia el otro.
                    </p>
                    <Formula tex="v_{\text{aprox}} = v_1 + v_2 = 80 + 120 = 200\text{ km/h}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="t = \dfrac{350}{80 + 120} = 1{,}75\text{ h} = 1\text{ h }45\text{ min}" />
                    <p>Se cruzan a las <strong>10:45</strong>, a 140 km de A.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>1,75 h ≠ 1 h 75 min</span>: la parte decimal se multiplica por 60 (0,75 · 60 = 45 min).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Encuentro de camión y coche separados 350 km">
                    <text x={240} y={46} textAnchor="middle" fontSize={13} fill={C.muted}>
                      Distancia total AB = 350 km
                    </text>
                    <line x1={56} y1={148} x2={424} y2={148} stroke={C.ink} strokeWidth={2.2} />
                    <circle cx={56} cy={148} r={4} fill={C.ink} />
                    <circle cx={424} cy={148} r={4} fill={C.ink} />
                    <text x={56} y={176} textAnchor="middle" fontSize={13} fill={C.ink}>
                      A (0 km)
                    </text>
                    <text x={424} y={176} textAnchor="middle" fontSize={13} fill={C.ink}>
                      B (350 km)
                    </text>

                    <Sketch
                      src={COCHE_SRC}
                      x={xA}
                      y={122}
                      w={44}
                      h={26}
                      fallback={<CocheFallback x={xA} y={122} color={C.curve} />}
                    />
                    <text x={xA} y={96} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      80 km/h →
                    </text>

                    <g transform={`translate(${xB * 2}, 0) scale(-1, 1)`}>
                      <Sketch
                        src={COCHE_SRC}
                        x={xB}
                        y={122}
                        w={44}
                        h={26}
                        fallback={<CocheFallback x={xB} y={122} color={C.point} />}
                      />
                    </g>
                    <text x={xB} y={96} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      ← 120 km/h
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={xA} y1={134} x2={xA} y2={212} stroke={C.tangent} strokeWidth={1.8} strokeDasharray="4 3" />
                        <text x={xA} y={232} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          Cruce en 140 km · 10:45
                        </text>
                        <text x={xA} y={252} textAnchor="middle" fontSize={12} fill={C.muted}>
                          (80 · 1,75 = 140 km | 120 · 1,75 = 210 km)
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
          const t = beat >= 1 ? 11 / 12 : 0;
          const x1 = 56 + ((38 * t) / 40) * 368;
          const x2 = 56 + (((22 + 14 * t)) / 40) * 368;
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo sentido">Alcances: mismo sentido, se restan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un ciclista va a <strong>38 km/h</strong> y persigue en el mismo sentido a otro que lleva <strong>22 km</strong> de ventaja a <strong>14 km/h</strong>.
                    </p>
                    <Formula tex="v_{\text{aprox}} = v_2 - v_1 = 38 - 14 = 24\text{ km/h}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="t = \dfrac{22}{38 - 14} = \dfrac{11}{12}\text{ h} = 55\text{ min}" />
                    <p>Cada hora recorta 24 km de ventaja hasta alcanzarlo a los 55 min.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Si el que va delante es más rápido</span>, la ventaja crece en lugar de cerrarse y nunca se alcanzan.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alcance entre dos ciclistas con 22 km de ventaja">
                    <line x1={56} y1={148} x2={424} y2={148} stroke={C.ink} strokeWidth={2.2} />
                    {[0, 10, 20, 30, 40].map((km) => (
                      <g key={km}>
                        <line x1={56 + (km / 40) * 368} y1={143} x2={56 + (km / 40) * 368} y2={153} stroke={C.ink} strokeWidth={1.4} />
                        <text x={56 + (km / 40) * 368} y={172} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {km} km
                        </text>
                      </g>
                    ))}

                    {beat === 0 && (
                      <g>
                        <line x1={56} y1={194} x2={56 + (22 / 40) * 368} y2={194} stroke={C.secant} strokeWidth={2} />
                        <text x={56 + (11 / 40) * 368} y={214} textAnchor="middle" fontSize={13} fill={C.secant}>
                          Ventaja inicial: 22 km
                        </text>
                      </g>
                    )}

                    <Sketch
                      src={CICLISTA_SRC}
                      x={x1}
                      y={114}
                      w={40}
                      h={32}
                      fallback={<CiclistaFallback x={x1} y={114} color={C.curve} />}
                    />
                    <text x={x1} y={84} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      38 km/h →
                    </text>

                    <Sketch
                      src={CICLISTA_SRC}
                      x={x2}
                      y={130}
                      w={40}
                      h={32}
                      fallback={<CiclistaFallback x={x2} y={130} color={C.point} />}
                    />
                    <text x={x2 + (beat >= 1 ? 0 : 12)} y={beat >= 1 ? 196 : 96} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      14 km/h →
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={x1} y1={126} x2={x1} y2={224} stroke={C.tangent} strokeWidth={1.8} strokeDasharray="4 3" />
                        <text x={x1} y={244} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          Alcance en 55 min ({plainRelation(38 * (11 / 12), 1)} km)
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
              <PageHeading eyebrow="Explicar · salida en distinto instante">Salida con retraso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un ciclista sale a <strong>18 km/h</strong>. Media hora más tarde sale tras él otro a <strong>22 km/h</strong>.
                    </p>
                    <Formula tex="\text{ventaja} = 18 \cdot 0{,}5 = 9\text{ km}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A partir de ese momento se recortan 22 − 18 = 4 km cada hora:</p>
                    <Formula tex="t = \dfrac{9}{22 - 18} = 2{,}25\text{ h} = 135\text{ min}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Pasa siempre los minutos a horas antes de operar: 30 min = 0,5 h y 15 min = 0,25 h.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Persecución con salida media hora después">
                    <text x={44} y={46} fontSize={13} fill={C.muted}>
                      1. Media hora solo (0,5 h): ventaja de 9 km
                    </text>
                    <line x1={56} y1={84} x2={424} y2={84} stroke={C.ink} strokeWidth={1.8} />
                    <rect x={56} y={74} width={66} height={20} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={1.5} />
                    <text x={89} y={66} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                      9 km
                    </text>
                    <Sketch
                      src={CICLISTA_SRC}
                      x={122}
                      y={84}
                      w={34}
                      h={28}
                      fallback={<CiclistaFallback x={122} y={84} color={C.point} />}
                    />

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={146} fontSize={13} fill={C.muted}>
                          2. El segundo sale a 22 km/h (recorta 4 km/h)
                        </text>
                        <line x1={56} y1={188} x2={424} y2={188} stroke={C.ink} strokeWidth={1.8} />
                        <rect x={56} y={178} width={360} height={20} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={236} y={170} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          22 · 2,25 = 49,5 km (t = 2 h 15 min)
                        </text>
                        <Sketch
                          src={CICLISTA_SRC}
                          x={416}
                          y={188}
                          w={36}
                          h={28}
                          fallback={<CiclistaFallback x={416} y={188} color={C.tangent} />}
                        />
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={56} y={232} width={368} height={48} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.4} />
                        <text x={240} y={253} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          Comprobación en 2,25 h:
                        </text>
                        <text x={240} y={271} textAnchor="middle" fontSize={13} fill={C.ink}>
                          1.º: 9 + 18 · 2,25 = 49,5 km  |  2.º: 22 · 2,25 = 49,5 km
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const c1 = meetExact ? C.tangent : C.curve;
        const c2 = chaseExact ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cruce y alcance en carretera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. A y B distan <strong>270 km</strong>. Dos coches salen a la vez a <strong>100 km/h</strong> y <strong>80 km/h</strong> en sentidos opuestos. Arrastra el tiempo hasta el cruce.
                  <br />
                  2. Un tren a <strong>70 km/h</strong> lleva <strong>90 km</strong> de ventaja a otro a <strong>110 km/h</strong>. Arrastra el tiempo hasta el alcance.
                </p>
                <Note tone="blue">
                  Cruce: {formatHoursMin(state.tMeet)} ({es(posMeet1)} km y {es(posMeet2)} km).
                  <br />
                  Alcance: {formatHoursMin(state.tChase)} ({es(posFast)} km vs {es(posSlow)} km).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar tiempos de encuentro y alcance">
                  {/* Pista 1: Encuentro */}
                  <text x={LEFT} y={30} fontSize={13} fontWeight={600} fill={c1} pointerEvents="none">
                    1. Encuentro (270 km): t = {formatHoursMin(state.tMeet)}
                  </text>
                  <line x1={LEFT} y1={76} x2={RIGHT} y2={76} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  {[0, 90, 180, 270].map((km) => (
                    <g key={`m-${km}`} pointerEvents="none">
                      <line x1={xMeet(km)} y1={71} x2={xMeet(km)} y2={81} stroke={C.ink} strokeWidth={1.3} />
                      <text x={xMeet(km)} y={96} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {km}
                      </text>
                    </g>
                  ))}
                  <circle cx={xMeet(Math.min(DIST_MEET, posMeet1))} cy={64} r={5.5} fill={C.curve} pointerEvents="none" />
                  <circle cx={xMeet(Math.max(0, posMeet2))} cy={64} r={5.5} fill={C.secant} pointerEvents="none" />
                  {meetExact ? (
                    <text x={xMeet(150)} y={50} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent} pointerEvents="none">
                      Cruce: 150 km
                    </text>
                  ) : (
                    <>
                      <text x={xMeet(Math.min(DIST_MEET, posMeet1))} y={50} textAnchor="middle" fontSize={11} fill={C.curve} pointerEvents="none">
                        A: {es(posMeet1)}
                      </text>
                      <text
                        x={xMeet(Math.max(0, posMeet2))}
                        y={Math.abs(xMeet(posMeet1) - xMeet(posMeet2)) < 48 ? 38 : 50}
                        textAnchor="middle"
                        fontSize={11}
                        fill={C.secant}
                        pointerEvents="none"
                      >
                        B: {es(posMeet2)}
                      </text>
                    </>
                  )}

                  {/* Deslizador tiempo 1 */}
                  <line x1={LEFT} y1={122} x2={RIGHT} y2={122} stroke="#cbd5e6" strokeWidth={3} pointerEvents="none" />
                  {[0.5, 1, 1.5, 2, 2.5].map((h) => {
                    const px = LEFT + ((h - T_MEET_MIN) / (T_MEET_MAX - T_MEET_MIN)) * (RIGHT - LEFT);
                    return (
                      <g key={`tm-${h}`} pointerEvents="none">
                        <line x1={px} y1={117} x2={px} y2={127} stroke={C.ink} strokeWidth={1.2} />
                        <text x={px} y={142} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(h)} h
                        </text>
                      </g>
                    );
                  })}
                  <DraggablePoint
                    x={LEFT + ((state.tMeet - T_MEET_MIN) / (T_MEET_MAX - T_MEET_MIN)) * (RIGHT - LEFT)}
                    y={122}
                    label="Tiempo hasta el cruce"
                    color={c1}
                    step={((RIGHT - LEFT) / (T_MEET_MAX - T_MEET_MIN)) * T_MEET_STEP}
                    onMove={(mx) => {
                      const raw = T_MEET_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (T_MEET_MAX - T_MEET_MIN);
                      const snapped = Math.round(Math.max(T_MEET_MIN, Math.min(T_MEET_MAX, raw)) / T_MEET_STEP) * T_MEET_STEP;
                      setState((s) => ({ ...s, tMeet: Number(snapped.toFixed(2)), checked: false }));
                    }}
                  />

                  <line x1={32} y1={162} x2={448} y2={162} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Pista 2: Alcance */}
                  <text x={LEFT} y={184} fontSize={13} fontWeight={600} fill={c2} pointerEvents="none">
                    2. Alcance (90 km ventaja): t = {formatHoursMin(state.tChase)}
                  </text>
                  <line x1={LEFT} y1={230} x2={RIGHT} y2={230} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  {[0, 90, 180, 270, 330].map((km) => (
                    <g key={`c-${km}`} pointerEvents="none">
                      <line x1={xChase(km)} y1={225} x2={xChase(km)} y2={235} stroke={C.ink} strokeWidth={1.3} />
                      <text x={xChase(km)} y={252} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {km}
                      </text>
                    </g>
                  ))}
                  <circle cx={xChase(Math.min(DIST_CHASE, posFast))} cy={218} r={5.5} fill={C.point} pointerEvents="none" />
                  <circle cx={xChase(Math.min(DIST_CHASE, posSlow))} cy={218} r={5.5} fill={C.secant} pointerEvents="none" />
                  {chaseExact ? (
                    <text x={xChase(247.5)} y={204} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent} pointerEvents="none">
                      Alcance: 247,5 km
                    </text>
                  ) : (
                    <>
                      <text x={xChase(Math.min(DIST_CHASE, posFast))} y={204} textAnchor="middle" fontSize={11} fill={C.point} pointerEvents="none">
                        R: {es(posFast, 1)}
                      </text>
                      <text
                        x={xChase(Math.min(DIST_CHASE, posSlow))}
                        y={Math.abs(xChase(posFast) - xChase(posSlow)) < 48 ? 192 : 204}
                        textAnchor="middle"
                        fontSize={11}
                        fill={C.secant}
                        pointerEvents="none"
                      >
                        L: {es(posSlow, 1)}
                      </text>
                    </>
                  )}

                  {/* Deslizador tiempo 2 */}
                  <line x1={LEFT} y1={280} x2={RIGHT} y2={280} stroke="#cbd5e6" strokeWidth={3} pointerEvents="none" />
                  {[0.5, 1, 1.5, 2, 2.5, 3].map((h) => {
                    const px = LEFT + ((h - T_CHASE_MIN) / (T_CHASE_MAX - T_CHASE_MIN)) * (RIGHT - LEFT);
                    return (
                      <g key={`tc-${h}`} pointerEvents="none">
                        <line x1={px} y1={275} x2={px} y2={285} stroke={C.ink} strokeWidth={1.2} />
                        <text x={px} y={300} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(h)} h
                        </text>
                      </g>
                    );
                  })}
                  <DraggablePoint
                    x={LEFT + ((state.tChase - T_CHASE_MIN) / (T_CHASE_MAX - T_CHASE_MIN)) * (RIGHT - LEFT)}
                    y={280}
                    label="Tiempo hasta el alcance"
                    color={c2}
                    step={((RIGHT - LEFT) / (T_CHASE_MAX - T_CHASE_MIN)) * T_CHASE_STEP}
                    onMove={(mx) => {
                      const raw = T_CHASE_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (T_CHASE_MAX - T_CHASE_MIN);
                      const snapped = Math.round(Math.max(T_CHASE_MIN, Math.min(T_CHASE_MAX, raw)) / T_CHASE_STEP) * T_CHASE_STEP;
                      setState((s) => ({ ...s, tChase: Number(snapped.toFixed(2)), checked: false }));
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
