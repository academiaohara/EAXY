"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const BOLA_MUNDO_SRC = "/lesson/notebook/cuerpos-vol-3eso/bola-mundo.png";
const BRUJULA_SRC = "/lesson/notebook/cuerpos-vol-3eso/brujula-viaje.png";

function BolaMundoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y - 6} r={26} fill="#dbeafe" stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x - 12},${y - 18} Q${x + 2},${y - 14} ${x - 2},${y - 4} Q${x - 12},${y + 2} ${x - 14},${y - 10} Z`} fill="#86efac" />
      <path d={`M${x + 6},${y - 12} Q${x + 16},${y - 6} ${x + 12},${y + 8} Q${x + 4},${y + 4} ${x + 6},${y - 12} Z`} fill="#86efac" />
      <path d={`M${x - 6},${y - 35} A30,30 0 0 1 ${x - 6},${y + 24}`} fill="none" stroke={C.ink} strokeWidth={1.7} />
      <line x1={x} y1={y + 22} x2={x} y2={y + 32} stroke={C.ink} strokeWidth={2} />
      <line x1={x - 14} y1={y + 32} x2={x + 14} y2={y + 32} stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

function BrujulaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={24} fill="#fef9c3" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y} r={19} fill="#ffffff" stroke={C.ink} strokeWidth={1.2} />
      <polygon points={`${x},${y - 15} ${x + 4},${y} ${x - 4},${y}`} fill={INK.red} />
      <polygon points={`${x},${y + 15} ${x + 4},${y} ${x - 4},${y}`} fill={C.curve} />
      <circle cx={x} cy={y} r={2.5} fill={C.ink} />
    </g>
  );
}

const fmtLat = (lat: number) => (lat === 0 ? "0°" : lat > 0 ? `${lat}° N` : `${Math.abs(lat)}° S`);
const fmtLon = (lon: number) => (lon === 0 ? "0°" : lon > 0 ? `${lon}° E` : `${Math.abs(lon)}° O`);

type State = { lon: number; lat: number; hour: number; checked: boolean };
const INITIAL: State = { lon: 60, lat: -15, hour: 12, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    lon: Math.round(num(s.lon, INITIAL.lon, -180, 180) / 15) * 15,
    lat: Math.round(num(s.lat, INITIAL.lat, -75, 75) / 15) * 15,
    hour: Math.round(num(s.hour, INITIAL.hour, 0, 24)),
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Situar las antípodas de Sídney aprox. (150° E, 30° S) -> (30° O, 30° N) [lon = -30, lat = 30].
 * 2) Si en Greenwich (0°) son las 12 h, marcar qué hora es en Tokio (135° E) -> 21 h.
 */
export function checkGeoCoords(lon: number, lat: number, hour: number) {
  if (lat !== 30) {
    if (lat === -30) {
      return {
        ok: false,
        message: "Las antípodas cambian de hemisferio (S → N). La latitud actual de P es 30° S y debe ser 30° N.",
      };
    }
    return {
      ok: false,
      message: `La latitud actual de P es ${fmtLat(lat)}. La antípoda de 30° S está a 30° N.`,
    };
  }
  if (lon !== -30) {
    if (lon === 30) {
      return {
        ok: false,
        message: "Falta cambiar de oeste a este (E → O): 180° − 150° = 30° O, no 30° E.",
      };
    }
    return {
      ok: false,
      message: `La longitud actual de P es ${fmtLon(lon)}. Para 150° E, su antípoda está en 180° − 150° = 30° O.`,
    };
  }
  if (hour !== 21) {
    if (hour === 3) {
      return {
        ok: false,
        message: "135° E está al este de Greenwich: allí es más tarde, no más pronto (12 + 9 = 21 h, no 3 h).",
      };
    }
    return {
      ok: false,
      message: `Las antípodas P ya están bien (30° O, 30° N), pero marcas las ${hour} h en 135° E. Como 135 : 15 = 9 husos al este, son las 12 + 9 = 21 h.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: las antípodas de (150° E, 30° S) son (30° O, 30° N), y en 135° E (9 husos al este) son las 21 h.",
  };
}

