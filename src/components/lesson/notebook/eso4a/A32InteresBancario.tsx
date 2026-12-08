"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation, texRelation } from "../format";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const HUCHA_SRC = "/lesson/notebook/aritmeticos-2-4esoa/hucha-monedas.png";
const CALENDARIO_SRC = "/lesson/notebook/aritmeticos-2-4esoa/calendario-meses.png";

function HuchaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={20} ry={14} fill="#fef3c7" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 6} y={y - 14} width={12} height={3} rx={1.5} fill={C.ink} />
      <circle cx={x + 12} cy={y - 2} r={2} fill={C.ink} />
    </g>
  );
}

function CalendarioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 18} y={y - 16} width={36} height={32} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 18} y={y - 16} width={36} height={9} rx={3} fill="#fecaca" stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 9} y1={y - 20} x2={x - 9} y2={y - 13} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x + 9} y1={y - 20} x2={x + 9} y2={y - 13} stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 428;

// Reto 1: Préstamo 3 000 € al 8 % durante 2 años -> I = 480 €
const LOAN_MIN = 0;
const LOAN_MAX = 800;
const LOAN_STEP = 40;
const xLoan = (v: number) => LEFT + ((v - LOAN_MIN) / (LOAN_MAX - LOAN_MIN)) * (RIGHT - LEFT);

// Reto 2: 6 000 € al 4 % anual -> 240 €/año = 20 €/mes -> para 100 € hacen falta 5 meses
const MONTH_MIN = 1;
const MONTH_MAX = 12;
const xMonth = (m: number) => LEFT + ((m - MONTH_MIN) / (MONTH_MAX - MONTH_MIN)) * (RIGHT - LEFT);

