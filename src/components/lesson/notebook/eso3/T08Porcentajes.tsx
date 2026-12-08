"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat, natTex } from "../naturales-1eso/shared";

const LIBRO_SRC = "/lesson/notebook/decimales-porcentajes-3eso/libro-abierto.png";

function LibroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 28},${y - 14} Q${x - 14},${y - 18} ${x},${y - 12} Q${x + 14},${y - 18} ${x + 28},${y - 14} V${y + 14} Q${x + 14},${y + 10} ${x},${y + 16} Q${x - 14},${y + 10} ${x - 28},${y + 14} Z`}
        fill="#fef9c3"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <line x1={x} y1={y - 12} x2={x} y2={y + 16} stroke={C.ink} strokeWidth={1.4} />
      <line x1={x - 20} y1={y - 4} x2={x - 7} y2={y - 4} stroke={C.muted} strokeWidth={1.2} />
      <line x1={x + 7} y1={y - 4} x2={x + 20} y2={y - 4} stroke={C.muted} strokeWidth={1.2} />
      <line x1={x - 20} y1={y + 3} x2={x - 7} y2={y + 3} stroke={C.muted} strokeWidth={1.2} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 440;
const HOTEL_MAX = 175;
const HOTEL_STEP = 5;
const CLUB_MAX = 600;
const CLUB_STEP = 8;

const xHotel = (rooms: number) => LEFT + (rooms / HOTEL_MAX) * (RIGHT - LEFT);
const xClub = (members: number) => LEFT + (members / CLUB_MAX) * (RIGHT - LEFT);

type State = { occupied: number; totalClub: number; checked: boolean };
const INITIAL: State = { occupied: 70, totalClub: 320, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    occupied: Math.round(num(s.occupied, INITIAL.occupied, 0, HOTEL_MAX) / HOTEL_STEP) * HOTEL_STEP,
    totalClub: Math.round(num(s.totalClub, INITIAL.totalClub, 0, CLUB_MAX) / CLUB_STEP) * CLUB_STEP,
    checked: s.checked === true,
  };
};

export function checkHotelAndClub(occupied: number, totalClub: number) {
  if (occupied !== 105) {
    return {
      ok: false,
      message: `En el hotel marcas ${es(occupied)} habitaciones. El 60 % de 175 es 175 · 0,60 = 105 habitaciones.`,
    };
  }
  if (totalClub !== 496) {
    return {
      ok: false,
      message: `Para el club marcas ${es(totalClub)} socios (su 25 % sería ${es(totalClub * 0.25, 2)}). Si 124 socios son el 25 %, el total es 124 : 0,25 = 496 socios.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el 60 % de 175 son 105 habitaciones, y 124 es el 25 % de 496 socios.",
  };
}

