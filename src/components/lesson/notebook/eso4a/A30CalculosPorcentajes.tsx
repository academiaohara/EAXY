"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const BUTACA_SRC = "/lesson/notebook/aritmeticos-2-4esoa/butaca-teatro.png";

function ButacaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 16} width={32} height={22} rx={5} fill="#fee2e2" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 20} y={y + 2} width={40} height={10} rx={3} fill="#fecaca" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 14} y1={y + 12} x2={x - 14} y2={y + 19} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x + 14} y1={y + 12} x2={x + 14} y2={y + 19} stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 428;

// Reto 1: Aforo de un teatro (693 butacas son el 77 % -> aforo = 900)
const AFORO_MIN = 700;
const AFORO_MAX = 1100;
const AFORO_STEP = 25;
const xAforo = (v: number) => LEFT + ((v - AFORO_MIN) / (AFORO_MAX - AFORO_MIN)) * (RIGHT - LEFT);

// Reto 2: Congreso (34 % europeos = 51 personas -> total = 150; asiáticos = 16 % = 24)
const ASIAN_MIN = 0;
const ASIAN_MAX = 45;
const ASIAN_STEP = 3;
const xAsian = (v: number) => LEFT + ((v - ASIAN_MIN) / (ASIAN_MAX - ASIAN_MIN)) * (RIGHT - LEFT);

type State = { aforo: number; asian: number; checked: boolean };
const INITIAL: State = { aforo: 775, asian: 9, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    aforo: Math.round(num(s.aforo, INITIAL.aforo, AFORO_MIN, AFORO_MAX) / AFORO_STEP) * AFORO_STEP,
    asian: Math.round(num(s.asian, INITIAL.asian, ASIAN_MIN, ASIAN_MAX) / ASIAN_STEP) * ASIAN_STEP,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Hallar el aforo total cuando 693 butacas representan el 77 % (693 : 0,77 = 900).
 * 2) En un congreso donde el 34 % son 51 europeos, 18 % africanos y 32 % americanos, ajustar los asiáticos (16 % de 150 = 24).
 */
