"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat, natTex } from "../naturales-1eso/shared";

const BROCHA_SRC = "/lesson/notebook/enteros-racionales-2-4esoa/brocha-pintura.png";
const PELOTA_SRC = "/lesson/notebook/enteros-racionales-2-4esoa/pelota-rebote.png";

function BrochaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 10} y={y - 22} width={20} height={14} rx={2} fill="#f5d85a" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 10} y={y - 8} width={20} height={6} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x - 4},${y - 2} h8 v20 a4,4 0 0 1 -8,0 z`} fill={INK.red} fillOpacity={0.75} stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

function PelotaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={14} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x - 10},${y - 8} Q${x},${y} ${x - 10},${y + 8}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x + 10},${y - 8} Q${x},${y} ${x + 10},${y + 8}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

/**
 * Reto: poste pintado: 3/8 de blanco (b = 3), 3/5 del resto de azul (a = 6, es decir 3/8 más),
 * y el resto rojo (2/8 = 1/4) mide 1,25 m -> longitud total del poste = 5 m.
 */
const LEFT = 56;
const RIGHT = 440;
const MAX_E = 8;
const xEighth = (k: number) => LEFT + (k / MAX_E) * (RIGHT - LEFT);
const STEP_E_PX = (RIGHT - LEFT) / MAX_E;

const MAX_LEN = 8;
const STEP_LEN = 0.5;
const xLen = (m: number) => LEFT + (m / MAX_LEN) * (RIGHT - LEFT);
const STEP_LEN_PX = (RIGHT - LEFT) / (MAX_LEN / STEP_LEN);

type State = { b: number; a: number; total: number; checked: boolean };
const INITIAL: State = { b: 2, a: 4, total: 3, checked: false };

const clampE = (v: unknown, fb: number) => Math.round(num(v, fb, 0, MAX_E));
const snapLen = (v: unknown, fb: number) =>
  Math.round(num(v, fb, 1, MAX_LEN) / STEP_LEN) * STEP_LEN;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = clampE(s.b, INITIAL.b);
  const a = Math.max(b, clampE(s.a, INITIAL.a));
  return {
    b,
    a,
    total: snapLen(s.total, INITIAL.total),
    checked: s.checked === true,
  };
};

/** Comprueba los tramos blanco (3/8), azul (3/5 de 5/8 = 3/8 → fin 6/8) y total = 5 m. */
export function checkPostePintado(b: number, a: number, total: number) {
  if (b !== 3) {
    return {
      ok: false,
      message: `El tramo blanco ocupa ${b}/8 del poste; el enunciado dice 3/8.`,
    };
  }
  const blue = a - b;
  if (blue !== 3) {
    return {
      ok: false,
      message:
        blue === 5
          ? "Has puesto todo lo restante en azul. Tras 3/8 blancos quedan 5/8, y azul es 3/5 de esos 5/8 (= 3/8), así que A acaba en 6/8."
          : `Tras 3/8 blancos quedan 5/8. El tramo azul es 3/5 de 5/8 = 3/8, así que debe acabar en 3/8 + 3/8 = 6/8 (no en ${a}/8).`,
    };
  }
  if (Math.abs(total - 5) > 1e-9) {
    return {
      ok: false,
      message: `Marcas un poste de ${es(total)} m. Como la parte roja es 2/8 = 1/4 del poste y mide 1,25 m, el poste mide 4 · 1,25 = 5 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 3/8 blanco, 3/8 azul y 1/4 rojo (1,25 m) completan un poste de 5 m.",
  };
}

