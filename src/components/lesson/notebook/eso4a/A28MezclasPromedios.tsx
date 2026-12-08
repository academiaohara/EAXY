"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CAFE_SRC = "/lesson/notebook/aritmeticos-1-4esoa/taza-cafe.png";

function CafeFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 16},${y - 8} H${x + 14} V${y + 6} C${x + 14},${y + 15} ${x - 16},${y + 15} ${x - 16},${y + 6} Z`}
        fill="#f2e6d8"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <path
        d={`M${x + 14},${y - 4} C${x + 22},${y - 4} ${x + 22},${y + 6} ${x + 14},${y + 6}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <ellipse cx={x - 1} cy={y - 8} rx={15} ry={4} fill="#7b4a2b" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

const C_LEFT = 60;
const C_RIGHT = 436;
const C_MIN = 7;
const C_MAX = 13;
const C_STEP = 0.1;
const xCafe = (p: number) => C_LEFT + ((p - C_MIN) / (C_MAX - C_MIN)) * (C_RIGHT - C_LEFT);

const V_LEFT = 60;
const V_RIGHT = 436;
const V_MIN = 80;
const V_MAX = 130;
const V_STEP = 5;
const xVel = (v: number) => V_LEFT + ((v - V_MIN) / (V_MAX - V_MIN)) * (V_RIGHT - V_LEFT);

export type MezclasState = {
  cafePrice: number;
  avgSpeed: number;
  checked: boolean;
};

export const INITIAL_MEZCLAS: MezclasState = {
  cafePrice: 9.9,
  avgSpeed: 105,
  checked: false,
};

const snapCafe = (px: number) => {
  const raw = C_MIN + ((px - C_LEFT) / (C_RIGHT - C_LEFT)) * (C_MAX - C_MIN);
  const clamped = Math.max(C_MIN, Math.min(C_MAX, raw));
  return Math.round(clamped * 10) / 10;
};

const snapVel = (px: number) => {
  const raw = V_MIN + ((px - V_LEFT) / (V_RIGHT - V_LEFT)) * (V_MAX - V_MIN);
  const clamped = Math.max(V_MIN, Math.min(V_MAX, raw));
  return Math.round(clamped / V_STEP) * V_STEP;
};

const validate = (raw: unknown): MezclasState => {
  const s = (raw ?? {}) as Partial<MezclasState>;
  return {
    cafePrice: Math.round(num(s.cafePrice, INITIAL_MEZCLAS.cafePrice, C_MIN, C_MAX) * 10) / 10,
    avgSpeed: Math.round(num(s.avgSpeed, INITIAL_MEZCLAS.avgSpeed, V_MIN, V_MAX) / V_STEP) * V_STEP,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de mezclas y promedios:
 * 1) 12 kg a 12,40 €/kg + 8 kg a 7,40 €/kg = 208 € / 20 kg = 10,40 €/kg.
 * 2) 90 km/h durante 20 min (30 km) + 120 km/h durante 10 min (20 km) = 50 km / 0,5 h = 100 km/h.
 */