export function checkPorcentajes(aforo: number, asian: number) {
  const part77 = aforo * 0.77;
  if (aforo !== 900) {
    return {
      ok: false,
      message: `Con aforo ${nat(aforo)}, el 77 % serían ${es(part77, 2)} butacas (y hay 693). Divide parte entre decimal: 693 : 0,77 = 900 butacas.`,
    };
  }
  if (asian !== 24) {
    return {
      ok: false,
      message: `El aforo ya es correcto (900 butacas). En el congreso, 51 : 0,34 = 150 asistentes totales; los asiáticos son 100 − 34 − 18 − 32 = 16 %, es decir 0,16 · 150 = 24 (marcaste ${asian}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 693 : 0,77 = 900 butacas de aforo y 0,16 · 150 = 24 asistentes asiáticos.",
  };
}

export default function A30CalculosPorcentajes() {
  const [state, setState] = useNotebookState("n4a-30", INITIAL, validate);
  const result = state.checked ? checkPorcentajes(state.aforo, state.asian) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El tanto por ciento de una cantidad",
      beats: 3,
      tutor: {
        say: ["Calcular el p % de una cantidad C equivale a multiplicar C por p/100."],
        doubts: [
          {
            id: "mas-de-cien",
            label: "¿Puede un porcentaje pasar del 100 %?",
            message: "Sí: el 140 % de 900 es 900 · 1,40 = 1 260, que es mayor que la cantidad inicial.",
          },
        ],
      },
    },
    {
      title: "Qué porcentaje es una parte y el resto",
      beats: 3,
      tutor: {
        say: ["Divide la parte entre el total y multiplica por 100; lo que falta hasta 100 % es el porcentaje complementario."],
        doubts: [
          {
            id: "complementario",
            label: "¿Cómo hallo directamente el resto?",
            message: "Si está ocupado el 65 %, queda libre el 100 − 65 = 35 %, que en 840 localidades son 0,35 · 840 = 294.",
          },
        ],
      },
    },
    {
      title: "Al revés: del porcentaje al total",
      beats: 3,
      tutor: {
        say: ["Cuando conoces la parte P y su porcentaje, divide P entre el decimal del porcentaje para recuperar el total."],
        doubts: [
          {
            id: "dividir-no-mult",
            label: "¿Por qué se divide en lugar de multiplicar?",
            message: "Porque 0,77 · T = 693. Para despejar T hay que deshacer la multiplicación dividiendo entre 0,77.",
          },
        ],
      },
    },
    {
      title: "Reto: aforo y congreso",
      done: solved,
      tutor: {
        say: ["En el teatro ajusta el total hasta que su 77 % dé 693 butacas; en el congreso halla primero el total a partir de los 51 europeos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Teatro: 693 : 0,77 = 900. Congreso: 51 : 0,34 = 150 y el porcentaje de asiáticos es 100 − 34 − 18 − 32 = 16 %.",
          },
        ],
      },
    },
  ];

  const current77 = state.aforo * 0.77;
  const aforoOk = state.aforo === 900;
  const asianOk = state.asian === 24;

  return (
    <Notebook
      lessonId="n4a-30"
      title="Cálculos con porcentajes"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por p/100">El tanto por ciento de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>p %</strong> de una cantidad <em>C</em> se calcula pasando el porcentaje a decimal y multiplicando:
                    </p>
                    <Formula tex="p\,\%\text{ de } C = C \cdot \dfrac{p}{100}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="35\,\%\text{ de } 1\,800 = 1\,800 \cdot 0{,}35 = 630" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>También puede superar el 100 %:</p>
                    <Formula tex="140\,\%\text{ de } 900 = 900 \cdot 1{,}40 = 1\,260" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras proporcionales para 35 % de 1 800 y 140 % de 900">
                    <text x={44} y={50} fontSize={13} fill={C.muted}>
                      100 % = 1 800
                    </text>
                    <rect x={44} y={64} width={360} height={36} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={64} width={126} height={36} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.8} />
                        <text x={107} y={87} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          35 % = 630
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={164} fontSize={13} fill={C.muted}>
                          100 % = 900 → 140 % supera el total
                        </text>
                        <rect x={44} y={178} width={220} height={36} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                        <rect x={264} y={178} width={88} height={36} fill={`${C.tangent}38`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={154} y={201} textAnchor="middle" fontSize={13} fill={C.curve}>
                          100 % (900)
                        </text>
                        <text x={308} y={201} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          +40 % (360)
                        </text>
                        <text x={198} y={242} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          140 % de 900 = 1 260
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
              <PageHeading eyebrow="Explicar · parte sobre el total">Qué porcentaje es una parte y el resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si de <strong>145 vecinos</strong> asisten <strong>58</strong> a una reunión, dividimos la parte entre el total:
                    </p>
                    <Formula tex="\dfrac{58}{145} \cdot 100 = 0{,}4 \cdot 100 = 40\,\%" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si ya conocemos un porcentaje, el resto es su <strong>complementario</strong> hasta 100 %:
                    </p>
                    <Formula tex="65\,\%\text{ ocupadas} \;\Rightarrow\; 100 - 65 = 35\,\%\text{ libres}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      En una sala de 840 localidades con el 65 % ocupado, quedan libres 0,35 · 840 = 294 butacas.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reunión de 58 de 145 vecinos y sala con 65 % ocupado y 35 % libre">
                    <text x={44} y={48} fontSize={13} fill={C.muted}>
                      Reunión: 58 de 145 vecinos
                    </text>
                    <rect x={44} y={62} width={360} height={32} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={44} y={62} width={144} height={32} fill={`${C.curve}36`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={116} y={83} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      40 % (58)
                    </text>
                    <text x={296} y={83} textAnchor="middle" fontSize={13} fill={C.muted}>
                      60 % (87)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Sketch
                          src={BUTACA_SRC}
                          x={76}
                          y={162}
                          w={52}
                          h={46}
                          fallback={<ButacaFallback x={76} y={162} />}
                        />
                        <text x={116} y={166} fontSize={13} fontWeight={600} fill={C.ink}>
                          Sala de 840 butacas (65 % + 35 % = 100 %)
                        </text>
                        <rect x={44} y={196} width={234} height={38} fill={`${C.point}34`} stroke={C.point} strokeWidth={1.7} />
                        <rect x={278} y={196} width={126} height={38} fill={`${C.tangent}2e`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={161} y={220} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          65 % ocupadas
                        </text>
                        <text x={341} y={220} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          35 % libres
                        </text>
                        {beat >= 2 && (
                          <text x={341} y={258} textAnchor="middle" fontSize={13} fill={C.tangent}>
                            0,35 · 840 = 294 butacas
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

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · proceso inverso">Al revés: del porcentaje al total</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si el <strong>88 %</strong> de una clase son <strong>22 alumnos</strong>, ¿cuántos alumnos hay en total?
                    </p>
                    <Formula tex="0{,}88 \cdot T = 22" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="T = \dfrac{22}{0{,}88} = 25\text{ alumnos}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Error frecuente: multiplicar 0,88 · 22 ≈ 19,4</span>. El total siempre es mayor que la parte cuando el porcentaje es menor del 100 %.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recuperar el total 25 a partir del 88 % que vale 22">
                    <text x={44} y={56} fontSize={13} fill={C.curve}>
                      Parte conocida: 88 % del total = 22
                    </text>
                    <rect x={44} y={72} width={316.8} height={42} fill={`${C.curve}36`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={202} y={98} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      22 alumnos (88 %)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={360.8} y={72} width={43.2} height={42} fill={`${C.tangent}33`} stroke={C.tangent} strokeDasharray="4 3" strokeWidth={1.6} />
                        <text x={382} y={98} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          +3
                        </text>
                        <text x={224} y={142} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          100 % total = 22 : 0,88 = 25 alumnos
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={188} width={360} height={62} rx={10} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={224} y={214} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          No multipliques: 22 · 0,88 = 19,36 (absurdo, es menor que 22)
                        </text>
                        <text x={224} y={236} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Para hallar el total (100 %), divide siempre entre p/100.
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cA = aforoOk ? C.tangent : C.curve;
        const cC = asianOk ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Aforo y congreso</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Se ocupan <strong>693 butacas</strong>, que son el <strong>77 %</strong> del aforo del teatro. Arrastra el aforo total.
                  <br />
                  2. En un congreso, el <strong>34 %</strong> son europeos (<strong>51</strong> personas), el <strong>18 %</strong> africanos, el <strong>32 %</strong> americanos y el resto asiáticos. Ajusta cuántos asiáticos hay.
                </p>
                <Note tone="blue">
                  Aforo actual: {nat(state.aforo)} butacas (su 77 % son {es(current77, 2)}).
                  <br />
                  Asiáticos marcados: {state.asian} personas.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar aforo total del teatro y número de asiáticos en un congreso">
                  <Sketch
                    src={BUTACA_SRC}
                    x={424}
                    y={44}
                    w={44}
                    h={38}
                    fallback={<ButacaFallback x={424} y={44} />}
                  />
                  {/* Parte 1: Aforo */}
                  <text x={LEFT} y={36} fontSize={13} fontWeight={600} fill={cA} pointerEvents="none">
                    1. Aforo total: {nat(state.aforo)} (77 % → {es(current77, 1)} / meta 693)
                  </text>
                  <rect
                    x={LEFT}
                    y={58}
                    width={Math.max(0, xAforo(state.aforo) - LEFT)}
                    height={30}
                    rx={4}
                    fill={`${cA}22`}
                    stroke={cA}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  <line x1={xAforo(900)} y1={52} x2={xAforo(900)} y2={98} stroke={C.ink} strokeDasharray="4 3" strokeWidth={1.5} pointerEvents="none" />
                  {[700, 800, 900, 1000, 1100].map((v) => (
                    <g key={`af-${v}`} pointerEvents="none">
                      <line x1={xAforo(v)} y1={88} x2={xAforo(v)} y2={95} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xAforo(v)} y={110} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {nat(v)}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xAforo(state.aforo)}
                    y={73}
                    label="Aforo total del teatro"
                    color={cA}
                    step={((RIGHT - LEFT) / (AFORO_MAX - AFORO_MIN)) * AFORO_STEP}
                    onMove={(mx) => {
                      const raw = AFORO_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (AFORO_MAX - AFORO_MIN);
                      const snapped = Math.round(Math.max(AFORO_MIN, Math.min(AFORO_MAX, raw)) / AFORO_STEP) * AFORO_STEP;
                      setState((s) => ({ ...s, aforo: snapped, checked: false }));
                    }}
                  />

                  <line x1={32} y1={140} x2={448} y2={140} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Parte 2: Congreso */}
                  <text x={LEFT} y={170} fontSize={13} fontWeight={600} fill={cC} pointerEvents="none">
                    2. Asiáticos en el congreso: {state.asian} personas
                  </text>
                  <text x={LEFT} y={190} fontSize={12} fill={C.muted} pointerEvents="none">
                    Europeos 34 % (51) · Africanos 18 % · Americanos 32 %
                  </text>
                  <rect x={LEFT} y={214} width={RIGHT - LEFT} height={28} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={LEFT}
                    y={214}
                    width={Math.max(0, xAsian(state.asian) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${cC}36`}
                    stroke={cC}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  {[0, 9, 18, 27, 36, 45].map((v) => (
                    <g key={`as-${v}`} pointerEvents="none">
                      <line x1={xAsian(v)} y1={242} x2={xAsian(v)} y2={249} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xAsian(v)} y={266} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xAsian(state.asian)}
                    y={228}
                    label="Número de asiáticos"
                    color={cC}
                    step={((RIGHT - LEFT) / (ASIAN_MAX - ASIAN_MIN)) * ASIAN_STEP}
                    onMove={(mx) => {
                      const raw = ASIAN_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (ASIAN_MAX - ASIAN_MIN);
                      const snapped = Math.round(Math.max(ASIAN_MIN, Math.min(ASIAN_MAX, raw)) / ASIAN_STEP) * ASIAN_STEP;
                      setState((s) => ({ ...s, asian: snapped, checked: false }));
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
