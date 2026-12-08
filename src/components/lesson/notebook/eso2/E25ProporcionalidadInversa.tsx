"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ALBANIL_SRC = "/lesson/notebook/proporcionalidad-2eso/albanil.png";
const CAMION_SRC = "/lesson/notebook/proporcionalidad-2eso/camion.png";

function AlbanilFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 10} r={7.5} fill="#fce7d2" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 9},${y - 12} A9,8 0 0 1 ${x + 9},${y - 12} Z`} fill="#eab308" stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 11} y1={y - 12} x2={x + 11} y2={y - 12} stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 10},${y + 12} C${x - 10},${y - 1} ${x + 10},${y - 1} ${x + 10},${y + 12} Z`} fill={C.curve} fillOpacity={0.28} stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

function CamionFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 12} width={30} height={20} rx={2} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x + 6},${y - 6} H${x + 18} L${x + 23},${y + 1} V${y + 8} H${x + 6} Z`} fill={C.curve} fillOpacity={0.25} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 14} cy={y + 10} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 14} cy={y + 10} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
    </g>
  );
}

/* Hoja 2: albañiles a la izquierda y barras de días (3,5 px por día). */
const DAY_WORKER_X = 80;
const DAY_BAR_X = 180;
const DAY_PX = 3.5;

/** Flecha vertical entre dos filas con el rótulo a su izquierda. */
function StepArrow({ x, y1, y2, label, color }: { x: number; y1: number; y2: number; label: string; color: string }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y1} x2={x} y2={y2 - 6} stroke={color} strokeWidth={2} />
      <path d={`M${x - 5},${y2 - 8} L${x},${y2} L${x + 5},${y2 - 8} Z`} fill={color} />
      <text x={x - 8} y={(y1 + y2) / 2 + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={color}>
        {label}
      </text>
    </g>
  );
}

export const TRIP_SPEEDS = [20, 30, 40] as const;
const TRIP_DISTANCE = 120;
const BASE_Y = 256;
const TOP_Y = 56;
const MAX_HOURS = 8;
const yTime = (h: number) => BASE_Y - (h / MAX_HOURS) * (BASE_Y - TOP_Y);
const xSpeed = (v: number) => 62 + (v / 60) * 356;

type State = { hours: number[]; checked: boolean };
const INITIAL: State = { hours: [2, 2, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const hours =
    Array.isArray(s.hours) && s.hours.length === 3
      ? s.hours.map((v) => Math.round(num(v, 2, 0, MAX_HOURS) * 2) / 2)
      : INITIAL.hours;
  return { hours, checked: s.checked === true };
};

export function checkInverseTrip(hours: number[]) {
  if (hours.length !== TRIP_SPEEDS.length) {
    return { ok: false, message: "Ajusta las tres velocidades del trayecto." };
  }
  for (let i = 0; i < TRIP_SPEEDS.length; i += 1) {
    const v = TRIP_SPEEDS[i]!;
    const got = hours[i]!;
    const want = TRIP_DISTANCE / v;
    if (Math.abs(got - want) > 1e-9) {
      const dist = v * got;
      return {
        ok: false,
        message: `A ${v} km/h marcas ${es(got)} h: el rectángulo mide ${v} · ${es(got)} = ${es(dist)} km, y tiene que medir 120 km, como el de 60 km/h. ${dist < TRIP_DISTANCE ? "Súbelo" : "Bájalo"}.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: 20 · 6 = 30 · 4 = 40 · 3 = 60 · 2 = 120 km.",
  };
}