type State = { loanInterest: number; months: number; checked: boolean };
const INITIAL: State = { loanInterest: 240, months: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    loanInterest: Math.round(num(s.loanInterest, INITIAL.loanInterest, LOAN_MIN, LOAN_MAX) / LOAN_STEP) * LOAN_STEP,
    months: Math.round(num(s.months, INITIAL.months, MONTH_MIN, MONTH_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Préstamo de 3 000 € al 8 % anual en 2 años -> I = (3 000 · 8 · 2) / 100 = 480 €.
 * 2) Meses necesarios para que 6 000 € al 4 % anual produzcan 100 € -> 240 €/año (20 €/mes) -> 5 meses.
 */
export function checkInteres(loanInterest: number, months: number) {
  if (loanInterest !== 480) {
    return {
      ok: false,
      message: `Has marcado ${loanInterest} € de interés por el préstamo. Aplica la fórmula: (3 000 · 8 · 2) : 100 = 480 €.`,
    };
  }
  const produced = 20 * months;
  if (months !== 5) {
    return {
      ok: false,
      message: `El préstamo ya está bien (480 €). En el segundo caso, en ${months} meses 6 000 € al 4 % producen ${produced} € (20 € cada mes); para 100 € hacen falta 5 meses.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el préstamo genera 480 € de interés y 6 000 € al 4 % tardan 5 meses en producir 100 €.",
  };
}

export default function A32InteresBancario() {
  const [state, setState] = useNotebookState("n4a-32", INITIAL, validate);
  const result = state.checked ? checkInteres(state.loanInterest, state.months) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El interés simple: capital, rédito y tiempo",
      beats: 3,
      tutor: {
        say: ["El interés es directamente proporcional al capital y al tiempo: si duplicas cualquiera de los dos, el interés se duplica."],
        doubts: [
          {
            id: "que-es-redito",
            label: "¿Qué significa un rédito del 4 % anual?",
            message: "Que por cada 100 € depositados durante 1 año completo se obtienen 4 € de beneficio.",
          },
        ],
      },
    },
    {
      title: "Cuando el tiempo está en meses",
      beats: 3,
      tutor: {
        say: ["La fórmula usa el tiempo en años: si te dan meses, sustituye t por meses/12."],
        doubts: [
          {
            id: "por-que-12",
            label: "¿Puedo dividir el interés anual entre 12?",
            message: "Sí: 40 000 · 3,25 / 100 = 1 300 € al año; cada mes aporta 1 300 : 12 ≈ 108,33 €, y 5 meses ≈ 541,67 €.",
          },
        ],
      },
    },
    {
      title: "Retirar los intereses cada año",
      beats: 3,
      tutor: {
        say: ["Si los intereses se retiran cada año, el capital inicial no crece y todos los años producen exactamente lo mismo."],
        doubts: [
          {
            id: "prestamo",
            label: "¿Funciona igual en un préstamo?",
            message: "Sí: la misma fórmula calcula lo que pagas de más por el dinero prestado.",
          },
        ],
      },
    },
    {
      title: "Reto: préstamo y plazo en meses",
      done: solved,
      tutor: {
        say: ["Calcula el interés del préstamo y ajusta los meses hasta alcanzar 100 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Préstamo: 3 000 · 8 · 2 / 100 = 480 €. Ahorro: 6 000 · 4 / 100 = 240 € al año (20 €/mes), luego 100 : 20 = 5 meses.",
          },
        ],
      },
    },
  ];

  const loanOk = state.loanInterest === 480;
  const monthOk = state.months === 5;
  const monthInterest = 20 * state.months;

  return (
    <Notebook
      lessonId="n4a-32"
      title="Interés bancario"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · proporcionalidad compuesta">El interés simple: capital, rédito y tiempo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>interés</strong> es proporcional al capital <em>C</em> y al tiempo <em>t</em> en años, según el <strong>rédito anual</strong> <em>r</em> (%):
                    </p>
                    <Formula tex="I = \dfrac{C \cdot r \cdot t}{100}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo: 750 € al 4 % anual durante 3 años:</p>
                    <Formula tex="1\text{ año: }\dfrac{750 \cdot 4}{100} = 30\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="3\text{ años: }\dfrac{750 \cdot 4 \cdot 3}{100} = 90\,\text{€}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Interés acumulado de 750 € al 4 % durante 3 años">
                    <Sketch
                      src={HUCHA_SRC}
                      x={408}
                      y={60}
                      w={56}
                      h={44}
                      fallback={<HuchaFallback x={408} y={60} />}
                    />
                    <text x={44} y={56} fontSize={13} fill={C.muted}>
                      Capital fijo: 750 € al 4 % anual
                    </text>
                    <rect x={44} y={76} width={220} height={36} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={154} y={99} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      C = 750 €
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={154} fontSize={13} fill={C.tangent}>
                          Interés generado cada año:
                        </text>
                        <rect x={44} y={168} width={90} height={38} fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={89} y={192} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          Año 1: 30 €
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={134} y={168} width={90} height={38} fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={179} y={192} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          Año 2: 30 €
                        </text>
                        <rect x={224} y={168} width={90} height={38} fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={269} y={192} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          Año 3: 30 €
                        </text>
                        <text x={179} y={240} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          Total en 3 años = 90 €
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
          const val5m = (40000 * 3.25 * (5 / 12)) / 100;
          return (
            <>
              <PageHeading eyebrow="Explicar · t = meses / 12">Cuando el tiempo está en meses</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Calculamos el interés de <strong>40 000 €</strong> al <strong>3,25 %</strong> anual en <strong>5 meses</strong>.
                    </p>
                    <Formula tex="1\text{ año: }\dfrac{40\,000 \cdot 3{,}25 \cdot 1}{100} = 1\,300\,\text{€}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`5\text{ meses: }\dfrac{40\,000 \cdot 3{,}25 \cdot \frac{5}{12}}{100} ${texRelation(val5m, 2)}\,\text{€}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Nunca pongas t = 5</span> si son meses: t = 5 serían 5 años (6 500 €), doce veces más.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="12 meses del año repartiendo 1 300 € y destacando 5 meses">
                    <Sketch
                      src={CALENDARIO_SRC}
                      x={414}
                      y={58}
                      w={44}
                      h={42}
                      fallback={<CalendarioFallback x={414} y={58} />}
                    />
                    <text x={44} y={54} fontSize={13} fill={C.muted}>
                      1 año (12 meses) = 1 300 €
                    </text>
                    {Array.from({ length: 12 }, (_, i) => {
                      const active = beat >= 1 && i < 5;
                      return (
                        <g key={i}>
                          <rect
                            x={44 + i * 31}
                            y={80}
                            width={31}
                            height={44}
                            fill={active ? `${C.point}38` : "#ffffff"}
                            stroke={C.ink}
                            strokeWidth={1.3}
                          />
                          <text x={59.5 + i * 31} y={107} textAnchor="middle" fontSize={11} fill={active ? C.point : C.muted}>
                            {i + 1}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <text x={121} y={156} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          5 meses {plainRelation(val5m, 2)} €
                        </text>
                        <text x={230} y={178} textAnchor="middle" fontSize={12} fill={C.muted}>
                          (1 mes: 1 300 : 12 {plainRelation(1300 / 12, 2)} €)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={208} width={372} height={54} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={230} y={232} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          Error típico: usar t = 5 años → 6 500 €
                        </text>
                        <text x={230} y={251} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Divide siempre los meses entre 12 para pasar a años.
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
              <PageHeading eyebrow="Explicar · beneficios constantes">Retirar los intereses cada año</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Jorge deposita <strong>24 000 €</strong> durante 5 años al <strong>6 %</strong> anual y cobra el beneficio cada año:
                    </p>
                    <Formula tex="\text{Cada año: }\dfrac{24\,000 \cdot 6}{100} = 1\,440\,\text{€}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="5\text{ años: }5 \cdot 1\,440 = 7\,200\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Como retira el interés cada año, el capital sigue siendo siempre 24 000 €.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco años cobrando 1 440 € cada año hasta sumar 7 200 €">
                    <text x={44} y={46} fontSize={13} fill={C.muted}>
                      Capital constante: 24 000 € (6 % anual)
                    </text>
                    {[1, 2, 3, 4, 5].map((yr, idx) => {
                      const show = yr === 1 || beat >= 1;
                      return show ? (
                        <g key={yr}>
                          <rect
                            x={44 + idx * 78}
                            y={80}
                            width={68}
                            height={54}
                            rx={6}
                            fill={`${C.tangent}30`}
                            stroke={C.tangent}
                            strokeWidth={1.6}
                          />
                          <text x={78 + idx * 78} y={102} textAnchor="middle" fontSize={11} fill={C.muted}>
                            Año {yr}
                          </text>
                          <text x={78 + idx * 78} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                            1 440 €
                          </text>
                        </g>
                      ) : null;
                    })}

                    {beat >= 1 && (
                      <text x={236} y={176} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        Beneficio total = 5 · 1 440 = 7 200 €
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={208} width={384} height={54} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.4} />
                        <text x={236} y={231} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          Igual para préstamos: 3 000 € al 8 % en 2 años
                        </text>
                        <text x={236} y={250} textAnchor="middle" fontSize={13} fill={C.ink}>
                          I = (3 000 · 8 · 2) : 100 = 480 €
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cL = loanOk ? C.tangent : C.curve;
        const cM = monthOk ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Préstamo y plazo en meses</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Ajusta el interés que se paga por un préstamo de <strong>3 000 €</strong> al <strong>8 %</strong> anual devuelto a los <strong>2 años</strong>.
                  <br />
                  2. Un depósito de <strong>6 000 €</strong> al <strong>4 %</strong> anual rinde <strong>240 €</strong> al año. Ajusta cuántos <strong>meses</strong> necesita para producir <strong>100 €</strong>.
                </p>
                <Note tone="blue">
                  Interés del préstamo: {state.loanInterest} €.
                  <br />
                  Plazo marcado: {state.months} {state.months === 1 ? "mes" : "meses"} ({monthInterest} € generados).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar interés de un préstamo y meses para alcanzar 100 €">
                  <Sketch
                    src={HUCHA_SRC}
                    x={424}
                    y={286}
                    w={46}
                    h={36}
                    fallback={<HuchaFallback x={424} y={286} />}
                  />
                  {/* Parte 1: Préstamo */}
                  <text x={LEFT} y={36} fontSize={13} fontWeight={600} fill={cL} pointerEvents="none">
                    1. Préstamo (3 000 € al 8 %, 2 años): {state.loanInterest} €
                  </text>
                  <rect x={LEFT} y={58} width={RIGHT - LEFT} height={28} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={LEFT}
                    y={58}
                    width={Math.max(0, xLoan(state.loanInterest) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${cL}36`}
                    stroke={cL}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  {[0, 160, 320, 480, 640, 800].map((v) => (
                    <g key={`ln-${v}`} pointerEvents="none">
                      <line x1={xLoan(v)} y1={86} x2={xLoan(v)} y2={93} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xLoan(v)} y={110} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v} €
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xLoan(state.loanInterest)}
                    y={72}
                    label="Interés del préstamo"
                    color={cL}
                    step={((RIGHT - LEFT) / (LOAN_MAX - LOAN_MIN)) * LOAN_STEP}
                    onMove={(mx) => {
                      const raw = LOAN_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (LOAN_MAX - LOAN_MIN);
                      const snapped = Math.round(Math.max(LOAN_MIN, Math.min(LOAN_MAX, raw)) / LOAN_STEP) * LOAN_STEP;
                      setState((s) => ({ ...s, loanInterest: snapped, checked: false }));
                    }}
                  />

                  <line x1={32} y1={142} x2={448} y2={142} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Parte 2: Meses */}
                  <text x={LEFT} y={172} fontSize={13} fontWeight={600} fill={cM} pointerEvents="none">
                    2. Meses al 4 % (240 €/año): {state.months} {state.months === 1 ? "mes" : "meses"} → {nat(monthInterest)} €
                  </text>
                  <rect x={LEFT} y={196} width={RIGHT - LEFT} height={28} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={LEFT}
                    y={196}
                    width={Math.max(0, xMonth(state.months) - LEFT)}
                    height={28}
                    rx={4}
                    fill={`${cM}36`}
                    stroke={cM}
                    strokeWidth={1.7}
                    pointerEvents="none"
                  />
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <g key={`mo-${m}`} pointerEvents="none">
                      <line x1={xMonth(m)} y1={224} x2={xMonth(m)} y2={231} stroke={C.ink} strokeWidth={1.2} />
                      <text x={xMonth(m)} y={248} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {m}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xMonth(state.months)}
                    y={210}
                    label="Meses de depósito"
                    color={cM}
                    step={(RIGHT - LEFT) / (MONTH_MAX - MONTH_MIN)}
                    onMove={(mx) => {
                      const raw = MONTH_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (MONTH_MAX - MONTH_MIN);
                      const snapped = Math.round(Math.max(MONTH_MIN, Math.min(MONTH_MAX, raw)));
                      setState((s) => ({ ...s, months: snapped, checked: false }));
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