const MAP_L = 56;
const MAP_R = 440;
const MAP_T = 36;
const MAP_B = 206;
const mapX = (lon: number) => MAP_L + ((lon + 180) / 360) * (MAP_R - MAP_L);
const mapY = (lat: number) => MAP_B - ((lat + 75) / 150) * (MAP_B - MAP_T);
const LON_STEP_PX = (MAP_R - MAP_L) / 24;
const LAT_STEP_PX = (MAP_B - MAP_T) / 10;

const HR_L = 56;
const HR_R = 440;
const HR_Y = 266;
const hourX = (h: number) => HR_L + (h / 24) * (HR_R - HR_L);
const HR_STEP_PX = (HR_R - HR_L) / 24;

export default function T65CoordenadasGeograficas() {
  const [state, setState] = useNotebookState("n3e-65", INITIAL, validate);
  const result = state.checked ? checkGeoCoords(state.lon, state.lat, state.hour) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Polos, meridianos y paralelos",
      beats: 3,
      tutor: {
        say: ["Los meridianos pasan por ambos polos y son círculos máximos; los paralelos son perpendiculares al eje y el mayor es el ecuador."],
        doubts: [
          {
            id: "radio-tierra",
            label: "¿Cómo se estima el radio de la Tierra con un meridiano?",
            message: "Un meridiano completo mide unos 40 000 km; como L = 2πR, R ≈ 40 000 / (2 · 3,14) ≈ 6 369 km.",
          },
        ],
      },
    },
    {
      title: "Latitud, longitud y antípodas",
      beats: 3,
      tutor: {
        say: ["Cualquier punto de la Tierra se sitúa con dos ángulos: latitud (N/S desde el ecuador) y longitud (E/O desde Greenwich)."],
        doubts: [
          {
            id: "antipodas",
            label: "¿Cómo se calculan las antípodas?",
            message: "Cambia N por S en la latitud y calcula 180° menos la longitud cambiando E por O.",
          },
        ],
      },
    },
    {
      title: "Husos horarios (15° por hora)",
      beats: 3,
      tutor: {
        say: ["La Tierra gira 360° en 24 h: cada huso mide 15°. Hacia el este es más tarde y hacia el oeste más pronto."],
        doubts: [
          {
            id: "calcular-husos",
            label: "¿Cómo sé cuántos husos hay?",
            message: "Divide la longitud entre 15° y redondea al entero más cercano: 29° : 15° ≈ 2 husos.",
          },
        ],
      },
    },
    {
      title: "Reto: antípodas y hora mundial",
      done: solved,
      tutor: {
        say: ["Arrastra P hasta las antípodas de (150° E, 30° S) y sitúa el reloj en la hora de 135° E cuando en Greenwich son las 12 h."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Antípodas: 30° S → 30° N y 180° − 150° = 30° O. Para Tokio (135° E): 135 : 15 = 9 husos al este → 12 + 9 = 21 h.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-65"
      title="Coordenadas geográficas y husos horarios"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · geometría de la Tierra">Polos, meridianos y paralelos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La Tierra gira alrededor de un <strong>eje</strong> que la corta en los <strong>polos</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los <strong>meridianos</strong> son circunferencias máximas que pasan por los polos (referencia: <strong>Greenwich</strong>). Los <strong>paralelos</strong> son perpendiculares al eje; el mayor es el <strong>ecuador</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un meridiano mide unos 40 000 km, luego el radio terrestre es:</p>
                    <Formula tex="R = \dfrac{40\,000}{2\pi} \approx \dfrac{40\,000}{2 \cdot 3{,}14} \approx 6\,369\,\text{km}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera terrestre con eje, polos, ecuador, paralelos y meridianos">
                    <Sketch
                      src={BOLA_MUNDO_SRC}
                      x={78}
                      y={84}
                      w={76}
                      h={86}
                      fallback={<BolaMundoFallback x={78} y={84} />}
                    />
                    <g>
                      <circle cx={292} cy={156} r={96} fill={`${C.curve}12`} stroke={C.ink} strokeWidth={2} />
                      {/* Eje y polos */}
                      <line x1={292} y1={40} x2={292} y2={272} stroke={C.ink} strokeWidth={1.6} strokeDasharray="5 4" />
                      <circle cx={292} cy={60} r={4} fill={C.ink} />
                      <circle cx={292} cy={252} r={4} fill={C.ink} />
                      <text x={304} y={54} fontSize={12} fontWeight={600} fill={C.ink}>
                        Polo N
                      </text>
                      <text x={304} y={272} fontSize={12} fontWeight={600} fill={C.ink}>
                        Polo S
                      </text>
                      {/* Ecuador y paralelos */}
                      <ellipse cx={292} cy={156} rx={96} ry={28} fill="none" stroke={C.tangent} strokeWidth={2.4} />
                      <text x={396} y={160} fontSize={12} fontWeight={600} fill={C.tangent}>
                        Ecuador (0°)
                      </text>
                      {beat >= 1 && (
                        <>
                          <ellipse cx={292} cy={112} rx={85} ry={20} fill="none" stroke={C.muted} strokeWidth={1.4} />
                          <ellipse cx={292} cy={200} rx={85} ry={20} fill="none" stroke={C.muted} strokeWidth={1.4} />
                          {/* Meridiano Greenwich */}
                          <ellipse cx={292} cy={156} rx={36} ry={96} fill="none" stroke={C.curve} strokeWidth={2.2} />
                          <text x={242} y={76} textAnchor="end" fontSize={12} fontWeight={600} fill={C.curve}>
                            Greenwich
                          </text>
                        </>
                      )}
                      {beat >= 2 && (
                        <text x={292} y={298} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          Meridiano ≈ 40 000 km → R ≈ 6 369 km
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · dos ángulos sobre la esfera">Latitud, longitud y antípodas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>Latitud:</strong> ángulo respecto al ecuador, de 0° a 90° Norte (N) o Sur (S).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Longitud:</strong> ángulo respecto al meridiano de Greenwich, de 0° a 180° Este (E) u Oeste (O).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Antípodas:</strong> puntos opuestos. Cambian N ↔ S y suman 180° en longitud cambiando E ↔ O:
                    </p>
                    <Formula tex="\text{Auckland }(174^\circ\,\text{E},\,37^\circ\,\text{S}) \;\leftrightarrow\; \text{Jerez }(6^\circ\,\text{O},\,37^\circ\,\text{N})" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mapa de latitud y longitud mostrando Jerez y Auckland como antípodas">
                    <rect x={44} y={48} width={392} height={212} fill="#f8fafc" stroke={C.ink} strokeWidth={1.6} />
                    {/* Ecuador y Greenwich */}
                    <line x1={44} y1={154} x2={436} y2={154} stroke={C.tangent} strokeWidth={2} />
                    <line x1={240} y1={48} x2={240} y2={260} stroke={C.curve} strokeWidth={2} />
                    <text x={432} y={148} textAnchor="end" fontSize={11} fill={C.tangent}>
                      Ecuador (0°)
                    </text>
                    <text x={244} y={62} fontSize={11} fill={C.curve}>
                      Greenwich (0°)
                    </text>

                    {/* Jerez: 6° O, 37° N */}
                    <circle cx={233} cy={110} r={5.5} fill={C.point} />
                    <text x={224} y={104} textAnchor="end" fontSize={12} fontWeight={600} fill={C.point}>
                      Jerez (6° O, 37° N)
                    </text>

                    {beat >= 2 && (
                      <g>
                        {/* Auckland: 174° E, 37° S */}
                        <circle cx={429} cy={198} r={5.5} fill={INK.red} />
                        <text x={422} y={190} textAnchor="end" fontSize={12} fontWeight={600} fill={INK.red}>
                          Auckland (174° E, 37° S)
                        </text>
                        <line x1={233} y1={110} x2={429} y2={198} stroke={C.secant} strokeWidth={1.6} strokeDasharray="5 4" />
                        <text x={240} y={292} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          174° + 6° = 180° y 37° S ↔ 37° N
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
              <PageHeading eyebrow="Explicar · rotación terrestre">Husos horarios (15° por hora)</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La Tierra da una vuelta (360°) en 24 horas: cada <strong>huso horario</strong> mide 360° : 24 = <strong>15°</strong>. El huso 0 está centrado en Greenwich.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">Al este se suma 1 h por cada huso (es más tarde); al oeste se resta 1 h (es más pronto).</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si en Bilbao (huso 0) son las 12 h:</p>
                    <Formula tex="\text{Estambul }(29^\circ\,\text{E}):\ +2\text{ husos} \Rightarrow 14\text{ h} \qquad \text{Monterrey }(100^\circ\,\text{O}):\ -7\text{ husos} \Rightarrow 5\text{ h}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Banda de husos horarios comparando Monterrey, Bilbao y Estambul">
                    <Sketch
                      src={BRUJULA_SRC}
                      x={74}
                      y={64}
                      w={56}
                      h={56}
                      fallback={<BrujulaFallback x={74} y={64} />}
                    />
                    {/* Eje de husos -8..+4 */}
                    <line x1={48} y1={174} x2={444} y2={174} stroke={C.ink} strokeWidth={2} />
                    {[-7, 0, 2].map((huso) => {
                      const xx = 260 + huso * 24;
                      return (
                        <g key={huso}>
                          <line x1={xx} y1={164} x2={xx} y2={184} stroke={C.ink} strokeWidth={1.6} />
                          <text x={xx} y={202} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {huso === 0 ? "0" : huso > 0 ? `+${huso}` : `−${Math.abs(huso)}`}
                          </text>
                        </g>
                      );
                    })}
                    {/* Bilbao */}
                    <circle cx={260} cy={174} r={6} fill={C.curve} />
                    <text x={260} y={148} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      Bilbao: 12 h
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={356} y={116} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          Este → (+1 h / huso)
                        </text>
                        <text x={144} y={116} textAnchor="middle" fontSize={12} fill={INK.red}>
                          ← Oeste (−1 h / huso)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        {/* Monterrey (-7 -> 92) */}
                        <circle cx={92} cy={174} r={6} fill={INK.red} />
                        <text x={92} y={232} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                          Monterrey (100° O): 5 h
                        </text>
                        {/* Estambul (+2 -> 308) */}
                        <circle cx={308} cy={174} r={6} fill={C.tangent} />
                        <text x={338} y={232} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          Estambul (29° E): 14 h
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const pX = mapX(state.lon);
        const pY = mapY(state.lat);
        const hX = hourX(state.hour);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Antípodas y hora mundial</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Arrastra el punto <strong>P</strong> sobre la cuadrícula hasta situar las <strong>antípodas</strong> de la ciudad <strong>A (150° E, 30° S)</strong>.
                </p>
                <p>
                  2. Si en Greenwich (0°) son las <strong>12 h</strong>, arrastra el marcador horario hasta la hora que es en <strong>Tokio (135° E)</strong>.
                </p>
                <Note tone="blue">
                  P = ({fmtLon(state.lon)}, {fmtLat(state.lat)}) · Hora marcada = {state.hour} h.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: mapa de coordenadas geográficas y escala de husos horarios">
                  {/* Mapa de coordenadas */}
                  <g pointerEvents="none">
                    <rect x={MAP_L} y={MAP_T} width={MAP_R - MAP_L} height={MAP_B - MAP_T} fill="#f8fafc" stroke={C.ink} strokeWidth={1.5} />
                    {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lo) => (
                      <g key={`lo${lo}`}>
                        <line
                          x1={mapX(lo)}
                          y1={MAP_T}
                          x2={mapX(lo)}
                          y2={MAP_B}
                          stroke={lo === 0 ? C.curve : "#dbe4f0"}
                          strokeWidth={lo === 0 ? 1.8 : 1}
                        />
                        {lo % 60 === 0 && (
                          <text x={mapX(lo)} y={MAP_B + 14} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {fmtLon(lo)}
                          </text>
                        )}
                      </g>
                    ))}
                    {[-60, -30, 0, 30, 60].map((la) => (
                      <g key={`la${la}`}>
                        <line
                          x1={MAP_L}
                          y1={mapY(la)}
                          x2={MAP_R}
                          y2={mapY(la)}
                          stroke={la === 0 ? C.tangent : "#dbe4f0"}
                          strokeWidth={la === 0 ? 1.8 : 1}
                        />
                        <text x={MAP_L - 6} y={mapY(la) + 3} textAnchor="end" fontSize={10} fill={C.muted}>
                          {fmtLat(la)}
                        </text>
                      </g>
                    ))}
                    {/* Ciudad fija A = (150° E, 30° S) */}
                    <circle cx={mapX(150)} cy={mapY(-30)} r={5.5} fill={C.curve} />
                    <text x={mapX(150) - 8} y={mapY(-30) - 8} textAnchor="end" fontSize={11} fontWeight={600} fill={C.curve}>
                      A (150° E, 30° S)
                    </text>
                    <text x={pX} y={pY - 12} textAnchor="middle" fontSize={11} fontWeight={600} fill={solved ? C.tangent : C.point}>
                      P
                    </text>
                  </g>
                  <DraggablePoint
                    x={pX}
                    y={pY}
                    label="Punto P (antípodas de A)"
                    color={solved ? C.tangent : C.point}
                    step={LON_STEP_PX}
                    onMove={(mx, my) => {
                      const rawLon = ((mx - MAP_L) / (MAP_R - MAP_L)) * 360 - 180;
                      const rawLat = ((MAP_B - my) / (MAP_B - MAP_T)) * 150 - 75;
                      const nextLon = Math.max(-180, Math.min(180, Math.round(rawLon / 15) * 15));
                      const nextLat = Math.max(-75, Math.min(75, Math.round(rawLat / 15) * 15));
                      void LAT_STEP_PX;
                      setState((s) => ({ ...s, lon: nextLon, lat: nextLat, checked: false }));
                    }}
                  />

                  {/* Escala horaria (0..24 h) */}
                  <g pointerEvents="none">
                    <text x={HR_L} y={246} fontSize={12} fontWeight={600} fill={C.secant}>
                      Hora en 135° E (si en 0° son las 12 h)
                    </text>
                    <line x1={HR_L} y1={HR_Y} x2={HR_R} y2={HR_Y} stroke={C.ink} strokeOpacity={0.35} strokeWidth={2} />
                    {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => (
                      <g key={`hr${h}`}>
                        <line x1={hourX(h)} y1={HR_Y - 5} x2={hourX(h)} y2={HR_Y + 5} stroke={C.ink} strokeWidth={1.3} />
                        <text x={hourX(h)} y={HR_Y + 20} textAnchor="middle" fontSize={11} fill={h === 12 ? C.curve : C.muted}>
                          {h} h
                        </text>
                      </g>
                    ))}
                    <circle cx={hourX(12)} cy={HR_Y} r={4} fill={C.curve} />
                    <text x={hX} y={HR_Y - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.secant}>
                      {state.hour} h
                    </text>
                  </g>
                  <DraggablePoint
                    x={hX}
                    y={HR_Y}
                    label="Hora en Tokio (135° E)"
                    color={solved ? C.tangent : C.secant}
                    step={HR_STEP_PX}
                    onMove={(mx) => {
                      const rawH = ((mx - HR_L) / (HR_R - HR_L)) * 24;
                      const nextH = Math.max(0, Math.min(24, Math.round(rawH)));
                      setState((s) => ({ ...s, hour: nextH, checked: false }));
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
