"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ZAPATOS_SRC = "/lesson/notebook/aritmeticos-2-4esoa/zapatos-etiqueta.png";

function ZapatosFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 24},${y + 10} H${x + 22} C${x + 24},${y + 2} ${x + 12},${y} ${x + 4},${y - 4} L${x - 4},${y - 12} L${x - 16},${y - 10} L${x - 22},${y + 2} Z`}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <rect x={x + 12} y={y - 16} width={18} height={12} rx={2} fill="#fee2e2" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 428;

// Reto 1: Variaciones encadenadas (-20 % y -40 %) -> queda 48 %
const PCT_MIN = 0;
const PCT_MAX = 100;
const PCT_STEP = 2;
const xPct = (p: number) => LEFT + ((p - PCT_MIN) / (PCT_MAX - PCT_MIN)) * (RIGHT - LEFT);

// Reto 2: Camisa pagada a 63 € tras rebaja del 10 % -> inicial = 70 €
const SHIRT_MIN = 40;
const SHIRT_MAX = 100;
const SHIRT_STEP = 2;
const xShirt = (p: number) => LEFT + ((p - SHIRT_MIN) / (SHIRT_MAX - SHIRT_MIN)) * (RIGHT - LEFT);

type State = { pctRemain: number; shirtBefore: number; checked: boolean };
const INITIAL: State = { pctRemain: 60, shirtBefore: 60, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    pctRemain: Math.round(num(s.pctRemain, INITIAL.pctRemain, PCT_MIN, PCT_MAX) / PCT_STEP) * PCT_STEP,
    shirtBefore: Math.round(num(s.shirtBefore, INITIAL.shirtBefore, SHIRT_MIN, SHIRT_MAX) / SHIRT_STEP) * SHIRT_STEP,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Encadenar −20 % y −40 %: I = 0,80 · 0,60 = 0,48 -> queda el 48 %.
 * 2) Hallar el precio inicial de una camisa que tras rebajar un 10 % cuesta 63 € -> 63 : 0,90 = 70 €.
 */
export function checkVariaciones(pctRemain: number, shirtBefore: number) {
  if (pctRemain !== 48) {
    return {
      ok: false,
      message:
        pctRemain === 40
          ? "Has marcado el 40 % (como si restaras 20 % + 40 % = 60 %). El 40 % de la segunda semana se aplica sobre el 80 % que quedaba: 0,80 · 0,60 = 0,48 (48 %)."
          : `Marcas que sigue el ${pctRemain} %. Multiplica los índices de variación: 0,80 · 0,60 = 0,48, es decir, queda el 48 %.`,
    };
  }
  const discounted = shirtBefore * 0.9;
  if (shirtBefore !== 70) {
    return {
      ok: false,
      message: `El porcentaje de la carrera ya es correcto (48 %). En la camisa, si costaba ${shirtBefore} €, tras un −10 % quedaría en ${es(discounted, 2)} € (no 63 €). Divide 63 : 0,90 = 70 €. `,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: tras bajar un 20 % y un 40 % queda el 0,80 · 0,60 = 48 %, y la camisa costaba 63 : 0,90 = 70 €.",
  };
}

export default function A31VariacionesPorcentuales() {
  const [state, setState] = useNotebookState("n4a-31", INITIAL, validate);
  const result = state.checked ? checkVariaciones(state.pctRemain, state.shirtBefore) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El índice de variación",
      beats: 3,
      tutor: {
        say: ["El índice de variación es el número por el que multiplicas la cantidad inicial para obtener la final en un solo paso."],
        doubts: [
          {
            id: "indice-formula",
            label: "¿Cómo paso del porcentaje al índice?",
            message: "Aumento de a %: I = 1 + a/100 (subir 15 % → 1,15). Rebaja de d %: I = 1 − d/100 (bajar 15 % → 0,85).",
          },
        ],
      },
    },
    {
      title: "Variaciones encadenadas: se multiplican",
      beats: 3,
      tutor: {
        say: ["Cada variación actúa sobre el resultado de la anterior, por eso los índices se multiplican y nunca se suman los porcentajes."],
        doubts: [
          {
            id: "sube-baja",
            label: "Si sube un 20 % y baja un 20 %, ¿vuelve al inicio?",
            message: "No: 1,20 · 0,80 = 0,96, así que queda un 4 % por debajo del valor inicial.",
          },
        ],
      },
    },
    {
      title: "Al revés: hallar el precio inicial",
      beats: 3,
      tutor: {
        say: ["Para recuperar el valor anterior a una variación porcentual, divide el valor final entre el índice de variación."],
        doubts: [
          {
            id: "trampa-17",
            label: "¿Por qué no sumo el 17 % de 81,34 €?",
            message: "Porque la rebaja del 17 % se calculó sobre los 98 € iniciales, no sobre los 81,34 € ya rebajados.",
          },
        ],
      },
    },
    {
      title: "Reto: variaciones seguidas y precio inicial",
      done: solved,
      tutor: {
        say: ["Multiplica los índices en la carrera y busca el precio inicial cuyo 90 % sea 63 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Carrera: 0,80 · 0,60 = 0,48 (48 %). Camisa: 63 : 0,90 = 70 €.",
          },
        ],
      },
    },
  ];

  const pctOk = state.pctRemain === 48;
  const shirtOk = state.shirtBefore === 70;
  const shirtAfter = state.shirtBefore * 0.9;

  return (
    <Notebook
      lessonId="n4a-31"
      title="Aumentos, disminuciones e índice de variación"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · factor único">El índice de variación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>índice de variación</strong> <em>I</em> multiplica a la cantidad inicial para dar directamente la final:
                    </p>
                    <Formula tex="\text{aumento } 15\,\% \to I = 1 + 0{,}15 = 1{,}15" />
                    <Formula tex="\text{rebaja } 15\,\% \to I = 1 - 0{,}15 = 0{,}85" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="5\,400 \cdot 1{,}15 = 6\,210" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="1\,400 \cdot 0{,}85 = 1\,190" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Índice de variación 1,15 y 0,85 sobre barras">
                    <text x={44} y={48} fontSize={13} fill={C.muted}>
                      Aumento del 15 % (I = 1,15):
                    </text>
                    <rect x={44} y={62} width={280} height={36} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={184} y={85} textAnchor="middle" fontSize={13} fill={C.curve}>
                      5 400 (100 %)
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={324} y={62} width={42} height={36} fill={`${C.tangent}38`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={345} y={85} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          +15 %
                        </text>
                        <text x={205} y={118} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          Total = 5 400 · 1,15 = 6 210
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={176} fontSize={13} fill={C.muted}>
                          Disminución del 15 % (I = 0,85):
                        </text>
                        <rect x={44} y={190} width={320} height={36} fill="none" stroke={C.ink} strokeWidth={1.4} />
                        <rect x={44} y={190} width={272} height={36} fill={`${C.point}30`} stroke={C.point} strokeWidth={1.7} />
                        <rect x={316} y={190} width={48} height={36} fill={`${INK.red}20`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.4} />
                        <text x={180} y={213} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          85 % = 1 190
                        </text>
                        <text x={340} y={213} textAnchor="middle" fontSize={12} fill={INK.red}>
                          −15 %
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
              <PageHeading eyebrow="Explicar · multiplicar índices">Variaciones encadenadas: se multiplican</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En una carrera abandonan el <strong>20 %</strong> la 1.ª semana y el <strong>40 % de los que quedaban</strong> la 2.ª.
                    </p>
                    <Formula tex="I_1 = 0{,}80 \qquad I_2 = 0{,}60" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="I_{\text{total}} = 0{,}80 \cdot 0{,}60 = 0{,}48 \;\to\; 48\,\%" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Los porcentajes no se suman</span>: −20 % y −40 % no da −60 % (40 % restante), sino −52 % (48 % restante).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Encadenamiento de −20 % y −40 % dando 48 %">
                    <text x={44} y={44} fontSize={13} fill={C.muted}>
                      Inicio: 100 % de los corredores
                    </text>
                    <rect x={44} y={56} width={360} height={30} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />

                    <text x={44} y={118} fontSize={13} fill={C.point}>
                      Semana 1 (−20 % → queda 80 %):
                    </text>
                    <rect x={44} y={130} width={288} height={30} fill={`${C.point}32`} stroke={C.point} strokeWidth={1.7} />
                    <text x={188} y={150} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      0,80 (80 %)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={192} fontSize={13} fill={C.tangent}>
                          Semana 2 (−40 % del 80 % → queda 60 % de 80 %):
                        </text>
                        <rect x={44} y={204} width={172.8} height={32} fill={`${C.tangent}38`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={130.4} y={225} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          0,48 = 48 %
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <line x1={44 + 0.4 * 360} y1={198} x2={44 + 0.4 * 360} y2={252} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.8} />
                        <text x={44 + 0.4 * 360} y={272} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                          Error −60 % (40 %) ≠ 48 %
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
              <PageHeading eyebrow="Explicar · deshacer una variación">Al revés: hallar el precio inicial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Gonzalo pagó <strong>81,34 €</strong> por unos zapatos rebajados un <strong>17 %</strong>. ¿Cuánto costaban antes?
                    </p>
                    <Formula tex="0{,}83 \cdot P_{\text{inicial}} = 81{,}34" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P_{\text{inicial}} = \dfrac{81{,}34}{0{,}83} = 98\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Trampa típica</span>: sumar el 17 % de 81,34 € da 95,17 €, porque el 17 % era sobre 98 €, no sobre 81,34 €.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recuperar precio inicial 98 € tras rebaja del 17 %">
                    <Sketch
                      src={ZAPATOS_SRC}
                      x={410}
                      y={58}
                      w={56}
                      h={36}
                      fallback={<ZapatosFallback x={410} y={58} />}
                    />
                    <text x={44} y={64} fontSize={13} fill={C.tangent}>
                      Correcto: P · 0,83 = 81,34 → P = 98 €
                    </text>
                    <rect x={44} y={80} width={282.2} height={36} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    {beat >= 1 && (
                      <rect x={326.2} y={80} width={57.8} height={36} fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.6} />
                    )}
                    <text x={185} y={103} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      81,34 € (83 %)
                    </text>
                    {beat >= 1 && (
                      <text x={355} y={103} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                        +16,66 €
                      </text>
                    )}
                    <line x1={384} y1={72} x2={384} y2={236} stroke={C.ink} strokeDasharray="4 3" />
                    <text x={384} y={256} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      98 €
                    </text>

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={172} fontSize={13} fontWeight={600} fill={INK.red}>
                          Error frecuente: 81,34 · 1,17 {plainRelation(81.34 * 1.17, 2)} €
                        </text>
                        <rect x={44} y={188} width={330.2} height={34} fill={`${INK.red}20`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={209} y={210} textAnchor="middle" fontSize={13} fill={INK.red}>
                          95,17 € (no llega a 98 €)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cP = pctOk ? C.tangent : C.point;
        const cS = shirtOk ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Variaciones seguidas y precio inicial</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. En una carrera abandonan el <strong>20 %</strong> la primera semana y el <strong>40 %</strong> de los que quedaban la segunda. Ajusta qué porcentaje sigue en carrera.
                  <br />
                  2. Ignacio pagó <strong>63 €</strong> por una camisa rebajada un <strong>10 %</strong>. Arrastra su precio <strong>inicial</strong>.
                </p>
                <Note tone="blue">
                  Carrera: sigue el {state.pctRemain} %.
                  <br />
                  Camisa: inicial {state.shirtBefore} € → con −10 % queda en {es(shirtAfter, 2)} €.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: porcentaje final tras variaciones encadenadas y precio inicial de camisa">
                  {/* Parte 1: Carrera */}
                  <text x={LEFT} y={36} fontSize={13} fontWeight={600} fill={cP} pointerEvents="none">
                    1. Porcentaje que sigue tras −20 % y −40 %: {state.pctRemain} %
                  </text>
                  <rect x={LEFT} y={56} width={RIGHT - LEFT} height={28} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={LEFT}
                    y={56}
                    width={Math.max(0, xPct(state.pctRemain) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${cP}36`}
                    stroke={cP}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  {[0, 20, 40, 60, 80, 100].map((p) => (
                    <g key={`p-${p}`} pointerEvents="none">
                      <line x1={xPct(p)} y1={84} x2={xPct(p)} y2={91} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xPct(p)} y={108} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {p} %
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xPct(state.pctRemain)}
                    y={70}
                    label="Porcentaje restante en la carrera"
                    color={cP}
                    step={((RIGHT - LEFT) / (PCT_MAX - PCT_MIN)) * PCT_STEP}
                    onMove={(mx) => {
                      const raw = PCT_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (PCT_MAX - PCT_MIN);
                      const snapped = Math.round(Math.max(PCT_MIN, Math.min(PCT_MAX, raw)) / PCT_STEP) * PCT_STEP;
                      setState((s) => ({ ...s, pctRemain: snapped, checked: false }));
                    }}
                  />

                  <line x1={32} y1={138} x2={448} y2={138} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Parte 2: Camisa */}
                  <text x={LEFT} y={168} fontSize={13} fontWeight={600} fill={cS} pointerEvents="none">
                    2. Camisa (inicial {state.shirtBefore} € − 10 % → {es(shirtAfter, 2)} € / meta 63 €)
                  </text>
                  <line x1={xShirt(63)} y1={186} x2={xShirt(63)} y2={232} stroke={C.secant} strokeDasharray="4 3" strokeWidth={1.8} pointerEvents="none" />
                  <text x={xShirt(63)} y={248} textAnchor="middle" fontSize={11} fill={C.secant} pointerEvents="none">
                    meta 63 €
                  </text>
                  <rect
                    x={LEFT}
                    y={192}
                    width={Math.max(0, xShirt(state.shirtBefore) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${cS}22`}
                    stroke={cS}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  <rect
                    x={LEFT}
                    y={192}
                    width={Math.max(0, xShirt(shirtAfter) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${C.secant}2e`}
                    stroke={C.secant}
                    strokeWidth={1.4}
                    pointerEvents="none"
                  />
                  {[40, 50, 60, 70, 80, 90, 100].map((v) => (
                    <g key={`sh-${v}`} pointerEvents="none">
                      <line x1={xShirt(v)} y1={220} x2={xShirt(v)} y2={227} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xShirt(v)} y={268} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v} €
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xShirt(state.shirtBefore)}
                    y={206}
                    label="Precio inicial de la camisa"
                    color={cS}
                    step={((RIGHT - LEFT) / (SHIRT_MAX - SHIRT_MIN)) * SHIRT_STEP}
                    onMove={(mx) => {
                      const raw = SHIRT_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (SHIRT_MAX - SHIRT_MIN);
                      const snapped = Math.round(Math.max(SHIRT_MIN, Math.min(SHIRT_MAX, raw)) / SHIRT_STEP) * SHIRT_STEP;
                      setState((s) => ({ ...s, shirtBefore: snapped, checked: false }));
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
