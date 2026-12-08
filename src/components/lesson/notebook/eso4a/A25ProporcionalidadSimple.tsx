"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CAJAS_SRC = "/lesson/notebook/aritmeticos-1-4esoa/cajas-galletas.png";

function CajasFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 12} width={36} height={24} rx={3} fill="#f4dec2" stroke={C.ink} strokeWidth={1.7} />
      <line x1={x - 18} y1={y - 3} x2={x + 18} y2={y - 3} stroke={C.ink} strokeWidth={1.3} />
      <rect x={x - 9} y={y + 1} width={18} height={7} rx={1.5} fill="#ffffff" stroke={C.curve} strokeWidth={1.1} />
    </g>
  );
}

const G_LEFT = 76;
const G_RIGHT = 444;
const G_MAX = 1500;
const G_STEP = 50;
const xGrams = (g: number) => G_LEFT + (g / G_MAX) * (G_RIGHT - G_LEFT);

const M_LEFT = 76;
const M_RIGHT = 444;
const M_MAX = 120;
const M_STEP = 5;
const xMins = (m: number) => M_LEFT + (m / M_MAX) * (M_RIGHT - M_LEFT);

export type PropSimpleState = {
  grams3: number;
  mins3: number;
  checked: boolean;
};

export const INITIAL_PROP_SIMPLE: PropSimpleState = {
  grams3: 600,
  mins3: 30,
  checked: false,
};

const validate = (raw: unknown): PropSimpleState => {
  const s = (raw ?? {}) as Partial<PropSimpleState>;
  return {
    grams3: Math.round(num(s.grams3, INITIAL_PROP_SIMPLE.grams3, 0, G_MAX) / G_STEP) * G_STEP,
    mins3: Math.round(num(s.mins3, INITIAL_PROP_SIMPLE.mins3, 0, M_MAX) / M_STEP) * M_STEP,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de proporcionalidad simple:
 * 1) Directa: 10 cajas pesan 1 500 g → 3 cajas pesan 450 g.
 * 2) Inversa: 5 operarios tardan 45 min → 3 operarios tardan 75 min.
 */
