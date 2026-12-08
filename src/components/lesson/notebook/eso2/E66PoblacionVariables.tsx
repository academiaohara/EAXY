"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback } from "../derivadas-1bach/shared";

const URNA_SRC = "/lesson/notebook/estadistica-2eso/urna.png";
const PORTAPAPELES_SRC = "/lesson/notebook/estadistica-2eso/portapapeles.png";

function UrnaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 16} width={48} height={38} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 27} y={y - 22} width={54} height={9} rx={3} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 10} y1={y - 18} x2={x + 10} y2={y - 18} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <rect x={x - 12} y={y - 31} width={11} height={12} rx={1.5} transform={`rotate(-12 ${x - 6} ${y - 25})`} fill="#ffffff" stroke={C.curve} strokeWidth={1.4} />
      <rect x={x + 2} y={y - 30} width={11} height={12} rx={1.5} transform={`rotate(10 ${x + 7} ${y - 24})`} fill="#ffffff" stroke={C.point} strokeWidth={1.4} />
    </g>
  );
}

function PortapapelesFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 24} width={40} height={50} rx={4} fill="#fdf3ae" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 14} y={y - 17} width={28} height={37} rx={2} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
      <rect x={x - 9} y={y - 28} width={18} height={8} rx={2} fill="#dbeafe" stroke={C.ink} strokeWidth={1.5} />
      {[-8, 0, 8].map((dy) => (
        <line key={dy} x1={x - 9} y1={y + dy} x2={x + 9} y2={y + dy} stroke={C.curve} strokeWidth={1.5} strokeLinecap="round" />
      ))}
    </g>
  );
}

export type VariableCategory = "cualitativa" | "discreta" | "continua";
export type VariableChoice = VariableCategory | "none";

export type VariableItem = {
  id: string;
  label: string;
  target: VariableCategory;
  reason: string;
};

export const VARIABLE_ITEMS: VariableItem[] = [
  {
    id: "deporte",
    label: "Deporte favorito",
    target: "cualitativa",
    reason: "sus valores son palabras o gustos, no números",
  },
  {
    id: "hermanos",
    label: "N.º de hermanos",
    target: "discreta",
    reason: "se cuenta con valores aislados (0, 1, 2, 3…)",
  },
  {
    id: "estatura",
    label: "Estatura (cm)",
    target: "continua",
    reason: "se mide y admite valores intermedios (164,5 cm…)",
  },
  {
    id: "goles",
    label: "Goles en un partido",
    target: "discreta",
    reason: "se cuenta con números enteros aislados",
  },
  {
    id: "peso",
    label: "Peso de la mochila",
    target: "continua",
    reason: "se mide y puede tomar cualquier valor de un intervalo",
  },
  {
    id: "ojos",
    label: "Color de ojos",
    target: "cualitativa",
    reason: "describe una cualidad, no una cantidad numérica",
  },
];

const CATEGORIES: { id: VariableCategory; short: string; label: string; color: string }[] = [
  { id: "cualitativa", short: "Cualitativa", label: "Cualitativa", color: C.point },
  { id: "discreta", short: "Discreta", label: "Cuantitativa discreta", color: C.curve },
  { id: "continua", short: "Continua", label: "Cuantitativa continua", color: C.tangent },
];

type State = { choices: VariableChoice[]; checked: boolean };
const INITIAL: State = {
  choices: VARIABLE_ITEMS.map(() => "none"),
  checked: false,
};

const isChoice = (v: unknown): v is VariableChoice =>
  v === "none" || v === "cualitativa" || v === "discreta" || v === "continua";

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const choices =
    Array.isArray(s.choices) && s.choices.length === VARIABLE_ITEMS.length
      ? s.choices.map((c) => (isChoice(c) ? c : "none"))
      : INITIAL.choices;
  return { choices, checked: s.checked === true };
};