export default function T08Porcentajes() {
  const [state, setState] = useNotebookState("n3e-08", INITIAL, validate);
  const result = state.checked ? checkHotelAndClub(state.occupied, state.totalClub) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Porcentaje, fracción y decimal",
      beats: 3,
      tutor: {
        say: ["Un porcentaje es una fracción de denominador 100, también si es menor que 1 % o mayor que 100 %."],
        doubts: [
          {
            id: "decimal",
            label: "¿Cómo paso 1,5 % a decimal?",
            message: "Divide entre 100 moviendo la coma dos lugares a la izquierda: 1,5 % = 1,5 / 100 = 0,015.",
          },
        ],
      },
    },
    {
      title: "Tanto por ciento de una cantidad",
      beats: 2,
      tutor: {
        say: ["Expresa el porcentaje en forma decimal y multiplica directamente por la cantidad."],
        doubts: [
          {
            id: "mayor",
            label: "¿Puede salir mayor que el total?",
            message: "Sí: cuando el porcentaje supera el 100 % (como 230 %), el resultado es mayor que la cantidad de partida.",
          },
        ],
      },
    },
    {
      title: "Hallar el porcentaje o el total",
      beats: 3,
      tutor: {
        say: ["Divide la parte entre el total y multiplica por 100 para el %, o divide la parte entre el decimal para hallar el total."],
        doubts: [
          {
            id: "denominador",
            label: "¿Qué número va en el denominador?",
            message: "Siempre el total (el 100 %). La parte va en el numerador.",
          },
        ],
      },
    },
    {
      title: "Reto: hotel y club deportivo",
      done: solved,
      tutor: {
        say: ["Ajusta las habitaciones ocupadas (60 % de 175) y el total del club cuyo 25 % llega justo a 124."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Hotel: 175 · 0,60 = 105. Club: busca el total cuya cuarta parte (25 %) coincide con la marca de 124.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-08"
      title="Porcentajes"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const filledFirst = beat === 0 ? 20 : beat === 1 ? 5 : 100;
          const filledSecond = beat >= 2 ? 60 : 0;
          return (
            <>
              <PageHeading eyebrow="Explicar · partes de cada 100">Porcentaje, fracción y decimal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>porcentaje</strong> indica cuántas partes se toman de cada 100:
                  </p>
                  <Formula tex="x\,\% = \dfrac{x}{100}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="5\,\% = 0{,}05 \qquad 1{,}5\,\% = \dfrac{1{,}5}{100} = 0{,}015" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="160\,\% = \dfrac{160}{100} = 1{,}6" />
                    <Note tone="blue">Un porcentaje puede ser menor que 1 % (0,015) o superar el 100 % (1,6).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrículas de 100 casillas mostrando 20 %, 5 % y 160 %">
                    {Array.from({ length: 100 }, (_, i) => {
                      const col = i % 10;
                      const row = Math.floor(i / 10);
                      return (
                        <rect
                          key={i}
                          x={44 + col * 18}
                          y={56 + row * 18}
                          width={18}
                          height={18}
                          fill={i < filledFirst ? `${C.curve}42` : "#ffffff"}
                          stroke={C.ink}
                          strokeOpacity={0.3}
                          strokeWidth={0.9}
                        />
                      );
                    })}
                    <rect x={44} y={56} width={180} height={180} fill="none" stroke={C.ink} strokeWidth={1.8} />

                    {beat >= 2 && (
                      <g>
                        {Array.from({ length: 100 }, (_, i) => {
                          const col = i % 10;
                          const row = Math.floor(i / 10);
                          return (
                            <rect
                              key={i}
                              x={256 + col * 18}
                              y={56 + row * 18}
                              width={18}
                              height={18}
                              fill={i < filledSecond ? `${C.tangent}42` : "#ffffff"}
                              stroke={C.ink}
                              strokeOpacity={0.3}
                              strokeWidth={0.9}
                            />
                          );
                        })}
                        <rect x={256} y={56} width={180} height={180} fill="none" stroke={C.ink} strokeWidth={1.8} />
                      </g>
                    )}

                    <text x={240} y={272} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat === 0
                        ? "20 % = 20/100 = 0,20"
                        : beat === 1
                          ? "5 % = 0,05 (y 1,5 % = 0,015)"
                          : "160 % = 1 unidad + 60 centésimas = 1,6"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por el decimal">Tanto por ciento de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para calcular el <strong>x %</strong> de una cantidad <strong>C</strong>, multiplica por su forma decimal:
                  </p>
                  <Formula tex="x\,\%\text{ de }C = C \cdot \dfrac{x}{100}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`16\\,\\%\\text{ de }${natTex(5000)} = ${natTex(5000)} \\cdot 0{,}16 = 800`} />
                    <Formula tex={`230\\,\\%\\text{ de }${natTex(5200)} = ${natTex(5200)} \\cdot 2{,}3 = ${natTex(11960)}`} />
                    <Note tone="blue">Una comisión del 1,5 % sobre 100 500 € es 100 500 · 0,015 = 1 507,5 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 16 % de 5 000 y 230 % de 5 200">
                    <text x={44} y={66} fontSize={14} fill={C.ink}>
                      100 % = {nat(5000)}
                    </text>
                    <rect x={44} y={78} width={360} height={36} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={44} y={78} width={57.6} height={36} fill={`${C.curve}42`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={116} y={102} fontSize={14} fontWeight={600} fill={C.curve}>
                      16 % = 800
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={168} fontSize={14} fill={C.ink}>
                          100 % = {nat(5200)} → 230 % = {nat(11960)}
                        </text>
                        <rect x={44} y={182} width={150} height={36} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.5} />
                        <rect x={194} y={182} width={150} height={36} fill={`${C.tangent}2e`} stroke={C.tangent} strokeWidth={1.5} />
                        <rect x={344} y={182} width={45} height={36} fill={`${C.tangent}48`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={119} y={205} textAnchor="middle" fontSize={13} fill={C.ink}>
                          100 %
                        </text>
                        <text x={269} y={205} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          +100 %
                        </text>
                        <text x={366} y={205} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          +30 %
                        </text>
                        <text x={216} y={248} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          2,3 · {nat(5200)} = {nat(11960)}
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
              <PageHeading eyebrow="Explicar · porcentaje y total">Hallar el porcentaje o el total</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    ¿Qué porcentaje representa una parte <strong>a</strong> respecto de un total <strong>C</strong>?
                  </p>
                  <Formula tex="\text{porcentaje} = \dfrac{a}{C} \cdot 100" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      800 lectores de <em>El Quijote</em> entre {nat(5000)} personas:
                    </p>
                    <Formula tex={`\\dfrac{800}{${natTex(5000)}} \\cdot 100 = 16\\,\\%`} />
                    <Note tone="red">El total siempre va en el denominador (4 230 de 9 000 es 47 %, nunca al revés).</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si <strong>124 socios</strong> de baloncesto son el <strong>25 %</strong>, el total del club es:
                    </p>
                    <Formula tex="124 : 0{,}25 = 496\text{ socios}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Razón parte sobre total y cálculo del 100 % desde el 25 %">
                    <Sketch
                      src={LIBRO_SRC}
                      x={414}
                      y={58}
                      w={58}
                      h={42}
                      fallback={<LibroFallback x={414} y={58} />}
                    />
                    <text x={44} y={84} fontSize={14} fill={C.curve}>
                      800 de {nat(5000)} personas → 16 %
                    </text>
                    <rect x={44} y={96} width={320} height={32} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={44} y={96} width={51.2} height={32} fill={`${C.curve}42`} stroke={C.curve} strokeWidth={1.8} />
                    {beat >= 1 && (
                      <text x={204} y={148} textAnchor="middle" fontSize={13} fill={INK.red}>
                        Total ({nat(5000)}) en el denominador
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={44} y={200} fontSize={14} fill={C.tangent}>
                          25 % = 124 socios → 100 % = 496 socios
                        </text>
                        {[0, 1, 2, 3].map((i) => (
                          <g key={i}>
                            <rect
                              x={44 + i * 94}
                              y={214}
                              width={94}
                              height={36}
                              fill={i === 0 ? `${C.tangent}42` : `${C.tangent}18`}
                              stroke={C.tangent}
                              strokeWidth={1.6}
                            />
                            <text x={91 + i * 94} y={237} textAnchor="middle" fontSize={13} fill={C.ink}>
                              124
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const clubQuarter = state.totalClub * 0.25;
        const colH = solved ? C.tangent : C.curve;
        const colC = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Hotel y club deportivo</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. En un hotel de <strong>175 habitaciones</strong> están ocupadas el <strong>60 %</strong>. Ajusta cuántas habitaciones son.
                </p>
                <p>
                  2. En un club hay <strong>124 socios</strong> en baloncesto, que son el <strong>25 %</strong> del total. Arrastra el total hasta que su tramo del 25 % coincida con 124.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: 60 % de 175 habitaciones y total cuyo 25 % es 124">
                  {/* Barra 1: Hotel 175 habitaciones */}
                  <g>
                    <text x={LEFT} y={52} fontSize={13} fill={C.ink} pointerEvents="none">
                      1. Hotel (175 hab. · ocupa 60 %)
                    </text>
                    {[0, 50, 100, 150, 175].map((r) => (
                      <g key={r} pointerEvents="none">
                        <line x1={xHotel(r)} y1={66} x2={xHotel(r)} y2={114} stroke="#e3e5f3" strokeWidth={1.2} />
                        <text x={xHotel(r)} y={130} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {r}
                        </text>
                      </g>
                    ))}
                    <rect x={LEFT} y={76} width={RIGHT - LEFT} height={26} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={76}
                      width={Math.max(0, xHotel(state.occupied) - LEFT)}
                      height={26}
                      rx={4}
                      fill={`${colH}38`}
                      stroke={colH}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xHotel(state.occupied)} y={66} textAnchor="middle" fontSize={13} fill={colH} pointerEvents="none">
                      {es(state.occupied)} hab.
                    </text>
                    <DraggablePoint
                      x={xHotel(state.occupied)}
                      y={89}
                      label="Habitaciones ocupadas"
                      color={colH}
                      step={(RIGHT - LEFT) / (HOTEL_MAX / HOTEL_STEP)}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          occupied: Math.max(0, Math.min(HOTEL_MAX, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * HOTEL_MAX) / HOTEL_STEP) * HOTEL_STEP)),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Barra 2: Club deportivo */}
                  <g>
                    <text x={LEFT} y={178} fontSize={13} fill={C.ink} pointerEvents="none">
                      2. Club (25 % debe llegar a 124 socios)
                    </text>
                    {[0, 200, 400, 600].map((m) => (
                      <g key={m} pointerEvents="none">
                        <line x1={xClub(m)} y1={194} x2={xClub(m)} y2={250} stroke="#e3e5f3" strokeWidth={1.2} />
                        <text x={xClub(m)} y={268} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {m}
                        </text>
                      </g>
                    ))}
                    <line x1={xClub(124)} y1={190} x2={xClub(124)} y2={252} stroke={C.curve} strokeWidth={2} strokeDasharray="4 3" pointerEvents="none" />
                    <text x={xClub(124)} y={284} textAnchor="middle" fontSize={12} fill={C.curve} pointerEvents="none">
                      meta 25 % = 124
                    </text>
                    <rect
                      x={LEFT}
                      y={204}
                      width={Math.max(0, xClub(state.totalClub) - LEFT)}
                      height={26}
                      rx={4}
                      fill={`${colC}1f`}
                      stroke={colC}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <rect
                      x={LEFT}
                      y={204}
                      width={Math.max(0, xClub(clubQuarter) - LEFT)}
                      height={26}
                      rx={4}
                      fill={`${C.curve}40`}
                      stroke={C.curve}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xClub(state.totalClub)} y={194} textAnchor="middle" fontSize={13} fill={colC} pointerEvents="none">
                      Total: {es(state.totalClub)}
                    </text>
                    <text x={xClub(clubQuarter)} y={248} textAnchor="middle" fontSize={12} fill={C.curve} pointerEvents="none">
                      25 % → {es(clubQuarter, 2)}
                    </text>
                    <DraggablePoint
                      x={xClub(state.totalClub)}
                      y={217}
                      label="Total de socios del club"
                      color={colC}
                      step={(RIGHT - LEFT) / (CLUB_MAX / CLUB_STEP)}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          totalClub: Math.max(0, Math.min(CLUB_MAX, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * CLUB_MAX) / CLUB_STEP) * CLUB_STEP)),
                          checked: false,
                        }))
                      }
                    />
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