export function checkMezclasPromedios(cafePrice: number, avgSpeed: number) {
  const cafeTenths = Math.round(cafePrice * 10);
  if (cafeTenths !== 104) {
    if (cafeTenths === 99) {
      return {
        ok: false,
        message: "En el café pusiste 9,90 €/kg, que es la media simple de 12,40 y 7,40. Como hay más kilos del caro (12 kg frente a 8 kg), el precio se desplaza hacia 12,40: (12 · 12,40 + 8 · 7,40) / 20 = 10,40 €/kg.",
      };
    }
    return {
      ok: false,
      message: `En el café marcas ${es(cafePrice, 2)} €/kg. El coste total es 12 · 12,40 + 8 · 7,40 = 208 € entre 20 kg, luego sale a 10,40 €/kg.`,
    };
  }
  if (avgSpeed !== 100) {
    if (avgSpeed === 105) {
      return {
        ok: false,
        message: "El café ya es correcto (10,40 €/kg), pero en velocidad pusiste 105 km/h (la media de 90 y 120). Al circular más tiempo a 90 km/h (20 min vs 10 min), la velocidad media es (30 + 20) / 0,5 = 100 km/h.",
      };
    }
    return {
      ok: false,
      message: `El café ya es correcto (10,40 €/kg), pero marcas ${es(avgSpeed)} km/h. En 20 min a 90 km/h recorre 30 km y en 10 min a 120 km/h recorre 20 km: 50 km en 0,5 h = 100 km/h.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el café sale a 10,40 €/kg y la velocidad media ponderada es 100 km/h.",
  };
}

export default function A28MezclasPromedios() {
  const [state, setState] = useNotebookState("n4a-28", INITIAL_MEZCLAS, validate);
  const result = state.checked ? checkMezclasPromedios(state.cafePrice, state.avgSpeed) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Precio de una mezcla",
      beats: 3,
      tutor: {
        say: ["El precio de una mezcla es una media ponderada: coste total dividido entre cantidad total."],
        doubts: [
          {
            id: "entre-dos",
            label: "¿Entre qué valores queda el precio?",
            message: "Siempre entre el precio menor y el mayor, más cerca del producto del que haya más cantidad.",
          },
        ],
      },
    },
    {
      title: "Proporciones y varios componentes",
      beats: 3,
      tutor: {
        say: ["Si solo te dan partes (2 por 1), úsalas como cantidades; con tres ingredientes se suman todos los costes."],
        doubts: [
          {
            id: "partes-iguales",
            label: "¿Y si multiplico las partes por 10?",
            message: "Tanto el coste total como la cantidad total se multiplican por 10, así que el cociente no cambia.",
          },
        ],
      },
    },
    {
      title: "Ley de aleación y velocidad media",
      beats: 3,
      tutor: {
        say: ["La ley pondera por masa y la velocidad media pondera por tiempo (distancia total entre tiempo total)."],
        doubts: [
          {
            id: "vel-media",
            label: "¿Por qué la velocidad media no es el promedio simple?",
            message: "Porque cada velocidad actúa durante un tiempo distinto; si vas más tiempo despacio, el promedio baja hacia esa velocidad.",
          },
        ],
      },
    },
    {
      title: "Reto: café y velocidad media",
      done: solved,
      tutor: {
        say: ["Coloca las dos marcas teniendo en cuenta los pesos (kilos de café y minutos de viaje)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Café: (12 · 12,40 + 8 · 7,40) : 20. Velocidad: 30 km + 20 km = 50 km en 0,5 h.",
          },
        ],
      },
    },
  ];

  const xScale = (p: number) => 64 + ((p - 6.0) / 3.2) * 352;

  return (
    <Notebook
      lessonId="n4a-28"
      title="Mezclas y promedios"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_MEZCLAS)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · media ponderada">Precio de una mezcla</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Se muelen <strong>50 kg</strong> de café a <strong>8,80 €/kg</strong> y <strong>30 kg</strong> a <strong>6,40 €/kg</strong>. El precio de la mezcla divide el coste total entre los kilos totales:
                    </p>
                    <Formula tex="\text{precio} = \dfrac{\text{coste total}}{\text{cantidad total}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{50 \cdot 8{,}80 + 30 \cdot 6{,}40}{50 + 30} = \dfrac{440 + 192}{80} = \dfrac{632}{80} = 7{,}90\text{ €/kg}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>No es la media de los precios</span>: (8,80 + 6,40)/2 = 7,60 €/kg, pero hay más café caro (50 kg frente a 30 kg), así que sube a 7,90 €/kg.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de mezcla y desplazamiento del precio hacia el componente con más peso">
                    <Sketch
                      src={CAFE_SRC}
                      x={52}
                      y={46}
                      w={42}
                      fallback={<CafeFallback x={52} y={46} />}
                    />
                    <text x={86} y={44} fontSize={14} fontWeight={600} fill={C.ink}>
                      Tabla de mezcla de cafés
                    </text>

                    {/* Tabla */}
                    <rect x={48} y={70} width={114} height={28} fill={`${C.curve}16`} stroke={C.curve} />
                    <rect x={162} y={70} width={96} height={28} fill={`${C.curve}16`} stroke={C.curve} />
                    <rect x={258} y={70} width={96} height={28} fill={`${C.curve}16`} stroke={C.curve} />
                    <rect x={354} y={70} width={86} height={28} fill={`${C.point}16`} stroke={C.point} />
                    <text x={105} y={89} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>Tipo</text>
                    <text x={210} y={89} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>Cantidad</text>
                    <text x={306} y={89} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>€/kg</text>
                    <text x={397} y={89} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>Coste</text>

                    <text x={105} y={118} textAnchor="middle" fontSize={12} fill={C.ink}>Superior</text>
                    <text x={210} y={118} textAnchor="middle" fontSize={12} fill={C.ink}>50 kg</text>
                    <text x={306} y={118} textAnchor="middle" fontSize={12} fill={C.ink}>8,80 €</text>
                    <text x={397} y={118} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>440 €</text>

                    <text x={105} y={142} textAnchor="middle" fontSize={12} fill={C.ink}>Inferior</text>
                    <text x={210} y={142} textAnchor="middle" fontSize={12} fill={C.ink}>30 kg</text>
                    <text x={306} y={142} textAnchor="middle" fontSize={12} fill={C.ink}>6,40 €</text>
                    <text x={397} y={142} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>192 €</text>

                    <line x1={48} y1={154} x2={440} y2={154} stroke={C.ink} strokeWidth={1.2} />
                    <text x={105} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>Mezcla</text>
                    <text x={210} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>80 kg</text>
                    <text x={306} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>{beat >= 1 ? "7,90 €" : "?"}</text>
                    <text x={397} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>632 €</text>

                    {/* Recta de precios 6,40 .. 8,80 */}
                    <line x1={xScale(6.2)} y1={242} x2={xScale(9.0)} y2={242} stroke={C.ink} strokeOpacity={0.35} strokeWidth={2} />
                    <circle cx={xScale(6.4)} cy={242} r={5} fill={C.curve} />
                    <text x={xScale(6.4)} y={266} textAnchor="middle" fontSize={12} fill={C.curve}>6,40 € (30 kg)</text>
                    <circle cx={xScale(8.8)} cy={242} r={5} fill={C.curve} />
                    <text x={xScale(8.8)} y={266} textAnchor="middle" fontSize={12} fill={C.curve}>8,80 € (50 kg)</text>

                    {beat >= 2 && (
                      <g>
                        <circle cx={xScale(7.6)} cy={242} r={4.5} fill={INK.red} />
                        <text x={xScale(7.6)} y={222} textAnchor="middle" fontSize={11} fill={INK.red}>
                          ✕ 7,60 (media)
                        </text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <circle cx={xScale(7.9)} cy={242} r={6} fill={C.tangent} />
                        <text x={xScale(7.9)} y={288} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          Mezcla: 7,90 €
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
              <PageHeading eyebrow="Explicar · proporciones y varios tipos">Proporciones y tres componentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si solo se dan proporciones (<strong>2 partes</strong> de aceite de oliva a <strong>3,40 €/l</strong> y <strong>1 parte</strong> de girasol a <strong>1,60 €/l</strong>), usa las partes como cantidades:
                    </p>
                    <Formula tex="\dfrac{2 \cdot 3{,}40 + 1 \cdot 1{,}60}{2 + 1} = \dfrac{8{,}40}{3} = 2{,}80\text{ €/l}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con tres componentes (colonia: 1 l a 200 €, 5 l a 6 €, 2 l a 1 €):</p>
                    <Formula tex="\dfrac{1 \cdot 200 + 5 \cdot 6 + 2 \cdot 1}{1 + 5 + 2} = \dfrac{232}{8} = 29\text{ €/l}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      La técnica siempre es la misma: suma todos los costes parciales en el numerador y todas las cantidades en el denominador.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mezcla de aceites por partes y mezcla de tres componentes de colonia">
                    <text x={44} y={40} fontSize={14} fontWeight={600} fill={C.curve}>
                      Aceites: 2 partes (3,40 €) + 1 parte (1,60 €)
                    </text>
                    <rect x={44} y={56} width={116} height={42} rx={6} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={102} y={82} textAnchor="middle" fontSize={13} fill={C.curve}>3,40 €</text>
                    <rect x={166} y={56} width={116} height={42} rx={6} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={224} y={82} textAnchor="middle" fontSize={13} fill={C.curve}>3,40 €</text>
                    <rect x={288} y={56} width={116} height={42} rx={6} fill={`${C.secant}22`} stroke={C.secant} />
                    <text x={346} y={82} textAnchor="middle" fontSize={13} fill={C.secant}>1,60 €</text>
                    <text x={224} y={120} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                      Total: 8,40 € en 3 partes → 2,80 €/l
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={36} y1={146} x2={444} y2={146} stroke="#d5dceb" strokeWidth={1.2} />
                        <text x={44} y={176} fontSize={14} fontWeight={600} fill={C.point}>
                          Colonia (3 ingredientes = 8 litros en total):
                        </text>
                        <rect x={44} y={194} width={120} height={48} rx={6} fill={`${C.point}18`} stroke={C.point} />
                        <text x={104} y={214} textAnchor="middle" fontSize={12} fill={C.point}>1 l esencia</text>
                        <text x={104} y={232} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>200 €</text>

                        <rect x={174} y={194} width={120} height={48} rx={6} fill={`${C.curve}18`} stroke={C.curve} />
                        <text x={234} y={214} textAnchor="middle" fontSize={12} fill={C.curve}>5 l alcohol</text>
                        <text x={234} y={232} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>30 €</text>

                        <rect x={304} y={194} width={120} height={48} rx={6} fill={`${C.muted}18`} stroke={C.muted} />
                        <text x={364} y={214} textAnchor="middle" fontSize={12} fill={C.muted}>2 l agua</text>
                        <text x={364} y={232} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>2 €</text>

                        <text x={234} y={272} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          232 € : 8 l = 29 €/l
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
              <PageHeading eyebrow="Explicar · otros promedios ponderados">Ley y velocidad media</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>ley de una aleación</strong> mide la proporción de metal puro. Fundir 50 g de ley 0,89 con 90 g de ley 0,75 da:
                    </p>
                    <Formula tex="\dfrac{50 \cdot 0{,}89 + 90 \cdot 0{,}75}{50 + 90} = \dfrac{44{,}5 + 67{,}5}{140} = \dfrac{112}{140} = 0{,}80" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>velocidad media</strong> es distancia total entre tiempo total. Si vas 2 h a 60 km/h y 1 h a 90 km/h:
                    </p>
                    <Formula tex="v_m = \dfrac{120 + 90}{2 + 1} = \dfrac{210}{3} = 70\text{ km/h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>No hagas (60 + 90)/2 = 75 km/h</span>: como se circula el doble de tiempo a 60 km/h, el promedio pondera por el tiempo y baja a 70 km/h.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ley de aleación ponderada por masa y velocidad media ponderada por tiempo">
                    <rect x={44} y={40} width={392} height={96} rx={10} fill={`${C.secant}10`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={64} y={66} fontSize={14} fontWeight={600} fill={C.secant}>
                      Aleación (ponderada por gramos):
                    </text>
                    <text x={64} y={92} fontSize={13} fill={C.ink}>
                      Oro puro: 50 · 0,89 + 90 · 0,75 = 44,5 + 67,5 = 112 g
                    </text>
                    <text x={64} y={116} fontSize={13} fontWeight={700} fill={C.tangent}>
                      Ley del brazalete = 112 / 140 = 0,80
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={160} width={392} height={112} rx={10} fill={`${C.curve}10`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={64} y={186} fontSize={14} fontWeight={600} fill={C.curve}>
                          Velocidad media (ponderada por tiempo):
                        </text>
                        <rect x={64} y={202} width={200} height={24} rx={4} fill={`${C.curve}28`} stroke={C.curve} />
                        <text x={164} y={219} textAnchor="middle" fontSize={12} fill={C.curve}>2 h · 60 km/h = 120 km</text>
                        <rect x={268} y={202} width={100} height={24} rx={4} fill={`${C.point}28`} stroke={C.point} />
                        <text x={318} y={219} textAnchor="middle" fontSize={12} fill={C.point}>1 h · 90 = 90 km</text>
                        <text x={64} y={252} fontSize={13} fontWeight={700} fill={C.tangent}>
                          210 km : 3 h = 70 km/h
                        </text>
                        {beat >= 2 && (
                          <text x={248} y={252} fontSize={13} fontWeight={600} fill={INK.red}>
                            (✕ ≠ 75 km/h)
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

        const cafeCorrect = Math.round(state.cafePrice * 10) === 104;
        const speedCorrect = state.avgSpeed === 100;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Café y velocidad media</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Se mezclan <strong>12 kg</strong> de café a <strong>12,40 €/kg</strong> con <strong>8 kg</strong> a <strong>7,40 €/kg</strong>. Sitúa el precio del kilo de mezcla.
                  <br />
                  2. Un coche va a <strong>90 km/h</strong> durante <strong>20 min</strong> y a <strong>120 km/h</strong> durante <strong>10 min</strong>. Sitúa su velocidad media.
                </p>
                <Note tone="blue">
                  Café: <strong>{es(state.cafePrice, 2)} €/kg</strong> · Velocidad media: <strong>{es(state.avgSpeed)} km/h</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: precio de mezcla de café y velocidad media">
                  <Sketch
                    src={CAFE_SRC}
                    x={40}
                    y={52}
                    w={38}
                    fallback={<CafeFallback x={40} y={52} />}
                  />
                  {/* Escala 1: Café */}
                  <text x={70} y={40} fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                    1) Café: 12 kg a 12,40 € + 8 kg a 7,40 €
                  </text>
                  {[7, 8, 9, 10, 11, 12, 13].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xCafe(v)} y1={76} x2={xCafe(v)} y2={112} stroke="#e3e7f3" strokeWidth={1.2} />
                      <text x={xCafe(v)} y={128} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v} €
                      </text>
                    </g>
                  ))}
                  {/* Referencias fijas 7,40 y 12,40 */}
                  <line x1={xCafe(7.4)} y1={84} x2={xCafe(7.4)} y2={106} stroke={C.muted} strokeDasharray="3 2" pointerEvents="none" />
                  <line x1={xCafe(12.4)} y1={84} x2={xCafe(12.4)} y2={106} stroke={C.muted} strokeDasharray="3 2" pointerEvents="none" />
                  <line x1={C_LEFT} y1={94} x2={C_RIGHT} y2={94} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                  <text
                    x={xCafe(state.cafePrice)}
                    y={72}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={700}
                    fill={cafeCorrect && solved ? C.tangent : C.curve}
                    pointerEvents="none"
                  >
                    {es(state.cafePrice, 2)} €/kg
                  </text>
                  <DraggablePoint
                    x={xCafe(state.cafePrice)}
                    y={94}
                    label="Precio del kilo de mezcla de café"
                    color={cafeCorrect && solved ? C.tangent : C.curve}
                    step={((C_RIGHT - C_LEFT) * C_STEP) / (C_MAX - C_MIN)}
                    onMove={(mx) => setState((s) => ({ ...s, cafePrice: snapCafe(mx), checked: false }))}
                  />

                  <line x1={28} y1={156} x2={452} y2={156} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Escala 2: Velocidad media */}
                  <text x={36} y={184} fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                    2) Velocidad media: 20 min a 90 km/h + 10 min a 120 km/h
                  </text>
                  {[80, 90, 100, 110, 120, 130].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xVel(v)} y1={214} x2={xVel(v)} y2={252} stroke="#e3e7f3" strokeWidth={1.2} />
                      <text x={xVel(v)} y={272} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <line x1={V_LEFT} y1={234} x2={V_RIGHT} y2={234} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                  <text
                    x={xVel(state.avgSpeed)}
                    y={212}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={700}
                    fill={speedCorrect && solved ? C.tangent : C.point}
                    pointerEvents="none"
                  >
                    {es(state.avgSpeed)} km/h
                  </text>
                  <DraggablePoint
                    x={xVel(state.avgSpeed)}
                    y={234}
                    label="Velocidad media en km/h"
                    color={speedCorrect && solved ? C.tangent : C.point}
                    step={((V_RIGHT - V_LEFT) * V_STEP) / (V_MAX - V_MIN)}
                    onMove={(mx) => setState((s) => ({ ...s, avgSpeed: snapVel(mx), checked: false }))}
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