export default function E25ProporcionalidadInversa() {
  const [state, setState] = useNotebookState("n2e-25", INITIAL, validate);
  const result = state.checked ? checkInverseTrip(state.hours) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Más albañiles, menos días",
      beats: 2,
      tutor: {
        say: ["Si una magnitud se multiplica por un número, la otra se divide entre ese mismo número."],
        doubts: [
          {
            id: "producto",
            label: "¿Qué es lo que permanece constante?",
            message: "El producto: 1 · 60 = 2 · 30 = 3 · 20 = 4 · 15 = 60 días de trabajo de un albañil.",
          },
        ],
      },
    },
    {
      title: "Reducción a la unidad: al revés",
      beats: 3,
      tutor: {
        say: ["En proporcionalidad inversa, para pasar a 1 unidad se multiplica y después se divide."],
        doubts: [
          {
            id: "diferencia",
            label: "¿En qué se diferencia de la directa?",
            message: "Un solo albañil tarda el doble que dos (no la mitad): primero multiplicas, luego repartes.",
          },
        ],
      },
    },
    {
      title: "Regla de tres inversa",
      beats: 2,
      tutor: {
        say: ["Al igualar los productos a · b = c · x obtienes directamente la incógnita."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Cómo se escribe con fracciones?",
            message: "Se invierte una de las dos razones: 2/x = 20/30, así que x = (2 · 30)/20 = 3.",
          },
        ],
      },
    },
    {
      title: "Un trayecto de 120 km",
      done: solved,
      tutor: {
        say: ["El producto velocidad · tiempo debe valer siempre 120 km."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Divide 120 entre cada velocidad: 120 : 20, 120 : 30 y 120 : 40.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-25"
      title="Proporcionalidad inversa"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cases = beat >= 1
            ? [
                { workers: 1, days: 60 },
                { workers: 2, days: 30 },
                { workers: 3, days: 20 },
                { workers: 4, days: 15 },
              ]
            : [
                { workers: 1, days: 60 },
                { workers: 2, days: 30 },
              ];
          return (
            <>
              <PageHeading eyebrow="Explicar · producto constante">Más albañiles, menos días</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos magnitudes son <strong>inversamente proporcionales</strong> si al multiplicar una por un número, la otra queda dividida por ese mismo número.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada rectángulo tiene de base los albañiles y de altura los días. Su área, el producto, no cambia:</p>
                    <Formula tex="1 \cdot 60 = 2 \cdot 30 = 3 \cdot 20 = 4 \cdot 15 = 60" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de área constante 60">
                    <Sketch
                      src={ALBANIL_SRC}
                      x={418}
                      y={48}
                      w={44}
                      h={48}
                      fallback={<AlbanilFallback x={418} y={48} />}
                    />
                    {cases.map((c, i) => {
                      const x = 56 + i * 96;
                      const w = c.workers * 18;
                      const h = c.days * 3.1;
                      const y = 266 - h;
                      return (
                        <g key={c.workers}>
                          <rect
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            rx={3}
                            fill={`${C.curve}2e`}
                            stroke={C.curve}
                            strokeWidth={1.8}
                          />
                          <text x={x + w / 2} y={y - 8} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {c.days} días
                          </text>
                          <text x={x + w / 2} y={286} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {c.workers} alb.
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={240} y={308} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                        Todos los rectángulos tienen área 60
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
              <PageHeading eyebrow="Explicar · al revés que en la directa">Reducción a la unidad: al revés</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Dos albañiles tardan 30 días en hacer un muro. ¿Cuánto tardan cuatro?</p>
                  <Reveal at={1} beat={beat}>
                    <p>Con la mitad de albañiles se tarda el doble: 30 · 2 = 60 días para 1 albañil.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con el cuádruple de albañiles se tarda la cuarta parte: 60 : 4 = 15 días.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de días: 2 albañiles 30 días, 1 albañil 60 días, 4 albañiles 15 días">
                    {/* Fila 1: 2 albañiles, 30 días */}
                    {[0, 1].map((i) => (
                      <Sketch key={i} src={ALBANIL_SRC} x={DAY_WORKER_X + i * 30} y={70} w={28} fallback={<AlbanilFallback x={DAY_WORKER_X + i * 30} y={70} />} />
                    ))}
                    <rect x={DAY_BAR_X} y={59} width={30 * DAY_PX} height={22} rx={4} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={DAY_BAR_X + 30 * DAY_PX + 8} y={75} fontSize={14} fill={C.curve}>
                      30 días
                    </text>

                    {beat >= 1 && (
                      <g>
                        <StepArrow x={DAY_WORKER_X + 14} y1={94} y2={142} label=": 2" color={C.secant} />
                        <StepArrow x={DAY_BAR_X + 30 * DAY_PX + 30} y1={94} y2={142} label="· 2" color={C.secant} />
                        <Sketch src={ALBANIL_SRC} x={DAY_WORKER_X} y={160} w={28} fallback={<AlbanilFallback x={DAY_WORKER_X} y={160} />} />
                        <rect x={DAY_BAR_X} y={149} width={60 * DAY_PX} height={22} rx={4} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={1.5} />
                        <text x={DAY_BAR_X + 60 * DAY_PX + 8} y={165} fontSize={14} fill={C.secant}>
                          60 días
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <StepArrow x={DAY_WORKER_X + 14} y1={184} y2={232} label="· 4" color={C.tangent} />
                        <StepArrow x={DAY_BAR_X + 30 * DAY_PX + 30} y1={184} y2={232} label=": 4" color={C.tangent} />
                        {[0, 1, 2, 3].map((i) => (
                          <Sketch key={i} src={ALBANIL_SRC} x={DAY_WORKER_X + i * 22} y={250} w={24} fallback={<AlbanilFallback x={DAY_WORKER_X + i * 22} y={250} />} />
                        ))}
                        <rect x={DAY_BAR_X} y={239} width={15 * DAY_PX} height={22} rx={4} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={DAY_BAR_X + 15 * DAY_PX + 8} y={255} fontSize={14} fill={C.tangent}>
                          15 días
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
              <PageHeading eyebrow="Explicar · productos iguales">Regla de tres inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si 2 albañiles tardan 30 días, ¿cuántos hacen falta para terminar en 20 días?
                  </p>
                  <Formula tex="2 \cdot 30 = x \cdot 20" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{60}{20} = 3\text{ albañiles}" />
                    <Note tone="blue">Todos los puntos de la curva cumplen albañiles · días = 60.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Curva albañiles · días = 60" xMin={0} xMax={6} yMin={0} yMax={70} xLabel="alb." yLabel="días">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (x > 0.7 ? 60 / x : NaN)} color={C.curve} />
                        <circle cx={plot.x(2)} cy={plot.y(30)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={2} y={30} text="(2, 30)" color={C.curve} side={1} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(20)}
                              x2={plot.x(3)}
                              y2={plot.y(20)}
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                            />
                            <line
                              x1={plot.x(3)}
                              y1={plot.y(20)}
                              x2={plot.x(3)}
                              y2={plot.y(0)}
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                            />
                            <circle cx={plot.x(3)} cy={plot.y(20)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={3} y={20} text="(3, 20)" color={C.tangent} side={1} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Un trayecto de 120 km</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Un coche a <strong>60 km/h</strong> tarda <strong>2 h</strong> en cubrir un trayecto de <strong>120 km</strong>. Arrastra las tres alturas de tiempo para <strong>20</strong>, <strong>30</strong> y <strong>40 km/h</strong>.
                </p>
                <Note tone="blue">El área de cada rectángulo es velocidad · tiempo: la distancia recorrida.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tiempo en función de la velocidad para 120 km">
                  <Sketch
                    src={CAMION_SRC}
                    x={404}
                    y={44}
                    w={54}
                    h={34}
                    fallback={<CamionFallback x={404} y={44} />}
                  />
                  {[0, 2, 4, 6, 8].map((h) => (
                    <g key={h} pointerEvents="none">
                      <line x1={62} y1={yTime(h)} x2={442} y2={yTime(h)} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={52} y={yTime(h) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        {h} h
                      </text>
                    </g>
                  ))}
                  <line x1={62} y1={BASE_Y} x2={442} y2={BASE_Y} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />

                  {/* Referencia fija 60 km/h -> 2 h */}
                  <g pointerEvents="none">
                    <rect
                      x={62}
                      y={yTime(2)}
                      width={xSpeed(60) - 62}
                      height={BASE_Y - yTime(2)}
                      fill={`${C.curve}16`}
                      stroke={C.curve}
                      strokeDasharray="5 4"
                      strokeWidth={1.4}
                    />
                    <circle cx={xSpeed(60)} cy={yTime(2)} r={5} fill={C.curve} />
                    <text x={xSpeed(60)} y={yTime(2) - 10} textAnchor="middle" fontSize={12} fill={C.curve}>
                      60 → 2 h
                    </text>
                    <text x={xSpeed(60)} y={BASE_Y + 20} textAnchor="middle" fontSize={12} fill={C.curve}>
                      60
                    </text>
                  </g>

                  {TRIP_SPEEDS.map((v, i) => {
                    const h = state.hours[i]!;
                    const cx = xSpeed(v);
                    const cy = yTime(h);
                    const col = solved ? C.tangent : C.point;
                    return (
                      <g key={v}>
                        <rect
                          x={62}
                          y={cy}
                          width={cx - 62}
                          height={BASE_Y - cy}
                          fill={`${col}1c`}
                          stroke={col}
                          strokeWidth={1.4}
                          pointerEvents="none"
                        />
                        <text x={cx} y={cy - 16} textAnchor="middle" fontSize={12} fill={col} pointerEvents="none">
                          {es(h)} h
                        </text>
                        <text x={cx} y={BASE_Y + 20} textAnchor="middle" fontSize={12} fill={C.ink} pointerEvents="none">
                          {v}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={cy}
                          label={`Tiempo a ${v} km/h`}
                          color={col}
                          step={(BASE_Y - TOP_Y) / (MAX_HOURS * 2)}
                          onMove={(_, my) => {
                            const raw = ((BASE_Y - my) / (BASE_Y - TOP_Y)) * MAX_HOURS;
                            const snapped = Math.max(0, Math.min(MAX_HOURS, Math.round(raw * 2) / 2));
                            setState((s) => ({
                              hours: s.hours.map((old, idx) => (idx === i ? snapped : old)),
                              checked: false,
                            }));
                          }}
                        />
                      </g>
                    );
                  })}
                  <text x={252} y={304} textAnchor="middle" fontSize={12} fill={C.muted} pointerEvents="none">
                    Velocidad (km/h)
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