/** Validador puro del reto de clasificación de variables estadísticas. */
export function checkVariables(choices: VariableChoice[]) {
  const missing = VARIABLE_ITEMS.findIndex((_, i) => choices[i] === "none");
  if (missing >= 0) {
    return {
      ok: false,
      message: `Falta clasificar «${VARIABLE_ITEMS[missing]!.label}». Pulsa una de las tres columnas en su fila.`,
    };
  }
  const wrong = VARIABLE_ITEMS.findIndex((item, i) => choices[i] !== item.target);
  if (wrong >= 0) {
    const item = VARIABLE_ITEMS[wrong]!;
    const chosenLabel = CATEGORIES.find((c) => c.id === choices[wrong])?.label ?? "";
    const targetLabel = CATEGORIES.find((c) => c.id === item.target)?.label ?? "";
    return {
      ok: false,
      message: `«${item.label}» está marcada como ${chosenLabel.toLowerCase()}, pero ${item.reason}: es ${targetLabel.toLowerCase()}.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: deporte y color de ojos son cualidades (cualitativas); hermanos y goles se cuentan (discretas); estatura y peso se miden (continuas).",
  };
}

const SAMPLE_AZAR = new Set([1, 7, 14, 19, 25, 32]);
const SAMPLE_SESGO = new Set([0, 1, 2, 6, 7, 8]);

const FREQ_ROWS = [
  { label: "A pie", fa: 16, color: C.curve },
  { label: "En bici", fa: 12, color: C.tangent },
  { label: "En bus", fa: 8, color: C.point },
  { label: "En coche", fa: 4, color: C.secant },
];

export default function E66PoblacionVariables() {
  const [state, setState] = useNotebookState("n2e-66", INITIAL, validate);
  const result = state.checked ? checkVariables(state.choices) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Población y muestra",
      beats: 3,
      tutor: {
        say: ["La población es todo el conjunto de estudio; la muestra es una parte elegida para representarlo."],
        doubts: [
          {
            id: "representativa",
            label: "¿Qué hace representativa a una muestra?",
            message: "Debe elegirse al azar entre toda la población, sin favorecer a un grupo ni a un lugar concreto.",
          },
        ],
      },
    },
    {
      title: "Tipos de variables",
      beats: 3,
      tutor: {
        say: ["Si los valores son palabras, la variable es cualitativa; si son números, es cuantitativa (discreta o continua)."],
        doubts: [
          {
            id: "discreta-continua",
            label: "¿Cómo distingo discreta de continua?",
            message: "Pregúntate si se cuenta (0, 1, 2… → discreta) o si se mide con decimales intermedios (1,64 m → continua).",
          },
        ],
      },
    },
    {
      title: "Tabla de frecuencias",
      beats: 3,
      tutor: {
        say: ["La frecuencia absoluta cuenta cuántas veces sale cada dato; la relativa divide entre el total N."],
        doubts: [
          {
            id: "suma",
            label: "¿Cuánto suman todas las frecuencias?",
            message: "Las absolutas suman el total N de datos (40). Las relativas suman 1 (y los porcentajes, 100 %).",
          },
        ],
      },
    },
    {
      title: "Reto: clasifica las variables",
      done: solved,
      tutor: {
        say: ["Clasifica las seis variables pulsando si son cualitativas, cuantitativas discretas o cuantitativas continuas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Primero separa cualidades (palabras) de cantidades (números). Luego distingue lo que se cuenta de lo que se mide.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-66"
      title="Población, muestra y variables"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · del todo a una parte">Población y muestra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>población</strong> es el conjunto de todos los individuos que se quieren estudiar; la{" "}
                    <strong>muestra</strong> es la parte que se observa realmente.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si elegimos 6 alumnos <strong>al azar</strong> entre los 36, la muestra se reparte por toda la
                      población y la representa.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si los 6 salen de un mismo rincón (por ejemplo, la cafetería), la muestra está{" "}
                      <strong>sesgada</strong>: no representa al resto.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Población de 36 individuos y comparación entre muestra al azar y muestra sesgada"
                  >
                    <Sketch
                      src={URNA_SRC}
                      x={415}
                      y={66}
                      w={56}
                      h={60}
                      fallback={<UrnaFallback x={415} y={66} />}
                    />
                    <rect
                      x={36}
                      y={36}
                      width={316}
                      height={224}
                      rx={14}
                      fill="#f8faff"
                      stroke={C.curve}
                      strokeWidth={1.8}
                      strokeDasharray="6 4"
                    />
                    <text x={52} y={58} fontSize={13} fill={C.curve}>
                      Población (todo el instituto)
                    </text>
                    {Array.from({ length: 36 }, (_, i) => {
                      const col = i % 6;
                      const row = Math.floor(i / 6);
                      const cx = 74 + col * 48;
                      const cy = 84 + row * 31;
                      const pickedAzar = beat === 1 && SAMPLE_AZAR.has(i);
                      const pickedSesgo = beat >= 2 && SAMPLE_SESGO.has(i);
                      const fill = pickedAzar ? C.point : pickedSesgo ? "#b3423d" : "#dce6f8";
                      const stroke = pickedAzar ? C.point : pickedSesgo ? "#b3423d" : C.curve;
                      return (
                        <circle
                          key={i}
                          cx={cx}
                          cy={cy}
                          r={pickedAzar || pickedSesgo ? 10 : 8}
                          fill={fill}
                          fillOpacity={pickedAzar || pickedSesgo ? 0.35 : 0.7}
                          stroke={stroke}
                          strokeWidth={pickedAzar || pickedSesgo ? 2.2 : 1.3}
                        />
                      );
                    })}
                    {beat >= 1 && (
                      <text x={194} y={288} textAnchor="middle" fontSize={14} fill={beat === 1 ? C.point : "#b3423d"}>
                        {beat === 1 ? "Al azar: 6 repartidos por toda la población" : "Sesgada: 6 de un mismo rincón"}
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
              <PageHeading eyebrow="Explicar · cualidades o números">Tipos de variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una variable es <strong>cualitativa</strong> si sus valores son cualidades, y{" "}
                    <strong>cuantitativa</strong> si son números.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Discreta:</strong> se cuenta con valores aislados (0, 1, 2, 3…).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Continua:</strong> se mide y puede tomar cualquier valor de un intervalo (164,5 cm).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Comparación visual entre variable cualitativa, cuantitativa discreta y continua"
                  >
                    <rect x={28} y={24} width={424} height={70} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                    <text x={46} y={50} fontSize={14} fontWeight={600} fill={C.point}>
                      Cualitativa: palabras (deporte favorito)
                    </text>
                    <text x={46} y={76} fontSize={14} fill={C.ink}>
                      fútbol · baloncesto · tenis · natación
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={28} y={114} width={424} height={82} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={46} y={138} fontSize={14} fontWeight={600} fill={C.curve}>
                          Discreta: se cuenta (n.º de hermanos)
                        </text>
                        <line x1={62} y1={172} x2={410} y2={172} stroke={C.ink} strokeWidth={1.4} />
                        {[0, 1, 2, 3, 4].map((n) => (
                          <g key={n}>
                            <circle cx={82 + n * 76} cy={172} r={6} fill={C.curve} />
                            <text x={82 + n * 76} y={190} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {n}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={28} y={214} width={424} height={82} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={46} y={238} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Continua: se mide (estatura en cm)
                        </text>
                        <line x1={62} y1={270} x2={410} y2={270} stroke={C.tangent} strokeWidth={6} strokeLinecap="round" />
                        {[
                          { x: 82, label: "150" },
                          { x: 224, label: "164,5" },
                          { x: 390, label: "180" },
                        ].map((m) => (
                          <g key={m.label}>
                            <line x1={m.x} y1={261} x2={m.x} y2={279} stroke={C.ink} strokeWidth={1.8} />
                            <text x={m.x} y={291} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {m.label}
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

        if (page === 2) {
          const N = 40;
          return (
            <>
              <PageHeading eyebrow="Explicar · absoluta y relativa">Tabla de frecuencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una muestra de <strong>N = 40</strong> alumnos sobre cómo van al instituto, la{" "}
                    <strong>frecuencia absoluta</strong> f<sub>a</sub> cuenta las respuestas de cada valor.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>frecuencia relativa</strong> divide entre el total:
                    </p>
                    <Formula tex="f_r = \dfrac{f_a}{N} = \dfrac{12}{40} = 0{,}3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Todas las f<sub>a</sub> suman 40, todas las f<sub>r</sub> suman 1 y 0,3 · 100 = 30 %.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Tabla de frecuencias de 40 alumnos y barra proporcional"
                  >
                    <Sketch
                      src={PORTAPAPELES_SRC}
                      x={436}
                      y={50}
                      w={44}
                      h={54}
                      fallback={<PortapapelesFallback x={436} y={50} />}
                    />
                    <text x={32} y={42} fontSize={13} fill={C.muted}>
                      Transporte
                    </text>
                    <text x={156} y={42} textAnchor="middle" fontSize={13} fill={C.muted}>
                      f
                      <tspan dy={3} fontSize={10}>
                        a
                      </tspan>
                    </text>
                    {beat >= 1 && (
                      <text x={244} y={42} textAnchor="middle" fontSize={13} fill={C.muted}>
                        f
                        <tspan dy={3} fontSize={10}>
                          r
                        </tspan>
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={338} y={42} textAnchor="middle" fontSize={13} fill={C.muted}>
                        %
                      </text>
                    )}
                    <line x1={28} y1={52} x2={390} y2={52} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.3} />

                    {FREQ_ROWS.map((row, idx) => {
                      const y = 84 + idx * 42;
                      const fr = row.fa / N;
                      const highlight = row.label === "En bici" && beat >= 1;
                      return (
                        <g key={row.label}>
                          {highlight && (
                            <rect
                              x={24}
                              y={y - 20}
                              width={368}
                              height={32}
                              rx={6}
                              fill={`${C.tangent}18`}
                              stroke={C.tangent}
                              strokeWidth={1.2}
                            />
                          )}
                          <circle cx={38} cy={y - 4} r={5} fill={row.color} />
                          <text x={52} y={y} fontSize={15} fill={C.ink}>
                            {row.label}
                          </text>
                          <text x={156} y={y} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {row.fa}
                          </text>
                          {beat >= 1 && (
                            <text x={244} y={y} textAnchor="middle" fontSize={15} fill={highlight ? C.tangent : C.curve}>
                              {es(fr, 2)}
                            </text>
                          )}
                          {beat >= 2 && (
                            <text x={338} y={y} textAnchor="middle" fontSize={15} fill={C.ink}>
                              {es(fr * 100, 0)} %
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <line x1={28} y1={226} x2={390} y2={226} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.3} />
                    <text x={52} y={248} fontSize={14} fontWeight={600} fill={C.ink}>
                      Total
                    </text>
                    <text x={156} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      40
                    </text>
                    {beat >= 1 && (
                      <text x={244} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                        1
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={338} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        100 %
                      </text>
                    )}

                    {/* Barra total de proporciones */}
                    {FREQ_ROWS.map((row, idx) => {
                      const prev = FREQ_ROWS.slice(0, idx).reduce((acc, r) => acc + r.fa, 0);
                      const x0 = 28 + (prev / N) * 424;
                      const w = (row.fa / N) * 424;
                      return (
                        <g key={`bar-${row.label}`}>
                          <rect
                            x={x0}
                            y={270}
                            width={w}
                            height={26}
                            fill={`${row.color}44`}
                            stroke={row.color}
                            strokeWidth={1.5}
                          />
                          <text x={x0 + w / 2} y={288} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {row.fa}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const assign = (idx: number, cat: VariableCategory) => {
          setState((s) => ({
            choices: s.choices.map((c, j) => (j === idx ? cat : c)),
            checked: false,
          }));
        };

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Clasifica las variables</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Pulsa en la tabla la categoría de cada una de las <strong>seis variables</strong>: cualitativa,
                  cuantitativa discreta o cuantitativa continua.
                </p>
                <Note tone="blue">
                  Cualidad → cualitativa. Número contado → discreta. Número medido → continua.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Tablero interactivo para clasificar seis variables estadísticas"
                >
                  <g pointerEvents="none">
                    <text x={20} y={34} fontSize={13} fontWeight={600} fill={C.muted}>
                      Variable
                    </text>
                    {CATEGORIES.map((cat, cIdx) => (
                      <text
                        key={cat.id}
                        x={244 + cIdx * 84}
                        y={34}
                        textAnchor="middle"
                        fontSize={13}
                        fontWeight={600}
                        fill={cat.color}
                      >
                        {cat.short}
                      </text>
                    ))}
                    <line x1={14} y1={44} x2={468} y2={44} stroke="#cbd5e1" strokeWidth={1.5} />
                  </g>

                  {/* Orden fijo en el DOM para las 6 tarjetas */}
                  {VARIABLE_ITEMS.map((item, idx) => {
                    const y = 54 + idx * 42;
                    const chosen = state.choices[idx]!;
                    return (
                      <g key={item.id}>
                        <rect
                          x={14}
                          y={y}
                          width={182}
                          height={34}
                          rx={6}
                          fill="#f8faff"
                          stroke="#cbd5e1"
                          strokeWidth={1.2}
                          pointerEvents="none"
                        />
                        <text x={24} y={y + 22} fontSize={13} fill={C.ink} pointerEvents="none">
                          {item.label}
                        </text>
                        {CATEGORIES.map((cat, cIdx) => {
                          const bx = 204 + cIdx * 84;
                          const active = chosen === cat.id;
                          const cellColor = solved && active ? C.tangent : cat.color;
                          return (
                            <g
                              key={cat.id}
                              role="button"
                              tabIndex={0}
                              aria-label={`${item.label}: ${cat.label}`}
                              aria-pressed={active}
                              data-notebook-interactive="true"
                              style={{ cursor: "pointer" }}
                              onClick={() => assign(idx, cat.id)}
                              onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  assign(idx, cat.id);
                                }
                              }}
                            >
                              <rect
                                x={bx}
                                y={y}
                                width={80}
                                height={34}
                                rx={6}
                                fill={active ? `${cellColor}2c` : "#ffffff"}
                                stroke={active ? cellColor : "#cbd5e1"}
                                strokeWidth={active ? 2 : 1.2}
                              />
                              <circle
                                cx={bx + 40}
                                cy={y + 17}
                                r={active ? 7 : 5}
                                fill={active ? cellColor : "none"}
                                stroke={active ? cellColor : "#94a3b8"}
                                strokeWidth={1.6}
                                pointerEvents="none"
                              />
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