export default function A08ProblemasFracciones() {
  const [state, setState] = useNotebookState("n4a-08", INITIAL, validate);
  const result = state.checked ? checkPostePintado(state.b, state.a, state.total) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "¿De qué es cada fracción?",
      beats: 3,
      tutor: {
        say: ["Antes de sumar o restar, comprueba si la fracción es del total o de lo que quedaba tras el paso anterior."],
        doubts: [
          {
            id: "fruta",
            label: "¿Por qué por la tarde es 1/5 y no 1/2?",
            message: "Porque es la mitad de lo que quedaba (2/5), y 1/2 · 2/5 = 1/5 del total.",
          },
        ],
      },
    },
    {
      title: "Cadenas largas y el total final",
      beats: 3,
      tutor: {
        say: ["Expresa cada tramo como fracción del total hasta identificar qué fracción corresponde al dato en euros o metros."],
        doubts: [
          {
            id: "reparto",
            label: "¿Cómo sale 1/35 para D en el reparto?",
            message: "A y B toman 19/21; quedan 2/21. C recibe 7/10 de 2/21 = 1/15. A D le queda 2/21 − 1/15 = 1/35.",
          },
        ],
      },
    },
    {
      title: "Fracciones repetidas: potencias",
      beats: 3,
      tutor: {
        say: ["Cuando en cada paso se pierde la misma fracción, se conserva una fracción fija y tras n pasos aparece una potencia."],
        doubts: [
          {
            id: "conserva",
            label: "¿Por qué elevamos 3/5 y no 2/5?",
            message: "Porque 2/5 es lo que pierde en cada bote; la altura que conserva es 1 − 2/5 = 3/5.",
          },
        ],
      },
    },
    {
      title: "Reto: el poste pintado",
      done: solved,
      tutor: {
        say: ["Marca primero los 3/8 blancos (B) y los 3/5 del resto azules (A); deduce luego la altura total L sabiendo que lo rojo mide 1,25 m."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "B = 3/8. Quedan 5/8; azul = 3/5 · 5/8 = 3/8, así que A = 6/8. Lo rojo es 2/8 = 1/4 = 1,25 m → poste = 5 m.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-08"
      title="Problemas con fracciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · del total frente al resto">¿De qué cantidad es cada fracción?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una fracción se refiere a <strong>«lo que quedaba»</strong>, se multiplica por esa fracción restante para expresarla sobre el total.
                  </p>
                  <Formula tex="\text{Mañana: }\dfrac{3}{5} \;\longrightarrow\; \text{queda } 1 - \dfrac{3}{5} = \dfrac{2}{5}" />
                  <Reveal at={1} beat={beat}>
                    <p>Por la tarde se vende la mitad de lo que quedaba:</p>
                    <Formula tex="\text{Tarde: }\dfrac{1}{2} \cdot \dfrac{2}{5} = \dfrac{1}{5} \;\longrightarrow\; \text{sin vender: }\dfrac{1}{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Con 750 kg iniciales, se venden 4/5 · 750 = <strong>600 kg</strong>. La tarde es 1/5 del total, nunca 1/2 del total.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fruta vendida: tres quintos por la mañana, un quinto por la tarde y un quinto sin vender">
                    <text x={44} y={40} fontSize={14} fontWeight={600} fill={C.ink}>
                      750 kg repartidos en quintos (cada quinto = 150 kg)
                    </text>
                    {[0, 1, 2, 3, 4].map((i) => {
                      const morning = i < 3;
                      const afternoon = beat >= 1 && i === 3;
                      const left = beat >= 1 && i === 4;
                      const fill = morning ? `${C.curve}42` : afternoon ? `${C.secant}45` : left ? `${C.tangent}38` : "#ffffff";
                      const stroke = morning ? C.curve : afternoon ? C.secant : left ? C.tangent : C.ink;
                      return (
                        <g key={i}>
                          <rect x={44 + i * 78} y={66} width={78} height={58} fill={fill} stroke={stroke} strokeWidth={1.7} />
                          <text x={83 + i * 78} y={100} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                            150 kg
                          </text>
                        </g>
                      );
                    })}
                    <text x={161} y={148} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Mañana: 3/5 (450 kg)
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={317} y={148} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          Tarde: 1/5
                        </text>
                        <text x={395} y={148} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          Queda: 1/5
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={188} width={390} height={68} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={239} y={216} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          Vendidos en total: 3/5 + 1/5 = 4/5 de 750 = 600 kg
                        </text>
                        <text x={239} y={240} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Sin vender: 1/5 = 150 kg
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
              <PageHeading eyebrow="Explicar · cadenas largas">Del último resto al total</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Jardinero: día 1 hace <strong>1/3</strong>; día 2 hace <strong>3/4 del resto</strong> (3/4 · 2/3 = <strong>1/2</strong>); día 3 acaba con <strong>1/6</strong>.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Poste: 3/8 blanco, 3/5 del resto azul (= 3/8) y lo rojo (1/4) mide 1,25 m:</p>
                    <Formula tex="\text{Total} = 4 \cdot 1{,}25 = 5\text{ m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Reparto en cadena: A y B toman 19/21, C toma 7/10 de 2/21 (= 1/15) y D recibe 1/35 (= 390 €):</p>
                    <Formula tex={`\\text{Total} = 35 \\cdot 390 = ${natTex(13650)}\\text{ €}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jardinero en tres días, poste pintado de 5 m y reparto en cadena">
                    <text x={44} y={36} fontSize={13} fontWeight={600} fill={C.ink}>
                      Jardinero: 1/3 + 1/2 + 1/6 = 1 (el 2.º día trabaja más)
                    </text>
                    <rect x={44} y={48} width={130} height={32} fill={`${C.curve}36`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={109} y={69} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>1/3</text>
                    <rect x={174} y={48} width={195} height={32} fill={`${C.tangent}40`} stroke={C.tangent} strokeWidth={1.7} />
                    <text x={271} y={69} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>1/2 (máx.)</text>
                    <rect x={369} y={48} width={65} height={32} fill={`${C.point}30`} stroke={C.point} strokeWidth={1.5} />
                    <text x={401} y={69} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>1/6</text>

                    {beat >= 1 && (
                      <g>
                        <Sketch
                          src={BROCHA_SRC}
                          x={64}
                          y={144}
                          w={36}
                          h={46}
                          fallback={<BrochaFallback x={64} y={144} />}
                        />
                        <text x={96} y={122} fontSize={13} fontWeight={600} fill={C.ink}>
                          Poste (5 m): 3/8 blanco + 3/8 azul + 1/4 rojo (1,25 m)
                        </text>
                        <rect x={96} y={134} width={126} height={34} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
                        <text x={159} y={156} textAnchor="middle" fontSize={13} fill={C.ink}>3/8 blanco</text>
                        <rect x={222} y={134} width={126} height={34} fill={`${C.curve}42`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={285} y={156} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>3/8 azul</text>
                        <rect x={348} y={134} width={84} height={34} fill={`${INK.red}42`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={390} y={156} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>1,25 m</text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={208} width={390} height={68} rx={8} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.5} />
                        <text x={239} y={236} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          D = 2/21 − (7/10)·(2/21) = 2/21 − 1/15 = 1/35
                        </text>
                        <text x={239} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          1/35 son 390 € → Total = {nat(13650)} €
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
          const hs = [1, 3 / 5, 9 / 25, 27 / 125, 81 / 625];
          const labels = ["h₀", "3/5", "9/25", "27/125", "81/625"];
          const baseY = 260;
          const maxH = 190;
          return (
            <>
              <PageHeading eyebrow="Explicar · potencias en cadena">Fracciones repetidas: potencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una pelota pierde en cada bote <strong>2/5</strong> de la altura anterior, luego <strong>conserva 3/5</strong> en cada bote.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada bote multiplica por 3/5; tras n botes aparece una potencia:</p>
                    <Formula tex="h_n = h_0 \cdot \left(\dfrac{3}{5}\right)^n" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Después de 4 botes alcanza:</p>
                    <Formula tex="\left(\dfrac{3}{5}\right)^4 = \dfrac{3^4}{5^4} = \dfrac{81}{625}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rebotes sucesivos conservando tres quintos hasta llegar a 81/625 en el cuarto bote">
                    <line x1={38} y1={baseY} x2={446} y2={baseY} stroke={C.ink} strokeWidth={1.8} />
                    <Sketch
                      src={PELOTA_SRC}
                      x={74}
                      y={baseY - maxH - 18}
                      w={30}
                      h={30}
                      fallback={<PelotaFallback x={74} y={baseY - maxH - 18} />}
                    />
                    {hs.map((h, i) => {
                      const x = 74 + i * 86;
                      const topY = baseY - h * maxH;
                      const showBounce = i === 0 || (i === 1 && beat >= 0) || (i <= 3 && beat >= 1) || beat >= 2;
                      return (
                        <g key={i} opacity={showBounce ? 1 : 0.15}>
                          <line x1={x} y1={baseY} x2={x} y2={topY} stroke={i === 4 ? C.tangent : C.curve} strokeWidth={2.5} strokeDasharray={i === 0 ? "4 3" : undefined} />
                          <circle cx={x} cy={topY} r={5} fill={i === 4 ? C.tangent : C.curve} />
                          <text x={x} y={topY - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={i === 4 ? C.tangent : C.curve}>
                            {labels[i]}
                          </text>
                          <text x={x} y={baseY + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {i === 0 ? "Inicio" : `Bote ${i}`}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <text x={240} y={304} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        Tras 4 botes: (3/5)⁴ = 81/625 de la altura inicial
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const xB = xEighth(state.b);
        const xA = xEighth(state.a);
        const xT = xLen(state.total);
        const colB = solved ? C.tangent : C.ink;
        const colA = solved ? C.tangent : C.curve;
        const colT = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El poste pintado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los <strong>3/8</strong> de un poste están pintados de blanco, los <strong>3/5 del resto</strong> de azul, y el tramo rojo mide <strong>1,25 m</strong>.
                </p>
                <p>
                  1. Arrastra <strong>B</strong> hasta el fin del blanco y <strong>A</strong> hasta el fin del azul (en octavos).
                  <br />
                  2. Arrastra <strong>L</strong> hasta la longitud total del poste.
                </p>
                <Note tone="blue">
                  Blanco: {state.b}/8 · Azul: {state.a - state.b}/8 · Rojo: {8 - state.a}/8 · Poste L = {es(state.total)} m.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir las fracciones blanco, azul, rojo y la longitud total del poste">
                  <g pointerEvents="none">
                    <text x={LEFT} y={40} fontSize={13} fontWeight={600} fill={C.ink}>
                      1. Tramos del poste (en octavos):
                    </text>
                    {Array.from({ length: MAX_E + 1 }, (_, k) => (
                      <g key={`e${k}`}>
                        <line x1={xEighth(k)} y1={52} x2={xEighth(k)} y2={132} stroke="#dbe2f0" strokeWidth={k % 4 === 0 ? 1.4 : 0.8} />
                        <text x={xEighth(k)} y={148} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {k}/8
                        </text>
                      </g>
                    ))}
                    <rect x={LEFT} y={76} width={Math.max(0, xB - LEFT)} height={32} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={xB} y={76} width={Math.max(0, xA - xB)} height={32} fill={`${C.curve}42`} stroke={C.curve} strokeWidth={1.6} />
                    <rect x={xA} y={76} width={Math.max(0, RIGHT - xA)} height={32} fill={`${INK.red}42`} stroke={INK.red} strokeWidth={1.6} />
                    <text x={xB} y={64} textAnchor="middle" fontSize={12} fontWeight={600} fill={colB}>
                      B ({state.b}/8)
                    </text>
                    <text x={xA} y={128} textAnchor="middle" fontSize={12} fontWeight={600} fill={colA}>
                      A ({state.a}/8)
                    </text>
                  </g>

                  <DraggablePoint
                    x={xB}
                    y={76}
                    label="Fin del tramo blanco B"
                    color={colB}
                    step={STEP_E_PX}
                    onMove={(mx) => {
                      const nextB = clampE(((mx - LEFT) / (RIGHT - LEFT)) * MAX_E, state.b);
                      setState((s) => ({ ...s, b: nextB, a: Math.max(s.a, nextB), checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={xA}
                    y={108}
                    label="Fin del tramo azul A"
                    color={colA}
                    step={STEP_E_PX}
                    onMove={(mx) => {
                      const rawA = clampE(((mx - LEFT) / (RIGHT - LEFT)) * MAX_E, state.a);
                      setState((s) => ({ ...s, a: Math.max(s.b, rawA), checked: false }));
                    }}
                  />

                  <g pointerEvents="none">
                    <text x={LEFT} y={192} fontSize={13} fontWeight={600} fill={C.ink}>
                      2. Longitud total del poste L (en metros):
                    </text>
                    <line x1={LEFT - 10} y1={266} x2={RIGHT + 10} y2={266} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: MAX_LEN * 2 + 1 }, (_, k) => {
                      const m = k * STEP_LEN;
                      const px = xLen(m);
                      const major = k % 2 === 0;
                      return (
                        <g key={`m${m}`}>
                          <line x1={px} y1={206} x2={px} y2={266} stroke="#dbe2f0" strokeWidth={major ? 1.3 : 0.7} />
                          <line x1={px} y1={266 - (major ? 7 : 4)} x2={px} y2={266 + (major ? 7 : 4)} stroke={C.ink} strokeWidth={major ? 1.5 : 0.9} />
                          {major && (
                            <text x={px} y={290} textAnchor="middle" fontSize={12} fill={C.muted}>
                              {m} m
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <rect x={LEFT} y={218} width={Math.max(0, xT - LEFT)} height={26} rx={5} fill={`${colT}33`} stroke={colT} strokeWidth={1.6} />
                    <text x={xT} y={210} textAnchor="middle" fontSize={13} fontWeight={600} fill={colT}>
                      L = {es(state.total)} m
                    </text>
                  </g>

                  <DraggablePoint
                    x={xT}
                    y={231}
                    label="Longitud total del poste L"
                    color={colT}
                    step={STEP_LEN_PX}
                    onMove={(mx) => {
                      const nextT = snapLen(((mx - LEFT) / (RIGHT - LEFT)) * MAX_LEN, state.total);
                      setState((s) => ({ ...s, total: nextT, checked: false }));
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