export function checkProporcionalidadSimple(grams3: number, mins3: number) {
  if (grams3 !== 450) {
    return {
      ok: false,
      message: `Para 3 cajas marcas ${es(grams3)} g. Como 10 cajas pesan 1 500 g, cada caja pesa 1 500 : 10 = 150 g, así que 3 cajas pesan 3 · 150 = 450 g.`,
    };
  }
  if (mins3 !== 75) {
    if (mins3 < 45) {
      return {
        ok: false,
        message: `El peso ya es correcto (450 g), pero pusiste ${es(mins3)} min. Con menos operarios se tarda más tiempo, no menos (inversa): 5 · 45 = 3 · x ⇒ x = 225 : 3 = 75 min.`,
      };
    }
    return {
      ok: false,
      message: `El peso ya es correcto (450 g), pero para 3 operarios marcas ${es(mins3)} min. El producto es constante: 5 · 45 = 225, luego 225 : 3 = 75 min.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 3 cajas pesan 450 g (proporcionalidad directa) y 3 operarios tardan 75 min (proporcionalidad inversa).",
  };
}

export default function A25ProporcionalidadSimple() {
  const [state, setState] = useNotebookState("n4a-25", INITIAL_PROP_SIMPLE, validate);
  const result = state.checked ? checkProporcionalidadSimple(state.grams3, state.mins3) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Directa: más… más",
      beats: 3,
      tutor: {
        say: ["Dos magnitudes son directamente proporcionales si su cociente es constante."],
        doubts: [
          {
            id: "directa-como",
            label: "¿Cómo reconozco una directa?",
            message: "Si al duplicar una magnitud se duplica la otra (y al triplicar, se triplica), el cociente B/A no cambia.",
          },
        ],
      },
    },
    {
      title: "Inversa: más… menos",
      beats: 3,
      tutor: {
        say: ["En la proporcionalidad inversa el producto A · B permanece constante."],
        doubts: [
          {
            id: "no-basta-menos",
            label: "¿Basta con que al subir una baje la otra?",
            message: "No: tiene que reducirse en la misma proporción (al doble, la mitad; al triple, la tercera parte).",
          },
        ],
      },
    },
    {
      title: "Recta frente a hipérbola",
      beats: 3,
      tutor: {
        say: ["La directa dibuja una recta que pasa por el origen; la inversa dibuja una hipérbola."],
        doubts: [
          {
            id: "error-directa-inversa",
            label: "¿Qué error hay que evitar en los problemas?",
            message: "Aplicar el producto cruzado de la directa cuando una magnitud sube y la otra baja en proporción inversa.",
          },
        ],
      },
    },
    {
      title: "Reto: cajas y operarios",
      done: solved,
      tutor: {
        say: ["Ajusta en cada escala el resultado de una situación directa y de otra inversa."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En las cajas divide 1 500 entre 10 y multiplica por 3. En los operarios mantén constante 5 · 45 = 225.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-25"
      title="Proporcionalidad simple: directa e inversa"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_PROP_SIMPLE)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente constante">Directa: más… más</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos magnitudes son <strong>directamente proporcionales</strong> si, al multiplicar una por un número, la otra queda multiplicada por <strong>el mismo</strong> número: más entradas, más precio.
                    </p>
                    <Formula tex="\dfrac{A_1}{B_1} = \dfrac{A_2}{B_2} \;\Rightarrow\; x = \dfrac{B_1 \cdot A_2}{A_1}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por ejemplo, si 5 entradas cuestan 45 €, 3 entradas cuestan:</p>
                    <Formula tex="\dfrac{5}{45} = \dfrac{3}{x} \;\Rightarrow\; x = \dfrac{45 \cdot 3}{5} = 27\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      También puedes usar la <strong>reducción a la unidad</strong>: 45 : 5 = 9 € por entrada, luego 3 · 9 = 27 €.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de 5 entradas por 45 € y 3 entradas por 27 €">
                    <text x={44} y={40} fontSize={14} fill={C.muted}>
                      Cociente constante: precio : entradas = 9 €/entrada
                    </text>

                    {/* 5 entradas */}
                    <text x={44} y={84} fontSize={14} fontWeight={600} fill={C.curve}>
                      5 entradas
                    </text>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <g key={i}>
                        <rect
                          x={44 + i * 74}
                          y={96}
                          width={70}
                          height={36}
                          rx={5}
                          fill={`${C.curve}22`}
                          stroke={C.curve}
                          strokeWidth={1.6}
                        />
                        <text x={79 + i * 74} y={119} textAnchor="middle" fontSize={13} fill={C.curve}>
                          9 €
                        </text>
                      </g>
                    ))}
                    <text x={422} y={119} fontSize={15} fontWeight={700} fill={C.curve}>
                      = 45 €
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={176} fontSize={14} fontWeight={600} fill={C.tangent}>
                          3 entradas
                        </text>
                        {[0, 1, 2].map((i) => (
                          <g key={i}>
                            <rect
                              x={44 + i * 74}
                              y={188}
                              width={70}
                              height={36}
                              rx={5}
                              fill={`${C.tangent}22`}
                              stroke={C.tangent}
                              strokeWidth={1.8}
                            />
                            <text x={79 + i * 74} y={211} textAnchor="middle" fontSize={13} fill={C.tangent}>
                              9 €
                            </text>
                          </g>
                        ))}
                        <text x={274} y={211} fontSize={15} fontWeight={700} fill={C.tangent}>
                          = 27 €
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={252} width={392} height={42} rx={8} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.4} />
                        <text x={240} y={278} textAnchor="middle" fontSize={14} fill={C.point}>
                          1 entrada = 45 : 5 = 9 € → 3 entradas = 3 · 9 = 27 €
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
              <PageHeading eyebrow="Explicar · producto constante">Inversa: más… menos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos magnitudes son <strong>inversamente proporcionales</strong> si, al multiplicar una por un número, la otra queda <strong>dividida</strong> por ese número: más vacas, menos días de pasto.
                    </p>
                    <Formula tex="A_1 \cdot B_1 = A_2 \cdot B_2 \;\Rightarrow\; x = \dfrac{A_1 \cdot B_1}{A_2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si 35 vacas tienen pasto para 60 días, 20 vacas tienen para:</p>
                    <Formula tex="35 \cdot 60 = 20 \cdot x \;\Rightarrow\; x = \dfrac{35 \cdot 60}{20} = 105\text{ días}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Que una crezca y la otra decrezca no basta: debe cambiar <strong>en la misma proporción</strong>. El producto total (2 100 raciones) es constante.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de igual área 35 por 60 y 20 por 105">
                    <text x={44} y={36} fontSize={14} fill={C.muted}>
                      Área constante: vacas · días = 2 100 raciones
                    </text>

                    {/* Rectángulo 1: 35 vacas × 60 días */}
                    <rect x={64} y={66} width={168} height={98} rx={4} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={148} y={112} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                      35 · 60 = 2 100
                    </text>
                    <text x={148} y={182} textAnchor="middle" fontSize={13} fill={C.curve}>
                      60 días
                    </text>
                    <text x={54} y={120} textAnchor="end" fontSize={13} fill={C.curve}>
                      35 v.
                    </text>

                    {beat >= 1 && (
                      <g>
                        {/* Rectángulo 2: 20 vacas × 105 días (más estrecho y más largo) */}
                        <rect x={64} y={208} width={294} height={56} rx={4} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={211} y={241} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          20 · 105 = 2 100
                        </text>
                        <text x={211} y={284} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          105 días
                        </text>
                        <text x={54} y={240} textAnchor="end" fontSize={13} fill={C.tangent}>
                          20 v.
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={440} y={120} textAnchor="end" fontSize={13} fill={C.point}>
                        Mismo total, distinta forma
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          // Gráfica comparando directa y = 9x vs inversa y = 225/x en operarios/tiempo o escalado
          // Usamos eje x: 1..6 operarios/unidades; eje y: 0..120
          const gx = (u: number) => 68 + ((u - 1) / 5) * 356;
          const gy = (v: number) => 264 - (v / 120) * 204;
          const invPts = Array.from({ length: 41 }, (_, i) => {
            const u = 1.9 + (i / 40) * 4.1;
            const v = 225 / u;
            return `${i === 0 ? "M" : "L"}${gx(u).toFixed(1)},${gy(v).toFixed(1)}`;
          }).join(" ");

          return (
            <>
              <PageHeading eyebrow="Compara · antes de calcular, decide">Recta frente a hipérbola</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Antes de plantear la regla de tres, pregúntate qué pasa si la primera magnitud <strong>se duplica</strong>:
                    </p>
                    <Formula tex="\text{Directa: } \dfrac{y}{x} = k \qquad \text{Inversa: } x \cdot y = k" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En <strong>5 operarios → 45 min</strong>, si hay menos operarios tardan más: 3 operarios tardan 225 : 3 = <strong>75 min</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Error frecuente</span>: aplicar regla directa en un problema inverso y decir que 3 operarios tardan 27 min (¡menos gente acabaría antes!).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de recta directa y curva hipérbola inversa">
                    {/* Ejes */}
                    <line x1={68} y1={264} x2={444} y2={264} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={68} y1={52} x2={68} y2={264} stroke={C.ink} strokeWidth={1.6} />
                    {[1, 2, 3, 4, 5, 6].map((u) => (
                      <text key={u} x={gx(u)} y={284} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {u}
                      </text>
                    ))}
                    {[30, 60, 90, 120].map((v) => (
                      <g key={v}>
                        <line x1={68} y1={gy(v)} x2={436} y2={gy(v)} stroke="#e3e7f3" strokeWidth={1} />
                        <text x={60} y={gy(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                          {v}
                        </text>
                      </g>
                    ))}

                    {/* Recta directa de ejemplo (y = 15x, pasa por (3,45) -> escalamos y = 9x para que (5,45) coincida) */}
                    <line x1={gx(1)} y1={gy(9)} x2={gx(6)} y2={gy(54)} stroke={C.curve} strokeWidth={2.4} />
                    <text x={gx(6) - 6} y={gy(54) - 8} textAnchor="end" fontSize={12} fontWeight={600} fill={C.curve}>
                      Directa (y = 9x)
                    </text>

                    {/* Punto común (5, 45) */}
                    <circle cx={gx(5)} cy={gy(45)} r={5} fill={C.ink} />
                    <text x={gx(5) + 8} y={gy(45) + 14} fontSize={12} fill={C.ink}>
                      (5, 45)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d={invPts} fill="none" stroke={C.tangent} strokeWidth={2.5} />
                        <text x={gx(2.2)} y={gy(104)} fontSize={12} fontWeight={600} fill={C.tangent}>
                          Inversa (x · y = 225)
                        </text>
                        <circle cx={gx(3)} cy={gy(75)} r={5.5} fill={C.tangent} />
                        <text x={gx(3) + 10} y={gy(75) - 6} fontSize={13} fontWeight={600} fill={C.tangent}>
                          (3, 75)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={gx(3)} cy={gy(27)} r={5} fill={INK.red} />
                        <line x1={gx(3)} y1={gy(75)} x2={gx(3)} y2={gy(27)} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.6} />
                        <text x={gx(3) + 8} y={gy(27) + 4} fontSize={12} fontWeight={600} fill={INK.red}>
                          ✕ 27 (error directo)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cajas y operarios</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. <strong>10 cajas</strong> de galletas pesan <strong>1 500 g</strong>. Arrastra la marca hasta lo que pesan <strong>3 cajas</strong>.
                  <br />
                  2. <strong>5 operarios</strong> descargan un camión en <strong>45 min</strong>. Arrastra la marca hasta los minutos que tardan <strong>3 operarios</strong>.
                </p>
                <Note tone="blue">
                  Pesas {es(state.grams3)} g para 3 cajas y marcas {es(state.mins3)} min para 3 operarios.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: peso de 3 cajas y tiempo de 3 operarios">
                  <Sketch
                    src={CAJAS_SRC}
                    x={44}
                    y={58}
                    w={44}
                    h={34}
                    fallback={<CajasFallback x={44} y={58} />}
                  />
                  {/* Bloque 1: Cajas (Directa) */}
                  <text x={76} y={42} fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                    1) Cajas (directa): 10 cajas → 1 500 g · ¿3 cajas?
                  </text>
                  {[0, 300, 600, 900, 1200, 1500].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xGrams(v)} y1={72} x2={xGrams(v)} y2={106} stroke="#dfe5f2" strokeWidth={1.2} />
                      <text x={xGrams(v)} y={124} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {v === 1500 ? "1 500" : v}
                      </text>
                    </g>
                  ))}
                  <line x1={G_LEFT} y1={88} x2={G_RIGHT} y2={88} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                  <rect
                    x={G_LEFT}
                    y={80}
                    width={Math.max(0, xGrams(state.grams3) - G_LEFT)}
                    height={16}
                    rx={8}
                    fill={`${state.grams3 === 450 && solved ? C.tangent : C.curve}33`}
                    stroke={state.grams3 === 450 && solved ? C.tangent : C.curve}
                    strokeWidth={1.6}
                    pointerEvents="none"
                  />
                  <text
                    x={xGrams(state.grams3)}
                    y={68}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={600}
                    fill={state.grams3 === 450 && solved ? C.tangent : C.curve}
                    pointerEvents="none"
                  >
                    {es(state.grams3)} g
                  </text>
                  <DraggablePoint
                    x={xGrams(state.grams3)}
                    y={88}
                    label="Peso de 3 cajas en gramos"
                    color={state.grams3 === 450 && solved ? C.tangent : C.curve}
                    step={((G_RIGHT - G_LEFT) * G_STEP) / G_MAX}
                    onMove={(mx) => {
                      const raw = ((mx - G_LEFT) / (G_RIGHT - G_LEFT)) * G_MAX;
                      const snapped = Math.round(Math.max(0, Math.min(G_MAX, raw)) / G_STEP) * G_STEP;
                      setState((s) => ({ ...s, grams3: snapped, checked: false }));
                    }}
                  />

                  <line x1={28} y1={154} x2={452} y2={154} stroke="#cbd5e6" strokeWidth={1.3} pointerEvents="none" />

                  {/* Bloque 2: Operarios (Inversa) */}
                  <text x={36} y={182} fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                    2) Operarios (inversa): 5 operarios → 45 min · ¿3 operarios?
                  </text>
                  {[0, 30, 60, 90, 120].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xMins(v)} y1={212} x2={xMins(v)} y2={248} stroke="#dfe5f2" strokeWidth={1.2} />
                      <text x={xMins(v)} y={268} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {v} min
                      </text>
                    </g>
                  ))}
                  {/* Referencia fija 45 min */}
                  <line x1={xMins(45)} y1={206} x2={xMins(45)} y2={252} stroke={C.muted} strokeDasharray="4 3" strokeWidth={1.4} pointerEvents="none" />
                  <text x={xMins(45)} y={286} textAnchor="middle" fontSize={11} fill={C.muted} pointerEvents="none">
                    5 op. (45 min)
                  </text>

                  <line x1={M_LEFT} y1={230} x2={M_RIGHT} y2={230} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                  <rect
                    x={M_LEFT}
                    y={222}
                    width={Math.max(0, xMins(state.mins3) - M_LEFT)}
                    height={16}
                    rx={8}
                    fill={`${state.mins3 === 75 && solved ? C.tangent : C.point}33`}
                    stroke={state.mins3 === 75 && solved ? C.tangent : C.point}
                    strokeWidth={1.6}
                    pointerEvents="none"
                  />
                  <text
                    x={xMins(state.mins3)}
                    y={208}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={600}
                    fill={state.mins3 === 75 && solved ? C.tangent : C.point}
                    pointerEvents="none"
                  >
                    {es(state.mins3)} min
                  </text>
                  <DraggablePoint
                    x={xMins(state.mins3)}
                    y={230}
                    label="Tiempo de 3 operarios en minutos"
                    color={state.mins3 === 75 && solved ? C.tangent : C.point}
                    step={((M_RIGHT - M_LEFT) * M_STEP) / M_MAX}
                    onMove={(mx) => {
                      const raw = ((mx - M_LEFT) / (M_RIGHT - M_LEFT)) * M_MAX;
                      const snapped = Math.round(Math.max(0, Math.min(M_MAX, raw)) / M_STEP) * M_STEP;
                      setState((s) => ({ ...s, mins3: snapped, checked: false }));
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
